/* Class 03 · Send a Postcard · Module 1 America */
SK.mission({
  n: 3, module: 1,
  title: "Send a Postcard",
  where: "Chile & Mexico",
  goal: "Describe a place and recommend it to a friend.",
  goalEs: "Describir y recomendar un lugar a otra persona.",
  language: ["There is…", "There are…", "My favorite place is…", "I'd recommend… because…"],
  cover: "c03-cover.jpg",

  boarding: {
    question: "Hello, travelers! What's your favorite place in your city?",
    frames: ["My favorite place is…", "It's the park.", "It's my grandma's house."],
    img: "c03-cover.jpg",
  },

  explore: {
    blocks: [
      { t: "items", big: true, items: [
        { w: "Valparaíso", img: "c03-valparaiso.jpg", note: "Chile" },
        { w: "Torres del Paine", img: "c03-paine.jpg", note: "Chile" },
        { w: "the Atacama Desert", img: "c03-atacama.jpg", note: "Chile" },
        { w: "Rapa Nui", img: "c03-moai.jpg", note: "Chile" },
        { w: "Chichén Itzá", img: "c03-chichen.jpg", note: "Mexico" },
        { w: "Tulum", img: "c03-tulum.jpg", note: "Mexico" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Which places are in Chile? Which are in Mexico?",
      "Where can you swim?",
      "Which place is cold?",
      "Which place would you like to visit?",
    ],
  },

  prepare: {
    model: [
      ["A", "Look at my postcard! There are colorful houses."],
      ["B", "Where is it?"],
      ["A", "It's Valparaíso, in Chile. There is a big port."],
      ["B", "What's your favorite place there?"],
      ["A", "My favorite place is the hill. You can see the ocean!"],
      ["B", "Would you recommend it?"],
      ["A", "Yes! I'd recommend it because it's beautiful."],
    ],
    words: [
      { w: "beach", o: "1F3D6" }, { w: "mountains", o: "1F3D4" }, { w: "desert", o: "1F3DC" },
      { w: "ocean", o: "1F30A" }, { w: "houses", o: "1F3D8" }, { w: "pyramid", img: "c03-chichen.jpg" },
      { w: "stars", o: "1F30C" }, { w: "ship", o: "1F6A2" }, { w: "postcard", o: "1F4EE" },
      { w: "because", o: "1F4AC" },
    ],
    check: [
      "How many sentences do you write? (Two)",
      "One house: There is or There are? (There is)",
      "Do you say the name of your place? (No! The team guesses)",
    ],
  },

  practice: {
    explorers: { blocks: [
      { t: "steps", items: [
        "Look at the two photos.",
        "Say one thing: There is… / There are…",
        "Your partner says one more thing.",
        "Swap! Who starts now?",
      ] },
      { t: "photos", items: [
        { img: "c03-paine.jpg", caption: "Torres del Paine, Chile" },
        { img: "c03-moai.jpg", caption: "Rapa Nui, Chile" },
      ] },
      { t: "say", lines: ["There is a…", "There are…", "My favorite place is…"] },
      { t: "widget", id: "timer3" },
    ] },
    voyagers: { blocks: [
      { t: "steps", items: [
        "Work in pairs. Look at the two places.",
        "Say two things about each place.",
        "Compare: … is hotter / bigger / more colorful than…",
        "Say which one you'd recommend and why.",
      ] },
      { t: "photos", items: [
        { img: "c03-valparaiso.jpg", caption: "Valparaíso, Chile" },
        { img: "c03-atacama.jpg", caption: "The Atacama Desert, Chile" },
      ] },
      { t: "say", lines: ["There is… There are…", "… is hotter than…", "I'd recommend… because…"] },
      { t: "widget", id: "timer3" },
    ] },
  },

  mission: {
    explorers: {
      title: "My Postcard",
      blocks: [
        { t: "steps", items: [
          "Open your place card. Don't show it!",
          "Make your postcard. Choose the photo of your place.",
          "Write two sentences.",
          "Read your postcard. Don't say the name!",
          "The team guesses the place and asks one question.",
        ] },
        { t: "items", title: "Which place is it?", items: [
          { w: "Valparaíso", img: "c03-valparaiso.jpg" },
          { w: "the Atacama Desert", img: "c03-atacama.jpg" },
          { w: "Chichén Itzá", img: "c03-chichen.jpg" },
          { w: "Tulum", img: "c03-tulum.jpg" },
        ] },
        { t: "ask", lines: ["Is it in Chile or in Mexico?", "Is it hot?", "What can you do there?"] },
      ],
      cards: ["a", "b", "c", "d"],
      done: "You read two sentences and answer one question from your team.",
    },
    voyagers: {
      title: "Pitch Your Stop",
      blocks: [
        { t: "steps", items: [
          "Groups of 4: two teams of two.",
          "Open your stop card. Ask your partner about their stop.",
          "Compare the two stops. Choose one to recommend.",
          "Plan a 1-minute pitch together.",
          "Give your pitch. The other team listens as visitors.",
          "Visitors: ask about one detail. Then choose a stop.",
        ] },
        { t: "widget", id: "visitor" },
        { t: "say", lines: ["There is… There are… You can…", "It's better than… because…", "I'd recommend… because…"] },
      ],
      cards: ["a", "b", "c", "d", "e"],
      done: "The visitors choose a stop, ask one question and get an answer.",
    },
  },

  levelUp: [
    "Add a detail: You can… / It's good for…",
    "Compare: Tulum is hotter than Torres del Paine.",
    "Answer a new question: How do I get there?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Read your postcard to the class." },
      { t: "say", lines: ["There is… There are…", "My favorite place is…"] },
      { t: "ask", lines: ["Class, ask one question: What can you do there?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Give your pitch again. Add one new detail." },
      { t: "say", lines: ["I'd recommend… because…", "It's better than… because…"] },
      { t: "ask", lines: ["Class: Which stop would you choose? Ask about one detail."] },
    ] },
  },

  close: {
    can: "I can describe a place and say: I'd recommend it because…",
    recap: ["There is… / There are…", "I'd recommend… because…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Traveler A", blocks: [
        { t: "photo", img: "c03-valparaiso.jpg" },
        { t: "facts", title: "My place", rows: [
          ["Place", "Valparaíso"], ["Country", "Chile", "1F1E8-1F1F1"],
          ["There are", "colorful houses on the hills", "1F3D8"],
          ["There is", "a big port with ships", "1F6A2"],
          ["You can", "ride a little train up the hill", "1F69E"],
          ["Weather", "sunny and windy", "1F32C"],
        ] },
        { t: "widget", id: "postcard" },
        { t: "say", lines: ["There are colorful houses.", "My favorite place is the port."] },
        { t: "tip", text: "Don't say the name of your place!" },
      ] },
      { id: "b", role: "Traveler B", blocks: [
        { t: "photo", img: "c03-atacama.jpg" },
        { t: "facts", title: "My place", rows: [
          ["Place", "the Atacama Desert"], ["Country", "Chile", "1F1E8-1F1F1"],
          ["There is", "a big, dry desert", "1F3DC"],
          ["There are", "many stars at night", "1F30C"],
          ["You can", "see pink flamingos", "1F9A9"],
          ["Weather", "hot in the day, cold at night", "1F975"],
        ] },
        { t: "widget", id: "postcard" },
        { t: "say", lines: ["There is a big desert.", "My favorite place is… because…"] },
        { t: "tip", text: "Don't say the name of your place!" },
      ] },
      { id: "c", role: "Traveler C", blocks: [
        { t: "photo", img: "c03-chichen.jpg" },
        { t: "facts", title: "My place", rows: [
          ["Place", "Chichén Itzá"], ["Country", "Mexico", "1F1F2-1F1FD"],
          ["There is", "a big, old pyramid", "1F3DB"],
          ["There are", "365 steps on the pyramid", "1F522"],
          ["You can", "clap and hear a bird sound", "1F426"],
          ["Weather", "very hot and sunny", "2600"],
        ] },
        { t: "widget", id: "postcard" },
        { t: "say", lines: ["There is a big pyramid.", "My favorite place is… because…"] },
        { t: "tip", text: "Don't say the name of your place!" },
      ] },
      { id: "d", role: "Traveler D", blocks: [
        { t: "photo", img: "c03-tulum.jpg" },
        { t: "facts", title: "My place", rows: [
          ["Place", "Tulum"], ["Country", "Mexico", "1F1F2-1F1FD"],
          ["There is", "a white beach", "1F3D6"],
          ["There are", "old ruins next to the sea", "1F3DB"],
          ["You can", "swim and see iguanas", "1F98E"],
          ["Weather", "hot and sunny", "2600"],
        ] },
        { t: "widget", id: "postcard" },
        { t: "say", lines: ["There is a white beach.", "My favorite place is… because…"] },
        { t: "tip", text: "Don't say the name of your place!" },
      ] },
    ],
    voyagers: [
      { id: "a", role: "Stop 1 · Team Chile", blocks: [
        { t: "photo", img: "c03-paine.jpg" },
        { t: "facts", title: "Torres del Paine", rows: [
          ["Country", "Chile", "1F1E8-1F1F1"],
          ["There are", "three tall rock towers", "1F3D4"],
          ["There is", "a blue lake", "1F30A"],
          ["You can", "hike, camp and see guanacos", "1F999"],
          ["Weather", "cold and very windy", "1F32C"],
          ["Getting there", "a plane, then 5 hours by bus", "1F68C"],
          ["Good for", "people who love nature", "1F97E"],
        ] },
        { t: "ask", lines: ["What is there?", "What can you do there?", "Is it hot or cold?"] },
        { t: "say", lines: ["There are… / There is…", "Torres del Paine is colder than…", "I'd recommend… because…"] },
        { t: "levelup", lines: ["Say a problem and an answer: It's windy, so take a jacket."] },
      ] },
      { id: "b", role: "Stop 2 · Team Chile", blocks: [
        { t: "photo", img: "c03-moai.jpg" },
        { t: "facts", title: "Rapa Nui (Easter Island)", rows: [
          ["Country", "Chile", "1F1E8-1F1F1"],
          ["There are", "big stone heads called moai", "1F5FF"],
          ["There is", "a beach with palm trees", "1F3DD"],
          ["You can", "swim and watch the sunrise", "1F305"],
          ["Weather", "warm and sunny", "2600"],
          ["Getting there", "5 hours by plane from Santiago", "2708"],
          ["Good for", "people who love history and beaches", "1F4DC"],
        ] },
        { t: "ask", lines: ["What is there?", "What can you do there?", "Is it hot or cold?"] },
        { t: "say", lines: ["There are… / There is…", "Rapa Nui is warmer than…", "I'd recommend… because…"] },
        { t: "levelup", lines: ["Say a problem and an answer: It's far, but the plane is fast."] },
      ] },
      { id: "c", role: "Stop 3 · Team Mexico", blocks: [
        { t: "photo", img: "c03-chichen.jpg" },
        { t: "facts", title: "Chichén Itzá", rows: [
          ["Country", "Mexico", "1F1F2-1F1FD"],
          ["There is", "a big pyramid, about 1,000 years old", "1F3DB"],
          ["There are", "365 steps on the pyramid", "1F522"],
          ["You can", "clap and hear a bird sound", "1F426"],
          ["Weather", "very hot! Go early in the morning.", "1F975"],
          ["Getting there", "3 hours by bus from Cancún", "1F68C"],
          ["Good for", "people who love history", "1F4DC"],
        ] },
        { t: "ask", lines: ["What is there?", "What can you do there?", "Is it hot or cold?"] },
        { t: "say", lines: ["There is… / There are…", "Chichén Itzá is older than…", "I'd recommend… because…"] },
        { t: "levelup", lines: ["Say a problem and an answer: It's hot, so go early."] },
      ] },
      { id: "d", role: "Stop 4 · Team Mexico", blocks: [
        { t: "photo", img: "c03-tulum.jpg" },
        { t: "facts", title: "Tulum", rows: [
          ["Country", "Mexico", "1F1F2-1F1FD"],
          ["There is", "a white beach", "1F3D6"],
          ["There are", "old Maya ruins next to the sea", "1F3DB"],
          ["You can", "swim, snorkel and see iguanas", "1F98E"],
          ["Weather", "hot and sunny", "2600"],
          ["Getting there", "2 hours by bus from Cancún", "1F68C"],
          ["Good for", "people who love the beach", "1F3D6"],
        ] },
        { t: "ask", lines: ["What is there?", "What can you do there?", "Is it hot or cold?"] },
        { t: "say", lines: ["There is… / There are…", "Tulum is better for swimming than…", "I'd recommend… because…"] },
        { t: "levelup", lines: ["Say a problem and an answer: It's sunny, so take a hat."] },
      ] },
      { id: "e", role: "Visitor", blocks: [
        { t: "text", text: "Listen to two pitches. Then choose one stop." },
        { t: "ask", lines: ["What can you do there?", "Is it hot or cold?", "How do I get there?", "Is it good for kids?"] },
        { t: "form", title: "My choice", fields: ["Stop 1:", "Stop 2:", "I'd like to visit:", "Because:", "My question:"] },
        { t: "say", lines: ["I'd like to visit… because…"] },
        { t: "levelup", lines: ["Compare: … is better for me because…"] },
      ] },
    ],
  },

  print: [
    { title: "My postcard", blocks: [
      { t: "draw", label: "Front: draw your place" },
      { t: "form", title: "Back: write your postcard", fields: ["Dear …,", "I'm in …", "There is …", "There are …", "My favorite place is …", "I'd recommend it because …", "From, …"] },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    postcard: { type: "postcard",
      photos: ["c03-valparaiso.jpg", "c03-paine.jpg", "c03-atacama.jpg", "c03-moai.jpg", "c03-chichen.jpg", "c03-tulum.jpg"],
      prompts: ["Dear…,", "There is…", "There are…", "My favorite place is…", "I'd recommend it because…"] },
    visitor: { type: "draw", label: "Who is the visitor?", cards: [
      { w: "Ema loves animals. She doesn't like cold weather.", o: "1F98E" },
      { w: "Tomás loves old places and history.", o: "1F3DB" },
      { w: "Benja loves sports and long walks.", o: "1F97E" },
      { w: "Mia loves the beach. She doesn't like long bus trips.", o: "1F3D6" },
      { w: "Max loves taking photos of the stars.", o: "1F30C" },
    ] },
  },

  guide: {
    prep: "Pide papel y lápices de colores, o imprime la plantilla de postal. Prepara en el chat los enlaces de las tarjetas. La postal del portal no se guarda: si quieren conservarla, que la impriman o la copien en papel.",
    phases: {
      boarding: "Muestra la foto de postales. Pregunta «What's your favorite place in your city?» y acepta respuestas cortas; devuélvelas en frase completa.",
      explore: "Comparte las seis fotos. Primero señalan y dicen una palabra (beach, desert). Luego clasifican: ¿Chile o México? Pregunta «Which place is cold?» y «Where can you swim?».",
      prepare: "Modela el diálogo y marca con los dedos la diferencia entre «There is» (uno) y «There are» (varios). Practiquen a coro «My favorite place is…» y «I'd recommend it because…». Haz las preguntas de control.",
      practice: {
        explorers: "Muestra Torres del Paine y Rapa Nui. En parejas, cada uno dice una frase con There is / There are por foto. Rondas de 3 minutos; cambia quién parte.",
        voyagers: "Muestra Valparaíso y Atacama. En parejas comparan (hotter, bigger, more colorful) y cierran con «I'd recommend… because…».",
      },
      mission: {
        explorers: "Envía una tarjeta distinta a cada niño (A–D). Cada uno arma su postal con la foto de su lugar y dos frases, sin decir el nombre. La lee en voz alta; el equipo adivina mirando las cuatro fotos y hace una pregunta, que el niño responde con los datos de su tarjeta.",
        voyagers: "Grupos de cuatro: equipo Chile (tarjetas A y B) y equipo México (C y D). Cada niño conoce solo su parada: se preguntan, comparan y eligen una para recomendar. Antes de cada pitch, haz clic en «Who is the visitor?»: el otro equipo escucha con ese perfil y la tarjeta E, pregunta por un detalle y elige.",
      },
      share: "Algunos niños leen su postal o repiten su pitch con un detalle nuevo. La clase pregunta. Valida con una frase concreta: «Diste dos detalles y una razón con because».",
      close: "Retoma «There is / There are» y «I'd recommend… because…» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«There is many houses» → «There are many houses».",
      "«Have a beach» → «There is a beach».",
      "«My place favorite» → «My favorite place».",
      "«I recommend you to go» → «I'd recommend it because…».",
      "Pronunciación: desert /ˈdɛzərt/ (desierto) no es dessert /dɪˈzɜrt/ (postre).",
    ],
    noPortal: "Muestra las fotos en pantalla y envía por chat privado los datos de cada lugar. Los niños dibujan la postal en papel y la muestran a la cámara.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c03-atacama.jpg", {"title":"Valle de la Luna, San Pedro de Atacama, Chile, 2016-02-01, DD 162","author":"Diego Delso","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Valle_de_la_Luna,_San_Pedro_de_Atacama,_Chile,_2016-02-01,_DD_162.JPG"});
SK.photo("c03-chichen.jpg", {"title":"Chichen Itza 3","author":"Daniel Schwen","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Chichen_Itza_3.jpg"});
SK.photo("c03-cover.jpg", {"title":"Dinan 21 Cartes postales 2007","author":"JLPC","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Dinan_21_Cartes_postales_2007.jpg"});
SK.photo("c03-moai.jpg", {"title":"Rapa Nui Moai (Easter Island)","author":"Docrgd","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Rapa_Nui_Moai_(Easter_Island).jpg"});
SK.photo("c03-paine.jpg", {"title":"Towers of Paine - Torres del Paine National Park 13","author":"Thomas Fuhrmann","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Towers_of_Paine_-_Torres_del_Paine_National_Park_13.jpg"});
SK.photo("c03-tulum.jpg", {"title":"Tulum - God of the Winds Temple 03","author":"Martin Falbisoner","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Tulum_-_God_of_the_Winds_Temple_03.JPG"});
SK.photo("c03-valparaiso.jpg", {"title":"Colorful Valparaiso houses","author":"Gabrielinfante92","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Colorful_Valparaiso_houses.jpg"});
