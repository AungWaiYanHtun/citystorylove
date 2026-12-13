/* =====================================================================
   My Little Sunshine — Season 1 (Perth & Santa) · Author: Aura
   Second game for the CityStoryLove VN engine (vn/vn.js). All 4 languages in one file
   (en, ru, es, my — Burmese is Aura's original text). Keep the same structure in every language.
   Generated from the story data; loads BEFORE vn/vn.js.
   ===================================================================== */
(function () {
  const STORIES = {
 "en": {
  "lang": "en",
  "langName": "English",
  "id": "my-little-sunshine",
  "title": "My Little Sunshine",
  "subtitle": "Perth & Santa · Season 1",
  "author": "Aura",
  "cover": "cg_handshake",
  "unlockCoins": 30,
  "loveMax": 6,
  "trueLove": 6,
  "author_note": "I hope you'll keep waiting for the next part~ Thank you to everyone who read it 🫶🏻\n— Aura",
  "chars": {
   "perth": {
    "name": "Perth",
    "img": "char/perth_ceo.webp",
    "color": "#f0c674"
   },
   "santa": {
    "name": "Santa",
    "img": "char/santa_rich.webp",
    "color": "#ff9cc6"
   },
   "sparents": {
    "name": "Santa's Parents",
    "img": null,
    "color": "#c9b3e6"
   },
   "pparents": {
    "name": "Perth's Parents",
    "img": null,
    "color": "#b9c7d8"
   }
  },
  "cgs": [
   {
    "id": "cg_handshake",
    "name": "The First Handshake"
   },
   {
    "id": "boardroom",
    "name": "The Boardroom"
   },
   {
    "id": "car_night",
    "name": "The Ride Home"
   }
  ],
  "chapters": [
   {
    "id": "m1",
    "title": "Episode 1",
    "name": "First Meeting",
    "scenes": [
     "m1s1",
     "m1s2",
     "m1s3"
    ],
    "done": "Episode 1 Complete!"
   },
   {
    "id": "m2",
    "title": "Episode 2",
    "name": "My Little Sunshine",
    "soon": true
   }
  ],
  "scenes": {
   "m1s1": {
    "title": "Two Heirs",
    "bg": "city",
    "bgm": "music/garden_day.mp3",
    "free": true,
    "lines": [
     {
      "n": "Perth Thanapon is the richest man in all of Thailand —\na CEO who owns a great many companies.",
      "show": {
       "perth": "center"
      }
     },
     {
      "n": "Calm and composed, a man of few words — but decisive at work."
     },
     {
      "n": "Perth doesn't like showing off his power.\nHe's someone who listens rather than gives orders."
     },
     {
      "n": "Santa comes from Thailand's third-richest family, but…",
      "hide": "all",
      "show": {
       "santa": "center"
      }
     },
     {
      "n": "because his parents spoiled him far too much,\nhe's quick-tempered, wild, and always talks back — a little \"bad boy\"."
     },
     {
      "n": "A Bangkok evening —\na few light clouds, and only a soft, gentle light.",
      "hide": "all",
      "sfx": "sfx/sparkle.mp3"
     }
    ]
   },
   "m1s2": {
    "title": "The Boardroom",
    "bg": "boardroom",
    "bgm": "music/title.mp3",
    "free": true,
    "lines": [
     {
      "n": "On the top floor of Perth Thanapon's tallest company building,\nthe whole boardroom was silent."
     },
     {
      "n": "Through the great glass walls,\nthe city lights were beginning to glitter —"
     },
     {
      "n": "Perth glanced over his papers,\nthen quietly stole a look at his watch.",
      "show": {
       "perth": "center"
      }
     },
     {
      "c": "perth",
      "t": "Today my parents have a very important introduction…",
      "think": true
     },
     {
      "n": "That was what he was thinking."
     },
     {
      "n": "He didn't know.\nThat today was the day his whole life would change."
     },
     {
      "n": "The soft sound of a door opening.",
      "sfx": "sfx/door.mp3"
     },
     {
      "n": "The first to enter were\nSanta's parents.",
      "sfx": "sfx/footsteps.mp3"
     },
     {
      "n": "And behind them —\na young man in a black shirt, a watch fitted snugly on his wrist,\npride and boredom in his eyes.",
      "bgm": "music/tension.mp3"
     },
     {
      "n": "Santa.",
      "show": {
       "perth": "left",
       "santa": "right"
      }
     },
     {
      "n": "The moment he walked in,\neven the air in the boardroom seemed to shift a little."
     },
     {
      "n": "Perth couldn't look away anymore."
     },
     {
      "n": "Slightly messy hair,\nsharp eyes,\nneither warm nor cold —"
     },
     {
      "q": "What does Perth do?",
      "choice": [
       {
        "t": "👀 Keep looking at Santa",
        "love": 2,
        "flag": "its_him",
        "lines": [
         {
          "n": "Perth's gaze stayed only on Santa."
         }
        ]
       },
       {
        "t": "📄 Look back at the papers",
        "love": 0,
        "lines": [
         {
          "n": "Perth tried to turn his eyes back to the papers… and failed."
         }
        ]
       }
      ]
     },
     {
      "n": "And in that very instant…"
     },
     {
      "n": "Perth's heart decided:\n\"It's him.\"",
      "sfx": "sfx/sparkle.mp3"
     }
    ]
   },
   "m1s3": {
    "title": "The First Handshake",
    "bg": "boardroom",
    "bgm": "music/banquet.mp3",
    "lines": [
     {
      "c": "sparents",
      "t": "This is our son, Santa Pongsapak.",
      "show": {
       "perth": "left",
       "santa": "right"
      }
     },
     {
      "n": "His parents introduced him."
     },
     {
      "n": "Santa only nodded.\nNot a hint of a smile."
     },
     {
      "c": "pparents",
      "t": "And this is Perth Thanapon."
     },
     {
      "n": "As Perth's parents introduced him in return —"
     },
     {
      "n": "a lightless shadow appeared\nin Santa's eyes."
     },
     {
      "c": "santa",
      "t": "So that's the big-shot CEO…",
      "think": true
     },
     {
      "n": "He laughed quietly to himself."
     },
     {
      "n": "Because whenever he heard\nthe name Perth,\nit was always followed by praise."
     },
     {
      "n": "And Santa hated people like that."
     },
     {
      "n": "Perth held out his hand."
     },
     {
      "c": "perth",
      "t": "It's a pleasure to meet you, Santa Pongsapak."
     },
     {
      "n": "Santa looked at it for a moment\nbefore slowly, casually reaching out."
     },
     {
      "n": "The moment their hands touched —",
      "cg": "cg_handshake",
      "sfx": "sfx/sparkle.mp3",
      "bgm": "music/sunset_love.mp3"
     },
     {
      "n": "Perth's hand was warm.\nSanta's hand was cold."
     },
     {
      "n": "It was as if that one small touch\nquietly tied them to the future.",
      "love": 1
     },
     {
      "c": "pparents",
      "t": "And what does Santa do, dear?",
      "cg": null,
      "bgm": "music/banquet.mp3"
     },
     {
      "n": "Perth's parents asked."
     },
     {
      "c": "santa",
      "t": "Nothing at all."
     },
     {
      "n": "Santa answered at once,\nhis voice full of pride and defiance."
     },
     {
      "n": "Perth smiled a little."
     },
     {
      "c": "perth",
      "t": "Even someone who isn't working\nwill find a purpose when the time comes."
     },
     {
      "n": "Santa shot him a look."
     },
     {
      "c": "santa",
      "t": "Does the big CEO lecture everyone like this?"
     },
     {
      "n": "The whole boardroom fell silent."
     },
     {
      "n": "Even Perth's parents\nlooked a little uneasy."
     },
     {
      "q": "How will Perth answer?",
      "choice": [
       {
        "t": "💘 \"Only the one I'm interested in\"",
        "love": 3,
        "flag": "honest",
        "lines": [
         {
          "n": "But Perth didn't snap back."
         },
         {
          "c": "perth",
          "t": "No, not everyone…\nonly the one I'm especially interested in."
         },
         {
          "n": "Santa's heart skipped a beat.\nBut he didn't let it show.",
          "sfx": "sfx/sparkle.mp3"
         }
        ]
       },
       {
        "t": "😌 Just smile, say nothing",
        "love": 1,
        "lines": [
         {
          "n": "Perth said nothing at all — he only smiled softly."
         },
         {
          "n": "That smile annoyed Santa even more… and made his heart race, just a little."
         }
        ]
       }
      ]
     },
     {
      "n": "After that day,\nSanta labelled Perth\n\"that SUPER annoying PERTH\".",
      "hide": "all",
      "bg": "city",
      "bgm": "music/sunset_love.mp3"
     },
     {
      "n": "Perth, on the other hand,\nhad already secretly named Santa\n\"MY LITTLE SUNSHINE, SANTA\".",
      "show": {
       "perth": "center"
      }
     },
     {
      "n": "Neither of them knew yet.",
      "hide": "all"
     },
     {
      "n": "After that first day,\nSanta didn't even want Perth in his sight.",
      "bg": "car_night",
      "show": {
       "santa": "center"
      }
     },
     {
      "c": "santa",
      "t": "Being that serious all the time is so annoying."
     },
     {
      "n": "Santa muttered quietly in the car."
     },
     {
      "n": "His parents, meanwhile,\ncouldn't stop praising Perth."
     },
     {
      "c": "sparents",
      "t": "Perth is young, but so composed."
     },
     {
      "c": "sparents",
      "t": "Running a company all by himself isn't easy."
     },
     {
      "n": "Every one of those words\nseemed to poke at Santa's heart, bit by bit."
     },
     {
      "c": "santa",
      "t": "Well, I don't want to be someone like that."
     },
     {
      "n": "Santa replied, as if he couldn't care less."
     },
     {
      "end": "m1"
     }
    ]
   }
  }
 },
 "ru": {
  "lang": "ru",
  "langName": "Русский",
  "id": "my-little-sunshine",
  "title": "Моё маленькое солнышко",
  "subtitle": "Перт и Санта · Сезон 1",
  "author": "Aura",
  "cover": "cg_handshake",
  "unlockCoins": 30,
  "loveMax": 6,
  "trueLove": 6,
  "author_note": "Надеюсь, вы будете ждать следующую часть~ Спасибо всем, кто прочитал 🫶🏻\n— Aura",
  "chars": {
   "perth": {
    "name": "Перт",
    "img": "char/perth_ceo.webp",
    "color": "#f0c674"
   },
   "santa": {
    "name": "Санта",
    "img": "char/santa_rich.webp",
    "color": "#ff9cc6"
   },
   "sparents": {
    "name": "Родители Санты",
    "img": null,
    "color": "#c9b3e6"
   },
   "pparents": {
    "name": "Родители Перта",
    "img": null,
    "color": "#b9c7d8"
   }
  },
  "cgs": [
   {
    "id": "cg_handshake",
    "name": "Первое рукопожатие"
   },
   {
    "id": "boardroom",
    "name": "Зал заседаний"
   },
   {
    "id": "car_night",
    "name": "Дорога домой"
   }
  ],
  "chapters": [
   {
    "id": "m1",
    "title": "Эпизод 1",
    "name": "Первая встреча",
    "scenes": [
     "m1s1",
     "m1s2",
     "m1s3"
    ],
    "done": "Эпизод 1 пройден!"
   },
   {
    "id": "m2",
    "title": "Эпизод 2",
    "name": "Моё маленькое солнышко",
    "soon": true
   }
  ],
  "scenes": {
   "m1s1": {
    "title": "Два наследника",
    "bg": "city",
    "bgm": "music/garden_day.mp3",
    "free": true,
    "lines": [
     {
      "n": "Перт Танапон — самый богатый человек во всём Таиланде,\nгенеральный директор, владеющий множеством компаний.",
      "show": {
       "perth": "center"
      }
     },
     {
      "n": "Спокойный и сдержанный, немногословный — но решительный в работе."
     },
     {
      "n": "Перт не любит демонстрировать власть.\nОн скорее слушает, чем приказывает."
     },
     {
      "n": "Санта — из третьей по богатству семьи Таиланда, но…",
      "hide": "all",
      "show": {
       "santa": "center"
      }
     },
     {
      "n": "из-за того, что родители слишком его баловали,\nон вспыльчивый, своенравный и всегда огрызается — настоящий «плохиш»."
     },
     {
      "n": "Вечер в Бангкоке —\nлёгкие облака и только мягкий, нежный свет.",
      "hide": "all",
      "sfx": "sfx/sparkle.mp3"
     }
    ]
   },
   "m1s2": {
    "title": "Зал заседаний",
    "bg": "boardroom",
    "bgm": "music/title.mp3",
    "free": true,
    "lines": [
     {
      "n": "На верхнем этаже самого высокого здания компании Перта Танапона\nв зале заседаний стояла тишина."
     },
     {
      "n": "Сквозь огромные стеклянные стены\nуже мерцали огни города —"
     },
     {
      "n": "Перт пробежал глазами бумаги\nи незаметно взглянул на часы.",
      "show": {
       "perth": "center"
      }
     },
     {
      "c": "perth",
      "t": "Сегодня у родителей очень важное знакомство…",
      "think": true
     },
     {
      "n": "Так он думал про себя."
     },
     {
      "n": "Он не знал,\nчто этот день изменит всю его жизнь."
     },
     {
      "n": "Тихо скрипнула дверь.",
      "sfx": "sfx/door.mp3"
     },
     {
      "n": "Первыми вошли\nродители Санты.",
      "sfx": "sfx/footsteps.mp3"
     },
     {
      "n": "А за ними —\nюноша в чёрной рубашке, с плотно сидящими часами на запястье,\nс гордостью и скукой во взгляде.",
      "bgm": "music/tension.mp3"
     },
     {
      "n": "Санта.",
      "show": {
       "perth": "left",
       "santa": "right"
      }
     },
     {
      "n": "Стоило ему войти,\nкак даже воздух в зале будто немного изменился."
     },
     {
      "n": "Перт больше не мог отвести взгляд."
     },
     {
      "n": "Слегка растрёпанные волосы,\nострый взгляд,\nни тёплое, ни холодное лицо —"
     },
     {
      "q": "Что сделает Перт?",
      "choice": [
       {
        "t": "👀 Продолжать смотреть на Санту",
        "love": 2,
        "flag": "its_him",
        "lines": [
         {
          "n": "Взгляд Перта был прикован только к Санте."
         }
        ]
       },
       {
        "t": "📄 Вернуться к бумагам",
        "love": 0,
        "lines": [
         {
          "n": "Перт попытался вернуться к бумагам… но не смог."
         }
        ]
       }
      ]
     },
     {
      "n": "И в то самое мгновение…"
     },
     {
      "n": "Сердце Перта решило:\n«Это он».",
      "sfx": "sfx/sparkle.mp3"
     }
    ]
   },
   "m1s3": {
    "title": "Первое рукопожатие",
    "bg": "boardroom",
    "bgm": "music/banquet.mp3",
    "lines": [
     {
      "c": "sparents",
      "t": "Это наш сын, Санта Понгсапак.",
      "show": {
       "perth": "left",
       "santa": "right"
      }
     },
     {
      "n": "Представили его родители."
     },
     {
      "n": "Санта лишь кивнул.\nНи тени улыбки."
     },
     {
      "c": "pparents",
      "t": "А это Перт Танапон."
     },
     {
      "n": "Когда родители Перта представили его в ответ —"
     },
     {
      "n": "в глазах Санты\nпоявилась тень без единого проблеска."
     },
     {
      "c": "santa",
      "t": "Так вот он, тот самый великий директор…",
      "think": true
     },
     {
      "n": "Он тихо усмехнулся про себя."
     },
     {
      "n": "Потому что каждый раз,\nкогда он слышал имя Перт,\nза ним следовали одни похвалы."
     },
     {
      "n": "А Санта терпеть не мог таких людей."
     },
     {
      "n": "Перт протянул руку."
     },
     {
      "c": "perth",
      "t": "Рад познакомиться, Санта Понгсапак."
     },
     {
      "n": "Санта мгновение смотрел на неё,\nа потом лениво протянул свою."
     },
     {
      "n": "В тот миг, когда их руки соприкоснулись —",
      "cg": "cg_handshake",
      "sfx": "sfx/sparkle.mp3",
      "bgm": "music/sunset_love.mp3"
     },
     {
      "n": "Рука Перта была тёплой.\nРука Санты — холодной."
     },
     {
      "n": "Казалось, это лёгкое касание\nнезаметно связало их с будущим.",
      "love": 1
     },
     {
      "c": "pparents",
      "t": "А чем занимается Санта, сынок?",
      "cg": null,
      "bgm": "music/banquet.mp3"
     },
     {
      "n": "спросили родители Перта."
     },
     {
      "c": "santa",
      "t": "Ничем."
     },
     {
      "n": "Санта ответил тут же,\nс гордостью и вызовом в голосе."
     },
     {
      "n": "Перт слегка улыбнулся."
     },
     {
      "c": "perth",
      "t": "Даже тот, кто сейчас не работает,\nкогда-нибудь найдёт своё призвание."
     },
     {
      "n": "Санта тут же поднял на него взгляд."
     },
     {
      "c": "santa",
      "t": "Великий директор всех так поучает?"
     },
     {
      "n": "Весь зал заседаний замолчал."
     },
     {
      "n": "Даже родителям Перта\nстало немного неловко."
     },
     {
      "q": "Как ответит Перт?",
      "choice": [
       {
        "t": "💘 «Только того, кто мне интересен»",
        "love": 3,
        "flag": "honest",
        "lines": [
         {
          "n": "Но Перт не стал огрызаться в ответ."
         },
         {
          "c": "perth",
          "t": "Нет, не всех…\nтолько того, кто мне особенно интересен."
         },
         {
          "n": "Сердце Санты пропустило удар.\nНо он не подал виду.",
          "sfx": "sfx/sparkle.mp3"
         }
        ]
       },
       {
        "t": "😌 Просто улыбнуться и промолчать",
        "love": 1,
        "lines": [
         {
          "n": "Перт ничего не ответил — лишь мягко улыбнулся."
         },
         {
          "n": "Эта улыбка разозлила Санту ещё сильнее… и чуть-чуть заставила сердце забиться."
         }
        ]
       }
      ]
     },
     {
      "n": "После того дня\nСанта окрестил Перта\n«ужасно бесящим ПЕРТОМ».",
      "hide": "all",
      "bg": "city",
      "bgm": "music/sunset_love.mp3"
     },
     {
      "n": "А Перт, напротив,\nуже тайно прозвал Санту\n«МОЁ МАЛЕНЬКОЕ СОЛНЫШКО, САНТА».",
      "show": {
       "perth": "center"
      }
     },
     {
      "n": "Ни один из них ещё не знал.",
      "hide": "all"
     },
     {
      "n": "После первого дня\nСанта не хотел даже видеть Перта.",
      "bg": "car_night",
      "show": {
       "santa": "center"
      }
     },
     {
      "c": "santa",
      "t": "Эта его вечная серьёзность бесит."
     },
     {
      "n": "тихо пробормотал Санта в машине."
     },
     {
      "n": "А родители тем временем\nне могли перестать хвалить Перта."
     },
     {
      "c": "sparents",
      "t": "Перт молод, но такой уравновешенный."
     },
     {
      "c": "sparents",
      "t": "Управлять компанией в одиночку — непросто."
     },
     {
      "n": "Каждое из этих слов\nпонемногу кололо сердце Санты."
     },
     {
      "c": "santa",
      "t": "А я не хочу быть таким."
     },
     {
      "n": "ответил Санта, будто ему всё равно."
     },
     {
      "end": "m1"
     }
    ]
   }
  }
 },
 "es": {
  "lang": "es",
  "langName": "Español",
  "id": "my-little-sunshine",
  "title": "Mi pequeño rayo de sol",
  "subtitle": "Perth y Santa · Temporada 1",
  "author": "Aura",
  "cover": "cg_handshake",
  "unlockCoins": 30,
  "loveMax": 6,
  "trueLove": 6,
  "author_note": "Espero que sigan esperando la próxima parte~ Gracias a todos los que leyeron 🫶🏻\n— Aura",
  "chars": {
   "perth": {
    "name": "Perth",
    "img": "char/perth_ceo.webp",
    "color": "#f0c674"
   },
   "santa": {
    "name": "Santa",
    "img": "char/santa_rich.webp",
    "color": "#ff9cc6"
   },
   "sparents": {
    "name": "Padres de Santa",
    "img": null,
    "color": "#c9b3e6"
   },
   "pparents": {
    "name": "Padres de Perth",
    "img": null,
    "color": "#b9c7d8"
   }
  },
  "cgs": [
   {
    "id": "cg_handshake",
    "name": "El primer apretón de manos"
   },
   {
    "id": "boardroom",
    "name": "La sala de juntas"
   },
   {
    "id": "car_night",
    "name": "De vuelta a casa"
   }
  ],
  "chapters": [
   {
    "id": "m1",
    "title": "Episodio 1",
    "name": "El primer encuentro",
    "scenes": [
     "m1s1",
     "m1s2",
     "m1s3"
    ],
    "done": "¡Episodio 1 completado!"
   },
   {
    "id": "m2",
    "title": "Episodio 2",
    "name": "Mi pequeño rayo de sol",
    "soon": true
   }
  ],
  "scenes": {
   "m1s1": {
    "title": "Dos herederos",
    "bg": "city",
    "bgm": "music/garden_day.mp3",
    "free": true,
    "lines": [
     {
      "n": "Perth Thanapon es el hombre más rico de toda Tailandia,\nun CEO dueño de muchísimas empresas.",
      "show": {
       "perth": "center"
      }
     },
     {
      "n": "Tranquilo y sereno, de pocas palabras, pero firme en el trabajo."
     },
     {
      "n": "A Perth no le gusta presumir de su poder.\nPrefiere escuchar antes que dar órdenes."
     },
     {
      "n": "Santa viene de la tercera familia más rica de Tailandia, pero…",
      "hide": "all",
      "show": {
       "santa": "center"
      }
     },
     {
      "n": "como sus padres lo consintieron demasiado,\nes impulsivo, rebelde y siempre contesta: un pequeño «chico malo»."
     },
     {
      "n": "Un atardecer en Bangkok:\nalgunas nubes ligeras y solo una luz suave.",
      "hide": "all",
      "sfx": "sfx/sparkle.mp3"
     }
    ]
   },
   "m1s2": {
    "title": "La sala de juntas",
    "bg": "boardroom",
    "bgm": "music/title.mp3",
    "free": true,
    "lines": [
     {
      "n": "En el último piso del edificio más alto de la empresa de Perth Thanapon,\ntoda la sala de juntas estaba en silencio."
     },
     {
      "n": "A través de los enormes muros de cristal,\nlas luces de la ciudad empezaban a brillar…"
     },
     {
      "n": "Perth echó un vistazo a sus papeles\ny miró discretamente su reloj.",
      "show": {
       "perth": "center"
      }
     },
     {
      "c": "perth",
      "t": "Hoy mis padres tienen una presentación muy importante…",
      "think": true
     },
     {
      "n": "Eso era lo que pensaba."
     },
     {
      "n": "Él no lo sabía.\nQue ese día cambiaría su vida entera."
     },
     {
      "n": "Se oyó el suave sonido de una puerta abriéndose.",
      "sfx": "sfx/door.mp3"
     },
     {
      "n": "Los primeros en entrar fueron\nlos padres de Santa.",
      "sfx": "sfx/footsteps.mp3"
     },
     {
      "n": "Y detrás de ellos,\nun joven de camisa negra, con un reloj ajustado a la muñeca,\ny orgullo y aburrimiento en la mirada.",
      "bgm": "music/tension.mp3"
     },
     {
      "n": "Santa.",
      "show": {
       "perth": "left",
       "santa": "right"
      }
     },
     {
      "n": "En cuanto entró,\nhasta el aire de la sala pareció cambiar un poco."
     },
     {
      "n": "Perth ya no podía apartar la mirada."
     },
     {
      "n": "El pelo un poco revuelto,\nla mirada afilada,\nun rostro ni cálido ni frío…"
     },
     {
      "q": "¿Qué hace Perth?",
      "choice": [
       {
        "t": "👀 Seguir mirando a Santa",
        "love": 2,
        "flag": "its_him",
        "lines": [
         {
          "n": "La mirada de Perth se quedó solo en Santa."
         }
        ]
       },
       {
        "t": "📄 Volver a mirar los papeles",
        "love": 0,
        "lines": [
         {
          "n": "Perth intentó volver a los papeles… y no lo logró."
         }
        ]
       }
      ]
     },
     {
      "n": "Y en ese mismo instante…"
     },
     {
      "n": "El corazón de Perth decidió:\n«Es él».",
      "sfx": "sfx/sparkle.mp3"
     }
    ]
   },
   "m1s3": {
    "title": "El primer apretón de manos",
    "bg": "boardroom",
    "bgm": "music/banquet.mp3",
    "lines": [
     {
      "c": "sparents",
      "t": "Este es nuestro hijo, Santa Pongsapak.",
      "show": {
       "perth": "left",
       "santa": "right"
      }
     },
     {
      "n": "Lo presentaron sus padres."
     },
     {
      "n": "Santa solo asintió.\nNi una sonrisa."
     },
     {
      "c": "pparents",
      "t": "Y este es Perth Thanapon."
     },
     {
      "n": "Cuando los padres de Perth lo presentaron a su vez…"
     },
     {
      "n": "una sombra sin luz apareció\nen los ojos de Santa."
     },
     {
      "c": "santa",
      "t": "Así que ese es el gran CEO…",
      "think": true
     },
     {
      "n": "Se rio en silencio para sus adentros."
     },
     {
      "n": "Porque cada vez que oía\nel nombre de Perth,\nsolo escuchaba elogios."
     },
     {
      "n": "Y Santa odiaba a la gente así."
     },
     {
      "n": "Perth extendió la mano."
     },
     {
      "c": "perth",
      "t": "Es un placer conocerte, Santa Pongsapak."
     },
     {
      "n": "Santa la miró un momento\nantes de extender la suya con calma."
     },
     {
      "n": "En el momento en que sus manos se tocaron…",
      "cg": "cg_handshake",
      "sfx": "sfx/sparkle.mp3",
      "bgm": "music/sunset_love.mp3"
     },
     {
      "n": "La mano de Perth era cálida.\nLa de Santa estaba fría."
     },
     {
      "n": "Fue como si ese pequeño contacto\nlos uniera en silencio al futuro.",
      "love": 1
     },
     {
      "c": "pparents",
      "t": "¿Y a qué se dedica Santa, cariño?",
      "cg": null,
      "bgm": "music/banquet.mp3"
     },
     {
      "n": "preguntaron los padres de Perth."
     },
     {
      "c": "santa",
      "t": "Nada."
     },
     {
      "n": "Santa respondió al instante,\ncon orgullo y desafío en la voz."
     },
     {
      "n": "Perth sonrió un poco."
     },
     {
      "c": "perth",
      "t": "Incluso quien no trabaja,\ncuando llegue el momento, encontrará un propósito."
     },
     {
      "n": "Santa le lanzó una mirada al instante."
     },
     {
      "c": "santa",
      "t": "¿El gran CEO le da lecciones a todo el mundo?"
     },
     {
      "n": "Toda la sala de juntas se quedó en silencio."
     },
     {
      "n": "Incluso los padres de Perth\nse incomodaron un poco."
     },
     {
      "q": "¿Cómo responderá Perth?",
      "choice": [
       {
        "t": "💘 «Solo a quien me interesa»",
        "love": 3,
        "flag": "honest",
        "lines": [
         {
          "n": "Pero Perth no le contestó mal."
         },
         {
          "c": "perth",
          "t": "No, no a todos…\nsolo a quien me interesa especialmente."
         },
         {
          "n": "El corazón de Santa dio un vuelco.\nPero no lo dejó ver.",
          "sfx": "sfx/sparkle.mp3"
         }
        ]
       },
       {
        "t": "😌 Solo sonreír y callar",
        "love": 1,
        "lines": [
         {
          "n": "Perth no dijo nada; solo sonrió con suavidad."
         },
         {
          "n": "Esa sonrisa irritó aún más a Santa… y le aceleró el corazón, solo un poco."
         }
        ]
       }
      ]
     },
     {
      "n": "Después de ese día,\nSanta bautizó a Perth como\n«ese PERTH tan insoportable».",
      "hide": "all",
      "bg": "city",
      "bgm": "music/sunset_love.mp3"
     },
     {
      "n": "Perth, en cambio,\nya le había puesto en secreto a Santa\n«MI PEQUEÑO RAYO DE SOL, SANTA».",
      "show": {
       "perth": "center"
      }
     },
     {
      "n": "Ninguno de los dos lo sabía aún.",
      "hide": "all"
     },
     {
      "n": "Después del primer día,\nSanta ni siquiera quería ver a Perth.",
      "bg": "car_night",
      "show": {
       "santa": "center"
      }
     },
     {
      "c": "santa",
      "t": "Ser tan serio todo el tiempo es insoportable."
     },
     {
      "n": "murmuró Santa en voz baja dentro del coche."
     },
     {
      "n": "Mientras tanto, sus padres\nno paraban de elogiar a Perth."
     },
     {
      "c": "sparents",
      "t": "Perth es joven, pero muy sereno."
     },
     {
      "c": "sparents",
      "t": "Dirigir una empresa él solo no es fácil."
     },
     {
      "n": "Cada una de esas palabras\nparecía pinchar poco a poco el corazón de Santa."
     },
     {
      "c": "santa",
      "t": "Pues yo no quiero ser alguien así."
     },
     {
      "n": "respondió Santa, como si no le importara."
     },
     {
      "end": "m1"
     }
    ]
   }
  }
 },
 "my": {
  "lang": "my",
  "langName": "မြန်မာ",
  "id": "my-little-sunshine",
  "title": "My Little Sunshine",
  "subtitle": "Perth & Santa · Season 1",
  "author": "Aura",
  "cover": "cg_handshake",
  "unlockCoins": 30,
  "loveMax": 6,
  "trueLove": 6,
  "author_note": "နောက်အပိုင်းလေးကို ဆက်မျှော်ပေးကြပါအုန်း\nဖတ်ပေးတဲ့သူတိုင်းကိုကျေးဇူးတင်ပါတယ် ရှင့် 🫶🏻။\n— သာသာ- AURA",
  "chars": {
   "perth": {
    "name": "Perth",
    "img": "char/perth_ceo.webp",
    "color": "#f0c674"
   },
   "santa": {
    "name": "Santa",
    "img": "char/santa_rich.webp",
    "color": "#ff9cc6"
   },
   "sparents": {
    "name": "Santa ရဲ့မိဘတွေ",
    "img": null,
    "color": "#c9b3e6"
   },
   "pparents": {
    "name": "Perth ရဲ့မိဘတွေ",
    "img": null,
    "color": "#b9c7d8"
   }
  },
  "cgs": [
   {
    "id": "cg_handshake",
    "name": "ပထမဆုံး လက်ဆွဲနှုတ်ဆက်ခြင်း"
   },
   {
    "id": "boardroom",
    "name": "Boardroom"
   },
   {
    "id": "car_night",
    "name": "အိမ်ပြန်လမ်း"
   }
  ],
  "chapters": [
   {
    "id": "m1",
    "title": "Episode 1",
    "name": "ပထမဆုံးတွေ့ဆုံမှု",
    "scenes": [
     "m1s1",
     "m1s2",
     "m1s3"
    ],
    "done": "Episode 1 ပြီးဆုံးပါပြီ!"
   },
   {
    "id": "m2",
    "title": "Episode 2",
    "name": "My Little Sunshine",
    "soon": true
   }
  ],
  "scenes": {
   "m1s1": {
    "title": "သူဌေးသားနှစ်ယောက်",
    "bg": "city",
    "bgm": "music/garden_day.mp3",
    "free": true,
    "lines": [
     {
      "n": "Perth THANAPON က ထိုင်းနိုင်ငံရဲ့ ပထမဆုံးအချမ်းသာဆုံးသူ\nကုမ္ပဏီအများကြီးကိုပိုင်ဆိုင်ထားတဲ့ CEO",
      "show": {
       "perth": "center"
      }
     },
     {
      "n": "အေးဆေးတည်ငြိမ်၊ စကားနည်းပေမဲ့ အလုပ်မှာတော့ ပြတ်သားတယ်။"
     },
     {
      "n": "Perth က အာဏာပြတာမကြိုက်ဘူး၊\nအမိန့်ပေးတာထက် နားထောင်ပေးတတ်တဲ့သူ။"
     },
     {
      "n": "Santaကထိုင်းနိုင်ငံရဲ့ တတိယအချမ်းသာဆုံး မိသားစုကဖြစ်ပေမဲ့",
      "hide": "all",
      "show": {
       "santa": "center"
      }
     },
     {
      "n": "မိဘတွေက အလိုလိုက်လွန်းတာကြောင့်\nစိတ်တိုလွယ်၊ ဆိုးသွမ်းလွယ်၊ ပြန်ခံပြောတတ်တဲ့ \"လူဆိုးလေး\"။"
     },
     {
      "n": "ဘန်ကောက်မြို့ရဲ့ ညနေခင်းက\nမိုးတိမ်နည်းနည်းလေးနဲ့ အလင်းရောင်ပျော့ပျော့လေးပဲရှိတယ်။",
      "hide": "all",
      "sfx": "sfx/sparkle.mp3"
     }
    ]
   },
   "m1s2": {
    "title": "Boardroom",
    "bg": "boardroom",
    "bgm": "music/title.mp3",
    "free": true,
    "lines": [
     {
      "n": "Perth Thanapon ရဲ့ ကုမ္ပဏီအကြီးဆုံး Building အပေါ်ဆုံးထပ်မှာ\nBoardroom တစ်ခန်းလုံး တိတ်ဆိတ်နေတယ်။"
     },
     {
      "n": "အပြင်က Glass Wall ကြီးတွေကြားကနေ\nမြို့ရဲ့အလင်းတွေ လင်းလက်နေတဲ့အချိန်—"
     },
     {
      "n": "Perth က စာရွက်တွေကို တစ်ချက်ကြည့်ပြီး\nနာရီကိုလည်း မသိမသာ လှမ်းကြည့်လိုက်တယ်။",
      "show": {
       "perth": "center"
      }
     },
     {
      "c": "perth",
      "t": "ဒီနေ့ မိဘတွေ အရမ်းအရေးကြီးတဲ့ မိတ်ဆက်ပွဲရှိတယ်...",
      "think": true
     },
     {
      "n": "သူ့စိတ်ထဲမှာ အဲ့လိုတွေးနေတယ်။"
     },
     {
      "n": "သူ မသိခဲ့ဘူး။\nဒီနေ့က သူ့ဘဝတစ်ခုလုံးကို ပြောင်းလဲမယ့်နေ့ဆိုတာကို။"
     },
     {
      "n": "တံခါးဖွင့်သံ တိတ်တိတ်လေးကြားလာတယ်။",
      "sfx": "sfx/door.mp3"
     },
     {
      "n": "ပထမဆုံး ဝင်လာတာက\nSanta ရဲ့မိဘတွေ။",
      "sfx": "sfx/footsteps.mp3"
     },
     {
      "n": "နောက်မှာ—\nအနက်ရောင်အင်္ကျီ၊ လက်ပတ်နာရီခါးကပ်ကပ်\nမျက်လုံးတွေမှာ မာနနဲ့ ပျင်းရိမှုပါနေတဲ့ လူငယ်တစ်ယောက်။",
      "bgm": "music/tension.mp3"
     },
     {
      "n": "Santa။",
      "show": {
       "perth": "left",
       "santa": "right"
      }
     },
     {
      "n": "သူ ဝင်လာတဲ့အချိန်မှာ\nBoardroom ရဲ့ လေထုကတောင် နည်းနည်းပြောင်းသွားသလိုပဲ။"
     },
     {
      "n": "Perth က မျက်လုံးမလွှဲနိုင်တော့ဘူး။"
     },
     {
      "n": "ဆံပင်အနည်းငယ်ရှုပ်\nမျက်လုံးစူးစူး\nမအေးမပူ မျက်နှာထား—"
     },
     {
      "q": "Perth ဘာလုပ်မလဲ?",
      "choice": [
       {
        "t": "👀 Santa ကိုပဲ ဆက်ကြည့်နေမယ်",
        "love": 2,
        "flag": "its_him",
        "lines": [
         {
          "n": "Perth ရဲ့ အကြည့်တွေက Santa ဆီမှာပဲ ရပ်တန့်နေတယ်။"
         }
        ]
       },
       {
        "t": "📄 စာရွက်တွေဆီ ပြန်ကြည့်မယ်",
        "love": 0,
        "lines": [
         {
          "n": "Perth က စာရွက်တွေဆီ အကြည့်လွှဲဖို့ ကြိုးစားပေမဲ့... မအောင်မြင်ဘူး။"
         }
        ]
       }
      ]
     },
     {
      "n": "အဲ့ဒီအခဏမှာပဲ..."
     },
     {
      "n": "Perth ရဲ့နှလုံးသားက\n\"သူပဲ\" လို့ ဆုံးဖြတ်လိုက်တယ်။",
      "sfx": "sfx/sparkle.mp3"
     }
    ]
   },
   "m1s3": {
    "title": "ပထမဆုံး လက်ဆွဲနှုတ်ဆက်ခြင်း",
    "bg": "boardroom",
    "bgm": "music/banquet.mp3",
    "lines": [
     {
      "c": "sparents",
      "t": "ဒါက ကျွန်တော်တို့သား Santa Pongsapakပါ",
      "show": {
       "perth": "left",
       "santa": "right"
      }
     },
     {
      "n": "မိဘတွေက မိတ်ဆက်ပေးလိုက်တယ်။"
     },
     {
      "n": "Santa က ခေါင်းညိတ်ပဲ ညိတ်တယ်။\nအပြုံးမရှိဘူး။"
     },
     {
      "c": "pparents",
      "t": "ဒီဘက်က Perth Thanapon ပါ"
     },
     {
      "n": "Perth မိဘတွေ ပြန်မိတ်ဆက်ပေးတဲ့အချိန်—"
     },
     {
      "n": "Santa ရဲ့ မျက်လုံးထဲမှာ\nအလင်းမရှိတဲ့ အရိပ်တစ်ခု ပေါ်လာတယ်။"
     },
     {
      "c": "santa",
      "t": "အဲ့ဒီ CEO ကြီးလား...",
      "think": true
     },
     {
      "n": "သူ့စိတ်ထဲမှာ တိတ်တိတ်ပဲ ရယ်သွားတယ်။"
     },
     {
      "n": "ဘာလို့လဲဆိုတော့\nPerth ဆိုတဲ့နာမည်က\nသူကြားရတိုင်း ချီးကျူးစကားတွေပဲ။"
     },
     {
      "n": "Santa က အဲ့ဒီလို လူမျိုးတွေကို မုန်းတယ်။"
     },
     {
      "n": "Perth က လက်ကို ရှေ့ထုတ်လိုက်တယ်။"
     },
     {
      "c": "perth",
      "t": "တွေ့ရတာ ဝမ်းသာပါတယ် Santa Pongsapak"
     },
     {
      "n": "Santa က ခဏလောက်ကြည့်ပြီးမှ\nလက်ကို အေးအေးဆေးဆေး ဆန့်လိုက်တယ်။"
     },
     {
      "n": "လက်ချင်းထိတဲ့အချိန်—",
      "cg": "cg_handshake",
      "sfx": "sfx/sparkle.mp3",
      "bgm": "music/sunset_love.mp3"
     },
     {
      "n": "Perth ရဲ့ လက်က နွေးတယ်။\nSanta ရဲ့ လက်က အေးနေတယ်။"
     },
     {
      "n": "အဲ့ဒီ touch လေးက\nအနာဂတ်ကို မသိမသာ ချိတ်ဆက်လိုက်သလိုပဲ။",
      "love": 1
     },
     {
      "c": "pparents",
      "t": "သားလေးSanta က ဘာလုပ်နေလဲ",
      "cg": null,
      "bgm": "music/banquet.mp3"
     },
     {
      "n": "Perth မိဘတွေက မေးလိုက်တယ်။"
     },
     {
      "c": "santa",
      "t": "ဘာမှမလုပ်ပါဘူးဗျ"
     },
     {
      "n": "Santa က ချက်ချင်းပြန်ဖြေတယ်။\nအသံထဲမှာ မာနနဲ့ ခံပြောမှုပါနေတယ်။"
     },
     {
      "n": "Perth က နည်းနည်းပြုံးလိုက်တယ်။"
     },
     {
      "c": "perth",
      "t": "အလုပ်မလုပ်တဲ့သူလည်း အချိန်တန်ရင်\nရည်ရွယ်ချက်တစ်ခုတွေ့မှာပါ"
     },
     {
      "n": "Santa က ချက်ချင်း ပြန်ကြည့်လိုက်တယ်။"
     },
     {
      "c": "santa",
      "t": "CEO ကြီးက လူတိုင်းကို သင်ပေးတတ်လား"
     },
     {
      "n": "Boardroom တစ်ခန်းလုံး တိတ်သွားတယ်။"
     },
     {
      "n": "Perth မိဘတွေတောင်\nနည်းနည်းမအေးမသာ ဖြစ်သွားတယ်။"
     },
     {
      "q": "Perth ဘယ်လိုပြန်ဖြေမလဲ?",
      "choice": [
       {
        "t": "💘 \"စိတ်ဝင်စားတဲ့သူကိုပဲ\"",
        "love": 3,
        "flag": "honest",
        "lines": [
         {
          "n": "ဒါပေမဲ့ Perth က မပြန်ခံဘူး။"
         },
         {
          "c": "perth",
          "t": "မဟုတ်ပါဘူး...\nအထူးသဖြင့် စိတ်ဝင်စားတဲ့သူကိုပဲ"
         },
         {
          "n": "Santa ရဲ့ နှလုံးသား တစ်ချက်ခုန်သွားတယ်။\nဒါပေမဲ့ သူ မပြသဘူး။",
          "sfx": "sfx/sparkle.mp3"
         }
        ]
       },
       {
        "t": "😌 ဘာမှမပြောဘဲ ပြုံးနေမယ်",
        "love": 1,
        "lines": [
         {
          "n": "Perth က ဘာမှပြန်မပြောဘဲ နူးညံ့စွာ ပြုံးပြနေရုံပဲ။"
         },
         {
          "n": "အဲ့ဒီအပြုံးက Santa ကို ပိုပြီး စိတ်တိုစေတယ်... ဒါပေမဲ့ နည်းနည်းလေး ရင်ခုန်စေတယ်။"
         }
        ]
       }
      ]
     },
     {
      "n": "အဲဒီနေ့အပြီး\nSanta က Perth ကို\n\"အရမ်းမုန်းစရာကောင်းတဲ့PERTH\" လို့ သတ်မှတ်လိုက်တယ်။",
      "hide": "all",
      "bg": "city",
      "bgm": "music/sunset_love.mp3"
     },
     {
      "n": "Perth ကတော့\nSanta ကို\n\"ကိုယ့်ရဲ့နေရောင်ခြည်လေး SANTA\" လို့ မသိမသာ နာမည်ပေးထားပြီးသား။",
      "show": {
       "perth": "center"
      }
     },
     {
      "n": "သူတို့နှစ်ယောက်လုံး မသိသေးဘူး။",
      "hide": "all"
     },
     {
      "n": "ပထမနေ့အပြီး\nSanta က Perth ကို မျက်လုံးထဲတောင် မထည့်ချင်တော့ဘူး။",
      "bg": "car_night",
      "show": {
       "santa": "center"
      }
     },
     {
      "c": "santa",
      "t": "အရမ်းတည်ကြည်နေတာ မုန်းစရာကောင်းတယ်"
     },
     {
      "n": "Santa က ကားထဲမှာ တိတ်တိတ်ပြောလိုက်တယ်။"
     },
     {
      "n": "မိဘတွေကတော့\nPerth ကို ချီးကျူးစကားတွေ မရပ်နိုင်အောင် ပြောနေကြတယ်။"
     },
     {
      "c": "sparents",
      "t": "Perth က အသက်ငယ်ပေမဲ့ အရမ်းတည်ငြိမ်တယ်"
     },
     {
      "c": "sparents",
      "t": "Company ကို တစ်ယောက်တည်း ကိုင်ထားနိုင်တာ မလွယ်ဘူး"
     },
     {
      "n": "အဲ့ဒီစကားတိုင်းက\nSanta ရဲ့နှလုံးသားကို အနည်းနည်းစီ ထိုးနေတာလိုပဲ။"
     },
     {
      "c": "santa",
      "t": "ကျွန်တော်ကတော့ အဲ့ဒီလို လူမျိုး မဖြစ်ချင်ပါဘူး"
     },
     {
      "n": "Santa က စိတ်မဝင်စားသလို ပြန်ပြောလိုက်တယ်။"
     },
     {
      "end": "m1"
     }
    ]
   }
  }
 }
};
  const I18N = {
 "en": {
  "mls_det_tags": "BL|Modern|CEO|Rich heirs|Enemies to lovers",
  "mls_det_hook": "The calm CEO fell at first sight. The spoiled heir hates him already.",
  "mls_det_syn": "Perth Thanapon, the richest man in Thailand, meets Santa Pongsapak — the spoiled, sharp-tongued son of the country's third-richest family — at a family introduction in a Bangkok boardroom. Perth's heart decides in an instant. Santa decides he can't stand him.",
  "mls_det_play": "Make choices, raise ♥ love, collect CGs and awards.",
  "mls_a_meet": "First Meeting",
  "mls_a_meet_d": "Finish Episode 1.",
  "mls_a_him": "It's Him",
  "mls_a_him_d": "Keep your eyes on Santa.",
  "mls_a_sun": "My Little Sunshine",
  "mls_a_sun_d": "Finish Episode 1 with full ♥ love."
 },
 "ru": {
  "mls_det_tags": "BL|Современность|CEO|Богатые наследники|От вражды к любви",
  "mls_det_hook": "Спокойный директор влюбился с первого взгляда. Избалованный наследник уже его ненавидит.",
  "mls_det_syn": "Перт Танапон, самый богатый человек Таиланда, знакомится с Сантой Понгсапаком — избалованным и дерзким сыном третьей по богатству семьи страны — на семейной встрече в бангкокском зале заседаний. Сердце Перта решает мгновенно. Санта решает, что терпеть его не может.",
  "mls_det_play": "Делайте выбор, повышайте ♥ любовь, собирайте CG и награды.",
  "mls_a_meet": "Первая встреча",
  "mls_a_meet_d": "Пройдите эпизод 1.",
  "mls_a_him": "Это он",
  "mls_a_him_d": "Не отводите глаз от Санты.",
  "mls_a_sun": "Моё маленькое солнышко",
  "mls_a_sun_d": "Пройдите эпизод 1 с полной ♥ любовью."
 },
 "es": {
  "mls_det_tags": "BL|Moderno|CEO|Herederos ricos|De enemigos a amantes",
  "mls_det_hook": "El sereno CEO se enamoró a primera vista. El heredero consentido ya lo odia.",
  "mls_det_syn": "Perth Thanapon, el hombre más rico de Tailandia, conoce a Santa Pongsapak, el hijo consentido y respondón de la tercera familia más rica del país, en una presentación familiar en una sala de juntas de Bangkok. El corazón de Perth decide al instante. Santa decide que no lo soporta.",
  "mls_det_play": "Elige, sube el ♥ amor, colecciona CG y premios.",
  "mls_a_meet": "El primer encuentro",
  "mls_a_meet_d": "Termina el episodio 1.",
  "mls_a_him": "Es él",
  "mls_a_him_d": "No apartes la vista de Santa.",
  "mls_a_sun": "Mi pequeño rayo de sol",
  "mls_a_sun_d": "Termina el episodio 1 con el ♥ amor al máximo."
 },
 "my": {
  "mls_det_tags": "BL|ခေတ်သစ်|CEO|သူဌေးသား|မုန်းရာက ချစ်ခြင်း",
  "mls_det_hook": "တည်ငြိမ်တဲ့ CEO က ပထမဆုံးမြင်ကတည်းက ချစ်သွားတယ်။ အလိုလိုက်ခံ လူဆိုးလေးကတော့ သူ့ကို မုန်းနေပြီ။",
  "mls_det_syn": "ထိုင်းနိုင်ငံရဲ့ အချမ်းသာဆုံး CEO Perth Thanapon နဲ့ တတိယအချမ်းသာဆုံးမိသားစုက ဆိုးသွမ်းပြီး ပြန်ခံပြောတတ်တဲ့ Santa Pongsapak တို့ ဘန်ကောက်က Boardroom မှာ မိဘတွေရဲ့ မိတ်ဆက်ပွဲမှာ ပထမဆုံးတွေ့ကြတယ်။ Perth ရဲ့နှလုံးသားက ချက်ချင်း \"သူပဲ\" လို့ဆုံးဖြတ်လိုက်ပေမဲ့ Santa ကတော့ သူ့ကို မုန်းစရာကောင်းတယ်လို့ သတ်မှတ်လိုက်တယ်။",
  "mls_det_play": "ရွေးချယ်မှုလုပ်ပါ၊ ♥ အချစ်တိုးပါ၊ CG နဲ့ ဆုတွေ စုဆောင်းပါ။",
  "mls_a_meet": "ပထမဆုံးတွေ့ဆုံမှု",
  "mls_a_meet_d": "Episode 1 ကို ပြီးအောင်ဖတ်ပါ။",
  "mls_a_him": "သူပဲ",
  "mls_a_him_d": "Santa ကိုပဲ ဆက်ကြည့်နေပါ။",
  "mls_a_sun": "My Little Sunshine",
  "mls_a_sun_d": "Episode 1 ကို ♥ အပြည့်နဲ့ ပြီးအောင်ဖတ်ပါ။"
 }
};
  const base = (window.VN_I18N = window.VN_I18N || {});
  for (const l in I18N) base[l] = { ...(base[l] || {}), ...I18N[l] };
  (window.VN_EXTRA_GAMES = window.VN_EXTRA_GAMES || []).push({
    g: "mls", stories: STORIES, theme: "sun", logoMark: '<i class="sunmk"></i>', css: "@import url(\"https://fonts.googleapis.com/css2?family=Pacifico&family=Quicksand:wght@500;600;700&display=swap\");\n/* ===== My Little Sunshine \u00b7 \"Sunshine\" theme (modern, warm, bright) ===== */\n#efvn.ef-th-sun{font-family:\"Quicksand\",\"DM Sans\",\"Noto Sans Myanmar\",sans-serif}\n#efvn.ef-th-sun .ef-box{background:linear-gradient(180deg,rgba(255,252,245,.96),rgba(255,241,226,.95));color:#4a2c22;border:0;border-radius:26px;box-shadow:0 14px 40px rgba(120,40,20,.35),inset 0 0 0 2px rgba(255,170,110,.45)}\n#efvn.ef-th-sun .ef-box::before{content:\"\";position:absolute;left:18px;right:18px;top:0;height:4px;border-radius:0 0 4px 4px;background:linear-gradient(90deg,#ffb347,#ff7a6b,#ff9ec4)}\n#efvn.ef-th-sun .ef-name{top:-18px;left:18px;padding:6px 16px 6px 12px;border-radius:14px 14px 14px 4px;color:#fff !important;background:linear-gradient(120deg,#ff9a3c,#ff6f7d) !important;box-shadow:0 6px 16px rgba(255,111,125,.45);font-family:\"Quicksand\",sans-serif;font-weight:700}\n#efvn.ef-th-sun .ef-name::before{content:\"\u2600 \";font-size:12px}\n#efvn.ef-th-sun .ef-text{color:#4a2c22;font-weight:600}\n#efvn.ef-th-sun .ef-text.think{color:#b85a4a;font-style:italic}\n#efvn.ef-th-sun .ef-next{color:#ff6f7d}\n#efvn.ef-th-sun .ef-tools button{background:rgba(255,150,100,.14);color:#a5523f}\n#efvn.ef-th-sun .ef-tools button.on{background:linear-gradient(120deg,#ff9a3c,#ff6f7d);color:#fff}\n#efvn.ef-th-sun .ef-chip{background:rgba(255,250,242,.88);color:#7a3b2c;border:0;box-shadow:0 4px 14px rgba(0,0,0,.18)}\n#efvn.ef-th-sun .ef-chip.love b{color:#ff5f7a}\n#efvn.ef-th-sun .ef-ib{background:rgba(255,250,242,.9);color:#7a3b2c;border:0}\n#efvn.ef-th-sun .ef-choice{background:linear-gradient(180deg,rgba(255,170,120,.25),rgba(60,20,40,.55))}\n#efvn.ef-th-sun .ef-choice h4{color:#fff;font-size:17px;text-shadow:0 2px 10px rgba(0,0,0,.5)}\n#efvn.ef-th-sun .ef-choice button{background:rgba(255,252,246,.97);color:#4a2c22;border:0;border-radius:22px;font-weight:700;box-shadow:0 10px 26px rgba(90,30,20,.35),inset 4px 0 0 #ff8a5c}\n#efvn.ef-th-sun .ef-home{background:linear-gradient(180deg,transparent 28%,rgba(255,140,90,.25) 46%,rgba(78,28,52,.88) 66%,rgba(46,16,38,.98) 86%)}\n#efvn.ef-th-sun .ef-load{background:linear-gradient(180deg,transparent 28%,rgba(255,140,90,.25) 50%,rgba(46,16,38,.98) 86%)}\n#efvn.ef-th-sun .ef-logo b{font-family:\"Pacifico\",\"Noto Sans Myanmar\",cursive;font-weight:400;font-size:42px;line-height:1.2;background:linear-gradient(180deg,#fff7c2,#ffc35a 45%,#ff7b6b);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 14px rgba(120,30,20,.55))}\n#efvn.ef-th-sun .ef-logo span{color:#ffd9a8;letter-spacing:.28em}\n#efvn.ef-th-sun .sunmk{display:block;width:58px;height:58px;margin:0 auto 6px;border-radius:50%;background:radial-gradient(circle,#fff6c4 0 34%,#ffc34d 35% 52%,transparent 53%),conic-gradient(from 0deg,#ffb347 0 6%,transparent 6% 12.5%,#ffb347 12.5% 18.5%,transparent 18.5% 25%,#ffb347 25% 31%,transparent 31% 37.5%,#ffb347 37.5% 43.5%,transparent 43.5% 50%,#ffb347 50% 56%,transparent 56% 62.5%,#ffb347 62.5% 68.5%,transparent 68.5% 75%,#ffb347 75% 81%,transparent 81% 87.5%,#ffb347 87.5% 93.5%,transparent 93.5%);-webkit-mask:radial-gradient(circle,#000 70%,transparent 71%);mask:radial-gradient(circle,#000 70%,transparent 71%);filter:drop-shadow(0 0 14px rgba(255,190,80,.8));animation:sunSpin 18s linear infinite}\n@keyframes sunSpin{to{transform:rotate(360deg)}}\n#efvn.ef-th-sun .ef-btn{background:rgba(255,250,242,.12);border:1px solid rgba(255,200,150,.45);border-radius:999px;color:#fff;font-family:\"Quicksand\",sans-serif;font-weight:700}\n#efvn.ef-th-sun .ef-btn.gold{background:linear-gradient(115deg,#ffd25e,#ff9a3c 50%,#ff6f7d);color:#fff;border:0;text-shadow:0 1px 4px rgba(150,40,20,.4);box-shadow:0 10px 26px rgba(255,120,90,.45)}\n#efvn.ef-th-sun .ef-row button{background:rgba(255,250,242,.1);border:1px solid rgba(255,200,150,.35);border-radius:20px}\n#efvn.ef-th-sun .ef-page{background:linear-gradient(180deg,#3a1530,#5a2236 50%,#2a0f24)}\n#efvn.ef-th-sun .ef-page h3,#efvn.ef-th-sun .ef-ch-h{color:#ffc35a}\n#efvn.ef-th-sun .ef-card{background:rgba(255,240,225,.08);border-color:rgba(255,180,130,.22);border-radius:20px}\n#efvn.ef-th-sun .ef-card .acts button{background:linear-gradient(115deg,#ffd25e,#ff7b6b);color:#fff;border:0}\n#efvn.ef-th-sun .ef-end{background:linear-gradient(180deg,rgba(255,150,100,.55),rgba(60,20,44,.92))}\n#efvn.ef-th-sun .ef-end h2{font-family:\"Pacifico\",\"Noto Sans Myanmar\",cursive;font-weight:400;color:#fff4c8}\n#efvn.ef-th-sun.ef-my .ef-end h2{font-family:\"Noto Sans Myanmar\",sans-serif;font-weight:800}\n#efvn.ef-th-sun .ef-load .pb i{background:linear-gradient(90deg,#ffd25e,#ff6f7d);box-shadow:0 0 10px #ff9a3c}\n#efvn.ef-th-sun .ef-load p{color:#ffd9a8}\n#efvn.ef-th-sun .ef-toast{background:linear-gradient(120deg,#fff5e0,#ffe0c4);color:#7a3b2c}\n#efvn.ef-th-sun .ef-dlg>div{background:linear-gradient(180deg,#fff8ee,#ffe9d6);color:#4a2c22}\n#efvn.ef-th-sun .ef-dlg h4{color:#d4553f}\n/* launcher tile + details sheet */\n.ef-tile.ef-th-sun::after{background:linear-gradient(180deg,rgba(0,0,0,0) 36%,rgba(255,120,80,.35) 58%,rgba(70,20,40,.96))}\n.ef-tile.ef-th-sun b{font-family:\"Pacifico\",\"Noto Sans Myanmar\",cursive !important;font-weight:400;font-size:18px;line-height:1.25;color:#fff2c0}\n.ef-tile.ef-th-sun .ef-play{background:linear-gradient(115deg,#ffd25e,#ff7b6b);color:#fff}\n.ef-tile.ef-th-sun .ef-bl{background:linear-gradient(120deg,#ffb347,#ff6f7d)}\n.ef-det.ef-th-sun .sh{background:linear-gradient(180deg,#5a2236,#2a0f24)}\n.ef-det.ef-th-sun .hero::after{background:linear-gradient(180deg,transparent 45%,#5a2236)}\n.ef-det.ef-th-sun h3{font-family:\"Pacifico\",\"Noto Sans Myanmar\",cursive;font-weight:400;color:#ffd25e}\n.ef-det.ef-th-sun .by{color:#ffc39a}\n.ef-det.ef-th-sun .tags span{background:rgba(255,170,90,.16);color:#ffcf9a;box-shadow:inset 0 0 0 1px rgba(255,170,90,.4)}\n.ef-det.ef-th-sun p.hk{font-family:\"Quicksand\",sans-serif;font-style:normal;font-weight:700;color:#ffe0c0}\n.ef-det.ef-th-sun .go{background:linear-gradient(115deg,#ffd25e,#ff7b6b);color:#fff}\n#efvn.ef-th-sun .ef-dlg .ef-btn{color:#7a3b2c;background:rgba(255,255,255,.7);border-color:rgba(255,120,80,.4)}\n#efvn.ef-th-sun .ef-dlg .ef-btn.gold{color:#fff;background:linear-gradient(115deg,#ffd25e,#ff9a3c 50%,#ff6f7d)}\n#efvn.ef-th-sun h2,#efvn.ef-th-sun .ef-page h3{font-family:\"Pacifico\",\"Noto Sans Myanmar\",cursive !important;font-weight:400 !important;color:#ffd25e}\n", icon: "icon_my_little_sunshine", det: "mls_det_", share: "share_mls1",
    titleBgm: "music/sunset_love.mp3",
    ost: [["sunset_love", "My Little Sunshine"], ["garden_day", "Bangkok Evening"], ["title", "The Boardroom"], ["tension", "It's Him"], ["banquet", "The Introduction"]],
    ach: [
      { id: "mls_ep1_clear", icon: "🤝", name: "mls_a_meet", desc: "mls_a_meet_d", coins: 30 },
      { id: "mls_its_him", icon: "💓", name: "mls_a_him", desc: "mls_a_him_d", coins: 10 },
      { id: "mls_sunshine", icon: "☀️", name: "mls_a_sun", desc: "mls_a_sun_d", coins: 20 },
    ],
    achRules(P, give, S) {
      if (P.done.includes("m1s3")) give("mls_ep1_clear");
      if ((P.flagsEver || []).includes("its_him")) give("mls_its_him");
      if (P.done.includes("m1s3") && (P.best || 0) >= S.loveMax) give("mls_sunshine");
    },
  });
})();
