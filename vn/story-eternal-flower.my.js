/* =====================================================================
   Eternal Flower — Season 1 (Perth & Santa) · Author: Aura
   Burmese (မြန်မာ) version. Players switch language in Settings. Keep the same structure as the English file.

   HOW TO EDIT
   - Every line is one object. Short helpers:
       N("text")               narration
       T("text")               inner thought (italic)
       L("perth","text")       a character speaks
   - Extra fields you can add to any line (all optional):
       bg:"sunset_garden"      change background  (assets/vn/bg/<name>.webp)
       cg:"cg_eternal_flower"  show a full-screen CG (null to hide); also unlocks it in Gallery
       show:{perth:"left", santa:"right"}   show / move characters (left | center | right)
       hide:["soldier"]        hide characters ("all" hides everybody)
       bgm:"music/xxx.mp3"     background music (loops). bgm:null stops it
       sfx:"sfx/xxx.mp3"       one sound effect
       voice:"voice/xxx.mp3"   voice line for this line
       video:"video/xxx.mp4"   play a video full-screen first (tap to skip)
       petal:true              a hidden Eternal Flower petal appears on this line
       love:+1                 add affection
   - Choices:   C("question", [ {t:"option", love:2, flag:"x", lines:[...]} , ... ])
   - Conditions:{ if:"flag", lines:[...] }   { ifLove:8, lines:[...], else:[...] }
   - All media paths are relative to assets/vn/. A missing file is skipped silently,
     so you can add music / voice / video files any time.
   ===================================================================== */
(function () {
  const N = (t, o) => ({ n: t, ...o });
  const T = (t, o) => ({ n: t, think: true, ...o });
  const L = (c, t, o) => ({ c, t, ...o });
  const C = (q, opts) => ({ q, choice: opts });

  (window.VN_STORIES = window.VN_STORIES || {}).my = {
    lang: "my", langName: "မြန်မာ",
    id: "eternal-flower",
    title: "Eternal Flower",
    subtitle: "Perth & Santa · Season 1",
    author: "Aura",
    cover: "cg_eternal_flower",
    unlockCoins: 30,              // City Coins to unlock a locked scene (or watch 1 ad)
    loveMax: 10,
    trueLove: 8,                  // affection needed for the special ending moment

    chars: {
      perth:     { name: "Perth",      img: "char/perth.webp",     color: "#f0d39b" },
      santa:     { name: "Santa",      img: "char/santa.webp",     color: "#9cc4ff" },
      brother:   { name: "အကိုကြီး",    img: "char/brother.webp",   color: "#e79a8a" },
      secretary: { name: "အတွင်းရေးမှူး", img: "char/secretary.webp", color: "#b9c7d8" },
      soldier:   { name: "စစ်သား",      img: "char/soldier.webp",   color: "#ffb36b" },
      darkenval: { name: "Darkenval ဘုရင်", img: "char/darkenval.webp", color: "#e0566b" },
    },

    cgs: [
      { id: "cg_eternal_flower", name: "Eternal Flower" },
      { id: "balcony", name: "Sukumpantanasam နန်းတော်" },
      { id: "oudompoch_garden", name: "Oudompoch ဥယျာဉ်" },
      { id: "hall", name: "မဟာမိတ်ပွဲ" },
      { id: "sunset_garden", name: "ညနေခင်း ဥယျာဉ်" },
      { id: "war", name: "Darkenval" },
      { id: "cg_hug", name: "ရင်ခွင်" },
      { id: "cg_promise", name: "လရောင်အောက်က ကတိ" },
      { id: "balcony_night", name: "ညဘက် နန်းတော် balcony" },
      { id: "border_field", name: "နယ်စပ်တောပြင်" },
      { id: "cg_kiss", name: "ပထမဆုံး အနမ်း" },
    ],

    chapters: [
      { id: "ep1", title: "အပိုင်း ၁", name: "Eternal Flower", scenes: ["s1", "s2", "s3", "s4", "s5", "s6"] },
      { id: "ep2", title: "အပိုင်း ၂", name: "Darkenval စစ်ပွဲ", scenes: ["e2s1", "e2s2", "e2s3", "e2s4"] },
      { id: "ep3", title: "အပိုင်း ၃", name: "မကြာမီ...", soon: true },
    ],

    scenes: {
      /* ---------------- Scene 1 ---------------- */
      s1: {
        title: "ဘုရင်အသစ်", free: true, bg: "balcony", bgm: "music/palace_morning.mp3",
        lines: [
          N("မိုးတိမ်တွေ ဖုံးလွှမ်းနေတဲ့ မနက်ခင်းတစ်ခု။", { video: "video/opening.mp4" }),
          N("Sukumpantanasam Kingdom ရဲ့ နန်းတော်ကြီးက နေရောင်အလင်းထဲမှာ တောက်ပနေတယ်။"),
          N("ဘုရင်အသစ်တစ်ပါး... နာမည်က Perth Thanapon Sukumpantanasam။", { show: { perth: "center" } }),
          N("သူက လူငယ်ဘုရင်ဖြစ်ပေမဲ့ တိုင်းပြည်ကို ဉာဏ်ပညာနဲ့ အုပ်ချုပ်နိုင်တဲ့သူ။"),
          N("နန်းတော်ရဲ့ balcony မှာ ရပ်နေတဲ့ Perth ကို သူ့အကိုကြီးက နီးလာခဲ့တယ်။", { show: { perth: "left", brother: "right" } }),
          L("brother", "Perth... မင်းအခု ဘုရင်ဖြစ်ပြီ။ မိဖုရားတစ်ပါးလည်း ရှာသင့်ပြီ။"),
          N("Perth က တိတ်တိတ်လေး ပြုံးလိုက်တယ်။"),
          L("perth", "အကို... မိဖုရားဆိုတာ အလှတရားတစ်ခုတည်းနဲ့ မဟုတ်ဘူး။ ငါ့နဲ့အတူ တိုင်းပြည်ကို ကာကွယ်နိုင်တဲ့သူ ဖြစ်ရမယ်။"),
          N("အကိုကြီးက ခေါင်းညိတ်လိုက်တယ်။"),
          L("brother", "ဒါဆိုရင် မင်းကို တွေ့စေချင်တဲ့ kingdom တစ်ခု ရှိတယ်... Oudompoch Kingdom."),
          N("Perth ရဲ့ မျက်လုံးတွေ နည်းနည်း တောက်လာတယ်။", { petal: true }),
          L("perth", "သူတို့ဘုရင်... Santa Pongsapak Oudompoch... ဟုတ်လား?"),
          L("brother", "ဟုတ်တယ်။ သူက မင်းလိုပဲ လူငယ်ဘုရင်။ စစ်ပွဲတွေမှာလည်း တော်တယ်။ ပြီးတော့... လူတွေကို အရမ်းချစ်တယ်။"),
          N("Perth က လေထဲကို ကြည့်လိုက်တယ်။"),
          L("perth", "အဲ့လို လူတစ်ယောက်ကို တွေ့ချင်တယ်..."),
          C("Perth ဘာလုပ်မလဲ?", [
            { t: "✍️ ဖိတ်စာကို ကိုယ်တိုင် ရေးမယ်", love: 2, flag: "letter_self", lines: [
              L("perth", "ဖိတ်စာကို ငါကိုယ်တိုင် ရေးမယ်။"),
              L("brother", "ကိုယ်တိုင်ရေးမှာလား... မင်း တကယ် စိတ်ဝင်စားနေပြီပဲ။"),
              L("perth", "...အကိုကလည်း။"),
            ] },
            { t: "📜 အကိုကို စီစဉ်ခိုင်းမယ်", love: 1, lines: [
              L("perth", "အကို... ဖိတ်စာကို စီစဉ်ပေးပါလား။"),
              L("brother", "ကောင်းပြီ။ ငါကိုယ်တိုင် စီစဉ်ပေးမယ်။"),
            ] },
          ]),
        ],
      },

      /* ---------------- Scene 2 ---------------- */
      s2: {
        title: "Oudompoch ဆီက ဘုရင်", free: true, bg: "oudompoch_garden", bgm: "music/garden_day.mp3",
        lines: [
          N("အချိန်နည်းနည်းကြာပြီး... Oudompoch Kingdom ရဲ့ နန်းတော်။", { hide: "all" }),
          N("Santa Pongsapak Oudompoch က နန်းတော်ဥယျာဉ်ထဲမှာ လမ်းလျှောက်နေတယ်။", { show: { santa: "center" } }),
          N("သူ့အတွင်းရေးမှူးက အလျင်အမြန် ပြေးလာတယ်။", { show: { santa: "left", secretary: "right" }, sfx: "sfx/footsteps.mp3" }),
          L("secretary", "ဘုရင်... Sukumpantanasam Kingdom က ဖိတ်စာ ပို့ထားပါတယ်။"),
          L("santa", "ဘာအတွက်လဲ?"),
          L("secretary", "မိတ်ဖက်မဟာမိတ် ဆွေးနွေးပွဲ... ပြီးတော့... မိဖုရား ရွေးချယ်မှုအတွက်လည်း ဖြစ်နိုင်ပါတယ်။"),
          N("Santa က တိတ်တိတ်လေး ပြုံးလိုက်တယ်။"),
          L("santa", "Perth Thanapon... ဆိုတဲ့ ဘုရင်လား?"),
          L("secretary", "ဟုတ်ပါတယ်။"),
          { if: "letter_self", lines: [
            L("secretary", "ဖိတ်စာကိုလည်း ဘုရင် Perth ကိုယ်တိုင် လက်ရေးနဲ့ ရေးထားတာပါ။"),
            L("santa", "...ကိုယ်တိုင်လား။"),
          ] },
          N("Santa ရဲ့ မျက်လုံးတွေထဲမှာ စိတ်ဝင်စားမှုတစ်ခု တောက်လာတယ်။", { petal: true }),
          L("santa", "အဲ့ဒါဆို သွားကြမယ်..."),
          C("Santa ဘာလက်ဆောင် ယူသွားမလဲ?", [
            { t: "🌸 ဥယျာဉ်ထဲက ကြာပန်းတစ်ပွင့်", love: 2, flag: "gift_lotus", lines: [
              L("santa", "ဓားတွေ ရွှေတွေ သူ့မှာ အများကြီး ရှိမှာပဲ... ဒီကြာပန်းလေးကမှ ငါ့နိုင်ငံရဲ့ နှလုံးသားပဲ။"),
              L("secretary", "ဘုရင်... ပြုံးနေတယ်နော်။"),
            ] },
            { t: "⚔️ Oudompoch ရဲ့ ငွေရောင်ဓား", love: 1, flag: "gift_sword", lines: [
              L("santa", "ဘုရင်တစ်ပါးအတွက် အကောင်းဆုံးလက်ဆောင်က တိုင်းပြည်ကို ကာကွယ်မယ့် ဓားပဲ။"),
            ] },
          ]),
        ],
      },

      /* ---------------- Scene 3 ---------------- */
      s3: {
        title: "ပထမဆုံး ဆုံတွေ့ခြင်း", bg: "hall", bgm: "music/banquet.mp3",
        lines: [
          N("နှစ်ပတ်အကြာ...", { hide: "all" }),
          N("Sukumpantanasam နန်းတော်မှာ မဟာမိတ်ပွဲကြီး ကျင်းပနေတယ်။", { show: { perth: "left" } }),
          N("အဲဒီအချိန်မှာ... နန်းတော်တံခါးကြီး ဖွင့်လိုက်တယ်။", { sfx: "sfx/door.mp3" }),
          N("Oudompoch Kingdom ရဲ့ ဘုရင် Santa Pongsapak Oudompoch ဝင်လာတယ်။", { show: { santa: "right" } }),
          N("Perth ရဲ့ မျက်လုံးတွေ အဲဒီခဏမှာပဲ Santa ဆီကို တိုက်ရိုက် ရောက်သွားတယ်။"),
          N("အချိန်တစ်ခဏလောက် တိတ်ဆိတ်သွားတယ်။ Santa ကလည်း Perth ကို ကြည့်နေတယ်။"),
          N("နှစ်ယောက်စလုံးရဲ့ အတွေးထဲမှာ တစ်ခုတည်းပဲ..."),
          T("“ငါ... ဒီလူကို အရင်တုန်းက တွေ့ဖူးသလိုပဲ...”", { petal: true }),
          C("Perth ဘယ်လို ကြိုဆိုမလဲ?", [
            { t: "👑 ကိုယ်တိုင် ဆင်းကြိုမယ်", love: 2, lines: [
              N("Perth က ပလ္လင်ရှေ့ကနေ ဆင်းလာပြီး Santa ဆီ ကိုယ်တိုင် လျှောက်သွားတယ်။ ပွဲတော်ထဲက လူတွေ တီးတိုး ပြောကုန်ကြတယ်။"),
            ] },
            { t: "🙏 ပလ္လင်ရှေ့က စောင့်ကြိုမယ်", love: 1, lines: [
              N("Perth က ပလ္လင်ရှေ့မှာ မတ်မတ်ရပ်ပြီး စောင့်နေတယ်။ Santa ရောက်လာတော့မှ ခြေလှမ်းတစ်လှမ်း ရှေ့တိုးလိုက်တယ်။"),
            ] },
          ]),
          N("Perth က နီးလာပြီး လက်ဆွဲလိုက်တယ်။"),
          L("perth", "Sukumpantanasam Kingdom ကနေ ကြိုဆိုပါတယ် ဘုရင် Santa Pongsapak."),
          N("Santa က ပြုံးလိုက်တယ်။"),
          L("santa", "ကျေးဇူး လှိုက်လှဲစွာ တင်ရှိပါတယ်... ဘုရင် Perth Thanapon."),
          { if: "gift_lotus", lines: [
            N("Santa က ကြာပန်းလေးတစ်ပွင့်ကို Perth လက်ထဲ ထည့်ပေးလိုက်တယ်။", { love: 1 }),
            L("perth", "ကြာပန်း...?"),
            L("santa", "ကျွန်တော့်နိုင်ငံရဲ့ နှလုံးသားပါ။"),
          ] },
          { if: "gift_sword", lines: [
            N("Santa ရဲ့ အတွင်းရေးမှူးက ငွေရောင်ဓားတစ်လက်ကို ဆက်သလိုက်တယ်။"),
            L("perth", "လှလိုက်တာ... တိုင်းပြည်ကို ကာကွယ်ဖို့ ဓားပေါ့။"),
            L("santa", "ဘုရင်နဲ့ အတူ ကာကွယ်ဖို့ပါ။"),
          ] },
          N("Perth က တိတ်တိတ်လေး ပြောလိုက်တယ်။"),
          L("perth", "Perth လို့ပဲ ခေါ်ပါ..."),
          N("Santa ရဲ့ နှလုံးခုန်သံ နည်းနည်း မြန်လာတယ်။"),
          L("santa", "ဒါဆို... Santa လို့ပဲ ခေါ်ပါ..."),
          N("အဲ့ဒီနေ့မှာပဲ နှစ်နိုင်ငံ ဘုရင်နှစ်ပါးရဲ့ ကံကြမ္မာ စတင် ချိတ်ဆက်သွားခဲ့တယ်။"),
        ],
      },

      /* ---------------- Scene 4 ---------------- */
      s4: {
        title: "Eternal Flower", bg: "sunset_garden", bgm: "music/sunset_love.mp3",
        lines: [
          N("Sukumpantanasam နန်းတော်ကြီးရဲ့ ညနေခင်း။", { hide: "all" }),
          N("နေရောင်က နန်းတော်ရဲ့ ရွှေရောင်ခုံးကြီးတွေကို ထိပြီး အလင်းရောင် ပေါ်နေတယ်။"),
          N("Perth Thanapon Sukumpantanasam က ဥယျာဉ်ထဲမှာ ရပ်နေတယ်။", { show: { perth: "center" } }),
          T("“Santa...”"),
          N("အဲဒီအချိန်မှာ အခြားဘက်က လှမ်းလာတဲ့ အသံတစ်ခု။"),
          { c: "santa", t: "ဘုရင် Perth?", offstage: true },
          N("Perth လှည့်ကြည့်လိုက်တယ်။ Santa Pongsapak Oudompoch။", { show: { perth: "left", santa: "right" } }),
          N("အလင်းထဲမှာ ရပ်နေတဲ့ Santa ကို မြင်တဲ့အချိန် Perth ရဲ့ နှလုံးခုန်သံ တစ်ချက်လောက် ပိုမြန်သွားတယ်။", { petal: true }),
          N("Perth ပြုံးလိုက်တယ်။"),
          L("perth", "Santa... ညနေခင်းမှာ ဥယျာဉ်ထဲ လမ်းလျှောက်ရတာ ကြိုက်လား?"),
          N("Santa နည်းနည်း နီးလာတယ်။"),
          L("santa", "ဟုတ်ပါတယ်... အထူးသဖြင့် ဒီလို တိတ်ဆိတ်တဲ့ နေရာတွေကို။"),
          N("Perth က ပန်းပင်တစ်ပင်ဘေးမှာ ရပ်လိုက်တယ်။"),
          L("perth", "ဒီပန်းပင်ကို သိလား?"),
          N("Santa က ခေါင်းခါလိုက်တယ်။"),
          L("santa", "မသိဘူး..."),
          N("Perth လက်နဲ့ နူးညံ့စွာ ထိလိုက်တယ်။", { cg: "cg_eternal_flower", sfx: "sfx/sparkle.mp3" }),
          L("perth", "ဒီပန်းကို Sukumpantanasam မှာ 'Eternal Flower' လို့ ခေါ်တယ်။"),
          L("santa", "ဘာကြောင့်လဲ?"),
          N("Perth မျက်လုံးတွေ နူးညံ့သွားတယ်။"),
          L("perth", "ဒါက အဆုံးမရှိတဲ့ ချစ်ခြင်းမေတ္တာကို ကိုယ်စားပြုတယ်။"),
          N("Santa တိတ်တိတ်လေး ပြုံးလိုက်တယ်။", { cg: null }),
          L("santa", "ဘုရင်တစ်ပါးက ဒီလို romantic ဖြစ်တာ မထင်ခဲ့ဘူး..."),
          N("Perth ရယ်လိုက်တယ်။"),
          L("perth", "ဒါဆို Santa က ဘုရင်တစ်ပါး romantic မဖြစ်နိုင်ဘူးလို့ ထင်လား?"),
          N("Santa မျက်လုံးတွေက Perth ကို တည့်တည့် ကြည့်နေတယ်။"),
          L("santa", "မဟုတ်ဘူး... အမှန်တော့..."),
          N("Perth နည်းနည်း နီးလာတယ်။"),
          L("perth", "ဘာလဲ?"),
          N("Santa လေကို တစ်ချက် ရှိုက်လိုက်တယ်။"),
          L("santa", "Perth က မထင်မှတ်ထားတဲ့ လူမျိုး..."),
          N("Perth တိတ်တိတ်လေး ပြောလိုက်တယ်။"),
          L("perth", "ကောင်းတဲ့အနေနဲ့လား... မကောင်းတဲ့အနေနဲ့လား?"),
          N("Santa ရယ်လိုက်တယ်။"),
          L("santa", "ကောင်းတဲ့အနေနဲ့ပေါ့..."),
        ],
      },

      /* ---------------- Scene 5 ---------------- */
      s5: {
        title: "အထီးကျန်သော ဘုရင်များ", bg: "sunset_garden", bgm: "music/sunset_love.mp3",
        lines: [
          N("တစ်ခဏလောက် တိတ်ဆိတ်သွားတယ်။", { show: { perth: "left", santa: "right" } }),
          N("နေရောင်က နှစ်ယောက်ကြားမှာ အလင်းတန်းတစ်ခုလို ကျနေတယ်။", { petal: true }),
          L("perth", "Santa..."),
          L("santa", "ဟုတ်?"),
          L("perth", "မင်း... ဘုရင်ဖြစ်ရတာ ဘယ်လို ခံစားရလဲ?"),
          N("Santa အနည်းငယ် စဉ်းစားလိုက်တယ်။"),
          L("santa", "တစ်ခါတလေ အထီးကျန်တယ်..."),
          C("Perth ဘယ်လို တုံ့ပြန်မလဲ?", [
            { t: "🤝 Santa ရဲ့ လက်ကို ညင်ညင်သာသာ ကိုင်မယ်", love: 3, flag: "held_hand", lines: [
              N("Perth က Santa ရဲ့ လက်ကို ညင်ညင်သာသာ ကိုင်လိုက်တယ်။ Santa ရဲ့ လက်ချောင်းတွေ ခဏ တောင့်သွားပေမဲ့... မရုန်းဘူး။"),
            ] },
            { t: "🌅 စကားမပြောဘဲ ဘေးမှာ ရပ်ပေးမယ်", love: 2, lines: [
              N("Perth က ဘာမှ မပြောဘဲ Santa ဘေးမှာ ပုခုံးချင်း ထိလုနီးပါး ရပ်ပေးနေတယ်။"),
            ] },
          ]),
          N("Perth ရဲ့ မျက်လုံးတွေ နူးညံ့သွားတယ်။"),
          L("perth", "ကိုယ်လည်း အတူတူပဲ..."),
          N("Santa အံ့သြသွားတယ်။"),
          L("santa", "ဘုရင့်လို အားကြီးတဲ့ ဘုရင်ကလား?"),
          N("Perth နူးညံ့စွာ ပြောလိုက်တယ်။"),
          L("perth", "ဘုရင်ဆိုတာ လူတွေကို ကာကွယ်ရတယ်... ဒါပေမဲ့ တစ်ခါတလေ... ကိုယ့်ကိုယ်ကိုယ်တိုင်ကို ကာကွယ်မယ့်သူ မရှိဘူး..."),
          N("Santa တိတ်တိတ်လေး Perth ကို ကြည့်နေတယ်။ ပြီးတော့ တဖြည်းဖြည်း ပြောလိုက်တယ်။"),
          L("santa", "အခုတော့ ရှိပြီထင်တယ်..."),
          L("perth", "ဘယ်သူလဲ?"),
          N("Santa ပြုံးလိုက်တယ်။"),
          L("santa", "ဘုရင်ပဲလေ..."),
          N("Perth ရဲ့ နှလုံးခုန်သံ တစ်ချက်လောက် လုံးဝ မြန်သွားတယ်။"),
          L("perth", "Santa..."),
          N("Perth ဟာ သတိမထားမိခင်မှာပဲ Santa ကို သူ့ရင်ခွင်ထဲ ဆွဲဖက်လိုက်မိတယ်။", { cg: "cg_hug", sfx: "sfx/sparkle.mp3" }),
          L("santa", "...Perth?"),
          L("perth", "ခဏလေးပဲ... ဒီအတိုင်းလေး နေပါရစေ။"),
          N("Santa ရဲ့ လက်တွေကလည်း Perth ရဲ့ ကျောပြင်ကို ဖြည်းဖြည်းချင်း ပြန်သိုင်းဖက်လိုက်တယ်။", { love: 1 }),
          N("အဲဒီအချိန်မှာ အမြန် ပြေးလာတဲ့ စစ်သားတစ်ယောက်။", { cg: null, sfx: "sfx/footsteps.mp3", show: { soldier: "center" } }),
          L("soldier", "ဘုရင် Perth!"),
        ],
      },

      /* ---------------- Scene 6 ---------------- */
      s6: {
        title: "စစ်ပွဲ လာတော့မယ်", bg: "sunset_garden", bgm: "music/tension.mp3",
        lines: [
          N("Perth လှည့်ကြည့်လိုက်တယ်။", { show: { perth: "left", soldier: "center", santa: "right" } }),
          L("perth", "ဘာဖြစ်လဲ?"),
          L("soldier", "အရေးပေါ် သတင်း ရှိပါတယ်!"),
          N("Perth မျက်နှာ တင်းသွားတယ်။"),
          L("perth", "ပြော..."),
          N("စစ်သားက အသံလျော့ပြီး ပြောလိုက်တယ်။"),
          L("soldier", "မြောက်ဘက်က kingdom တစ်ခု... စစ်တပ် စုဆောင်းနေပါတယ်..."),
          L("santa", "ဘယ် kingdom လဲ?"),
          N("စစ်သားက တုံ့ဆိုင်းပြီး ပြောလိုက်တယ်။"),
          L("soldier", "Darkenval Kingdom...", { bg: "war", sfx: "sfx/thunder.mp3" }),
          N("Perth ရဲ့ မျက်လုံးတွေ ချက်ချင်း အေးသွားတယ်။ Santa လည်း တိတ်သွားတယ်။", { petal: true }),
          L("perth", "စစ်ပွဲ... လာတော့မယ်...", { hide: ["soldier"] }),
          N("Santa Perth ဘေးမှာ ရပ်လိုက်တယ်။"),
          L("santa", "ဒါဆို... ငါတို့ အတူတူ ရင်ဆိုင်ကြမယ်..."),
          N("Perth Santa ကို ကြည့်လိုက်တယ်။"),
          L("perth", "မင်းနဲ့အတူဆိုရင်... ဘယ်စစ်ပွဲမဆို ကြောက်စရာ မလိုဘူး..."),
          { ifLove: 8, flagOn: "true_heart", lines: [
            N("Santa ရဲ့ လက်က Perth ရဲ့ လက်ကို ရှာပြီး တင်းတင်း ဆုပ်ကိုင်လိုက်တယ်။", { sfx: "sfx/sparkle.mp3" }),
            L("santa", "ကတိပဲ... Perth။"),
            L("perth", "ကတိပါ... Santa။"),
          ] },
          N("Santa က Perth ကို မော့ကြည့်လိုက်တဲ့အခါ ကမ္ဘာကြီးတစ်ခုလုံး တိတ်ဆိတ်သွားသလိုပဲ။", { bgm: "music/kiss.mp3" }),
          N("Eternal Flower အောက်မှာ Perth က အနားတိုးကပ်လာပြီး... နှုတ်ခမ်းချင်း ထိတွေ့သွားကြတယ်။", { video: "video/kiss.mp4", cg: "cg_kiss", sfx: "sfx/sparkle.mp3" }),
          T("“ဒါပဲပေါ့... ဘယ်တော့မှ မဆုံးနိုင်တဲ့ အချစ်ဆိုတာ...”"),
          L("santa", "ကိုယ့်ကို မလွှတ်လိုက်နဲ့နော်... Perth။"),
          L("perth", "ဘယ်တော့မှ မလွှတ်ဘူး... Santa။"),
          N("ညနေခင်းလေ တစ်ချက် ဖြတ်သွားတယ်။", { cg: null, bgm: "music/tension.mp3" }),
          N("အဲဒီလေထဲမှာ... နှစ်နိုင်ငံ ဘုရင်နှစ်ပါးရဲ့ ကံကြမ္မာက တဖြည်းဖြည်း ချိတ်ဆက်သွားနေခဲ့တယ်။"),
          N("ဒါပေမဲ့... သူတို့ မသိသေးတာ တစ်ခု ရှိတယ်။"),
          N("အဲ့ဒီစစ်ပွဲက... သူတို့ဘဝကို ထာဝရ ပြောင်းလဲစေမယ့် စစ်ပွဲ ဖြစ်နေတယ်။"),
          { end: "ep1" },
        ],
      },

      /* ---------------- Episode 2 · Scene 1 ---------------- */
      e2s1: {
        title: "လမင်းအောက်က ကတိ", free: true, bg: "balcony_night", bgm: "music/title.mp3",
        lines: [
          N("ညအခါ...", { hide: "all" }),
          N("Sukumpantanasam နန်းတော်ကြီးတစ်ခုလုံးက မီးအလင်းတွေနဲ့ တောက်ပနေတယ်။"),
          N("နန်းတော်အပေါ်ထပ် balcony မှာ Perth Thanapon Sukumpantanasam တစ်ယောက်တည်း ရပ်နေတယ်။", { show: {"perth": "center"} }),
          N("လေတိုက်သံနဲ့ အဝေးက ရဲတိုက်တံခါးတွေက အသံနည်းနည်းထွက်နေတယ်။"),
          N("Perth ရဲ့အတွေးတွေက စစ်ပွဲအကြောင်းပဲ။"),
          L("perth", "Darkenval..."),
          N("အဲဒီအချိန်မှာ နောက်ကနေ အသံတစ်ခု။"),
          L("santa", "Perth...", { offstage: true }),
          N("Perth လှည့်ကြည့်လိုက်တယ်။"),
          N("Santa Pongsapak Oudompoch။", { show: {"perth": "left", "santa": "right"} }),
          N("သူက အလင်းနည်းနည်းထဲမှာ ရပ်နေတယ်။"),
          L("perth", "မအိပ်သေးဘူးလား Santa?"),
          N("Santa နီးလာပြီး balcony ရဲ့ အစွန်းဘေးမှာ ရပ်လိုက်တယ်။"),
          L("santa", "မအိပ်နိုင်ဘူး..."),
          N("Perth မျက်လုံးနည်းနည်း နူးညံ့သွားတယ်။"),
          L("perth", "စစ်ပွဲကြောင့်လား?"),
          L("santa", "ဟုတ်တယ်... ဒါပေမဲ့..."),
          L("perth", "ဒါပေမဲ့ ဘာလဲ?"),
          N("Santa Perth ကို တည့်တည့်ကြည့်လိုက်တယ်။"),
          L("santa", "မင်းအတွက်လည်း စိုးရိမ်တယ်..."),
          L("perth", "ငါ့အတွက်?"),
          L("santa", "မင်းက ဘုရင်တစ်ပါး... မင်းကို အန္တရာယ်ဖြစ်တာ မမြင်ချင်ဘူး..."),
          C("Perth ဘာလုပ်မလဲ?", [
            { t: "🤍 Santa ရဲ့ မျက်လုံးပေါ်က ဆံပင်လေးကို ဖယ်ပေးမယ်", love: 2, flag: "brush_hair", lines: [
              N("Perth က Santa ရဲ့ မျက်လုံးပေါ်က ဆံပင်တစ်ချောင်းကို ဖြည်းဖြည်းလေး ဖယ်ပေးလိုက်တယ်။ Santa မရှောင်ဘူး။"),
            ] },
            { t: "🌙 လမင်းကို မော့ကြည့်ပြီး ပြုံးမယ်", love: 1, lines: [
              N("Perth လမင်းကို မော့ကြည့်ပြီး ပြုံးလိုက်တယ်။ Santa ရဲ့ စကားက အေးတဲ့ညကို နွေးထွေးသွားစေသလိုပဲ။"),
            ] },
          ]),
          N("Perth တိတ်သွားတယ်။"),
          N("လေတိုက်သံနဲ့ သူတို့နှစ်ယောက်ရဲ့အသက်ရှူသံပဲ ကျန်နေတယ်။"),
          N("Perth နည်းနည်းနီးလာတယ်။", { show: {"perth": "left", "santa": "right"} }),
          L("perth", "Santa..."),
          L("santa", "ဟုတ်?"),
          L("perth", "မင်းနဲ့တွေ့ပြီးကတည်းက... ငါ့ဘဝက ပြောင်းသွားသလိုပဲ..."),
          N("Santa မျက်လုံးကြီးသွားတယ်။"),
          L("santa", "ဘာလို့လဲ?"),
          N("Perth ပြုံးနည်းနည်းပြုံးလိုက်တယ်။"),
          L("perth", "မင်းနဲ့စကားပြောတိုင်း... ငါ ဘုရင်မဟုတ်တော့သလိုပဲ..."),
          L("santa", "ဒါဆို ဘာဖြစ်သွားလဲ?"),
          L("perth", "လူတစ်ယောက်ပဲ..."),
          N("Santa ရဲ့နှလုံးခုန်သံ အနည်းငယ်မြန်လာတယ်။", { love: 1 }),
          L("santa", "Perth..."),
          N("Perth လက်တစ်ဖက်ကို railing ပေါ်တင်ထားတယ်။"),
          L("perth", "Santa... ငါ မင်းကို မေးချင်တာတစ်ခုရှိတယ်..."),
          N("Santa နည်းနည်း nervous ဖြစ်သွားတယ်။"),
          L("santa", "ဘာလဲ?"),
          L("perth", "ဒီစစ်ပွဲပြီးရင်... မင်း Sukumpantanasam မှာ ဆက်နေမလား?"),
          L("santa", "အဲဒါ ဘာအဓိပ္ပါယ်လဲ?"),
          L("perth", "ငါ့ဘေးမှာနေ..."),
          N("Santa ရဲ့မျက်နှာနည်းနည်း ပူလာတယ်။"),
          L("perth", "တိုင်းပြည်တွေ မဟုတ်ဘူး... ဘုရင်တွေ မဟုတ်ဘူး..."),
          N("သူ့အသံက တိတ်တိတ်လေးဖြစ်လာတယ်။"),
          L("perth", "ငါတို့... လူနှစ်ယောက်အနေနဲ့ပဲ..."),
          N("Santa တိတ်သွားတယ်။ လေတိုက်သံနဲ့ လမင်းအလင်းက သူတို့ကြားမှာ တိတ်ဆိတ်နေတယ်။"),
          L("santa", "Perth..."),
          L("perth", "ဟုတ်?"),
          L("santa", "ဒီစစ်ပွဲပြီးရင်..."),
          N("Perth စိတ်ထဲမှာ အနည်းငယ်တင်းသွားတယ်။"),
          L("santa", "ငါ မင်းဘေးမှာနေမယ်...", { love: 1 }),
          N("Perth ရဲ့မျက်လုံးတွေ တောက်လာတယ်။"),
          L("perth", "တကယ်လား?"),
          L("santa", "တကယ်..."),
          L("perth", "ဒါဆို... promise?"),
          N("Santa လက်ကို ရှေ့ထုတ်လိုက်တယ်။"),
          L("santa", "Promise..."),
          N("Perth သူ့လက်ကို ဆုပ်ကိုင်လိုက်တယ်။", { cg: "cg_promise", sfx: "sfx/sparkle.mp3" }),
          N("နှစ်ယောက်ရဲ့လက်တွေ နူးညံ့စွာ ဆက်သွားတယ်။"),
          { ifEver: "gift_lotus", lines: [
            N("Perth က Santa ပေးခဲ့တဲ့ ကြာပန်းလေးကို သတိရလိုက်တယ်။ သူ့စာကြည့်ခန်းထဲက ဖလားလေးထဲမှာ အခုထိ ပွင့်နေတုန်းပဲ။"),
          ] },
          { ifEver: "gift_sword", lines: [
            N("Perth က Santa ပေးခဲ့တဲ့ ငွေဓားကို တွေးမိတယ်။ \"မင်းနဲ့အတူ ကာကွယ်ဖို့\""),
          ] },
          { ifEver: "true_heart", lines: [
            L("santa", "အဲဒီညကလိုပဲ... မင်းလက်ကို ငါ အခုထိ မှတ်မိနေတုန်းပဲ။"),
            L("perth", "ငါလည်း..."),
          ] },
        ],
      },

      /* ---------------- Episode 2 · Scene 2 ---------------- */
      e2s2: {
        title: "စစ်ခေါင်းလောင်း", bg: "balcony_night", bgm: "music/tension.mp3",
        lines: [
          N("ဒါပေမဲ့...", { show: {"perth": "left", "santa": "right"} }),
          N("အဲဒီအချိန်မှာ..."),
          N("အဝေးက စစ်ခေါင်းလောင်းသံကြီး တစ်ခု။", { sfx: "sfx/thunder.mp3" }),
          N("\"BOOM-\""),
          N("နန်းတော်တစ်ခုလုံး လှုပ်သွားတယ်။"),
          L("perth", "စစ်ခေါင်းလောင်း..."),
          N("စစ်သားတစ်ယောက် အလျင်အမြန် ပြေးလာတယ်။", { sfx: "sfx/footsteps.mp3", show: {"soldier": "center"} }),
          L("soldier", "ဘုရင် Perth!"),
          L("perth", "ဘာဖြစ်လဲ?!"),
          L("soldier", "Darkenval Kingdom ရဲ့ စစ်တပ်... နယ်စပ်ကို ရောက်လာပါပြီ!"),
          N("Santa Perth ဘေးမှာ တည်ငြိမ်စွာ ရပ်လိုက်တယ်။"),
          N("Perth Santa ကို ကြည့်လိုက်တယ်။"),
          L("perth", "Santa..."),
          L("santa", "ငါ မင်းဘေးမှာရှိတယ်..."),
          N("Perth မျက်လုံးတွေ တင်းလာတယ်။"),
          L("perth", "ဒါဆို..."),
          N("သူ စစ်သားကို ကြည့်လိုက်တယ်။"),
          L("perth", "စစ်တပ်ကို ပြင်ဆင်လိုက်!"),
          L("soldier", "ဟုတ်ကဲ့ ဘုရင်!"),
          N("Perth Santa ကို နောက်တစ်ကြိမ် ကြည့်လိုက်တယ်။", { hide: ["soldier"] }),
          L("perth", "ဒီစစ်ပွဲ..."),
          L("santa", "ငါတို့ အတူတူ အနိုင်ယူမယ်..."),
          N("လမင်းအလင်းအောက်မှာ ဘုရင်နှစ်ပါးက စစ်ပွဲတစ်ခုကို ရင်ဆိုင်ဖို့ အတူတူ ရပ်နေခဲ့ကြတယ်။"),
          N("ဒါပေမဲ့..."),
          N("သူတို့မသိသေးတာက-"),
          N("ဒီစစ်ပွဲက သူတို့ကို ထာဝရခွဲပေးမယ့် စစ်ပွဲ ဖြစ်နေတယ်။"),
        ],
      },

      /* ---------------- Episode 2 · Scene 3 ---------------- */
      e2s3: {
        title: "နယ်စပ်တောပြင်", bg: "border_field", bgm: "music/tension.mp3",
        lines: [
          N("မနက်ခင်း မိုးတိမ်တွေထူနေတဲ့နေ့။", { hide: "all" }),
          N("Sukumpantanasam Kingdom ရဲ့ နယ်စပ်တောပြင်ကြီးမှာ စစ်တပ်တွေ စီတန်းထားတယ်။"),
          N("မြင်းတွေ၊ ဓားတွေ၊ လှံတွေ... စစ်သားတွေရဲ့အသက်ရှူသံတွေက တောပြင်တစ်ခုလုံးကို ပြည့်နေတယ်။"),
          N("Perth Thanapon Sukumpantanasam က မြင်းပေါ်မှာ ထိုင်နေတယ်။ သူ့ဘေးမှာ Santa Pongsapak Oudompoch။", { show: {"perth": "left", "santa": "right"} }),
          L("santa", "မင်းအဆင်ပြေလား?"),
          N("Perth နည်းနည်းပြုံးလိုက်တယ်။"),
          L("perth", "ဘုရင်တစ်ပါးအတွက် ဒီလိုနေ့တွေက ရှောင်လွှဲလို့မရဘူး..."),
          L("santa", "ဒါပေမဲ့ မင်းကို အန္တရာယ်ဖြစ်တာ မမြင်ချင်ဘူး..."),
          N("Perth Santa ကို နူးညံ့စွာကြည့်လိုက်တယ်။"),
          L("perth", "Santa..."),
          N("Santa မျက်လုံးနည်းနည်းပိတ်လိုက်တယ်။"),
          L("santa", "ဟုတ်?"),
          L("perth", "ငါတို့ promise မမေ့နဲ့နော်..."),
          N("Santa ခေါင်းညိတ်လိုက်တယ်။"),
          L("santa", "မမေ့ဘူး..."),
          N("အဲဒီအချိန်မှာ အဝေးဘက်က မြေတုန်သလို အသံကြီးတစ်ခု။", { sfx: "sfx/thunder.mp3" }),
          N("\"BOOM... BOOM...\""),
          L("soldier", "ရန်သူတွေ မကြာခင်ချီတက်လာပြီ!", { offstage: true }),
          N("တောပြင်အဝေးကနေ အနက်ရောင်အလံကြီးတွေ ပေါ်လာတယ်။"),
          N("Darkenval Kingdom ရဲ့ စစ်တပ်။ စစ်သားထောင်ပေါင်းများစွာ။"),
          N("Perth မျက်လုံးတွေ တင်းလာတယ်။"),
          L("perth", "သူတို့ တကယ်လာပြီ..."),
          N("Santa လှံကို ခိုင်ခိုင်ဆုပ်လိုက်တယ်။"),
          L("santa", "ဒါဆို... တိုက်ကြမယ်..."),
          N("စစ်ခေါင်းလောင်းသံ ကြီးထွက်လာတယ်။", { sfx: "sfx/thunder.mp3" }),
          N("\"BOOOOOM!\""),
          N("Perth ဓားကို ထုတ်လိုက်တယ်။"),
          { ifEver: "gift_sword", lines: [
            N("အဲဒါက Santa ပေးခဲ့တဲ့ Oudompoch ရဲ့ ငွေဓား။ ကတိတစ်ခုလို တောက်ပနေတယ်။"),
          ] },
          L("perth", "အရှေ့တည့်တည့်! တိုက်!"),
          N("Perth ရဲ့အာဏာအမိန့်သံနဲ့ပြောပြီးတဲ့နောက်မှာ စစ်သားတွေ အော်ဟစ်ပြီး ရှေ့ကိုပြေးသွားကြတယ်။"),
          N("မြင်းသံတွေ၊ ဓားတိုက်သံတွေ၊ လူတွေ အော်သံတွေ... တောပြင်ကြီးက စစ်ပွဲတစ်ခုထဲ ဝင်သွားတယ်။", { bg: "war" }),
          N("Perth မြင်းနဲ့ ရှေ့ကို ပြေးသွားတယ်။"),
          N("သူ့ဓားက enemy soldier တစ်ယောက်ရဲ့ လှံကို တားလိုက်တယ်။"),
          N("\"CLANG!\""),
          N("Santa လည်း နောက်မှာ တိုက်နေတယ်။ သူ့လှံက ရန်သူစစ်သား တွေကို တားနေတယ်။"),
          N("ရုတ်တရက် ရန်သူ့လှံတစ်စင်းက Santa ရဲ့ နောက်ကျောဘက်ကို ဝင်လာတယ်!"),
          C("Perth ဘာလုပ်မလဲ?", [
            { t: "⚔️ မြင်းနဲ့ဝင်ပြီး လှံကို ခုတ်ချမယ်", love: 2, flag: "saved_santa", lines: [
              N("Perth မြင်းကို ဖိနှင်ပြီး လှံကို အချိန်မီ ခုတ်ချလိုက်တယ်။ \"CLANG!\""),
              L("santa", "...ကျေးဇူးပဲ Perth။"),
            ] },
            { t: "🛡️ သတိပေးအော်ပြီး ကျောချင်းကပ် တိုက်မယ်", love: 2, flag: "back_to_back", lines: [
              L("perth", "Santa နောက်မှာ!"),
              N("Santa လှည့်ပြီး လှံကို ပုတ်ထုတ်လိုက်တယ်။ ခဏအတွင်းမှာပဲ ဘုရင်နှစ်ပါး ကျောချင်းကပ်လျက် ရပ်မိကြတယ်။"),
            ] },
          ]),
          N("Perth အော်လိုက်တယ်။"),
          L("perth", "Santa! ဘေးမှာနေ!"),
          N("Santa ရယ်လိုက်တယ်။"),
          L("santa", "ငါလည်း ဘုရင်တစ်ပါးပဲ Perth!"),
          N("Perth ပြုံးလိုက်တယ်။"),
          L("perth", "ဒါတော့ ဟုတ်တယ်...", { love: 1 }),
          N("စစ်ပွဲက နာရီအတော်ကြာ ဆက်သွားတယ်။"),
        ],
      },

      /* ---------------- Episode 2 · Scene 4 ---------------- */
      e2s4: {
        title: "Darkenval ဘုရင်", bg: "border_field", bgm: "music/tension.mp3",
        lines: [
          N("မြေပြင်ပေါ်မှာ ဓားသံတွေ မရပ်မနား။", { show: {"perth": "left", "santa": "right"} }),
          N("ဒါပေမဲ့..."),
          N("အဲဒီအချိန်မှာ တစ်ယောက်မြင်းပေါ်ကနေ ဖြည်းဖြည်း လှမ်းလာတယ်။"),
          N("အနက်ရောင်ချပ်ကပ်တစ်ခု ဝတ်ထားတဲ့ လူတစ်ယောက်။", { show: {"darkenval": "center"}, sfx: "sfx/thunder.mp3" }),
          N("Darkenval Kingdom ရဲ့ ဘုရင်။"),
          N("သူ့အသံက အေးအေးတိတ်တိတ်။"),
          L("darkenval", "Perth Thanapon... Santa Pongsapak..."),
          N("စစ်သားတွေ တိတ်သွားတယ်။"),
          N("Perth မြင်းကို ရပ်လိုက်တယ်။"),
          L("perth", "မင်းက Darkenval ရဲ့ ဘုရင်လား?"),
          N("သူက အေးစက်စွာပြုံးလိုက်တယ်။"),
          L("darkenval", "ဟုတ်တယ်..."),
          L("santa", "ဘာလိုချင်တာလဲ?"),
          N("Darkenval ဘုရင်က လှည့်ပြီး စစ်သားတွေကို ကြည့်လိုက်တယ်။"),
          L("darkenval", "မင်းတို့ kingdom နှစ်ခုလုံး..."),
          L("darkenval", "...Darkenval ရဲ့ ခြေရင်းမှာ ဒူးထောက်ရမယ်။"),
          N("Perth မျက်လုံးတွေ အေးသွားတယ်။"),
          L("perth", "မဖြစ်နိုင်ဘူး..."),
          N("Darkenval ဘုရင်က ပြုံးလိုက်တယ်။"),
          L("darkenval", "ဒါဆို စစ်ပွဲ ဆက်သွားမယ်..."),
          N("Santa Perth ဘေးမှာ ရပ်လိုက်တယ်။"),
          L("santa", "Perth..."),
          N("Perth တိတ်တိတ်လေးပြောလိုက်တယ်။"),
          L("perth", "ငါတို့ မရှုံးဘူး..."),
          N("Santa ခေါင်းညိတ်လိုက်တယ်။"),
          L("santa", "အတူတူဆိုရင်..."),
          { ifLove: 5, flagOn: "ep2_heart", lines: [
            N("ခဏလေးမှာပဲ Santa ရဲ့ လက်အိတ်စွပ်ထားတဲ့လက်က Perth ရဲ့လက်ကို ထိသွားတယ်။ balcony ပေါ်က ကတိကို စကားမပါဘဲ ပြန်ပြောနေသလိုပဲ။", { sfx: "sfx/sparkle.mp3" }),
          ] },
          { ifEver: "true_heart", lines: [
            L("santa", "ငါတို့ကတိကို ငါ မမေ့ဘူး Perth။"),
          ] },
          N("Perth ဓားကို ထပ်မြှောက်လိုက်တယ်။"),
          L("perth", "စတင်!"),
          N("စစ်ပွဲကြီး ထပ်မံစတင်သွားတယ်။", { hide: ["darkenval"], bg: "war" }),
          N("ဒါပေမဲ့..."),
          N("Darkenval ဘုရင်ရဲ့မျက်လုံးထဲမှာ အန္တရာယ်တစ်ခု လျှို့ဝှက်နေခဲ့တယ်။"),
          N("သူ့အစီအစဉ်က..."),
          N("စစ်ပွဲတစ်ခုထက် ပိုကြီးတယ်။"),
          { end: "ep2" },
        ],
      },

      /* ---------------- Bonus scene: unlocked by collecting every petal ---------------- */
      bonus1: {
        title: "🌸 Bonus · ပွင့်ချပ်လေးရဲ့ လျှို့ဝှက်ချက်", bonus: true, bg: "sunset_garden", bgm: "music/sunset_love.mp3",
        lines: [
          N("ညဉ့်နက်လာပြီ။ နန်းတော်ထဲမှာ မီးအိမ်လေးတွေ တစ်ခုချင်း လင်းလာတယ်။", { hide: "all" }),
          N("Perth က စာကြည့်ခန်းထဲမှာ တစ်ယောက်တည်း ထိုင်နေတယ်။", { show: { perth: "center" } }),
          N("လက်ထဲမှာ Eternal Flower ပွင့်ချပ်လေးတွေ။ ဥယျာဉ်ထဲက လေတိုက်လို့ ကြွေကျလာတာတွေကို တစ်ပွင့်ချင်း ကောက်ထားခဲ့တာ။"),
          T("“ဒီပွင့်ချပ်လေးတွေ မညှိုးခင်... သူ့ကို တစ်ခုခု ပြောရမယ်...”"),
          N("တံခါးခေါက်သံ တစ်ချက်။", { sfx: "sfx/knock.mp3" }),
          L("santa", "Perth... မအိပ်သေးဘူးလား?", { show: { perth: "left", santa: "right" } }),
          L("perth", "Santa... လာပါ။ ဒါလေး ပေးချင်လို့။"),
          N("Perth က ပွင့်ချပ်လေးတွေကို ပိုးအိတ်လေးထဲ ထည့်ပြီး Santa လက်ထဲ ထည့်ပေးလိုက်တယ်။"),
          L("santa", "ဒါ... Eternal Flower ပဲ။"),
          L("perth", "စစ်ပွဲဘယ်လောက်ပဲ ကြာကြာ... ဒါလေး ပါနေသရွေ့ ငါ မင်းဘေးမှာ ရှိနေမယ်။"),
          N("Santa က ပိုးအိတ်လေးကို ရင်ဘတ်နားမှာ ဖိကိုင်ထားလိုက်တယ်။ ဘာမှ မပြောဘဲ... ပြုံးနေတယ်။"),
          { end: "bonus1" },
        ],
      },
    },

    author_note: "အဟမ်းး ကြိုက်ကြမယ်လို့ မျှော်လင့်ပါတယ် သခင်မလေးတို့။ ဖတ်ရှုပေးကြတဲ့အတွက် ကျေးဇူးတင်ရှိပါတယ်ခ။\n— Author Aura",
  };
})();
