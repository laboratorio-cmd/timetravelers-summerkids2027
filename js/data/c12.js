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

  /* Warm-up: games to start the class in English */
  warmup: {
    explorers: [
      { title: "Mystery Place", kind: "game", mins: 5, how: "Look at the picture. What is it? Is it in Japan or in Korea?", blocks: [
        { t: "widget", id: "placeReveal" },
        { t: "say", lines: ["I think it's…", "It's in Japan!", "It's in South Korea!"] },
      ] },
      { title: "Japan or Korea? Move!", kind: "moving", mins: 5, how: "Listen. Japan? Hands up! South Korea? Hands on your head!", blocks: [
        { t: "items", items: [{ w: "Japan: hands up!", o: "1F1EF-1F1F5" }, { w: "South Korea: hands on your head!", o: "1F1F0-1F1F7" }] },
        { t: "say", lines: ["sushi", "Mount Fuji", "bibimbap", "N Seoul Tower", "ramen", "Nara Park", "Jeju Island", "a K-pop show"] },
        { t: "tip", text: "Then say it: Mount Fuji is in Japan!" },
      ] },
      { title: "I Like…!", kind: "speaking", mins: 4, how: "Say one thing you like. Your friends say: Me too!", blocks: [
        { t: "items", items: [
          { w: "animals", o: "1F98C" }, { w: "food", o: "1F35C" }, { w: "music", o: "1F3A4" }, { w: "mountains", o: "1F5FB" },
          { w: "trains", o: "1F685" }, { w: "games", o: "1F3AE" }, { w: "history", o: "1F3EF" }, { w: "flowers", o: "1F338" },
        ] },
        { t: "say", lines: ["I like…", "Me too!", "I don't like…"] },
      ] },
    ],
    voyagers: [
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddPlace" },
        { t: "say", lines: ["… is different because…", "… is in Japan, not in Korea."] },
      ] },
      { title: "Tour Guide in 10 Seconds", kind: "speaking", mins: 5, how: "Listen to the visitor. Give a tip for your city in ten seconds!", blocks: [
        { t: "ask", lines: ["My visitor likes soccer.", "My visitor likes the beach.", "My visitor loves sweet food.", "My visitor likes museums.", "My visitor likes animals."] },
        { t: "say", lines: ["You can visit…", "You should try…", "If you like…, go to…"] },
      ] },
      { title: "Mystery Place", kind: "game", mins: 4, how: "What is it? Why would a visitor go there?", blocks: [
        { t: "widget", id: "placeReveal" },
        { t: "say", lines: ["It's… You should go there because…"] },
      ] },
    ],
  },

  /* Language Focus */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "You can visit… / You should try…", text: "A place? Say You can visit. A food? Say You should try.",
        examples: ["**You can visit** Mount Fuji.", "**You can visit** Gyeongbokgung Palace.", "**You should try** ramen.", "**You should try** bibimbap. It's yummy!"],
        es: "You can visit = puedes visitar (lugares). You should try = deberías probar (comidas o actividades). Son frases fijas que no cambian." },
      { t: "rule", title: "If you like…, go to…", text: "Say what the visitor likes. Then say a place.",
        examples: ["**If you like** animals, **go to** Nara Park.", "**If you like** music, **go to** a K-pop show.", "**If you like** mountains, **go to** Mount Fuji.", "**Go to** Nara Park **first**!"],
        es: "If you like… = si te gusta… Después de la coma va el consejo: go to + lugar. «Go to… first!» responde a «Which one first?»." },
      { t: "pron", text: "Find the strong part. Say it louder!", words: ["Ja**pan**", "Ko**re**a", "**ra**men", "**su**shi", "You should **try** it!", "If you like **an**imals, go to **Na**ra Park."] },
      { t: "widget", id: "quickE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "can / should + verb", text: "can = an idea. should = a strong tip. No to after them.",
        examples: ["You **can visit** Bukchon Village.", "You **should try** Korean fried chicken.", "You **should take** the bullet train. It's very fast.", "You **shouldn't** climb Mount Fuji with a baby."],
        es: "Can = es una opción; should = te lo recomiendo de verdad; shouldn't = no te lo recomiendo. Después de can / should va el verbo sin «to»: You should try (no «should to try»)." },
      { t: "rule", title: "If…, go to…", text: "If + you like / it's + something. Then give the tip.",
        examples: ["**If you like** history, **go to** Gyeongbokgung Palace.", "**If you like** spicy food, **try** bibimbap.", "**If it's** rainy, **go to** a game center.", "**If you don't like** long walks, **visit** Tokyo Tower."],
        es: "La primera parte es la condición (If you like… / If it's rainy…) y la segunda es el consejo: go to, try, visit, take. No se dice «If you like animals, you go to…» sino «…, go to…»." },
      { t: "rule", title: "Why? Give a reason. Compare.", text: "Use because. Compare with better for… than…",
        examples: ["Go to Nara Park first **because** the walk is easy.", "Nara Park is **better for** your grandma **than** Mount Fuji.", "Sushi is **less spicy than** ramen.", "The palace is **closer than** Jeju Island."],
        es: "Para defender una recomendación: because + razón. Para comparar: better for… than… (mejor para… que…), closer than (más cerca que), less spicy than (menos picante que)." },
      { t: "pron", text: "should: the l is silent. Say shud!", words: ["**should**", "You should **try** it.", "If you like **his**tory, go to the **pal**ace.", "It's **bet**ter for you."] },
      { t: "widget", id: "quickV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Visitor Card Tips", kind: "speaking", mins: 7, how: "Draw a visitor card. Point to a picture and give a tip.", blocks: [
        { t: "steps", items: [
          "The teacher draws a visitor card.",
          "Point to a picture. Say: If you like…, go to…",
          "Now in pairs: you draw, your partner gives a tip.",
          "Swap roles.",
        ] },
        { t: "widget", id: "visitor" },
        { t: "say", lines: ["You can visit…", "You should try…", "If you like…, go to…"] },
      ] },
      { t: "act", title: "Place Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the picture and its name!", blocks: [
        { t: "widget", id: "placeMemory" },
        { t: "say", lines: ["A1 and B3, please!", "It's Mount Fuji. You can visit Mount Fuji!"] },
      ] },
      { t: "act", title: "Japan or Korea?", kind: "reading", mins: 6, how: "Click a picture. Is it in Japan or in South Korea?", blocks: [
        { t: "widget", id: "jkSort" },
        { t: "say", lines: ["Mount Fuji is in Japan.", "You can visit it!"] },
      ] },
      { t: "act", title: "Welcome Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the picture.", blocks: [
        { t: "widget", id: "welcomeBingo" },
        { t: "say", lines: ["Bingo! I have sushi, ramen and Mount Fuji."] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Two Tips and a Why", kind: "speaking", mins: 7, how: "Draw a visitor card. Give two tips. Answer: Why?", blocks: [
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
      { t: "act", title: "Best Tip for the Visitor", kind: "reading", mins: 6, how: "Read about the visitor. Choose the best tip. Say why.", blocks: [
        { t: "widget", id: "tipQuiz" },
        { t: "say", lines: ["This tip is better because…"] },
      ] },
      { t: "act", title: "Rainy Day or Sunny Day?", kind: "game", mins: 5, how: "Click a place. Is it good on a rainy day or a sunny day?", blocks: [
        { t: "widget", id: "weatherSort" },
        { t: "say", lines: ["If it's rainy, go to… because…", "If it's sunny, you can visit…"] },
      ] },
      { t: "act", title: "Hot Seat Visitor", kind: "speaking", mins: 7, how: "Spin a visitor. The class gives tips. The visitor chooses one.", blocks: [
        { t: "widget", id: "visitorWheel" },
        { t: "steps", items: [
          "One student is the visitor. Spin the wheel.",
          "The class gives tips. The visitor asks: Why?",
          "The visitor chooses the best tip and says why.",
        ] },
        { t: "say", lines: ["If you like…, go to…", "You should… because…", "I'd choose… because…"] },
      ] },
    ] },
  },

  /* Extra activities bank */
  extras: {
    explorers: [
      { title: "Welcome Postcard", kind: "drawing", mins: 10, how: "Choose a photo. Write two tips. Read your postcard to the class.", es: "Postal: eligen una foto, escriben dos recomendaciones y la leen en voz alta. No se guarda nada; se puede imprimir o copiar a mano.", blocks: [
        { t: "widget", id: "postcardE" },
        { t: "say", lines: ["Welcome to Japan!", "You can visit…", "You should try…"] },
      ] },
      { title: "Simon Says: Tour Guide", kind: "moving", mins: 5, how: "Do it only when you hear: Simon says!", es: "TPR con actividades de viaje: escalar, comer ramen, dar de comer a los ciervos, sacar fotos.", blocks: [
        { t: "say", lines: ["Simon says climb Mount Fuji.", "Simon says eat ramen.", "Simon says feed the deer.", "Simon says take a photo.", "Simon says dance like a K-pop star.", "Ride a bike!"] },
        { t: "tip", text: "No Simon says? Don't move!" },
      ] },
      { title: "Listen and Choose", kind: "listening", mins: 6, how: "Click Listen. Which picture is it?", es: "Comprensión auditiva con las tres frases del día.", blocks: [
        { t: "widget", id: "listenE" },
      ] },
      { title: "Guess the Place", kind: "reading", mins: 6, how: "Read the clues. What is it?", es: "Adivinanzas de lectura: un niño lee las pistas en voz alta y la clase elige.", blocks: [
        { t: "widget", id: "clueQuiz" },
        { t: "say", lines: ["It's… You can visit it!"] },
      ] },
      { title: "Yummy Food Tips", kind: "speaking", mins: 6, how: "Draw a food card. Say: You should try… It's…", es: "Sacan una comida al azar y la recomiendan con un adjetivo (hot, cold, sweet, crunchy).", blocks: [
        { t: "widget", id: "foodDraw" },
        { t: "words", items: [{ w: "hot", o: "1F525" }, { w: "cold", o: "1F9CA" }, { w: "sweet", o: "1F36C" }, { w: "crunchy", o: "1F357" }, { w: "spicy", o: "1F336" }] },
        { t: "say", lines: ["You should try… It's hot and yummy!"] },
      ] },
      { title: "Tip Chain", kind: "game", mins: 7, how: "Spin. Say the last tip. Then add a new tip!", es: "Cadena de memoria: cada niño repite el consejo anterior y agrega uno nuevo según la rueda.", blocks: [
        { t: "widget", id: "likeWheel" },
        { t: "model", lines: [["A", "If you like animals, go to Nara Park."], ["B", "If you like animals, go to Nara Park. If you like music, go to a K-pop show!"]] },
      ] },
    ],
    voyagers: [
      { title: "My City Guide", kind: "writing", mins: 10, how: "Write a mini guide to your city. Then read it to the class.", es: "Escritura breve: guía de su propia ciudad (sin datos personales). Al final la clase dice qué lugar le gustaría visitar.", blocks: [
        { t: "form", title: "Welcome to my city", fields: ["City:", "You can visit…", "You should try… (food)", "If you like…, go to…", "On a rainy day, go to…", "Don't miss… because…"] },
        { t: "ask", lines: ["Class: Which place would you visit first? Why?"] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct?", es: "Errores típicos: should to, visit to, If…, you go…, more good.", blocks: [
        { t: "widget", id: "errorQuiz" },
      ] },
      { title: "Guide Battle", kind: "speaking", mins: 8, how: "Spin a visitor. Japan Guide and Korea Guide give one tip each. The class votes.", es: "Dos voluntarios (guía de Japón y guía de Corea) tienen 1 minuto para recomendar; la clase vota con «I'd choose… because…».", blocks: [
        { t: "widget", id: "needWheel" },
        { t: "widget", id: "timer1" },
        { t: "say", lines: ["If you like…, go to…", "You should try… because…", "I'd choose the Korea guide because…"] },
      ] },
      { title: "Which Tip Is Best?", kind: "listening", mins: 6, how: "Click Listen. Choose the best tip for the visitor.", es: "Escuchan lo que dice un visitante y eligen la mejor recomendación.", blocks: [
        { t: "widget", id: "listenV" },
      ] },
      { title: "Food Memory", kind: "game", mins: 6, how: "Find the food and its name. Then recommend it!", es: "Memorice de comidas de Japón y Corea. Al encontrar un par, recomiendan la comida con una razón.", blocks: [
        { t: "widget", id: "foodMemory" },
        { t: "say", lines: ["It's ramen. You should try it because it's hot."] },
      ] },
      { title: "Five-Star Review", kind: "speaking", mins: 7, how: "Give a place stars. Say why. Compare it with another place.", es: "Opinión y comparación: cada uno da de 1 a 5 estrellas a un lugar y lo compara con otro.", blocks: [
        { t: "photos", items: [
          { img: "c12-fuji.jpg", caption: "Mount Fuji" },
          { img: "c12-palace.jpg", caption: "Gyeongbokgung Palace" },
          { img: "c12-jeju.jpg", caption: "Jeju Island" },
        ] },
        { t: "ask", lines: ["How many stars? Why?"] },
        { t: "say", lines: ["I'd give… five stars because…", "It's better than… because…"] },
      ] },
    ],
  },

  /* Exit ticket */
  exit: {
    explorers: { blocks: [{ t: "widget", id: "exitE" }] },
    voyagers: { blocks: [{ t: "widget", id: "exitV" }] },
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
    timer1: { type: "timer", minutes: 1 },

    /* Warm-up */
    placeReveal: { type: "reveal", title: "Mystery place", items: [
      { w: "Mount Fuji", img: "c12-fuji.jpg" }, { w: "deer in Nara Park", img: "c12-deer.jpg" },
      { w: "Gyeongbokgung Palace", img: "c12-palace.jpg" }, { w: "N Seoul Tower", img: "c12-tower.jpg" },
      { w: "Jeju Island", img: "c12-jeju.jpg" }, { w: "bibimbap", img: "c12-bibimbap.jpg" },
      { w: "Bukchon Village", img: "c12-hanok.jpg" }, { w: "sushi", o: "1F363" }, { w: "ramen", o: "1F35C" },
    ] },
    oddPlace: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT in Japan?", options: ["Mount Fuji", "Nara Park", "Tokyo Tower", "Jeju Island"], a: 3 },
      { q: "Which one is NOT in South Korea?", options: ["Gyeongbokgung Palace", "N Seoul Tower", "Osaka Castle", "Bukchon Village"], a: 2 },
      { q: "Which one is NOT a food?", options: ["ramen", "bibimbap", "Nara", "sushi"], a: 2 },
      { q: "Which one is NOT good for a rainy day?", options: ["a game center", "a K-pop show", "a museum", "bikes by the river"], a: 3 },
      { q: "Which food is NOT from Korea?", options: ["bibimbap", "kimbap", "sushi", "Korean fried chicken"], a: 2 },
    ] },

    /* Language Focus checks */
    quickE: { type: "quiz", title: "Quick check", items: [
      { o: "1F363", q: "A food. What do you say?", options: ["You should try sushi.", "You can visit sushi.", "Go to sushi first."], a: 0 },
      { img: "c12-fuji.jpg", q: "A place. What do you say?", options: ["You should try Mount Fuji.", "You can visit Mount Fuji.", "I like Mount Fuji food."], a: 1 },
      { o: "1F98C", q: "Visitor: I like animals.", options: ["If you like animals, go to Nara Park.", "If you like animals, go to a K-pop show.", "If you like animals, try ramen."], a: 0 },
      { o: "1F3A4", q: "Visitor: I like music.", options: ["Go to Tokyo Tower.", "Go to a K-pop show.", "Try sushi."], a: 1 },
      { q: "Choose the right one.", options: ["You should to try ramen.", "You try should ramen.", "You should try ramen."], a: 2 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "You can visit Mount Fuji.",
      "You should try ramen.",
      "If you like animals, go to Nara Park.",
      "Which one first?",
      "Go to the palace first!",
    ] },
    quickV: { type: "quiz", title: "Quick check", items: [
      { q: "Choose the right sentence.", options: ["You should to try sushi.", "You should try sushi.", "You should trying sushi."], a: 1 },
      { q: "Max likes games. It's rainy. Best tip?", options: ["Go to a game center.", "Climb Mount Fuji.", "Go to the beach on Jeju Island."], a: 0 },
      { q: "If you like history, ___ Gyeongbokgung Palace.", options: ["you visit", "visit", "to visit"], a: 1 },
      { q: "Ema's grandma can't walk a lot. Nara Park is ___ for her.", options: ["more good", "gooder", "better"], a: 2 },
      { q: "Sofi doesn't like fish. You ___ try sushi.", options: ["shouldn't", "should", "can"], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "If you like history, go to the palace.",
      "You should try bibimbap because it's healthy.",
      "Nara Park is better for your grandma.",
      "If it's rainy, go to a game center.",
      "You shouldn't climb Mount Fuji with a baby.",
    ] },

    /* Practice */
    placeMemory: { type: "memory", pairs: [
      { w: "Mount Fuji", img: "c12-fuji.jpg" }, { w: "Nara Park", img: "c12-deer.jpg" },
      { w: "the palace", img: "c12-palace.jpg" }, { w: "N Seoul Tower", img: "c12-tower.jpg" },
      { w: "Jeju Island", img: "c12-jeju.jpg" }, { w: "Bukchon Village", img: "c12-hanok.jpg" },
      { w: "sushi", o: "1F363" }, { w: "ramen", o: "1F35C" },
    ] },
    jkSort: { type: "sort", groups: [{ w: "Japan", o: "1F1EF-1F1F5" }, { w: "South Korea", o: "1F1F0-1F1F7" }], items: [
      { w: "Mount Fuji", o: "1F5FB", g: 0 }, { w: "Nara Park", o: "1F98C", g: 0 }, { w: "Tokyo Tower", o: "1F5FC", g: 0 },
      { w: "Osaka Castle", o: "1F3EF", g: 0 }, { w: "sushi", o: "1F363", g: 0 }, { w: "ramen", o: "1F35C", g: 0 },
      { w: "bibimbap", img: "c12-bibimbap.jpg", g: 1 }, { w: "N Seoul Tower", img: "c12-tower.jpg", g: 1 },
      { w: "Jeju Island", img: "c12-jeju.jpg", g: 1 }, { w: "Gyeongbokgung Palace", img: "c12-palace.jpg", g: 1 },
      { w: "mandu dumplings", o: "1F95F", g: 1 }, { w: "a K-pop show", o: "1F3A4", g: 1 },
    ] },
    welcomeBingo: { type: "bingo", title: "Welcome Bingo", items: [
      { w: "Mount Fuji", o: "1F5FB" }, { w: "Nara Park", o: "1F98C" }, { w: "Tokyo Tower", o: "1F5FC" }, { w: "Osaka Castle", o: "1F3EF" },
      { w: "bullet train", o: "1F685" }, { w: "game center", o: "1F3AE" }, { w: "cherry blossoms", o: "1F338" }, { w: "sushi", o: "1F363" },
      { w: "ramen", o: "1F35C" }, { w: "rice ball", o: "1F359" }, { w: "shaved ice", o: "1F367" }, { w: "the palace", img: "c12-palace.jpg" },
      { w: "K-pop show", o: "1F3A4" }, { w: "fried chicken", o: "1F357" }, { w: "dumplings", o: "1F95F" }, { w: "hot pot", o: "1F372" },
    ] },
    tipQuiz: { type: "quiz", title: "Best tip for the visitor", items: [
      { q: "Leo likes animals. He has one day. Best tip?", options: ["Go to Nara Park.", "Climb Mount Fuji.", "Go to a K-pop show."], a: 0 },
      { q: "Mia doesn't like fish. Best tip?", options: ["You should try sushi.", "You should try Korean fried chicken."], a: 1 },
      { q: "Kai loves trains. Best tip?", options: ["You should try shaved ice.", "You should visit Bukchon Village.", "You should take the bullet train."], a: 2 },
      { q: "It's very hot today. Ana wants something cold.", options: ["You should try hot pot.", "You should try shaved ice.", "You should try ramen."], a: 1 },
      { q: "Tom loves city lights at night. Best tip?", options: ["Go to N Seoul Tower at night.", "Go to Nara Park at night.", "Go to the palace in the morning."], a: 0 },
      { q: "Yuki likes history and old houses. Best tip?", options: ["Go to a game center.", "Visit Bukchon Village.", "Take the bullet train."], a: 1 },
    ] },
    weatherSort: { type: "sort", groups: [{ w: "Good on a rainy day", o: "2614" }, { w: "Good on a sunny day", o: "2600" }], items: [
      { w: "a game center", o: "1F3AE", g: 0 }, { w: "a K-pop show", o: "1F3A4", g: 0 }, { w: "a ramen restaurant", o: "1F35C", g: 0 },
      { w: "a museum", o: "1F5BC", g: 0 }, { w: "a shopping mall", o: "1F6CD", g: 0 },
      { w: "bikes by the river", o: "1F6B2", g: 1 }, { w: "Mount Fuji", o: "1F5FB", g: 1 }, { w: "Nara Park", o: "1F98C", g: 1 },
      { w: "the beach on Jeju Island", img: "c12-jeju.jpg", g: 1 }, { w: "a cherry blossom park", o: "1F338", g: 1 },
    ] },
    visitorWheel: { type: "wheel", title: "Who is the visitor?", items: [
      { w: "Kai · loves trains · one day", o: "1F685" }, { w: "Lina · doesn't like walking", o: "1F6B6" },
      { w: "Tom · loves spicy food", o: "1F336" }, { w: "Ana · history fan · rainy day", o: "1F3EF" },
      { w: "Ben · with a baby · two days", o: "1F476" }, { w: "Mia · music fan · night only", o: "1F3A4" },
      { w: "Leo · loves animals and photos", o: "1F4F7" }, { w: "Yuki · doesn't like fish", o: "1F41F" },
    ] },

    /* Extras */
    postcardE: { type: "postcard", photos: ["c12-fuji.jpg", "c12-deer.jpg", "c12-palace.jpg", "c12-tower.jpg", "c12-jeju.jpg", "c12-hanok.jpg"], prompts: ["Welcome to…!", "You can visit…", "You should try…"] },
    listenE: { type: "quiz", title: "Listen and choose", items: [
      { say: "You should try sushi.", options: [{ w: "sushi", o: "1F363" }, { w: "ramen", o: "1F35C" }, { w: "fried chicken", o: "1F357" }], a: 0 },
      { say: "You can visit Mount Fuji.", options: [{ w: "Tokyo Tower", o: "1F5FC" }, { w: "Mount Fuji", o: "1F5FB" }, { w: "Osaka Castle", o: "1F3EF" }], a: 1 },
      { say: "If you like animals, go to Nara Park.", options: [{ w: "game center", o: "1F3AE" }, { w: "K-pop show", o: "1F3A4" }, { w: "Nara Park", o: "1F98C" }], a: 2 },
      { say: "You should try shaved ice.", options: [{ w: "shaved ice", o: "1F367" }, { w: "ramen", o: "1F35C" }, { w: "dumplings", o: "1F95F" }], a: 0 },
      { say: "If you like music, go to a K-pop show.", options: [{ w: "bullet train", o: "1F685" }, { w: "K-pop show", o: "1F3A4" }, { w: "cherry blossoms", o: "1F338" }], a: 1 },
    ] },
    clueQuiz: { type: "quiz", title: "Guess the place", items: [
      { q: "It's in Japan. It's a big mountain. You can see snow.", options: [{ w: "Mount Fuji", img: "c12-fuji.jpg" }, { w: "Nara Park", img: "c12-deer.jpg" }, { w: "Tokyo Tower", o: "1F5FC" }], a: 0 },
      { q: "It's in Japan. You can see many deer.", options: [{ w: "Osaka Castle", o: "1F3EF" }, { w: "Nara Park", img: "c12-deer.jpg" }, { w: "game center", o: "1F3AE" }], a: 1 },
      { q: "It's in Seoul. It's tall. You can see the city at night.", options: [{ w: "Jeju Island", img: "c12-jeju.jpg" }, { w: "the palace", img: "c12-palace.jpg" }, { w: "N Seoul Tower", img: "c12-tower.jpg" }], a: 2 },
      { q: "It's a Korean food. It has rice and vegetables.", options: [{ w: "bibimbap", img: "c12-bibimbap.jpg" }, { w: "sushi", o: "1F363" }, { w: "shaved ice", o: "1F367" }], a: 0 },
      { q: "It's a Japanese food. It's hot soup with noodles.", options: [{ w: "rice ball", o: "1F359" }, { w: "ramen", o: "1F35C" }, { w: "fried chicken", o: "1F357" }], a: 1 },
      { q: "It's an island in Korea. It has a volcano and beaches.", options: [{ w: "Mount Fuji", img: "c12-fuji.jpg" }, { w: "Bukchon Village", img: "c12-hanok.jpg" }, { w: "Jeju Island", img: "c12-jeju.jpg" }], a: 2 },
    ] },
    foodDraw: { type: "draw", label: "Food card", cards: [
      { w: "sushi", o: "1F363" }, { w: "ramen", o: "1F35C" }, { w: "bibimbap", img: "c12-bibimbap.jpg" },
      { w: "Korean fried chicken", o: "1F357" }, { w: "rice ball", o: "1F359" }, { w: "shaved ice", o: "1F367" },
      { w: "mandu dumplings", o: "1F95F" }, { w: "hot pot", o: "1F372" },
    ] },
    likeWheel: { type: "wheel", title: "The visitor likes…", items: [
      { w: "animals", o: "1F98C" }, { w: "food", o: "1F35C" }, { w: "music", o: "1F3A4" }, { w: "mountains", o: "1F5FB" },
      { w: "history", o: "1F3EF" }, { w: "trains", o: "1F685" }, { w: "games", o: "1F3AE" }, { w: "sweet food", o: "1F367" },
      { w: "city views", o: "1F306" }, { w: "flowers", o: "1F338" },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["You should to try ramen.", "You should try ramen.", "You should trying ramen."], a: 1 },
      { q: "Which sentence is correct?", options: ["If you like animals, go to Nara Park.", "If you like animals, you go to Nara.", "If like animals, go to Nara Park."], a: 0 },
      { q: "Which sentence is correct?", options: ["You can visit to Nara Park.", "You can visiting Nara Park.", "You can visit Nara Park."], a: 2 },
      { q: "Which sentence is correct?", options: ["Is very good.", "Ramen is very good.", "Ramen very good."], a: 1 },
      { q: "Which sentence is correct?", options: ["Nara Park is more good for her.", "Nara Park is better for her.", "Nara Park is gooder for her."], a: 1 },
      { q: "Which question is correct?", options: ["Which first one?", "One which first?", "Which one first?"], a: 2 },
    ] },
    needWheel: { type: "wheel", title: "The visitor", items: [
      { w: "a rainy day", o: "2614" }, { w: "a family with a baby", o: "1F476" }, { w: "a spicy food fan", o: "1F336" },
      { w: "only one night", o: "1F303" }, { w: "a history fan", o: "1F3EF" }, { w: "loves animals", o: "1F98C" },
      { w: "a small budget", o: "1FA99" }, { w: "a very hot day", o: "2600" },
    ] },
    listenV: { type: "quiz", title: "Which tip is best?", items: [
      { say: "I love history, but I can't walk a lot.", options: ["Gyeongbokgung Palace", "Mount Fuji", "Seoraksan Mountains"], a: 0 },
      { say: "I love spicy food and music.", options: ["sushi and a temple", "bibimbap and a K-pop show", "shaved ice and a park"], a: 1 },
      { say: "It's raining, and I'm with two kids.", options: ["bikes by the river", "the beach on Jeju Island", "a game center"], a: 2 },
      { say: "I love trains. I want to go fast!", options: ["the bullet train", "a bike", "a boat"], a: 0 },
      { say: "I don't like fish, and I'm very hungry.", options: ["sushi", "Korean fried chicken", "fish cake"], a: 1 },
    ] },
    foodMemory: { type: "memory", pairs: [
      { w: "sushi", o: "1F363" }, { w: "ramen", o: "1F35C" }, { w: "bibimbap", img: "c12-bibimbap.jpg" },
      { w: "fried chicken", o: "1F357" }, { w: "rice ball", o: "1F359" }, { w: "shaved ice", o: "1F367" },
      { w: "dumplings", o: "1F95F" }, { w: "hot pot", o: "1F372" },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { q: "A visitor likes animals. You say…", options: ["If you like animals, go to Nara Park.", "You should try animals.", "I like animals."], a: 0 },
      { o: "1F35C", q: "You should ___ ramen.", options: ["try", "visit", "go"], a: 0 },
      { o: "1F5FB", q: "You can ___ Mount Fuji.", options: ["visit", "try", "eat"], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "Choose the right sentence.", options: ["You should try bibimbap.", "You should to try bibimbap.", "You should trying bibimbap."], a: 0 },
      { q: "If you like history, ___ to the palace.", options: ["go", "you go", "going"], a: 0 },
      { q: "Ema's grandma can't walk a lot. Which tip is better?", options: ["Go to Nara Park. The walk is easy.", "Climb Mount Fuji. It's very long.", "Walk up all the steps at Fushimi Inari."], a: 0 },
    ] },
  },

  guide: {
    prep: "Ten a mano la plantilla de guía impresa o pide una hoja doblada en tres. Prepara en el chat los enlaces: Explorers A y B (ronda 1) y C y D (ronda 2); Voyagers, por trío: Japan Guide, Korea Guide y un perfil de visitante (V1, V2 o V3).",
    phases: {
      boarding: "Pregunta qué puede hacer un visitante en su ciudad. Acepta respuestas cortas («the beach», «empanadas») y devuélvelas con el chunk: «You can visit the beach. You should try empanadas!».",
      warmup: {
        explorers: "Mystery Place: amplía la foto poco a poco; adivinan con «I think it's…» y dicen si es Japón o Corea. Japan or Korea? Move!: dices un lugar o comida y hacen el gesto (manos arriba = Japón, manos en la cabeza = Corea); luego un niño dice la frase completa. Cierra con una ronda rápida de «I like…» que prepara las tarjetas de visitante.",
        voyagers: "Odd One Out: eligen la opción distinta y explican por qué. Tour Guide in 10 Seconds: describes un visitante y cada uno da un consejo de su propia ciudad en diez segundos. Si sobra tiempo, Mystery Place con una razón para ir.",
      },
      focus: {
        explorers: "Explica con gestos y fotos (máx. 4 minutos): lugar → «You can visit», comida → «You should try», gusto → «If you like…, go to…». Repite a coro las palabras con su acento. Los dos ejercicios se hacen juntos: un niño elige y la clase dice si está bien.",
        voyagers: "Tres reglas cortas: can / should + verbo, la frase con If y el consejo, y razones o comparaciones (because, better for… than…). Escribe en el chat «You should to try ramen» y que lo corrijan. En el quiz, pide que justifiquen cada respuesta.",
      },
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
    focusEs: [
      "Explorers: tres frases fijas, sin explicar gramática. Lugar → You can visit…; comida o actividad → You should try…; gusto del visitante → If you like…, go to… Usa la tarjeta de visitante como disparador: «I like animals» → «If you like animals, go to Nara Park!».",
      "Voyagers: can (es una opción) y should (recomendación fuerte) van seguidos del verbo sin «to». En la frase con If, la segunda parte es un consejo amable en imperativo (go, try, visit, take). Para defender una recomendación: because + razón; para comparar: better for… than…, closer than, less spicy than.",
      "Errores típicos: «You should to try», «visit to Nara», «If you like animals, you go to…», «more good» y «Is very delicious» (sin sujeto). Corrige reformulando sin detener la actividad: «Yes! You should try ramen. It's very good!».",
      "Pronunciación: en should la l no se pronuncia (/ʃʊd/). Seoul suena como «soul» y ramen se dice RA-men. Marca el acento de Japan (ja-PAN) y Korea (ko-RE-a).",
    ],
    extras: "Guide Battle y Hot Seat Visitor funcionan muy bien para cerrar el módulo de Asia. Welcome Postcard se puede dejar como tarea opcional (se imprime desde el portal o se copia a mano).",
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
