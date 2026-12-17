/* Class 12 · Welcome Guide · Module 4 Asia */
SK.mission({
  n: 12, module: 4,
  title: "Welcome Guide",
  where: "Japan & South Korea",
  goal: "Recommend places, food or activities to a visitor.",
  goalEs: "Recomendar lugares, comidas o actividades.",
  language: ["You can visit…", "You should try…", "If you like…, go to…"],
  cover: "c12-cover.jpg",

  boarding: {
    question: "A friend is visiting your city! What can your friend do?",
    frames: ["You can visit the…", "You should try… (food)", "I don't know."],
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c12-fuji.jpg", caption: "Mount Fuji, Japan" },
        { img: "c12-palace.jpg", caption: "Gyeongbokgung Palace, Seoul, South Korea" },
      ] },
      { t: "items", title: "Food to try", items: [
        { w: "sushi", o: "1F363", tag: "Japan" }, { w: "ramen", o: "1F35C", tag: "Japan" },
        { w: "bibimbap", img: "c12-bibimbap.jpg", tag: "Korea" }, { w: "fried chicken", o: "1F357", tag: "Korea" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Is it in Japan or in South Korea?",
      "Which place would you like to visit?",
      "What food would you like to try?",
    ],
  },

  prepare: {
    model: [
      ["A", "Welcome to Japan! You can visit Mount Fuji."],
      ["B", "Cool! What food can I try?"],
      ["A", "You should try ramen. It's hot and yummy."],
      ["B", "I like animals."],
      ["A", "If you like animals, go to Nara Park."],
      ["B", "Which one first?"],
      ["A", "Go to Nara Park first!"],
    ],
    words: [
      { w: "Japan", o: "1F1EF-1F1F5" }, { w: "South Korea", o: "1F1F0-1F1F7" },
      { w: "mountain", o: "1F5FB" }, { w: "palace", img: "c12-palace.jpg" }, { w: "park", o: "1F3DE" },
      { w: "tower", o: "1F5FC" }, { w: "sushi", o: "1F363" }, { w: "ramen", o: "1F35C" },
      { w: "deer", o: "1F98C" }, { w: "first", o: "1F947" },
    ],
    check: [
      "How many pictures do you choose? (Three)",
      "How many tips for each picture? (One)",
      "What does the visitor ask? (Which one first?)",
    ],
  },

  practice: {
    explorers: { blocks: [
      { t: "steps", items: [
        "The teacher draws a visitor card.",
        "Point to a picture. Say: If you like…, go to…",
        "Now in pairs: you draw, your partner gives a tip.",
        "Swap roles.",
      ] },
      { t: "widget", id: "visitor" },
      { t: "say", lines: ["You can visit…", "You should try…", "If you like…, go to…"] },
    ] },
    voyagers: { blocks: [
      { t: "steps", items: [
        "Draw a visitor card.",
        "Give two tips: one place and one food.",
        "Your partner asks: Why?",
        "Answer with because. Swap roles.",
      ] },
      { t: "widget", id: "visitor" },
      { t: "say", lines: ["If you like…, go to…", "You should try… because…"] },
      { t: "ask", lines: ["Why?", "Is it far?", "Is it good for a rainy day?"] },
      { t: "widget", id: "timer3" },
    ] },
  },

  mission: {
    explorers: {
      title: "Three Picture Tips",
      blocks: [
        { t: "steps", items: [
          "Open your card. Look at the six pictures.",
          "Choose three pictures.",
          "Give one tip for each picture.",
          "Your partner asks: Which one first?",
          "Answer. Then swap.",
        ] },
        { t: "ask", lines: ["What can I do there?", "Which one first?"] },
        { t: "say", lines: ["You can visit…", "You should try…", "If you like…, go to…", "Go to… first!"] },
      ],
      cards: ["a", "b", "c", "d"],
      done: "You give three tips and say which one is first.",
    },
    voyagers: {
      title: "Guide Challenge",
      blocks: [
        { t: "steps", items: [
          "Groups of three: Japan Guide, Korea Guide, Visitor.",
          "Guides: interview the visitor. Ask about likes and time.",
          "Each guide makes a guide with three tips.",
          "Guides present. The visitor compares the two guides.",
          "The visitor chooses one and says why. Swap roles.",
        ] },
        { t: "tip", text: "New round, new visitor card: Visitor 1, 2, 3." },
        { t: "ask", lines: ["What do you like?", "How many days do you have?", "Who are you traveling with?"] },
      ],
      cards: ["japan", "korea", "v1", "v2", "v3"],
      done: "The visitor chooses a guide and explains why with because.",
    },
  },

  levelUp: [
    "Explain with because: You should try ramen because it's hot.",
    "Compare: Nara Park is better for you than Mount Fuji.",
    "Ask a new question: What time does it open?",
    "Ask for help: Can you say that again, please?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Show your three tips to the class." },
      { t: "say", lines: ["You can visit…", "You should try…", "Go to… first!"] },
      { t: "ask", lines: ["Class: Which one would you choose?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Visitors: tell the class which guide you chose." },
      { t: "say", lines: ["Both guides are good, but…", "I'd choose the… guide because…"] },
      { t: "ask", lines: ["Class: Do you agree? Why?"] },
    ] },
  },

  close: {
    can: "I can recommend a place, a food or an activity.",
    recap: ["You can visit… / You should try…", "If you like…, go to…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Japan Guide", blocks: [
        { t: "items", title: "Japan: choose three", items: [
          { w: "Mount Fuji", img: "c12-fuji.jpg", note: "mountains", tag: "place" },
          { w: "Nara Park", img: "c12-deer.jpg", note: "animals", tag: "place" },
          { w: "Fushimi Inari", img: "c12-cover.jpg", note: "walking", tag: "place" },
          { w: "Tokyo Tower", o: "1F5FC", note: "city views", tag: "place" },
          { w: "sushi", o: "1F363", note: "fish", tag: "food" },
          { w: "ramen", o: "1F35C", note: "hot soup", tag: "food" },
        ] },
        { t: "say", lines: ["You can visit…", "You should try…", "If you like…, go to…", "Go to… first!"] },
        { t: "tip", text: "Visitor? Ask: Which one first? Draw the three tips." },
      ] },
      { id: "b", role: "Korea Guide", blocks: [
        { t: "items", title: "South Korea: choose three", items: [
          { w: "Gyeongbokgung Palace", img: "c12-palace.jpg", note: "history", tag: "place" },
          { w: "Bukchon Village", img: "c12-hanok.jpg", note: "old houses", tag: "place" },
          { w: "Jeju Island", img: "c12-jeju.jpg", note: "volcanoes", tag: "place" },
          { w: "N Seoul Tower", img: "c12-tower.jpg", note: "city views", tag: "place" },
          { w: "bibimbap", img: "c12-bibimbap.jpg", note: "vegetables", tag: "food" },
          { w: "K-pop show", o: "1F3A4", note: "music", tag: "fun" },
        ] },
        { t: "say", lines: ["You can visit…", "You should try…", "If you like…, go to…", "Go to… first!"] },
        { t: "tip", text: "Visitor? Ask: Which one first? Draw the three tips." },
      ] },
      { id: "c", role: "Japan Guide 2", blocks: [
        { t: "items", title: "Japan: choose three", items: [
          { w: "Osaka Castle", o: "1F3EF", note: "history", tag: "place" },
          { w: "bullet train", o: "1F685", note: "trains", tag: "fun" },
          { w: "game center", o: "1F3AE", note: "games", tag: "fun" },
          { w: "cherry blossom park", o: "1F338", note: "flowers", tag: "place" },
          { w: "rice ball", o: "1F359", note: "rice", tag: "food" },
          { w: "shaved ice", o: "1F367", note: "cold desserts", tag: "food" },
        ] },
        { t: "say", lines: ["You can visit…", "You should try…", "If you like…, go to…", "Go to… first!"] },
        { t: "tip", text: "Visitor? Ask: Which one first? Draw the three tips." },
      ] },
      { id: "d", role: "Korea Guide 2", blocks: [
        { t: "items", title: "South Korea: choose three", items: [
          { w: "Seoraksan Mountains", o: "1F3D4", note: "mountains", tag: "place" },
          { w: "theme park", o: "1F3A2", note: "rides", tag: "fun" },
          { w: "bikes by the river", o: "1F6B2", note: "bikes", tag: "fun" },
          { w: "Korean fried chicken", o: "1F357", note: "chicken", tag: "food" },
          { w: "mandu dumplings", o: "1F95F", note: "dumplings", tag: "food" },
          { w: "hot pot", o: "1F372", note: "soup", tag: "food" },
        ] },
        { t: "say", lines: ["You can visit…", "You should try…", "If you like…, go to…", "Go to… first!"] },
        { t: "tip", text: "Visitor? Ask: Which one first? Draw the three tips." },
      ] },
    ],
    voyagers: [
      { id: "japan", role: "Japan Guide", blocks: [
        { t: "text", text: "You are a guide in Japan. Interview the visitor first." },
        { t: "ask", lines: ["What do you like?", "Do you like spicy food?", "How many days do you have?", "Who are you traveling with?"] },
        { t: "form", title: "Visitor notes", fields: ["Likes:", "Doesn't like:", "Days:", "With:"] },
        { t: "items", title: "Places, food and fun", items: [
          { w: "Mount Fuji", img: "c12-fuji.jpg", note: "far · long walk" },
          { w: "Nara Park", img: "c12-deer.jpg", note: "animals · easy walk" },
          { w: "Fushimi Inari", img: "c12-cover.jpg", note: "many steps" },
          { w: "Tokyo Tower", o: "1F5FC", note: "city view · night" },
          { w: "game center", o: "1F3AE", note: "indoor · rainy days" },
          { w: "bullet train", o: "1F685", note: "very fast" },
          { w: "sushi", o: "1F363", note: "fish · not spicy" },
          { w: "ramen", o: "1F35C", note: "hot soup · a bit spicy" },
        ] },
        { t: "say", lines: ["You can visit…", "You should try…", "If you like…, go to…"] },
        { t: "levelup", lines: ["Go to… first because…", "… is better for you than…"] },
      ] },
      { id: "korea", role: "Korea Guide", blocks: [
        { t: "text", text: "You are a guide in South Korea. Interview the visitor first." },
        { t: "ask", lines: ["What do you like?", "Do you like spicy food?", "How many days do you have?", "Who are you traveling with?"] },
        { t: "form", title: "Visitor notes", fields: ["Likes:", "Doesn't like:", "Days:", "With:"] },
        { t: "items", title: "Places, food and fun", items: [
          { w: "Gyeongbokgung Palace", img: "c12-palace.jpg", note: "history · easy walk" },
          { w: "Bukchon Village", img: "c12-hanok.jpg", note: "old houses · many hills" },
          { w: "Jeju Island", img: "c12-jeju.jpg", note: "volcano · beach · plane" },
          { w: "N Seoul Tower", img: "c12-tower.jpg", note: "city view · night" },
          { w: "K-pop show", o: "1F3A4", note: "music · indoor" },
          { w: "bikes by the river", o: "1F6B2", note: "outdoor · free" },
          { w: "bibimbap", img: "c12-bibimbap.jpg", note: "vegetables · spicy sauce" },
          { w: "fried chicken", o: "1F357", note: "crunchy · not spicy" },
        ] },
        { t: "say", lines: ["You can visit…", "You should try…", "If you like…, go to…"] },
        { t: "levelup", lines: ["Go to… first because…", "… is better for you than…"] },
      ] },
      { id: "v1", role: "Visitor 1", blocks: [
        { t: "facts", rows: [["Name", "Ema"], ["From", "Chile", "1F1E8-1F1F1"], ["Likes", "animals and nature", "1F98C"], ["Doesn't like", "spicy food", "1F336"], ["Days", "one day"], ["With", "my grandma. She can't walk a lot.", "1F475"]] },
        { t: "say", lines: ["I like…", "I don't like…", "I have one day."] },
        { t: "form", title: "Compare the guides", fields: ["Japan guide, best tip:", "Korea guide, best tip:", "I'd choose the… guide because…"] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "v2", role: "Visitor 2", blocks: [
        { t: "facts", rows: [["Name", "Max"], ["From", "Australia", "1F1E6-1F1FA"], ["Likes", "music, games and spicy food", "1F3AE"], ["Doesn't like", "long walks", "1F97E"], ["Days", "two days"], ["Weather", "Day 2 is rainy.", "1F327"]] },
        { t: "say", lines: ["I like…", "I don't like…", "I have two days."] },
        { t: "form", title: "Compare the guides", fields: ["Japan guide, best tip:", "Korea guide, best tip:", "I'd choose the… guide because…"] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "v3", role: "Visitor 3", blocks: [
        { t: "facts", rows: [["Name", "Sofi"], ["From", "Mexico", "1F1F2-1F1FD"], ["Likes", "history and photos", "1F4F7"], ["Doesn't like", "fish", "1F41F"], ["Days", "one day and one night"], ["Loves", "city lights at night", "1F303"]] },
        { t: "say", lines: ["I like…", "I don't like…", "I have one day and one night."] },
        { t: "form", title: "Compare the guides", fields: ["Japan guide, best tip:", "Korea guide, best tip:", "I'd choose the… guide because…"] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
    ],
  },

  print: [
    { title: "Welcome guide", blocks: [
      { t: "form", title: "Welcome Guide", fields: ["For (visitor):", "Country:", "You can visit…", "You should try…", "If you like…, go to…", "Go there first because…"] },
      { t: "draw", label: "Draw the best stop" },
    ] },
  ],

  widgets: {
    visitor: { type: "draw", label: "Visitor card", cards: [
      { w: "I like animals.", o: "1F98C" },
      { w: "I like food.", o: "1F35C" },
      { w: "I like music.", o: "1F3A4" },
      { w: "I like mountains.", o: "1F5FB" },
      { w: "I like history.", o: "1F3EF" },
      { w: "I like trains.", o: "1F685" },
      { w: "I like games.", o: "1F3AE" },
      { w: "I like city views.", o: "1F306" },
    ] },
    timer3: { type: "timer", minutes: 3 },
  },

  guide: {
    prep: "Ten a mano la plantilla de guía impresa o pide una hoja doblada en tres. Prepara en el chat los enlaces: Explorers A y B (ronda 1) y C y D (ronda 2); Voyagers, por trío: Japan Guide, Korea Guide y un perfil de visitante (V1, V2 o V3).",
    phases: {
      boarding: "Pregunta qué puede hacer un visitante en su ciudad. Acepta respuestas cortas («the beach», «empanadas») y devuélvelas con el chunk: «You can visit the beach. You should try empanadas!».",
      explore: "Compara Japón y Corea con las dos fotos y la comida. Pregunta «Is it in Japan or in South Korea?» y luego «Which place would you like to visit?». Cuenta que hoy serán guías para visitantes.",
      prepare: "Modela el diálogo y marca la diferencia: lugar → «You can visit…», comida → «You should try…», gusto → «If you like…, go to…». Practícalo a coro y haz las preguntas de control.",
      practice: {
        explorers: "Saca una tarjeta de visitante («I like animals») y que todos completen «If you like animals, go to…» señalando una foto. Luego en parejas, rondas cortas. Si alguien no habla, que señale primero y luego diga la frase.",
        voyagers: "Parejas en rondas de 3 minutos: sacan una tarjeta de visitante y dan dos recomendaciones; el compañero pregunta «Why?» y se responde con «because».",
      },
      mission: {
        explorers: "Parejas A (Japón) y B (Corea): el guía elige tres imágenes y da un consejo por imagen; el visitante pregunta «Which one first?» y dibuja o anota las tres paradas. Cambian. En la segunda ronda usan C y D.",
        voyagers: "Tríos: dos guías y un visitante con perfil secreto. Los guías entrevistan, completan su guía (plantilla) y la presentan; el visitante compara y elige con «because». Rotan los roles con otro perfil (V1, V2, V3).",
      },
      share: "Explorers muestran sus tres consejos; la clase dice cuál elegiría. Voyagers: cada visitante cuenta qué guía eligió y por qué. Valida con una frase concreta: «Diste tres recomendaciones y una razón clara».",
      close: "Retoma «You can visit…» y «If you like…, go to…» sin nombrar errores. Es la última clase de Asia: marca el sello Anfitrión a quien hizo una recomendación útil.",
    },
    watch: [
      "«You should to try…» → «You should try…».",
      "«If you like animals, you go to…» → «If you like animals, go to…».",
      "«Visit to Nara» → «Visit Nara».",
      "«Is very delicious» → «It's very good!».",
      "Pronunciación: Seoul suena como «soul» /soʊl/.",
    ],
    noPortal: "Comparte las fotos en una diapositiva con seis imágenes por país y envía por chat privado el perfil de cada visitante. Los guías completan la plantilla en papel y la muestran a la cámara.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c12-cover.jpg", {"title":"20181110 Fushimi Inari Torii 12","author":"Balon Greyjoy","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:20181110_Fushimi_Inari_Torii_12.jpg"});
SK.photo("c12-fuji.jpg", {"title":"Chureito Pagoda and Mount Fuji 2023-03-07","author":"Stjepko Krehula","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Chureito_Pagoda_and_Mount_Fuji_2023-03-07.jpg"});
SK.photo("c12-palace.jpg", {"title":"Gyeonghoeru (Royal Banquet Hall) at Gyeongbokgung Palace, Seoul","author":"Frank Schulenburg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Gyeonghoeru_(Royal_Banquet_Hall)_at_Gyeongbokgung_Palace,_Seoul.jpg"});
SK.photo("c12-deer.jpg", {"title":"Sika Deer in Nara, Japan, 20240819 1546 4782","author":"Jakub Hałun","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Sika_Deer_in_Nara,_Japan,_20240819_1546_4782.jpg"});
SK.photo("c12-hanok.jpg", {"title":"Bukchon-ro 11-gil street with hanok houses in Bukchon Hanok Village Seoul","author":"Basile Morin","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Bukchon-ro_11-gil_street_with_hanok_houses_in_Bukchon_Hanok_Village_Seoul.jpg"});
SK.photo("c12-jeju.jpg", {"title":"Seongsan Ilchulbong from the air","author":"Korea.net / Korean Culture and Information Service","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0","source":"https://commons.wikimedia.org/wiki/File:Seongsan_Ilchulbong_from_the_air.jpg"});
SK.photo("c12-bibimbap.jpg", {"title":"Bibimbap 7","author":"Chloe Lim","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Bibimbap_7.jpg"});
SK.photo("c12-tower.jpg", {"title":"Namsan Tower, Seoul - Namsan2299","author":"lumoplank","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Namsan_Tower,_Seoul_-_Namsan2299.jpg"});
