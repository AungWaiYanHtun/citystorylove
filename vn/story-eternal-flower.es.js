/* Eternal Flower — Season 1 · Spanish (Español) version. Same structure as story-eternal-flower.js (English).
   Edit text only; keep lines, choices and petals in the same order as the other languages. */
(window.VN_STORIES = window.VN_STORIES || {}).es = {
 "lang": "es",
 "langName": "Español",
 "id": "eternal-flower",
 "title": "Flor Eterna",
 "subtitle": "Perth y Santa · Temporada 1",
 "author": "Aura",
 "cover": "cg_eternal_flower",
 "unlockCoins": 30,
 "loveMax": 10,
 "trueLove": 8,
 "chars": {
  "perth": {
   "name": "Perth",
   "img": "char/perth.webp",
   "color": "#f0d39b"
  },
  "santa": {
   "name": "Santa",
   "img": "char/santa.webp",
   "color": "#9cc4ff"
  },
  "brother": {
   "name": "Hermano mayor",
   "img": "char/brother.webp",
   "color": "#e79a8a"
  },
  "secretary": {
   "name": "Secretario",
   "img": "char/secretary.webp",
   "color": "#b9c7d8"
  },
  "soldier": {
   "name": "Soldado",
   "img": "char/soldier.webp",
   "color": "#ffb36b"
  },
  "darkenval": {
   "name": "Rey de Darkenval",
   "img": "char/darkenval.webp",
   "color": "#e0566b"
  },
  "general": {
   "name": "General Kraisorn",
   "img": "char/general.webp",
   "color": "#e0a050"
  },
  "rayan": {
   "name": "Príncipe Rayan",
   "img": "char/rayan.webp",
   "color": "#b49cff"
  }
 },
 "cgs": [
  {
   "id": "cg_eternal_flower",
   "name": "Flor Eterna"
  },
  {
   "id": "balcony",
   "name": "Palacio de Sukumpantanasam"
  },
  {
   "id": "oudompoch_garden",
   "name": "Jardín de Oudompoch"
  },
  {
   "id": "hall",
   "name": "El banquete de la alianza"
  },
  {
   "id": "sunset_garden",
   "name": "Jardín al atardecer"
  },
  {
   "id": "war",
   "name": "Darkenval"
  },
  {
   "id": "cg_hug",
   "name": "El abrazo"
  },
  {
   "id": "cg_promise",
   "name": "Promesa a la luz de la luna"
  },
  {
   "id": "balcony_night",
   "name": "El balcón del palacio de noche"
  },
  {
   "id": "border_field",
   "name": "La llanura fronteriza"
  },
  {
   "id": "cg_flashback",
   "name": "Hace mil años"
  },
  {
   "id": "santa_room",
   "name": "La habitación de Santa"
  },
  {
   "id": "cg_kiss",
   "name": "El primer beso"
  }
 ],
 "chapters": [
  {
   "id": "ep1",
   "title": "Episodio 1",
   "name": "Flor Eterna",
   "scenes": [
    "s1",
    "s2",
    "s3",
    "s4",
    "s5",
    "s6"
   ]
  },
  {
   "id": "ep2",
   "title": "Episodio 2",
   "name": "La guerra de Darkenval",
   "scenes": [
    "e2s1",
    "e2s2",
    "e2s3",
    "e2s4"
   ]
  },
  {
   "id": "ep3",
   "title": "Episodio 3",
   "name": "Próximamente...",
   "soon": true
  }
 ],
 "scenes": {
  "s1": {
   "title": "El nuevo rey",
   "free": true,
   "bg": "balcony",
   "bgm": "music/palace_morning.mp3",
   "lines": [
    {
     "n": "Una mañana cubierta de nubes.",
     "video": "video/opening.mp4"
    },
    {
     "n": "El gran palacio del Reino de Sukumpantanasam resplandecía bajo la luz del sol."
    },
    {
     "n": "Un nuevo rey... su nombre, Perth Thanapon Sukumpantanasam.",
     "show": {
      "perth": "center"
     }
    },
    {
     "n": "Era joven, pero gobernaba su reino con sabiduría."
    },
    {
     "n": "Mientras Perth estaba en el balcón del palacio, su hermano mayor se le acercó.",
     "show": {
      "perth": "left",
      "brother": "right"
     }
    },
    {
     "c": "brother",
     "t": "Perth... ahora eres rey. Ya es hora de que encuentres una reina."
    },
    {
     "n": "Perth sonrió en silencio."
    },
    {
     "c": "perth",
     "t": "Hermano... a una reina no se la elige solo por su belleza. Debe ser alguien capaz de proteger este reino a mi lado."
    },
    {
     "n": "Su hermano mayor asintió."
    },
    {
     "c": "brother",
     "t": "Entonces hay un reino que quiero que conozcas... el Reino de Oudompoch."
    },
    {
     "n": "Un leve brillo se encendió en los ojos de Perth.",
     "petal": true
    },
    {
     "c": "perth",
     "t": "Su rey... Santa Pongsapak Oudompoch... ¿verdad?"
    },
    {
     "c": "brother",
     "t": "Así es. Es un rey joven, igual que tú. Brillante en la batalla. Y... ama profundamente a su pueblo."
    },
    {
     "n": "Perth miró a lo lejos."
    },
    {
     "c": "perth",
     "t": "Me gustaría conocer a alguien así..."
    },
    {
     "q": "¿Qué hará Perth?",
     "choice": [
      {
       "t": "✍️ Escribir la invitación yo mismo",
       "love": 2,
       "flag": "letter_self",
       "lines": [
        {
         "c": "perth",
         "t": "Escribiré la invitación yo mismo."
        },
        {
         "c": "brother",
         "t": "¿Tú mismo? De verdad te interesa, ¿eh?"
        },
        {
         "c": "perth",
         "t": "...Hermano, por favor."
        }
       ]
      },
      {
       "t": "📜 Pedirle a mi hermano que la prepare",
       "love": 1,
       "lines": [
        {
         "c": "perth",
         "t": "Hermano... ¿podrías encargarte de la invitación?"
        },
        {
         "c": "brother",
         "t": "Muy bien. Me ocuparé personalmente."
        }
       ]
      }
     ]
    }
   ]
  },
  "s2": {
   "title": "El rey de Oudompoch",
   "free": true,
   "bg": "oudompoch_garden",
   "bgm": "music/garden_day.mp3",
   "lines": [
    {
     "n": "Algún tiempo después... el palacio del Reino de Oudompoch.",
     "hide": "all"
    },
    {
     "n": "Santa Pongsapak Oudompoch paseaba por el jardín del palacio.",
     "show": {
      "santa": "center"
     }
    },
    {
     "n": "Su secretario se acercó corriendo a toda prisa.",
     "show": {
      "santa": "left",
      "secretary": "right"
     },
     "sfx": "sfx/footsteps.mp3"
    },
    {
     "c": "secretary",
     "t": "Majestad... el Reino de Sukumpantanasam ha enviado una invitación."
    },
    {
     "c": "santa",
     "t": "¿Para qué?"
    },
    {
     "c": "secretary",
     "t": "Una cumbre de alianza... y quizás... también la elección de un consorte real."
    },
    {
     "n": "Santa sonrió en silencio."
    },
    {
     "c": "santa",
     "t": "¿El rey llamado Perth Thanapon...?"
    },
    {
     "c": "secretary",
     "t": "Sí, Majestad."
    },
    {
     "if": "letter_self",
     "lines": [
      {
       "c": "secretary",
       "t": "Y la invitación fue escrita a mano por el mismo rey Perth."
      },
      {
       "c": "santa",
       "t": "...¿De su puño y letra?"
      }
     ]
    },
    {
     "n": "Una chispa de interés brilló en los ojos de Santa.",
     "petal": true
    },
    {
     "c": "santa",
     "t": "Entonces iremos..."
    },
    {
     "q": "¿Qué regalo llevará Santa?",
     "choice": [
      {
       "t": "🌸 Un loto del jardín del palacio",
       "love": 2,
       "flag": "gift_lotus",
       "lines": [
        {
         "c": "santa",
         "t": "Seguro que ya tiene espadas y oro de sobra... pero este pequeño loto es el corazón de mi reino."
        },
        {
         "c": "secretary",
         "t": "Majestad... está sonriendo."
        }
       ]
      },
      {
       "t": "⚔️ La espada de plata de Oudompoch",
       "love": 1,
       "flag": "gift_sword",
       "lines": [
        {
         "c": "santa",
         "t": "El mejor regalo para un rey es una espada para proteger su reino."
        }
       ]
      }
     ]
    }
   ]
  },
  "s3": {
   "title": "El primer encuentro",
   "bg": "hall",
   "bgm": "music/banquet.mp3",
   "lines": [
    {
     "n": "Dos semanas después...",
     "hide": "all"
    },
    {
     "n": "Un gran banquete de alianza se celebraba en el palacio de Sukumpantanasam.",
     "show": {
      "perth": "left"
     }
    },
    {
     "n": "Y entonces... las enormes puertas del palacio se abrieron de par en par.",
     "sfx": "sfx/door.mp3"
    },
    {
     "n": "Entró el rey del Reino de Oudompoch, Santa Pongsapak Oudompoch.",
     "show": {
      "santa": "right"
     }
    },
    {
     "n": "En ese instante, la mirada de Perth fue directo hacia Santa."
    },
    {
     "n": "Por un momento, todo quedó en silencio. Santa también miraba a Perth."
    },
    {
     "n": "Y en la mente de ambos había un solo pensamiento..."
    },
    {
     "n": "«Yo... siento que ya conocía a esta persona...»",
     "think": true,
     "petal": true
    },
    {
     "q": "¿Cómo recibirá Perth a Santa?",
     "choice": [
      {
       "t": "👑 Bajar y recibirlo yo mismo",
       "love": 2,
       "lines": [
        {
         "n": "Perth descendió frente al trono y caminó hacia Santa en persona. Los susurros recorrieron el salón del banquete."
        }
       ]
      },
      {
       "t": "🙏 Esperarlo frente al trono",
       "love": 1,
       "lines": [
        {
         "n": "Perth se mantuvo erguido frente al trono y esperó. Solo cuando Santa llegó, dio un paso al frente."
        }
       ]
      }
     ]
    },
    {
     "n": "Perth se acercó y le tomó la mano."
    },
    {
     "c": "perth",
     "t": "Bienvenido al Reino de Sukumpantanasam, rey Santa Pongsapak."
    },
    {
     "n": "Santa sonrió."
    },
    {
     "c": "santa",
     "t": "Mi más sincero agradecimiento... rey Perth Thanapon."
    },
    {
     "if": "gift_lotus",
     "lines": [
      {
       "n": "Santa colocó una flor de loto en la mano de Perth.",
       "love": 1
      },
      {
       "c": "perth",
       "t": "¿Un loto...?"
      },
      {
       "c": "santa",
       "t": "Es el corazón de mi reino."
      }
     ]
    },
    {
     "if": "gift_sword",
     "lines": [
      {
       "n": "El secretario de Santa presentó una espada de plata."
      },
      {
       "c": "perth",
       "t": "Es preciosa... una espada para proteger el reino."
      },
      {
       "c": "santa",
       "t": "Para protegerlo junto a usted."
      }
     ]
    },
    {
     "n": "Perth habló en voz baja."
    },
    {
     "c": "perth",
     "t": "Llámame simplemente Perth..."
    },
    {
     "n": "El corazón de Santa latió un poco más rápido."
    },
    {
     "c": "santa",
     "t": "Entonces... llámame simplemente Santa..."
    },
    {
     "n": "Y ese mismo día, los destinos de los dos reyes de dos reinos comenzaron a entrelazarse."
    }
   ]
  },
  "s4": {
   "title": "Flor Eterna",
   "bg": "sunset_garden",
   "bgm": "music/sunset_love.mp3",
   "lines": [
    {
     "n": "Atardecer en el gran palacio de Sukumpantanasam.",
     "hide": "all"
    },
    {
     "n": "La luz del sol tocaba las cúpulas doradas del palacio y las hacía brillar."
    },
    {
     "n": "Perth Thanapon Sukumpantanasam estaba de pie en el jardín.",
     "show": {
      "perth": "center"
     }
    },
    {
     "n": "«Santa...»",
     "think": true
    },
    {
     "n": "Justo entonces, una voz lo llamó desde el otro lado."
    },
    {
     "c": "santa",
     "t": "¿Rey Perth?",
     "offstage": true
    },
    {
     "n": "Perth se dio la vuelta. Santa Pongsapak Oudompoch.",
     "show": {
      "perth": "left",
      "santa": "right"
     }
    },
    {
     "n": "Al ver a Santa de pie bajo la luz, el corazón de Perth dio un vuelco.",
     "petal": true
    },
    {
     "n": "Perth sonrió."
    },
    {
     "c": "perth",
     "t": "Santa... ¿te gusta pasear por el jardín al atardecer?"
    },
    {
     "n": "Santa se acercó un poco más."
    },
    {
     "c": "santa",
     "t": "Sí... sobre todo en lugares tranquilos como este."
    },
    {
     "n": "Perth se detuvo junto a un árbol en flor."
    },
    {
     "c": "perth",
     "t": "¿Conoces esta flor?"
    },
    {
     "n": "Santa negó con la cabeza."
    },
    {
     "c": "santa",
     "t": "No..."
    },
    {
     "n": "Perth la tocó suavemente con la mano.",
     "cg": "cg_eternal_flower",
     "sfx": "sfx/sparkle.mp3"
    },
    {
     "c": "perth",
     "t": "En Sukumpantanasam llamamos a esta flor la «Flor Eterna»."
    },
    {
     "c": "santa",
     "t": "¿Por qué?"
    },
    {
     "n": "La mirada de Perth se suavizó."
    },
    {
     "c": "perth",
     "t": "Representa un amor que nunca termina."
    },
    {
     "n": "Santa sonrió en silencio.",
     "cg": null
    },
    {
     "c": "santa",
     "t": "Nunca imaginé que un rey pudiera ser tan romántico..."
    },
    {
     "n": "Perth se rio."
    },
    {
     "c": "perth",
     "t": "¿Entonces crees que un rey no puede ser romántico, Santa?"
    },
    {
     "n": "Santa lo miró directamente a los ojos."
    },
    {
     "c": "santa",
     "t": "No... en realidad..."
    },
    {
     "n": "Perth se acercó un poco más."
    },
    {
     "c": "perth",
     "t": "¿Qué?"
    },
    {
     "n": "Santa respiró hondo."
    },
    {
     "c": "santa",
     "t": "No eres la clase de persona que esperaba, Perth..."
    },
    {
     "n": "Perth respondió en voz baja."
    },
    {
     "c": "perth",
     "t": "¿Para bien... o para mal?"
    },
    {
     "n": "Santa se rio."
    },
    {
     "c": "santa",
     "t": "Para bien, por supuesto..."
    }
   ]
  },
  "s5": {
   "title": "Reyes solitarios",
   "bg": "sunset_garden",
   "bgm": "music/sunset_love.mp3",
   "lines": [
    {
     "n": "Por un momento, hubo silencio.",
     "show": {
      "perth": "left",
      "santa": "right"
     }
    },
    {
     "n": "La luz del sol caía entre ellos como un único rayo de luz.",
     "petal": true
    },
    {
     "c": "perth",
     "t": "Santa..."
    },
    {
     "c": "santa",
     "t": "¿Sí?"
    },
    {
     "c": "perth",
     "t": "¿Cómo se siente... ser rey?"
    },
    {
     "n": "Santa lo pensó un momento."
    },
    {
     "c": "santa",
     "t": "A veces... es solitario..."
    },
    {
     "q": "¿Cómo responderá Perth?",
     "choice": [
      {
       "t": "🤝 Tomar suavemente la mano de Santa",
       "love": 3,
       "flag": "held_hand",
       "lines": [
        {
         "n": "Perth tomó suavemente la mano de Santa. Los dedos de Santa se tensaron un instante... pero no se apartó."
        }
       ]
      },
      {
       "t": "🌅 Quedarme a su lado sin decir nada",
       "love": 2,
       "lines": [
        {
         "n": "Perth no dijo nada. Simplemente se quedó junto a Santa, con los hombros casi rozándose."
        }
       ]
      }
     ]
    },
    {
     "n": "La mirada de Perth se suavizó."
    },
    {
     "c": "perth",
     "t": "A mí me pasa lo mismo..."
    },
    {
     "n": "Santa se sorprendió."
    },
    {
     "c": "santa",
     "t": "¿Incluso a un rey tan fuerte como tú?"
    },
    {
     "n": "Perth habló con dulzura."
    },
    {
     "c": "perth",
     "t": "Un rey debe proteger a su pueblo... pero a veces... no hay nadie que proteja al propio rey..."
    },
    {
     "n": "Santa miró a Perth en silencio. Luego, lentamente, habló."
    },
    {
     "c": "santa",
     "t": "Creo que ahora sí lo hay..."
    },
    {
     "c": "perth",
     "t": "¿Quién?"
    },
    {
     "n": "Santa sonrió."
    },
    {
     "c": "santa",
     "t": "Tú, Majestad..."
    },
    {
     "n": "El corazón de Perth perdió por completo el ritmo."
    },
    {
     "c": "perth",
     "t": "Santa..."
    },
    {
     "n": "Sin darse cuenta, Perth atrajo a Santa entre sus brazos.",
     "cg": "cg_hug",
     "video": "video/hug.mp4"
    },
    {
     "c": "santa",
     "t": "...¿Perth?"
    },
    {
     "c": "perth",
     "t": "Solo un momento... déjame quedarme así."
    },
    {
     "n": "Los brazos de Santa rodearon lentamente la espalda de Perth y lo abrazaron con la misma fuerza.",
     "love": 1
    },
    {
     "n": "En ese momento, un soldado llegó corriendo hacia ellos.",
     "sfx": "sfx/footsteps.mp3",
     "show": {
      "soldier": "center"
     },
     "cg": null
    },
    {
     "c": "soldier",
     "t": "¡Rey Perth!"
    }
   ]
  },
  "s6": {
   "title": "Se acerca la guerra",
   "bg": "sunset_garden",
   "bgm": "music/tension.mp3",
   "lines": [
    {
     "n": "Perth se dio la vuelta.",
     "show": {
      "perth": "left",
      "soldier": "center",
      "santa": "right"
     }
    },
    {
     "c": "perth",
     "t": "¿Qué ocurre?"
    },
    {
     "c": "soldier",
     "t": "¡Noticias urgentes, Majestad!"
    },
    {
     "n": "El rostro de Perth se endureció."
    },
    {
     "c": "perth",
     "t": "Habla..."
    },
    {
     "n": "El soldado bajó la voz."
    },
    {
     "c": "soldier",
     "t": "Un reino del norte... está reuniendo un ejército..."
    },
    {
     "c": "santa",
     "t": "¿Qué reino?"
    },
    {
     "n": "El soldado dudó antes de responder."
    },
    {
     "c": "soldier",
     "t": "El Reino de Darkenval...",
     "bg": "war",
     "sfx": "sfx/thunder.mp3"
    },
    {
     "n": "Los ojos de Perth se enfriaron al instante. Santa también guardó silencio.",
     "petal": true
    },
    {
     "c": "perth",
     "t": "La guerra... se acerca...",
     "hide": [
      "soldier"
     ]
    },
    {
     "n": "Santa se puso al lado de Perth."
    },
    {
     "c": "santa",
     "t": "Entonces... la enfrentaremos juntos..."
    },
    {
     "n": "Perth miró a Santa."
    },
    {
     "c": "perth",
     "t": "Mientras esté contigo... no hay guerra que deba temer..."
    },
    {
     "ifLove": 8,
     "flagOn": "true_heart",
     "lines": [
      {
       "n": "La mano de Santa encontró la de Perth y la apretó con fuerza.",
       "sfx": "sfx/sparkle.mp3"
      },
      {
       "c": "santa",
       "t": "Es una promesa... Perth."
      },
      {
       "c": "perth",
       "t": "Una promesa... Santa."
      }
     ]
    },
    {
     "n": "Santa alzó la mirada hacia él, y el mundo entero quedó en silencio.",
     "bgm": "music/kiss.mp3"
    },
    {
     "n": "Bajo la Flor Eterna, Perth se inclinó... y sus labios se encontraron.",
     "video": "video/kiss.mp4",
     "cg": "cg_kiss",
     "sfx": "sfx/sparkle.mp3"
    },
    {
     "n": "«Así que esto es... un amor que nunca termina.»",
     "think": true
    },
    {
     "c": "santa",
     "t": "No me sueltes... Perth."
    },
    {
     "c": "perth",
     "t": "Nunca... Santa."
    },
    {
     "n": "Pasó una brisa de atardecer.",
     "cg": null,
     "bgm": "music/tension.mp3"
    },
    {
     "n": "Y en esa brisa... los destinos de los dos reyes se fueron uniendo poco a poco."
    },
    {
     "n": "Pero... había algo que aún no sabían."
    },
    {
     "n": "Que esta guerra... cambiaría sus vidas para siempre."
    },
    {
     "end": "ep1"
    }
   ]
  },
  "e2s1": {
   "title": "Una promesa bajo la luna",
   "bg": "balcony_night",
   "bgm": "music/title.mp3",
   "free": true,
   "lines": [
    {
     "n": "Noche...",
     "hide": "all"
    },
    {
     "n": "Todo el palacio de Sukumpantanasam brillaba con luces."
    },
    {
     "n": "En el balcón superior del palacio, Perth Thanapon Sukumpantanasam estaba solo.",
     "show": {
      "perth": "center"
     }
    },
    {
     "n": "Soplaba el viento, y a lo lejos las puertas del castillo crujían suavemente."
    },
    {
     "n": "Los pensamientos de Perth solo giraban en torno a la guerra."
    },
    {
     "c": "perth",
     "t": "Darkenval..."
    },
    {
     "n": "En ese momento, una voz sonó a sus espaldas."
    },
    {
     "c": "santa",
     "t": "Perth...",
     "offstage": true
    },
    {
     "n": "Perth se dio la vuelta."
    },
    {
     "n": "Santa Pongsapak Oudompoch.",
     "show": {
      "perth": "left",
      "santa": "right"
     }
    },
    {
     "n": "Estaba allí, bajo la tenue luz."
    },
    {
     "c": "perth",
     "t": "¿Todavía no duermes, Santa?"
    },
    {
     "n": "Santa se acercó y se detuvo junto al borde del balcón."
    },
    {
     "c": "santa",
     "t": "No puedo dormir..."
    },
    {
     "n": "La mirada de Perth se suavizó un poco."
    },
    {
     "c": "perth",
     "t": "¿Por la guerra?"
    },
    {
     "c": "santa",
     "t": "Sí... Pero..."
    },
    {
     "c": "perth",
     "t": "¿Pero qué?"
    },
    {
     "n": "Santa miró a Perth directamente."
    },
    {
     "c": "santa",
     "t": "También me preocupo por ti..."
    },
    {
     "c": "perth",
     "t": "¿Por mí?"
    },
    {
     "c": "santa",
     "t": "Eres un rey... No quiero verte en peligro..."
    },
    {
     "q": "¿Qué hará Perth?",
     "choice": [
      {
       "t": "🤍 Apartar con ternura el cabello de los ojos de Santa",
       "love": 2,
       "flag": "brush_hair",
       "lines": [
        {
         "n": "Perth apartó con suavidad un mechón de los ojos de Santa. Santa no se apartó."
        }
       ]
      },
      {
       "t": "🌙 Mirar la luna y sonreír",
       "love": 1,
       "lines": [
        {
         "n": "Perth alzó la vista hacia la luna y sonrió levemente, como si las palabras de Santa hubieran templado la fría noche."
        }
       ]
      }
     ]
    },
    {
     "n": "Perth guardó silencio."
    },
    {
     "n": "Solo quedaban el sonido del viento y sus respiraciones."
    },
    {
     "n": "Perth se acercó un poco más.",
     "show": {
      "perth": "left",
      "santa": "right"
     }
    },
    {
     "c": "perth",
     "t": "Santa..."
    },
    {
     "c": "santa",
     "t": "¿Sí?"
    },
    {
     "c": "perth",
     "t": "Desde que te conocí... siento que mi vida ha cambiado..."
    },
    {
     "n": "Los ojos de Santa se abrieron de par en par."
    },
    {
     "c": "santa",
     "t": "¿Por qué?"
    },
    {
     "n": "Perth esbozó una pequeña sonrisa."
    },
    {
     "c": "perth",
     "t": "Cada vez que hablo contigo... es como si ya no fuera un rey..."
    },
    {
     "c": "santa",
     "t": "¿Entonces qué te vuelves?"
    },
    {
     "c": "perth",
     "t": "Solo un hombre..."
    },
    {
     "n": "El corazón de Santa empezó a latir un poco más rápido.",
     "love": 1
    },
    {
     "c": "santa",
     "t": "Perth..."
    },
    {
     "n": "Perth apoyó una mano en la barandilla."
    },
    {
     "c": "perth",
     "t": "Santa... hay algo que quiero preguntarte..."
    },
    {
     "n": "Santa se puso un poco nervioso."
    },
    {
     "c": "santa",
     "t": "¿Qué es?"
    },
    {
     "c": "perth",
     "t": "Cuando esta guerra termine... ¿te quedarás en Sukumpantanasam?"
    },
    {
     "c": "santa",
     "t": "¿Qué quieres decir con eso?"
    },
    {
     "c": "perth",
     "t": "Quédate a mi lado..."
    },
    {
     "n": "El rostro de Santa se encendió."
    },
    {
     "c": "perth",
     "t": "No como reinos... no como reyes..."
    },
    {
     "n": "Su voz se volvió muy baja."
    },
    {
     "c": "perth",
     "t": "Solo nosotros... como dos personas..."
    },
    {
     "n": "Santa guardó silencio. El viento y la luz de la luna reposaban en calma entre ellos."
    },
    {
     "c": "santa",
     "t": "Perth..."
    },
    {
     "c": "perth",
     "t": "¿Sí?"
    },
    {
     "c": "santa",
     "t": "Cuando esta guerra termine..."
    },
    {
     "n": "El corazón de Perth se encogió un poco."
    },
    {
     "c": "santa",
     "t": "Me quedaré a tu lado...",
     "love": 1
    },
    {
     "n": "Los ojos de Perth se iluminaron."
    },
    {
     "c": "perth",
     "t": "¿De verdad?"
    },
    {
     "c": "santa",
     "t": "De verdad..."
    },
    {
     "c": "perth",
     "t": "Entonces... ¿lo prometes?"
    },
    {
     "n": "Santa le tendió la mano."
    },
    {
     "c": "santa",
     "t": "Lo prometo..."
    },
    {
     "n": "Perth tomó su mano.",
     "cg": "cg_promise",
     "video": "video/promise.mp4"
    },
    {
     "n": "Sus manos se unieron con ternura."
    },
    {
     "ifEver": "gift_lotus",
     "lines": [
      {
       "n": "Perth recordó el loto que Santa le había regalado. Aún florecía en un cuenco de su estudio."
      }
     ]
    },
    {
     "ifEver": "gift_sword",
     "lines": [
      {
       "n": "Perth pensó en la espada de plata que Santa le había regalado. «Para protegerlo junto a ti»."
      }
     ]
    },
    {
     "ifEver": "true_heart",
     "lines": [
      {
       "c": "santa",
       "t": "Como aquella noche... todavía recuerdo tu mano."
      },
      {
       "c": "perth",
       "t": "Yo también..."
      }
     ]
    }
   ]
  },
  "e2s2": {
   "title": "La campana de guerra",
   "bg": "balcony_night",
   "bgm": "music/tension.mp3",
   "lines": [
    {
     "n": "Pero...",
     "show": {
      "perth": "left",
      "santa": "right"
     }
    },
    {
     "n": "En ese preciso instante..."
    },
    {
     "n": "A lo lejos sonó una gran campana de guerra.",
     "sfx": "sfx/thunder.mp3"
    },
    {
     "n": "¡BUM!—"
    },
    {
     "n": "Todo el palacio tembló."
    },
    {
     "c": "perth",
     "t": "La campana de guerra..."
    },
    {
     "n": "Un soldado llegó corriendo a toda prisa.",
     "sfx": "sfx/footsteps.mp3",
     "show": {
      "soldier": "center"
     }
    },
    {
     "c": "soldier",
     "t": "¡Rey Perth!"
    },
    {
     "c": "perth",
     "t": "¡¿Qué ocurre?!"
    },
    {
     "c": "soldier",
     "t": "¡El ejército del Reino de Darkenval... ha llegado a la frontera!"
    },
    {
     "n": "Santa se colocó con calma al lado de Perth."
    },
    {
     "n": "Perth miró a Santa."
    },
    {
     "c": "perth",
     "t": "Santa..."
    },
    {
     "c": "santa",
     "t": "Estoy aquí, a tu lado..."
    },
    {
     "n": "La mirada de Perth se endureció."
    },
    {
     "c": "perth",
     "t": "Entonces..."
    },
    {
     "n": "Se volvió hacia el soldado."
    },
    {
     "c": "perth",
     "t": "¡Preparad el ejército!"
    },
    {
     "c": "soldier",
     "t": "¡Sí, Majestad!"
    },
    {
     "n": "Perth miró a Santa una vez más.",
     "hide": [
      "soldier"
     ]
    },
    {
     "c": "perth",
     "t": "Esta guerra..."
    },
    {
     "c": "santa",
     "t": "La ganaremos juntos..."
    },
    {
     "n": "Bajo la luz de la luna, los dos reyes se mantuvieron juntos para enfrentar una guerra."
    },
    {
     "n": "Pero..."
    },
    {
     "n": "Lo que aún no sabían era que—"
    },
    {
     "n": "esta guerra... sería la que los separaría para siempre."
    }
   ]
  },
  "e2s3": {
   "title": "La llanura fronteriza",
   "bg": "border_field",
   "bgm": "music/tension.mp3",
   "lines": [
    {
     "n": "Una mañana cubierta de nubes de tormenta.",
     "hide": "all"
    },
    {
     "n": "En la gran llanura fronteriza del Reino de Sukumpantanasam, el ejército formaba filas."
    },
    {
     "n": "Caballos, espadas, lanzas... la respiración de los soldados llenaba toda la llanura."
    },
    {
     "n": "Perth Thanapon Sukumpantanasam iba montado en su caballo. A su lado estaba Santa Pongsapak Oudompoch.",
     "show": {
      "perth": "left",
      "santa": "right"
     }
    },
    {
     "c": "santa",
     "t": "¿Estás bien?"
    },
    {
     "n": "Perth sonrió un poco."
    },
    {
     "c": "perth",
     "t": "Para un rey, días como este no se pueden evitar..."
    },
    {
     "c": "santa",
     "t": "Pero no quiero verte en peligro..."
    },
    {
     "n": "Perth miró a Santa con ternura."
    },
    {
     "c": "perth",
     "t": "Santa..."
    },
    {
     "n": "Santa cerró los ojos un instante."
    },
    {
     "c": "santa",
     "t": "¿Sí?"
    },
    {
     "c": "perth",
     "t": "No olvides nuestra promesa..."
    },
    {
     "n": "Santa asintió."
    },
    {
     "c": "santa",
     "t": "No la olvidaré..."
    },
    {
     "n": "En ese momento, un gran estruendo, como un terremoto, llegó desde lejos.",
     "sfx": "sfx/thunder.mp3"
    },
    {
     "n": "BUM... BUM..."
    },
    {
     "c": "soldier",
     "t": "¡El enemigo avanzará sobre nosotros pronto!",
     "offstage": true
    },
    {
     "n": "Enormes estandartes negros aparecieron al otro lado de la llanura."
    },
    {
     "n": "El ejército del Reino de Darkenval. Miles y miles de soldados."
    },
    {
     "n": "La mirada de Perth se endureció."
    },
    {
     "c": "perth",
     "t": "De verdad han venido..."
    },
    {
     "n": "Santa apretó con fuerza su lanza."
    },
    {
     "c": "santa",
     "t": "Entonces... lucharemos..."
    },
    {
     "n": "La campana de guerra retumbó.",
     "sfx": "sfx/thunder.mp3"
    },
    {
     "n": "¡BUUUUUM!"
    },
    {
     "n": "Perth desenvainó su espada."
    },
    {
     "ifEver": "gift_sword",
     "lines": [
      {
       "n": "Era la espada de plata de Oudompoch, el regalo de Santa, y brillaba como una promesa."
      }
     ]
    },
    {
     "mini": "sword",
     "lines": [
      {
       "n": "La espada de Perth detuvo cada golpe. Los soldados enemigos retrocedieron.",
       "love": 1,
       "face": "angry"
      },
      {
       "c": "santa",
       "t": "Perth... estuviste increíble.",
       "face": "happy"
      }
     ],
     "else": [
      {
       "n": "Perth fue empujado hacia atrás, pero la espada de Santa lo cubrió justo a tiempo.",
       "face": "surprised"
      }
     ]
    },
    {
     "c": "perth",
     "t": "¡Al frente! ¡A la carga!"
    },
    {
     "n": "A la orden de Perth, los soldados rugieron y se lanzaron hacia delante."
    },
    {
     "n": "Cascos, espadas chocando, hombres gritando... la gran llanura se sumió en la batalla.",
     "bg": "war"
    },
    {
     "n": "Perth cargó hacia delante con su caballo."
    },
    {
     "n": "Su espada detuvo la lanza de un soldado enemigo."
    },
    {
     "n": "¡CLANG!"
    },
    {
     "n": "Santa luchaba justo detrás de él, conteniendo con su lanza a los soldados enemigos."
    },
    {
     "n": "¡De repente, una lanza enemiga destelló hacia la espalda de Santa!"
    },
    {
     "q": "¿Qué hará Perth?",
     "choice": [
      {
       "t": "⚔️ Lanzarse y desviar la lanza",
       "love": 2,
       "flag": "saved_santa",
       "lines": [
        {
         "n": "Perth espoleó su caballo y desvió la lanza justo a tiempo. ¡CLANG!"
        },
        {
         "c": "santa",
         "t": "...Gracias, Perth."
        }
       ]
      },
      {
       "t": "🛡️ Gritar un aviso y luchar espalda con espalda",
       "love": 2,
       "flag": "back_to_back",
       "lines": [
        {
         "c": "perth",
         "t": "¡Santa, detrás de ti!"
        },
        {
         "n": "Santa giró y apartó la lanza. En un instante, los dos reyes quedaron espalda con espalda."
        }
       ]
      }
     ]
    },
    {
     "n": "Perth gritó."
    },
    {
     "c": "perth",
     "t": "¡Santa! ¡Quédate a mi lado!"
    },
    {
     "n": "Santa se rió."
    },
    {
     "c": "santa",
     "t": "¡Yo también soy un rey, Perth!"
    },
    {
     "n": "Perth sonrió."
    },
    {
     "c": "perth",
     "t": "Eso es cierto...",
     "love": 1
    },
    {
     "n": "La batalla continuó durante horas."
    }
   ]
  },
  "e2s4": {
   "title": "El rey de Darkenval",
   "bg": "border_field",
   "bgm": "music/tension.mp3",
   "lines": [
    {
     "n": "En el campo de batalla, el choque de espadas no cesaba.",
     "show": {
      "perth": "left",
      "santa": "right"
     }
    },
    {
     "n": "Pero..."
    },
    {
     "n": "En ese momento, un jinete se acercó lentamente a caballo."
    },
    {
     "n": "Un hombre vestido con una armadura negra.",
     "show": {
      "darkenval": "center"
     },
     "sfx": "sfx/thunder.mp3"
    },
    {
     "n": "El rey del Reino de Darkenval."
    },
    {
     "n": "Su voz era fría y serena."
    },
    {
     "c": "darkenval",
     "t": "Perth Thanapon... Santa Pongsapak..."
    },
    {
     "n": "Los soldados guardaron silencio."
    },
    {
     "n": "Perth detuvo su caballo."
    },
    {
     "c": "perth",
     "t": "¿Eres tú el rey de Darkenval?"
    },
    {
     "n": "Él sonrió con frialdad."
    },
    {
     "c": "darkenval",
     "t": "Lo soy..."
    },
    {
     "c": "santa",
     "t": "¿Qué quieres?"
    },
    {
     "n": "El rey de Darkenval se giró y miró a los soldados."
    },
    {
     "c": "darkenval",
     "t": "Vuestros dos reinos..."
    },
    {
     "c": "darkenval",
     "t": "...se arrodillarán ante Darkenval."
    },
    {
     "n": "La mirada de Perth se volvió helada."
    },
    {
     "c": "perth",
     "t": "Jamás..."
    },
    {
     "n": "El rey de Darkenval sonrió."
    },
    {
     "c": "darkenval",
     "t": "Entonces la guerra continuará..."
    },
    {
     "n": "Santa se colocó al lado de Perth."
    },
    {
     "c": "santa",
     "t": "Perth..."
    },
    {
     "n": "Perth habló en voz baja."
    },
    {
     "c": "perth",
     "t": "No perderemos..."
    },
    {
     "n": "Santa asintió."
    },
    {
     "c": "santa",
     "t": "Mientras estemos juntos..."
    },
    {
     "ifLove": 5,
     "flagOn": "ep2_heart",
     "lines": [
      {
       "n": "Durante un latido, la mano enguantada de Santa rozó la de Perth: la promesa del balcón, sin palabras.",
       "sfx": "sfx/sparkle.mp3"
      }
     ]
    },
    {
     "ifEver": "true_heart",
     "lines": [
      {
       "c": "santa",
       "t": "No he olvidado nuestra promesa, Perth."
      }
     ]
    },
    {
     "n": "Perth alzó su espada una vez más."
    },
    {
     "c": "perth",
     "t": "¡Comenzad!"
    },
    {
     "n": "La gran batalla comenzó de nuevo.",
     "hide": [
      "darkenval"
     ],
     "bg": "war"
    },
    {
     "n": "Pero..."
    },
    {
     "n": "En los ojos del rey de Darkenval se escondía un peligro."
    },
    {
     "n": "Su plan..."
    },
    {
     "n": "era mucho más grande que una sola guerra."
    },
    {
     "ifLove": 8,
     "lines": [
      {
       "ending": "happy"
      },
      {
       "n": "Aun así, Perth y Santa permanecieron hombro con hombro, firmes. Pasara lo que pasara, lo enfrentarían juntos.",
       "show": {
        "perth": "left",
        "santa": "right"
       },
       "faces": {
        "perth": "happy",
        "santa": "happy"
       }
      }
     ],
     "else": [
      {
       "ifLove": 7,
       "lines": [
        {
         "ending": "bittersweet"
        },
        {
         "n": "Esa noche, Perth miró hacia la tienda de Santa. Tan cerca... y aun así la guerra se interponía entre ellos.",
         "show": {
          "perth": "center"
         },
         "face": "sad"
        }
       ],
       "else": [
        {
         "ending": "tragic"
        },
        {
         "n": "Esa noche, Santa regresó solo a Oudompoch. Perth no lo detuvo... y se arrepintió hasta el amanecer.",
         "show": {
          "perth": "center"
         },
         "face": "sad"
        }
       ]
      }
     ]
    },
    {
     "end": "ep2"
    }
   ]
  },
  "sp1": {
   "title": "El corazón de Santa",
   "bg": "santa_room",
   "bgm": "music/sunset_love.mp3",
   "extra": true,
   "req": {
    "done": "s6"
   },
   "lines": [
    {
     "n": "Palacio de Oudompoch. Noche.",
     "hide": "all"
    },
    {
     "n": "Desde el día en que lo conocí... mi corazón no ha estado en calma.",
     "think": true
    },
    {
     "n": "Santa estaba sentado en su escritorio, frente a una carta en blanco.",
     "show": {
      "santa": "center"
     }
    },
    {
     "n": "Un rey debería escribir sobre tratados y fronteras...",
     "think": true
    },
    {
     "n": "Pero lo único que quiero escribir es su nombre.",
     "think": true
    },
    {
     "c": "santa",
     "t": "Perth Thanapon...",
     "face": "blush"
    },
    {
     "n": "Mojó el pincel en la tinta."
    },
    {
     "mini": "letter",
     "lines": [
      {
       "n": "Las palabras fluyeron como un río tranquilo. Santa las releyó y sonrió.",
       "face": "happy"
      },
      {
       "c": "santa",
       "t": "¿Se reirá de mí... o la guardará cerca de su corazón?",
       "face": "blush"
      }
     ],
     "else": [
      {
       "n": "Santa arrugó el papel. Las palabras eran demasiado rígidas, demasiado reales.",
       "face": "sad"
      },
      {
       "c": "santa",
       "t": "...La próxima vez seré más valiente."
      }
     ]
    },
    {
     "n": "Al otro lado de la ventana, un loto se abrió bajo la luna."
    },
    {
     "n": "Perth... si supieras cuántas veces pienso en ti...",
     "think": true
    },
    {
     "n": "¿me seguirías mirando de la misma manera?",
     "think": true
    },
    {
     "n": "Santa dejó la carta junto al loto y apagó la vela."
    },
    {
     "end": "extra"
    }
   ]
  },
  "sp2": {
   "title": "La sombra de Darkenval",
   "bg": "hall",
   "bgm": "music/tension.mp3",
   "extra": true,
   "req": {
    "done": "e2s4"
   },
   "lines": [
    {
     "n": "Palacio de Sukumpantanasam. El consejo de guerra.",
     "hide": "all",
     "show": {
      "perth": "left",
      "general": "right"
     }
    },
    {
     "c": "general",
     "t": "Majestad. Traigo noticias de Darkenval."
    },
    {
     "c": "perth",
     "t": "Habla, general Kraisorn."
    },
    {
     "c": "general",
     "t": "Hace veinte años, el rey de Darkenval perdió a su reina por una plaga."
    },
    {
     "c": "general",
     "t": "Desde entonces cree que solo la conquista puede impedir que muera lo que ama."
    },
    {
     "c": "perth",
     "t": "Así que quiere poseerlo todo... para no volver a perder nada.",
     "face": "sad"
    },
    {
     "c": "general",
     "t": "Y no está solo. Su hijo, el príncipe Rayan, cabalga con él."
    },
    {
     "n": "A lo lejos, en una colina oscura, un joven de cabello plateado observaba la frontera.",
     "bg": "border_field",
     "hide": "all",
     "show": {
      "rayan": "center"
     }
    },
    {
     "c": "rayan",
     "t": "Así que ese es el rey de Oudompoch... Santa."
    },
    {
     "c": "rayan",
     "t": "Hermoso. Demasiado hermoso para estar al lado de Perth."
    },
    {
     "n": "Rayan sonrió, y su sonrisa era más fría que el viento nocturno."
    },
    {
     "c": "rayan",
     "t": "Cuando termine esta guerra... Santa será mío."
    },
    {
     "n": "De vuelta en el palacio, el general Kraisorn se arrodilló ante Perth.",
     "bg": "hall",
     "hide": "all",
     "show": {
      "perth": "left",
      "general": "right"
     }
    },
    {
     "c": "general",
     "t": "Pase lo que pase, mi espada es vuestra. Y también mi vida."
    },
    {
     "c": "perth",
     "t": "Entonces protege a Santa como me protegerías a mí.",
     "face": "angry"
    },
    {
     "c": "general",
     "t": "...Entendido, Majestad."
    },
    {
     "end": "extra"
    }
   ]
  },
  "sp3": {
   "title": "Hace mil años",
   "bg": "balcony_night",
   "bgm": "music/garden_day.mp3",
   "extra": true,
   "req": {
    "hearts": 12
   },
   "lines": [
    {
     "n": "A veces, en sueños, Perth veía un río que nunca había visitado.",
     "hide": "all"
    },
    {
     "n": "Y un rostro que siempre había conocido.",
     "cg": "cg_flashback",
     "video": "video/flashback.mp4"
    },
    {
     "n": "Hace mil años..."
    },
    {
     "n": "Dos jóvenes sin corona se sentaban bajo un árbol de lotos resplandecientes."
    },
    {
     "c": "santa",
     "t": "Prométeme... que en cada vida nos encontraremos."
    },
    {
     "c": "perth",
     "t": "Aunque olvide mi propio nombre... a ti no te olvidaré."
    },
    {
     "n": "El loto entre sus manos brilló con más fuerza, como si los hubiera oído.",
     "sfx": "sfx/sparkle.mp3"
    },
    {
     "n": "Perth despertó con lágrimas en las mejillas.",
     "cg": null,
     "show": {
      "perth": "center"
     },
     "face": "sad"
    },
    {
     "c": "perth",
     "t": "Ya te había visto antes... Santa. Mucho antes de esta vida.",
     "face": "happy"
    },
    {
     "n": "En ese mismo instante, en Oudompoch, Santa también despertó, con la mano en el pecho, sonriendo sin saber por qué.",
     "bg": "santa_room",
     "hide": "all"
    },
    {
     "end": "extra"
    }
   ]
  },
  "sp4": {
   "title": "Farolillos en el lago",
   "bg": "balcony_night",
   "bgm": "music/sunset_love.mp3",
   "extra": true,
   "req": {
    "pass": true
   },
   "lines": [
    {
     "n": "La noche antes de que marchara el ejército, Perth llevó a Santa a un lago escondido.",
     "hide": "all",
     "show": {
      "perth": "left",
      "santa": "right"
     }
    },
    {
     "c": "santa",
     "t": "¿Adónde vamos?",
     "face": "surprised"
    },
    {
     "c": "perth",
     "t": "A un lugar donde la guerra no pueda encontrarnos. Solo por esta noche.",
     "face": "happy"
    },
    {
     "n": "Un pequeño bote esperaba en la orilla. Perth quería llenarlo de flores para Santa."
    },
    {
     "mini": "flower",
     "lines": [
      {
       "c": "santa",
       "t": "Loto, jazmín y flor de luna... recordaste todo lo que amo.",
       "face": "blush"
      }
     ],
     "else": [
      {
       "c": "santa",
       "t": "¿Las elegiste tú mismo? Entonces son perfectas.",
       "face": "happy"
      }
     ]
    },
    {
     "n": "Empujaron el bote al agua.",
     "bgm": ""
    },
    {
     "n": "Cientos de farolillos se alzaron y flotaron a su alrededor.",
     "video": "video/lanterns.mp4",
     "cg": "cg_lanterns",
     "bgm": "music/sunset_love.mp3"
    },
    {
     "c": "santa",
     "t": "Perth... ¿podemos quedarnos así un poco más?"
    },
    {
     "c": "perth",
     "t": "Todo lo que quieras. Esta noche no soy un rey."
    },
    {
     "c": "perth",
     "t": "Solo soy quien te ama.",
     "sfx": "sfx/sparkle.mp3"
    },
    {
     "n": "Santa apoyó la cabeza en el hombro de Perth. Los farolillos subían hacia las estrellas."
    },
    {
     "end": "extra"
    }
   ]
  },
  "bonus1": {
   "title": "🌸 Extra · El secreto de los pétalos",
   "bonus": true,
   "bg": "sunset_garden",
   "bgm": "music/sunset_love.mp3",
   "lines": [
    {
     "n": "Había caído la noche. Una a una, las linternas del palacio empezaron a brillar.",
     "hide": "all"
    },
    {
     "n": "Perth estaba sentado solo en su estudio.",
     "show": {
      "perth": "center"
     }
    },
    {
     "n": "En su mano había pétalos de la Flor Eterna. Los había recogido uno a uno mientras el viento los esparcía por el jardín."
    },
    {
     "n": "«Antes de que estos pétalos se marchiten... tengo que decirle algo...»",
     "think": true
    },
    {
     "n": "Un solo golpe en la puerta.",
     "sfx": "sfx/knock.mp3"
    },
    {
     "c": "santa",
     "t": "Perth... ¿todavía estás despierto?",
     "show": {
      "perth": "left",
      "santa": "right"
     }
    },
    {
     "c": "perth",
     "t": "Santa... pasa. Quería darte esto."
    },
    {
     "n": "Perth puso los pétalos en una pequeña bolsita de seda y la dejó en la mano de Santa."
    },
    {
     "c": "santa",
     "t": "Esto es... la Flor Eterna."
    },
    {
     "c": "perth",
     "t": "No importa cuánto dure esta guerra... mientras lleves esto contigo, estaré a tu lado."
    },
    {
     "n": "Santa apretó la bolsita de seda contra su pecho. No dijo ni una palabra... solo sonrió."
    },
    {
     "end": "bonus1"
    }
   ]
  }
 },
 "author_note": "Ejem~ Espero que les haya gustado, mis queridas damas. ¡Muchísimas gracias por leer!\n— Autora Aura"
};
