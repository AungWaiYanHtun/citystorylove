/* Home: game lobby. Shan Koe Mee tables (Cloudflare Durable Object "ShanTable").
   Casino-style table: oval felt, 7 player seats + house dealer, countdown rings,
   deal / flip animations, drag-to-peek card squeeze, Draw / Stand buttons, result badges. */
(function () {
  const tg = window.Telegram?.WebApp;
  const API = (window.VIDEOSPACE_CONFIG?.GAME_API_URL || "").replace(/\/$/, "");
  const root = document.getElementById("game-root");
  if (!root) return;
  if (!API) { root.innerHTML = "<p style='text-align:center;opacity:.7'>GAME_API_URL is empty in config.js</p>"; return; }

  const C = '<img src="assets/coin.png" class="cc-coin" alt="">';
  const TABLES = [
    { id: "t10", title: "Beginner", min: 10, max: 100, chips: [10, 20, 50, 100], bg: "linear-gradient(135deg,#3a2a0c,#8a6420)" },
    { id: "t100", title: "Pro", min: 100, max: 1000, chips: [100, 200, 500, 1000], bg: "linear-gradient(135deg,#2b1a3d,#7a3fa0)" },
    { id: "t1000", title: "VIP", min: 1000, max: 10000, chips: [1000, 2000, 5000, 10000], bg: "linear-gradient(135deg,#3d0f17,#b0263b)" },
  ];
  const PH_MS = { bet: 12000, play: 15000, show: 8000 };
  const NSEAT = 7;
  // seat slots (% of the play area). slot 0 = you, bottom centre; then clockwise.
  const SLOT = [[50, 91, "b"], [11, 73, "l"], [9, 49, "l"], [11, 25, "l"], [89, 25, "r"], [91, 49, "r"], [89, 73, "r"]];

  const css = `
  .gl-h{font-size:17px;font-weight:800;margin:16px 2px 10px}
  .gl-game{border-radius:20px;padding:16px;color:#fff;background:radial-gradient(ellipse at 70% 0%,#3b2d12,#16120b 60%,#0b0a08);border:1px solid rgba(240,200,110,.35);box-shadow:0 10px 30px rgba(0,0,0,.35);position:relative;overflow:hidden}
  .gl-game:after{content:"🂡🂱";position:absolute;right:-6px;bottom:-18px;font-size:86px;opacity:.14}
  .gl-game b{font-size:20px;display:block;background:linear-gradient(180deg,#fff1c4,#e0a93a);-webkit-background-clip:text;color:transparent}.gl-game small{opacity:.8}
  .gl-tabs{display:grid;gap:9px;margin-top:12px}
  .gl-t{display:flex;align-items:center;gap:10px;border:1px solid rgba(255,215,130,.35);border-radius:14px;padding:11px 12px;color:#fff;text-align:left;font-size:14px}
  .gl-t b{flex:1;font-size:15px;color:#fff;background:none;-webkit-background-clip:initial}.gl-t span{font-size:12px;opacity:.9}

  #sk{position:fixed;inset:0;z-index:80;display:none;color:#fff;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation;
    font-family:"DM Sans","Noto Sans Myanmar","Pyidaungsu","Padauk",sans-serif;
    background:radial-gradient(ellipse at 50% 45%,rgba(60,48,30,.55),transparent 70%),
      repeating-conic-gradient(from 45deg,#141416 0 25%,#0d0d0f 0 50%) 0 0/38px 38px,#0d0d0f}
  #sk.on{display:block}
  .sk-banner{position:absolute;left:0;right:0;top:0;height:44px;display:flex;align-items:center;gap:8px;padding:0 10px;
    background:linear-gradient(90deg,#2a1c06,#6b4a12 30%,#2a1c06 55%,#120d05);border-bottom:2px solid #c9993a;box-shadow:0 4px 14px rgba(0,0,0,.6)}
  .sk-title{font-weight:900;font-size:17px;letter-spacing:.06em;background:linear-gradient(180deg,#fff6d6,#e3ad45 60%,#9b6a17);-webkit-background-clip:text;color:transparent;flex:1;white-space:nowrap}
  .sk-title small{font-size:11px;letter-spacing:.02em;margin-left:6px}
  .sk-bal{display:flex;align-items:center;gap:5px;padding:4px 11px;border-radius:999px;background:rgba(0,0,0,.45);border:1px solid rgba(230,180,80,.5);font-weight:800;color:#ffd77a}
  .sk-bal .cc-coin{width:16px;height:16px}
  .sk-exit{position:absolute;top:54px;left:10px;width:46px;height:46px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.08);color:#ddd;font-size:9px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;z-index:6}
  .sk-exit i{font-style:normal;font-size:18px;line-height:1}
  .sk-help{position:absolute;top:54px;right:10px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(230,180,80,.5);background:rgba(0,0,0,.4);color:#ffd77a;font-weight:900;font-size:17px;z-index:6}
  .sk-area{position:absolute;left:0;right:0;top:56px;bottom:118px}
  .sk-felt{position:absolute;left:17%;right:17%;top:9%;bottom:7%;border-radius:50%/34%;
    background:radial-gradient(ellipse at 50% 40%,#2b2a2e 0%,#17171a 60%,#0e0e10 100%);
    box-shadow:0 0 0 3px #3a2c12,0 0 0 5px #c9993a,0 0 26px 6px rgba(201,153,58,.25),inset 0 0 40px rgba(0,0,0,.8)}
  .sk-felt:before{content:"";position:absolute;inset:7%;border-radius:50%/34%;border:1px solid rgba(201,153,58,.18)}
  .sk-center{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;z-index:2}
  .sk-deck{position:relative;width:34px;height:48px}
  .sk-deck .sc{position:absolute;left:0;top:0}.sk-deck .sc:nth-child(2){transform:translate(2px,-2px)}.sk-deck .sc:nth-child(3){transform:translate(4px,-4px)}
  .sk-clock{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:22px;color:#ffe09a;
    background:radial-gradient(circle at 35% 30%,#6b4a12,#2a1c06);box-shadow:0 0 0 3px #c9993a,0 0 18px rgba(255,190,60,.45)}
  .sk-clock.hide{visibility:hidden}
  .sk-phase{font-size:12px;font-weight:800;color:#e9d7ad;max-width:44vw;line-height:1.3}

  .st{position:absolute;width:76px;transform:translate(-50%,-50%);text-align:center;z-index:3}
  .st-av{position:relative;width:52px;height:52px;margin:0 auto}
  .st-av .pic{position:absolute;inset:4px;border-radius:50%;background:#333 center/cover;display:grid;place-items:center;font-weight:900;font-size:19px;color:#fff;box-shadow:0 0 0 2px #2b2b2f,0 4px 10px rgba(0,0,0,.6)}
  .st-av svg{position:absolute;inset:0;transform:rotate(-90deg)}
  .st-av circle{fill:none;stroke-width:3.5}
  .st-av .bg{stroke:rgba(255,255,255,.08)}.st-av .fg{stroke:#e24a3b;stroke-linecap:round;transition:stroke-dashoffset .25s linear}
  .st-nm{margin-top:2px;padding:2px 4px;border-radius:8px;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.08);font-size:11px;line-height:1.25}
  .st-nm div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .st-nm b{color:#ffcf5c;font-size:11px}
  .st.me .st-nm{border-color:rgba(255,207,92,.5)}
  .st.empty{opacity:.35}.st.empty .pic{background:rgba(255,255,255,.06);box-shadow:0 0 0 1px dashed rgba(255,255,255,.3);font-size:22px;color:#aaa}
  .st.dealer .pic{background:radial-gradient(circle at 35% 30%,#ffe7a6,#b8801f);color:#3a2600;font-size:24px}
  .st-badge{position:absolute;left:50%;top:-9px;transform:translateX(-50%);padding:1px 7px;border-radius:7px;font-size:9px;font-weight:900;letter-spacing:.05em;color:#3a2600;background:linear-gradient(180deg,#ffe9a8,#d59a2a);box-shadow:0 2px 5px rgba(0,0,0,.5);z-index:2}
  .st-cards{position:absolute;display:flex;align-items:center;flex-direction:column;gap:3px;z-index:4}
  .st.l .st-cards{left:66px;top:-4px;align-items:flex-start}.st.r .st-cards{right:66px;top:-4px;align-items:flex-end}
  .st.b .st-cards{left:50%;transform:translateX(-50%);bottom:84px}.st.d .st-cards{left:50%;transform:translateX(-50%);top:84px}
  .st-hand{display:flex;position:relative}.st-hand .sc+.sc{margin-left:-12px}
  .st.b.me .st-hand .sc{width:42px;height:60px}.st.b.me .st-hand .sc+.sc{margin-left:-16px}
  .st.b.me .sc b{font-size:16px}.st.b.me .sc .ss{font-size:13px}.st.b.me .sc .bs{font-size:22px}
  .st-bet{display:flex;align-items:center;gap:3px;padding:1px 8px 1px 3px;border-radius:999px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.1);font-size:11px;font-weight:800;color:#eee}
  .st-bet .cc-coin{width:13px;height:13px}
  .st-tag{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-8deg);padding:2px 8px;border-radius:7px;font-size:11px;font-weight:900;letter-spacing:.04em;white-space:nowrap;z-index:5;box-shadow:0 3px 8px rgba(0,0,0,.6);animation:tagIn .35s cubic-bezier(.2,1.6,.4,1) both}
  .st-tag.win{background:linear-gradient(180deg,#fff1b8,#e3a72c);color:#4a2c00}
  .st-tag.lose{background:linear-gradient(180deg,#d9c3ff,#7a4fd0);color:#fff}
  .st-tag.tie{background:linear-gradient(180deg,#e6e6e6,#8d8d8d);color:#222}
  .st-tag.shan{background:linear-gradient(180deg,#ffe58a,#ff8a00);color:#3a1a00}
  .st-x{position:absolute;right:-12px;top:-12px;width:28px;height:28px;display:grid;place-items:center;font-size:11px;font-weight:900;color:#4a2c00;z-index:6;
    background:radial-gradient(circle,#fff3b0,#f0b429);clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);animation:tagIn .4s .15s cubic-bezier(.2,1.6,.4,1) both}
  .st-pts{padding:0 7px;border-radius:999px;background:rgba(0,0,0,.65);font-size:10px;font-weight:900;color:#ffe09a}
  @keyframes tagIn{from{transform:translate(-50%,-50%) scale(.2) rotate(-8deg);opacity:0}}
  .st-float{position:absolute;left:50%;top:0;transform:translateX(-50%);font-weight:900;font-size:16px;white-space:nowrap;pointer-events:none;z-index:9;text-shadow:0 2px 6px #000;animation:flt 1.8s ease-out forwards}
  .st-float.win{color:#ffd54a}.st-float.lose{color:#ff8f8f}
  @keyframes flt{0%{opacity:0;transform:translate(-50%,10px)}15%{opacity:1}100%{opacity:0;transform:translate(-50%,-46px)}}

  .sc{position:relative;width:30px;height:43px;border-radius:5px;background:#fff;color:#111;box-shadow:0 2px 6px rgba(0,0,0,.55);flex:none;overflow:hidden}
  .sc b{position:absolute;left:3px;top:1px;font-size:12px;font-weight:900;line-height:1}
  .sc .ss{position:absolute;left:3px;top:13px;font-size:10px;line-height:1}
  .sc .bs{position:absolute;right:3px;bottom:2px;font-size:16px;line-height:1}
  .sc.red{color:#d81b2a}
  .sc.back,.bc-cover{background:
      radial-gradient(circle at 50% 50%,rgba(201,153,58,.55) 0 18%,transparent 19%),
      repeating-linear-gradient(45deg,rgba(201,153,58,.22) 0 2px,transparent 2px 6px),
      repeating-linear-gradient(-45deg,rgba(201,153,58,.22) 0 2px,transparent 2px 6px),
      linear-gradient(160deg,#3a3a40,#17171b);
    box-shadow:inset 0 0 0 2px #e9e2d0,inset 0 0 0 4px #2a2a2e,0 2px 6px rgba(0,0,0,.55)}
  .sc.back:after{content:"♠";position:absolute;inset:0;display:grid;place-items:center;font-size:12px;color:#1b1b1f}

  .sk-bottom{position:absolute;left:0;right:0;bottom:0;height:118px;padding:6px 10px calc(8px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:7px;
    background:linear-gradient(0deg,rgba(0,0,0,.85),rgba(0,0,0,0))}
  .sk-msg{font-weight:800;font-size:14px;min-height:18px;color:#f3e3bd;text-align:center}
  .sk-chips{display:flex;justify-content:center;gap:12px}
  .chip{width:54px;height:54px;border-radius:50%;border:0;color:#fff;font-weight:900;font-size:13px;position:relative;
    background:repeating-conic-gradient(var(--c) 0 30deg,#fff 30deg 45deg);box-shadow:0 4px 10px rgba(0,0,0,.6),inset 0 0 0 2px rgba(0,0,0,.25)}
  .chip span{position:absolute;inset:8px;border-radius:50%;background:var(--c);display:grid;place-items:center;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
  .chip:active{transform:translateY(2px) scale(.96)}
  .chip:disabled{filter:grayscale(.8) brightness(.6)}
  .sk-acts{display:flex;gap:14px;width:100%;max-width:420px}
  .pill{flex:1;height:48px;border-radius:999px;border:2px solid rgba(255,255,255,.75);font-size:18px;font-weight:900;color:#fff;letter-spacing:.02em;
    text-shadow:0 2px 3px rgba(0,0,0,.6);box-shadow:0 0 16px rgba(255,255,255,.18),0 6px 14px rgba(0,0,0,.6)}
  .pill.stand{background:linear-gradient(180deg,#f2e9ee 0%,#9d8a94 45%,#4d3f47 100%);color:#7ff3ff}
  .pill.draw{background:linear-gradient(180deg,#ffe9a8 0%,#c9763a 45%,#6b1e3a 100%);color:#fff2c4}
  .pill:active{transform:scale(.97)}

  .sq{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(0,0,0,.62);backdrop-filter:blur(2px);animation:sqIn .2s ease}
  @keyframes sqIn{from{opacity:0}}
  .sq-hint{font-size:13px;font-weight:700;color:#e9d7ad;text-align:center;padding:0 20px}
  .sq-row{position:relative;display:flex;justify-content:center;height:min(62vw,300px);width:100%}
  .bc{position:relative;width:min(42vw,200px);height:min(60vw,288px);border-radius:14px;background:#fff;color:#111;box-shadow:0 14px 30px rgba(0,0,0,.7);overflow:hidden;touch-action:none}
  .bc+.bc{margin-left:min(-10vw,-40px)}
  .bc:nth-child(1){transform:rotate(-6deg)}.bc:nth-child(2){transform:rotate(5deg) translateY(8px)}.bc:only-child{transform:none}
  .bc.red{color:#d81b2a}
  .bc .r1{position:absolute;left:10px;top:8px;font-size:clamp(34px,10vw,52px);font-weight:900;line-height:1;font-family:Georgia,serif}
  .bc .s1{position:absolute;left:12px;top:calc(clamp(34px,10vw,52px) + 10px);font-size:clamp(24px,7vw,36px);line-height:1}
  .bc .mid{position:absolute;inset:0;display:grid;place-items:center;font-size:clamp(70px,22vw,120px);line-height:1}
  .bc .r2{position:absolute;right:10px;bottom:8px;font-size:clamp(34px,10vw,52px);font-weight:900;line-height:1;transform:rotate(180deg);font-family:Georgia,serif}
  .bc-cover{position:absolute;inset:0;border-radius:14px;z-index:2;will-change:transform;box-shadow:inset 0 0 0 5px #e9e2d0,inset 0 0 0 9px #2a2a2e,-8px 0 18px rgba(0,0,0,.5)}
  .bc-cover:after{content:"♠";position:absolute;inset:0;display:grid;place-items:center;font-size:44px;color:#1b1b1f}
  .bc-cover.gone{transition:transform .35s ease-in,opacity .35s;opacity:0}
  .sq-pts{font-size:22px;font-weight:900;color:#ffe09a;min-height:28px;text-shadow:0 2px 8px #000}
  .sq-pts.shan{font-size:30px;background:linear-gradient(180deg,#fff3b8,#ff9800);-webkit-background-clip:text;color:transparent;animation:tagIn .4s cubic-bezier(.2,1.6,.4,1) both;transform:none}
  .sq-btns{display:flex;gap:10px}
  .sq-btn{border:1px solid rgba(255,215,130,.6);background:rgba(0,0,0,.45);color:#ffd77a;border-radius:999px;padding:8px 16px;font-weight:800;font-size:13px}
  .sk-rules{position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px}
  .sk-rules div{max-width:360px;background:#1a1610;border:1px solid #c9993a;border-radius:16px;padding:16px;font-size:13px;line-height:1.6;color:#eadfc6}
  .sk-rules h4{margin:0 0 8px;color:#ffd77a}
  .gl-apps{display:flex;gap:18px;flex-wrap:wrap;padding:4px 2px 10px}
  .gl-app{border:0;background:none;padding:0;width:78px;display:flex;flex-direction:column;align-items:center;gap:7px;color:inherit}
  .gl-app:active .gl-icon{transform:scale(.94)}
  .gl-icon{width:72px;height:72px;border-radius:18px;display:block;overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,.28);transition:transform .15s}
  .gl-icon svg{display:block;width:100%;height:100%}
  .gl-name{font-size:13px;font-weight:700;letter-spacing:.01em}
  #s9{position:fixed;inset:0;z-index:79;display:none;flex-direction:column;color:#fff;overflow-y:auto;
    background:radial-gradient(ellipse at 50% 0%,rgba(201,153,58,.25),transparent 60%),repeating-conic-gradient(from 45deg,#141416 0 25%,#0d0d0f 0 50%) 0 0/38px 38px,#0d0d0f}
  #s9.on{display:flex}
  .s9-top{display:flex;align-items:center;gap:10px;padding:12px 12px 8px}
  .s9-back{border:0;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;font-size:22px;line-height:1}
  .s9-brand{flex:1;display:flex;align-items:center;gap:9px}
  .s9-brand .gl-icon{width:38px;height:38px;border-radius:10px}
  .s9-brand b{font-size:21px;font-weight:900;letter-spacing:.03em;background:linear-gradient(180deg,#fff6d6,#e3ad45 60%,#9b6a17);-webkit-background-clip:text;color:transparent}
  .s9-sub{padding:4px 16px 12px;font-size:13px;color:#cdbf9f}
  .s9-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 14px calc(20px + env(safe-area-inset-bottom))}
  .s9-box{position:relative;border:1px solid rgba(255,215,130,.35);border-radius:18px;padding:14px 12px;min-height:150px;color:#fff;text-align:left;display:flex;flex-direction:column;justify-content:flex-end;gap:4px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.45)}
  .s9-box:active{transform:scale(.98)}
  .s9-box .bx-chip{position:absolute;right:-14px;top:-14px;width:84px;height:84px;border-radius:50%;opacity:.9;
    background:repeating-conic-gradient(var(--c) 0 30deg,#fff 30deg 45deg);box-shadow:0 4px 12px rgba(0,0,0,.5)}
  .s9-box .bx-chip:after{content:"";position:absolute;inset:13px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 3px rgba(255,255,255,.55)}
  .s9-box h4{margin:0;font-size:19px;font-weight:900}
  .s9-box .bx-r{display:flex;align-items:center;gap:5px;font-weight:800;font-size:15px;color:#ffe09a}
  .s9-box .bx-r .cc-coin{width:17px;height:17px}
  .s9-box small{font-size:11px;opacity:.75}
  .s9-box.rules{background:linear-gradient(140deg,#1d1d22,#2b2b33)}
  .s9-box.rules .bx-q{position:absolute;right:14px;top:10px;font-size:46px;font-weight:900;color:rgba(255,215,130,.55)}
  .s9-note{grid-column:1/-1;text-align:center;font-size:11px;opacity:.55;margin-top:4px}`;
  const stEl = document.createElement("style"); stEl.textContent = css; document.head.appendChild(stEl);

  const ICON = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="s9bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b6b47"/><stop offset="1" stop-color="#062a1b"/></linearGradient>
    <linearGradient id="s9gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#d69a2b"/></linearGradient></defs>
    <rect width="100" height="100" fill="url(#s9bg)"/>
    <circle cx="50" cy="44" r="34" fill="none" stroke="rgba(255,215,130,.25)" stroke-width="1.5"/>
    <g transform="rotate(-14 50 50)"><rect x="22" y="18" width="34" height="48" rx="5" fill="#fff" stroke="#d8c9a0"/>
      <text x="26" y="31" font-family="Georgia,serif" font-weight="700" font-size="12" fill="#111">A</text>
      <text x="39" y="51" font-size="20" text-anchor="middle" fill="#111">♠</text></g>
    <g transform="rotate(12 50 50)"><rect x="44" y="18" width="34" height="48" rx="5" fill="#fff" stroke="#d8c9a0"/>
      <text x="48" y="31" font-family="Georgia,serif" font-weight="700" font-size="12" fill="#d81b2a">9</text>
      <text x="61" y="51" font-size="20" text-anchor="middle" fill="#d81b2a">♥</text></g>
    <rect x="14" y="70" width="72" height="20" rx="10" fill="#0a0a0a" stroke="url(#s9gd)" stroke-width="2"/>
    <text x="50" y="85" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="url(#s9gd)">SHAN9</text>
  </svg>`;
  const CHIPC = { t10: "#2e9b46", t100: "#1e6fd9", t1000: "#d3283a" };

  root.innerHTML = `
    <div class="gl-h">🎮 Games</div>
    <div class="gl-apps"><button class="gl-app" id="gl-s9"><span class="gl-icon">${ICON}</span><span class="gl-name">Shan9Mee</span></button></div>`;

  const lob = document.createElement("div"); lob.id = "s9"; document.body.appendChild(lob);
  function lobbyBack() { closeLobby(); }
  function openLobby() {
    lob.innerHTML = `
      <div class="s9-top"><button class="s9-back" id="s9-x">‹</button>
        <div class="s9-brand"><span class="gl-icon">${ICON}</span><b>Shan9Mee</b></div>
        <div class="sk-bal">${C}<b>${window.CityCoins?.get()?.coins ?? 0}</b></div></div>
      <div class="s9-sub">Choose a room · up to 7 players · House is the dealer</div>
      <div class="s9-grid">
        ${TABLES.map((t) => `<button class="s9-box" data-t="${t.id}" style="background:${t.bg}">
          <span class="bx-chip" style="--c:${CHIPC[t.id]}"></span>
          <h4>${t.title}</h4><span class="bx-r">${C}${t.min} - ${t.max}</span><small>Min bet ${t.min} · Max ${t.max}</small></button>`).join("")}
        <button class="s9-box rules" id="s9-rules"><span class="bx-q">?</span><h4>How to play</h4><small>Rules & payouts</small></button>
        <div class="s9-note">Fun only · City Coins have no cash value</div>
      </div>`;
    lob.classList.add("on");
    lob.querySelector("#s9-x").onclick = closeLobby;
    lob.querySelector("#s9-rules").onclick = () => showRules(lob);
    lob.querySelectorAll(".s9-box[data-t]").forEach((b) => (b.onclick = () => openTable(TABLES.find((t) => t.id === b.dataset.t))));
    try { tg.BackButton.show(); tg.BackButton.onClick(lobbyBack); } catch {}
  }
  function closeLobby() {
    lob.classList.remove("on"); lob.innerHTML = "";
    try { tg.BackButton.offClick(lobbyBack); tg.BackButton.hide(); } catch {}
  }
  root.querySelector("#gl-s9").onclick = openLobby;

  // ---------------- helpers ----------------
  const SUIT = ["♠", "♥", "♦", "♣"], RANK = { 1: "A", 11: "J", 12: "Q", 13: "K" };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const red = (c) => c.s === 1 || c.s === 2;
  const face = (c, k) => `<div class="sc ${red(c) ? "red" : ""}" data-k="${k}f"><b>${RANK[c.r] || c.r}</b><i class="ss">${SUIT[c.s]}</i><i class="bs">${SUIT[c.s]}</i></div>`;
  const back = (k) => `<div class="sc back" data-k="${k}b"></div>`;
  const ptsOf = (cs) => cs.reduce((a, x) => a + (x.r >= 10 ? 0 : x.r), 0) % 10;
  const isShan = (cs) => cs.length === 2 && ptsOf(cs) >= 8;
  const fmt = (n) => (n >= 1000 ? (n % 1000 ? (n / 1000).toFixed(1) : n / 1000) + "K" : n);
  const hue = (id) => (Math.abs(Number(id) || 7) * 47) % 360;
  const avatar = (s) => s.photo
    ? `<div class="pic" style="background-image:url('${esc(s.photo)}')"></div>`
    : `<div class="pic" style="background:linear-gradient(135deg,hsl(${hue(s.uid)} 60% 45%),hsl(${(hue(s.uid) + 50) % 360} 65% 30%))">${esc((s.name || "?").trim().charAt(0).toUpperCase())}</div>`;
  const ring = (key, show) => show ? `<svg viewBox="0 0 52 52"><circle class="bg" cx="26" cy="26" r="24"/><circle class="fg" data-ring="${key}" cx="26" cy="26" r="24" stroke-dasharray="150.8" stroke-dashoffset="0"/></svg>` : "";
  const haptic = (t) => { try { t === "win" || t === "error" ? tg.HapticFeedback.notificationOccurred(t === "win" ? "success" : "error") : tg.HapticFeedback.impactOccurred(t || "light"); } catch {} };

  // ---------------- state ----------------
  let ws = null, T = null, S = null, timerT = null, endAt = 0, wantOpen = false;
  let round = 0, lastPh = "", seen = new Set(), peeked = new Set(), sqKey = "", sqClosed = "", floated = new Set();
  const el = document.createElement("div"); el.id = "sk"; document.body.appendChild(el);

  function openTable(t) {
    if (!tg?.initData) return alert("Open in Telegram to play.");
    T = t; S = null; wantOpen = true; lastPh = ""; newRound();
    el.innerHTML = `
      <div class="sk-banner"><div class="sk-title">SHAN9MEE<small>${T.title} · ${T.min}-${fmt(T.max)}</small></div><div class="sk-bal">${C}<b id="sk-coins">${window.CityCoins?.get()?.coins ?? 0}</b></div></div>
      <button class="sk-exit" id="sk-x"><i>⎋</i>EXIT</button>
      <button class="sk-help" id="sk-h">?</button>
      <div class="sk-area" id="sk-area">
        <div class="sk-felt"></div>
        <div class="sk-center"><div class="sk-clock hide" id="sk-clock">0</div><div class="sk-deck" id="sk-deck">${back("d1")}${back("d2")}${back("d3")}</div><div class="sk-phase" id="sk-phase">Connecting…</div></div>
        <div id="sk-seats"></div>
      </div>
      <div class="sk-bottom" id="sk-bottom"></div>
      <div id="sk-sq"></div>`;
    el.classList.add("on");
    el.querySelector("#sk-x").onclick = closeTable;
    el.querySelector("#sk-h").onclick = () => showRules(el);
    try { tg.BackButton.offClick(lobbyBack); tg.BackButton.show(); tg.BackButton.onClick(closeTable); } catch {}
    render(); connect();
  }
  function closeTable() {
    wantOpen = false; el.classList.remove("on"); el.innerHTML = "";
    try { ws && ws.close(); } catch {}
    ws = null; clearInterval(timerT);
    try { tg.BackButton.offClick(closeTable); if (lob.classList.contains("on")) { tg.BackButton.onClick(lobbyBack); const b = lob.querySelector(".sk-bal b"); if (b) b.textContent = window.CityCoins?.get()?.coins ?? 0; } else tg.BackButton.hide(); } catch {}
    window.CityCoins?.reload();
  }
  function newRound() { round++; seen = new Set(); peeked = new Set(); sqKey = ""; sqClosed = ""; floated = new Set(); }
  function connect() {
    ws = new WebSocket(API.replace(/^http/, "ws") + "/api/shan/" + T.id + "?init=" + encodeURIComponent(tg.initData));
    ws.onmessage = (e) => {
      const d = JSON.parse(e.data);
      if (d.t === "state") {
        if ((d.phase === "wait" || d.phase === "bet") && lastPh === "show") newRound();
        lastPh = d.phase; S = d; endAt = Date.now() + d.left; render();
      }
      if (d.t === "err") toast(d.text);
      if (d.t === "bal") {
        window.CityCoins?.set({ coins: d.coins });
        const b = el.querySelector("#sk-coins"); if (b) b.textContent = d.coins;
        if (d.res === "win") { haptic("win"); setTimeout(() => window.CityCoins?.celebrate(d.win, `Shan9Mee win${d.mult > 1 ? " · x" + d.mult : ""}`), 1400); }
        else if (d.res === "lose") { haptic("error"); toast(`😢 You lost ${-d.win} City Coins this round`); }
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
  function showRules(host) {
    const r = document.createElement("div"); r.className = "sk-rules";
    r.innerHTML = `<div><h4>🃏 Shan9Mee · How to play</h4>
      • The House is the dealer. Up to 7 players per table.<br>
      • Points = card total mod 10 (10, J, Q, K = 0).<br>
      • 8 or 9 with 2 cards = <b>SHAN</b> (stands automatically).<br>
      • Tap <b>Draw</b> for a 3rd card, or <b>Stand</b> to keep your hand.<br>
      • Dealer draws a 3rd card on 0–4.<br>
      • Win x1 · pair / same suit (2 cards) x2 · 3 same suit x3 · three of a kind x5 · tie = bet back.<br>
      <small style="opacity:.7">City Coins have no cash value and cannot be withdrawn.</small></div>`;
    r.onclick = () => r.remove(); (host || el).appendChild(r);
  }

  // ---------------- render ----------------
  function render() {
    if (!el.classList.contains("on") || !T) return;
    const ph = S?.phase || "wait";
    const seats = S?.seats || [];
    const me = seats.find((s) => s.uid === S?.you);
    let myPos = me?.pos;
    if (myPos == null) { const used = new Set(seats.map((s) => s.pos)); myPos = 0; while (used.has(myPos) && myPos < NSEAT) myPos++; myPos %= NSEAT; }
    const bySlot = {}; seats.forEach((s) => (bySlot[((s.pos ?? 0) - myPos + NSEAT) % NSEAT] = s));
    const revealAll = ph === "show";

    // centre
    el.querySelector("#sk-phase").textContent = !S ? "Connecting…"
      : ph === "wait" ? "Place a bet to start" : ph === "bet" ? "Place your bets" : ph === "play" ? "Draw or Stand" : "Results";
    el.querySelector("#sk-deck").style.visibility = ph === "show" ? "hidden" : "visible";

    // seats
    const parts = [];
    // dealer
    const D = S?.dealer;
    const dCards = D?.cards ? D.cards.map((c, i) => face(c, `D${i}`)).join("") : Array.from({ length: D?.n || 0 }, (_, i) => back(`D${i}`)).join("");
    parts.push(`<div class="st d" style="left:50%;top:8%"><div class="st-av"><div class="pic">🏦</div></div><div class="st-badge">DEALER</div>
      <div class="st-nm"><div>House</div></div>
      <div class="st-cards"><div class="st-hand">${dCards}</div>${D?.cards ? `<span class="st-pts">${isShan(D.cards) ? "SHAN " : ""}${D.pts} pts</span>` : ""}</div></div>`);
    for (let slot = 0; slot < NSEAT; slot++) {
      const [L, Tp, side] = SLOT[slot];
      const s = bySlot[slot];
      const mine = s && s.uid === S?.you;
      if (!s) {
        parts.push(`<div class="st empty ${side} ${slot === 0 ? "me" : ""}" style="left:${L}%;top:${Tp}%"><div class="st-av"><div class="pic">+</div></div><div class="st-nm"><div>${slot === 0 ? "Your seat" : "Empty"}</div></div></div>`);
        continue;
      }
      let cards = "";
      if (s.cards) cards = s.cards.map((c, i) => (mine && !revealAll && !peeked.has(i) ? back(`${s.uid}-${i}`) : face(c, `${s.uid}-${i}`))).join("");
      else cards = Array.from({ length: s.n || 0 }, (_, i) => back(`${s.uid}-${i}`)).join("");
      const showPts = s.cards && s.cards.length && (revealAll || s.cards.every((_, i) => peeked.has(i)));
      let tag = "";
      if (ph === "show" && s.res) {
        const shan = s.cards && isShan(s.cards);
        tag = s.res === "win" ? `<div class="st-tag win">${shan ? "SHAN · " : ""}WIN</div>${s.mult > 1 ? `<div class="st-x">x${s.mult}</div>` : ""}`
          : s.res === "tie" ? `<div class="st-tag tie">TIE</div>` : `<div class="st-tag lose">LOSE</div>`;
      } else if (s.cards && isShan(s.cards) && showPts) tag = `<div class="st-tag shan">SHAN</div>`;
      const ringOn = (ph === "play" && !s.stood) || (ph === "bet" && mine);
      parts.push(`<div class="st ${side} ${mine ? "me" : ""}" data-uid="${s.uid}" style="left:${L}%;top:${Tp}%">
        <div class="st-av">${avatar(s)}${ring("u" + s.uid, ringOn)}</div>
        <div class="st-nm"><div>${esc(s.name)}</div></div>
        <div class="st-cards"><div class="st-hand">${cards}${tag}</div>
          ${showPts ? `<span class="st-pts">${s.pts ?? ptsOf(s.cards)} pts</span>` : ""}
          ${s.bet ? `<span class="st-bet">${C}${fmt(s.bet)}</span>` : ""}</div></div>`);
    }
    const box = el.querySelector("#sk-seats");
    box.innerHTML = parts.join("");
    animateCards(box);
    const myHand = box.querySelector(".st.me .st-hand");
    if (myHand && ph === "play" && me?.cards?.some((_, i) => !peeked.has(i))) myHand.onclick = () => { sqClosed = ""; sqKey = ""; render(); };
    floats(box, ph, seats);

    // bottom
    const bottom = el.querySelector("#sk-bottom");
    let msg = "";
    if (!S) msg = "Connecting…";
    else if (ph === "wait") msg = "Tap a chip to sit and play";
    else if (ph === "bet") msg = me ? `Your bet: ${me.bet} · waiting for others` : "Tap a chip to bet";
    else if (ph === "play") msg = me ? (me.stood ? "Waiting for other players…" : "") : "Round in progress · join next round";
    else if (ph === "show") msg = me ? (me.res === "win" ? `🎉 You win +${me.win}${me.mult > 1 ? " (x" + me.mult + ")" : ""}` : me.res === "tie" ? "🤝 Tie · bet returned" : `😢 You lose -${me.bet}`) : "Results";
    let html = `<div class="sk-msg">${msg}</div>`;
    if (ph === "wait" || ph === "bet") {
      const cols = ["#1e6fd9", "#2e9b46", "#d3283a", "#222"];
      html += `<div class="sk-chips">${T.chips.map((c, i) => `<button class="chip" data-c="${c}" style="--c:${cols[i]}" ${me && me.bet + c > T.max ? "disabled" : ""}><span>${fmt(c)}</span></button>`).join("")}</div>`;
    } else if (ph === "play" && me && !me.stood) {
      html += `<div class="sk-acts"><button class="pill stand" id="sk-s">STAND</button><button class="pill draw" id="sk-d">DRAW</button></div>`;
    }
    bottom.innerHTML = html;
    bottom.querySelectorAll(".chip").forEach((b) => (b.onclick = () => { send({ t: "bet", amount: Number(b.dataset.c) }); haptic("medium"); flyChip(b); }));
    const bd = bottom.querySelector("#sk-d"), bs = bottom.querySelector("#sk-s");
    if (bd) bd.onclick = () => { send({ t: "draw" }); haptic("medium"); closeSq(); };
    if (bs) bs.onclick = () => { send({ t: "stand" }); haptic("light"); closeSq(); };

    squeeze(ph, me);

    // timers
    clearInterval(timerT);
    const full = PH_MS[ph] || 0;
    const clock = el.querySelector("#sk-clock");
    const tick = () => {
      const left = Math.max(0, endAt - Date.now());
      const f = full ? left / full : 0;
      el.querySelectorAll("[data-ring]").forEach((c) => { c.style.strokeDashoffset = String(150.8 * (1 - f)); c.style.stroke = f > 0.5 ? "#4cd964" : f > 0.25 ? "#f5b82e" : "#e24a3b"; });
      if (clock) { clock.textContent = Math.ceil(left / 1000); clock.classList.toggle("hide", !full || ph === "show"); }
    };
    tick(); if (full) timerT = setInterval(tick, 250);
  }

  // deal (fly from deck) and flip animations, only for cards not seen before
  function animateCards(box) {
    const deck = el.querySelector("#sk-deck")?.getBoundingClientRect();
    let n = 0;
    box.querySelectorAll(".sc[data-k]").forEach((c) => {
      const k = c.dataset.k, base = k.slice(0, -1), isFace = k.endsWith("f");
      if (seen.has(k)) return;
      const wasBack = seen.has(base + "b");
      seen.add(k);
      if (isFace && wasBack) {
        c.animate([{ transform: "rotateY(90deg)" }, { transform: "rotateY(0)" }], { duration: 320, delay: (n++ % 8) * 70, easing: "ease-out", fill: "backwards" });
      } else if (deck) {
        const r = c.getBoundingClientRect();
        const dx = deck.left + deck.width / 2 - (r.left + r.width / 2), dy = deck.top + deck.height / 2 - (r.top + r.height / 2);
        c.animate([{ transform: `translate(${dx}px,${dy}px) rotate(-25deg) scale(.8)`, opacity: 0.7 }, { transform: "none", opacity: 1 }],
          { duration: 420, delay: (n++) * 90, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
        if (n === 1) haptic("light");
      }
      seen.add(base + (isFace ? "f" : "b"));
    });
  }
  function floats(box, ph, seats) {
    if (ph !== "show") return;
    seats.forEach((s) => {
      if (!s.res || s.res === "tie" || floated.has(s.uid)) return;
      floated.add(s.uid);
      const st = box.querySelector(`.st[data-uid="${s.uid}"] .st-av`); if (!st) return;
      const f = document.createElement("div"); f.className = "st-float " + s.res;
      f.textContent = s.res === "win" ? `+${s.win}` : `-${s.bet}`;
      st.appendChild(f);
    });
  }
  function flyChip(b) {
    const myStack = el.querySelector(".st.me .st-av") || el.querySelector("#sk-deck");
    if (!myStack) return;
    const a = b.getBoundingClientRect(), z = myStack.getBoundingClientRect();
    const c = b.cloneNode(true); c.style.cssText += `;position:fixed;left:${a.left}px;top:${a.top}px;margin:0;z-index:50;pointer-events:none`;
    el.appendChild(c);
    c.animate([{ transform: "none" }, { transform: `translate(${z.left + z.width / 2 - a.left - a.width / 2}px,${z.top - a.top}px) scale(.35)`, opacity: 0.2 }], { duration: 420, easing: "ease-in" }).onfinish = () => c.remove();
  }

  // ---------------- card squeeze (drag to peek) ----------------
  function closeSq() { sqClosed = sqKey; const q = el.querySelector("#sk-sq"); if (q) q.innerHTML = ""; }
  function squeeze(ph, me) {
    const q = el.querySelector("#sk-sq");
    const cards = me?.cards || [];
    const hidden = cards.map((_, i) => i).filter((i) => !peeked.has(i));
    const want = ph === "play" && cards.length && hidden.length;
    const key = want ? `${round}:${cards.length}` : "";
    if (!want) { if (ph !== "play" || !cards.length) { if (q.innerHTML) q.innerHTML = ""; sqKey = ""; } return; }
    if (key === sqKey || key === sqClosed) return;     // already open (keep drag state) or dismissed
    sqKey = key;
    const show = hidden;
    q.innerHTML = `<div class="sq">
      <div class="sq-hint">Drag a card to peek · tap to flip</div>
      <div class="sq-row">${show.map((i) => { const c = cards[i]; return `<div class="bc ${red(c) ? "red" : ""}" data-i="${i}">
        <span class="r1">${RANK[c.r] || c.r}</span><span class="s1">${SUIT[c.s]}</span><span class="mid">${SUIT[c.s]}</span><span class="r2">${RANK[c.r] || c.r}</span>
        <div class="bc-cover"></div></div>`; }).join("")}</div>
      <div class="sq-pts" id="sq-pts"></div>
      <div class="sq-btns"><button class="sq-btn" id="sq-all">Open all</button><button class="sq-btn" id="sq-hide">View table</button></div></div>`;
    const done = () => {
      if (!cards.every((_, i) => peeked.has(i))) return;
      const p = ptsOf(cards), sh = isShan(cards);
      const pe = q.querySelector("#sq-pts"); if (pe) { pe.className = "sq-pts" + (sh ? " shan" : ""); pe.textContent = sh ? `SHAN ${p}!` : `${p} pts`; }
      if (sh) haptic("win");
      const all = q.querySelector("#sq-all"); if (all) all.remove();
      const hb = q.querySelector("#sq-hide"); if (hb) hb.textContent = "OK";
      setTimeout(() => { if (sqKey === key) { closeSq(); render(); } }, sh ? 1600 : 1300);
    };
    const reveal = (cv, i, dx, dy) => {
      if (peeked.has(i)) return;
      peeked.add(i); haptic("light");
      cv.classList.add("gone");
      const ang = Math.atan2(dy || -1, dx || 0.0001);
      cv.style.transform = `translate(${Math.cos(ang) * 420}px,${Math.sin(ang) * 420}px) rotate(${dx >= 0 ? 18 : -18}deg)`;
      setTimeout(() => { cv.remove(); done(); renderSeatsOnly(); }, 340);
    };
    q.querySelectorAll(".bc").forEach((bc) => {
      const i = Number(bc.dataset.i), cv = bc.querySelector(".bc-cover");
      let sx = 0, sy = 0, drag = false, moved = 0;
      cv.addEventListener("pointerdown", (e) => { drag = true; moved = 0; sx = e.clientX; sy = e.clientY; cv.setPointerCapture(e.pointerId); cv.style.transition = "none"; });
      cv.addEventListener("pointermove", (e) => {
        if (!drag) return;
        const dx = e.clientX - sx, dy = e.clientY - sy; moved = Math.max(moved, Math.hypot(dx, dy));
        cv.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 14}deg)`;
        if (Math.hypot(dx, dy) > bc.offsetHeight * 0.55) { drag = false; reveal(cv, i, dx, dy); }
      });
      const up = (e) => {
        if (!drag) return; drag = false;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (moved < 8) return reveal(cv, i, 0, -1);                      // tap = flip
        if (Math.hypot(dx, dy) > bc.offsetHeight * 0.35) return reveal(cv, i, dx, dy);
        cv.style.transition = "transform .25s ease"; cv.style.transform = "none";   // snap back
      };
      cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    });
    q.querySelector("#sq-all").onclick = () => q.querySelectorAll(".bc").forEach((bc) => { const cv = bc.querySelector(".bc-cover"); if (cv) reveal(cv, Number(bc.dataset.i), 0, -1); });
    q.querySelector("#sq-hide").onclick = () => { closeSq(); render(); };
  }
  // re-render table without touching the squeeze overlay
  function renderSeatsOnly() { const k = sqKey; render(); sqKey = k; }
})();
