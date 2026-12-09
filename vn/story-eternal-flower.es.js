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
   "soon": true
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
     "sfx": "sfx/sparkle.mp3"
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
