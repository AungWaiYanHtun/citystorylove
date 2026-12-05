/* Island City: one living world map (Clash-of-Clans style).
   The map art has no player buildings. Your house, corn plots and the market are drawn on top
   from your real game state: a Lv1 house is a tiny hut on the map and it grows when you upgrade.
   Server (Cloudflare Worker, Bank Durable Object): GET /api/farm, POST /api/farm/act {a,i,n,to}, GET /api/farm/top */
(function () {
  const tg = window.Telegram?.WebApp;
  const API = (window.VIDEOSPACE_CONFIG?.GAME_API_URL || "").replace(/\/$/, "");
  const A = "assets/farm/";
  const V = "?v=12";
  const COIN = '<img src="assets/coin.png" class="if-coin" alt="">';
  let S = null, zoom = 2, timer = 0, busy = false, modal = "", sellN = 5;

  /* World layout, in percent of the map image (2048x3669, HD). */
  const HOUSE = { x: 30, base: 50, w: (lv) => 10 + lv * 1.4 };        // centre x, bottom y, width by level
  /* The four stalls already drawn on the market plaza: two open, two kept for future features. */
  const SHOPS = [
    { id: "crops", name: "Crops shop", x: 68.5, y: 45.9 },
    { id: "meat", name: "Chicken & Pork shop", x: 81.8, y: 45.8 },
    { id: "s3", name: "Shop", x: 61.6, y: 48.3, locked: true },
    { id: "s4", name: "Shop", x: 88.3, y: 47.6, locked: true },
  ];
  /* Plots: players place them anywhere on the farm island grass (build mode). */
  const PW = 11.5, PH = 4.53;                                             // plot size, % of map width / height
  const AREA = { x0: 20, x1: 90, y0: 60.5, y1: 76 };                   // same bounds the server checks
  const MASK = { x0: 150, y0: 800, cell: 4, nx: 150, ny: 70, bits: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P8fAAAAAAAAAAAAAAAAAAAAwP//BwAAAAAAAAAAAAAAAAAAAP7//QEAIAAAAAAAAAAAAAAAAMD//uMHAP4AAAAAAAAAAAAAAADw////DwB/AAAAAAAAAAAAAADg/P///w/MBwAAAAAAAAAAAAAA+P/////D/wAAAAAAAAAAAAAAQPz/////+z8AEAAAAAAAAAAAABz///////8fAB4AAAAAAAAAAICP////////HwAeAAAAAAAAAADwg/////////+DDwAAAAAAAAAA/oD/////////+w8AAAAAAAAAgCH+//////////8HAAAAAAAAADDw////////////BwAAAAAAAAAe/////////////wMAAAAAAACA//////////////8DAAAAAAAA8P//////////////BwAAAAAAAP7//////////////z8AAAAAAID3////////////////AwAAAABw8v//////////////xwEAAAAA/v////////////////AHAAAAgP///////////////3/wAQAAAPD///////////////8PPgYAAAD8////////////////34cHAACA///////////////////wAQAAoP////////////////8H/AAAAIj/////////////////Dz4AAADw/////////////////38eAAAA8P////////////////8DBwAAAPj///////////////9/4AEAAAD+////////////////PzgAAGDg/////////////////x8PAAD8////////////////////AwAAP///////////////////fwAAYD/+/////////////////x8AAGiO//////////////////8DAACA/////////////////+B/AAAA+P///////////////x/4HwAAAPD////////////////H/wMAAMD78////////////////38AAIDhf/j///////////////sPAABg5B/4////////////////AQAALucf/v//////////////fwAAgI//Af/////////////v/w8AAODj//H///////////////8BAAD48f///////////////4E/AAAAfvj//////////////3z4BwAAAD/c+////////////x8P8AAAAMAP8Pn///////////8DAAwAAADg4QT8/////////v/PANABAAAA8B8Av/7/////T///MQA/AAAAAPwPwOf////////////4AQAAAAD8H/z/////////////HwAAAAAA+P///////////////wAAAAAAAAD//////////////wMAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=" }; // farm-island grass, 4px cells
  const maskBits = (() => { const b = atob(MASK.bits), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; })();
  function isGrass(xp, yp) {
    const cx = Math.floor((xp * 7.68 - MASK.x0) / MASK.cell), cy = Math.floor((yp * 13.76 - MASK.y0) / MASK.cell);
    if (cx < 0 || cy < 0 || cx >= MASK.nx || cy >= MASK.ny) return false;
    const i = cy * MASK.nx + cx; return !!(maskBits[i >> 3] & (1 << (i & 7)));
  }
  function spotOk(x, y, self) {
    if (!(x >= AREA.x0 && x + PW <= AREA.x1 && y >= AREA.y0 && y + PH <= AREA.y1)) return false;
    let bad = 0, all = 0;
    for (let gx = x + PW * 0.04; gx <= x + PW * 0.96; gx += 0.5) for (let gy = y + PH * 0.05; gy <= y + PH * 0.97; gy += 0.3) { all++; if (!isGrass(gx, gy)) bad++; }
    if (bad / all > 0.15) return false;
    return !S.plots.some((p, k) => p.owned && k !== self && p.x != null && Math.abs(p.x - x) < PW + 0.8 && Math.abs(p.y - y) < PH + 0.4);
  }
  function firstFree() {
    for (let y = AREA.y0; y + PH <= AREA.y1; y += 0.5) for (let x = AREA.x0; x + PW <= AREA.x1; x += 0.5) if (spotOk(x, y, -1)) return { x, y };
    return null;
  }
  let edit = false, sel = -1, ghost = null, drag = null;
  const LOCKED = [
    { name: "Jungle", x: 25, y: 13 }, { name: "Lighthouse", x: 85, y: 12 }, { name: "Coop Isle", x: 53, y: 29 },
    { name: "Windmill", x: 12, y: 33 }, { name: "Ranch", x: 86, y: 33 }, { name: "Mine", x: 11, y: 64 },
    { name: "Sand Isle", x: 91, y: 79 }, { name: "Fishing Isle", x: 53, y: 82 },
  ];
  const HOME_FOCUS = { x: 45, y: 60 };

  const css = `
  #if-root{position:fixed;inset:0;z-index:200;overflow:hidden;background:#27b7cf;user-select:none;-webkit-user-select:none}
  #if-root img{-webkit-user-drag:none;user-select:none}
  body.if-open{overflow:hidden}body.if-open #csl-nav,body.if-open #cc-pill{display:none!important}
  .if-apps{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:16px 10px;padding:16px 4px}
  .if-app{border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:7px;color:var(--text);font-size:13px;font-weight:700}
  .if-app img{width:72px;height:72px;border-radius:18px;box-shadow:0 6px 16px rgba(0,0,0,.28);transition:transform .15s}
  .if-app:active img{transform:scale(.92)}
  .if-coin{width:16px;height:16px;vertical-align:-3px}
  .if-top{position:absolute;left:8px;right:8px;top:calc(8px + env(safe-area-inset-top,0px));z-index:6;display:flex;gap:6px;align-items:center}
  .if-chip{display:flex;align-items:center;gap:4px;padding:5px 10px;border-radius:999px;background:rgba(10,20,30,.62);backdrop-filter:blur(6px);color:#fff;font-weight:800;font-size:13px;border:1px solid rgba(255,255,255,.15)}
  .if-x{margin-left:auto;width:36px;height:36px;flex:none;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(10,20,30,.62);color:#fff;font-size:18px;font-weight:800}
  .if-bar{position:absolute;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:6;display:flex;gap:6px;padding:6px;border-radius:18px;background:rgba(10,20,30,.62);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.14)}
  .if-bar button{flex:1;border:0;border-radius:13px;background:none;color:#dfe9ef;font-size:11px;font-weight:700;padding:5px 0;display:flex;flex-direction:column;align-items:center;gap:1px}
  .if-bar button i{font-style:normal;font-size:20px;line-height:1.1}
  .if-zoom{position:absolute;right:8px;top:calc(56px + env(safe-area-inset-top,0px));z-index:6;display:flex;flex-direction:column;gap:6px}
  .if-zoom button{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(10,20,30,.62);color:#fff;font-size:20px;font-weight:800}
  .if-scroll{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;touch-action:pan-x pan-y}
  .if-scroll::-webkit-scrollbar{display:none}
  .if-map{position:relative;margin:0 auto;font-size:calc(var(--z,2) * 5.5px)}
  .if-map>img.bg{display:block;width:100%;height:auto}
  .if-water{position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.07) 50%,transparent 60%);background-size:300% 300%;animation:ifShine 7s linear infinite;mix-blend-mode:screen}
  @keyframes ifShine{from{background-position:100% 0}to{background-position:-200% 0}}
  .if-obj{position:absolute;border:0;background:none;padding:0;transform:translateX(-50%)}
  .if-obj>img{display:block;width:100%;height:auto;filter:drop-shadow(0 .6em .6em rgba(0,0,0,.3))}
  .if-obj:active>img{transform:scale(.96)}
  .if-name{position:absolute;left:50%;top:100%;transform:translate(-50%,-40%);white-space:nowrap;padding:.25em .8em;border-radius:999px;font-size:1em;font-weight:900;display:flex;align-items:center;gap:.3em;box-shadow:0 .2em .6em rgba(0,0,0,.3)}
  .if-name.gold{background:linear-gradient(180deg,#ffd75e,#e99a12);color:#3b2400}
  .if-name.green{background:linear-gradient(180deg,#43c96b,#1f8f45);color:#fff}
  .if-up{display:inline-grid;place-items:center;width:1.4em;height:1.4em;border-radius:50%;background:#1f8f45;color:#fff;border:.12em solid #fff;font-size:.9em}
  .if-badge{position:absolute;left:50%;top:-.4em;transform:translateX(-50%);width:1.8em;height:1.8em;font-size:1em;font-weight:900;animation:ifBob 1s ease-in-out infinite}
  .if-shop{position:absolute;width:9%;height:7%;transform:translate(-50%,-50%);border:0;background:none;padding:0;border-radius:1em}
  .if-shop:active{background:rgba(255,255,255,.25)}
  .if-plot{position:absolute;width:${PW}%;aspect-ratio:119/84;border:0;background:none;padding:0}
  .if-plot>img.soil{position:absolute;inset:0;width:100%;height:100%}
  .if-plot>img.crop{position:absolute;left:7%;width:86%;bottom:8%;height:auto;pointer-events:none}
  .if-plot.movable{outline:.15em dashed rgba(255,255,255,.85);outline-offset:.1em;border-radius:.3em}
  .if-plot.ghost{z-index:5;touch-action:none;cursor:grab;border-radius:.3em;outline:.25em solid;outline-offset:.1em;animation:ifLift 1s ease-in-out infinite}
  .if-plot.ghost.ok{outline-color:#43e06b;background:rgba(67,224,107,.25)}
  .if-plot.ghost.bad{outline-color:#ff4b4b;background:rgba(255,75,75,.3)}
  @keyframes ifLift{50%{transform:translateY(-.3em)}}
  .if-gbtns{position:absolute;z-index:6;transform:translateX(-50%);display:flex;gap:.5em}
  .if-gbtns .if-btn{font-size:1.1em;padding:.5em .9em}
  .if-build{position:absolute;left:50%;transform:translateX(-50%);top:calc(52px + env(safe-area-inset-top,0px));z-index:6;display:flex;gap:6px;align-items:center;white-space:nowrap;padding:6px 8px 6px 12px;border-radius:14px;background:rgba(10,20,30,.72);color:#fff;font-size:12px;font-weight:700}
  .if-bar button.on{background:rgba(67,224,107,.3);color:#fff}
  .if-plot .lab{position:absolute;left:50%;bottom:-.6em;transform:translateX(-50%);white-space:nowrap;padding:.2em .6em;border-radius:999px;background:rgba(0,0,0,.62);color:#fff;font-size:.85em;font-weight:800;display:flex;align-items:center;gap:.2em;z-index:2}
  .if-plot .lab .if-coin{width:1.2em;height:1.2em;vertical-align:-.2em}
  .if-plot.ready .lab{background:linear-gradient(180deg,#ffd75e,#e99a12);color:#3b2400;animation:ifBob 1s ease-in-out infinite}
  .if-plot.empty .lab{background:rgba(31,143,69,.92)}
  .if-plot .wat{position:absolute;right:-.3em;top:-.2em;width:2.2em;height:2.2em;border-radius:50%;border:.15em solid #fff;background:linear-gradient(180deg,#5ec8ff,#1b7fd1);color:#fff;font-size:.9em;display:grid;place-items:center;z-index:3}
  .if-plot .wet{position:absolute;right:0;top:0;font-size:.9em;z-index:3}
  @keyframes ifBob{50%{transform:translate(-50%,-.3em)}}
  .if-lock{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;padding:.15em .6em;border-radius:999px;background:rgba(0,0,0,.5);color:#fff;font-size:.8em;font-weight:700;border:0;opacity:.85}
  .if-tip{position:absolute;transform:translate(-50%,0);z-index:4;white-space:nowrap;padding:.4em .9em;border-radius:1em;background:rgba(255,255,255,.95);color:#173b2a;font-weight:800;font-size:1em;box-shadow:0 .3em .8em rgba(0,0,0,.25);animation:ifBob2 1.4s ease-in-out infinite;pointer-events:none}
  @keyframes ifBob2{50%{transform:translate(-50%,-.3em)}}
  .if-pop{position:absolute;z-index:8;font-weight:900;font-size:18px;color:#fff;text-shadow:0 2px 6px #000;pointer-events:none;animation:ifUp 1.1s ease-out forwards}
  @keyframes ifUp{to{transform:translateY(-60px);opacity:0}}
  .if-modal{position:absolute;inset:0;z-index:15;background:rgba(0,0,0,.5);display:flex;align-items:flex-end}
  .if-panel{position:relative;margin:8px;margin-bottom:calc(8px + env(safe-area-inset-bottom,0px));width:calc(100% - 16px);max-height:82%;overflow:auto;border-radius:18px;padding:12px;background:rgba(12,22,30,.92);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.14);color:#fff}
  .if-panel h3{margin:0 0 8px;font-size:16px;display:flex;align-items:center;gap:6px}
  .if-panel .hx{position:absolute;right:10px;top:8px;border:0;background:none;color:#fff;font-size:22px}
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
  .if-house{text-align:center;margin:4px 0 10px}
  .if-house img{width:40%;height:auto;filter:drop-shadow(0 12px 12px rgba(0,0,0,.45))}
  .if-lb{list-style:none;margin:0;padding:0}
  .if-lb li{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.06);margin-bottom:6px;font-size:14px}
  .if-lb li.me{background:rgba(255,215,94,.22);border:1px solid #ffd75e}
  .if-lb .r{width:26px;text-align:center;font-weight:900}.if-lb .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .if-load{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-weight:700;padding:20px;text-align:center}
  .if-splash{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#fff;background:radial-gradient(ellipse at 50% 35%,#36c6e0,#0b6f8c 55%,#073b52)}
  .if-splash img{width:120px;height:120px;border-radius:28px;box-shadow:0 14px 34px rgba(0,0,0,.4);animation:ifFloat 2.4s ease-in-out infinite}
  .if-splash h1{margin:6px 0 0;font:900 30px/1.1 system-ui,sans-serif;letter-spacing:.02em;text-shadow:0 3px 0 #0a4f66,0 6px 14px rgba(0,0,0,.35)}
  .if-prog{width:62%;max-width:260px;height:14px;border-radius:999px;background:rgba(0,0,0,.3);border:2px solid rgba(255,255,255,.5);overflow:hidden}
  .if-prog i{display:block;height:100%;width:0;background:linear-gradient(180deg,#ffe27a,#f0a91b);transition:width .25s}
  .if-splash small{font-weight:700;opacity:.85}
  .if-splash .if-x{position:absolute;right:8px;top:calc(8px + env(safe-area-inset-top,0px))}
  @keyframes ifFloat{50%{transform:translateY(-8px)}}
  #if-fx{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
  #if-fx>*{position:absolute;pointer-events:none}
  .fx-wm{inset:0;overflow:hidden;-webkit-mask:url(${A}fx/water_m.webp${V}) 0 0/100% 100% no-repeat;mask:url(${A}fx/water_m.webp${V}) 0 0/100% 100% no-repeat}
  .fx-wm i{position:absolute;left:-15%;top:-10%;width:130%;height:120%;background:url(${A}fx/wave.webp${V}) 0 0/10% auto repeat;opacity:.5;animation:fxW1 16s linear infinite;will-change:transform}
  .fx-wm i.fx-w2{background-size:15% auto;opacity:.28;transform:scaleX(-1);animation:fxW2 23s linear infinite}
  @keyframes fxW1{from{transform:translate3d(0,0,0)}to{transform:translate3d(10%,6.05%,0)}}
  @keyframes fxW2{from{transform:translate3d(0,0,0)}to{transform:translate3d(-15%,9.07%,0)}}
  .fx-foam{left:0;top:0;width:100%;height:100%;opacity:.6;animation:fxFoam 3.6s ease-in-out infinite}
  .fx-foam.f2{animation-delay:-1.8s;opacity:.0}
  @keyframes fxFoam{0%,100%{opacity:.25}50%{opacity:.85}}
  .fx-sp{width:1.1%;aspect-ratio:1;margin:-.55% 0 0 -.55%;background:radial-gradient(circle,#fff 0 12%,rgba(255,255,255,.7) 18%,transparent 40%),linear-gradient(90deg,transparent 46%,#fff 50%,transparent 54%),linear-gradient(0deg,transparent 46%,#fff 50%,transparent 54%);border-radius:50%;opacity:0;animation:fxSp 4.5s ease-in-out infinite}
  @keyframes fxSp{0%,70%,100%{opacity:0;transform:scale(.2) rotate(0)}82%{opacity:.95;transform:scale(1) rotate(20deg)}}
  .fx-fall{overflow:hidden;-webkit-mask:url(${A}fx/fall_m.webp${V}) 0 0/100% 100%;mask:url(${A}fx/fall_m.webp${V}) 0 0/100% 100%}
  .fx-fall i{position:absolute;left:0;top:-100%;width:100%;height:200%;background:url(${A}fx/fall.webp${V}) 0 0/40% auto repeat;opacity:.85;animation:fxFall .9s linear infinite}
  @keyframes fxFall{from{transform:translateY(0)}to{transform:translateY(16.1%)}}
  .fx-tr{background-image:url(${A}world.webp${V});background-repeat:no-repeat;transform-origin:50% 100%;-webkit-mask:radial-gradient(closest-side,#000 62%,transparent 100%);mask:radial-gradient(closest-side,#000 62%,transparent 100%);animation:fxSway 3s ease-in-out infinite alternate;will-change:transform}
  @keyframes fxSway{0%{transform:skewX(calc(var(--a) * -1)) rotate(calc(var(--a) * -.25))}100%{transform:skewX(var(--a)) rotate(calc(var(--a) * .25))}}
  .fx-an{transform:translate(-50%,-100%)}
  .fx-an::before{content:"";position:absolute;left:12%;right:16%;bottom:0;height:14%;border-radius:50%;background:rgba(0,0,0,.2);filter:blur(1px)}
  .fx-an i{position:absolute;inset:0;background-repeat:no-repeat;background-size:100% 100%;display:none}
  .fx-an.flip i{transform:scaleX(-1)}
  .fx-an i.e{display:block;animation:fxEat 1.4s ease-in-out infinite}
  .fx-an.idle i.e{display:none}.fx-an.idle i.s{display:block}
  .fx-an.walk i.e,.fx-an.walk i.s{display:none}
  .fx-an.walk i.w{display:block;background-size:400% 100%;animation:fxWalk .5s steps(4) infinite}
  @keyframes fxWalk{from{background-position:0 0}to{background-position:133.333% 0}}
  @keyframes fxEat{0%,100%{translate:0 0}50%{translate:0 1.5%}}
  .fx-gl{left:-6%;width:2.2%;aspect-ratio:105/220;animation:fxFly 50s linear infinite}
  .fx-gl i,.fx-gl s{position:absolute;inset:0;background:url(${A}fx/gull.webp${V}) 0 0/100% 100% no-repeat}
  .fx-gl i.wg,.fx-gl s{animation:fxFlapW 2.8s ease-in-out infinite;animation-delay:inherit}
  .fx-gl i.bd{background-image:url(${A}fx/gull_b.webp${V})}
  .fx-gl s{filter:brightness(0) blur(1.5px);opacity:.16;translate:90% 160%}
  @keyframes fxFly{0%{transform:translate(0,0) rotate(0)}25%{transform:translate(1275%,40%) rotate(4deg)}50%{transform:translate(2550%,-25%) rotate(-4deg)}75%{transform:translate(3825%,30%) rotate(3deg)}100%{transform:translate(5100%,0) rotate(0)}}
  @keyframes fxFlapW{0%,40%,100%{transform:scaleY(1)}5%,15%,25%{transform:scaleY(.28)}10%,20%,30%{transform:scaleY(1.04)}35%{transform:scaleY(.55)}}
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const FX_TREES = [[5.86, 5.49, 5.86, 2.55], [0.0, 8.18, 5.86, 2.84], [2.29, 11.74, 6.35, 3.12], [7.23, 11.45, 5.86, 2.84], [15.04, 14.94, 5.86, 2.84], [23.34, 4.54, 4.88, 2.27], [26.86, 6.06, 4.88, 2.27], [24.66, 9.63, 5.37, 2.55], [40.67, 9.41, 5.37, 2.55], [45.36, 10.94, 5.37, 2.55], [0.98, 27.1, 3.91, 4.25], [4.54, 26.7, 3.42, 3.97], [21.0, 35.9, 8.79, 4.54], [30.76, 35.9, 8.79, 4.54], [41.41, 36.18, 7.81, 3.97], [46.73, 38.72, 7.32, 3.69], [9.03, 40.91, 7.32, 3.69], [5.37, 43.23, 6.84, 3.4], [3.42, 37.69, 4.88, 2.27], [85.69, 36.26, 8.3, 4.25], [91.7, 34.14, 6.84, 3.69], [95.12, 37.78, 5.86, 3.4], [49.9, 24.68, 4.88, 2.55], [28.32, 58.34, 7.81, 2.84], [82.42, 62.38, 7.81, 2.84], [19.38, 69.25, 7.32, 2.84], [61.04, 76.37, 6.84, 2.55], [62.01, 60.87, 4.88, 1.7], [73.73, 72.76, 4.88, 1.7], [4.88, 74.21, 9.77, 4.25], [18.07, 80.55, 6.84, 5.1], [25.88, 81.7, 6.84, 4.54], [70.8, 81.16, 6.84, 4.54], [78.61, 81.98, 6.84, 3.97]];
  const FX_SPARKS = [[47.85, 91.33, 1.6], [5.76, 3.11, 3.16], [93.99, 21.94, 1.35], [96.48, 69.66, 3.94], [0.34, 53.5, 3.64], [66.46, 9.68, 3.2], [25.39, 3.05, 0.6], [94.82, 73.37, 3.75], [26.17, 2.37, 0.06], [42.19, 3.11, 1.01], [63.18, 8.09, 2.68], [30.86, 79.94, 2.57], [18.41, 80.59, 1.46], [54.35, 4.42, 3.62], [65.38, 9.98, 1.12], [52.1, 9.35, 2.43], [52.88, 13.57, 1.82], [40.33, 34.81, 2.51], [7.37, 1.69, 0.07], [98.97, 60.94, 3.34], [68.51, 22.16, 3.33], [69.48, 6.05, 3.35], [58.59, 5.04, 1.84], [89.16, 0.38, 1.05], [36.57, 0.11, 1.34], [72.12, 11.69, 1.51], [52.73, 0.35, 1.83], [26.66, 1.39, 1.93], [39.84, 34.78, 3.91], [94.58, 1.94, 1.16], [77.34, 23.41, 3.67], [55.91, 12.56, 2.81], [68.75, 41.97, 1.26], [66.26, 0.19, 1.3], [74.41, 7.25, 1.57], [55.03, 5.37, 1.12], [29.74, 27.83, 3.88], [85.55, 3.22, 3.25], [40.67, 80.32, 0.32], [96.63, 62.2, 2.68]];
  /* Living world: water ripples, shore foam, waterfall, swaying trees, sparkles, gulls, and farm animals that wander and graze. */
  const FXA = A + "fx/";
  const AR = 3669 / 2048;                                                // map height / width
  const FALL = { x: 20.8, y: 10.9, w: 10.45, h: 14.5 };
  const ANIMALS = [
    { k: "cow", w: 4.8, x0: 79.0, x1: 81.8, y0: 31.5, y1: 32.4, sp: 0.9 },
    { k: "pig", w: 3.5, x0: 87.4, x1: 93.4, y0: 32.9, y1: 34.3, sp: 1.2 },
    { k: "pig", w: 3.5, x0: 87.4, x1: 93.4, y0: 32.9, y1: 34.3, sp: 1.1 },
    { k: "pig", w: 3.3, x0: 78.8, x1: 82.6, y0: 35.4, y1: 36.1, sp: 1.0 },
  ];
  const rnd = (a, b) => a + Math.random() * (b - a);
  function fxHTML() {
    const tr = FX_TREES.map(([x, y, w, h], i) => {
      const a = (1.1 + (i % 4) * 0.25) * (h > 3 ? 0.8 : 1), d = 2.8 + (i % 5) * 0.45;
      return `<i class="fx-tr" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;background-size:${(10000 / w).toFixed(2)}% ${(10000 / h).toFixed(2)}%;background-position:${(x / (100 - w) * 100).toFixed(3)}% ${(y / (100 - h) * 100).toFixed(3)}%;--a:${a.toFixed(2)}deg;animation-duration:${d.toFixed(2)}s;animation-delay:-${((x / 100) * 3).toFixed(2)}s"></i>`;
    }).join("");
    const sp = FX_SPARKS.map(([x, y, d]) => `<b class="fx-sp" style="left:${x}%;top:${y}%;animation-delay:-${d}s"></b>`).join("");
    const an = ANIMALS.map((a, i) => `<div class="fx-an" id="fx-an${i}" style="width:${a.w}%;aspect-ratio:${a.k === "cow" ? "220/159" : "170/114"};left:${((a.x0 + a.x1) / 2).toFixed(2)}%;top:${((a.y0 + a.y1) / 2).toFixed(2)}%"><i class="w" style="background-image:url(${FXA}${a.k}_walk.webp${V})"></i><i class="e" style="background-image:url(${FXA}${a.k}_eat.webp${V})"></i><i class="s" style="background-image:url(${FXA}${a.k}_idle.webp${V})"></i></div>`).join("");
    const gl = [[18, 0, 46], [24, -14, 52], [9, -30, 60]].map(([y, d, t]) => `<div class="fx-gl" style="top:${y}%;animation-duration:${t}s;animation-delay:${d}s"><s style="animation-delay:${(d % 3) - 0.7}s"></s><i class="wg" style="animation-delay:${(d % 3) - 0.7}s"></i><i class="bd"></i></div>`).join("");
    return `<div class="fx-wm"><i class="fx-w1"></i><i class="fx-w2"></i></div><img class="fx-foam f1" src="${FXA}foam1.webp${V}" alt=""><img class="fx-foam f2" src="${FXA}foam2.webp${V}" alt="">${sp}<div class="fx-fall" style="left:${FALL.x}%;top:${FALL.y}%;width:${FALL.w}%;height:${FALL.h}%"><i></i></div>${tr}${an}${gl}`;
  }
  let fxGen = 0;
  function fxStart() {
    const g = ++fxGen;
    ANIMALS.forEach((a, i) => {
      const el = $("#fx-an" + i); if (!el) return;
      a.x = (a.x0 + a.x1) / 2; a.y = (a.y0 + a.y1) / 2;
      const step = () => {
        if (g !== fxGen || !el.isConnected) return;
        let tx = 0, ty = 0;
        for (let k = 0; k < 8; k++) { tx = rnd(a.x0, a.x1); ty = rnd(a.y0, a.y1); if (ANIMALS.every((b, j) => j === i || b.x == null || Math.hypot(b.x - tx, (b.y - ty) * AR) > 3)) break; }
        const dx = tx - a.x, dy = (ty - a.y) * AR;
        const dur = Math.max(1.2, Math.hypot(dx, dy) / a.sp);
        el.classList.remove("idle"); el.classList.add("walk"); if (Math.abs(dx) > 0.15) el.classList.toggle("flip", dx < 0);
        el.style.transition = `left ${dur}s ease-in-out, top ${dur}s ease-in-out`;
        el.style.left = tx + "%"; el.style.top = ty + "%"; el.style.zIndex = Math.round(ty * 10);
        a.x = tx; a.y = ty;
        setTimeout(() => { if (g !== fxGen) return; el.classList.remove("walk"); el.classList.toggle("idle", Math.random() < 0.35); setTimeout(step, rnd(2500, 6500)); }, dur * 1000);
      };
      setTimeout(step, rnd(300, 3000));
    });
  }

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function toast(m) {
    const el = document.getElementById("toast"); if (!el) return;
    el.style.zIndex = 400;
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
    S = d; S.skew = Date.now() - d.now;
    try { window.CityCoins?.set({ coins: d.coins }); } catch {}
  }
  const now = () => Date.now() - (S?.skew || 0);
  const fmt = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); const m = Math.floor(s / 60); return m ? `${m}m ${String(s % 60).padStart(2, "0")}s` : `${s}s`; };
  const owned = () => S.plots.filter((x) => x.owned).length;

  async function act(a, extra = {}, el) {
    if (busy) return; busy = true;
    try {
      const d = await call("/api/farm/act", { a, ...extra });
      setState(d); haptic(a === "harvest" || a === "upgrade" ? "medium" : "light");
      if (el && d.msg && !modal) pop(el, d.msg); else if (d.msg) toast(d.msg);
      draw();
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

  /* ---------- the world ---------- */
  function worldObjects() {
    const t = now(), lv = S.house, r = S.rules;
    const canUp = lv < r.houseMax && S.coins >= r.nextHouseCost;
    let h = `<button class="if-obj" data-house="1" style="left:${HOUSE.x}%;bottom:${100 - HOUSE.base}%;width:${HOUSE.w(lv)}%"><img src="${A}house${lv}.webp${V}" alt="My house">${canUp ? '<span class="if-up if-badge">↑</span>' : ""}</button>`;
    SHOPS.forEach((sh) => {
      h += `<button class="if-shop" data-shop="${sh.id}" style="left:${sh.x}%;top:${sh.y}%" aria-label="${sh.name}"></button>`;
      if (sh.locked) h += `<span class="if-lock" style="left:${sh.x}%;top:${sh.y - 4.5}%;pointer-events:none">🔒</span>`;
    });
    S.plots.forEach((p, k) => {
      if (!p.owned || p.x == null) return;
      if (edit && sel === k) return; // drawn as the ghost while moving
      let cls = "", crop = "", lab = "", extra = "";
      if (!p.planted) cls = "empty";
      else if (p.ready <= t) { cls = "ready"; crop = "c3"; lab = "🌽 Harvest"; }
      else {
        const prog = (t - p.planted) / Math.max(1, p.ready - p.planted);
        crop = prog < 0.5 ? "c1" : "c2";
        lab = `⏳ <span data-left="${p.ready}">${fmt(p.ready - t)}</span>`;
        extra = p.watered ? `<span class="wet">💧</span>` : `<span class="wat" data-water="${k}">💧</span>`;
      }
      if (edit) { lab = ""; extra = ""; cls += " movable"; }
      h += `<button class="if-plot ${cls}" data-plot="${k}" data-crop="${crop}" style="left:${p.x}%;top:${p.y}%"><img class="soil" src="${A}soil.webp${V}" alt="">${crop ? `<img class="crop" src="${A}${crop}.webp${V}" alt="">` : ""}${extra}${lab ? `<span class="lab">${lab}</span>` : ""}</button>`;
    });
    if (edit && ghost) {
      const ok = spotOk(ghost.x, ghost.y, sel === "new" ? -1 : sel), p = sel === "new" ? null : S.plots[sel];
      const crop = p && p.planted ? (p.ready <= t ? "c3" : (t - p.planted) / Math.max(1, p.ready - p.planted) < 0.5 ? "c1" : "c2") : "";
      h += `<div class="if-plot ghost ${ok ? "ok" : "bad"}" id="if-ghost" style="left:${ghost.x}%;top:${ghost.y}%"><img class="soil" src="${A}soil.webp${V}" alt="">${crop ? `<img class="crop" src="${A}${crop}.webp${V}" alt="">` : ""}</div>`;
      h += `<div class="if-gbtns" style="left:${ghost.x + PW / 2}%;top:${ghost.y + PH + 0.8}%"><button class="if-btn g" data-gok="1" ${ok ? "" : "disabled"}>${sel === "new" ? `✓ ${COIN}${S.rules.nextPlotPrice}` : "✓"}</button><button class="if-btn b" data-gno="1">✕</button></div>`;
    }
    LOCKED.forEach((l) => { h += `<button class="if-lock" data-locked="${l.name}" style="left:${l.x}%;top:${l.y}%">🔒 ${l.name}</button>`; });
    let tip = "";
    if (!S.harvests) {
      if (S.plots.some((p) => p.owned && p.planted && p.ready <= t)) tip = "👆 Tap the corn to harvest";
      else if (S.plots.some((p) => p.owned && p.planted)) tip = "💧 Water it to grow 2x faster";
      else if (S.seeds > 0) tip = "👆 Tap the plot to plant corn";
      else tip = "🏪 Buy seeds at the Market";
    }
    if (tip && !edit) h += `<div class="if-tip" style="left:47%;top:75.5%">${tip}</div>`;
    return h;
  }

  function shell() {
    const root = $("#if-root");
    root.innerHTML = `<div class="if-scroll" id="if-sc"><div class="if-map" id="if-map" style="width:${zoom * 100}%;--z:${zoom}"><img class="bg" src="${A}world.webp${V}" alt="Island City"><div id="if-fx">${fxHTML()}</div><div id="if-objs"></div></div></div>
      <div class="if-top" id="if-hud"></div>
      <div class="if-zoom"><button data-z="1">+</button><button data-z="-1">−</button></div>
      <div class="if-bar"><button data-open="market"><i>🏪</i>Market</button><button data-house="1"><i>🏡</i>House</button><button data-edit="1" id="if-editbtn"><i>✏️</i>Build</button><button data-home="1"><i>🎯</i>My Island</button><button data-open="top"><i>🏆</i>Top</button></div>
      <div id="if-buildbar"></div>
      <div id="if-modal"></div>`;
    draw(); fxStart();
    requestAnimationFrame(() => focusHome());
  }
  function draw() {
    if (!S || !$("#if-objs")) return;
    $("#if-objs").innerHTML = worldObjects();
    const eb = $("#if-editbtn"); if (eb) eb.classList.toggle("on", edit);
    const left = S.rules.nextPlotPrice;
    $("#if-buildbar").innerHTML = edit ? `<div class="if-build">${sel === -1 ? "Tap a plot to move it" : "Drag or tap where it goes"}${left && sel === -1 ? `<button class="if-btn g" data-newplot="1">＋ Plot ${COIN}${left}</button>` : ""}<button class="if-btn b" data-edit="1">Done</button></div>` : "";
    $("#if-hud").innerHTML = `<span class="if-chip">${COIN} ${S.coins}</span><span class="if-chip">🌽 ${S.corn}</span><span class="if-chip">🌱 ${S.seeds}</span><button class="if-x" data-close="1">✕</button>`;
    $("#if-modal").innerHTML = modal === "market" ? marketModal() : modal === "meat" ? meatModal() : modal === "house" ? houseModal() : modal === "top" ? topModal() : "";
    if (modal === "top") loadTop();
  }
  function focusHome() {
    const sc = $("#if-sc"), m = $("#if-map"); if (!sc || !m) return;
    sc.scrollLeft = HOME_FOCUS.x / 100 * m.offsetWidth - sc.clientWidth / 2;
    sc.scrollTop = HOME_FOCUS.y / 100 * m.offsetHeight - sc.clientHeight / 2;
  }
  function mapPct(cx, cy) {
    const r = $("#if-map").getBoundingClientRect();
    return { x: (cx - r.left) / r.width * 100, y: (cy - r.top) / r.height * 100 };
  }
  function moveGhost(cx, cy, off) {
    const p = mapPct(cx, cy), o = off || { x: PW / 2, y: PH / 2 };
    const r2 = (v) => Math.round(v * 2) / 2;
    ghost = { x: r2(Math.min(AREA.x1 - PW, Math.max(AREA.x0, p.x - o.x))), y: r2(Math.min(AREA.y1 - PH, Math.max(AREA.y0, p.y - o.y))) };
    const g = $("#if-ghost"), b = $(".if-gbtns");
    if (!(g && b)) return draw();
    const ok = spotOk(ghost.x, ghost.y, sel === "new" ? -1 : sel);
    g.style.left = ghost.x + "%"; g.style.top = ghost.y + "%"; g.classList.toggle("ok", ok); g.classList.toggle("bad", !ok);
    b.style.left = ghost.x + PW / 2 + "%"; b.style.top = ghost.y + PH + 0.8 + "%";
    const okb = b.querySelector("[data-gok]"); if (okb) okb.disabled = !ok;
  }
  function focusOn(xp, yp) {
    const sc = $("#if-sc"), m = $("#if-map"); if (!sc || !m) return;
    sc.scrollLeft = xp / 100 * m.offsetWidth - sc.clientWidth / 2; sc.scrollTop = yp / 100 * m.offsetHeight - sc.clientHeight / 2;
  }
  function onDown(e) {
    if (!edit || !ghost || !e.target.closest("#if-ghost")) return;
    const p = mapPct(e.clientX, e.clientY); drag = { x: p.x - ghost.x, y: p.y - ghost.y };
    e.preventDefault();
  }
  function onMove(e) { if (drag) { e.preventDefault(); moveGhost(e.clientX, e.clientY, drag); } }
  function onUp() { if (drag) { drag = null; haptic(); } }
  function zoomTo(z) {
    const sc = $("#if-sc"), m = $("#if-map"); if (!sc || !m) return;
    const cx = (sc.scrollLeft + sc.clientWidth / 2) / m.offsetWidth, cy = (sc.scrollTop + sc.clientHeight / 2) / m.offsetHeight;
    m.style.width = z * 100 + "%"; m.style.setProperty("--z", z);
    sc.scrollLeft = cx * m.offsetWidth - sc.clientWidth / 2; sc.scrollTop = cy * m.offsetHeight - sc.clientHeight / 2;
  }

  /* ---------- popups ---------- */
  function panel(title, body) {
    return `<div class="if-modal" data-mback="1"><div class="if-panel"><button class="hx" data-mclose="1">✕</button><h3>${title}</h3>${body}</div></div>`;
  }
  function marketModal() {
    const r = S.rules, n = sellN, po = owned();
    return panel("🌽 Crops shop", `
      <div class="if-row"><div class="ic"><img src="${A}c1.webp${V}" alt=""></div><div class="t"><b>Corn seeds</b><small>${COIN}${r.seedPrice} each · grows in ${Math.round(r.growMs / 60000)} min</small></div>
        <div class="if-step"><button data-n="-1">−</button><span>${n}</span><button data-n="1">+</button></div>
        <button class="if-btn g" data-buy="seeds">${COIN}${n * r.seedPrice}</button></div>
      <div class="if-row"><div class="ic"><img src="${A}c3.webp${V}" alt=""></div><div class="t"><b>Sell corn</b><small>${COIN}${r.cornSell} each · you have ${S.corn}</small></div>
        <button class="if-btn" data-sell="1" ${S.corn < 1 ? "disabled" : ""}>Sell 1</button><button class="if-btn" data-sell="all" ${S.corn < 1 ? "disabled" : ""}>All</button></div>
      <div class="if-row"><div class="ic"><img src="${A}soil.webp${V}" alt=""></div><div class="t"><b>Farm land</b><small>${po}/${S.plots.length} plots${r.nextPlotPrice ? " · place it where you like" : " · all yours"}</small></div>
        ${r.nextPlotPrice ? `<button class="if-btn g" data-buy="plot">${COIN}${r.nextPlotPrice}</button>` : ""}</div>
      <div class="if-row" style="flex-wrap:wrap"><div class="ic">🤝</div><div class="t"><b>Trade</b><small>Send corn to a friend</small></div>
        <input class="if-in" id="if-to" placeholder="@username or Telegram ID" autocomplete="off">
        <input class="if-in" id="if-am" type="number" min="1" placeholder="Corn amount" style="width:60%;margin:0">
        <button class="if-btn b" data-send="1" style="margin-left:auto">Send 🌽</button></div>`);
  }
  function meatModal() {
    return panel("🍗 Chicken & Pork shop", `
      <div class="if-row"><div class="ic">🍗</div><div class="t"><b>Chicken</b><small>Raise chickens on Coop Isle</small></div><button class="if-btn" disabled>🔒 Soon</button></div>
      <div class="if-row"><div class="ic">🥩</div><div class="t"><b>Pork</b><small>Raise pigs on the Ranch</small></div><button class="if-btn" disabled>🔒 Soon</button></div>`);
  }
  function houseModal() {
    const r = S.rules, lv = S.house;
    return panel(`🏡 My House · Lv${lv}`, `
      <div class="if-house"><img src="${A}house${lv}.webp${V}" alt="House"></div>
      <div class="if-row"><div class="ic">🌽</div><div class="t"><b>${r.perHarvest} corn per harvest</b><small>+1 corn every 3 house levels</small></div></div>
      ${lv < r.houseMax ? `<div class="if-row"><div class="ic"><img src="${A}house${lv + 1}.webp${V}" alt=""></div><div class="t"><b>Upgrade to Lv${lv + 1}</b><small>Your house on the map grows</small></div>
        <button class="if-btn g" data-buy="house">${COIN}${r.nextHouseCost}</button></div>` : `<div class="if-row"><div class="ic">🎉</div><div class="t"><b>Max level</b><small>Skins coming soon</small></div></div>`}`);
  }
  function topModal() { return panel("🏆 Island Ranking", `<div id="if-lb">Loading…</div>`); }
  async function loadTop() {
    try {
      const d = await call("/api/farm/top");
      const el = $("#if-lb"); if (!el) return;
      const medal = (n) => ["🥇", "🥈", "🥉"][n - 1] || n;
      el.innerHTML = `<ul class="if-lb">${d.top.map((x) => `<li class="${x.me ? "me" : ""}"><span class="r">${medal(x.rank)}</span><span class="n">${esc(x.name)}</span><span>🏡${x.house}</span><span>⭐${x.xp}</span></li>`).join("") || "<li>No farmers yet</li>"}</ul>
        ${d.mine && !d.top.some((x) => x.me) ? `<ul class="if-lb"><li class="me"><span class="r">${d.mine.rank}</span><span class="n">You</span><span>🏡${d.mine.house}</span><span>⭐${d.mine.xp}</span></li></ul>` : ""}`;
    } catch (e) { const el = $("#if-lb"); if (el) el.textContent = e.message; }
  }
  function openModal(m) { modal = m; haptic(); draw(); }

  /* ---------- input ---------- */
  function onClick(e) {
    if (e.target.classList?.contains("if-modal")) { modal = ""; return draw(); }
    const t = e.target.closest("button,[data-water]");
    if (!t && edit && sel !== -1 && ghost && e.target.closest("#if-map") && !e.target.closest("#if-ghost")) { moveGhost(e.clientX, e.clientY); return; }
    if (!t || !$("#if-root")?.contains(t)) return;
    const d = t.dataset;
    if (d.close) return closeGame();
    if (d.mclose) { modal = ""; return draw(); }
    if (d.house) return openModal("house");
    if (d.market) return openModal("market");
    if (d.shop) {
      const sh = SHOPS.find((x) => x.id === d.shop);
      if (sh.locked) return toast("🔒 This shop opens in a future update");
      return openModal(sh.id === "meat" ? "meat" : "market");
    }
    if (d.open) return openModal(d.open);
    if (d.home) { modal = ""; draw(); return focusHome(); }
    if (d.locked) return toast(`🔒 ${d.locked} opens in a future update`);
    if (d.z) { zoom = Math.max(1, Math.min(3.5, zoom + Number(d.z) * 0.5)); return zoomTo(zoom); }
    if (d.water !== undefined) { e.stopPropagation(); return act("water", { i: Number(d.water) }, t); }
    if (d.plot !== undefined && edit) { sel = Number(d.plot); ghost = { x: S.plots[sel].x, y: S.plots[sel].y }; haptic(); return draw(); }
    if (d.plot !== undefined) {
      const k = Number(d.plot), p = S.plots[k];
      if (!p.owned) return confirmBuy(`Buy plot #${k + 1} for ${p.price} City Coins?`, () => act("buyPlot", {}, t));
      if (!p.planted) { if (S.seeds < 1) { toast("No seeds. Buy corn seeds at the Market 🏪"); return; } return act("plant", { i: k }, t); }
      if (p.ready <= now()) return act("harvest", { i: k }, t);
      return toast(p.watered ? `Ready in ${fmt(p.ready - now())}` : "Tap 💧 to grow 2x faster");
    }
    if (d.n) { sellN = Math.max(1, Math.min(100, sellN + Number(d.n) * (sellN >= 10 && Number(d.n) > 0 ? 5 : 1))); return draw(); }
    if (d.buy === "seeds") return act("buySeeds", { n: sellN }, t);
    if (d.buy === "plot" || d.newplot) {
      const f = firstFree(); if (!f) return toast("No free space left on the farm island");
      modal = ""; edit = true; sel = "new"; ghost = f; draw(); return focusOn(f.x + PW / 2, f.y);
    }
    if (d.edit) { edit = !edit; sel = -1; ghost = null; modal = ""; haptic(); draw(); if (edit) focusHome(); return; }
    if (d.gno) { sel = -1; ghost = null; return draw(); }
    if (d.gok) {
      const g = ghost; if (!g || !spotOk(g.x, g.y, sel === "new" ? -1 : sel)) return;
      if (sel === "new") return confirmBuy(`Buy plot #${owned() + 1} for ${S.rules.nextPlotPrice} City Coins?`, async () => { await act("buyPlot", { x: g.x, y: g.y }, t); sel = -1; ghost = null; draw(); });
      const i = sel; sel = -1; ghost = null; return act("place", { i, x: g.x, y: g.y }, t);
    }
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
  let pinch = null;
  function onTouch(e) {
    if (modal) return;
    if (e.type === "touchstart" && e.touches.length === 2) {
      pinch = { d: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), z: zoom };
    } else if (e.type === "touchmove" && pinch && e.touches.length === 2) {
      e.preventDefault();
      const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      zoom = Math.max(1, Math.min(3.5, pinch.z * d / pinch.d)); zoomTo(zoom);
    } else if (e.type === "touchend") pinch = null;
  }

  function tick() {
    if (!S || !$("#if-objs")) return;
    let redraw = false;
    document.querySelectorAll("[data-left]").forEach((el) => {
      const left = Number(el.dataset.left) - now();
      if (left <= 0) redraw = true; else el.textContent = fmt(left);
    });
    S.plots.forEach((p, k) => {
      if (!p.planted || p.ready <= now()) return;
      const half = p.planted + (p.ready - p.planted) / 2, el = document.querySelector(`[data-plot="${k}"]`);
      if (el && now() >= half && el.dataset.crop === "c1") redraw = true;
    });
    if (redraw && !drag) $("#if-objs").innerHTML = worldObjects();
  }

  async function load() {
    try { setState(await call("/api/farm")); draw(); } catch (e) { toast(e.message); }
  }

  async function boot(root) {
    const imgs = ["world", "soil", "c1", "c2", "c3", "house1", "house2"];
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
    shell();
  }
  function openGame() {
    if ($("#if-root")) return;
    const root = document.createElement("div"); root.id = "if-root";
    document.body.appendChild(root); document.body.classList.add("if-open");
    root.addEventListener("click", onClick);
    root.addEventListener("touchstart", onTouch, { passive: true });
    root.addEventListener("touchmove", onTouch, { passive: false });
    root.addEventListener("touchend", onTouch);
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove, { passive: false });
    root.addEventListener("pointerup", onUp); root.addEventListener("pointercancel", onUp);
    modal = ""; S = null; zoom = 2; edit = false; sel = -1; ghost = null; drag = null;
    root.innerHTML = `<div class="if-splash"><img src="${A}icon.webp${V}" alt=""><h1>Island City</h1><div class="if-prog"><i id="if-pg"></i></div><small id="if-pt">Loading… 0%</small><button class="if-x" data-close="1">✕</button></div>`;
    boot(root);
    clearInterval(timer); timer = setInterval(tick, 1000);
    try { tg?.BackButton?.show(); tg?.BackButton?.onClick(closeGame); tg?.disableVerticalSwipes?.(); } catch {}
    haptic("medium");
  }
  function closeGame() {
    $("#if-root")?.remove(); document.body.classList.remove("if-open"); clearInterval(timer);
    const el = document.getElementById("toast"); if (el) el.style.zIndex = "";
    try { tg?.BackButton?.offClick(closeGame); tg?.BackButton?.hide(); tg?.enableVerticalSwipes?.(); } catch {}
    try { window.CityCoins?.reload?.(); } catch {}
  }
  function mount() {
    const host = document.getElementById("game-root"); if (!host) return;
    host.innerHTML = `<div class="if-apps"><button class="if-app" id="if-open"><img src="${A}icon.webp${V}" alt="Island City">Island City</button></div>`;
    $("#if-open").onclick = openGame;
    document.addEventListener("visibilitychange", () => { if (!document.hidden && $("#if-root") && S && tg?.initData) load(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  window.IslandCity = { open: openGame, close: closeGame, reload: load };
})();
