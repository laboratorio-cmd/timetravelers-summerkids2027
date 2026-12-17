/* Class 01 · Passport Control · Module 1 America */
SK.mission({
  n: 1, module: 1,
  title: "Passport Control",
  where: "Chile & Mexico",
  goal: "Say where you are from and find out where someone is from.",
  goalEs: "Presentarse y averiguar de dónde viene otra persona.",
  language: ["I'm from…", "Where are you from?", "I'd like to visit… because…"],
  cover: "c01-cover.jpg",

  boarding: {
    question: "Welcome, travelers! Do you have a passport?",
    frames: ["Yes, I do.", "No, I don't.", "I don't know."],
    img: "c01-passport.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c01-santiago.jpg", caption: "Santiago, Chile" },
        { img: "c01-mexico.jpg", caption: "Mexico City, Mexico" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Can you see mountains? Where?",
      "Which city looks bigger?",
      "Which city would you like to visit?",
    ],
  },

  prepare: {
    model: [
      ["A", "Hello! What's your name?"],
      ["B", "Hi! I'm Ana."],
      ["A", "Where are you from, Ana?"],
      ["B", "I'm from Mexico."],
      ["A", "Where would you like to visit?"],
      ["B", "I'd like to visit Japan because I like sushi."],
    ],
    words: [
      { w: "passport", o: "1F6C2" }, { w: "country", o: "1F5FA" }, { w: "city", o: "1F3D9" },
      { w: "Chile", o: "1F1E8-1F1F1" }, { w: "Mexico", o: "1F1F2-1F1FD" }, { w: "Japan", o: "1F1EF-1F1F5" },
      { w: "Kenya", o: "1F1F0-1F1EA" }, { w: "Italy", o: "1F1EE-1F1F9" }, { w: "Australia", o: "1F1E6-1F1FA" },
      { w: "because", o: "1F4AC" },
    ],
    check: [
      "Do you show your card to your partner? (No!)",
      "Who asks first? (Card A)",
      "How many facts do you need? (Two)",
    ],
  },

  practice: {
    explorers: { blocks: [
      { t: "steps", items: [
        "Look at your country card.",
        "Card A asks: Where are you from?",
        "Card B answers: I'm from…",
        "Now Card B asks. Card A answers.",
      ] },
      { t: "ask", lines: ["Where are you from?"] },
      { t: "say", lines: ["I'm from…"] },
      { t: "widget", id: "timer3" },
    ] },
    voyagers: { blocks: [
      { t: "steps", items: [
        "Work in pairs. Ask three questions: name, country, a place to visit.",
        "Answer with because.",
        "Swap roles. Ask one new question.",
      ] },
      { t: "ask", lines: ["What's your name?", "Where are you from?", "Where would you like to visit? Why?"] },
      { t: "say", lines: ["I'm from…", "I'd like to visit… because…"] },
      { t: "widget", id: "timer3" },
    ] },
  },

  mission: {
    explorers: {
      title: "Passport Interview",
      blocks: [
        { t: "steps", items: [
          "Open your traveler card. Don't show it!",
          "Ask your partner questions.",
          "Remember two facts.",
          "Tell the class your two facts.",
          "Then stamp your passport!",
        ] },
        { t: "ask", lines: ["Where are you from?", "Where would you like to visit?"] },
      ],
      cards: ["a", "b", "c", "d"],
      done: "You tell the class two facts about your partner.",
    },
    voyagers: {
      title: "Customs Check",
      blocks: [
        { t: "steps", items: [
          "Make groups of three: Agent, Traveler, Observer.",
          "The Agent asks questions. The answers are NOT on the Agent's card.",
          "The Traveler answers with the traveler card.",
          "The Observer checks the questions and listens for because.",
          "Change roles. Use a new traveler card.",
        ] },
        { t: "tip", text: "Twist: the Traveler gives one short answer. The Agent asks a new question." },
      ],
      cards: ["agent", "t1", "t2", "t3", "observer"],
      done: "The Agent tells the group where the traveler is going and why.",
    },
  },

  levelUp: [
    "Ask for help: Can you repeat that, please?",
    "Ask: How do you spell it?",
    "Ask a new question: What's your favorite food?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Tell the class about your partner." },
      { t: "say", lines: ["This is… She's / He's from…", "She'd / He'd like to visit… because…"] },
      { t: "ask", lines: ["Class, ask one question: Why?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Agents, report your traveler." },
      { t: "say", lines: ["My traveler is from…", "She's / He's going to… because…"] },
      { t: "ask", lines: ["Class: Is it a good reason? Ask one new question."] },
    ] },
  },

  close: {
    can: "I can say where I'm from and ask: Where are you from?",
    recap: ["Where are you from?", "I'd like to visit… because…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Traveler A", blocks: [
        { t: "facts", rows: [["Name", "Ana"], ["From", "Mexico", "1F1F2-1F1FD"], ["City", "Mexico City"], ["Likes", "tacos", "1F32E"], ["Wants to visit", "Japan", "1F1EF-1F1F5"], ["Because", "I like sushi.", "1F363"]] },
        { t: "say", lines: ["I'm from Mexico.", "I'd like to visit Japan because I like sushi."] },
        { t: "ask", lines: ["Where are you from?", "Where would you like to visit?"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "b", role: "Traveler B", blocks: [
        { t: "facts", rows: [["Name", "Leo"], ["From", "Chile", "1F1E8-1F1F1"], ["City", "Valparaíso"], ["Likes", "the beach", "1F3D6"], ["Wants to visit", "Kenya", "1F1F0-1F1EA"], ["Because", "I like lions.", "1F981"]] },
        { t: "say", lines: ["I'm from Chile.", "I'd like to visit Kenya because I like lions."] },
        { t: "ask", lines: ["Where are you from?", "Where would you like to visit?"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "c", role: "Traveler C", blocks: [
        { t: "facts", rows: [["Name", "Yuki"], ["From", "Japan", "1F1EF-1F1F5"], ["City", "Tokyo"], ["Likes", "trains", "1F685"], ["Wants to visit", "Australia", "1F1E6-1F1FA"], ["Because", "I like kangaroos.", "1F998"]] },
        { t: "say", lines: ["I'm from Japan.", "I'd like to visit Australia because I like kangaroos."] },
        { t: "ask", lines: ["Where are you from?", "Where would you like to visit?"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "d", role: "Traveler D", blocks: [
        { t: "facts", rows: [["Name", "Amara"], ["From", "Kenya", "1F1F0-1F1EA"], ["City", "Nairobi"], ["Likes", "soccer", "26BD"], ["Wants to visit", "Italy", "1F1EE-1F1F9"], ["Because", "I like pizza.", "1F355"]] },
        { t: "say", lines: ["I'm from Kenya.", "I'd like to visit Italy because I like pizza."] },
        { t: "ask", lines: ["Where are you from?", "Where would you like to visit?"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
    ],
    voyagers: [
      { id: "agent", role: "Agent", blocks: [
        { t: "text", text: "You work at passport control. Find out about the traveler." },
        { t: "ask", lines: ["What's your name?", "Where are you from?", "Where are you going?", "Why are you going there?", "How long are you staying?"] },
        { t: "form", title: "Traveler form", fields: ["Name:", "From:", "Going to:", "Reason:", "How long:"] },
        { t: "tip", text: "Short answer? Ask a new question." },
        { t: "levelup", lines: ["Can you repeat that, please?", "How do you spell it?"] },
      ] },
      { id: "t1", role: "Traveler 1", blocks: [
        { t: "facts", rows: [["Name", "Sofi"], ["From", "Chile", "1F1E8-1F1F1"], ["Going to", "Mexico", "1F1F2-1F1FD"], ["Reason", "visit my grandma", "1F475"], ["How long", "two weeks"], ["In my bag", "a gift and a camera", "1F381"]] },
        { t: "say", lines: ["I'm from Chile.", "I'm going to Mexico because I'd like to visit my grandma."] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "t2", role: "Traveler 2", blocks: [
        { t: "facts", rows: [["Name", "Max"], ["From", "Italy", "1F1EE-1F1F9"], ["Going to", "Chile", "1F1E8-1F1F1"], ["Reason", "see the mountains", "1F3D4"], ["How long", "ten days"], ["In my bag", "boots and a big jacket", "1F97E"]] },
        { t: "say", lines: ["I'm from Italy.", "I'm going to Chile because I'd like to see the mountains."] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "t3", role: "Traveler 3", blocks: [
        { t: "facts", rows: [["Name", "Mia"], ["From", "Australia", "1F1E6-1F1FA"], ["Going to", "Mexico", "1F1F2-1F1FD"], ["Reason", "a soccer game", "26BD"], ["How long", "one week"], ["In my bag", "a T-shirt and a ticket", "1F3AB"]] },
        { t: "say", lines: ["I'm from Australia.", "I'm going to Mexico because I'd like to see a soccer game."] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "observer", role: "Observer", blocks: [
        { t: "text", text: "Listen to the Agent and the Traveler." },
        { t: "form", title: "Observer check", fields: ["How many questions did the Agent ask?", "Did the Traveler use because? (yes / no)", "One good sentence I heard:"] },
        { t: "say", lines: ["Good question! You asked…"] },
      ] },
    ],
  },

  print: [
    { title: "My passport page", blocks: [
      { t: "form", title: "Passport", fields: ["My name:", "I'm from:", "I'd like to visit:", "Because:"] },
      { t: "draw", label: "Draw your flag or your face" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
  },

  guide: {
    prep: "Ten a mano el pasaporte impreso o pide que cada niño doble una hoja en cuatro. Prepara en el chat los enlaces de las tarjetas (botón «Copiar enlace»).",
    phases: {
      boarding: "Saluda a cada niño por su nombre. Pregunta «Do you have a passport?» y acepta respuestas de una palabra; repítelas en frase completa.",
      explore: "Comparte las dos fotos. Pide primero que señalen o digan una palabra (mountains, buildings). Luego compara: «Which city looks bigger?».",
      prepare: "Modela el diálogo con tu voz o el botón de audio, y practícalo a coro dos veces: una tú como A y ellos como B, y luego al revés. Haz las preguntas de control antes de seguir.",
      practice: {
        explorers: "Rondas de 3 minutos en parejas. Señala quién parte («Card A, you start»). Si alguien no habla, permite que muestre la bandera primero y luego diga la frase.",
        voyagers: "Parejas rotativas: tres preguntas y una pregunta nueva. Pide «because» en cada respuesta.",
      },
      mission: {
        explorers: "Envía una tarjeta distinta a cada niño (A, B, C, D). En subgrupos o por turnos en la sala principal, cada uno entrevista a otro y retiene dos datos.",
        voyagers: "Tríos con agente, viajero y observador. El agente solo tiene preguntas. Rotan tres veces y usan un viajero distinto cada vez (T1, T2, T3).",
      },
      share: "Cada niño cuenta dos datos de su compañero. La clase hace una pregunta («Why?»). Valida con una frase concreta: «Diste dos datos claros».",
      close: "Retoma dos expresiones útiles sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«I'm from Chilean» → «I'm from Chile» / «I'm Chilean».",
      "«I have 10 years» → «I'm 10 years old».",
      "«I like visit…» → «I'd like to visit…».",
      "Pronunciación de Chile en inglés: /ˈtʃɪli/.",
    ],
    noPortal: "Muestra las banderas en pantalla y dicta los datos de cada tarjeta por chat privado a cada niño. El agente anota en papel.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c01-santiago.jpg", {"title":"Santiago de Chile, Desde Cerro San Cristóbal (cropped)","author":"Omnespsx (D•ES)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Santiago_de_Chile,_Desde_Cerro_San_Crist%C3%B3bal_(cropped).jpg"});
SK.photo("c01-cover.jpg", {"title":"Passport control, Nice (LRM 20260621 095757)","author":"Matti Blume","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Passport_control,_Nice_(LRM_20260621_095757).jpg"});
SK.photo("c01-passport.jpg", {"title":"Passport pages 12-13","author":"Jon Rawlinson","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Passport_pages_12-13.jpg"});
SK.photo("c01-mexico.jpg", {"title":"Mexico City Reforma skyline (cropped)","author":"Jonathan Salvador","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Mexico_City_Reforma_skyline_(cropped).jpg"});
