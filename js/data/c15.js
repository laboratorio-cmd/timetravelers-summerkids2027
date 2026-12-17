/* Class 15 · Travel Expo · Module 5 Oceania (final fair, whole course) */
SK.mission({
  n: 15, module: 5,
  title: "Travel Expo",
  where: "Our trip around the world",
  goal: "Recommend a place from our trip and answer questions.",
  goalEs: "Recomendar un destino del curso y contestar preguntas.",
  language: ["Come to…", "You can…", "I'd go there because…", "What would you do there?"],
  cover: "c15-cover.jpg",

  boarding: {
    question: "We visited five continents! What was your favorite place?",
    frames: ["My favorite place was…", "I liked… because…", "I don't know. Maybe…"],
    img: "world-map.jpg",
  },

  explore: {
    blocks: [
      { t: "route", title: "Our trip", stops: [
        { w: "America", o: "1F30E", note: "Chile & Mexico" },
        { w: "Europe", o: "1F30D", note: "UK, France & Italy" },
        { w: "Africa", o: "1F30D", note: "Morocco & Kenya" },
        { w: "Asia", o: "1F30F", note: "Japan & South Korea" },
        { w: "Oceania", o: "1F30F", note: "Australia & New Zealand" },
      ] },
      { t: "photos", items: [
        { img: "m1-cover.jpg", caption: "America" },
        { img: "m2-cover.jpg", caption: "Europe" },
        { img: "m3-cover.jpg", caption: "Africa" },
      ] },
      { t: "photos", items: [
        { img: "m4-cover.jpg", caption: "Asia" },
        { img: "m5-cover.jpg", caption: "Oceania" },
      ] },
      { t: "photos", items: [
        { img: "c15-pyramid.jpg", caption: "Teotihuacan, Mexico" },
        { img: "c15-london.jpg", caption: "Tower Bridge, London, UK" },
        { img: "c15-giraffes.jpg", caption: "Maasai Mara, Kenya" },
      ] },
    ],
    prompts: [
      "Where is it?",
      "What can you do there?",
      "Which place is your favorite?",
      "What would you do there?",
    ],
  },

  prepare: {
    model: [
      ["A", "Hello! Come to Kenya!"],
      ["B", "What can I do there?"],
      ["A", "You can see giraffes and lions."],
      ["B", "What would you do there?"],
      ["A", "I'd go on a safari."],
      ["A", "I'd go there because I love animals."],
      ["B", "Cool! I'd like to go too."],
    ],
    words: [
      { w: "team", o: "1F465" }, { w: "visitor", o: "1F64B" }, { w: "question", o: "2753" },
      { w: "postcard", o: "1F4EE" }, { w: "pitch", o: "1F4E3" }, { w: "passport", o: "1F6C2" },
      { w: "America", o: "1F30E" }, { w: "Europe", o: "1F30D" }, { w: "Africa", o: "1F30D" },
      { w: "Asia", o: "1F30F" }, { w: "Oceania", o: "1F30F" },
    ],
    check: [
      "Does everyone in the team speak? (Yes!)",
      "What does the audience do? (Choose a stop and ask a question)",
      "Voyagers: How long is the pitch? (60 to 90 seconds)",
    ],
  },

  practice: {
    explorers: { blocks: [
      { t: "steps", items: [
        "Choose one photo for your postcard.",
        "Each person chooses one idea.",
        "Practice in your team: Hello! Come to…",
        "Swap parts and practice again.",
      ] },
      { t: "widget", id: "postcard" },
      { t: "say", lines: ["Come to…!", "You can…", "I'd go there because…"] },
    ] },
    voyagers: { blocks: [
      { t: "steps", items: [
        "Plan your pitch with the five steps.",
        "Each person says one part.",
        "Time it: 60 to 90 seconds.",
        "Draw a question card. Practice a short answer.",
      ] },
      { t: "route", title: "Pitch in five steps", stops: [
        { w: "Hello!", o: "1F44B", note: "Say your team." },
        { w: "Come to…!", o: "1F4CD", note: "Show the photo." },
        { w: "You can…", o: "1F5FA", note: "Two things to do." },
        { w: "I'd go there because…", o: "1F4A1", note: "Your reason." },
        { w: "Any questions?", o: "1F64B", note: "Listen and answer." },
      ] },
      { t: "widget", id: "timer90" },
      { t: "widget", id: "questions" },
    ] },
  },

  mission: {
    explorers: {
      title: "Postcard Show",
      blocks: [
        { t: "steps", items: [
          "Teams of two or three. Show your postcard.",
          "Each person says one idea.",
          "The class chooses one stop.",
          "The class asks one question.",
          "Your team answers.",
        ] },
        { t: "route", title: "Our show", stops: [
          { w: "Hello! Come to…!", o: "1F44B" },
          { w: "You can…", o: "1F5FA" },
          { w: "I'd go there because…", o: "1F4A1" },
          { w: "Any questions?", o: "1F64B" },
        ] },
        { t: "widget", id: "questions" },
      ],
      cards: ["a", "b", "c", "d"],
      done: "Everyone in your team says one idea, and you answer one question.",
    },
    voyagers: {
      title: "Travel Expo Pitch",
      blocks: [
        { t: "steps", items: [
          "Teams of three. Each person has a part.",
          "Pitch your place: 60 to 90 seconds.",
          "Visitors ask one question. No script!",
          "Visitors listen to two teams.",
          "Visitors compare and choose: I'd go to… because…",
        ] },
        { t: "widget", id: "timer90" },
        { t: "widget", id: "questions" },
        { t: "tip", text: "Visitors: compare two pitches before you choose." },
      ],
      cards: ["a", "b", "c", "d"],
      done: "Your team pitches and answers a surprise question. Visitors choose with because.",
    },
  },

  levelUp: [
    "Compare two places: Kenya is hotter than New Zealand.",
    "Answer a surprise question with because.",
    "Ask a new question: Why? What else can I do?",
    "Ask for help: Can you repeat that, please?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Visitors: which stop do you choose?" },
      { t: "say", lines: ["I choose… because…", "I'd like to…"] },
      { t: "ask", lines: ["Team: What would you do there?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Visitors: compare two pitches and choose one." },
      { t: "say", lines: ["Team… and Team… are good.", "I'd go to… because…"] },
      { t: "ask", lines: ["Class: Which pitch was very clear? Why?"] },
    ] },
  },

  close: {
    can: "I can recommend a place and answer a question.",
    recap: ["Come to…! You can…", "I'd go there because…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Presenter 1", blocks: [
        { t: "text", text: "Your part: start the show!" },
        { t: "say", lines: ["Hello! We're Team…", "Come to…!", "It's in…"] },
        { t: "widget", id: "postcard" },
        { t: "tip", text: "Show your postcard to the camera." },
      ] },
      { id: "b", role: "Presenter 2", blocks: [
        { t: "text", text: "Your part: say what you can do there." },
        { t: "say", lines: ["You can see…", "You can eat…", "You can…"] },
        { t: "words", items: [
          { w: "see animals", o: "1F992" }, { w: "eat", o: "1F37D" }, { w: "swim", o: "1F3CA" },
          { w: "visit", o: "1F3DB" }, { w: "buy", o: "1F6CD" }, { w: "take photos", o: "1F4F8" },
        ] },
        { t: "tip", text: "Point to the photo, then say your idea." },
      ] },
      { id: "c", role: "Presenter 3", blocks: [
        { t: "text", text: "Your part: say why. Then ask for questions." },
        { t: "say", lines: ["I'd go there because…", "Any questions?", "Good question! You can…"] },
        { t: "levelup", lines: ["Answer with because.", "Sorry, can you repeat that?"] },
      ] },
      { id: "d", role: "Visitor", blocks: [
        { t: "text", text: "Listen to the team. Then choose and ask." },
        { t: "ask", lines: ["What would you do there?", "What can I eat there?", "Is it hot or cold?"] },
        { t: "widget", id: "questions" },
        { t: "form", title: "My choice", fields: ["Place:", "One thing you can do:", "I choose it because…"] },
      ] },
    ],
    voyagers: [
      { id: "a", role: "Speaker 1 · Start", blocks: [
        { t: "text", text: "You start the pitch. About 20 seconds." },
        { t: "say", lines: ["Hello! We're Team…", "Do you like…? Then come to…!", "It's in… It's a city / an island / a park."] },
        { t: "tip", text: "Look at the camera. Smile!" },
        { t: "levelup", lines: ["Start with a question for the visitors."] },
      ] },
      { id: "b", role: "Speaker 2 · Things to do", blocks: [
        { t: "text", text: "You say what visitors can do. About 30 seconds." },
        { t: "say", lines: ["You can… You can also…", "There is… / There are…", "It's bigger / hotter than…"] },
        { t: "words", items: [
          { w: "see animals", o: "1F992" }, { w: "eat", o: "1F37D" }, { w: "swim", o: "1F3CA" },
          { w: "visit", o: "1F3DB" }, { w: "hike", o: "1F97E" }, { w: "take photos", o: "1F4F8" },
        ] },
        { t: "levelup", lines: ["Compare with another place: It's warmer than…"] },
      ] },
      { id: "c", role: "Speaker 3 · Reasons", blocks: [
        { t: "text", text: "You give the reason and answer questions." },
        { t: "say", lines: ["I'd go there because…", "Any questions?", "Good question! I think…", "Sorry, can you repeat that?"] },
        { t: "levelup", lines: ["Give two reasons: because… and…", "Ask the visitor: What would you do there?"] },
      ] },
      { id: "d", role: "Visitor", blocks: [
        { t: "text", text: "Listen to two pitches. Compare. Then choose." },
        { t: "ask", lines: ["What would you do there?", "Why should I go?", "What's the weather like?"] },
        { t: "widget", id: "questions" },
        { t: "form", title: "Compare two pitches", fields: ["Team 1, place:", "Team 1, one idea:", "Team 2, place:", "Team 2, one idea:", "I'd go to… because…"] },
        { t: "levelup", lines: ["Both are good, but… is better because…"] },
      ] },
    ],
  },

  print: [
    { title: "Pitch planner", blocks: [
      { t: "form", title: "Our pitch", fields: ["Hello! We're Team…", "Come to…! It's in…", "You can…", "You can also…", "I'd go there because…", "A question we can answer:"] },
    ] },
    { title: "Postcard", blocks: [
      { t: "draw", label: "Draw your place" },
      { t: "form", title: "Postcard", fields: ["Come to…!", "You can…", "I'd go there because…"] },
    ] },
    { title: "My passport: final page", blocks: [
      { t: "form", title: "Passport", fields: ["My name:", "My favorite stop:", "I can…", "My stamps: America · Europe · Africa · Asia · Oceania"] },
      { t: "draw", label: "Draw your five stamps" },
    ] },
  ],

  widgets: {
    postcard: { type: "postcard",
      photos: ["m1-cover.jpg", "m2-cover.jpg", "m3-cover.jpg", "m4-cover.jpg", "m5-cover.jpg",
        "c15-pyramid.jpg", "c15-london.jpg", "c15-giraffes.jpg", "c12-fuji.jpg", "c13-turtle.jpg", "c14-queenstown.jpg"],
      prompts: ["Come to…!", "You can…", "I'd go there because…"] },
    questions: { type: "draw", label: "Question card", cards: [
      { w: "What would you do there?", o: "1F914" },
      { w: "What can I eat there?", o: "1F37D" },
      { w: "What's the weather like?", o: "26C5" },
      { w: "What can I see there?", o: "1F440" },
      { w: "How do I get there?", o: "2708" },
      { w: "What do I need to pack?", o: "1F9F3" },
      { w: "Why should I go?", o: "2753" },
      { w: "Is it good for families?", o: "1F46A" },
    ] },
    timer90: { type: "timer", minutes: 1.5 },
  },

  guide: {
    prep: "En la clase 14 pide que cada equipo elija un destino del curso. Ten el pasaporte impreso o pide que lo dibujen en una hoja. Arma los equipos antes (2 o 3 niños en Explorers, 3 en Voyagers) y prepara los enlaces de las tarjetas en el chat.",
    phases: {
      boarding: "Muestra el mapa del mundo y recorre la ruta de los cinco módulos. Pregunta «What was your favorite place?» y acepta una palabra; devuélvela en frase completa («Your favorite place was Kenya!»).",
      explore: "Galería: muestra las portadas de los módulos y las fotos extra. En cada una pregunta «Where is it?» y «What can you do there?». Al final cada equipo elige su destino.",
      prepare: "Presenta la estructura del pitch y modela el diálogo. Practica a coro «Come to…!», «You can…» y «I'd go there because…». Haz las preguntas de control.",
      practice: {
        explorers: "Cada equipo arma su postal (en el portal o en papel) y ensaya: cada niño dice una idea. Recorre los equipos y ofrece el modelo si alguien se bloquea; puede leer de la postal.",
        voyagers: "Cada equipo planifica el pitch con la plantilla y lo cronometra (60–90 s). Saca una tarjeta de pregunta y que ensayen una respuesta corta sin guion.",
      },
      mission: {
        explorers: "Cada equipo presenta su postal en la sala principal. Cada niño dice al menos una idea con apoyo. La audiencia elige una parada (pueden votar con la mano) y hace una pregunta con la tarjeta de preguntas.",
        voyagers: "Feria por turnos: cada equipo hace su pitch de 60–90 s y responde una pregunta sin guion. Los visitantes escuchan dos pitches y comparan antes de elegir con «because». Rota los roles de presentador y visitante.",
      },
      share: "Cada visitante dice qué destino elige y por qué. Valida con frases concretas: «Presentaste tu parada y respondiste una pregunta real». Si alguien no logró responder, dale una segunda oportunidad con una pregunta más simple.",
      close: "Cierre del curso: cada uno completa a mano la última página del pasaporte y marca el sello Embajador del Viaje. Pide que digan su lugar favorito con «I'd go to… because…» y celebra el recorrido.",
    },
    watch: [
      "«Come to visit Mexico» ✓, pero «Come to Mexico!» es más simple.",
      "«You can to see…» → «You can see…».",
      "«I'd go there because is beautiful» → «…because it's beautiful».",
      "«What you would do there?» → «What would you do there?».",
      "Respuestas de una palabra en la ronda de preguntas: anima a agregar «because…».",
    ],
    noPortal: "Muestra las fotos de los destinos en una diapositiva y que cada equipo dibuje su postal en papel. Las preguntas de la audiencia pueden ir escritas en el chat. El pasaporte se completa a mano.",
  },
});

/* Photo credits (Wikimedia Commons). Module covers m1–m5 are credited in the shared files. */
SK.photo("c15-cover.jpg", {"title":"The Blue Marble (The Earth seen from Apollo 17)","author":"NASA/Apollo 17 crew; taken by either Harrison Schmitt or Ron Evans","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg"});
SK.photo("c15-pyramid.jpg", {"title":"Pyramid of the Sun, Teotihuacan, from path to parking lot","author":"Daniel Case","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Pyramid_of_the_Sun,_Teotihuacan,_from_path_to_parking_lot.jpg"});
SK.photo("c15-london.jpg", {"title":"Tower Bridge London Feb 2006","author":"Diliff","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Tower_Bridge_London_Feb_2006.jpg"});
SK.photo("c15-giraffes.jpg", {"title":"Three giraffes in Maasai Mara, Kenya","author":"Renvoy","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Three_giraffes_in_Maasai_Mara,_Kenya.jpg"});
