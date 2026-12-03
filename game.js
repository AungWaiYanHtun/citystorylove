/* Home: game lobby. Shan Koe Mee tables (Cloudflare Durable Object "ShanTable"). */
(function () {
  const tg = window.Telegram?.WebApp;
  const API = (window.VIDEOSPACE_CONFIG?.GAME_API_URL || "").replace(/\/$/, "");
  const root = document.getElementById("game-root");
  if (!root) return;
  if (!API) { root.innerHTML = "<p style='text-align:center;opacity:.7'>GAME_API_URL is empty in config.js</p>"; return; }

  const C = '<img src="assets/coin.png" class="cc-coin" alt="">';
  const TABLES = [
    { id: "t10", title: "Beginner", min: 10, max: 100, chips: [10, 20, 50, 100], bg: "linear-gradient(135deg,#0f8a5f,#13b27a)" },
    { id: "t100", title: "Pro", min: 100, max: 1000, chips: [100, 200, 500, 1000], bg: "linear-gradient(135deg,#1f6fff,#22c3f3)" },
    { id: "t1000", title: "VIP", min: 1000, max: 10000, chips: [1000, 2000, 5000, 10000], bg: "linear-gradient(135deg,#7b2ff7,#f107a3)" },
  ];

  const css = `
  .gl-h{font-size:17px;font-weight:800;margin:16px 2px 10px}
  .gl-game{border-radius:20px;padding:16px;color:#fff;background:linear-gradient(140deg,#0b3d2e,#0f6b4b 60%,#1aa36f);box-shadow:0 10px 30px rgba(0,0,0,.25);position:relative;overflow:hidden}
  .gl-game:after{content:"🂡🂱";position:absolute;right:-6px;bottom:-18px;font-size:86px;opacity:.18}
  .gl-game b{font-size:20px;display:block}.gl-game small{opacity:.85}
  .gl-tabs{display:grid;gap:9px;margin-top:12px}
  .gl-t{display:flex;align-items:center;gap:10px;border:0;border-radius:14px;padding:11px 12px;color:#fff;text-align:left;font-size:14px}
  .gl-t b{flex:1}.gl-t span{font-size:12px;opacity:.9}
  #sk{position:fixed;inset:0;z-index:80;display:none;flex-direction:column;color:#fff;background:radial-gradient(ellipse at 50% 35%,#1d8a5c 0%,#0f5b3c 55%,#08331f 100%);font-family:inherit}
  #sk.on{display:flex}
  .sk-top{display:flex;align-items:center;gap:10px;padding:12px 12px 6px}
  .sk-top button{border:0;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:18px}
  .sk-top h3{flex:1;margin:0;font-size:16px}.sk-bal{display:flex;align-items:center;gap:5px;padding:5px 11px;border-radius:999px;background:rgba(0,0,0,.25);font-weight:800}
  .sk-info{text-align:center;font-size:12px;opacity:.8}
  .sk-dealer{text-align:center;margin:10px 0 4px}
  .sk-lbl{font-size:12px;font-weight:700;opacity:.85;margin-bottom:5px}
  .sk-hand{display:flex;justify-content:center;gap:5px;min-height:62px}
  .sc{width:42px;height:60px;border-radius:7px;background:#fff;color:#111;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:800;box-shadow:0 3px 8px rgba(0,0,0,.35);animation:skIn .35s ease both;line-height:1}
  .sc b{font-size:17px}.sc i{font-style:normal;font-size:18px}.sc.red{color:#d32f2f}
  .sc.back{background:repeating-linear-gradient(45deg,#c62828 0 5px,#e53935 5px 10px);border:3px solid #fff}
  .sk-me .sc{width:54px;height:78px}.sk-me .sc b{font-size:22px}.sk-me .sc i{font-size:24px}
  @keyframes skIn{from{transform:translateY(-30px) rotate(-10deg);opacity:0}}
  .sk-pts{display:inline-block;margin-top:5px;padding:2px 10px;border-radius:999px;background:rgba(0,0,0,.3);font-size:12px;font-weight:800}
  .sk-pts.shan{background:linear-gradient(90deg,#ffd54a,#ff9800);color:#3a2600}
  .sk-seats{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;padding:8px 10px}
  .sk-seat{background:rgba(0,0,0,.2);border-radius:12px;padding:6px 4px;text-align:center;font-size:11px;min-height:86px}
  .sk-seat .sk-hand{min-height:40px;gap:2px}.sk-seat .sc{width:26px;height:38px;border-radius:5px}.sk-seat .sc b{font-size:11px}.sk-seat .sc i{font-size:11px}
  .sk-seat.win{box-shadow:0 0 0 2px #ffd54a inset}.sk-seat.lose{opacity:.6}
  .sk-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700}
  .sk-me{margin-top:auto;padding:10px 12px calc(14px + env(safe-area-inset-bottom));background:rgba(0,0,0,.25);border-radius:22px 22px 0 0;text-align:center}
  .sk-timer{height:5px;border-radius:9px;background:rgba(255,255,255,.15);overflow:hidden;margin:6px 0 10px}.sk-timer i{display:block;height:100%;background:#ffd54a;transition:width .25s linear}
  .sk-msg{font-weight:800;font-size:15px;min-height:20px}
  .sk-chips{display:flex;justify-content:center;gap:8px;margin-top:10px}
  .sk-chip{width:56px;height:56px;border-radius:50%;border:4px dashed rgba(255,255,255,.75);color:#fff;font-weight:900;font-size:13px;box-shadow:0 4px 10px rgba(0,0,0,.35)}
  .sk-chip:nth-child(1){background:#1e88e5}.sk-chip:nth-child(2){background:#43a047}.sk-chip:nth-child(3){background:#e53935}.sk-chip:nth-child(4){background:#212121}
  .sk-acts{display:flex;gap:10px;margin-top:10px}
  .sk-acts button{flex:1;border:0;border-radius:14px;padding:13px;font-weight:900;font-size:16px;color:#3a2600;background:linear-gradient(90deg,#ffd54a,#ffb300)}
  .sk-acts button.st{background:rgba(255,255,255,.9);color:#0f5b3c}
  .sk-rules{font-size:11px;opacity:.7;margin-top:8px}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  root.innerHTML = `
    <div class="gl-h">🎮 Games</div>
    <div class="gl-game"><b>🃏 Shan Koe Mee</b><small>Play with City Coins · up to 6 players · fun only, no cash value</small>
      <div class="gl-tabs">${TABLES.map((t) => `<button class="gl-t" data-t="${t.id}" style="background:${t.bg}"><b>${t.title}</b><span>${C} ${t.min} - ${t.max}</span> ›</button>`).join("")}</div>
    </div>`;
  root.querySelectorAll(".gl-t").forEach((b) => (b.onclick = () => openTable(TABLES.find((t) => t.id === b.dataset.t))));

  // ---------------- table ----------------
  const SUIT = ["♠", "♥", "♦", "♣"], RANK = { 1: "A", 11: "J", 12: "Q", 13: "K" };
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const card = (c) => `<div class="sc ${c.s === 1 || c.s === 2 ? "red" : ""}"><b>${RANK[c.r] || c.r}</b><i>${SUIT[c.s]}</i></div>`;
  const backs = (n) => Array.from({ length: n }, () => '<div class="sc back"></div>').join("");
  const hand = (x) => (x?.cards ? x.cards.map(card).join("") : backs(x?.n || 0));
  const ptsTag = (x) => (x && x.pts != null ? `<span class="sk-pts ${x.cards?.length === 2 && x.pts >= 8 ? "shan" : ""}">${x.cards?.length === 2 && x.pts >= 8 ? "SHAN " : ""}${x.pts} pts</span>` : "");

  let ws = null, T = null, S = null, timerT = null, endAt = 0, wantOpen = false, lastRound = "";
  const el = document.createElement("div"); el.id = "sk"; document.body.appendChild(el);

  function openTable(t) {
    if (!tg?.initData) return alert("Open in Telegram to play.");
    T = t; S = null; wantOpen = true; lastRound = "";
    el.classList.add("on");
    try { tg.BackButton.show(); tg.BackButton.onClick(closeTable); } catch {}
    render();
    connect();
  }
  function closeTable() {
    wantOpen = false; el.classList.remove("on");
    try { ws && ws.close(); } catch {}
    ws = null; clearInterval(timerT);
    try { tg.BackButton.offClick(closeTable); tg.BackButton.hide(); } catch {}
    window.CityCoins?.reload();
  }
  function connect() {
    ws = new WebSocket(API.replace(/^http/, "ws") + "/api/shan/" + T.id + "?init=" + encodeURIComponent(tg.initData));
    ws.onmessage = (e) => {
      const d = JSON.parse(e.data);
      if (d.t === "state") { S = d; endAt = Date.now() + d.left; render(); }
      if (d.t === "err") toast(d.text);
      if (d.t === "bal") {
        window.CityCoins?.set({ coins: d.coins });
        const b = el.querySelector(".sk-bal b"); if (b) b.textContent = d.coins;
        if (d.res === "win") setTimeout(() => window.CityCoins?.celebrate(d.win, `Shan Koe Mee win${d.mult > 1 ? " · x" + d.mult : ""}`), 900);
        else if (d.res === "lose") { tg?.HapticFeedback?.notificationOccurred("error"); toast(`😢 You lost ${-d.win} City Coins this round`); }
        else if (d.res === "tie") toast("🤝 Tie · your bet is back");
      }
    };
    ws.onclose = () => { if (wantOpen) setTimeout(() => wantOpen && connect(), 1500); };
  }
  const send = (o) => ws?.readyState === 1 && ws.send(JSON.stringify(o));
  function toast(m) {
    const t = document.getElementById("toast"); if (!t) return;
    t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2400);
  }

  function render() {
    const coins = window.CityCoins?.get()?.coins ?? 0;
    const me = S?.seats?.find((s) => s.uid === S.you);
    const others = (S?.seats || []).filter((s) => s.uid !== S.you);
    const ph = S?.phase || "wait";
    let msg = "Connecting…";
    if (S) {
      if (ph === "wait") msg = "Place your bet to start";
      if (ph === "bet") msg = me ? `Your bet: ${me.bet} · waiting for others` : "Place your bet";
      if (ph === "play") msg = me ? (me.stood ? "Waiting for other players…" : "Draw or Stand?") : "Round in progress…";
      if (ph === "show") msg = me ? (me.res === "win" ? `🎉 You win +${me.win}${me.mult > 1 ? " (x" + me.mult + ")" : ""}` : me.res === "tie" ? "🤝 Tie · bet returned" : `😢 You lose -${me.bet}`) : "Results";
    }
    el.innerHTML = `
      <div class="sk-top"><button id="sk-x">‹</button><h3>🃏 Shan Koe Mee · ${T.title}</h3><div class="sk-bal">${C}<b>${coins}</b></div></div>
      <div class="sk-info">Bet ${T.min} - ${T.max} · online ${S?.online ?? 0}</div>
      <div class="sk-dealer"><div class="sk-lbl">🏦 Dealer</div><div class="sk-hand">${hand(S?.dealer)}</div>${ptsTag(S?.dealer)}</div>
      <div class="sk-seats">${others.map((s) => `<div class="sk-seat ${s.res || ""}"><div class="sk-name">${esc(s.name)}</div><div>${C} ${s.bet}</div><div class="sk-hand">${hand(s)}</div>${ptsTag(s)}</div>`).join("")}</div>
      <div class="sk-me">
        <div class="sk-hand">${me ? hand(me) : ""}</div>${me ? ptsTag(me) : ""}
        <div class="sk-timer"><i id="sk-tb" style="width:0"></i></div>
        <div class="sk-msg">${msg}</div>
        ${ph === "wait" || ph === "bet" ? `<div class="sk-chips">${T.chips.map((c) => `<button class="sk-chip" data-c="${c}">${c >= 1000 ? c / 1000 + "K" : c}</button>`).join("")}</div>` : ""}
        ${ph === "play" && me && !me.stood ? `<div class="sk-acts"><button id="sk-d">Draw</button><button class="st" id="sk-s">Stand</button></div>` : ""}
        <div class="sk-rules">8 or 9 with 2 cards = SHAN · pair / same suit x2 · 3 same suit x3 · three of a kind x5</div>
      </div>`;
    el.querySelector("#sk-x").onclick = closeTable;
    el.querySelectorAll(".sk-chip").forEach((b) => (b.onclick = () => { send({ t: "bet", amount: Number(b.dataset.c) }); tg?.HapticFeedback?.impactOccurred("light"); }));
    el.querySelector("#sk-d") && (el.querySelector("#sk-d").onclick = () => send({ t: "draw" }));
    el.querySelector("#sk-s") && (el.querySelector("#sk-s").onclick = () => send({ t: "stand" }));
    clearInterval(timerT);
    const full = ph === "bet" ? 12000 : ph === "play" ? 12000 : ph === "show" ? 6000 : 0;
    const tick = () => { const b = el.querySelector("#sk-tb"); if (b) b.style.width = full ? Math.max(0, (endAt - Date.now()) / full) * 100 + "%" : "0"; };
    tick(); if (full) timerT = setInterval(tick, 250);
  }
})();
