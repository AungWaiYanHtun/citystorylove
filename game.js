/* Home: Shan9Mee app icon -> lobby (rooms) -> Shan Koe Mee table (Cloudflare Durable Object "ShanTable").
   Black & gold casino look: tall stadium table, 8 seats, rotating banker (DEALER badge moves each round), bots fill empty seats, bet panel with MIN/MAX slider,
   big drag-to-peek cards, STAND / DRAW, WIN / LOSE ribbons, coins flying to and from the dealer. */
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
  const NSEAT = 8;
  // seat slots (% of the play area). slot 0 = you, bottom centre; then clockwise.
  // [left%, top%, side, name box up/down]. slot 0 = you (bottom centre), then clockwise. Dealer sits top-left.
  const SLOT = [[50, 90, "b", "dn"], [10, 74, "l", "dn"], [10, 50, "l", "dn"], [10, 24, "l", "up"], [50, 7, "t", "up"], [90, 24, "r", "up"], [90, 50, "r", "dn"], [90, 74, "r", "dn"]];
  const HSLOT = [50, 24, "t", "up"];   // House banker (when no player can bank) when the top seat is taken

  const css = `
  .gl-h{font-size:17px;font-weight:800;margin:16px 2px 10px}
  .gl-apps{display:flex;gap:18px;flex-wrap:wrap;padding:4px 2px 10px}
  .gl-app{border:0;background:none;padding:0;width:78px;display:flex;flex-direction:column;align-items:center;gap:7px;color:inherit}
  .gl-app:active .gl-icon{transform:scale(.94)}
  .gl-icon{width:72px;height:72px;border-radius:18px;display:block;overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,.28);transition:transform .15s}
  .gl-icon svg{display:block;width:100%;height:100%}
  .gl-name{font-size:13px;font-weight:700;letter-spacing:.01em}

  /* shared casino look: black diamond background + gold */
  #s9,#sk{position:fixed;inset:0;color:#fff;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation;font-family:"DM Sans",Arial,sans-serif;
    background:radial-gradient(ellipse at 50% 40%,rgba(70,58,40,.35),transparent 65%),repeating-conic-gradient(from 45deg,#161618 0 25%,#0c0c0e 0 50%) 0 0/44px 44px,#0c0c0e}
  .gold{background:linear-gradient(180deg,#fff7d8 0%,#f1c95f 45%,#a8701c 70%,#f5d27a 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
  .bar{position:absolute;left:0;right:0;top:0;height:46px;display:flex;align-items:center;z-index:7}
  .bar-l{height:100%;display:flex;align-items:center;padding:0 26px 0 12px;clip-path:polygon(0 0,100% 0,88% 100%,0 100%);
    background:linear-gradient(180deg,#5a4318,#2a1d08 55%,#6b5020);box-shadow:inset 0 -2px 0 #e0b65a;min-width:46%}
  .bar-l b{font-size:21px;font-weight:900;letter-spacing:.08em;font-style:italic}
  .bar-l small{margin-left:7px;font-size:11px;color:#e9d29a;font-weight:800;letter-spacing:.04em;white-space:nowrap}
  .bar-r{flex:1;height:100%;margin-left:-18px;display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:0 10px;
    background:linear-gradient(90deg,transparent,#5c1010 18%,#8a1a16 60%,#3a0808);box-shadow:inset 0 -2px 0 #c58a2e}
  .bar-r i{font-style:normal;font-weight:900;font-size:13px;letter-spacing:.06em}
  .bar-r b{font-size:16px;font-weight:900;color:#ffe08a;display:flex;align-items:center;gap:4px}
  .bar-r .cc-coin{width:16px;height:16px}
  .tick{position:absolute;left:0;right:0;top:46px;height:22px;overflow:hidden;white-space:nowrap;font-size:13px;color:#e8e0ff;z-index:6;background:linear-gradient(90deg,transparent,rgba(0,0,0,.45) 15%,rgba(0,0,0,.45) 85%,transparent)}
  .tick span{display:inline-block;padding-left:100%;animation:tickA 26s linear infinite;line-height:22px}
  @keyframes tickA{to{transform:translateX(-100%)}}
  .rbtn{position:absolute;width:46px;height:46px;border-radius:50%;border:0;display:grid;place-items:center;font-size:20px;font-weight:900;color:#ffe9b0;z-index:8;
    background:radial-gradient(circle at 50% 40%,#7a1d2a,#3a0a12 70%);box-shadow:0 0 0 3px #d8a742,0 0 0 5px #5a3a10,0 6px 14px rgba(0,0,0,.7)}
  .rbtn:active{transform:scale(.94)}
  .exitb{position:absolute;top:80px;left:12px;width:46px;height:46px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:linear-gradient(180deg,#3a3a3e,#232326);color:#bbb;font-size:9px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;z-index:8}
  .exitb i{font-style:normal;font-size:19px;line-height:1}

  /* ---------- lobby ---------- */
  #s9{z-index:79;display:none;overflow-y:auto}
  #s9.on{display:block}
  .lb-body{padding:60px 12px calc(96px + env(safe-area-inset-bottom))}
  .lb-hero{position:relative;height:190px;display:flex;align-items:center;justify-content:center;padding:0 6px}
  .lb-fan{position:relative;width:150px;height:150px}
  .lb-fan .bc2{position:absolute;width:70px;height:100px;border-radius:9px;background:#fff;box-shadow:0 10px 24px rgba(0,0,0,.6);font-family:Georgia,serif;font-weight:900;color:#111}
  .lb-fan .bc2 b{position:absolute;left:7px;top:5px;font-size:22px}.lb-fan .bc2 i{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-size:44px}
  .lb-fan .bc2.red{color:#d81b2a}
  .lb-fan .bc2:nth-child(1){left:18px;top:30px;transform:rotate(-16deg)}.lb-fan .bc2:nth-child(2){left:60px;top:22px;transform:rotate(10deg)}
  .lb-fan:before{content:"";position:absolute;inset:-10px;border-radius:50%;background:radial-gradient(circle,rgba(240,190,80,.35),transparent 65%)}
  .lb-me{width:132px;padding:10px 8px 8px;border-radius:16px;text-align:center;background:linear-gradient(180deg,rgba(40,32,20,.9),rgba(15,12,8,.95));border:1px solid rgba(230,180,80,.55);box-shadow:0 8px 24px rgba(0,0,0,.6)}
  .lb-av{width:76px;height:76px;margin:0 auto 6px;border-radius:50%;background:#333 center/cover;display:grid;place-items:center;font-size:30px;font-weight:900;
    box-shadow:0 0 0 3px #f0c860,0 0 0 6px #6b4a12,0 0 22px rgba(240,190,80,.5)}
  .lb-me div{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .lb-me b{display:flex;align-items:center;justify-content:center;gap:4px;font-size:18px;color:#ffd54a}
  .lb-me .cc-coin{width:16px;height:16px}
  .lb-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px 12px;margin-top:8px}
  .rm{position:relative;border:0;background:none;padding:0;color:#fff;display:flex;flex-direction:column;align-items:center}
  .rm:active{transform:scale(.97)}
  .rm-lock{display:none;position:absolute;top:6px;right:10px;z-index:3;font-size:22px;filter:drop-shadow(0 2px 3px #000)}
  .rm.locked .rm-lock{display:block}
  .rm.locked .rm-med,.rm.locked .rm-lv{filter:grayscale(1) brightness(.6)}
  .rm.locked .rm-box{opacity:.6}
  .rm.locked .rm-sub{color:#ff8a80}
  .rm-med{position:relative;width:112px;height:112px;border-radius:50%;display:grid;place-items:center;z-index:2;
    background:radial-gradient(circle at 50% 45%,#3d2a55 0 52%,transparent 53%),conic-gradient(from 200deg,#fff2c0,#c08a2a,#fff5cf,#9a6a1a,#f7dc8c,#c08a2a,#fff2c0);
    box-shadow:0 0 0 3px #2a1d08,0 0 24px rgba(240,190,80,.35),0 10px 20px rgba(0,0,0,.7)}
  .rm-med:after{content:"";position:absolute;inset:12px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,230,160,.7),inset 0 0 18px rgba(0,0,0,.8)}
  .rm-med span{font-size:52px;line-height:1;filter:drop-shadow(0 3px 4px rgba(0,0,0,.7));z-index:2}
  .rm-med.vip{background:radial-gradient(circle at 50% 45%,#5a1020 0 52%,transparent 53%),conic-gradient(from 200deg,#fff2c0,#c08a2a,#fff5cf,#9a6a1a,#f7dc8c,#c08a2a,#fff2c0)}
  .rm-box{width:100%;margin-top:-26px;padding:30px 8px 8px;border-radius:14px;background:linear-gradient(180deg,rgba(30,26,22,.95),rgba(12,10,8,.95));border:1px solid rgba(230,180,80,.5);box-shadow:0 8px 18px rgba(0,0,0,.6)}
  .rm-lv{position:absolute;left:50%;top:94px;transform:translateX(-50%);z-index:3;padding:2px 14px;border-radius:999px;font-size:13px;font-weight:900;letter-spacing:.08em;color:#f3e6c8;white-space:nowrap;
    background:linear-gradient(180deg,#6a1424,#2c0710);box-shadow:0 0 0 1px #d8a742,0 3px 8px rgba(0,0,0,.6)}
  .rm-row{display:flex;align-items:center;justify-content:center;gap:6px;font-size:13px;color:#ddd}
  .rm-row b{font-size:17px;color:#ffd54a}
  .rm-row .cc-coin{width:15px;height:15px}
  .rm-row small{opacity:.7;font-size:11px}
  .lb-note{text-align:center;font-size:11px;opacity:.5;margin-top:16px}
  .lb-nav{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));height:70px;z-index:9;display:flex;align-items:center;justify-content:space-around;border-radius:16px;
    background:linear-gradient(180deg,#2c2a33,#18171c);border:1px solid rgba(255,255,255,.1);box-shadow:0 -4px 20px rgba(0,0,0,.6)}
  .lb-nav button{border:0;background:none;color:#fff;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:22px}
  .lb-nav button b{font-size:13px;font-weight:900;letter-spacing:.03em}
  #s9 .s9-x{position:absolute;top:80px;left:12px}

  /* ---------- table ---------- */
  #sk{z-index:80;display:none}
  #sk.on{display:block}
  .sk-area{position:absolute;left:0;right:0;top:70px;bottom:calc(70px + env(safe-area-inset-bottom))}
  .sk-felt{position:absolute;left:20%;right:20%;top:6%;bottom:4%;border-radius:999px;
    background:radial-gradient(ellipse at 50% 45%,#232226 0%,#141416 70%,#0d0d0f 100%);
    box-shadow:0 0 0 10px #1d1d21,0 0 0 11px rgba(255,255,255,.08),inset 0 0 0 1px rgba(255,255,255,.06),inset 0 0 50px rgba(0,0,0,.9),0 0 40px rgba(0,0,0,.8)}
  .sk-felt:before{content:"";position:absolute;inset:4%;border-radius:999px;border:1px solid rgba(255,255,255,.05)}
  .sk-center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;z-index:2}
  .sk-deck{position:relative;width:40px;height:56px}
  .sk-deck .sc{position:absolute;left:0;top:0;width:40px;height:56px}.sk-deck .sc:nth-child(2){transform:translate(1px,-1px)}.sk-deck .sc:nth-child(3){transform:translate(2px,-2px)}
  .clk{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:24px;color:#ffe9b0;
    background:radial-gradient(circle at 50% 40%,#7a3a10,#3a1406 70%);box-shadow:0 0 0 3px #e7b54e,0 0 0 6px #a2301c,0 0 18px rgba(255,170,60,.5)}
  .sk-clock.hide{visibility:hidden}
  .sk-phase{font-size:12px;font-weight:700;color:#b9b2a4;max-width:56vw;line-height:1.3;display:flex;flex-direction:column;align-items:center;gap:6px}
  .sk-bank{display:flex;align-items:center;gap:8px;padding:6px 12px 6px 8px;border-radius:12px;background:rgba(0,0,0,.55);border:1px solid rgba(240,200,110,.7);box-shadow:0 0 14px rgba(255,190,80,.25);text-align:left}
  .sk-bank small{display:block;font-size:9px;letter-spacing:.12em;color:#f3cf7a}
  .sk-bank b{display:block;font-size:14px;color:#fff;max-width:30vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .sk-bank span{display:flex;align-items:center;gap:3px;font-size:13px;color:#ffe08a;font-weight:800}
  .sk-bank span img,.sk-bank span svg{width:14px;height:14px}
  .sk-pot{position:relative;width:30px;height:36px}
  .st.dealer.t .st-cards{top:122px}
  .st-tag.auto{background:linear-gradient(180deg,#ffd76a,#b07a10);color:#3a2600;font-size:10px;margin-bottom:2px}
  .st-co{display:block;font-style:normal;font-size:11px;font-weight:800;color:#f3cf7a;line-height:1.1}
  .st.dealer .st-nm{min-width:96px}.st.dealer .st-nm>div{font-weight:800}
  .dk-bank{display:flex;justify-content:center;align-items:center;gap:3px;color:#ffe08a;font-size:13px}.dk-bank svg,.dk-bank img{width:13px;height:13px}
  .dk-bank em{font-style:normal;font-size:11px}.dk-bank em.up{color:#7dff9a}.dk-bank em.dn{color:#ff8a80}
  .dk-at{display:block;text-decoration:none;font-size:9px;color:#bfb39a}
  .dk-tein{display:inline-block;margin-top:2px;padding:1px 7px;border-radius:999px;text-decoration:none;background:linear-gradient(180deg,#ff5a5a,#a0101a);color:#fff;font-size:10px;font-weight:900;letter-spacing:.08em;animation:teinP 1s ease-in-out infinite alternate}
  .sk-newb{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:60;padding:14px 26px;border-radius:16px;text-align:center;pointer-events:none;
    background:linear-gradient(180deg,rgba(40,24,4,.95),rgba(10,6,0,.95));border:2px solid #f0c860;box-shadow:0 0 30px rgba(255,190,80,.55);animation:newb 2.6s ease both}
  .sk-newb small{display:block;font-size:11px;letter-spacing:.2em;color:#f3cf7a}.sk-newb b{display:block;font-size:20px;color:#fff;margin:2px 0}
  .sk-newb span{display:flex;justify-content:center;align-items:center;gap:4px;color:#ffe08a;font-weight:800}.sk-newb span svg,.sk-newb span img{width:15px;height:15px}
  @keyframes newb{0%{opacity:0;transform:translate(-50%,-50%) scale(.6)}12%{opacity:1;transform:translate(-50%,-50%) scale(1.05)}20%{transform:translate(-50%,-50%) scale(1)}85%{opacity:1}100%{opacity:0}}
  .sk-bank em{font-style:normal;font-size:11px;margin-left:4px}.sk-bank em.up{color:#7dff9a}.sk-bank em.dn{color:#ff8a80}
  .sk-bank u{display:block;text-decoration:none;font-size:10px;color:#bfb39a;margin-top:2px}
  .sk-bank u.tein{display:inline-block;padding:1px 7px;border-radius:999px;background:linear-gradient(180deg,#ff5a5a,#a0101a);color:#fff;font-weight:900;letter-spacing:.08em;animation:teinP 1s ease-in-out infinite alternate}
  @keyframes teinP{to{box-shadow:0 0 10px #ff4a4a}}
  .sk-pot i{position:absolute;left:0;width:30px;height:10px;border-radius:50%;background:radial-gradient(ellipse at 50% 40%,#fff3b8,#e0a53a 55%,#8a5a12);box-shadow:0 2px 0 #6a420c,0 3px 4px rgba(0,0,0,.6)}

  .st{position:absolute;width:84px;transform:translate(-50%,-50%);text-align:center;z-index:3}
  .st-av{position:relative;width:58px;height:58px;margin:0 auto}
  .st-av .pic{position:absolute;inset:4px;border-radius:50%;background:#333 center/cover;display:grid;place-items:center;font-weight:900;font-size:20px;color:#fff;box-shadow:0 0 0 3px #1c1c20,0 0 0 4px rgba(95,200,210,.55),0 4px 10px rgba(0,0,0,.6)}
  .st-av svg{position:absolute;inset:0;transform:rotate(-90deg)}
  .st-av circle{fill:none;stroke-width:4}
  .st-av .bg{stroke:rgba(255,255,255,.06)}.st-av .fg{stroke:#5fd3e0;stroke-linecap:round;transition:stroke-dashoffset .25s linear}
  .st-nm{padding:2px 4px 3px;border-radius:10px;background:linear-gradient(180deg,rgba(28,28,32,.95),rgba(10,10,12,.95));border:1px solid rgba(255,255,255,.12);font-size:12px;line-height:1.2}
  .st-nm div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#eee}
  .st-nm b{color:#ffcf4a;font-size:13px;display:block}
  .st.up .st-nm{margin-bottom:-6px;position:relative;z-index:1}
  .st.dn .st-nm{margin-top:-6px;position:relative;z-index:1}
  .st.me .st-nm{border-color:rgba(255,207,74,.55)}
  .st.empty{opacity:.3}.st.empty .pic{background:rgba(255,255,255,.05);box-shadow:0 0 0 1px rgba(255,255,255,.25);font-size:22px;color:#aaa}
  .st.dealer .pic{background:radial-gradient(circle at 35% 30%,#ffe7a6,#b8801f);color:#3a2600;font-size:26px;box-shadow:0 0 0 3px #f0c860,0 0 0 5px #6b4a12,0 0 16px rgba(240,190,80,.5)}
  .st-badge{position:absolute;left:50%;top:-6px;transform:translateX(-50%);padding:1px 9px;font-size:10px;font-weight:900;letter-spacing:.06em;color:#3a2600;z-index:3;
    background:linear-gradient(180deg,#fff2b8,#d59a2a);clip-path:polygon(0 0,100% 0,92% 50%,100% 100%,0 100%,8% 50%);box-shadow:0 2px 5px rgba(0,0,0,.5)}
  .st-cards{position:absolute;display:flex;align-items:center;flex-direction:column;gap:4px;z-index:4}
  .st.l .st-cards{left:74px;top:4px;align-items:flex-start}.st.r .st-cards{right:74px;top:4px;align-items:flex-end}
  .st.up.l .st-cards,.st.up.r .st-cards{top:auto;bottom:6px}
  .bc{transition:transform .35s ease}
  .bc.aside{transform:translate(34%,8%) rotate(9deg) scale(.86)!important;z-index:0}
  .st.b .st-cards{left:50%;transform:translateX(-50%);bottom:92px}.st.t .st-cards{left:50%;transform:translateX(-50%);top:92px}
  .st-hand{display:flex;position:relative}.st-hand .sc+.sc{margin-left:-14px}
  .st.b.me .st-hand .sc{width:46px;height:66px}.st.b.me .st-hand .sc+.sc{margin-left:-18px}
  .st.b.me .sc b{font-size:17px}.st.b.me .sc .ss{font-size:14px;top:16px}.st.b.me .sc .bs{font-size:24px}
  .st-bet{display:flex;align-items:center;gap:3px;padding:1px 8px 1px 3px;border-radius:999px;background:rgba(0,0,0,.65);font-size:12px;font-weight:800;color:#ffcf4a}
  .st-bet .cc-coin{width:14px;height:14px}
  .st-tag{position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);padding:2px 12px;font-size:12px;font-weight:900;letter-spacing:.06em;white-space:nowrap;z-index:5;
    clip-path:polygon(0 0,100% 0,93% 50%,100% 100%,0 100%,7% 50%);animation:tagIn .4s cubic-bezier(.2,1.6,.4,1) both}
  .st-tag.win{background:linear-gradient(180deg,#fff6c4,#f0b02a 55%,#b06d10);color:#5a2a00;font-size:14px;padding:3px 16px}
  .st-tag.lose{background:linear-gradient(180deg,#e9dcff,#8a6bd6 55%,#4b2f96);color:#fff}
  .st-tag.tie{background:linear-gradient(180deg,#f2f2f2,#9a9a9a);color:#222}
  .st-tag.shan{background:linear-gradient(180deg,#ffe58a,#ff8a00);color:#3a1a00}
  .st-x{position:absolute;right:-12px;top:-12px;width:30px;height:30px;display:grid;place-items:center;font-size:11px;font-weight:900;color:#4a2c00;z-index:6;
    background:radial-gradient(circle,#fff3b0,#f0b429);clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);animation:tagIn .4s .15s cubic-bezier(.2,1.6,.4,1) both}
  .st-pts{padding:0 8px;border-radius:999px;background:rgba(0,0,0,.7);font-size:11px;font-weight:900;color:#ffe09a}
  @keyframes tagIn{from{transform:translateX(-50%) scale(.2);opacity:0}}
  .st-float{position:absolute;left:50%;top:0;transform:translateX(-50%);font-weight:900;font-size:17px;white-space:nowrap;pointer-events:none;z-index:9;text-shadow:0 2px 6px #000;animation:flt 1.9s ease-out forwards}
  .st-float.win{color:#ffd54a}.st-float.lose{color:#ff8f8f}
  @keyframes flt{0%{opacity:0;transform:translate(-50%,10px)}15%{opacity:1}100%{opacity:0;transform:translate(-50%,-50px)}}
  .fcoin{position:fixed;width:16px;height:16px;z-index:40;pointer-events:none;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#e0a020 60%,#8a5a08);box-shadow:0 0 6px rgba(255,200,60,.8)}

  .sc{position:relative;width:32px;height:46px;border-radius:5px;background:#fff;color:#111;box-shadow:0 2px 6px rgba(0,0,0,.55);flex:none;overflow:hidden}
  .sc b{position:absolute;left:3px;top:1px;font-size:13px;font-weight:900;line-height:1;font-family:Georgia,serif}
  .sc .ss{position:absolute;left:3px;top:14px;font-size:11px;line-height:1;font-style:normal}
  .sc .bs{position:absolute;right:3px;bottom:2px;font-size:17px;line-height:1;font-style:normal}
  .sc.red{color:#d81b2a}
  .sc.back,.bc-cover{background:
      radial-gradient(ellipse at 50% 50%,#2a2a2e 0 28%,transparent 29%),
      repeating-linear-gradient(45deg,rgba(255,255,255,.13) 0 1px,transparent 1px 5px),
      repeating-linear-gradient(-45deg,rgba(255,255,255,.13) 0 1px,transparent 1px 5px),
      linear-gradient(160deg,#55555b,#2b2b30);
    box-shadow:inset 0 0 0 2px #e6e6e6,inset 0 0 0 3px #333,0 2px 6px rgba(0,0,0,.55)}
  .sc.back:after{content:"♠";position:absolute;inset:0;display:grid;place-items:center;font-size:13px;color:#cfcfcf}

  .sk-bottom{position:absolute;left:66px;right:66px;bottom:calc(8px + env(safe-area-inset-bottom));height:62px;display:flex;align-items:center;justify-content:center;gap:12px;z-index:8}
  .rb-l{left:12px;bottom:calc(14px + env(safe-area-inset-bottom))}.rb-r{right:12px;bottom:calc(14px + env(safe-area-inset-bottom))}
  .sk-msg{font-weight:700;font-size:13px;color:#e9dfc8;text-align:center;line-height:1.3}
  .pill{flex:1;max-width:150px;height:48px;border-radius:999px;border:2px solid rgba(255,255,255,.8);font-size:18px;font-weight:900;color:#fff;letter-spacing:.04em;
    text-shadow:0 2px 3px rgba(0,0,0,.6);box-shadow:0 0 16px rgba(255,255,255,.2),0 6px 14px rgba(0,0,0,.6)}
  .pill.stand{background:linear-gradient(180deg,#f4eef2 0%,#a8949e 45%,#4d3f47 100%);color:#8ff5ff}
  .pill.draw{background:linear-gradient(180deg,#ffeaa8 0%,#d0803a 45%,#6b1e3a 100%);color:#fff3c8}
  .pill:active{transform:scale(.97)}

  /* bet panel */
  .bp{position:absolute;left:6%;right:6%;bottom:calc(76px + env(safe-area-inset-bottom));z-index:10;padding:16px 14px 12px;border-radius:12px;
    background:linear-gradient(180deg,rgba(48,30,40,.97),rgba(22,14,20,.98));box-shadow:0 0 0 1px rgba(255,220,200,.35),0 0 0 3px rgba(120,70,60,.4),0 14px 40px rgba(0,0,0,.8);animation:sqIn .2s ease}
  .bp .clk{position:absolute;left:-14px;top:-30px;width:58px;height:58px}
  .bp-row{display:flex;align-items:center;justify-content:space-between;margin:0 auto 10px;padding:6px 18px;border-radius:999px;background:rgba(0,0,0,.45);box-shadow:inset 0 1px 3px rgba(0,0,0,.8);font-weight:800}
  .bp-row.a{width:70%;color:#ffe08a;font-size:15px}.bp-row.b{width:82%;font-size:17px}
  .bp-row.b span{font-weight:900;letter-spacing:.04em}
  .bp-sl{position:relative;margin:22px 6px 12px}
  .bp-sl input{width:100%;-webkit-appearance:none;appearance:none;height:8px;border-radius:999px;background:linear-gradient(90deg,#e8b84e var(--p,0%),#2a2228 var(--p,0%));outline:none}
  .bp-sl input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle,#2a2228 0 35%,#f2cc6a 38%,#a8701c);box-shadow:0 2px 6px rgba(0,0,0,.7)}
  .bp-sl input::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#f2cc6a;border:0}
  .bp-mm{position:absolute;top:-30px;padding:2px 9px;border-radius:5px;font-size:12px;font-weight:900;border:0;color:#3a2400}
  .bp-mm.min{left:-6px;background:linear-gradient(180deg,#ffe9a8,#c9963a)}.bp-mm.max{right:-6px;background:linear-gradient(180deg,#ffd0b0,#d8745a)}
  .bp-ch{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0 12px}
  .bp-ch button{height:36px;border-radius:5px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg,#2e2a30,#1d1a1f);color:#eee;font-weight:700;font-size:15px}
  .bp-ch button:active{background:#4a3a20}
  .bp-ac{display:flex;align-items:center;gap:8px}
  .bp-ac .gb{flex:1;height:40px;border-radius:999px;border:0;font-size:17px;font-weight:900}
  .gb.reset{background:linear-gradient(180deg,#f3f6fa,#8ea6c2 55%,#4a5f7a);color:#fff;text-shadow:0 1px 2px #234;box-shadow:0 0 0 2px rgba(255,255,255,.4),0 0 14px rgba(150,200,255,.35)}
  .gb.go{background:linear-gradient(180deg,#fff3c0,#e3a93a 50%,#8a2a3a);color:#5a1a10;box-shadow:0 0 0 2px rgba(255,230,160,.6),0 0 14px rgba(255,190,80,.4)}
  .gb:disabled{filter:grayscale(.8) brightness(.6)}
  .bp-mid{text-align:center;font-size:12px;line-height:1.3;color:#ccc;min-width:78px}
  .bp-mid b{display:block;font-size:15px;color:#fff}
  .bp-min{position:absolute;right:8px;top:6px;border:0;background:none;color:#aaa;font-size:18px}

  .sq{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(0,0,0,.55);animation:sqIn .2s ease}
  @keyframes sqIn{from{opacity:0}}
  .sq-hint{font-size:13px;font-weight:700;color:#e9d7ad;text-align:center;padding:0 20px}
  .sq-row{position:relative;width:min(68vw,300px);height:min(95vw,420px)}
  .bc{position:absolute;inset:0;border-radius:16px;background:#fff;color:#111;box-shadow:0 18px 40px rgba(0,0,0,.8);overflow:hidden;touch-action:none}
  .bc[data-n="0"]{transform:translate(-3%,-2%) rotate(-2deg)}
  .bc.red{color:#e01020}
  .bc .ix{position:absolute;left:4%;top:2.5%;display:flex;flex-direction:column;align-items:center;line-height:.95;z-index:1}
  .bc .ix b{font-family:Georgia,serif;font-weight:700;font-size:clamp(34px,10vw,46px)}
  .bc .ix i{font-style:normal;font-size:clamp(24px,7vw,32px)}
  .bc .ix2{left:auto;top:auto;right:4%;bottom:2.5%}
  .bc .pip{position:absolute;transform:translate(-50%,-50%);font-size:clamp(34px,10.5vw,50px);line-height:1}
  .bc .pip.flip{transform:translate(-50%,-50%) rotate(180deg)}
  .bc .pip.ace{font-size:clamp(110px,32vw,160px)}
  .bc .court{position:absolute;left:18%;right:18%;top:12%;bottom:12%;border:3px solid currentColor;border-radius:8px;padding:4px;background:repeating-linear-gradient(45deg,rgba(240,200,90,.12) 0 6px,transparent 6px 12px)}
  .bc .ct-in{position:relative;height:100%;border:1px solid currentColor;border-radius:5px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:linear-gradient(180deg,#fff8e1,#fde7b0)}
  .bc .ct-fig{font-size:clamp(70px,22vw,110px);line-height:1;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}
  .bc .ct-nm{font-family:Georgia,serif;font-weight:700;letter-spacing:.2em;font-size:clamp(13px,4vw,18px)}
  .bc .ct-su{position:absolute;left:8px;top:6px;font-size:clamp(22px,7vw,30px)}
  .bc .ct-su.b{left:auto;top:auto;right:8px;bottom:6px;transform:rotate(180deg)}
  .bc-cover{position:absolute;inset:0;border-radius:16px;z-index:2;will-change:transform;box-shadow:inset 0 0 0 6px #e6e6e6,inset 0 0 0 9px #333,-10px 0 22px rgba(0,0,0,.5)}
  .bc-cover:after{content:"♠";position:absolute;inset:0;display:grid;place-items:center;font-size:60px;color:#cfcfcf}
  .bc-cover.gone{transition:transform .35s ease-in,opacity .35s;opacity:0}
  .sq-pts{font-size:24px;font-weight:900;color:#ffe09a;min-height:30px;text-shadow:0 2px 8px #000}
  .sq-pts.shan{font-size:32px;background:linear-gradient(180deg,#fff3b8,#ff9800);-webkit-background-clip:text;color:transparent}
  .sq-btns{display:flex;gap:10px}
  .sq-btn{border:1px solid rgba(255,215,130,.6);background:rgba(0,0,0,.5);color:#ffd77a;border-radius:999px;padding:9px 18px;font-weight:800;font-size:13px}
  .sk-rules{position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px}
  .sk-rules div{max-width:360px;background:#1a1610;border:1px solid #c9993a;border-radius:16px;padding:16px;font-size:13px;line-height:1.6;color:#eadfc6}
  .sk-rules h4{margin:0 0 8px;color:#ffd77a}`;
  const stEl = document.createElement("style"); stEl.textContent = css; document.head.appendChild(stEl);

  const ICON = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="s9bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b6b47"/><stop offset="1" stop-color="#062a1b"/></linearGradient>
    <linearGradient id="s9gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#d69a2b"/></linearGradient></defs>
    <rect width="100" height="100" fill="url(#s9bg)"/>
    <circle cx="50" cy="44" r="34" fill="none" stroke="rgba(255,215,130,.25)" stroke-width="1.5"/>
    <g transform="rotate(-14 50 50)"><rect x="22" y="18" width="34" height="48" rx="5" fill="#fff" stroke="#d8c9a0"/>
      <text x="26" y="31" font-family="Georgia,serif" font-weight="700" font-size="12" fill="#111">8</text>
      <text x="39" y="51" font-size="20" text-anchor="middle" fill="#111">♠</text></g>
    <g transform="rotate(12 50 50)"><rect x="44" y="18" width="34" height="48" rx="5" fill="#fff" stroke="#d8c9a0"/>
      <text x="48" y="31" font-family="Georgia,serif" font-weight="700" font-size="12" fill="#111">A</text>
      <text x="61" y="51" font-size="20" text-anchor="middle" fill="#111">♠</text></g>
    <rect x="14" y="70" width="72" height="20" rx="10" fill="#0a0a0a" stroke="url(#s9gd)" stroke-width="2"/>
    <text x="50" y="85" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="url(#s9gd)">SHAN9</text>
  </svg>`;
  const MED = { t10: ["♠", "", "LEVEL 1"], t100: ["♠", "", "LEVEL 2"], t1000: ["👑", "vip", "VIP"] };
  const TICK = "Welcome to Shan9Mee · 8 or 9 with two cards is SHAN · Pair or same suit pays x2 · Three of a kind pays x5 · Free play only, City Coins have no cash value · Get free coins in Missions every day";
  const bal = () => window.CityCoins?.get()?.coins ?? 0;
  const bar = (sub) => `<div class="bar"><div class="bar-l"><b class="gold">SHAN9MEE</b>${sub ? `<small>${sub}</small>` : ""}</div>
    <div class="bar-r"><i class="gold">COINS</i><b>${C}<span class="js-bal">${bal()}</span></b></div></div>`;

  root.innerHTML = `
    <div class="gl-h">🎮 Games</div>
    <div class="gl-apps"><button class="gl-app" id="gl-s9"><span class="gl-icon">${ICON}</span><span class="gl-name">Shan9Mee</span></button></div>`;

  const lob = document.createElement("div"); lob.id = "s9"; document.body.appendChild(lob);
  function lobbyBack() { closeLobby(); }
  function openLobby() {
    const u = tg?.initDataUnsafe?.user || {};
    const nm = [u.first_name, u.last_name].filter(Boolean).join(" ") || u.username || "Player";
    const ph = /^https:\/\//.test(u.photo_url || "") ? u.photo_url : "";
    lob.innerHTML = `${bar("")}
      <div class="tick"><span>${TICK}</span></div>
      <button class="exitb s9-x" id="s9-x"><i>⎋</i>EXIT</button>
      <div class="lb-body">
        <div class="lb-hero">
          <div class="lb-me"><div class="lb-av" style="${ph ? `background-image:url('${esc(ph)}')` : `background:linear-gradient(135deg,hsl(${hue(u.id)} 60% 45%),hsl(${(hue(u.id) + 50) % 360} 65% 30%))`}">${ph ? "" : esc(nm.charAt(0).toUpperCase())}</div>
            <div>${esc(nm)}</div><b>${C}<span class="js-bal">${bal()}</span></b></div>
        </div>
        <div class="lb-grid">
          ${TABLES.map((t) => `<button class="rm" data-t="${t.id}">
            <span class="rm-med ${MED[t.id][1]}"><span>${MED[t.id][0]}</span></span><span class="rm-lv">${t.title.toUpperCase()}</span>
            <span class="rm-box"><span class="rm-row">${C}<b>${fmt(t.min)} - ${fmt(t.max)}</b></span><span class="rm-row"><small class="rm-sub">${MED[t.id][2]} · up to 8 players</small></span></span><span class="rm-lock">🔒</span></button>`).join("")}
          <button class="rm" id="s9-rules"><span class="rm-med"><span style="color:#ffd77a;font-weight:900;font-family:Georgia,serif">?</span></span><span class="rm-lv">HOW TO PLAY</span>
            <span class="rm-box"><span class="rm-row"><b style="font-size:14px">Rules</b></span><span class="rm-row"><small>Points & payouts</small></span></span></button>
        </div>
        <div class="lb-note">Free play · City Coins have no cash value and cannot be withdrawn</div>
      </div>
      <div class="lb-nav"><button id="lb-ms">🎯<b class="gold">Missions</b></button><button id="lb-wl">👛<b class="gold">Wallet</b></button><button id="lb-rl">📖<b class="gold">Rules</b></button></div>`;
    lob.classList.add("on");
    lob.querySelector("#s9-x").onclick = closeLobby;
    lob.querySelector("#s9-rules").onclick = lob.querySelector("#lb-rl").onclick = () => showRules(lob);
    lob.querySelector("#lb-ms").onclick = () => window.CityCoins?.missions();
    lob.querySelector("#lb-wl").onclick = () => window.CityCoins?.open();
    // a room opens only when you have at least its minimum bet
    lob.querySelectorAll(".rm[data-t]").forEach((b) => (b.onclick = () => {
      const t = TABLES.find((x) => x.id === b.dataset.t);
      if (bal() < t.min) { haptic("error"); toast(`🔒 ${t.title} needs at least ${fmt(t.min)} City Coins. You have ${fmt(bal())}. Get free coins in Missions.`); return; }
      openTable(t);
    }));
    roomLocks(); clearInterval(lockT); lockT = setInterval(roomLocks, 1000);
    try { tg.BackButton.show(); tg.BackButton.onClick(lobbyBack); } catch {}
  }
  let lockT = 0;
  function roomLocks() {
    if (!lob.classList.contains("on")) return clearInterval(lockT);
    const c = bal();
    lob.querySelectorAll(".rm[data-t]").forEach((b) => {
      const t = TABLES.find((x) => x.id === b.dataset.t), off = c < t.min;
      b.classList.toggle("locked", off);
      const sub = b.querySelector(".rm-sub");
      const txt = off ? `🔒 Need ${fmt(t.min)} coins to enter` : `${MED[t.id][2]} · up to 8 players`;
      if (sub && sub.textContent !== txt) sub.textContent = txt;
    });
  }
  function closeLobby() {
    lob.classList.remove("on"); lob.innerHTML = "";
    try { tg.BackButton.offClick(lobbyBack); tg.BackButton.hide(); } catch {}
  }
  function paintBal(v) { document.querySelectorAll(".js-bal").forEach((e) => (e.textContent = v ?? bal())); }
  setInterval(() => { if (lob.classList.contains("on") || el.classList.contains("on")) paintBal(); }, 1500);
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
  let betV = 10, bpHide = false, flowed = -1;
  let round = 0, lastPh = "", seen = new Set(), peeked = new Set(), sqKey = "", sqClosed = "", floated = new Set();
  let showT0 = 0, showRound = -1, revTimer = 0, lastBanker = null, flowedU = new Set();
  const REV_FIRST = 1100, REV_STEP = 950;     // showdown: banker opens against each player in turn, clockwise
  const el = document.createElement("div"); el.id = "sk"; document.body.appendChild(el);

  function openTable(t) {
    if (!tg?.initData) return alert("Open in Telegram to play.");
    T = t; S = null; wantOpen = true; lastPh = ""; newRound(); betV = T.min; bpHide = false;
    el.innerHTML = `${bar(`${T.title} · ${fmt(T.min)}-${fmt(T.max)}`)}
      <div class="tick"><span>${TICK}</span></div>
      <button class="exitb" id="sk-x"><i>⎋</i>EXIT</button>
      <div class="sk-area" id="sk-area">
        <div class="sk-felt"></div>
        <div class="sk-center"><div class="clk sk-clock hide" id="sk-clock">0</div><div class="sk-deck" id="sk-deck">${back("d1")}${back("d2")}${back("d3")}</div><div class="sk-phase" id="sk-phase">Connecting…</div></div>
        <div id="sk-seats"></div>
      </div>
      <button class="rbtn rb-l" id="sk-h">?</button>
      <button class="rbtn rb-r" id="sk-w">👛</button>
      <div class="sk-bottom" id="sk-bottom"></div>
      <div id="sk-bp"></div>
      <div id="sk-sq"></div>`;
    el.classList.add("on");
    el.querySelector("#sk-x").onclick = exitTable;
    el.querySelector("#sk-h").onclick = () => showRules(el);
    el.querySelector("#sk-w").onclick = () => window.CityCoins?.open();
    try { tg.BackButton.offClick(lobbyBack); tg.BackButton.show(); tg.BackButton.onClick(exitTable); } catch {}
    render(); connect();
  }
  function closeTable() {
    wantOpen = false; el.classList.remove("on"); el.innerHTML = "";
    try { ws && ws.close(); } catch {}
    ws = null; clearInterval(timerT);
    leaveAfter = false;
    try { tg.BackButton.offClick(exitTable); if (lob.classList.contains("on")) { tg.BackButton.onClick(lobbyBack); paintBal(); } else tg.BackButton.hide(); } catch {}
    window.CityCoins?.reload();
  }
  // EXIT: free before your round starts; once you have bet (or you are banker) you leave automatically when the round ends
  let leaveAfter = false;
  function exitTable() {
    const me = S?.seats?.find((s) => s.uid === S?.you), iBank = S?.dealer?.uid === S?.you;
    if (ws?.readyState === 1 && ((me && me.bet) || iBank)) {
      send({ t: "leave" }); leaveAfter = true; haptic("light");
      toast("Round in progress · you will leave automatically when it ends"); render(); return;
    }
    send({ t: "leave" }); closeTable();
  }
  function newRound() { round++; seen = new Set(); peeked = new Set(); sqKey = ""; sqClosed = ""; floated = new Set(); flowedU = new Set(); }
  function connect() {
    ws = new WebSocket(API.replace(/^http/, "ws") + "/api/shan/" + T.id + "?init=" + encodeURIComponent(tg.initData));
    ws.onopen = () => { try { ws.send(JSON.stringify({ t: "sit" })); } catch {} };   // take a seat: joins the banker turn
    ws.onmessage = (e) => {
      const d = JSON.parse(e.data);
      if (d.t === "state") {
        if ((d.phase === "wait" || d.phase === "bet") && lastPh === "show") { newRound(); bpHide = false; }
        lastPh = d.phase; S = d; endAt = Date.now() + d.left;
        if (leaveAfter && !d.seats.some((s) => s.uid === d.you) && d.dealer?.uid !== d.you) return closeTable();
        render();
      }
      if (d.t === "leaving") leaveAfter = true;
      if (d.t === "err") { toast(d.text); if (/Not enough|Bet |Max bet|Bank limit|full/.test(d.text)) { bpHide = false; render(); } }
      if (d.t === "bal") {
        window.CityCoins?.set({ coins: d.coins });
        paintBal(d.coins);
        if (d.res === "win") { haptic("win"); setTimeout(() => window.CityCoins?.celebrate(d.win, `Shan9Mee win${d.mult > 1 ? " · x" + d.mult : ""}`), 2200); }
        else if (d.res === "lose") { haptic("error"); toast(`😢 You lost ${-d.win} City Coins this round`); }
        else if (d.res === "tie") toast("🏦 Bank is empty · your bet is back");
        else if (d.res === "bank") { haptic(d.win >= 0 ? "win" : "error"); toast(d.win >= 0 ? `👑 Banker round: +${d.win} City Coins` : `👑 Banker round: ${d.win} City Coins`); }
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
      • Points = card total, last digit only (10, J, Q, K = 0). 9 is best. <b>0 points (bu) never wins.</b><br>
      • 8 or 9 with 2 cards = <b>SHAN</b> (e.g. 8 + A = 9). It stands automatically and beats a 3-card hand with the same points.<br>
      • Tap <b>DRAW</b> for a 3rd card or <b>STAND</b> to keep your hand. The banker draws on 0–4.<br>
      • Win x1 · pair or same suit with 2 cards <b>x2</b> · 3 same suit x3 · three of a kind x5 · same points: Shan beats 3 cards, else the <b>higher card wins</b> (K high … A low; ♠ &gt; ♥ &gt; ♦ &gt; ♣). No ties.<br>
      • EXIT is free before you bet. After you bet you can't leave; if you go offline or press EXIT, the game plays AUTO and you leave when the round ends.<br>
      • <b>Banker</b>: the next player clockwise puts the bank on the table (Beginner 100 · Pro 1,000 · VIP 10,000). Bet any amount from min to max. Losing bets go into the bank, winners are paid from it in turn; if the bank runs out, the rest are not paid.<br>
      • Computer players get 5,000 coins a day; their coins show under their names.<br>
      • When the bank grows to <b>3x</b> (e.g. 300), <b>TEIN</b> starts: Tein 1, 2, 3, then the banker takes the bank and the next player clockwise is banker. If the bank runs out, the banker changes too.<br>
      • Real players first. When the table is short of people, computer players fill the empty seats.<br>
      <small style="opacity:.7">City Coins have no cash value and cannot be withdrawn.</small></div>`;
    r.onclick = () => r.remove(); (host || el).appendChild(r);
  }

  // ---------------- render ----------------
  function render() {
    if (!el.classList.contains("on") || !T) return;
    const ph = S?.phase || "wait";
    const seats = S?.seats || [];
    const me = seats.find((s) => s.uid === S?.you);
    const D = S?.dealer, iBank = D && D.uid === S?.you;
    let myPos = me?.pos ?? (iBank ? D.pos : null);
    if (myPos == null) { const used = new Set(seats.map((s) => s.pos)); if (D && !D.house) used.add(D.pos); myPos = 0; while (used.has(myPos) && myPos < NSEAT) myPos++; myPos %= NSEAT; }
    const slotOf = (p) => ((p ?? 0) - myPos + NSEAT) % NSEAT;
    // the banker always sits at the top of the table (like the classic tables); players keep their clockwise order
    const bySlot = {}, later = [];
    seats.forEach((s) => { const r = slotOf(s.pos); if (D && r === 4) later.push(s); else bySlot[r] = s; });
    later.forEach((s) => { const r = [3, 5, 2, 6, 1, 7].find((x) => !bySlot[x]); if (r != null) bySlot[r] = s; });
    const dSlot = D ? 4 : null;
    // showdown order: clockwise from the banker, one player at a time
    if (ph === "show" && showRound !== round) { showRound = round; showT0 = Date.now(); }
    const order = seats.filter((s) => s.bet).sort((a, b) => ((a.pos - (D?.pos ?? 0) + NSEAT) % NSEAT) - ((b.pos - (D?.pos ?? 0) + NSEAT) % NSEAT));
    const revAt = (s) => showT0 + REV_FIRST + Math.max(0, order.indexOf(s)) * REV_STEP;
    const isRev = (s) => ph === "show" && Date.now() >= revAt(s);
    clearTimeout(revTimer);
    if (ph === "show") { const nx = order.map(revAt).filter((t) => t > Date.now()); if (nx.length) revTimer = setTimeout(render, Math.min(...nx) - Date.now() + 20); }
    // new banker banner
    const bKey = D ? (D.house ? "house" : D.uid) : null;
    if (D && bKey !== lastBanker && lastBanker !== null) newBankerBanner(D, iBank);
    if (D) lastBanker = bKey;
    if (D && D.tein && D.tein !== render.tein) { render.tein = D.tein; if (ph === "bet") { toast(`🔔 TEIN ${D.tein}/3`); sfx("bell"); } }
    const revealAll = ph === "show";

    // centre
    const phTxt = !S ? "Connecting…"
      : ph === "wait" ? "Waiting for players…" : ph === "bet" ? "Place your bets" : ph === "play" ? (D?.cards && isShan(D.cards.slice(0, 2)) ? "Banker SHAN!" : "Draw or Stand") : "Results";
    const bankLine = "" && D ? `<div class="sk-bank"><div class="sk-pot">${[0, 1, 2, 3, 4].map((i) => `<i style="bottom:${i * 4}px"></i>`).join("")}</div>
        <div><small>👑 BANKER</small><b>${iBank ? "You" : esc(D.name)}</b><span>${C}${D.house ? "House bank" : fmt(D.pot)}${D.net ? ` <em class="${D.net > 0 ? "up" : "dn"}">${D.net > 0 ? "+" : ""}${fmt(D.net)}</em>` : ""}</span>
        ${D.house ? "" : D.tein ? `<u class="tein">TEIN ${D.tein}/3</u>` : `<u>Tein at ${fmt(D.teinAt)}</u>`}</div></div>` : "";
    el.querySelector("#sk-phase").innerHTML = bankLine + `<div>${phTxt}</div>`;
    el.querySelector("#sk-deck").style.visibility = ph === "show" ? "hidden" : "visible";

    // seats
    const parts = [];
    // dealer
    if (D) {
      const dCards = D.cards ? D.cards.map((c, i) => face(c, `D${i}`)).join("") : Array.from({ length: D.n || 0 }, (_, i) => back(`D${i}`)).join("");
      const [L, Tp, side, ud] = dSlot == null ? HSLOT : SLOT[dSlot];
      const net = D.net != null ? `<div class="st-float ${D.net >= 0 ? "win" : "lose"}">${D.net >= 0 ? "+" : ""}${D.net}</div>` : "";
      const tein = D.house ? "" : D.tein ? `<u class="dk-tein">TEIN ${D.tein}/3</u>` : `<u class="dk-at">Tein at ${fmt(D.teinAt)}</u>`;
      const nmD = `<div class="st-nm"><div>👑 ${iBank ? "You" : esc(D.name)}</div><b class="dk-bank">${C}${D.house ? "∞" : fmt(D.pot)}${D.net ? ` <em class="${D.net > 0 ? "up" : "dn"}">${D.net > 0 ? "+" : ""}${fmt(D.net)}</em>` : ""}</b>${tein}</div>`;
      const avD = `<div class="st-av">${D.house ? `<div class="pic">🏦</div>` : avatar(D)}<div class="st-badge">BANKER</div>${ph === "show" ? net : ""}</div>`;
      parts.push(`<div class="st dealer ${side} ${ud} ${iBank ? "me" : ""}" data-uid="dealer" style="left:${L}%;top:${Tp}%">${avD + nmD}
        <div class="st-cards"><div class="st-hand">${dCards}</div>${D.cards ? `<span class="st-pts">${isShan(D.cards) ? "SHAN " : ""}${D.pts} pts</span>` : ""}</div></div>`);
    }
    for (let slot = 0; slot < NSEAT; slot++) {
      const [L, Tp, side, ud] = SLOT[slot];
      const s = bySlot[slot];
      const mine = s && s.uid === S?.you;
      if (slot === dSlot) continue;
      if (!s) {
        const nmE = `<div class="st-nm"><div>${slot === 0 && !iBank ? "Your seat" : "Empty"}</div></div>`, avE = `<div class="st-av"><div class="pic">+</div></div>`;
        parts.push(`<div class="st empty ${side} ${ud} ${slot === 0 ? "me" : ""}" style="left:${L}%;top:${Tp}%">${ud === "up" ? nmE + avE : avE + nmE}</div>`);
        continue;
      }
      let cards = "";
      const rv = revealAll && (isRev(s) || !s.bet);
      if (s.cards && revealAll && !rv && !mine) cards = s.cards.map((_, i) => back(`${s.uid}-${i}`)).join("");
      else if (s.cards) cards = s.cards.map((c, i) => (mine && !revealAll && !peeked.has(i) ? back(`${s.uid}-${i}`) : face(c, `${s.uid}-${i}`))).join("");
      else cards = Array.from({ length: s.n || 0 }, (_, i) => back(`${s.uid}-${i}`)).join("");
      const showPts = s.cards && s.cards.length && ((revealAll && (rv || mine)) || s.cards.every((_, i) => peeked.has(i)));
      let tag = "";
      if (ph === "show" && s.res && rv) {
        const shan = s.cards && isShan(s.cards);
        tag = s.res === "win" ? `<div class="st-tag win">${shan ? "SHAN · " : ""}WIN</div>${s.mult > 1 ? `<div class="st-x">x${s.mult}</div>` : ""}`
          : s.res === "tie" ? `<div class="st-tag tie">NO PAY</div>` : `<div class="st-tag lose">LOSE</div>`;
        if (s.auto) tag = `<div class="st-tag auto">AUTO</div>` + tag;
      } else if (s.cards && isShan(s.cards) && showPts) tag = `<div class="st-tag shan">SHAN</div>`;
      const ringOn = (ph === "play" && s.bet && !s.stood) || (ph === "bet" && mine);
      const nm = `<div class="st-nm">${s.bet ? `<b>${C.replace('cc-coin', 'cc-coin" style="width:12px;height:12px;vertical-align:-1px')} ${fmt(s.bet)}</b>` : ""}<div>${mine ? "You" : esc(s.name)}</div>${(mine ? bal() : s.coins) != null ? `<i class="st-co">${fmt(mine ? bal() : s.coins)}</i>` : ""}</div>`;
      const av = `<div class="st-av">${avatar(s)}${ring("u" + s.uid, ringOn)}</div>`;
      parts.push(`<div class="st ${side} ${ud} ${mine ? "me" : ""}" data-uid="${s.uid}" style="left:${L}%;top:${Tp}%">
        ${ud === "up" ? nm + av : av + nm}
        <div class="st-cards"><div class="st-hand">${cards}${tag}</div>
          ${showPts ? `<span class="st-pts">${s.pts ?? ptsOf(s.cards)} pts</span>` : ""}</div></div>`);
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
    else if (ph === "play") msg = me && me.bet ? (me.stood ? "Waiting for other players…" : "") : "No bet this round · bet in the next round";
    else if (ph === "show" && iBank) msg = D.net >= 0 ? `👑 Banker +${D.net}` : `👑 Banker ${D.net}`;
    else if (ph === "show") msg = me ? (me.res === "win" ? `🎉 You win +${me.win}${me.mult > 1 ? " (x" + me.mult + ")" : ""}` : me.res === "tie" ? "🏦 Bank empty · bet returned" : `😢 You lose -${me.bet}`) : "Results";
    else if (iBank) msg = `👑 You are the banker · bank ${D.pot}${D.tein ? ` · TEIN ${D.tein}/3` : ""}`;
    else if (bpHide) msg = `<button class="sq-btn" id="sk-open">🪙 ${me?.bet ? "Add bet" : "Place bet"}</button>`;
    const inRound = !!(me && me.bet && (me.cards?.length || me.n));
    if (ph === "play" && inRound && !me.stood) bottom.innerHTML = `<button class="pill stand" id="sk-s">STAND</button><button class="pill draw" id="sk-d">DRAW</button>`;
    else bottom.innerHTML = `<div class="sk-msg">${msg}</div>`;
    const bd = bottom.querySelector("#sk-d"), bs = bottom.querySelector("#sk-s"), bo = bottom.querySelector("#sk-open");
    if (bd) bd.onclick = () => { send({ t: "draw" }); haptic("medium"); closeSq(); };
    if (bs) bs.onclick = () => { send({ t: "stand" }); haptic("light"); closeSq(); };
    if (bo) bo.onclick = () => { bpHide = false; render(); };
    betPanel(ph, me);
    if (ph === "show") { const due = order.filter((s) => isRev(s) && !flowedU.has(s.uid)); due.forEach((s) => flowedU.add(s.uid)); if (due.length) { sfx("tick"); setTimeout(() => { coinFlow(due); sfx("coin"); }, 250); } }

    squeeze(ph, me);

    // timers
    clearInterval(timerT);
    const full = PH_MS[ph] || 0;
    const clock = el.querySelector("#sk-clock");
    const tick = () => {
      const left = Math.max(0, endAt - Date.now());
      const f = full ? left / full : 0;
      el.querySelectorAll("[data-ring]").forEach((c) => { c.style.strokeDashoffset = String(150.8 * (1 - f)); c.style.stroke = f > 0.5 ? "#4cd964" : f > 0.25 ? "#f5b82e" : "#e24a3b"; });
      if (clock) { clock.textContent = Math.ceil(left / 1000); clock.classList.toggle("hide", !full || ph === "show" || (ph === "bet" && !bpHide)); }
      const bc = el.querySelector("#bp-clk"); if (bc) bc.textContent = full ? Math.ceil(left / 1000) : "•";
    };
    tick(); if (full) timerT = setInterval(tick, 250);
  }

  // bet panel: balance, bet amount, MIN/MAX slider, quick amounts, Reset / BET
  function betPanel(ph, me) {
    const host = el.querySelector("#sk-bp");
    const open = S && (ph === "wait" || ph === "bet") && !bpHide && !(S.dealer && S.dealer.uid === S.you);
    if (!open) { host.innerHTML = ""; return; }
    const have = me?.bet || 0, room = T.max - have, coins = bal();
    const hi = Math.max(0, Math.min(room, coins)), lo = T.min;
    const can = hi >= lo;
    betV = Math.max(lo, Math.min(betV, hi || lo));
    const step = T.min;
    const pct = (v) => (hi > lo ? ((v - lo) / (hi - lo)) * 100 : 0);
    const keep = host.querySelector(".bp");
    if (keep && keep.dataset.k === `${have}:${hi}`) return;           // nothing changed: keep the slider as the user left it
    host.innerHTML = `<div class="bp" data-k="${have}:${hi}">
      <div class="clk" id="bp-clk">•</div><button class="bp-min" id="bp-min">✕</button>
      <div class="bp-row a"><span>${C}</span><span>${coins}</span></div>
      <div class="bp-row b"><span>BET</span><span id="bp-v">${betV}</span></div>
      <div class="bp-sl"><button class="bp-mm min" id="bp-lo">MIN</button><button class="bp-mm max" id="bp-hi">MAX</button>
        <input type="range" id="bp-r" min="${lo}" max="${Math.max(lo, hi)}" step="${step}" value="${betV}" style="--p:${pct(betV)}%" ${can ? "" : "disabled"}></div>
      <div class="bp-ch">${T.chips.map((c) => `<button data-c="${c}" ${c > hi ? "disabled style='opacity:.35'" : ""}>${c.toLocaleString()}</button>`).join("")}</div>
      <div class="bp-ac"><button class="gb reset" id="bp-rs">Reset</button>
        <div class="bp-mid"><b>${have ? have.toLocaleString() : "—"}</b>${have ? "Your bet" : "Max " + T.max.toLocaleString()}</div>
        <button class="gb go" id="bp-go" ${can ? "" : "disabled"}>BET</button></div></div>`;
    const r = host.querySelector("#bp-r"), v = host.querySelector("#bp-v");
    const set = (x) => { betV = Math.max(lo, Math.min(hi, Math.round(x / step) * step)); r.value = betV; v.textContent = betV; r.style.setProperty("--p", pct(betV) + "%"); };
    r.oninput = () => set(Number(r.value));
    host.querySelector("#bp-lo").onclick = () => set(lo);
    host.querySelector("#bp-hi").onclick = () => set(hi);
    host.querySelector("#bp-rs").onclick = () => set(lo);
    host.querySelectorAll(".bp-ch button").forEach((b) => (b.onclick = () => { set(Number(b.dataset.c)); haptic("light"); }));
    host.querySelector("#bp-min").onclick = () => { bpHide = true; render(); };
    host.querySelector("#bp-go").onclick = (e) => {
      if (betV < lo || betV > hi) return toast(coins < lo ? "Not enough City Coins · open Missions for free coins" : `Bet ${T.min} - ${T.max}`);
      send({ t: "bet", amount: betV }); haptic("medium"); flyChip(e.currentTarget);
      bpHide = true; setTimeout(render, 50);                     // bet placed: panel closes (tap "Add bet" to bet more)
    };
  }
  // coins fly between the dealer and each player at the end of a round
  function coinFlow(seats) {
    const box = el.querySelector("#sk-seats"); if (!box || !el.classList.contains("on")) return;
    const d = box.querySelector('.st[data-uid="dealer"] .st-av'); if (!d) return;
    seats.forEach((s, k) => {
      if (!s.res || s.res === "tie") return;
      const p = box.querySelector(`.st[data-uid="${s.uid}"] .st-av`); if (!p) return;
      const [from, to] = s.res === "win" ? [d, p] : [p, d];
      const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
      for (let i = 0; i < 9; i++) {
        const c = document.createElement("div"); c.className = "fcoin";
        c.style.left = a.left + a.width / 2 - 8 + "px"; c.style.top = a.top + a.height / 2 - 8 + "px";
        el.appendChild(c);
        c.animate([{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { opacity: 1, offset: 0.15 },
          { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(1)`, opacity: 0.9 }],
          { duration: 700, delay: k * 120 + i * 55, easing: "cubic-bezier(.4,0,.2,1)", fill: "backwards" }).onfinish = () => c.remove();
      }
    });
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
      if (s.bet && Date.now() < showT0 + REV_FIRST) return;
      if (s.bet && !flowedU.has(s.uid)) return;
      if (!s.res || s.res === "tie" || floated.has(s.uid)) return;
      floated.add(s.uid);
      const st = box.querySelector(`.st[data-uid="${s.uid}"] .st-av`); if (!st) return;
      const f = document.createElement("div"); f.className = "st-float " + s.res;
      f.textContent = s.res === "win" ? `+${s.win}` : `-${s.bet}`;
      st.appendChild(f);
    });
  }
  // small sounds made in code (no audio files): bell for a new banker / Tein, tick for each showdown, coins
  let AC = null;
  function tone(f, t0, d, type = "sine", v = 0.18) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + t0;
      o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.05);
    } catch {}
  }
  function sfx(k) {
    if (k === "bell") { tone(880, 0, 0.6); tone(1320, 0.12, 0.7); tone(1760, 0.24, 0.9, "sine", 0.12); }
    else if (k === "tick") tone(1200, 0, 0.08, "square", 0.06);
    else if (k === "coin") { for (let i = 0; i < 4; i++) tone(1500 + i * 180, i * 0.06, 0.12, "triangle", 0.08); }
  }
  document.addEventListener("pointerdown", () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); } catch {} }, { once: true });
  function newBankerBanner(D, iBank) {
    const o = document.createElement("div"); o.className = "sk-newb";
    o.innerHTML = `<small>NEW BANKER</small><b>👑 ${iBank ? "You" : esc(D.name)}</b><span>${C}${D.house ? "House bank" : "Bank " + fmt(D.pot)}</span>`;
    el.appendChild(o); haptic("medium"); sfx("bell");
    setTimeout(() => o.remove(), 2600);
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
  // full card face for the peek: corner index, real pip layout, picture for J / Q / K
  const PIPS = {
    1: [[50, 50]], 2: [[50, 20], [50, 80]], 3: [[50, 20], [50, 50], [50, 80]],
    4: [[30, 20], [70, 20], [30, 80], [70, 80]], 5: [[30, 20], [70, 20], [50, 50], [30, 80], [70, 80]],
    6: [[30, 20], [70, 20], [30, 50], [70, 50], [30, 80], [70, 80]], 7: [[30, 20], [70, 20], [50, 35], [30, 50], [70, 50], [30, 80], [70, 80]],
    8: [[30, 20], [70, 20], [50, 35], [30, 50], [70, 50], [50, 65], [30, 80], [70, 80]],
    9: [[30, 20], [70, 20], [30, 40], [70, 40], [50, 50], [30, 60], [70, 60], [30, 80], [70, 80]],
    10: [[30, 20], [70, 20], [50, 30], [30, 40], [70, 40], [30, 60], [70, 60], [50, 70], [30, 80], [70, 80]],
  };
  const COURT = { 11: ["💂", "JACK"], 12: ["👸", "QUEEN"], 13: ["🤴", "KING"] };
  function bigFace(c) {
    const r = RANK[c.r] || c.r, su = SUIT[c.s];
    const idx = `<span class="ix"><b>${r}</b><i>${su}</i></span><span class="ix ix2"><b>${r}</b><i>${su}</i></span>`;
    if (COURT[c.r]) return `${idx}<div class="court"><div class="ct-in"><span class="ct-su">${su}</span><span class="ct-fig">${COURT[c.r][0]}</span><span class="ct-nm">${COURT[c.r][1]}</span><span class="ct-su b">${su}</span></div></div>`;
    if (c.r === 1) return `${idx}<span class="pip ace" style="left:50%;top:50%">${su}</span>`;
    return idx + PIPS[c.r].map(([x, y]) => `<span class="pip ${y > 50 ? "flip" : ""}" style="left:${x}%;top:${y}%">${su}</span>`).join("");
  }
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
      <div class="sq-hint">${show.length > 1 ? `${show.length} cards · ` : cards.length === 3 ? "Your 3rd card · " : ""}Drag the card to peek · tap to flip</div>
      <div class="sq-row">${show.map((i, n) => { const c = cards[i]; return `<div class="bc ${red(c) ? "red" : ""}" data-i="${i}" data-n="${show.length > 1 && n < show.length - 1 ? 0 : 1}">
        ${bigFace(c)}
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
      setTimeout(() => {
        cv.remove();
        const bcEl = q.querySelector(`.bc[data-i="${i}"]`), under = [...q.querySelectorAll(".bc")].filter((b) => b.querySelector(".bc-cover"));
        if (bcEl && under.length) setTimeout(() => { bcEl.classList.add("aside"); under.forEach((b) => (b.style.transform = "none")); }, 450);
        done(); renderSeatsOnly();
      }, 340);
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
