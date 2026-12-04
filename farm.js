/* Island City (Island Farm game): archipelago map + starter corn farm + market + house (Lv1-10) + leaderboard.
   Everything is paid in City Coins. The Cloudflare Worker keeps the farm state (Bank Durable Object):
   GET /api/farm, POST /api/farm/act {a, i, n, to}, GET /api/farm/top */
(function () {
  const tg = window.Telegram?.WebApp;
  const API = (window.VIDEOSPACE_CONFIG?.GAME_API_URL || "").replace(/\/$/, "");
  const A = "assets/farm/";
  const V = "?v=2";
  const COIN = '<img src="assets/coin.png" class="if-coin" alt="">';
  let S = null, view = "map", zoom = 1, timer = 0, busy = false;

  // Map hotspots (percent of the map image). Open islands: farm, market, home.
  const SPOTS = [
    { id: "home", name: "Home", x: 6, y: 33, w: 48, h: 23 },
    { id: "market", name: "Market", x: 54, y: 43, w: 44, h: 20 },
    { id: "farm", name: "My Farm", x: 39, y: 74, w: 30, h: 12, start: true },
    { id: "fields", name: "Big Fields", x: 23, y: 59, w: 46, h: 14, lock: true },
    { id: "ranch", name: "Ranch", x: 72, y: 23, w: 28, h: 22, lock: true },
    { id: "coop", name: "Coop Isle", x: 40, y: 23, w: 26, h: 11, lock: true },
    { id: "mill", name: "Windmill", x: 0, y: 24, w: 24, h: 16, lock: true },
    { id: "mine", name: "Mine", x: 0, y: 55, w: 24, h: 16, lock: true },
    { id: "volcano", name: "Volcano", x: 1, y: 3, w: 48, h: 21, lock: true },
    { id: "light", name: "Lighthouse", x: 71, y: 2, w: 29, h: 18, lock: true },
    { id: "islet", name: "Secret Isle", x: 75, y: 67, w: 20, h: 8, lock: true },
  ];
  // Farm plots on the farm image (percent). 3 x 2 on the big lawn.
  const PLOTS = [
    { x: 9, y: 37 }, { x: 37, y: 37 }, { x: 65, y: 37 },
    { x: 9, y: 52 }, { x: 37, y: 52 }, { x: 65, y: 52 },
  ];

  const css = `
  #if-root{position:fixed;inset:0;z-index:200;overflow:hidden;background:#0b5f78;user-select:none;-webkit-user-select:none;padding-top:env(safe-area-inset-top,0px)}
  body.if-open{overflow:hidden}body.if-open #csl-nav,body.if-open #cc-pill{display:none!important}
  .if-apps{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:16px 10px;padding:16px 4px}
  .if-app{border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:7px;color:var(--text);font-size:13px;font-weight:700}
  .if-app img{width:72px;height:72px;border-radius:18px;box-shadow:0 6px 16px rgba(0,0,0,.28);transition:transform .15s}
  .if-app:active img{transform:scale(.92)}
  .if-x{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));right:8px;z-index:7;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(10,20,30,.62);color:#fff;font-size:18px;font-weight:800}
  .if-coins{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));right:52px;z-index:7}
  #if-root img{-webkit-user-drag:none;user-select:none}
  .if-coin{width:16px;height:16px;vertical-align:-3px}
  .if-hud{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:8px;z-index:6;display:flex;gap:6px}
  .if-chip{display:flex;align-items:center;gap:4px;padding:5px 10px;border-radius:999px;background:rgba(10,20,30,.62);backdrop-filter:blur(6px);color:#fff;font-weight:800;font-size:13px;border:1px solid rgba(255,255,255,.15)}
  .if-bar{position:absolute;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:6;display:flex;gap:6px;padding:6px;border-radius:18px;background:rgba(10,20,30,.62);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.14)}
  .if-bar button{flex:1;border:0;border-radius:13px;background:none;color:#dfe9ef;font-size:11px;font-weight:700;padding:5px 0;display:flex;flex-direction:column;align-items:center;gap:1px}
  .if-bar button i{font-style:normal;font-size:20px;line-height:1.1}
  .if-bar button.on{background:linear-gradient(180deg,#ffd75e,#f0a91b);color:#3b2400}
  .if-scroll{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;touch-action:pan-x pan-y}
  .if-scroll::-webkit-scrollbar{display:none}
  .if-map{position:relative;margin:0 auto;transition:width .25s ease}
  .if-map>img{display:block;width:100%;height:auto}
  .if-spot{position:absolute;border:0;background:none;padding:0}
  .if-tag{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);white-space:nowrap;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:800;color:#fff;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.25);box-shadow:0 3px 10px rgba(0,0,0,.3);pointer-events:none}
  .if-spot.open .if-tag{background:linear-gradient(180deg,#43c96b,#1f8f45);border-color:#a6ffbf;animation:ifPulse 1.8s ease-in-out infinite}
  .if-spot.start .if-tag{background:linear-gradient(180deg,#ffd75e,#e99a12);color:#3b2400;border-color:#fff1b0}
  .if-spot.lock .if-tag{opacity:.85}
  @keyframes ifPulse{50%{transform:translate(-50%,-50%) scale(1.07)}}
  .if-zoom{position:absolute;right:8px;top:56px;z-index:6;display:flex;flex-direction:column;gap:6px}
  .if-zoom button{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(10,20,30,.62);color:#fff;font-size:20px;font-weight:800}
  .if-scene{position:absolute;inset:0;display:flex;justify-content:center;overflow:hidden}
  .if-stage{position:relative;height:100%;aspect-ratio:768/1376;max-width:100%;flex:none}
  .if-stage>img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .if-scene.wide .if-stage{width:100%;height:auto;align-self:center}
  .if-back{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 30%,rgba(0,0,0,.35))}
  .if-water{position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.07) 50%,transparent 60%);background-size:300% 300%;animation:ifShine 7s linear infinite;mix-blend-mode:screen}
  @keyframes ifShine{from{background-position:100% 0}to{background-position:-200% 0}}
  .if-plot{position:absolute;width:26%;aspect-ratio:1/0.82;border:0;background:none;padding:0}
  .if-plot img{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;filter:drop-shadow(0 6px 6px rgba(0,0,0,.28))}
  .if-plot.locked img{filter:grayscale(.7) brightness(.8) drop-shadow(0 6px 6px rgba(0,0,0,.28));opacity:.75}
  .if-plot .lab{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);white-space:nowrap;padding:3px 8px;border-radius:999px;background:rgba(0,0,0,.62);color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;gap:3px;z-index:2}
  .if-plot.ready .lab{background:linear-gradient(180deg,#ffd75e,#e99a12);color:#3b2400;animation:ifBob 1s ease-in-out infinite}
  .if-plot.empty .lab{background:rgba(31,143,69,.9)}
  .if-plot .wat{position:absolute;right:-4px;top:0;width:32px;height:32px;border-radius:50%;border:2px solid #fff;background:linear-gradient(180deg,#5ec8ff,#1b7fd1);color:#fff;font-size:15px;display:grid;place-items:center;z-index:3;box-shadow:0 3px 8px rgba(0,0,0,.3)}
  .if-plot .wet{position:absolute;right:2px;top:4px;font-size:14px;z-index:3}
  @keyframes ifBob{50%{transform:translate(-50%,-4px)}}
  .if-pop{position:absolute;z-index:8;font-weight:900;font-size:18px;color:#fff;text-shadow:0 2px 6px #000;pointer-events:none;animation:ifUp 1.1s ease-out forwards}
  @keyframes ifUp{to{transform:translateY(-60px);opacity:0}}
  .if-panel{position:absolute;left:8px;right:8px;bottom:70px;z-index:5;max-height:62%;overflow:auto;border-radius:18px;padding:12px;background:rgba(12,22,30,.82);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.14);color:#fff}
  .if-panel h3{margin:0 0 8px;font-size:16px;display:flex;align-items:center;gap:6px}
  .if-row{display:flex;align-items:center;gap:10px;padding:9px;border-radius:13px;background:rgba(255,255,255,.07);margin-bottom:7px}
  .if-row .ic{width:42px;height:42px;flex:none;border-radius:11px;background:rgba(255,255,255,.1);display:grid;place-items:center;font-size:22px;overflow:hidden}
  .if-row .ic img{width:100%;height:100%;object-fit:contain}
  .if-row .t{flex:1;min-width:0}.if-row .t b{display:block;font-size:14px}.if-row .t small{opacity:.75;font-size:12px}
  .if-btn{border:0;border-radius:11px;padding:9px 12px;font-weight:800;font-size:13px;color:#3b2400;background:linear-gradient(180deg,#ffd75e,#f0a91b);white-space:nowrap;display:flex;align-items:center;gap:4px}
  .if-btn.g{color:#fff;background:linear-gradient(180deg,#43c96b,#1f8f45)}
  .if-btn.b{color:#fff;background:linear-gradient(180deg,#5ec8ff,#1b7fd1)}
  .if-btn:disabled{opacity:.45;filter:grayscale(.5)}
  .if-step{display:flex;align-items:center;gap:4px}
  .if-step button{width:28px;height:28px;border-radius:8px;border:0;background:rgba(255,255,255,.15);color:#fff;font-weight:900}
  .if-step span{min-width:24px;text-align:center;font-weight:800}
  .if-in{width:100%;padding:9px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.3);color:#fff;font-size:14px;margin-bottom:7px}
  .if-house{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:62%;text-align:center}
  .if-house img{width:100%;height:auto;filter:drop-shadow(0 18px 18px rgba(0,0,0,.45));animation:ifIn .5s ease}
  .if-house .lv{display:inline-block;margin-top:6px;padding:5px 14px;border-radius:999px;background:linear-gradient(180deg,#ffd75e,#e99a12);color:#3b2400;font-weight:900}
  @keyframes ifIn{from{transform:scale(.7);opacity:0}}
  .if-lb{list-style:none;margin:0;padding:0}
  .if-lb li{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.06);margin-bottom:6px;font-size:14px}
  .if-lb li.me{background:rgba(255,215,94,.22);border:1px solid #ffd75e}
  .if-lb .r{width:26px;text-align:center;font-weight:900}.if-lb .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .if-load{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-weight:700}
  .if-splash{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#fff;background:radial-gradient(ellipse at 50% 35%,#36c6e0,#0b6f8c 55%,#073b52)}
  .if-splash img{width:120px;height:120px;border-radius:28px;box-shadow:0 14px 34px rgba(0,0,0,.4);animation:ifFloat 2.4s ease-in-out infinite}
  .if-splash h1{margin:6px 0 0;font:900 30px/1.1 system-ui,sans-serif;letter-spacing:.02em;text-shadow:0 3px 0 #0a4f66,0 6px 14px rgba(0,0,0,.35)}
  .if-prog{width:62%;max-width:260px;height:14px;border-radius:999px;background:rgba(0,0,0,.3);border:2px solid rgba(255,255,255,.5);overflow:hidden}
  .if-prog i{display:block;height:100%;width:0;background:linear-gradient(180deg,#ffe27a,#f0a91b);transition:width .25s}
  .if-splash small{font-weight:700;opacity:.85}
  @keyframes ifFloat{50%{transform:translateY(-8px)}}
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function toast(m) {
    const el = document.getElementById("toast"); if (!el) return;
    el.textContent = m; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2400);
  }
  function haptic(t = "light") { try { tg?.HapticFeedback?.impactOccurred(t); } catch {} }
  async function call(path, body) {
    const r = await fetch(API + path, {
      method: body ? "POST" : "GET", cache: "no-store",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": tg?.initData || "" },
      body: body ? JSON.stringify(body) : undefined,
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || d.error) throw new Error(d.error || "Network error");
    return d;
  }
  function setState(d) {
    S = d; S.skew = Date.now() - d.now; // server/phone clock difference
    try { window.CityCoins?.set({ coins: d.coins }); } catch {}
  }
  const now = () => Date.now() - (S?.skew || 0);
  const fmt = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); const m = Math.floor(s / 60); return m ? `${m}m ${String(s % 60).padStart(2, "0")}s` : `${s}s`; };

  async function act(a, extra = {}, el) {
    if (busy) return; busy = true;
    try {
      const d = await call("/api/farm/act", { a, ...extra });
      setState(d); haptic(a === "harvest" ? "medium" : "light");
      if (el && d.msg) pop(el, d.msg);
      else if (d.msg) toast(d.msg);
      render();
    } catch (e) { toast(e.message); try { tg?.HapticFeedback?.notificationOccurred("error"); } catch {} }
    busy = false;
  }
  function pop(el, text) {
    const root = $("#if-root"); if (!root) return toast(text);
    const r = el.getBoundingClientRect(), R = root.getBoundingClientRect();
    const p = document.createElement("div"); p.className = "if-pop"; p.textContent = text;
    p.style.left = (r.left - R.left + r.width / 2 - 40) + "px"; p.style.top = (r.top - R.top) + "px";
    root.appendChild(p); setTimeout(() => p.remove(), 1100);
  }

  /* ---------- views ---------- */
  function hud() {
    return `<div class="if-hud"><span class="if-chip">🌽 ${S.corn}</span><span class="if-chip">🌱 ${S.seeds}</span><span class="if-chip">🏡 Lv${S.house}</span></div><span class="if-chip if-coins">${COIN} ${S.coins}</span><button class="if-x" data-close="1">✕</button>`;
  }
  function bar() {
    const b = (id, i, t) => `<button data-go="${id}" class="${view === id ? "on" : ""}"><i>${i}</i>${t}</button>`;
    return `<div class="if-bar">${b("map", "🗺️", "Map")}${b("farm", "🌽", "Farm")}${b("market", "🏪", "Market")}${b("home", "🏡", "Home")}${b("top", "🏆", "Top")}</div>`;
  }

  function mapView() {
    const spots = SPOTS.map((s) => `<button class="if-spot ${s.lock ? "lock" : "open"} ${s.start ? "start" : ""}" data-spot="${s.id}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%"><span class="if-tag">${s.lock ? "🔒 " : ""}${s.name}</span></button>`).join("");
    return `<div class="if-scroll" id="if-sc"><div class="if-map" id="if-map" style="width:${zoom * 100}%"><img src="${A}map.webp${V}" alt="Island map">${spots}<div class="if-water"></div></div></div>
      <div class="if-zoom"><button data-z="1">+</button><button data-z="-1">−</button></div>`;
  }

  function stage(bg, inner) {
    return `<div class="if-scene"><div class="if-stage"><img class="bg" src="${A}${bg}${V}" alt=""><div class="if-water"></div>${inner}</div></div>`;
  }

  function farmView() {
    const t = now();
    const plots = S.plots.map((p, k) => {
      const pos = PLOTS[k];
      let cls = "", img = "corn0", lab = "", extra = "";
      if (!p.owned) {
        cls = "locked";
        const next = k === S.plots.filter((x) => x.owned).length;
        lab = next ? `🔒 ${COIN}${p.price}` : "🔒";
      } else if (!p.planted) {
        cls = "empty"; lab = S.seeds > 0 ? "🌱 Plant" : "Need seeds";
      } else if (p.ready <= t) {
        cls = "ready"; img = "corn3"; lab = "🌽 Harvest";
      } else {
        const prog = (t - p.planted) / Math.max(1, p.ready - p.planted);
        img = prog < 0.5 ? "corn1" : "corn2";
        lab = `⏳ <span data-left="${p.ready}">${fmt(p.ready - t)}</span>`;
        extra = p.watered ? `<span class="wet">💧</span>` : `<span class="wat" data-water="${k}">💧</span>`;
      }
      return `<button class="if-plot ${cls}" data-plot="${k}" style="left:${pos.x}%;top:${pos.y}%"><img src="${A}${img}.webp${V}" alt="">${extra}<span class="lab">${lab}</span></button>`;
    }).join("");
    return stage("farm.webp", plots);
  }

  function marketView() {
    const r = S.rules, n = marketView.n || 5;
    const plotsOwned = S.plots.filter((x) => x.owned).length;
    return stage("market.webp", `<div class="if-back"></div>`) + `
      <div class="if-panel">
        <h3>🏪 Market</h3>
        <div class="if-row"><div class="ic"><img src="${A}corn1.webp${V}" alt=""></div><div class="t"><b>Corn seeds</b><small>${COIN}${r.seedPrice} each · grows in ${Math.round(r.growMs / 60000)} min</small></div>
          <div class="if-step"><button data-n="-1">−</button><span>${n}</span><button data-n="1">+</button></div>
          <button class="if-btn g" data-buy="seeds">${COIN}${n * r.seedPrice}</button></div>
        <div class="if-row"><div class="ic"><img src="${A}corn3.webp${V}" alt=""></div><div class="t"><b>Sell corn</b><small>${COIN}${r.cornSell} each · you have ${S.corn}</small></div>
          <button class="if-btn" data-sell="1" ${S.corn < 1 ? "disabled" : ""}>Sell 1</button><button class="if-btn" data-sell="all" ${S.corn < 1 ? "disabled" : ""}>All</button></div>
        <div class="if-row"><div class="ic"><img src="${A}corn0.webp${V}" alt=""></div><div class="t"><b>Farm land</b><small>${plotsOwned}/${S.plots.length} plots${r.nextPlotPrice ? ` · next plot` : " · all yours"}</small></div>
          ${r.nextPlotPrice ? `<button class="if-btn g" data-buy="plot">${COIN}${r.nextPlotPrice}</button>` : ""}</div>
        <div class="if-row"><div class="ic"><img src="${A}house${Math.min(S.house + 1, 10)}.webp${V}" alt=""></div><div class="t"><b>Build house</b><small>${S.house < r.houseMax ? `Lv${S.house} → Lv${S.house + 1}` : "Max level"}</small></div>
          ${S.house < r.houseMax ? `<button class="if-btn g" data-buy="house">${COIN}${r.nextHouseCost}</button>` : ""}</div>
        <div class="if-row" style="flex-wrap:wrap"><div class="ic">🤝</div><div class="t"><b>Trade</b><small>Send corn to a friend</small></div>
          <input class="if-in" id="if-to" placeholder="@username or Telegram ID" autocomplete="off">
          <input class="if-in" id="if-am" type="number" min="1" placeholder="Corn amount" style="width:60%;margin:0">
          <button class="if-btn b" data-send="1" style="margin-left:auto">Send 🌽</button></div>
      </div>`;
  }

  function homeView() {
    const r = S.rules, lv = S.house;
    return stage("home.webp", `<div class="if-back"></div><div class="if-house"><img src="${A}house${lv}.webp${V}" alt="House"><span class="lv">🏡 House Lv${lv}</span></div>`) + `
      <div class="if-panel">
        <div class="if-row"><div class="ic">🌽</div><div class="t"><b>Harvest bonus</b><small>${r.perHarvest} corn per harvest · +1 every 3 house levels</small></div></div>
        <div class="if-row"><div class="ic"><img src="${A}house${Math.min(lv + 1, 10)}.webp${V}" alt=""></div><div class="t"><b>${lv < r.houseMax ? `Upgrade to Lv${lv + 1}` : "Max level 🎉"}</b><small>${lv < r.houseMax ? "Bigger house, higher rank" : "Skins coming soon"}</small></div>
          ${lv < r.houseMax ? `<button class="if-btn g" data-buy="house">${COIN}${r.nextHouseCost}</button>` : ""}</div>
      </div>`;
  }

  function topView() {
    return stage("map.webp", `<div class="if-back" style="background:rgba(0,0,0,.45)"></div>`) + `
      <div class="if-panel" style="max-height:78%;top:50px;bottom:70px"><h3>🏆 Island Ranking</h3><div id="if-lb"><div class="muted">Loading…</div></div></div>`;
  }
  async function loadTop() {
    try {
      const d = await call("/api/farm/top");
      const el = $("#if-lb"); if (!el) return;
      const medal = (n) => ["🥇", "🥈", "🥉"][n - 1] || n;
      el.innerHTML = `<ul class="if-lb">${d.top.map((x) => `<li class="${x.me ? "me" : ""}"><span class="r">${medal(x.rank)}</span><span class="n">${esc(x.name)}</span><span>🏡${x.house}</span><span>⭐${x.xp}</span></li>`).join("") || "<li>No farmers yet</li>"}</ul>
        ${d.mine && !d.top.some((x) => x.me) ? `<ul class="if-lb"><li class="me"><span class="r">${d.mine.rank}</span><span class="n">You</span><span>🏡${d.mine.house}</span><span>⭐${d.mine.xp}</span></li></ul>` : ""}`;
    } catch (e) { const el = $("#if-lb"); if (el) el.textContent = e.message; }
  }

  function render() {
    const root = $("#if-root"); if (!root) return;
    if (!S) { root.innerHTML = `<div class="if-load">🏝️ Loading Island City…</div><button class="if-x" data-close="1">✕</button>`; return; }
    const keepScroll = view === "map" && $("#if-sc") ? [$("#if-sc").scrollLeft, $("#if-sc").scrollTop] : null;
    const body = view === "farm" ? farmView() : view === "market" ? marketView() : view === "home" ? homeView() : view === "top" ? topView() : mapView();
    root.innerHTML = body + hud() + bar();
    if (view === "map") {
      const sc = $("#if-sc");
      if (keepScroll) { sc.scrollLeft = keepScroll[0]; sc.scrollTop = keepScroll[1]; }
      else if (!render.mapped) { render.mapped = true; sc.scrollTop = sc.scrollHeight; } // start near the starter island
    }
    if (view === "top") loadTop();
  }

  function go(v) { view = v; render(); haptic(); }

  function onClick(e) {
    const t = e.target.closest("button,[data-water]"); if (!t || !$("#if-root").contains(t)) return;
    const d = t.dataset;
    if (d.close) return closeGame();
    if (d.go) return go(d.go);
    if (d.spot) {
      const s = SPOTS.find((x) => x.id === d.spot);
      if (s.lock) return toast(`🔒 ${s.name} opens in a future update`);
      return go(s.id);
    }
    if (d.z) { zoom = Math.max(1, Math.min(3, zoom + Number(d.z) * 0.5)); return zoomTo(zoom); }
    if (d.water !== undefined) { e.stopPropagation(); return act("water", { i: Number(d.water) }, t); }
    if (d.plot !== undefined) {
      const k = Number(d.plot), p = S.plots[k];
      if (!p.owned) {
        const owned = S.plots.filter((x) => x.owned).length;
        if (k !== owned) return toast("Unlock the plots in order");
        return confirmBuy(`Buy plot #${k + 1} for ${p.price} City Coins?`, () => act("buyPlot", {}, t));
      }
      if (!p.planted) { if (S.seeds < 1) { toast("No seeds. Buy corn seeds at the Market 🏪"); return; } return act("plant", { i: k }, t); }
      if (p.ready <= now()) return act("harvest", { i: k }, t);
      return toast(p.watered ? `Ready in ${fmt(p.ready - now())}` : "Tap 💧 to grow 2x faster");
    }
    if (d.n) { marketView.n = Math.max(1, Math.min(100, (marketView.n || 5) + Number(d.n) * (marketView.n >= 10 && Number(d.n) > 0 ? 5 : 1))); return render(); }
    if (d.buy === "seeds") return act("buySeeds", { n: marketView.n || 5 }, t);
    if (d.buy === "plot") return confirmBuy(`Buy plot #${S.plots.filter((x) => x.owned).length + 1} for ${S.rules.nextPlotPrice} City Coins?`, () => act("buyPlot", {}, t));
    if (d.buy === "house") return confirmBuy(`Upgrade house to Lv${S.house + 1} for ${S.rules.nextHouseCost} City Coins?`, () => act("upgrade", {}, t));
    if (d.sell) return act("sell", { n: d.sell === "all" ? S.corn : 1 }, t);
    if (d.send) {
      const to = $("#if-to").value.trim(), n = Number($("#if-am").value);
      if (!to || !(n > 0)) return toast("Enter a username and amount");
      return confirmBuy(`Send ${n} corn to ${to}?`, () => act("sendCorn", { to, n }, t));
    }
  }
  function confirmBuy(text, ok) {
    if (tg?.showConfirm) { try { return tg.showConfirm(text, (y) => y && ok()); } catch {} }
    if (confirm(text)) ok();
  }
  function zoomTo(z) {
    const sc = $("#if-sc"), m = $("#if-map"); if (!sc || !m) return;
    const cx = (sc.scrollLeft + sc.clientWidth / 2) / m.offsetWidth, cy = (sc.scrollTop + sc.clientHeight / 2) / m.offsetHeight;
    m.style.transition = "none"; m.style.width = z * 100 + "%";
    sc.scrollLeft = cx * m.offsetWidth - sc.clientWidth / 2; sc.scrollTop = cy * m.offsetHeight - sc.clientHeight / 2;
  }
  // pinch to zoom on the map
  let pinch = null;
  function onTouch(e) {
    if (view !== "map") return;
    if (e.type === "touchstart" && e.touches.length === 2) {
      pinch = { d: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), z: zoom };
    } else if (e.type === "touchmove" && pinch && e.touches.length === 2) {
      e.preventDefault();
      const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      zoom = Math.max(1, Math.min(3, pinch.z * d / pinch.d)); zoomTo(zoom);
    } else if (e.type === "touchend") pinch = null;
  }

  function tick() {
    if (!S || view !== "farm") return;
    let redraw = false;
    document.querySelectorAll("[data-left]").forEach((el) => {
      const left = Number(el.dataset.left) - now();
      if (left <= 0) redraw = true; else el.textContent = fmt(left);
    });
    // growth stage change at 50%
    S.plots.forEach((p, k) => {
      if (!p.planted || p.ready <= now()) return;
      const half = p.planted + (p.ready - p.planted) / 2, img = document.querySelector(`[data-plot="${k}"] img`);
      if (img && now() >= half && img.src.includes("corn1")) redraw = true;
    });
    if (redraw) render();
  }

  async function load() {
    try { setState(await call("/api/farm")); }
    catch (e) { const root = $("#if-root"); if (root) root.innerHTML = `<div class="if-load">${esc(e.message)}</div>`; return; }
    render();
  }

  async function boot(root) {
    const imgs = ["map", "farm", "market", "home", "corn0", "corn1", "corn2", "corn3", "house1"];
    const total = imgs.length + 1; let done = 0;
    const step = () => { done++; const pc = Math.round(done / total * 100); const g = $("#if-pg"), t = $("#if-pt"); if (g) g.style.width = pc + "%"; if (t) t.textContent = `Loading… ${pc}%`; };
    const pics = imgs.map((n) => new Promise((ok) => { const i = new Image(); i.onload = i.onerror = () => { step(); ok(); }; i.src = A + n + ".webp" + V; }));
    let err = "";
    const data = (async () => {
      if (!(API && tg?.initData)) { err = "Open in Telegram to play 🏝️"; step(); return; }
      try { setState(await call("/api/farm")); } catch (e) { err = e.message === "Not found" ? "Server not updated yet. Deploy the Worker." : e.message; }
      step();
    })();
    await Promise.all([...pics, data, new Promise((r) => setTimeout(r, 900))]);
    if (!$("#if-root")) return;
    if (err) { const t = $("#if-pt"); if (t) t.textContent = err; return; }
    render();
  }
  function openGame() {
    if ($("#if-root")) return;
    const root = document.createElement("div"); root.id = "if-root";
    document.body.appendChild(root); document.body.classList.add("if-open");
    root.addEventListener("click", onClick);
    root.addEventListener("touchstart", onTouch, { passive: true });
    root.addEventListener("touchmove", onTouch, { passive: false });
    root.addEventListener("touchend", onTouch);
    view = "map"; render.mapped = false; S = null;
    root.innerHTML = `<div class="if-splash" id="if-splash"><img src="${A}icon.webp${V}" alt=""><h1>Island City</h1><div class="if-prog"><i id="if-pg"></i></div><small id="if-pt">Loading… 0%</small></div><button class="if-x" data-close="1" style="z-index:21">✕</button>`;
    boot(root);
    clearInterval(timer); timer = setInterval(tick, 1000);
    try { tg?.BackButton?.show(); tg?.BackButton?.onClick(closeGame); tg?.disableVerticalSwipes?.(); } catch {}
    haptic("medium");
  }
  function closeGame() {
    $("#if-root")?.remove(); document.body.classList.remove("if-open"); clearInterval(timer);
    try { tg?.BackButton?.offClick(closeGame); tg?.BackButton?.hide(); tg?.enableVerticalSwipes?.(); } catch {}
    try { window.CityCoins?.reload?.(); } catch {}
  }
  function mount() {
    const host = document.getElementById("game-root"); if (!host) return;
    host.innerHTML = `<div class="if-apps"><button class="if-app" id="if-open"><img src="${A}icon.webp${V}" alt="Island City">Island City</button></div>`;
    $("#if-open").onclick = openGame;
    document.addEventListener("visibilitychange", () => { if (!document.hidden && $("#if-root") && tg?.initData) load(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  window.IslandFarm = { reload: load, go, open: openGame, close: closeGame };
})();
