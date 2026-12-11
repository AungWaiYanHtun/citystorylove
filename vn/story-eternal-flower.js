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
      darkenval: { name: "King of Darkenval", img: "char/darkenval.webp", color: "#e0566b" },
      general: { name: "General Kraisorn", img: "char/general.webp", color: "#e0a050" },
      rayan: { name: "Prince Rayan", img: "char/rayan.webp", color: "#b49cff" },
    },

    cgs: [
      { id: "cg_eternal_flower", name: "Eternal Flower" },
      { id: "balcony", name: "Sukumpantanasam Palace" },
      { id: "oudompoch_garden", name: "Oudompoch Garden" },
      { id: "hall", name: "The Alliance Banquet" },
      { id: "sunset_garden", name: "Sunset Garden" },
      { id: "war", name: "Darkenval" },
      { id: "cg_hug", name: "The Embrace" },
      { id: "cg_promise", name: "Moonlight Promise" },
      { id: "balcony_night", name: "Palace Balcony at Night" },
      { id: "border_field", name: "The Border Plain" },
      { id: "cg_flashback", name: "A Thousand Years Ago" },
      { id: "santa_room", name: "Santa's Room" },
      { id: "cg_kiss", name: "First Kiss" },
    ],

    chapters: [
      { id: "ep1", title: "Episode 1", name: "Eternal Flower", scenes: ["s1", "s2", "s3", "s4", "s5", "s6"] },
      { id: "ep2", title: "Episode 2", name: "The War of Darkenval", scenes: ["e2s1", "e2s2", "e2s3", "e2s4"] },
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
          N("Before he knew it, Perth had pulled Santa into his arms.", { cg: "cg_hug", video: "video/hug.mp4" }),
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

      /* ---------------- Episode 2 · Scene 1 ---------------- */
      e2s1: {
        title: "A Promise Under the Moon", free: true, bg: "balcony_night", bgm: "music/title.mp3",
        lines: [
          N("Night...", { hide: "all" }),
          N("The whole of Sukumpantanasam Palace shone with lights."),
          N("On the palace's upper balcony, Perth Thanapon Sukumpantanasam stood alone.", { show: {"perth": "center"} }),
          N("The wind blew, and far away the castle gates creaked softly."),
          N("Perth's thoughts were only of the war."),
          L("perth", "Darkenval..."),
          N("Just then, a voice came from behind him."),
          L("santa", "Perth...", { offstage: true }),
          N("Perth turned around."),
          N("Santa Pongsapak Oudompoch.", { show: {"perth": "left", "santa": "right"} }),
          N("He stood there in the faint light."),
          L("perth", "Not asleep yet, Santa?"),
          N("Santa came closer and stood beside the edge of the balcony."),
          L("santa", "I can't sleep..."),
          N("Perth's eyes softened a little."),
          L("perth", "Because of the war?"),
          L("santa", "Yes... But..."),
          L("perth", "But what?"),
          N("Santa looked straight at Perth."),
          L("santa", "I'm worried about you, too..."),
          L("perth", "About me?"),
          L("santa", "You're a king... I don't want to see you in danger..."),
          C("What will Perth do?", [
            { t: "🤍 Gently brush the hair from Santa's eyes", love: 2, flag: "brush_hair", lines: [
              N("Perth gently brushed a strand of hair from Santa's eyes. Santa didn't pull away."),
            ] },
            { t: "🌙 Look up at the moon and smile", love: 1, lines: [
              N("Perth looked up at the moon and smiled faintly, as if Santa's words had warmed the cold night."),
            ] },
          ]),
          N("Perth fell silent."),
          N("Only the sound of the wind and their breathing remained."),
          N("Perth came a little closer.", { show: {"perth": "left", "santa": "right"} }),
          L("perth", "Santa..."),
          L("santa", "Yes?"),
          L("perth", "Ever since I met you... it feels like my life has changed..."),
          N("Santa's eyes widened."),
          L("santa", "Why?"),
          N("Perth gave a small smile."),
          L("perth", "Every time I talk with you... it's as if I'm not a king anymore..."),
          L("santa", "Then what do you become?"),
          L("perth", "Just a man..."),
          N("Santa's heart began to beat a little faster.", { love: 1 }),
          L("santa", "Perth..."),
          N("Perth rested one hand on the railing."),
          L("perth", "Santa... there's something I want to ask you..."),
          N("Santa grew a little nervous."),
          L("santa", "What is it?"),
          L("perth", "When this war is over... will you stay in Sukumpantanasam?"),
          L("santa", "What do you mean by that?"),
          L("perth", "Stay by my side..."),
          N("Santa's face grew warm."),
          L("perth", "Not as kingdoms... not as kings..."),
          N("His voice grew quiet."),
          L("perth", "Just us... as two people..."),
          N("Santa fell silent. The wind and the moonlight lay quietly between them."),
          L("santa", "Perth..."),
          L("perth", "Yes?"),
          L("santa", "When this war is over..."),
          N("Perth's heart tightened a little."),
          L("santa", "I'll stay by your side...", { love: 1 }),
          N("Perth's eyes lit up."),
          L("perth", "Really?"),
          L("santa", "Really..."),
          L("perth", "Then... promise?"),
          N("Santa held out his hand."),
          L("santa", "Promise..."),
          N("Perth took his hand.", { cg: "cg_promise", video: "video/promise.mp4" }),
          N("Their hands joined softly together."),
          { ifEver: "gift_lotus", lines: [
            N("Perth remembered the lotus Santa had given him. It still bloomed in a bowl in his study."),
          ] },
          { ifEver: "gift_sword", lines: [
            N("Perth thought of the silver sword Santa had given him. \"To protect it together with you.\""),
          ] },
          { ifEver: "true_heart", lines: [
            L("santa", "Just like that night... I still remember your hand."),
            L("perth", "So do I..."),
          ] },
        ],
      },

      /* ---------------- Episode 2 · Scene 2 ---------------- */
      e2s2: {
        title: "The War Bell", bg: "balcony_night", bgm: "music/tension.mp3",
        lines: [
          N("But...", { show: {"perth": "left", "santa": "right"} }),
          N("At that very moment..."),
          N("A great war bell rang out in the distance.", { sfx: "sfx/thunder.mp3" }),
          N("BOOM—"),
          N("The whole palace shook."),
          L("perth", "The war bell..."),
          N("A soldier came running in a hurry.", { sfx: "sfx/footsteps.mp3", show: {"soldier": "center"} }),
          L("soldier", "King Perth!"),
          L("perth", "What happened?!"),
          L("soldier", "The army of the Darkenval Kingdom... has reached the border!"),
          N("Santa stood calmly at Perth's side."),
          N("Perth looked at Santa."),
          L("perth", "Santa..."),
          L("santa", "I'm here beside you..."),
          N("Perth's eyes hardened."),
          L("perth", "Then..."),
          N("He turned to the soldier."),
          L("perth", "Ready the army!"),
          L("soldier", "Yes, Your Majesty!"),
          N("Perth looked at Santa once more.", { hide: ["soldier"] }),
          L("perth", "This war..."),
          L("santa", "We'll win it together..."),
          N("Beneath the moonlight, the two kings stood together to face a war."),
          N("But..."),
          N("What they did not yet know was—"),
          N("that this war... would be the one to part them forever."),
        ],
      },

      /* ---------------- Episode 2 · Scene 3 ---------------- */
      e2s3: {
        title: "The Border Plain", bg: "border_field", bgm: "music/tension.mp3",
        lines: [
          N("A morning thick with storm clouds.", { hide: "all" }),
          N("On the great border plain of the Sukumpantanasam Kingdom, the army stood in formation."),
          N("Horses, swords, spears... the breathing of soldiers filled the whole plain."),
          N("Perth Thanapon Sukumpantanasam sat upon his horse. Beside him was Santa Pongsapak Oudompoch.", { show: {"perth": "left", "santa": "right"} }),
          L("santa", "Are you all right?"),
          N("Perth smiled a little."),
          L("perth", "For a king, days like this can't be avoided..."),
          L("santa", "But I don't want to see you in danger..."),
          N("Perth looked at Santa tenderly."),
          L("perth", "Santa..."),
          N("Santa closed his eyes for a moment."),
          L("santa", "Yes?"),
          L("perth", "Don't forget our promise..."),
          N("Santa nodded."),
          L("santa", "I won't forget..."),
          N("Just then, a great sound like an earthquake rolled in from afar.", { sfx: "sfx/thunder.mp3" }),
          N("BOOM... BOOM..."),
          L("soldier", "The enemy will be marching on us soon!", { offstage: true }),
          N("Huge black banners appeared far across the plain."),
          N("The army of the Darkenval Kingdom. Thousands upon thousands of soldiers."),
          N("Perth's eyes hardened."),
          L("perth", "They've really come..."),
          N("Santa gripped his spear tightly."),
          L("santa", "Then... we fight..."),
          N("The war bell roared out.", { sfx: "sfx/thunder.mp3" }),
          N("BOOOOOM!"),
          N("Perth drew his sword."),
          { ifEver: "gift_sword", lines: [
            N("It was the silver sword of Oudompoch — Santa's gift — and it shone like a promise."),
          ] },
          { mini: "sword", lines: [
            N("Perth's blade met every strike. The enemy soldiers fell back.", { love: 1, face: "angry" }),
            L("santa", "Perth... you were amazing.", { face: "happy" }),
          ], else: [
            N("Perth was pushed back, but Santa's sword covered him just in time.", { face: "surprised" }),
          ] },
          L("perth", "Straight ahead! Charge!"),
          N("At Perth's command, the soldiers roared and rushed forward."),
          N("Hoofbeats, clashing swords, men shouting... the great plain plunged into battle.", { bg: "war" }),
          N("Perth charged forward on his horse."),
          N("His sword blocked an enemy soldier's spear."),
          N("CLANG!"),
          N("Santa fought close behind him, his spear holding back the enemy soldiers."),
          N("Suddenly, an enemy spear flashed toward Santa's back!"),
          C("What will Perth do?", [
            { t: "⚔️ Ride in and strike the spear aside", love: 2, flag: "saved_santa", lines: [
              N("Perth spurred his horse and struck the spear aside just in time. CLANG!"),
              L("santa", "...Thank you, Perth."),
            ] },
            { t: "🛡️ Shout a warning and fight back to back", love: 2, flag: "back_to_back", lines: [
              L("perth", "Santa, behind you!"),
              N("Santa spun around and knocked the spear away. In a heartbeat, the two kings stood back to back."),
            ] },
          ]),
          N("Perth shouted."),
          L("perth", "Santa! Stay by my side!"),
          N("Santa laughed."),
          L("santa", "I'm a king too, Perth!"),
          N("Perth smiled."),
          L("perth", "That's true...", { love: 1 }),
          N("The battle raged on for hours."),
        ],
      },

      /* ---------------- Episode 2 · Scene 4 ---------------- */
      e2s4: {
        title: "The King of Darkenval", bg: "border_field", bgm: "music/tension.mp3",
        lines: [
          N("Across the battlefield, the clash of swords never stopped.", { show: {"perth": "left", "santa": "right"} }),
          N("But..."),
          N("Just then, a rider slowly approached on horseback."),
          N("A man clad in black armor.", { show: {"darkenval": "center"}, sfx: "sfx/thunder.mp3" }),
          N("The King of the Darkenval Kingdom."),
          N("His voice was cold and quiet."),
          L("darkenval", "Perth Thanapon... Santa Pongsapak..."),
          N("The soldiers fell silent."),
          N("Perth reined in his horse."),
          L("perth", "Are you the King of Darkenval?"),
          N("He smiled coldly."),
          L("darkenval", "I am..."),
          L("santa", "What do you want?"),
          N("The King of Darkenval turned and looked over the soldiers."),
          L("darkenval", "Both of your kingdoms..."),
          L("darkenval", "...will kneel before Darkenval."),
          N("Perth's eyes turned cold."),
          L("perth", "Never..."),
          N("The King of Darkenval smiled."),
          L("darkenval", "Then the war goes on..."),
          N("Santa stood at Perth's side."),
          L("santa", "Perth..."),
          N("Perth spoke quietly."),
          L("perth", "We won't lose..."),
          N("Santa nodded."),
          L("santa", "As long as we're together..."),
          { ifLove: 5, flagOn: "ep2_heart", lines: [
            N("For a single heartbeat, Santa's gloved hand brushed Perth's — the promise from the balcony, unspoken.", { sfx: "sfx/sparkle.mp3" }),
          ] },
          { ifEver: "true_heart", lines: [
            L("santa", "I haven't forgotten our promise, Perth."),
          ] },
          N("Perth raised his sword once more."),
          L("perth", "Begin!"),
          N("The great battle began once again.", { hide: ["darkenval"], bg: "war" }),
          N("But..."),
          N("Hidden in the eyes of the King of Darkenval was a danger."),
          N("His plan..."),
          N("was far bigger than a single war."),
          { ifLove: 8, lines: [
            { ending: "happy" },
            N("Yet Perth and Santa stood side by side, unshaken. Whatever came, they would face it as one.", { show: {"perth": "left", "santa": "right"}, faces: {"perth": "happy", "santa": "happy"} }),
          ], else: [
            { ifLove: 7, lines: [
              { ending: "bittersweet" },
              N("That night, Perth looked toward Santa's tent. So close... yet the war stood between them.", { show: {"perth": "center"}, face: "sad" }),
            ], else: [
              { ending: "tragic" },
              N("That night, Santa rode back to Oudompoch alone. Perth didn't stop him... and regretted it until dawn.", { show: {"perth": "center"}, face: "sad" }),
            ] },
          ] },
          { end: "ep2" },
        ],
      },

      /* ---------------- Special Story · 1 ---------------- */
      sp1: {
        title: "Santa's Heart", extra: true, req: {"done": "s6"}, bg: "santa_room", bgm: "music/sunset_love.mp3",
        lines: [
          N("Oudompoch Palace. Night.", { hide: "all" }),
          T("Since the day I met him... my heart hasn't been calm."),
          N("Santa sat at his desk, a blank letter in front of him.", { show: {"santa": "center"} }),
          T("A king should write about treaties and borders..."),
          T("But all I want to write is his name."),
          L("santa", "Perth Thanapon...", { face: "blush" }),
          N("He dipped the brush in ink."),
          { mini: "letter", lines: [
            N("The words flowed like a quiet river. Santa read them again and smiled.", { face: "happy" }),
            L("santa", "Will he laugh at me... or keep it close to his heart?", { face: "blush" }),
          ], else: [
            N("Santa crumpled the paper. The words were too stiff, too royal.", { face: "sad" }),
            L("santa", "...Next time, I'll be braver."),
          ] },
          N("Outside the window, a lotus opened under the moon."),
          T("Perth... if you knew how often I think of you..."),
          T("would you still look at me the same way?"),
          N("Santa placed the letter beside the lotus and blew out the candle."),
          { end: "extra" },
        ],
      },

      /* ---------------- Special Story · 2 ---------------- */
      sp2: {
        title: "Darkenval's Shadow", extra: true, req: {"done": "e2s4"}, bg: "hall", bgm: "music/tension.mp3",
        lines: [
          N("Sukumpantanasam Palace. The war council.", { hide: "all", show: {"perth": "left", "general": "right"} }),
          L("general", "Your Majesty. I bring news of Darkenval."),
          L("perth", "Speak, General Kraisorn."),
          L("general", "Twenty years ago, King Darkenval lost his queen to a plague."),
          L("general", "Since then, he believes only conquest can keep what he loves from dying."),
          L("perth", "So he wants to own everything... so he can never lose anything again.", { face: "sad" }),
          L("general", "And he is not alone. His son, Prince Rayan, rides with him."),
          N("Far away, on a dark hill, a young man with silver hair watched the border.", { bg: "border_field", hide: "all", show: {"rayan": "center"} }),
          L("rayan", "So that is Oudompoch's king... Santa."),
          L("rayan", "Beautiful. Far too beautiful to stand beside Perth."),
          N("Rayan smiled, and the smile was colder than the night wind."),
          L("rayan", "When this war ends... Santa will be mine."),
          N("Back in the palace, General Kraisorn knelt before Perth.", { bg: "hall", hide: "all", show: {"perth": "left", "general": "right"} }),
          L("general", "Whatever happens, my sword is yours. And so is my life."),
          L("perth", "Then protect Santa as you would protect me.", { face: "angry" }),
          L("general", "...I understand, Your Majesty."),
          { end: "extra" },
        ],
      },

      /* ---------------- Special Story · 3 ---------------- */
      sp3: {
        title: "A Thousand Years Ago", extra: true, req: {"hearts": 12}, bg: "balcony_night", bgm: "music/garden_day.mp3",
        lines: [
          N("Sometimes, in dreams, Perth saw a river he had never visited.", { hide: "all" }),
          N("And a face he had always known.", { cg: "cg_flashback", video: "video/flashback.mp4" }),
          N("A thousand years ago..."),
          N("Two young men without crowns sat beneath a tree of glowing lotuses."),
          L("santa", "Promise me... in every life, we'll find each other."),
          L("perth", "Even if I forget my own name... I won't forget you."),
          N("The lotus between their hands glowed brighter, as if it had heard them.", { sfx: "sfx/sparkle.mp3" }),
          N("Perth woke with tears on his cheeks.", { cg: null, show: {"perth": "center"}, face: "sad" }),
          L("perth", "I've seen you before... Santa. Long before this life.", { face: "happy" }),
          N("At the same moment in Oudompoch, Santa woke too, hand on his chest, smiling without knowing why.", { bg: "santa_room", hide: "all" }),
          { end: "extra" },
        ],
      },

      /* ---------------- Special Story · 4 ---------------- */
      sp4: {
        title: "Lanterns on the Lake", extra: true, req: {"pass": true}, bg: "balcony_night", bgm: "music/sunset_love.mp3",
        lines: [
          N("The night before the army marched, Perth led Santa to a hidden lake.", { hide: "all", show: {"perth": "left", "santa": "right"} }),
          L("santa", "Where are we going?", { face: "surprised" }),
          L("perth", "Somewhere the war can't find us. Just for tonight.", { face: "happy" }),
          N("A small boat waited by the shore. Perth wanted to fill it with flowers for Santa."),
          { mini: "flower", lines: [
            L("santa", "Lotus, jasmine and moonflower... you remembered everything I love.", { face: "blush" }),
          ], else: [
            L("santa", "You picked these yourself? Then they're perfect.", { face: "happy" }),
          ] },
          N("They pushed the boat onto the water.", { bgm: "" }),
          N("Hundreds of lanterns rose and floated around them.", { video: "video/lanterns.mp4", cg: "cg_lanterns", bgm: "music/sunset_love.mp3" }),
          L("santa", "Perth... can we stay like this a little longer?"),
          L("perth", "As long as you want. Tonight, I'm not a king."),
          L("perth", "I'm just the one who loves you.", { sfx: "sfx/sparkle.mp3" }),
          N("Santa's head rested on Perth's shoulder. The lanterns drifted up toward the stars."),
          { end: "extra" },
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
