/* =====================================================================
   CityStoryLove · Visual Novel engine (Eternal Flower + extra games via window.VN_EXTRA_GAMES)
   - Story data: vn/story-*.js  (window.VN_STORY)
   - Art / media: assets/vn/{bg,char,music,voice,sfx,video}/
   - Saves: localStorage + Cloudflare Worker (GET/POST /api/vn...)
   - Ads: AdsGram rewarded block (unlock scenes, petal hint)
          + optional interstitial block between scenes (config VN_INTERSTITIAL_BLOCK_ID)
   ===================================================================== */
function VNBOOT(G) {
  G = G || {}; const MAIN = !G.g;
  const ui = {};
  const STORIES = G.stories || window.VN_STORIES || {};
  if (!Object.keys(STORIES).length) return;
  const LANGS = [
    { id: "en", name: "English", flag: "🇬🇧" },
    { id: "ru", name: "Русский", flag: "🇷🇺" },
    { id: "es", name: "Español", flag: "🇪🇸" },
    { id: "my", name: "မြန်မာ", flag: "🇲🇲" },
  ];
  const I18N = window.VN_I18N || {};
  let LANG = "en", S = STORIES.en || Object.values(STORIES)[0];
  function t(k, v) {
    let s = (I18N[LANG] && I18N[LANG][k]) ?? (I18N.en && I18N.en[k]) ?? k;
    if (v) for (const x in v) s = s.split("{" + x + "}").join(v[x]);
    return s;
  }
  const tg = window.Telegram?.WebApp;
  const CFG = window.VIDEOSPACE_CONFIG || {};
  const API = (CFG.GAME_API_URL || "").replace(/\/$/, "");
  const AD_BLOCK = CFG.VN_REWARD_BLOCK_ID || CFG.ADSGRAM_BLOCK_ID || "";
  const INTER_BLOCK = CFG.VN_INTERSTITIAL_BLOCK_ID || "";
  const INTER_EVERY = Number(CFG.VN_INTERSTITIAL_EVERY || 2);
  const A = "assets/vn/";
  const me = tg?.initDataUnsafe?.user || {};
  const LS = "vn_" + S.id + "_" + (me.id || "guest");
  const online = () => !!(API && tg?.initData);
  const POS = { left: 27, center: 50, right: 73 };
  const ACH = G.ach || [
    { id: "first_meet", icon: "👑", name: "a_first_meet", desc: "a_first_meet_d", coins: 10 },
    { id: "ep1_clear", icon: "📖", name: "a_ep1", desc: "a_ep1_d", coins: 30 },
    { id: "ep2_clear", icon: "⚔️", name: "a_ep2", desc: "a_ep2_d", coins: 30 },
    { id: "ep3_clear", icon: "🥀", name: "a_ep3", desc: "a_ep3_d", coins: 30 },
    { id: "ep4_clear", icon: "🏙️", name: "a_ep4", desc: "a_ep4_d", coins: 30 },
    { id: "ep5_clear", icon: "☕", name: "a_ep5", desc: "a_ep5_d", coins: 30 },
    { id: "ep6_clear", icon: "💐", name: "a_ep6", desc: "a_ep6_d", coins: 50 },
    { id: "true_heart", icon: "💞", name: "a_true", desc: "a_true_d", coins: 50 },
    { id: "all_petals", icon: "🌸", name: "a_petals", desc: "a_petals_d", coins: 50 },
    { id: "both_gifts", icon: "🎁", name: "a_gifts", desc: "a_gifts_d", coins: 20 },
    { id: "gallery_full", icon: "🖼️", name: "a_gallery", desc: "a_gallery_d", coins: 20 },
    { id: "sword_master", icon: "🗡️", name: "a_sword", desc: "a_sword_d", coins: 20 },
    { id: "all_endings", icon: "🎭", name: "a_endings", desc: "a_endings_d", coins: 50 },
    { id: "past_life", icon: "🪷", name: "a_past", desc: "a_past_d", coins: 20 },
  ];
  const OUTFITS = G.g ? [] : [{ id: "perth_casual", char: "perth", img: "char/perth_casual.webp" }, { id: "santa_casual", char: "santa", img: "char/santa_casual.webp" }];
  const OUTFIT_COINS = () => Number(CFG.VN_OUTFIT_COINS) || 100, PASS_STARS = () => Number(CFG.VN_PASS_STARS) || 50;
  const ENDINGS = ["happy", "bittersweet", "tragic"];

  /* ---------------- persistent progress ---------------- */
  const blank = () => ({ v: 1, unlocked: [], done: [], petals: [], cgs: [], ach: [], flagsEver: [], read: [], snap: {}, best: 0,
    resume: null, scenesPlayed: 0, settings: { speed: 32, auto: 1, bgm: 0.6, voice: 1, sfx: 0.8 } });
  let P = blank();
  try { P = { ...P, ...JSON.parse(localStorage.getItem(LS) || "{}") }; P.settings = { ...blank().settings, ...(P.settings || {}) }; } catch {}
  function pickLang(l) {
    LANG = STORIES[l] ? l : STORIES.en ? "en" : Object.keys(STORIES)[0];
    S = STORIES[LANG];
    if (ui.wrap) ui.wrap.classList.toggle("ef-my", LANG === "my");
  }
  {
    const tgl = (me.language_code || navigator.language || "en").slice(0, 2);
    let sh = ""; try { sh = localStorage.getItem("ef_lang") || ""; } catch {}
    pickLang(P.settings.lang || sh || ({ ru: "ru", es: "es", my: "my" }[tgl] || "en"));
  }
  let saveT = 0;
  function save(now) {
    try { localStorage.setItem(LS, JSON.stringify(P)); } catch {}
    if (!online()) return;
    clearTimeout(saveT);
    saveT = setTimeout(() => call("/api/vn/save", { data: { ...P, unlocked: undefined } }).catch(() => {}), now ? 0 : 1500);
  }
  async function call(path, body) {
    const gp = G.g ? path + (path.includes("?") ? "&" : "?") + "g=" + G.g : path;
    const r = await fetch(API + gp, { method: body ? "POST" : "GET", cache: "no-store",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": tg?.initData || "" }, body: body ? JSON.stringify(body) : undefined });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || "Error");
    return d;
  }
  async function syncFromServer() {
    if (!online()) return;
    try {
      const d = await call("/api/vn");
      const sv = d.data || {};
      const U = (a, b) => [...new Set([...(a || []), ...(b || [])])];
      ["done", "petals", "cgs", "ach", "flagsEver", "read"].forEach((k) => (P[k] = U(P[k], sv[k])));
      P.unlocked = U(P.unlocked, d.unlocked);
      ["best", "best2", "best3", "best4", "best5", "best6"].forEach((k) => (P[k] = Math.max(P[k] || 0, sv[k] || 0)));
      P.snap = { ...(sv.snap || {}), ...(P.snap || {}) };
      if (!P.resume && sv.resume) P.resume = sv.resume;
      save();
      if (ui.root && !run) home();
    } catch {}
  }

  /* ---------------- helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const haptic = (t = "light") => { try { tg?.HapticFeedback?.impactOccurred(t); } catch {} };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function toast(m) {
    const t = document.createElement("div"); t.className = "ef-toast"; t.textContent = m;
    ui.root.appendChild(t); setTimeout(() => t.classList.add("on"), 10);
    setTimeout(() => { t.classList.remove("on"); setTimeout(() => t.remove(), 300); }, 2400);
  }
  const allScenes = () => S.chapters.filter((c) => !c.soon).flatMap((c) => c.scenes);
  const petalTotal = () => { let n = 0; const walk = (ls) => ls.forEach((l) => { if (l.petal) n++; if (l.lines) walk(l.lines); if (l.else) walk(l.else); (l.choice || []).forEach((o) => walk(o.lines || [])); }); allScenes().forEach((id) => walk(S.scenes[id].lines)); return n; };
  const PETALS = petalTotal();
  const isLocked = (id) => !S.scenes[id].free && !S.scenes[id].bonus && !S.scenes[id].extra && !P.unlocked.includes(id);
  const hearts = () => (P.best || 0) + (P.best2 || 0) + (P.best3 || 0) + (P.best4 || 0) + (P.best5 || 0) + (P.best6 || 0);
  function extraOpen(id) {
    const r = S.scenes[id].req || {};
    if (r.done) return P.done.includes(r.done);
    if (r.hearts) return hearts() >= r.hearts;
    if (r.pass) return P.unlocked.includes("pass");
    return true;
  }
  const bonusOpen = () => P.petals.length >= PETALS;

  /* ---------------- media ---------------- */
  const media = {
    bgm: null, bgmSrc: "", voice: null,
    play(kind, src) {
      if (!src) return null;
      const a = new Audio(A + src); a.volume = P.settings[kind] ?? 1; a.preload = "auto";
      a.addEventListener("error", () => {}); a.play().catch(() => {});
      return a;
    },
    setBgm(src) {
      if (src === undefined || src === this.bgmSrc) return;
      const old = this.bgm; this.bgmSrc = src || ""; this.bgm = null;
      if (old) this.fade(old, 0, 600).then(() => old.pause());
      if (!src) return;
      const a = new Audio(A + src); a.loop = true; a.volume = 0; a.addEventListener("error", () => {});
      a.play().then(() => this.fade(a, P.settings.bgm, 900)).catch(() => {});
      this.bgm = a;
    },
    fade(a, to, ms) {
      return new Promise((res) => { const from = a.volume, t0 = performance.now();
        const step = (t) => { const k = Math.min(1, (t - t0) / ms); try { a.volume = from + (to - from) * k; } catch {} k < 1 ? requestAnimationFrame(step) : res(); };
        requestAnimationFrame(step); });
    },
    stopVoice() { if (this.voice) { try { this.voice.pause(); } catch {} this.voice = null; } },
    stopAll() { this.stopVoice(); if (this.bgm) { this.bgm.pause(); this.bgm = null; } this.bgmSrc = ""; },
    video(src) {
      return new Promise((res) => {
        const v = document.createElement("video");
        v.src = A + src; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto"; v.volume = P.settings.sfx;
        let shown = false, done = false;
        const box = document.createElement("div"); box.className = "ef-video";
        const fin = () => { if (done) return; done = true; clearTimeout(to); box.remove(); if (this.bgm) this.bgm.volume = P.settings.bgm; res(); };
        const to = setTimeout(() => { if (!shown) fin(); }, 3000);
        v.addEventListener("error", fin); v.addEventListener("ended", fin);
        v.addEventListener("canplay", () => {
          if (shown || done) return; shown = true; clearTimeout(to);
          box.innerHTML = `<small>${t("tap_skip")}</small>`; box.prepend(v); ui.root.appendChild(box);
          if (this.bgm) this.bgm.volume = 0.05;
          v.play().catch(fin);
        });
        box.onclick = fin;
        v.load();
      });
    },
  };

  /* ---------------- CSS ---------------- */
  const css = `
  #efvn{position:fixed;inset:0;z-index:300;background:#05040a;color:#fff;font-family:"DM Sans","Noto Sans Myanmar",sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none}
  #efvn img{-webkit-user-drag:none}
  body.ef-open{overflow:hidden}body.ef-open #csl-nav,body.ef-open #cc-pill{display:none!important}
  .ef-stage{position:absolute;inset:0;max-width:560px;margin:0 auto;overflow:hidden;background:#000}
  .ef-bg{position:absolute;inset:0;background:#000 center/cover no-repeat;transition:opacity .8s ease}
  .ef-bg.cg{z-index:4}
  .ef-chars{position:absolute;inset:0;z-index:2;pointer-events:none}
  .ef-ch{position:absolute;bottom:0;height:66%;transform:translateX(-50%);transition:left .5s ease,opacity .45s ease,filter .3s ease,transform .3s ease;opacity:0;filter:brightness(.62) saturate(.9);will-change:left,opacity}
  .ef-ch.on{opacity:1}.ef-ch.talk{filter:none;transform:translateX(-50%) scale(1.025);z-index:3}
  .ef-ch img{height:100%;width:auto;display:block;filter:drop-shadow(0 10px 24px rgba(0,0,0,.45))}
  .ef-shade{position:absolute;left:0;right:0;bottom:0;height:46%;z-index:3;background:linear-gradient(transparent,rgba(5,3,12,.86) 55%);pointer-events:none}
  .ef-top{position:absolute;z-index:8;top:calc(10px + env(safe-area-inset-top,0px));left:10px;right:10px;display:flex;gap:6px;align-items:center}
  .ef-chip{padding:6px 11px;border-radius:999px;background:rgba(10,6,20,.6);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.15);font-weight:800;font-size:13px;display:flex;gap:5px;align-items:center}
  .ef-chip.love b{color:#ff8fb5}
  .ef-ib{width:38px;height:38px;flex:none;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(10,6,20,.6);color:#fff;font-size:17px}
  .ef-sp{flex:1}
  .ef-box{position:absolute;z-index:6;left:10px;right:10px;bottom:calc(12px + env(safe-area-inset-bottom,0px));min-height:150px;padding:20px 16px 44px;border-radius:20px;
    background:linear-gradient(160deg,rgba(32,20,46,.92),rgba(14,10,24,.94));border:1px solid rgba(240,211,155,.38);box-shadow:0 14px 40px rgba(0,0,0,.5),inset 0 0 30px rgba(240,211,155,.06)}
  .ef-name{position:absolute;top:-16px;left:16px;padding:5px 16px;border-radius:999px;font-weight:800;font-size:14px;color:#1b1204;background:linear-gradient(115deg,#fff0c4,#e3b45a);box-shadow:0 4px 14px rgba(0,0,0,.4)}
  .ef-name:empty{display:none}
  .ef-text{font-size:16px;line-height:1.6;min-height:62px;white-space:pre-wrap}
  .ef-text.think{font-style:italic;color:#ffe2b8}
  .ef-next{position:absolute;right:16px;bottom:12px;font-size:13px;color:#f0d39b;animation:vnB 1s ease-in-out infinite;opacity:0}
  .ef-box.ready .ef-next{opacity:1}
  @keyframes vnB{50%{transform:translateY(3px)}}
  .ef-tools{position:absolute;left:12px;bottom:8px;top:auto;right:auto;display:flex;gap:4px}
  .ef-tools button{border:0;background:rgba(255,255,255,.07);color:#d9cfe6;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700}
  .ef-tools button.on{background:#f0d39b;color:#1b1204}
  .ef-tap{position:absolute;inset:0;z-index:5}
  .ef-choice{position:absolute;inset:0;z-index:9;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:24px;background:rgba(6,3,14,.55);backdrop-filter:blur(3px);animation:vnF .3s}
  .ef-choice h4{margin:0 0 6px;text-align:center;font-size:15px;color:#f0d39b}
  .ef-choice button{border:1px solid rgba(240,211,155,.55);border-radius:16px;padding:14px 16px;background:linear-gradient(120deg,rgba(60,38,80,.95),rgba(30,20,48,.95));color:#fff;font-size:15px;line-height:1.7;text-align:left;box-shadow:0 8px 24px rgba(0,0,0,.4)}
  .ef-choice button:active{transform:scale(.97)}
  @keyframes vnF{from{opacity:0}}
  .ef-petal{position:absolute;z-index:7;width:46px;height:46px;border:0;padding:0;background:none;font-size:30px;filter:drop-shadow(0 0 10px #ffd1e8) drop-shadow(0 0 18px #ff9ccb);animation:vnP 2.4s ease-in-out infinite}
  .ef-petal.hint{font-size:42px;width:64px;height:64px;animation:vnP 1s ease-in-out infinite}
  .ef-petal.hint::after{content:"";position:absolute;inset:-14px;border-radius:50%;border:3px solid #ffb6d9;animation:vnR 1s ease-out infinite}
  @keyframes vnP{0%,100%{transform:translateY(0) rotate(-8deg);opacity:.85}50%{transform:translateY(-8px) rotate(10deg);opacity:1}}
  @keyframes vnR{from{transform:scale(.6);opacity:1}to{transform:scale(1.4);opacity:0}}
  .ef-fly{position:absolute;z-index:20;font-size:26px;pointer-events:none;transition:all .8s cubic-bezier(.3,.7,.3,1)}
  .ef-pop{position:absolute;z-index:20;left:50%;top:40%;transform:translate(-50%,-50%);font-weight:900;font-size:20px;color:#ff9cc6;text-shadow:0 2px 12px #000;animation:vnUp 1.4s forwards;pointer-events:none}
  @keyframes vnUp{to{transform:translate(-50%,-140%);opacity:0}}
  .ef-toast{position:absolute;z-index:50;left:50%;top:70px;transform:translate(-50%,-10px);opacity:0;transition:.3s;background:#f0d39b;color:#1b1204;padding:10px 16px;border-radius:12px;font-weight:800;font-size:13px;max-width:86%;text-align:center}
  .ef-toast.on{opacity:1;transform:translate(-50%,0)}
  .ef-video{position:absolute;inset:0;z-index:40;background:#000;display:grid;place-items:center}
  .ef-video video{width:100%;height:100%;object-fit:contain}
  .ef-video small{position:absolute;bottom:20px;right:16px;opacity:.6;font-size:12px}
  .ef-page{position:absolute;inset:0;z-index:30;overflow:auto;padding:calc(64px + env(safe-area-inset-top,0px)) 16px 30px;background:#08050f;animation:vnF .25s}
  .ef-page h3{font-family:"Playfair Display",serif;color:#f0d39b;margin:0 0 4px;font-size:24px}
  .ef-page .sub{opacity:.7;font-size:13px;margin-bottom:14px}
  .ef-x{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:12px}
  .ef-page>.ef-x{position:sticky;top:0;float:right;z-index:2;margin-top:-50px}
  .ef-home{position:absolute;inset:0;z-index:25;display:flex;flex-direction:column;justify-content:flex-end;padding:0 22px calc(28px + env(safe-area-inset-bottom,0px));background:linear-gradient(180deg,transparent 30%,rgba(8,4,16,.6) 52%,rgba(8,4,16,.97) 78%)}
  .ef-logo{text-align:center;margin-bottom:16px}
  .ef-logo b{display:block;font-family:"Playfair Display",serif;font-size:44px;line-height:1.05;background:linear-gradient(180deg,#fff6dc,#e7b85c);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 18px rgba(0,0,0,.6))}
  .ef-logo span{display:block;margin-top:6px;letter-spacing:.2em;font-size:11px;color:#f0d39b}
  .ef-logo small{display:block;margin-top:4px;font-size:11px;opacity:.65}
  .ef-btn{display:block;width:100%;margin-top:10px;padding:14px;border-radius:16px;border:1px solid rgba(240,211,155,.4);background:rgba(30,20,48,.75);color:#fff;font-weight:800;font-size:15px}
  .ef-btn.gold{border:0;background:linear-gradient(115deg,#fff0c4,#e3b45a 60%,#c48a24);color:#1b1204;box-shadow:0 10px 30px rgba(227,180,90,.3)}
  .ef-btn:disabled{opacity:.45}
  .ef-row{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}
  .ef-row button{border:1px solid rgba(255,255,255,.14);background:rgba(30,20,48,.75);color:#fff;border-radius:14px;padding:9px 2px;font-size:11px;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:3px}
  .ef-row button i{font-style:normal;font-size:20px}
  .ef-stats{display:flex;justify-content:center;gap:8px;margin-bottom:4px;flex-wrap:wrap}
  .ef-card{display:flex;gap:12px;align-items:center;padding:10px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);margin-bottom:10px}
  .ef-card img{width:64px;height:86px;object-fit:cover;border-radius:12px;flex:none}
  .ef-card .t{flex:1;min-width:0}.ef-card .t b{display:block;font-size:14px}.ef-card .t small{opacity:.7;font-size:12px}
  .ef-card .acts{display:flex;flex-direction:column;gap:6px}
  .ef-card .acts button{border:0;border-radius:999px;padding:7px 12px;font-size:12px;font-weight:800;background:#f0d39b;color:#1b1204;white-space:nowrap}
  .ef-card .acts button.alt{background:rgba(255,255,255,.12);color:#fff}
  .ef-card.lock img{filter:grayscale(1) brightness(.5)}
  .ef-ch-h{margin:16px 0 8px;font-weight:800;color:#f0d39b}
  .ef-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .ef-grid div{border-radius:14px;overflow:hidden;background:#1b1426;aspect-ratio:9/14;position:relative;display:grid;place-items:center;font-size:30px}
  .ef-grid img{width:100%;height:100%;object-fit:cover}
  .ef-grid small{position:absolute;left:0;right:0;bottom:0;padding:6px;font-size:11px;background:linear-gradient(transparent,#000a)}
  .ef-log p{margin:0 0 12px;line-height:1.8;font-size:14px}.ef-log b{color:#f0d39b;display:block;font-size:12px}
  .ef-load{position:absolute;inset:0;z-index:60;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:0 34px calc(70px + env(safe-area-inset-bottom,0px));background:linear-gradient(180deg,rgba(8,4,16,.15) 30%,rgba(8,4,16,.75) 62%,rgba(8,4,16,.98) 85%)}
  .ef-load .ef-logo{margin-bottom:26px}.ef-load .pb{width:100%;max-width:300px;height:8px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden}
  .ef-load .pb i{display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#ff9cc6,#f0d39b);box-shadow:0 0 10px #f0d39b;transition:width .25s}
  .ef-load p{margin:12px 0 0;color:#f0d39b;font-weight:800;letter-spacing:2px;font-size:14px}
  .ef-pick>div{max-width:340px}.ef-pick .ef-langs{margin-top:14px}.ef-pick .ef-langs button{padding:14px 10px;font-size:15px}
  .ef-langs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .ef-langs button{border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#fff;border-radius:12px;padding:10px;font-weight:800;font-size:14px}
  .ef-langs button.on{background:linear-gradient(115deg,#fff0c4,#e3b45a);color:#1b1204;border-color:transparent}
  #efvn.ef-my{font-family:"Noto Sans Myanmar","Padauk","DM Sans",sans-serif}
  #efvn.ef-my .ef-text{line-height:1.95}
  .ef-set label{display:block;margin:14px 0 4px;font-weight:700;font-size:13px}.ef-set input{width:100%}
  .ef-end{position:absolute;inset:0;z-index:30;display:flex;flex-direction:column;justify-content:center;padding:24px;text-align:center;background:rgba(6,3,14,.82);backdrop-filter:blur(6px);animation:vnF .6s}
  .ef-end h2{font-family:"Playfair Display",serif;color:#f0d39b;font-size:30px;margin:0}
  .ef-end p{line-height:1.9;opacity:.9;white-space:pre-wrap}
  .ef-dlg{position:absolute;inset:0;z-index:45;display:grid;place-items:center;background:rgba(0,0,0,.6);animation:vnF .2s}
  .ef-dlg>div{width:min(86%,340px);padding:20px;border-radius:20px;background:linear-gradient(160deg,#2a1c3a,#140e20);border:1px solid rgba(240,211,155,.4);text-align:center}
  .ef-dlg h4{margin:0 0 6px;line-height:1.5;color:#f0d39b;font-size:17px}.ef-mini small{display:block;color:#ff9cc6;font-weight:800;margin-bottom:4px}.ef-mini .ef-btn{margin-top:8px}.ef-bar{position:relative;height:26px;border-radius:13px;background:rgba(255,255,255,.12);margin:14px 0 6px;overflow:hidden}.ef-bar .z{position:absolute;top:0;bottom:0;background:linear-gradient(90deg,#f0d39b,#ffb86b);border-radius:8px}.ef-bar .m{position:absolute;top:-2px;bottom:-2px;width:5px;margin-left:-2px;background:#fff;box-shadow:0 0 8px #fff;border-radius:3px}.ef-fl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}.ef-fl button{padding:10px 4px;border-radius:14px;border:1px solid rgba(240,211,155,.3);background:rgba(255,255,255,.06);color:#fff;font-size:12px}.ef-fl button b{display:block;font-size:26px}.ef-fl button.on{background:rgba(255,156,198,.3);border-color:#ff9cc6}.ef-letter img{width:112px;height:112px;object-fit:cover;object-position:50% 2%;border-radius:50%;border:2px solid #f0d39b;background:radial-gradient(circle,#3a2850,#120c1c);display:block;margin:0 auto 8px}.ef-letter small{display:block;color:#ff9cc6;font-weight:800;margin-bottom:4px}.ef-dlg .ef-letter p{font-size:14px;opacity:.95;white-space:pre-line}.ef-dlg p{margin:0 0 8px;font-size:13px;opacity:.8;line-height:1.7}
  /* launcher card in #game-root */
  .ef-games{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;max-width:560px;margin:18px auto;padding:0 2px}
  .ef-tile{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:4/5;background:#1a0f22 center/cover;box-shadow:0 12px 30px rgba(60,20,50,.35);color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .ef-tile::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 38%,rgba(20,6,26,.55) 62%,rgba(12,4,18,.96));pointer-events:none}
  .ef-bl{position:absolute;z-index:2;top:9px;left:9px;display:flex;align-items:center;gap:4px;padding:4px 9px 4px 7px;border-radius:999px;font:900 11px/1 "DM Sans",sans-serif;letter-spacing:.06em;color:#fff;background:linear-gradient(120deg,#ff7eb3,#b26bff 55%,#6aa8ff);box-shadow:0 3px 12px rgba(255,90,170,.55),inset 0 0 0 1px rgba(255,255,255,.45)}
  .ef-bl i{font-style:normal;font-size:12px}
  .ef-tile .ef-tt{position:absolute;z-index:2;left:11px;right:11px;bottom:11px}
  .ef-tile b{display:block;font:700 19px/1.1 "Playfair Display",serif;text-shadow:0 2px 10px rgba(0,0,0,.6);margin-bottom:8px}
  .ef-tile .ef-tb{display:flex;gap:6px}
  .ef-tile .ef-tb button{flex:1;border:0;border-radius:999px;padding:8px 4px;font:900 12.5px/1 "DM Sans",sans-serif;white-space:nowrap}
  .ef-tile .ef-play{background:linear-gradient(115deg,#fff0c4,#e3b45a);color:#1b1204}
  .ef-tile .ef-info{background:rgba(255,255,255,.18);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.4);backdrop-filter:blur(6px)}
  .ef-det{position:fixed;inset:0;z-index:9998;background:rgba(10,4,16,.6);backdrop-filter:blur(4px);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}
  .ef-det.on{opacity:1}
  .ef-det .sh{width:100%;max-width:560px;max-height:88vh;overflow:auto;background:linear-gradient(180deg,#2a1530,#140a1c);color:#fff;border-radius:24px 24px 0 0;transform:translateY(30px);transition:transform .3s;font-family:"DM Sans",sans-serif}
  .ef-det.on .sh{transform:none}
  .ef-det .hero{position:relative;aspect-ratio:16/10;background:center 22%/cover}
  .ef-det .hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,#2a1530)}
  .ef-det .hero .ef-bl{top:14px;left:14px;font-size:12px;padding:6px 12px 6px 9px}
  .ef-det .x{position:absolute;z-index:3;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:16px}
  .ef-det .bd{padding:0 20px 24px;margin-top:-26px;position:relative;z-index:2}
  .ef-det h3{margin:0;font:700 30px/1.1 "Playfair Display",serif}
  .ef-det .by{margin:6px 0 12px;color:#f0d39b;font-size:13px;font-weight:700}
  .ef-det .tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
  .ef-det .tags span{padding:5px 10px;border-radius:999px;background:rgba(255,126,179,.14);color:#ffb3d1;font-size:12px;font-weight:800;box-shadow:inset 0 0 0 1px rgba(255,126,179,.35)}
  .ef-det p{margin:0 0 12px;line-height:1.7;font-size:15px;color:rgba(255,255,255,.88);white-space:pre-line}
  .ef-det p.hk{font:italic 600 17px/1.5 "Playfair Display",serif;color:#ffd6e6}
  .ef-det .go{display:block;width:100%;margin-top:8px;border:0;border-radius:16px;padding:15px;font:900 16px/1 "DM Sans",sans-serif;background:linear-gradient(115deg,#fff0c4,#e3b45a);color:#1b1204}
  .ef-det.ef-my,.ef-det.ef-my h3,.ef-games.ef-my b{font-family:"Noto Sans Myanmar","Padauk",sans-serif}
  `;

  /* ---------------- UI shell ---------------- */
  let run = null;           // live playthrough
  let cssOn = false;
  function injectCss() { if (G.css && !G.cssOn) { G.cssOn = 1; const t2 = document.createElement("style"); t2.textContent = G.css; document.head.appendChild(t2); } if (cssOn || window.__efCss) return; cssOn = true; window.__efCss = 1; const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st); }
  function build() {
    injectCss();
    const root = document.createElement("div"); root.id = "efvn"; root.hidden = true;
    root.innerHTML = `<div class="ef-stage">
      <div class="ef-bg" id="ef-bg"></div><div class="ef-bg" id="ef-bg2" style="opacity:0"></div>
      <div class="ef-chars" id="ef-chars"></div><div class="ef-bg cg" id="ef-cg" style="opacity:0;pointer-events:none"></div>
      <div class="ef-shade"></div><div class="ef-tap" id="ef-tap"></div>
      <div class="ef-top" id="ef-top"></div>
      <div class="ef-box" id="ef-box" hidden><div class="ef-name" id="ef-name"></div><div class="ef-text" id="ef-text"></div><span class="ef-next">▼</span>
        <div class="ef-tools"><button data-t="auto">${t("auto")}</button><button data-t="skip">${t("skip")}</button><button data-t="log">${t("log")}</button><button data-t="hint">📺 🌸</button></div></div>
      <div id="ef-layer"></div></div>`;
    document.body.appendChild(root);
    root.classList.toggle("ef-my", LANG === "my");
    if (G.theme) root.classList.add("ef-th-" + G.theme);
    ui.root = $(".ef-stage", root); ui.wrap = root;
    if (!PETALS) root.querySelector('[data-t="hint"]').remove();
    ["bg", "bg2", "chars", "cg", "tap", "top", "box", "name", "text", "layer"].forEach((k) => (ui[k] = $("#ef-" + k, root)));
    ui.tap.onclick = () => run && run.tap();
    ui.box.addEventListener("click", (e) => {
      const t = e.target.closest("[data-t]")?.dataset.t;
      if (!t) return run && run.tap();
      e.stopPropagation(); haptic();
      if (t === "auto") { run.auto = !run.auto; run.skip = false; toolsPaint(); if (run.auto && run.ready) run.kickAuto(); }
      if (t === "skip") { run.skip = !run.skip; run.auto = false; toolsPaint(); if (run.skip) run.tap(); }
      if (t === "log") openLog();
      if (t === "hint") petalHint();
    });
  }
  function toolsPaint() {
    ui.box.querySelector('[data-t="auto"]').classList.toggle("on", !!run?.auto);
    ui.box.querySelector('[data-t="skip"]').classList.toggle("on", !!run?.skip);
  }
  function topBar(inGame) {
    ui.top.innerHTML = inGame
      ? `<span class="ef-chip love">♥ <b id="ef-love">${run.love}</b>/${S.loveMax}</span>${PETALS ? `<span class="ef-chip">🌸 ${P.petals.length}/${PETALS}</span>` : ""}<span class="ef-sp"></span><button class="ef-ib" id="ef-menu">☰</button>`
      : `<span class="ef-sp"></span><button class="ef-ib" id="ef-close">✕</button>`;
    $("#ef-menu", ui.top) && ($("#ef-menu", ui.top).onclick = () => { haptic(); openMenu(); });
    $("#ef-close", ui.top) && ($("#ef-close", ui.top).onclick = close);
  }
  function layer(html, cls = "ef-page") {
    const d = document.createElement("div"); d.className = cls; d.innerHTML = html; ui.layer.appendChild(d); return d;
  }
  const clearLayer = () => (ui.layer.innerHTML = "");
  function setBg(name, instant, noSee) {
    if (!name) return;
    if (!noSee) seeCg(name);
    const url = `url("${A}bg/${name}.webp")`;
    if (ui.bg.style.backgroundImage === url) return;
    if (instant) { ui.bg.style.backgroundImage = url; return; }
    ui.bg2.style.backgroundImage = url; ui.bg2.style.opacity = 1;
    setTimeout(() => { ui.bg.style.backgroundImage = url; ui.bg2.style.opacity = 0; }, 820);
  }
  function seeCg(name) { if (S.cgs.some((c) => c.id === name) && !P.cgs.includes(name)) { P.cgs.push(name); save(); checkAch(); } }
  function setCg(name) {
    if (name) { ui.cg.style.backgroundImage = `url("${A}bg/${name}.webp")`; ui.cg.style.opacity = 1; seeCg(name); }
    else ui.cg.style.opacity = 0;
  }
  const chars = {};
  function showChar(id, pos) {
    const c = S.chars[id]; if (!c) return;
    let el = chars[id];
    if (!el) { el = document.createElement("div"); el.className = "ef-ch"; el.innerHTML = `<img src="${A}${outfitImg(id) || c.img}" alt="">`; el.style.left = (POS[pos] ?? 50) + "%"; ui.chars.appendChild(el); chars[id] = el; requestAnimationFrame(() => el.classList.add("on")); }
    else { el.classList.add("on"); el.style.left = (POS[pos] ?? 50) + "%"; }
    el.dataset.pos = pos;
  }
  /* ---- expressions: VN_FACES (story-faces.js) or a line's face/faces; reverts to normal after FACE_TTL lines ---- */
  const FACES = window.VN_FACES || {}, FACE_SET = ["happy", "sad", "blush", "angry", "surprised"], FACE_TTL = 4;
  const faceList = (id) => S.chars[id]?.faces || ({ perth: FACE_SET, santa: FACE_SET })[id] || [];
  function setFace(id, f) {
    const el = chars[id], c = S.chars[id]; if (!el || !c) return;
    const of = outfitImg(id);
    const ok = !of && f && faceList(id).includes(f), src = A + (of || (ok ? c.img.replace(/\.webp$/, "_" + f + ".webp") : c.img));
    const img = el.querySelector("img"); if (img.getAttribute("src") !== src) img.setAttribute("src", src);
    el.dataset.face = ok ? f : ""; el.dataset.ttl = FACE_TTL;
  }
  function applyFaces(l, at) {
    const key = run.scene + ":" + run.frames.slice(1).map((f) => "/" + f.at + "." + f.opt).join("") + "|" + at;
    const set = { ...(FACES[key] || {}), ...(l.faces || {}) };
    if (l.face) (l.c ? [l.c] : Object.keys(chars)).forEach((id) => (set[id] = l.face));
    Object.entries(chars).forEach(([id, el]) => {
      if (set[id] !== undefined) return setFace(id, set[id]);
      if (el.dataset.face && --el.dataset.ttl <= 0) setFace(id, "");
    });
  }
  function outfitImg(id) { const o = (P.outfit || {})[id]; const x = o && OUTFITS.find((z) => z.id === o); return x && P.unlocked.includes(x.id) ? x.img : null; }
  function preloadFaces() { ["perth", "santa"].forEach((id) => S.chars[id] && faceList(id).forEach((f) => { const i = new Image(); i.src = A + S.chars[id].img.replace(/\.webp$/, "_" + f + ".webp"); })); }
  function hideChar(id) {
    if (id === "all") return Object.keys(chars).forEach(hideChar);
    const el = chars[id]; if (!el) return; el.classList.remove("on"); delete chars[id]; setTimeout(() => el.remove(), 500);
  }
  function talk(id) { Object.entries(chars).forEach(([k, el]) => el.classList.toggle("talk", k === id || !id)); }

  /* ---------------- playthrough ---------------- */
  function resolveFrames(sceneId, saved) {
    const frames = [{ lines: S.scenes[sceneId].lines, i: 0, at: -1, opt: -1 }];
    if (!saved) return frames;
    frames[0].i = saved[0].i;
    for (let k = 1; k < saved.length; k++) {
      const parent = frames[k - 1].lines[saved[k].at]; if (!parent) break;
      const lines = saved[k].opt >= 0 ? parent.choice[saved[k].opt].lines : saved[k].opt === -2 ? parent.else : parent.lines;
      frames.push({ lines, i: saved[k].i, at: saved[k].at, opt: saved[k].opt });
    }
    return frames;
  }
  function startScene(sceneId, opts = {}) {
    const sc = S.scenes[sceneId];
    if (!sc) return home();
    if (isLocked(sceneId)) return unlockDialog(sceneId, () => startScene(sceneId, opts));
    clearLayer(); hideChar("all"); setCg(null);
    const snap = opts.snap || P.snap[sceneId] || { love: 0, flags: {} };
    if (!opts.resume) { P.snap[sceneId] = { love: snap.love, flags: { ...snap.flags } }; }
    run = { scene: sceneId, love: snap.love, flags: { ...snap.flags }, frames: resolveFrames(sceneId, opts.resume?.frames), log: [], auto: false, skip: false, ready: false, hint: false, busy: false };
    if (opts.resume) { run.love = opts.resume.love; run.flags = { ...opts.resume.flags }; }
    run.tap = tap; run.kickAuto = kickAuto; run.vis = {}; run.rbg = sc.bg; run.pose = null;
    if (opts.resume) (sc.lines || []).slice(0, run.frames[0].i).forEach((l) => { if (l.bg) run.rbg = l.bg; if (l.hide) { const h = [].concat(l.hide); if (h.includes("all")) run.vis = {}; else h.forEach((k) => delete run.vis[k]); } if (l.show) Object.assign(run.vis, l.show); });
    setBg(sc.bg, true); media.setBgm(sc.bgm); preloadFaces();
    if (opts.resume?.show) Object.entries(opts.resume.show).forEach(([k, v]) => showChar(k, v));
    if (opts.resume?.bg) setBg(opts.resume.bg, true);
    topBar(true); ui.box.hidden = true; toolsPaint();
    titleCard(sc.title).then(step);
  }
  async function titleCard(t) {
    const d = layer(`<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;background:rgba(0,0,0,.55)"><div><small style="letter-spacing:.2em;color:#f0d39b;font-size:11px">${esc(S.title.toUpperCase())}</small><h2 style="font-family:'Playfair Display',serif;margin:8px 0 0;font-size:26px">${esc(t)}</h2></div></div>`, "");
    d.style.cssText = "position:absolute;inset:0;z-index:30;animation:vnF .5s"; await sleep(1500); d.style.transition = "opacity .5s"; d.style.opacity = 0; await sleep(500); d.remove();
  }
  function snapshotResume() {
    if (!run) return;
    const show = {}; Object.entries(chars).forEach(([k, el]) => (show[k] = el.dataset.pos));
    P.resume = { scene: run.scene, love: run.love, flags: run.flags, show, bg: (ui.bg.style.backgroundImage.match(/bg\/(.+?)\.webp/) || [])[1],
      frames: run.frames.map((f) => ({ i: Math.max(0, f.i - (f === run.frames[run.frames.length - 1] ? 1 : 0)), at: f.at, opt: f.opt })) };
    save();
  }
  function lineKey() { return run.scene + ":" + run.frames.map((f) => `${f.at}.${f.opt}.${f.i}`).join("/"); }

  async function step() {
    if (!run || run.busy) return;
    run.busy = true; run.ready = false; ui.box.classList.remove("ready");
    try {
      while (true) {
        const f = run.frames[run.frames.length - 1];
        if (!f) return sceneDone();
        if (f.i >= f.lines.length) { run.frames.pop(); continue; }
        const at = f.i, l = f.lines[f.i++];
        if (l.end) return endScreen(l.end);
        if (l.ending) { run.ending = l.ending; P.endings = [...new Set([...(P.endings || []), "ep2_" + l.ending])]; save(); checkAch(); continue; }
        if (l.mini) {
          ui.box.hidden = true; run.skip = false; run.auto = false;
          const win = await miniGame(l.mini); if (!run) return;
          if (win) setFlag("mini_" + l.mini);
          run.frames.push(win ? { lines: l.lines || [], i: 0, at, opt: -1 } : { lines: l.else || [], i: 0, at, opt: -2 });
          continue;
        }
        if (l.if !== undefined || l.ifLove !== undefined || l.ifEver !== undefined) {
          const ok = l.if !== undefined ? !!run.flags[l.if] : l.ifEver !== undefined ? P.flagsEver.includes(l.ifEver) : run.love >= l.ifLove;
          if (ok && l.flagOn) setFlag(l.flagOn);
          if (ok) run.frames.push({ lines: l.lines, i: 0, at, opt: -1 });
          else if (l.else) run.frames.push({ lines: l.else, i: 0, at, opt: -2 });
          continue;
        }
        if (l.video && !run.skip) { media.stopVoice(); ui.box.hidden = true; await media.video(l.video); }
        if (l.bg) run.rbg = l.bg;
        if (l.hide) { const h = [].concat(l.hide); if (h.includes("all")) run.vis = {}; else h.forEach((k) => delete run.vis[k]); }
        if (l.show) Object.assign(run.vis, l.show);
        const pz = MAIN && run.frames.length === 1 ? ((window.VN_POSES || {})[run.scene] || {})[at] || null : run.pose;
        if (pz) { if (pz !== run.pose) hideChar("all"); run.pose = pz; setBg(pz, false, true); }
        else {
          if (run.pose) { run.pose = null; setBg(run.rbg); Object.entries(run.vis).forEach(([k, v]) => showChar(k, v)); }
          if (l.bg) setBg(l.bg);
          if (l.hide) (Array.isArray(l.hide) ? l.hide : [l.hide]).forEach(hideChar);
          if (l.show) Object.entries(l.show).forEach(([k, v]) => showChar(k, v));
        }
        if (l.cg !== undefined) setCg(l.cg);
        if (l.bgm !== undefined) media.setBgm(l.bgm);
        if (l.sfx && !run.skip) media.play("sfx", l.sfx);
        if (l.love) addLove(l.love);
        if (l.choice) { snapshotResume(); run.skip = false; toolsPaint(); return choice(l, at); }
        if (l.n === undefined && l.t === undefined) continue;
        // text line
        applyFaces(l, at);
        const key = lineKey();
        const wasRead = P.read.includes(key);
        if (!wasRead) { P.read.push(key); if (P.read.length > 3000) P.read.splice(0, 500); }
        if (run.skip && !wasRead) { run.skip = false; toolsPaint(); }
        await say(l);
        snapshotResume();
        return;
      }
    } finally { run && (run.busy = false); }
  }
  function setFlag(k) { run.flags[k] = true; if (!P.flagsEver.includes(k)) { P.flagsEver.push(k); checkAch(); } }
  function addLove(n) {
    run.love = Math.min(S.loveMax, run.love + n);
    const el = $("#ef-love", ui.top); if (el) el.textContent = run.love;
    const p = document.createElement("div"); p.className = "ef-pop"; p.textContent = `♥ +${n}`; ui.root.appendChild(p); setTimeout(() => p.remove(), 1500);
    haptic("medium");
  }
  async function say(l) {
    const c = l.c ? S.chars[l.c] : null;
    ui.box.hidden = false;
    ui.name.textContent = c ? c.name : ""; if (c) ui.name.style.background = `linear-gradient(115deg,#fff,${c.color})`;
    talk(l.c && !l.offstage ? l.c : (l.c ? "__none" : null));
    ui.text.classList.toggle("think", !!l.think);
    const txt = l.t ?? l.n;
    run.log.push({ name: c?.name || "", text: txt });
    media.stopVoice(); if (l.voice && !run.skip) media.voice = media.play("voice", l.voice);
    if (l.petal) spawnPetal(lineKey());
    run.typing = true; run.full = txt;
    if (run.skip) { ui.text.textContent = txt; }
    else {
      ui.text.textContent = "";
      const chars2 = window.Intl?.Segmenter ? [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(txt)].map((x) => x.segment) : [...txt]; let i = 0;
      const sp = Math.max(4, 70 - P.settings.speed);
      await new Promise((res) => {
        run.finishType = res;
        const tick = () => { if (!run || !run.typing) return res(); i += 1; ui.text.textContent = chars2.slice(0, i).join(""); if (i >= chars2.length) return res(); run.typeT = setTimeout(tick, sp); };
        tick();
      });
    }
    if (!run) return;
    run.typing = false; ui.text.textContent = txt; run.ready = true; ui.box.classList.add("ready");
    if (run.skip) { setTimeout(() => run?.skip && run.ready && tap(), 70); }
    else if (run.auto) kickAuto();
  }
  function kickAuto() {
    clearTimeout(run.autoT);
    const wait = () => { if (!run?.auto || !run.ready) return; if (media.voice && !media.voice.ended && !media.voice.paused) return (run.autoT = setTimeout(wait, 300)); tap(); };
    run.autoT = setTimeout(wait, (1200 + run.full.length * 45) / (P.settings.auto || 1));
  }
  function tap() {
    if (!run || ui.layer.children.length) return;
    if (run.typing) { run.typing = false; clearTimeout(run.typeT); run.finishType?.(); return; }
    if (!run.ready) return;
    clearTimeout(run.autoT); $(".ef-petal", ui.root)?.remove(); haptic();
    step();
  }
  function choice(l, at) {
    ui.box.hidden = true;
    const d = layer(`<h4>${esc(l.q || "")}</h4>` + l.choice.map((o, k) => `<button data-k="${k}">${esc(o.t)}</button>`).join(""), "ef-choice");
    d.onclick = (e) => {
      const b = e.target.closest("[data-k]"); if (!b) return;
      const k = +b.dataset.k, o = l.choice[k]; haptic("medium"); d.remove();
      if (o.flag) setFlag(o.flag);
      if (o.love) addLove(o.love);
      if (o.lines?.length) run.frames.push({ lines: o.lines, i: 0, at, opt: k });
      run.busy = false; step();
    };
  }
  function spawnPetal(key) {
    if (P.petals.includes(key)) return;
    const b = document.createElement("button"); b.className = "ef-petal" + (run.hint ? " hint" : ""); b.textContent = "🌸";
    b.style.left = 8 + Math.random() * 74 + "%"; b.style.top = 14 + Math.random() * 38 + "%";
    b.onclick = (e) => {
      e.stopPropagation(); if (P.petals.includes(key)) return;
      P.petals.push(key); save(); haptic("heavy");
      const r = b.getBoundingClientRect(), rr = ui.root.getBoundingClientRect();
      const f = document.createElement("div"); f.className = "ef-fly"; f.textContent = "🌸"; f.style.left = r.left - rr.left + "px"; f.style.top = r.top - rr.top + "px"; ui.root.appendChild(f);
      requestAnimationFrame(() => { f.style.left = "110px"; f.style.top = "14px"; f.style.opacity = 0.2; f.style.transform = "scale(.5)"; });
      setTimeout(() => f.remove(), 900); b.remove();
      topBar(true);
      toast(P.petals.length >= PETALS ? t("all_petals") : t("petal_n", { n: P.petals.length, m: PETALS }));
      checkAch();
    };
    ui.root.appendChild(b);
  }
  async function petalHint() {
    if (run.hint) return toast(t("hint_on"));
    const ok = await showRewardAd(); if (!ok) return;
    run.hint = true; $(".ef-petal", ui.root)?.classList.add("hint");
    const left = countScenePetals(run.scene);
    toast(left ? t("petals_left", { n: left }) : t("petals_none"));
  }
  function countScenePetals(id) {
    // a petal key = scene:frames; we only know collected ones, so count petal lines minus collected keys for this scene
    let n = 0; const walk = (ls) => ls.forEach((l) => { if (l.petal) n++; if (l.lines) walk(l.lines); (l.choice || []).forEach((o) => walk(o.lines || [])); });
    walk(S.scenes[id].lines); return Math.max(0, n - P.petals.filter((k) => k.startsWith(id + ":")).length);
  }

  async function sceneDone() {
    const id = run.scene;
    if (!P.done.includes(id)) P.done.push(id);
    P.scenesPlayed = (P.scenesPlayed || 0) + 1;
    P.resume = null; checkAch(); save(true);
    const ch = S.chapters.find((c) => (c.scenes || []).includes(id));
    const next = ch && ch.scenes[ch.scenes.indexOf(id) + 1];
    const snap = { love: run.love, flags: run.flags };
    if (INTER_BLOCK && P.scenesPlayed % INTER_EVERY === 0) await showInterstitial();
    if (next) { P.snap[next] = snap; save(); startScene(next, { snap }); } else home();
  }
  function endScreen(kind) {
    const id = run.scene; if (!P.done.includes(id)) P.done.push(id);
    const love = run.love; ui.box.hidden = true; media.stopVoice();
    if (kind === "ep1") P.best = Math.max(P.best || 0, love);
    if (G.g) P.best = Math.max(P.best || 0, love);
    const epN = /^ep([2-9])$/.exec(kind); if (epN) P["best" + epN[1]] = Math.max(P["best" + epN[1]] || 0, love);
    const ending = run.ending;
    const tH = kind === "ep1" && love >= S.trueLove;
    P.resume = null; save(true); checkAch();
    const ci = S.chapters.findIndex((c) => c.id === kind), nx = ci >= 0 ? S.chapters[ci + 1] : null;
    const next = nx && nx.soon ? nx : (ci < 0 && kind !== "extra" ? S.chapters.find((c) => c.soon) : null), play = nx && !nx.soon ? nx : null;
    layer(`<div style="font-size:44px">${tH ? "💞" : "❀"}</div>
      <h2>${ci >= 0 && S.chapters[ci].done ? esc(S.chapters[ci].done) : kind === "bonus1" ? t("bonus_done") : kind === "extra" ? esc(S.scenes[id].title) : /^ep[2-9]$/.test(kind) ? t(kind + "_done") : t("ep1_done")}</h2>
      ${kind === "extra" ? `<p style="margin:6px 0 0;font-weight:800;color:#ff9cc6">✨ ${t("extra_done")}</p>` : ""}
      ${kind === "ep2" && ending ? `<p style="margin:6px 0 0;font-weight:800;color:#ff9cc6">♥ ${love}/${S.loveMax} · ${t("ending_" + ending)} (${(P.endings || []).filter((e) => e.startsWith("ep2_")).length}/3)</p>` : ""}
      ${kind === "ep1" ? `<p style="margin:6px 0 0;font-weight:800;color:#ff9cc6">♥ ${love}/${S.loveMax} · ${tH ? t("end_true") : t("end_normal")}</p>` : ""}
      ${/^ep[3-9]$/.test(kind) || (G.g && ci >= 0) ? `<p style="margin:6px 0 0;font-weight:800;color:#ff9cc6">♥ ${love}/${S.loveMax}</p>` : ""}
      ${kind === "ep6" ? `<p style="margin:8px 0 0;font-weight:800;color:#f0d39b">🌸 ${t("s1_done")}</p>` : ""}
      <p>${esc(S.author_note)}</p>
      ${kind === "ep1" && !tH ? `<p style="font-size:13px;opacity:.75">${t("tip_true", { n: S.trueLove })}</p>` : ""}
      ${kind === "ep1" && !bonusOpen() ? `<p style="font-size:13px;opacity:.75">${t("tip_petals", { n: P.petals.length, m: PETALS })}</p>` : ""}
      ${next ? `<p style="font-size:13px;color:#f0d39b">${esc(next.title)} · ${esc(next.name)} — ${t("soon_l")}</p>` : ""}
      ${play ? `<button class="ef-btn gold" id="ef-e-next">▶ ${esc(t("next_ep", { n: play.title }))}</button>` : ""}
      <button class="ef-btn" id="ef-e-share">📤 ${t("share")}</button>
      <button class="ef-btn ${play ? "" : "gold"}" id="ef-e-home">${t("main_menu")}</button>`, "ef-end");
    $("#ef-e-home", ui.layer).onclick = () => { haptic(); home(); };
    $("#ef-e-share", ui.layer).onclick = () => { haptic(); share(kind === "ep1" ? (tH ? "true" : "normal") : kind === "extra" ? "true" : kind); };
    if (play) $("#ef-e-next", ui.layer).onclick = () => { haptic(); clearLayer(); startScene(play.scenes[0]); };
    run = null;
  }

  /* ---------------- wardrobe (cosmetic outfits, City Coins) ---------------- */
  function wardrobe() {
    P.outfit = P.outfit || {};
    const html = OUTFITS.map((o) => {
      const c = S.chars[o.char], own = P.unlocked.includes(o.id), on = P.outfit[o.char] === o.id;
      return `<div class="ef-card"><img src="${A}${o.img}" style="object-fit:contain;object-position:50% 0;background:radial-gradient(circle,#3a2850,#120c1c)" alt=""><div class="t"><b>${esc(c.name)}</b><small>${t("o_" + o.id)}</small></div>
        <div class="acts"><button data-o="${o.id}" class="${on ? "alt" : ""}">${on ? "✓ " + t("o_wearing") : own ? t("o_wear") : `🪙 ${OUTFIT_COINS()}`}</button></div></div>`;
    }).join("") + `<p style="font-size:12px;opacity:.7;text-align:center">${t("o_note")}</p>`;
    const d = page(t("wardrobe"), t("o_sub"), html);
    d.querySelectorAll("[data-o]").forEach((b) => (b.onclick = async () => {
      haptic(); const o = OUTFITS.find((x) => x.id === b.dataset.o);
      if (P.unlocked.includes(o.id)) { P.outfit[o.char] = P.outfit[o.char] === o.id ? null : o.id; save(); d.remove(); return wardrobe(); }
      if (!online()) return toast(t("o_tg"));
      b.disabled = true;
      try { const r = await call("/api/vn/unlock", { scene: o.id, method: "outfit" }); P.unlocked = [...new Set([...P.unlocked, ...(r.unlocked || [o.id])])]; if (r.coins != null) window.CityCoins?.set?.({ coins: r.coins });
        P.outfit[o.char] = o.id; save(); toast("👔 " + t("unlocked_t")); haptic("heavy"); d.remove(); wardrobe(); }
      catch (e) { toast(e.message || t("err")); b.disabled = false; }
    }));
  }
  /* ---------------- Special Scene Pass (Telegram Stars) ---------------- */
  async function buyPass(then) {
    if (!online() || !tg?.openInvoice) return toast(t("o_tg"));
    try {
      const r = await call("/api/vn/pass", {});
      tg.openInvoice(r.invoiceLink, async (st) => {
        if (st !== "paid") return;
        for (let k = 0; k < 6; k++) { await new Promise((z) => setTimeout(z, 1500)); try { const v = await call("/api/vn"); if ((v.unlocked || []).includes("pass")) { P.unlocked = [...new Set([...P.unlocked, ...v.unlocked])]; save(); toast("⭐ " + t("unlocked_t")); haptic("heavy"); return then?.(); } } catch {} }
        toast(t("pass_wait"));
      });
    } catch (e) { toast(e.message || t("err")); }
  }
  /* ---------------- mini-games: sword (timing), letter (words), flower (pick 3) ---------------- */
  function miniGame(kind) {
    return new Promise((done) => {
      const M = (window.VN_MINI || {})[LANG] || (window.VN_MINI || {}).en || {};
      const d = layer(`<div class="ef-mini"></div>`, "ef-dlg"), box = $(".ef-mini", d);
      const finish = (win) => { if (win) media.play("sfx", "sfx/sparkle.mp3"); box.innerHTML = `<div style="font-size:46px">${win ? "🏆" : "💫"}</div><h4>${t(win ? "mini_win" : "mini_lose")}</h4><button class="ef-btn gold">${t("mini_go")}</button>`; haptic(win ? "heavy" : "medium");
        $("button", box).onclick = () => { d.remove(); done(win); }; };
      if (kind === "sword") {
        let round = 0, hits = 0, pos = 0, dir = 1, raf, zone;
        const draw = () => { box.innerHTML = `<small>⚔️ ${t("mini_sword")}</small><h4>${t("mini_sword_p")}</h4><div class="ef-bar"><i class="z"></i><i class="m"></i></div><p>${"❤️".repeat(hits)}${"🤍".repeat(round - hits)} · ${round}/5</p><button class="ef-btn gold">🗡️ ${t("mini_strike")}</button>`;
          zone = 30 + Math.random() * 45; $(".z", box).style.cssText = `left:${zone}%;width:16%`; $("button", box).onclick = strike; };
        const tick = () => { pos += dir * (1.1 + round * 0.35); if (pos > 100 || pos < 0) { dir *= -1; pos = Math.max(0, Math.min(100, pos)); } const m = $(".m", box); if (m) m.style.left = pos + "%"; raf = requestAnimationFrame(tick); };
        const strike = () => { const hit = pos >= zone && pos <= zone + 16; if (hit) { hits++; media.play("sfx", "sfx/sword.mp3"); } round++; haptic(hit ? "heavy" : "light"); toast(hit ? "⚔️ " + t("mini_hit") : "🛡️ " + t("mini_miss"));
          if (round >= 5) { cancelAnimationFrame(raf); return finish(hits >= 3); } draw(); };
        draw(); tick();
      } else if (kind === "letter") {
        let row = 0, score = 0; const rows = M.letter || [];
        const draw = () => { const r = rows[row]; box.innerHTML = `<small>✉️ ${t("mini_letter")} · ${row + 1}/${rows.length}</small><h4>${esc(r.q)}</h4>` + r.o.map((o, k) => `<button class="ef-btn" data-k="${k}">${esc(o[0])}</button>`).join("");
          box.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { haptic(); score += r.o[+b.dataset.k][1]; row++; row >= rows.length ? finish(score >= 4) : draw(); })); };
        rows.length ? draw() : finish(true);
      } else if (kind === "flower") {
        const fl = M.flower || [], pick = new Set();
        const draw = () => { box.innerHTML = `<small>💐 ${t("mini_flower")} · ${pick.size}/3</small><h4>${esc(M.flower_hint || "")}</h4><div class="ef-fl">` + fl.map((f, k) => `<button data-k="${k}" class="${pick.has(k) ? "on" : ""}"><b>${f[0]}</b>${esc(f[1])}</button>`).join("") + `</div>`;
          box.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { haptic(); const k = +b.dataset.k; pick.has(k) ? pick.delete(k) : pick.add(k);
            if (pick.size >= 3) { const good = [...pick].filter((x) => fl[x][2]).length; return setTimeout(() => finish(good >= 2), 250); } draw(); })); };
        fl.length ? draw() : finish(true);
      } else finish(true);
    });
  }

  /* ---------------- share card ---------------- */
  function share(kind) {
    const bot = CFG.TELEGRAM_BOT_USERNAME || "", link = bot ? `https://t.me/${bot}?start=${G.g || "ef"}` : location.origin;
    const card = G.share || ({ true: "share_true", normal: "share_normal", ep2: "share_ep2", ep3: "share_ep3", ep4: "share_ep4", ep5: "share_ep5", ep6: "share_ep6", bonus1: "share_true" }[kind] || "share_normal");
    const txt = t("share_text", { n: S.title }) + " ❀";
    try {
      if (tg?.shareToStory && tg.isVersionAtLeast?.("7.8")) return tg.shareToStory(`${location.origin}/${A}share/${card}.jpg`, { text: txt, widget_link: { url: link, name: S.title } });
    } catch {}
    const u = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(txt)}`;
    tg?.openTelegramLink ? tg.openTelegramLink(u) : window.open(u, "_blank");
  }
  /* ---------------- daily love letter (once per Myanmar day) ---------------- */
  const mmDayStr = () => new Date(Date.now() + 6.5 * 3600e3).toISOString().slice(0, 10);
  function dailyLetter() {
    const L = (window.VN_LETTERS || {})[LANG] || (window.VN_LETTERS || {}).en; if (!L || !L.length) return;
    const day = mmDayStr(); if (P.letterDay === day) return;
    P.letterDay = day; P.letters = (P.letters || 0) + 1; save();
    const n = Math.floor(Date.now() / 864e5), m = L[n % L.length], c = S.chars[m.from];
    const d = layer(`<div class="ef-letter"><img src="${A}${c.img.replace(/\.webp$/, "_happy.webp")}" alt=""><small>💌 ${t("letter_title")}</small><h4>${esc(c.name)}</h4><p>${esc(m.text)}</p><button class="ef-btn gold">${t("letter_ok")}</button></div>`, "ef-dlg");
    $("button", d).onclick = () => { haptic(); d.remove(); };
  }

  /* ---------------- ads ---------------- */
  let rewardCtl = null, interCtl = null;
  async function showRewardAd() {
    if (!AD_BLOCK) { toast(t("ad_none_cfg")); return false; }
    rewardCtl = rewardCtl || (window.Adsgram ? window.Adsgram.init({ blockId: AD_BLOCK }) : null);
    if (!rewardCtl) { toast(t("ad_none_retry")); return false; }
    const vol = media.bgm?.volume; if (media.bgm) media.bgm.volume = 0;
    try { const r = await rewardCtl.show(); return r?.done !== false; }
    catch (e) { toast(e?.done === false || e?.state === "load" ? t("ad_finish") : t("ad_none")); return false; }
    finally { if (media.bgm) media.bgm.volume = vol ?? P.settings.bgm; }
  }
  async function showInterstitial() {
    try {
      interCtl = interCtl || (window.Adsgram ? window.Adsgram.init({ blockId: INTER_BLOCK }) : null);
      if (!interCtl) return; if (media.bgm) media.bgm.volume = 0;
      await interCtl.show().catch(() => {});
    } catch {} finally { if (media.bgm) media.bgm.volume = P.settings.bgm; }
  }
  function unlockDialog(id, then) {
    const sc = S.scenes[id];
    const d = layer(`<div><div style="font-size:34px">🔒</div><h4>${esc(sc.title)}</h4><p>${t("unlock_p", { n: S.unlockCoins })}</p>
      <button class="ef-btn gold" data-u="ad">${t("unlock_ad")}</button>
      ${online() ? `<button class="ef-btn" data-u="coins">${t("unlock_coins", { n: S.unlockCoins })}</button>` : ""}
      <button class="ef-btn" data-u="no" style="background:none;border:0;opacity:.7">${t("later")}</button></div>`, "ef-dlg");
    d.onclick = async (e) => {
      const m = e.target.closest("[data-u]")?.dataset.u; if (!m) return;
      if (m === "no") { d.remove(); if (run) { run = null; home(); } return; }
      const btns = d.querySelectorAll("button"); btns.forEach((b) => (b.disabled = true));
      try {
        if (m === "ad") { const ok = await showRewardAd(); if (!ok) throw 0; }
        if (online()) {
          const r = await call("/api/vn/unlock", { scene: id, method: m });
          P.unlocked = [...new Set([...P.unlocked, ...(r.unlocked || [id])])];
          if (r.coins != null) window.CityCoins?.set?.({ coins: r.coins });
        } else if (m === "ad") P.unlocked.push(id);
        save(); d.remove(); toast(t("unlocked_t")); haptic("heavy"); then();
      } catch (err) { if (err) toast(err.message || t("err")); btns.forEach((b) => (b.disabled = false)); }
    };
  }

  /* ---------------- achievements ---------------- */
  function checkAch() {
    const has = (id) => P.ach.includes(id);
    const got = [];
    const give = (id) => { if (!has(id)) { P.ach.push(id); got.push(id); } };
    if (G.achRules) G.achRules(P, give, S); else {
    if (P.done.includes("s3")) give("first_meet");
    if (P.done.includes("s6")) give("ep1_clear");
    if (P.done.includes("e2s4")) give("ep2_clear");
    if (P.done.includes("e3s3")) give("ep3_clear");
    if (P.done.includes("e4s3")) give("ep4_clear");
    if (P.done.includes("e5s3")) give("ep5_clear");
    if (P.done.includes("e6s3")) give("ep6_clear");
    if (P.flagsEver.includes("true_heart")) give("true_heart");
    if (P.petals.length >= PETALS) give("all_petals");
    if (P.flagsEver.includes("gift_lotus") && P.flagsEver.includes("gift_sword")) give("both_gifts");
    if (S.cgs.every((c) => P.cgs.includes(c.id))) give("gallery_full");
    if (P.flagsEver.includes("mini_sword")) give("sword_master");
    if (ENDINGS.every((e) => (P.endings || []).includes("ep2_" + e))) give("all_endings");
    if (P.done.includes("sp3")) give("past_life");
    }
    if (!got.length) return;
    save();
    got.forEach((id, k) => setTimeout(() => {
      const a = ACH.find((x) => x.id === id); if (!a || !ui.wrap || ui.wrap.hidden) return;
      toast(`${a.icon} ${t("award")}: ${t(a.name)}  +${a.coins} 🪙`);
      if (online()) call("/api/vn/ach", { id }).then((r) => r.coins != null && window.CityCoins?.set?.({ coins: r.coins })).catch(() => {});
    }, 2600 * k));
  }

  /* ---------------- screens ---------------- */
  function home() {
    run = null; clearLayer(); hideChar("all"); setCg(null); ui.box.hidden = true; topBar(false); media.stopVoice();
    setBg(S.cover, true, true); media.setBgm(G.titleBgm || "music/title.mp3");
    const res = P.resume && S.scenes[P.resume.scene];
    const nextId = !res && P.done.length ? allScenes().find((id, k, a) => !P.done.includes(id) && (k === 0 || P.done.includes(a[k - 1]))) : null;
    const d = layer(`<button class="ef-ib ef-x" id="ef-h-x">✕</button><div class="ef-logo">${G.logoMark || ""}<b>${esc(S.title)}</b><span>${esc(S.subtitle.toUpperCase())}</span><small>${t("author")} – ${esc(S.author)}</small></div>
      <div class="ef-stats"><span class="ef-chip love">♥ ${t("best")} <b>${P.best || 0}</b>/${S.loveMax}</span>${PETALS ? `<span class="ef-chip">🌸 ${P.petals.length}/${PETALS}</span>` : ""}<span class="ef-chip">🏆 ${P.ach.length}/${ACH.length}</span></div>
      ${res ? `<button class="ef-btn gold" id="ef-h-cont">▶ ${t("continue")} · ${esc(S.scenes[P.resume.scene].title)}</button>` : ""}
      ${nextId ? `<button class="ef-btn gold" id="ef-h-next">▶ ${t("continue")} · ${esc(S.scenes[nextId].title)}${isLocked(nextId) ? " 🔒" : ""}</button>` : ""}
      <button class="ef-btn ${res || nextId ? "" : "gold"}" id="ef-h-new">${P.done.length ? "↺ " + t("start_over") : "▶ " + t("start")}</button>
      <div class="ef-row"><button data-p="ch"><i>📖</i>${t("scenes")}</button><button data-p="gal"><i>🖼️</i>${t("gallery")}</button><button data-p="ach"><i>🏆</i>${t("awards")}</button><button data-p="set"><i>⚙️</i>${t("settings")}</button></div>
      ${OUTFITS.length ? `<button class="ef-btn" id="ef-h-ward" style="margin-top:8px">👔 ${t("wardrobe")}</button>` : ""}`, "ef-home");
    $("#ef-h-ward", d) && ($("#ef-h-ward", d).onclick = () => { haptic(); wardrobe(); });
    $("#ef-h-cont", d) && ($("#ef-h-cont", d).onclick = () => { haptic(); startScene(P.resume.scene, { resume: P.resume }); });
    $("#ef-h-x", d).onclick = close;
    $("#ef-h-next", d) && ($("#ef-h-next", d).onclick = () => { haptic(); startScene(nextId); });
    $("#ef-h-new", d).onclick = () => { haptic(); const f0 = allScenes()[0]; P.snap[f0] = { love: 0, flags: {} }; startScene(f0, { snap: { love: 0, flags: {} } }); };
    d.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => { haptic(); ({ ch: chapters, gal: gallery, ach: achievements, set: settings })[b.dataset.p](); }));
    if (MAIN) setTimeout(dailyLetter, 700);
  }
  function page(title, sub, body) {
    const d = layer(`<button class="ef-ib ef-x">✕</button><h3>${esc(title)}</h3><div class="sub">${esc(sub)}</div>${body}`);
    $(".ef-x", d).onclick = () => { haptic(); d.remove(); };
    return d;
  }
  function chapters() {
    let html = "";
    S.chapters.forEach((c, ci) => {
      html += `<div class="ef-ch-h">${esc(c.title)} · ${esc(c.name)}</div>`;
      const pc = ci > 0 ? S.chapters[ci - 1] : null, prevOk = !pc || !pc.scenes || P.done.includes(pc.scenes[pc.scenes.length - 1]);
      if (c.soon) { html += `<div class="ef-card lock"><img src="${A}bg/war.webp" alt=""><div class="t"><b>⏳ ${t("soon")}</b><small>${t("tbc")}</small></div></div>`; return; }
      c.scenes.forEach((id, k) => {
        const sc = S.scenes[id], lock = isLocked(id), done = P.done.includes(id);
        const reach = k === 0 ? prevOk : P.done.includes(c.scenes[k - 1]);
        html += `<div class="ef-card ${lock ? "lock" : ""}"><img src="${A}bg/${sc.bg}.webp" alt=""><div class="t"><b>${k + 1}. ${esc(sc.title)}</b><small>${done ? "✓ " + t("read") : lock ? "🔒 " + t("one_ad") + " / " + S.unlockCoins + " 🪙" : t("new")}${PETALS ? ` · 🌸 ${countScenePetals(id)} ${t("left")}` : ""}</small></div>
          <div class="acts">${reach ? `<button data-s="${id}">${lock ? "🔓 " + t("unlock") : done ? t("replay") : t("play")}</button>` : `<button class="alt" disabled>${k === 0 ? esc(t("need_prev_ep", { n: pc.title })) : t("prev_first")}</button>`}</div></div>`;
      });
    });
    const bo = bonusOpen();
    if (S.scenes.bonus1) html += `<div class="ef-ch-h">🌸 Bonus</div><div class="ef-card ${bo ? "" : "lock"}"><img src="${A}bg/cg_eternal_flower.webp" alt=""><div class="t"><b>${esc(S.scenes.bonus1.title)}</b><small>${bo ? t("unlocked") : t("bonus_lock", { n: P.petals.length, m: PETALS })}</small></div><div class="acts">${bo ? `<button data-s="bonus1">${t("play")}</button>` : ""}</div></div>`;
    const xs = Object.keys(S.scenes).filter((id) => S.scenes[id].extra);
    if (xs.length) html += `<div class="ef-ch-h">✨ ${t("extras")} · ♥ ${hearts()}</div>` + xs.map((id) => {
      const sc = S.scenes[id], r = sc.req || {}, open = extraOpen(id), done = P.done.includes(id);
      const why = r.done ? t("x_need_done", { n: S.scenes[r.done]?.title || r.done }) : r.hearts ? t("x_need_hearts", { n: hearts(), m: r.hearts }) : r.pass ? t("x_pass", { n: PASS_STARS() }) : "";
      return `<div class="ef-card ${open ? "" : "lock"}"><img src="${A}bg/${({ sp1: "santa_room", sp3: "cg_flashback", sp4: "cg_lanterns" })[id] || sc.bg}.webp" alt=""><div class="t"><b>${r.pass ? "⭐ " : ""}${esc(sc.title)}</b><small>${done ? "✓ " + t("read") : open ? t("new") : "🔒 " + esc(why)}</small></div>
        <div class="acts">${open ? `<button data-s="${id}">${done ? t("replay") : t("play")}</button>` : r.pass ? `<button data-pass="1">⭐ ${PASS_STARS()}</button>` : ""}</div></div>`;
    }).join("");
    const d = page(t("scenes"), S.subtitle, html);
    $("[data-pass]", d) && ($("[data-pass]", d).onclick = () => { haptic(); buyPass(() => { d.remove(); chapters(); }); });
    d.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => { haptic(); startScene(b.dataset.s); }));
  }
  function gallery() {
    const html = `<div class="ef-grid">${S.cgs.map((c) => P.cgs.includes(c.id) ? `<div data-g="${c.id}"><img src="${A}bg/${c.id}.webp" alt=""><small>${esc(c.name)}</small></div>` : `<div>🔒<small>???</small></div>`).join("")}</div>
      <div class="ef-ch-h">${t("characters")}</div><div class="ef-grid">${Object.values(S.chars).filter((c) => c.img).map((c) => `<div style="background:radial-gradient(circle at 50% 30%,#3a2850,#120c1c)"><img src="${A}${c.img}" style="object-fit:contain" alt=""><small>${esc(c.name)}</small></div>`).join("")}</div>`;
    const OST = G.ost || [["title", "Eternal Flower"], ["palace_morning", "Palace Morning"], ["garden_day", "Lotus Garden"], ["banquet", "Royal Banquet"], ["sunset_love", "Sunset Love"], ["tension", "War of Darkenval"], ["kiss", "Our First Kiss"]];
    const ost = `<div class="ef-ch-h">🎵 ${t("ost")}</div>` + OST.map(([f, n], k) => `<div class="ef-card ef-ost" data-m="music/${f}.mp3"><div style="font-size:24px;width:40px;text-align:center">${media.bgmSrc === "music/" + f + ".mp3" ? "🔊" : "▶"}</div><div class="t"><b>${k + 1}. ${n}</b></div></div>`).join("");
    const d = page(t("gallery"), t("pics", { n: P.cgs.length, m: S.cgs.length }), html + ost);
    d.querySelectorAll("[data-m]").forEach((r) => (r.onclick = () => { haptic(); media.setBgm(r.dataset.m); d.querySelectorAll("[data-m] div:first-child").forEach((x) => (x.textContent = "▶")); r.firstElementChild.textContent = "🔊"; }));
    d.querySelectorAll("[data-g]").forEach((g) => (g.onclick = () => { const v = layer(`<img src="${A}bg/${g.dataset.g}.webp" style="width:100%;height:100%;object-fit:contain">`, "ef-dlg"); v.onclick = () => v.remove(); }));
  }
  function achievements() {
    page(t("awards"), t("awards_sub", { n: P.ach.length, m: ACH.length }), ACH.map((a) => `<div class="ef-card ${P.ach.includes(a.id) ? "" : "lock"}"><div style="font-size:34px;width:52px;text-align:center;${P.ach.includes(a.id) ? "" : "filter:grayscale(1);opacity:.5"}">${a.icon}</div><div class="t"><b>${esc(t(a.name))}</b><small>${esc(t(a.desc, { n: S.trueLove }))}</small></div><div class="ef-chip">+${a.coins} 🪙</div></div>`).join(""));
  }
  function setLang(l, quiet) {
    if (l === LANG) return;
    haptic("medium");
    P.settings.lang = l; pickLang(l); save();
    try { localStorage.setItem("ef_lang", l); } catch {}
    window.dispatchEvent(new CustomEvent("ef-lang", { detail: { l, from: G.g || "ef" } }));
    ui.box.querySelector('[data-t="auto"]').textContent = t("auto");
    ui.box.querySelector('[data-t="skip"]').textContent = t("skip");
    ui.box.querySelector('[data-t="log"]').textContent = t("log");
    paintLauncher();
    if (run) {
      // same story structure in every language: rebuild the reading position on the new script
      run.frames = resolveFrames(run.scene, run.frames.map((f) => ({ i: f.i, at: f.at, opt: f.opt })));
      const f = run.frames[run.frames.length - 1], cur = f && f.lines[f.i - 1];
      if (cur && (cur.n !== undefined || cur.t !== undefined)) {
        const c = cur.c ? S.chars[cur.c] : null;
        ui.name.textContent = c ? c.name : ""; ui.text.textContent = cur.t ?? cur.n; run.full = ui.text.textContent;
      }
      clearLayer(); topBar(true);
    } else if (!quiet) home();
    if (!quiet) settings();
  }
  function settings() {
    const s = P.settings;
    const d = page(t("settings"), "", `<div class="ef-set">
      <label>🌐 ${t("language")}</label><div class="ef-langs">${LANGS.filter((l) => STORIES[l.id]).map((l) => `<button data-lang="${l.id}" class="${l.id === LANG ? "on" : ""}">${l.flag} ${l.name}</button>`).join("")}</div>
      <label>${t("text_speed")}</label><input type="range" min="10" max="66" value="${s.speed}" data-k="speed">
      <label>${t("auto_speed")}</label><input type="range" min="0.5" max="2.5" step="0.1" value="${s.auto}" data-k="auto">
      <label>🎵 ${t("music")}</label><input type="range" min="0" max="1" step="0.05" value="${s.bgm}" data-k="bgm">
      <label>🗣️ ${t("voice")}</label><input type="range" min="0" max="1" step="0.05" value="${s.voice}" data-k="voice">
      <label>🔔 ${t("sfx")}</label><input type="range" min="0" max="1" step="0.05" value="${s.sfx}" data-k="sfx">
      <button class="ef-btn" id="ef-reset" style="margin-top:26px;color:#ff9c9c">${t("reset")}</button></div>`);
    d.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
    d.querySelectorAll("input").forEach((i) => (i.oninput = () => { s[i.dataset.k] = +i.value; if (i.dataset.k === "bgm" && media.bgm) media.bgm.volume = s.bgm; save(); }));
    $("#ef-reset", d).onclick = () => {
      if (!confirm(t("reset_q"))) return;
      const keep = { unlocked: P.unlocked, settings: P.settings, ach: P.ach }; P = { ...blank(), ...keep }; save(true); home();
    };
  }
  function openLog() {
    page(t("log"), "", `<div class="ef-log">${run.log.slice(-60).map((x) => `<p>${x.name ? `<b>${esc(x.name)}</b>` : ""}${esc(x.text)}</p>`).join("")}</div>`).scrollTop = 1e6;
  }
  function openMenu() {
    run.auto = run.skip = false; toolsPaint();
    const d = layer(`<div><h4>${esc(S.title)}</h4><p>${esc(S.scenes[run.scene].title)} · ♥ ${run.love}</p>
      <button class="ef-btn gold" data-m="back">▶ ${t("resume")}</button><button class="ef-btn" data-m="log">📜 ${t("log")}</button><button class="ef-btn" data-m="set">⚙️ ${t("settings")}</button><button class="ef-btn" data-m="home">🏠 ${t("main_menu_saved")}</button></div>`, "ef-dlg");
    d.onclick = (e) => {
      const m = e.target.closest("[data-m]")?.dataset.m; if (!m) return; haptic(); d.remove();
      if (m === "log") openLog(); if (m === "set") settings(); if (m === "home") { snapshotResume(); home(); }
    };
  }

  /* ---------------- open / close / launcher ---------------- */
  function open() {
    if (!ui.wrap) build();
    ui.wrap.hidden = false; document.body.classList.add("ef-open");
    try { tg?.expand?.(); tg?.disableVerticalSwipes?.(); } catch {}
    loading().then(langPick).then(() => { home(); syncFromServer(); });
  }
  /* loading screen → language popup → title menu */
  function loading() {
    return new Promise((done) => {
      run = null; clearLayer(); hideChar("all"); setCg(null); ui.box.hidden = true; ui.top.innerHTML = "";
      setBg(S.cover, true, true);
      const d = layer(`<div class="ef-logo">${G.logoMark || ""}<b>${esc(S.title)}</b><span>${esc(S.subtitle.toUpperCase())}</span></div><div class="pb"><i></i></div><p>Loading... <span>0</span>%</p>`, "ef-load");
      const bar = $(".pb i", d), num = $("p span", d);
      const imgs = [`bg/${S.cover}.webp`, ...Object.values(S.chars).map((c) => c.img).filter(Boolean), ...["hall", "oudompoch_garden", "sunset_garden", "balcony"].map((b) => `bg/${b}.webp`)];
      let n = 0, shown = 0; const total = imgs.length, t0 = Date.now();
      const paint = (v) => { bar.style.width = v + "%"; num.textContent = v; };
      const tick = setInterval(() => { const real = Math.round((n / total) * 100), time = Math.min(100, Math.round((Date.now() - t0) / 14));
        shown = Math.min(real, time, 100); if (Date.now() - t0 > 7000) shown = 100; paint(shown);
        if (shown >= 100) { clearInterval(tick); setTimeout(() => { d.remove(); done(); }, 250); } }, 60);
      imgs.forEach((src) => { const i = new Image(); i.onload = i.onerror = () => n++; i.src = A + src; });
    });
  }
  function langPick() {
    if (P.settings.langPicked || localStorage.getItem("ef_lang_picked")) return Promise.resolve();
    return new Promise((done) => {
      const avail = LANGS.filter((l) => STORIES[l.id]);
      const d = layer(`<div><h4>🌐 Language</h4><p>Choose your language</p><div class="ef-langs">${avail.map((l) => `<button data-lang="${l.id}" class="${l.id === LANG ? "on" : ""}">${l.flag} ${l.name}</button>`).join("")}</div></div>`, "ef-dlg ef-pick");
      d.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => { haptic(); P.settings.lang = b.dataset.lang; P.settings.langPicked = 1; try { localStorage.setItem("ef_lang", b.dataset.lang); } catch {} try { localStorage.setItem("ef_lang_picked", "1"); } catch {} setLang(b.dataset.lang, true); save(); d.remove(); done(); }));
    });
  }
  function close() {
    if (run) snapshotResume();
    run = null; media.stopAll(); ui.wrap.hidden = true; document.body.classList.remove("ef-open");
    try { tg?.enableVerticalSwipes?.(); } catch {}
  }
  let launchBtn = null;
  const BL = () => `<span class="ef-bl"><i>💕</i>BL</span>`;
  function paintLauncher() {
    if (!launchBtn) return;
    launchBtn.parentNode.classList.toggle("ef-my", LANG === "my");
    launchBtn.innerHTML = `${BL()}<div class="ef-tt"><b>${esc(S.title)}</b><div class="ef-tb"><button class="ef-play">▶ ${t("play")}</button><button class="ef-info">${t("details")}</button></div></div>`;
    launchBtn.querySelector(".ef-play").onclick = (e) => { e.stopPropagation(); haptic(); open(); };
    launchBtn.querySelector(".ef-info").onclick = (e) => { e.stopPropagation(); haptic(); details(); };
  }
  function details() {
    const d = document.createElement("div"); d.className = "ef-det" + (LANG === "my" ? " ef-my" : "") + (G.theme ? " ef-th-" + G.theme : "");
    d.innerHTML = `<div class="sh"><div class="hero" style="background-image:url('${A}bg/${S.cover}.webp')">${BL()}<button class="x">✕</button></div><div class="bd">
      <h3>${esc(S.title)}</h3><div class="by">Perth × Santa · ${t("author")} ${esc(S.author)}</div>
      <div class="tags">${t((G.det || "det_") + "tags").split("|").map((x) => `<span>${esc(x)}</span>`).join("")}</div>
      <p class="hk">${esc(t((G.det || "det_") + "hook"))}</p><p>${esc(t((G.det || "det_") + "syn"))}</p><p style="font-size:13.5px;color:#f0d39b">${esc(t((G.det || "det_") + "play"))}</p>
      <button class="go">▶ ${t("play")}</button></div></div>`;
    document.body.appendChild(d); requestAnimationFrame(() => d.classList.add("on"));
    const close = () => { d.classList.remove("on"); setTimeout(() => d.remove(), 260); };
    d.onclick = (e) => { if (e.target === d) close(); };
    d.querySelector(".x").onclick = close;
    d.querySelector(".go").onclick = () => { haptic(); close(); open(); };
  }
  function mountLauncher() {
    const root = document.getElementById("game-root"); if (!root) return;
    let g = root.querySelector(".ef-games"), fresh = !g;
    if (fresh) { g = document.createElement("div"); g.className = "ef-games"; }
    const b = document.createElement("div"); b.className = "ef-tile" + (G.theme ? " ef-th-" + G.theme : ""); b.setAttribute("role", "button");
    b.style.backgroundImage = `url("${A}bg/${G.icon || "icon_eternal_flower"}.webp")`;
    g.appendChild(b); launchBtn = b; paintLauncher();
    b.onclick = () => { haptic(); open(); };
    if (fresh) root.appendChild(g);
    injectCss();
  }

  window.addEventListener("ef-lang", (e) => { const d = e.detail || {}; if (d.from === (G.g || "ef") || d.l === LANG || !STORIES[d.l]) return; P.settings.lang = d.l; pickLang(d.l); save(); paintLauncher(); });
  if (MAIN) window.CityVN = { open, close }; else (window.CityVNGames = window.CityVNGames || {})[G.g] = { open, close };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountLauncher); else mountLauncher();
  const sp = new URLSearchParams(location.search).get("vn"), stp = tg?.initDataUnsafe?.start_param;
  if (MAIN ? (sp === "1" || stp === "vn") : (sp === G.g || stp === G.g)) setTimeout(open, 300);
}
VNBOOT();
(window.VN_EXTRA_GAMES || []).forEach((g) => { try { VNBOOT(g); } catch (e) { console.error(e); } });
