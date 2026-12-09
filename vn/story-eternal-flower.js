/* =====================================================================
   Eternal Flower — Season 1 (Perth & Santa) · Author: Aura
   Story script for the CityStoryLove Visual Novel engine (vn/vn.js).
   English version. The Burmese version is story-eternal-flower.my.js — keep both files in the same structure (same lines, choices, petals).

   HOW TO EDIT
   - Every line is one object. Short helpers:
       N("text")               narration
       T("text")               inner thought (italic)
       L("perth","text")       a character speaks
   - Extra fields you can add to any line (all optional):
       bg:"sunset_garden"      change background  (assets/vn/bg/<name>.webp)
       cg:"cg_eternal_flower"  show a full-screen CG (null to hide); also unlocks it in the Gallery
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

  (window.VN_STORIES = window.VN_STORIES || {}).en = {
    lang: "en", langName: "English",
    id: "eternal-flower",
    title: "Eternal Flower",
    subtitle: "Perth & Santa · Season 1",
    author: "Aura",
    cover: "cg_eternal_flower",
    unlockCoins: 30,              // City Coins to unlock a locked scene (or watch 1 ad)
    loveMax: 10,
    trueLove: 8,                  // affection needed for the special ending moment

    chars: {
      perth:     { name: "Perth",        img: "char/perth.webp",     color: "#f0d39b" },
      santa:     { name: "Santa",        img: "char/santa.webp",     color: "#9cc4ff" },
      brother:   { name: "Elder Brother", img: "char/brother.webp",  color: "#e79a8a" },
      secretary: { name: "Secretary",    img: "char/secretary.webp", color: "#b9c7d8" },
      soldier:   { name: "Soldier",      img: "char/soldier.webp",   color: "#ffb36b" },
    },

    cgs: [
      { id: "cg_eternal_flower", name: "Eternal Flower" },
      { id: "balcony", name: "Sukumpantanasam Palace" },
      { id: "oudompoch_garden", name: "Oudompoch Garden" },
      { id: "hall", name: "The Alliance Banquet" },
      { id: "sunset_garden", name: "Sunset Garden" },
      { id: "war", name: "Darkenval" },
      { id: "cg_hug", name: "The Embrace" },
      { id: "cg_kiss", name: "First Kiss" },
    ],

    chapters: [
      { id: "ep1", title: "Episode 1", name: "Eternal Flower", scenes: ["s1", "s2", "s3", "s4", "s5", "s6"] },
      { id: "ep2", title: "Episode 2", name: "The War of Darkenval", soon: true },
      { id: "ep3", title: "Episode 3", name: "Coming soon...", soon: true },
    ],

    scenes: {
      /* ---------------- Scene 1 ---------------- */
      s1: {
        title: "The New King", free: true, bg: "balcony", bgm: "music/palace_morning.mp3",
        lines: [
          N("A morning veiled in clouds.", { video: "video/opening.mp4" }),
          N("The great palace of the Sukumpantanasam Kingdom gleamed in the sunlight."),
          N("A new king... his name, Perth Thanapon Sukumpantanasam.", { show: { perth: "center" } }),
          N("He was young, yet he ruled his kingdom with wisdom."),
          N("As Perth stood on the palace balcony, his elder brother approached.", { show: { perth: "left", brother: "right" } }),
          L("brother", "Perth... you are king now. It's time you found a queen."),
          N("Perth smiled quietly."),
          L("perth", "Brother... a queen isn't chosen for beauty alone. It must be someone who can protect this kingdom by my side."),
          N("His elder brother nodded."),
          L("brother", "Then there's a kingdom I want you to meet... the Oudompoch Kingdom."),
          N("A faint light sparked in Perth's eyes.", { petal: true }),
          L("perth", "Their king... Santa Pongsapak Oudompoch... isn't it?"),
          L("brother", "That's right. He's a young king, just like you. Brilliant in battle. And... he loves his people deeply."),
          N("Perth gazed out into the open air."),
          L("perth", "I'd like to meet someone like that..."),
          C("What will Perth do?", [
            { t: "✍️ Write the invitation myself", love: 2, flag: "letter_self", lines: [
              L("perth", "I'll write the invitation myself."),
              L("brother", "Yourself? You really are interested, aren't you."),
              L("perth", "...Brother, please."),
            ] },
            { t: "📜 Ask my brother to arrange it", love: 1, lines: [
              L("perth", "Brother... would you arrange the invitation?"),
              L("brother", "Very well. I'll see to it personally."),
            ] },
          ]),
        ],
      },

      /* ---------------- Scene 2 ---------------- */
      s2: {
        title: "The King of Oudompoch", free: true, bg: "oudompoch_garden", bgm: "music/garden_day.mp3",
        lines: [
          N("Some time later... the palace of the Oudompoch Kingdom.", { hide: "all" }),
          N("Santa Pongsapak Oudompoch was strolling through the palace garden.", { show: { santa: "center" } }),
          N("His secretary came hurrying toward him.", { show: { santa: "left", secretary: "right" }, sfx: "sfx/footsteps.mp3" }),
          L("secretary", "Your Majesty... the Sukumpantanasam Kingdom has sent an invitation."),
          L("santa", "For what?"),
          L("secretary", "An alliance summit... and perhaps... the choosing of a royal consort as well."),
          N("Santa smiled quietly."),
          L("santa", "The king called Perth Thanapon...?"),
          L("secretary", "Yes, Your Majesty."),
          { if: "letter_self", lines: [
            L("secretary", "And the invitation was handwritten by King Perth himself."),
            L("santa", "...By his own hand?"),
          ] },
          N("A spark of interest lit up in Santa's eyes.", { petal: true }),
          L("santa", "Then we shall go..."),
          C("What gift will Santa bring?", [
            { t: "🌸 A lotus from the palace garden", love: 2, flag: "gift_lotus", lines: [
              L("santa", "He must have plenty of swords and gold already... but this little lotus is the heart of my kingdom."),
              L("secretary", "Your Majesty... you're smiling."),
            ] },
            { t: "⚔️ Oudompoch's silver sword", love: 1, flag: "gift_sword", lines: [
              L("santa", "The finest gift for a king is a sword to protect his kingdom."),
            ] },
          ]),
        ],
      },

      /* ---------------- Scene 3 ---------------- */
      s3: {
        title: "The First Meeting", bg: "hall", bgm: "music/banquet.mp3",
        lines: [
          N("Two weeks later...", { hide: "all" }),
          N("A grand alliance banquet was being held in the Sukumpantanasam palace.", { show: { perth: "left" } }),
          N("And then... the great palace doors swung open.", { sfx: "sfx/door.mp3" }),
          N("In walked the king of the Oudompoch Kingdom, Santa Pongsapak Oudompoch.", { show: { santa: "right" } }),
          N("In that instant, Perth's eyes went straight to Santa."),
          N("For a moment, everything fell silent. Santa was looking at Perth, too."),
          N("And in both their minds, there was only one thought..."),
          T("\u201cI... feel like I've met this person before...\u201d", { petal: true }),
          C("How will Perth greet him?", [
            { t: "👑 Step down and greet him myself", love: 2, lines: [
              N("Perth stepped down from before the throne and walked to Santa himself. Whispers rippled through the banquet hall."),
            ] },
            { t: "🙏 Wait for him before the throne", love: 1, lines: [
              N("Perth stood tall before the throne and waited. Only when Santa arrived did he take one step forward."),
            ] },
          ]),
          N("Perth came closer and took his hand."),
          L("perth", "Welcome to the Sukumpantanasam Kingdom, King Santa Pongsapak."),
          N("Santa smiled."),
          L("santa", "My heartfelt thanks... King Perth Thanapon."),
          { if: "gift_lotus", lines: [
            N("Santa placed a single lotus flower into Perth's hand.", { love: 1 }),
            L("perth", "A lotus...?"),
            L("santa", "It's the heart of my kingdom."),
          ] },
          { if: "gift_sword", lines: [
            N("Santa's secretary presented a silver sword."),
            L("perth", "It's beautiful... a sword to protect the kingdom."),
            L("santa", "To protect it together with you."),
          ] },
          N("Perth spoke softly."),
          L("perth", "Just call me Perth..."),
          N("Santa's heartbeat quickened, just a little."),
          L("santa", "Then... just call me Santa..."),
          N("And on that very day, the fates of the two kings of two kingdoms began to intertwine."),
        ],
      },

      /* ---------------- Scene 4 ---------------- */
      s4: {
        title: "Eternal Flower", bg: "sunset_garden", bgm: "music/sunset_love.mp3",
        lines: [
          N("Evening at the great Sukumpantanasam palace.", { hide: "all" }),
          N("The sunlight touched the palace's golden domes, setting them aglow."),
          N("Perth Thanapon Sukumpantanasam was standing in the garden.", { show: { perth: "center" } }),
          T("\u201cSanta...\u201d"),
          N("Just then, a voice called out from the other side."),
          { c: "santa", t: "King Perth?", offstage: true },
          N("Perth turned around. Santa Pongsapak Oudompoch.", { show: { perth: "left", santa: "right" } }),
          N("Seeing Santa standing there in the light, Perth's heart skipped a beat.", { petal: true }),
          N("Perth smiled."),
          L("perth", "Santa... do you enjoy walking in the garden in the evening?"),
          N("Santa came a little closer."),
          L("santa", "I do... especially in quiet places like this."),
          N("Perth stopped beside a flowering tree."),
          L("perth", "Do you know this flower?"),
          N("Santa shook his head."),
          L("santa", "I don't..."),
          N("Perth touched it gently with his hand.", { cg: "cg_eternal_flower", sfx: "sfx/sparkle.mp3" }),
          L("perth", "In Sukumpantanasam, we call this flower the 'Eternal Flower.'"),
          L("santa", "Why is that?"),
          N("Perth's eyes softened."),
          L("perth", "It stands for a love that never ends."),
          N("Santa smiled quietly.", { cg: null }),
          L("santa", "I never imagined a king could be this romantic..."),
          N("Perth laughed."),
          L("perth", "So you think a king can't be romantic, Santa?"),
          N("Santa's eyes looked straight into Perth's."),
          L("santa", "No... actually..."),
          N("Perth leaned in a little closer."),
          L("perth", "What is it?"),
          N("Santa drew a deep breath."),
          L("santa", "You're not the kind of person I expected, Perth..."),
          N("Perth answered softly."),
          L("perth", "In a good way... or a bad way?"),
          N("Santa laughed."),
          L("santa", "In a good way, of course..."),
        ],
      },

      /* ---------------- Scene 5 ---------------- */
      s5: {
        title: "Lonely Kings", bg: "sunset_garden", bgm: "music/sunset_love.mp3",
        lines: [
          N("For a moment, there was silence.", { show: { perth: "left", santa: "right" } }),
          N("The sunlight fell between them like a single ray of light.", { petal: true }),
          L("perth", "Santa..."),
          L("santa", "Yes?"),
          L("perth", "What does it feel like... being a king?"),
          N("Santa thought for a moment."),
          L("santa", "Sometimes... it's lonely..."),
          C("How will Perth respond?", [
            { t: "🤝 Gently take Santa's hand", love: 3, flag: "held_hand", lines: [
              N("Perth gently took Santa's hand. Santa's fingers stiffened for a moment... but he didn't pull away."),
            ] },
            { t: "🌅 Stand by his side without a word", love: 2, lines: [
              N("Perth said nothing. He simply stood beside Santa, their shoulders almost touching."),
            ] },
          ]),
          N("Perth's eyes softened."),
          L("perth", "It's the same for me..."),
          N("Santa was surprised."),
          L("santa", "Even for a king as strong as you?"),
          N("Perth spoke gently."),
          L("perth", "A king has to protect his people... but sometimes... there's no one to protect the king himself..."),
          N("Santa watched Perth in silence. Then, slowly, he spoke."),
          L("santa", "I think there is now..."),
          L("perth", "Who?"),
          N("Santa smiled."),
          L("santa", "You, Your Majesty..."),
          N("Perth's heart raced completely out of rhythm."),
          L("perth", "Santa..."),
          N("Before he knew it, Perth had pulled Santa into his arms.", { cg: "cg_hug", sfx: "sfx/sparkle.mp3" }),
          L("santa", "...Perth?"),
          L("perth", "Just for a moment... let me stay like this."),
          N("Santa's arms slowly wrapped around Perth's back, holding him just as tightly.", { love: 1 }),
          N("At that moment, a soldier came running toward them.", { cg: null, sfx: "sfx/footsteps.mp3", show: { soldier: "center" } }),
          L("soldier", "King Perth!"),
        ],
      },

      /* ---------------- Scene 6 ---------------- */
      s6: {
        title: "War Is Coming", bg: "sunset_garden", bgm: "music/tension.mp3",
        lines: [
          N("Perth turned around.", { show: { perth: "left", soldier: "center", santa: "right" } }),
          L("perth", "What is it?"),
          L("soldier", "Urgent news, Your Majesty!"),
          N("Perth's expression hardened."),
          L("perth", "Speak..."),
          N("The soldier lowered his voice."),
          L("soldier", "A kingdom to the north... is gathering an army..."),
          L("santa", "Which kingdom?"),
          N("The soldier hesitated before answering."),
          L("soldier", "The Darkenval Kingdom...", { bg: "war", sfx: "sfx/thunder.mp3" }),
          N("Perth's eyes turned cold in an instant. Santa fell silent, too.", { petal: true }),
          L("perth", "War... is coming...", { hide: ["soldier"] }),
          N("Santa stepped to Perth's side."),
          L("santa", "Then... we'll face it together..."),
          N("Perth looked at Santa."),
          L("perth", "As long as I'm with you... there's no war I need to fear..."),
          { ifLove: 8, flagOn: "true_heart", lines: [
            N("Santa's hand found Perth's and held it tight.", { sfx: "sfx/sparkle.mp3" }),
            L("santa", "That's a promise... Perth."),
            L("perth", "A promise... Santa."),
          ] },
          N("Santa looked up at him, and the whole world fell quiet.", { bgm: "music/kiss.mp3" }),
          N("Beneath the Eternal Flower, Perth leaned in... and their lips met.", { video: "video/kiss.mp4", cg: "cg_kiss", sfx: "sfx/sparkle.mp3" }),
          T("“So this is... a love that never ends.”"),
          L("santa", "Don't let go of me... Perth."),
          L("perth", "Never... Santa."),
          N("An evening breeze swept past.", { cg: null, bgm: "music/tension.mp3" }),
          N("And in that breeze... the fates of the two kings were slowly bound together."),
          N("But... there was one thing they did not yet know."),
          N("That this war... would change their lives forever."),
          { end: "ep1" },
        ],
      },

      /* ---------------- Bonus scene: unlocked by collecting every petal ---------------- */
      bonus1: {
        title: "🌸 Bonus · The Secret of the Petals", bonus: true, bg: "sunset_garden", bgm: "music/sunset_love.mp3",
        lines: [
          N("Night had fallen. One by one, the lanterns of the palace began to glow.", { hide: "all" }),
          N("Perth sat alone in his study.", { show: { perth: "center" } }),
          N("In his hand were Eternal Flower petals. He had gathered them one by one as the wind scattered them across the garden."),
          T("\u201cBefore these petals wither... I have to tell him something...\u201d"),
          N("A single knock at the door.", { sfx: "sfx/knock.mp3" }),
          L("santa", "Perth... you're still awake?", { show: { perth: "left", santa: "right" } }),
          L("perth", "Santa... come in. I wanted to give you this."),
          N("Perth placed the petals into a small silk pouch and set it in Santa's hand."),
          L("santa", "This is... the Eternal Flower."),
          L("perth", "No matter how long this war lasts... as long as you carry this, I'll be right beside you."),
          N("Santa pressed the silk pouch close to his chest. He didn't say a word... he only smiled."),
          { end: "bonus1" },
        ],
      },
    },

    author_note: "Ahem~ I hope you all enjoyed it, my lovely ladies. Thank you so much for reading!\n— Author Aura",
  };
})();
