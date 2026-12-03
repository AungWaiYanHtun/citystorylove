/* City Coins: pill in the top bar -> wallet sheet (balance, Missions, History).
   Missions: Watch ads (AdsGram reward block 58330, +1, 20/day) and a free daily Lucky Spin.
   The Cloudflare Worker (Durable Object "Bank") keeps balances and daily limits. */
(function () {
  const tg = window.Telegram?.WebApp;
  const API = (window.VIDEOSPACE_CONFIG?.GAME_API_URL || "").replace(/\/$/, "");
  const AD_BLOCK = window.VIDEOSPACE_CONFIG?.ADSGRAM_BLOCK_ID || "58330";
  let W = { coins: 0, ads: 0, adsMax: 20, adReward: 1, spinsLeft: 0, history: [] };
  let adCtl = null, busy = false;

  const css = `
  #cc-pill{position:fixed;top:12px;right:14px;z-index:50;display:flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.12);backdrop-filter:blur(8px);font-weight:700;border:0;color:inherit;font-size:16px}
  .cc-back{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:90;display:flex;align-items:flex-end}
  .cc-sheet{width:100%;max-height:88vh;overflow:auto;background:#1b1915;color:#f4efe6;border-radius:22px 22px 0 0;padding:14px 16px 28px;animation:ccUp .25s ease}
  @keyframes ccUp{from{transform:translateY(40px);opacity:0}}
  .cc-grab{width:44px;height:5px;border-radius:9px;background:#555;margin:0 auto 10px}
  .cc-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.cc-head h3{flex:1;margin:0;font-size:20px}
  .cc-x,.cc-bk{border:0;background:rgba(255,255,255,.08);color:inherit;width:34px;height:34px;border-radius:50%;font-size:16px}
  .cc-card{border-radius:20px;padding:26px 10px;text-align:center;background:linear-gradient(135deg,#1f6fff,#22c3f3);color:#fff;box-shadow:0 10px 30px rgba(30,110,255,.35)}
  .cc-card b{font-size:48px;display:block}.cc-card span{opacity:.9}
  .cc-acts{display:flex;justify-content:center;margin:16px 0}
  .cc-act{border:0;background:none;color:inherit;display:flex;flex-direction:column;align-items:center;gap:6px;font-weight:600}
  .cc-act i{font-style:normal;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.08);display:grid;place-items:center;font-size:24px}
  .cc-sub{color:#d9b66a;font-weight:700;margin:14px 0 6px}
  .cc-row{display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:rgba(255,255,255,.05);margin-bottom:8px}
  .cc-row .cc-ic{width:46px;height:46px;border-radius:12px;background:rgba(255,255,255,.08);display:grid;place-items:center;font-size:22px}
  .cc-row .cc-t{flex:1}.cc-row .cc-t b{display:block}.cc-row .cc-t small{opacity:.7}
  .cc-row .cc-r{font-weight:700;color:#4fc3ff}.cc-plus{color:#4cd07d!important}
  .cc-row.cc-btn{cursor:pointer}.cc-row.cc-off{opacity:.5}
  .cc-note{font-size:12px;opacity:.6;text-align:center;margin-top:12px}
  .cc-spin{display:inline-block;width:20px;height:20px;border:3px solid #fff4;border-top-color:#fff;border-radius:50%;animation:ccR 1s linear infinite;vertical-align:middle}
  @keyframes ccR{to{transform:rotate(360deg)}}
  .cc-wheel{font-size:64px;text-align:center;margin:10px 0}.cc-wheel.go{animation:ccR .5s linear infinite}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  function toast(m) {
    const el = document.getElementById("toast"); if (!el) return alert(m);
    el.textContent = m; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2600);
  }
  async function call(path, method = "GET") {
    const r = await fetch(API + path, { method, cache: "no-store", headers: { "X-Telegram-Init-Data": tg.initData } });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || "Network error");
    return d;
  }
  function setW(d) { W = { ...W, ...d }; const p = document.querySelector("#cc-pill b"); if (p) p.textContent = W.coins; try { localStorage.setItem("cc_w", JSON.stringify(W)); } catch {} }
  async function load() { try { setW(await call("/api/coins")); } catch {} }

  function close() { document.querySelector(".cc-back")?.remove(); }
  function sheet(html) {
    close();
    const b = document.createElement("div"); b.className = "cc-back";
    b.innerHTML = `<div class="cc-sheet"><div class="cc-grab"></div>${html}</div>`;
    b.addEventListener("click", (e) => { if (e.target === b) close(); });
    document.body.appendChild(b);
    b.querySelector(".cc-x")?.addEventListener("click", close);
    return b;
  }
  const fmt = (ts) => new Date(ts).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });

  function openWallet() {
    const hist = (W.history || []).map((h) => `<div class="cc-row"><div class="cc-ic">${h.label.startsWith("Lucky") ? "🎡" : "📺"}</div><div class="cc-t"><b>${esc(h.label)}</b><small>${fmt(h.ts)}</small></div><div class="cc-r cc-plus">${h.amount > 0 ? "+" : ""}${h.amount} 🪙</div></div>`).join("") || `<p class="cc-note">No history yet</p>`;
    const b = sheet(`<div class="cc-head"><h3>🪙 City Coins</h3><button class="cc-x">✕</button></div>
      <div class="cc-card"><b>${W.coins}</b><span>City Coins</span></div>
      <div class="cc-acts"><button class="cc-act" id="cc-mis"><i>🎯</i>Missions</button></div>
      <div class="cc-sub">History</div>${hist}`);
    b.querySelector("#cc-mis").onclick = openMissions;
  }

  function openMissions() {
    const adDone = W.ads >= W.adsMax;
    const b = sheet(`<div class="cc-head"><button class="cc-bk">‹</button><h3>Missions</h3><button class="cc-x">✕</button></div>
      <div class="cc-row cc-btn ${adDone ? "cc-off" : ""}" id="cc-ad"><div class="cc-ic">📺</div><div class="cc-t"><b>Watch ads</b><small>+${W.adReward} 🪙 for each ad · ${W.adsMax} ads a day</small></div><div class="cc-r">${W.ads} / ${W.adsMax} ›</div></div>
      <div class="cc-row cc-btn ${W.spinsLeft ? "" : "cc-off"}" id="cc-sp"><div class="cc-ic">🎡</div><div class="cc-t"><b>Lucky Spin</b><small>Free spin daily · win up to 10 🪙</small></div><div class="cc-r">${W.spinsLeft} spins ›</div></div>
      <p class="cc-note">Limits reset every day at 00:00 (Myanmar time).</p>`);
    b.querySelector(".cc-bk").onclick = openWallet;
    b.querySelector("#cc-ad").onclick = watchAd;
    b.querySelector("#cc-sp").onclick = openSpin;
  }

  async function watchAd() {
    if (busy) return;
    if (W.ads >= W.adsMax) return toast("Daily ad limit reached. Come back tomorrow!");
    adCtl = adCtl || (window.Adsgram ? window.Adsgram.init({ blockId: AD_BLOCK }) : null);
    if (!adCtl) return toast(navigator.onLine === false ? "📡 Network error." : "No ad available right now. Try again later.");
    busy = true;
    const r = document.querySelector("#cc-ad .cc-r"); if (r) r.innerHTML = '<span class="cc-spin"></span>';
    try {
      const res = await adCtl.show();
      if (res && res.done) { const d = await call("/api/coins/ad", "POST"); setW(d); toast(`🎁 +${d.added} City Coin!`); }
      else toast("Ad not finished, no reward this time.");
    } catch (e) {
      toast(e?.description || e?.message || "No ad available right now. Try again later.");
    } finally { busy = false; openMissions(); }
  }

  function openSpin() {
    if (!W.spinsLeft) return toast("No spins left today. Come back tomorrow!");
    const b = sheet(`<div class="cc-head"><button class="cc-bk">‹</button><h3>Lucky Spin</h3><button class="cc-x">✕</button></div>
      <div class="cc-wheel" id="cc-wh">🎡</div><p class="cc-note" id="cc-msg" style="font-size:16px;opacity:1">Win 1, 2, 3, 5 or 10 🪙</p>
      <div class="cc-acts"><button class="cc-act" id="cc-go"><i>▶</i>Spin</button></div>`);
    b.querySelector(".cc-bk").onclick = openMissions;
    b.querySelector("#cc-go").onclick = async (e) => {
      if (busy) return; busy = true; e.currentTarget.disabled = true;
      const wh = b.querySelector("#cc-wh"); wh.classList.add("go");
      try {
        const [d] = await Promise.all([call("/api/coins/spin", "POST"), new Promise((r) => setTimeout(r, 1800))]);
        setW(d); wh.classList.remove("go"); wh.textContent = "🎉";
        b.querySelector("#cc-msg").textContent = `You won ${d.prize} 🪙!`;
        tg.HapticFeedback?.notificationOccurred("success");
      } catch (err) { wh.classList.remove("go"); toast(err.message); }
      finally { busy = false; }
    };
  }

  function mount() {
    const p = document.createElement("button"); p.id = "cc-pill"; p.innerHTML = "🪙 <b>0</b>";
    p.onclick = () => { openWallet(); load().then(() => document.querySelector(".cc-back") && document.querySelector(".cc-card") && openWallet()); };
    document.body.appendChild(p);
    try { const c = JSON.parse(localStorage.getItem("cc_w") || "null"); if (c) setW(c); } catch {}
    if (API && tg?.initData) load();
  }
  window.CityCoins = { open: openWallet, missions: openMissions, reload: load };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
