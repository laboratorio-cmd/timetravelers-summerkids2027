/* Class 11 · Signs in Seoul · Module 4 Asia */
SK.mission({
  n: 11, module: 4,
  title: "Signs in Seoul",
  where: "South Korea",
  goal: "Read signs and say what you can and can't do.",
  goalEs: "Interpretar señales y explicar lo que se puede hacer.",
  language: ["You can…", "You can't…", "Where can I…?", "You need to…"],
  cover: "c11-cover.jpg",

  boarding: {
    question: "Hello, travelers! How do you go to school? By bus, by car, by subway?",
    frames: ["I go by…", "I walk.", "I take the subway to…"],
    img: "c11-gates.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c11-cover.jpg", caption: "A subway station in Seoul, South Korea" },
        { img: "c11-signs.jpg", caption: "Signs in a Seoul subway station" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Can you find a sign? What does it mean?",
      "Can you read Korean? How do you know where to go?",
      "Is it like the subway in Santiago? What is different?",
    ],
  },

  prepare: {
    model: [
      ["A", "Excuse me. Where can I buy a ticket?"],
      ["B", "You can buy a ticket here."],
      ["A", "Can I eat on the train?"],
      ["B", "No, you can't. You can eat in the food court."],
      ["A", "Where can I find the toilets?"],
      ["B", "Go along Blue Hall. They're next to the elevator."],
      ["A", "Thank you!"],
    ],
    words: [
      { w: "toilets", o: "1F6BB" }, { w: "elevator", o: "1F6D7" }, { w: "stairs", o: "E202" },
      { w: "exit", o: "E201" }, { w: "information", o: "2139" }, { w: "subway", o: "1F687" },
      { w: "ticket", o: "1F3AB" }, { w: "lockers", o: "1F6C5" }, { w: "baby room", o: "1F6BC" },
      { w: "wheelchair", o: "267F" }, { w: "no smoking", o: "1F6AD" }, { w: "no phones", o: "1F4F5" },
    ],
    check: [
      "Do you need to read Korean? (No! Look at the pictures.)",
      "What does the visitor ask? (Where can I…?)",
      "How do you say a rule? (You can… / You can't…)",
    ],
  },

  practice: {
    explorers: { blocks: [
      { t: "steps", items: [
        "Look at the signs.",
        "Click a sign. Then click its meaning.",
        "Say it: You can… / You can't…",
        "Now your partner clicks the next sign.",
      ] },
      { t: "widget", id: "signs" },
      { t: "say", lines: ["You can… here.", "You can't… here."] },
      { t: "widget", id: "timer3" },
    ] },
    voyagers: { blocks: [
      { t: "steps", items: [
        "Match the signs with your partner.",
        "Partner A points to a sign. Partner B says the rule.",
        "Add a reason: You can't… because…",
        "Swap roles.",
      ] },
      { t: "widget", id: "signs" },
      { t: "say", lines: ["You can't… here because…", "You need to…"] },
      { t: "widget", id: "timer3" },
    ] },
  },

  mission: {
    explorers: {
      title: "Help the Visitor",
      blocks: [
        { t: "steps", items: [
          "Card A is the Guide. Card B is the Visitor.",
          "The Visitor reads a need and asks: Where can I…?",
          "The Guide looks at the map and answers.",
          "The Visitor finds the door and asks: Is it Door…?",
          "Swap roles. The new Visitor uses Card C.",
        ] },
        { t: "ask", lines: ["Excuse me. Where can I…?", "Can I… here?"] },
        { t: "say", lines: ["It's next to the…", "You can… / You can't…"] },
      ],
      cards: ["a", "b", "c"],
      done: "The visitor finds three places with your help.",
    },
    voyagers: {
      title: "Station Puzzle",
      blocks: [
        { t: "steps", items: [
          "Make groups of three: Visitor, Guide, Rule Keeper.",
          "The Visitor reads one step of the plan and asks.",
          "The Guide knows the map. The Rule Keeper knows the rules.",
          "Find the confusion. Agree on a solution.",
          "Change roles. Use a new Visitor card.",
        ] },
        { t: "tip", text: "Every Visitor plan has a problem. Can you find it?" },
        { t: "form", title: "Our confusion", fields: ["The visitor wanted to…", "But you can't…", "Solution: You need to…"] },
      ],
      cards: ["guide", "rules", "v1", "v2", "v3"],
      done: "Your team explains one confusion and how to solve it.",
    },
  },

  levelUp: [
    "Ask for clarification: Sorry, is it next to the elevator?",
    "Explain: You can't eat here because the trains are clean.",
    "Answer a new question: Where can I buy water?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Show one sign. Say what it means." },
      { t: "say", lines: ["This sign means: You can… / You can't…", "It's next to the…"] },
      { t: "ask", lines: ["Class, ask: Where can I…?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Tell the class your confusion and your solution." },
      { t: "say", lines: ["The visitor wanted to…", "But you can't… here.", "You need to… because…"] },
      { t: "ask", lines: ["Class: Is it a good solution? Ask one question."] },
    ] },
  },

  close: {
    can: "I can explain a sign and help a visitor.",
    recap: ["Where can I…?", "You can't… / You need to…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Guide", blocks: [
        { t: "text", text: "You are a guide at Rainbow Station. Help the visitor!" },
        { t: "widget", id: "mapGuide" },
        { t: "facts", title: "Station rules", rows: [
          ["Food court", "You can eat here.", "1F37D"],
          ["Trains", "You can't eat here.", "1F687"],
          ["Quiet zone", "You can't use your phone.", "1F4F5"],
          ["Tickets", "You need to buy a ticket.", "1F3AB"],
        ] },
        { t: "say", lines: ["It's next to the…", "Go along Blue Hall.", "You can… / You can't…", "You need to…"] },
        { t: "tip", text: "Don't show your map!" },
        { t: "levelup", lines: ["Ask: Is it Door…? Can you see it?"] },
      ] },
      { id: "b", role: "Visitor 1", blocks: [
        { t: "text", text: "You are a visitor. You can't read the signs!" },
        { t: "items", title: "What do you need?", items: [
          { w: "a toilet", o: "1F6BB" },
          { w: "a place for my big bag", o: "1F9F3" },
          { w: "a snack", o: "1F96A" },
        ] },
        { t: "ask", lines: ["Excuse me. Where can I find the toilets?", "Where can I leave my bag?", "Where can I buy a snack?", "Can I eat on the train?"] },
        { t: "widget", id: "mapV1" },
        { t: "say", lines: ["Is it Door…?", "Thank you!"] },
        { t: "levelup", lines: ["Ask for clarification: Sorry, is it next to the…?"] },
      ] },
      { id: "c", role: "Visitor 2", blocks: [
        { t: "text", text: "You are a visitor with your grandpa and a baby. You can't read the signs!" },
        { t: "items", title: "What do you need?", items: [
          { w: "Grandpa can't take the stairs.", o: "1F474" },
          { w: "a room for the baby", o: "1F476" },
          { w: "lunch", o: "1F37D" },
        ] },
        { t: "ask", lines: ["Excuse me. Where can I find the elevator?", "Where can I change the baby?", "Where can I eat?", "Can I use my phone in the quiet zone?"] },
        { t: "widget", id: "mapV2" },
        { t: "say", lines: ["Is it Door…?", "Thank you!"] },
        { t: "levelup", lines: ["Ask for clarification: Sorry, is it next to the…?"] },
      ] },
    ],
    voyagers: [
      { id: "guide", role: "Guide", blocks: [
        { t: "text", text: "You know the map. You don't know the rules!" },
        { t: "widget", id: "mapStation" },
        { t: "say", lines: ["It's next to the…", "Go along Green Hall.", "You can take the elevator. It's…"] },
        { t: "tip", text: "Don't show your map. Say where things are." },
        { t: "levelup", lines: ["Compare: The elevator is better than the stairs because…"] },
      ] },
      { id: "rules", role: "Rule Keeper", blocks: [
        { t: "text", text: "You know the rules. You don't know the map!" },
        { t: "table", title: "Rainbow Station rules", head: ["Zone", "You can…", "You can't…", "You need to…"], rows: [
          ["Ticket hall", "buy tickets", "run", "line up"],
          ["Platform", "wait for the train", "eat or leave your bag", "stand behind the yellow line"],
          ["Trains", "sit or stand", "eat or drink", "give your seat to older people"],
          ["Quiet zone", "read or rest", "use your phone", "talk quietly"],
          ["Food court", "eat and drink", "leave trash", "clean your table"],
          ["Baby room", "change or feed a baby", "play", "close the door"],
          ["Stairs", "walk up and down", "run", "use the elevator with a big bag or a stroller"],
          ["Lockers", "leave your bag", "leave food", "close the door"],
        ] },
        { t: "say", lines: ["You can… here.", "You can't… here.", "You need to…"] },
        { t: "levelup", lines: ["Explain: You can't… because…"] },
      ] },
      { id: "v1", role: "Visitor 1", blocks: [
        { t: "text", text: "Read your plan. Ask before you do it!" },
        { t: "facts", rows: [["I have", "a big suitcase", "1F9F3"], ["I have", "kimbap (a rice roll)", "1F359"], ["I want to", "call my friend", "1F4F1"]] },
        { t: "route", title: "My plan", stops: [
          { w: "Take the stairs to the platform.", o: "E202" },
          { w: "Eat my kimbap on the platform.", o: "1F359" },
          { w: "Call my friend in the quiet zone.", o: "1F4F1" },
        ] },
        { t: "ask", lines: ["Where can I…?", "Can I… here?"] },
        { t: "widget", id: "mapVz1" },
      ] },
      { id: "v2", role: "Visitor 2", blocks: [
        { t: "text", text: "Read your plan. Ask before you do it!" },
        { t: "facts", rows: [["I'm with", "my baby sister", "1F476"], ["I have", "a stroller", "1F6BC"], ["I want to", "catch the train", "1F687"]] },
        { t: "route", title: "My plan", stops: [
          { w: "Change the baby in the toilets.", o: "1F6BB" },
          { w: "Take the stairs with the stroller.", o: "E202" },
          { w: "The train is coming! Run!", o: "1F3C3" },
        ] },
        { t: "ask", lines: ["Where can I…?", "Can I… here?"] },
        { t: "widget", id: "mapVz2" },
      ] },
      { id: "v3", role: "Visitor 3", blocks: [
        { t: "text", text: "Read your plan. Ask before you do it!" },
        { t: "facts", rows: [["I'm with", "a friend in a wheelchair", "1F9D1-200D-1F9BD"], ["I have", "two bags", "1F9F3"], ["I want to", "drink some juice", "1F9C3"]] },
        { t: "route", title: "My plan", stops: [
          { w: "Buy two tickets.", o: "1F3AB" },
          { w: "Leave our bags on the platform. Go to the store.", o: "1F9F3" },
          { w: "Drink juice on the train.", o: "1F9C3" },
        ] },
        { t: "ask", lines: ["Where can I…?", "Can I… here?"] },
        { t: "widget", id: "mapVz3" },
      ] },
    ],
  },

  print: [
    { title: "Make a sign", blocks: [
      { t: "draw", label: "Draw a sign for your house or your classroom" },
      { t: "form", title: "My sign", fields: ["Here you can…", "Here you can't…", "You need to…"] },
    ] },
    { title: "Rainbow Station map", blocks: [
      { t: "widget", id: "mapStation" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    signs: { type: "match", pairs: [
      { o: "1F6AD", w: "You can't smoke here." },
      { o: "1F6BB", w: "You can find the toilets here." },
      { o: "1F6D7", w: "You can take the elevator here." },
      { o: "E201", w: "You can go out here." },
      { img: "c11-no-food.png", w: "You can't eat or drink here." },
      { o: "1F4F5", w: "You can't use your phone here." },
      { o: "2139", w: "You can ask for help here." },
      { o: "1F687", w: "You can take the subway here." },
      { o: "267F", w: "You can go here in a wheelchair." },
      { o: "1F6BC", w: "You can change a baby here." },
    ] },
    /* Rainbow Station (fictional). Same layout on every map. Row 0 = top. */
    mapGuide: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F37D", w: "food court" }, { at: [2, 0], o: "1F687", w: "trains" },
      { at: [3, 0], o: "1F92B", w: "quiet zone" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F3EA", w: "store" }, { at: [1, 1], o: "1F6BB", w: "toilets" }, { at: [2, 1], o: "1F6D7", w: "elevator" },
      { at: [3, 1], o: "1F6BC", w: "baby room" }, { at: [4, 1], o: "1F6C5", w: "lockers" },
      { at: [1, 2], o: "1F3AB", w: "tickets" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapV1: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F6AA", w: "Door A" }, { at: [2, 0], o: "1F687", w: "trains" },
      { at: [3, 0], o: "1F6AA", w: "Door B" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F6AA", w: "Door C" }, { at: [1, 1], o: "1F6AA", w: "Door D" }, { at: [2, 1], o: "1F6AA", w: "Door E" },
      { at: [3, 1], o: "1F6AA", w: "Door F" }, { at: [4, 1], o: "1F6AA", w: "Door G" },
      { at: [1, 2], o: "1F3AB", w: "tickets" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapV2: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F6AA", w: "Door A" }, { at: [2, 0], o: "1F687", w: "trains" },
      { at: [3, 0], o: "1F6AA", w: "Door B" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F6AA", w: "Door C" }, { at: [1, 1], o: "1F6AA", w: "Door D" }, { at: [2, 1], o: "1F6AA", w: "Door E" },
      { at: [3, 1], o: "1F6AA", w: "Door F" }, { at: [4, 1], o: "1F6AA", w: "Door G" },
      { at: [1, 2], o: "1F3AB", w: "tickets" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapStation: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F37D", w: "food court" }, { at: [2, 0], o: "1F687", w: "platform" },
      { at: [3, 0], o: "1F92B", w: "quiet zone" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F3EA", w: "store" }, { at: [1, 1], o: "1F6BB", w: "toilets" }, { at: [2, 1], o: "1F6D7", w: "elevator" },
      { at: [3, 1], o: "1F6BC", w: "baby room" }, { at: [4, 1], o: "1F6C5", w: "lockers" },
      { at: [1, 2], o: "1F3AB", w: "ticket hall" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapVz1: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F6AA", w: "Door A" }, { at: [2, 0], o: "1F687", w: "platform" },
      { at: [3, 0], o: "1F6AA", w: "Door B" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F6AA", w: "Door C" }, { at: [1, 1], o: "1F6AA", w: "Door D" }, { at: [2, 1], o: "1F6AA", w: "Door E" },
      { at: [3, 1], o: "1F6AA", w: "Door F" }, { at: [4, 1], o: "1F6AA", w: "Door G" },
      { at: [1, 2], o: "1F3AB", w: "ticket hall" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapVz2: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F6AA", w: "Door A" }, { at: [2, 0], o: "1F687", w: "platform" },
      { at: [3, 0], o: "1F6AA", w: "Door B" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F6AA", w: "Door C" }, { at: [1, 1], o: "1F6AA", w: "Door D" }, { at: [2, 1], o: "1F6AA", w: "Door E" },
      { at: [3, 1], o: "1F6AA", w: "Door F" }, { at: [4, 1], o: "1F6AA", w: "Door G" },
      { at: [1, 2], o: "1F3AB", w: "ticket hall" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapVz3: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F6AA", w: "Door A" }, { at: [2, 0], o: "1F687", w: "platform" },
      { at: [3, 0], o: "1F6AA", w: "Door B" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F6AA", w: "Door C" }, { at: [1, 1], o: "1F6AA", w: "Door D" }, { at: [2, 1], o: "1F6AA", w: "Door E" },
      { at: [3, 1], o: "1F6AA", w: "Door F" }, { at: [4, 1], o: "1F6AA", w: "Door G" },
      { at: [1, 2], o: "1F3AB", w: "ticket hall" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
  },

  guide: {
    prep: "Ten listos en el chat los enlaces de las tarjetas. Rainbow Station es una estación inventada: tiene el mismo plano en todas las tarjetas, pero el visitante solo ve puertas con letras (Door A–G) y debe preguntar. Clave de puertas: A = food court, B = quiet zone, C = store, D = toilets, E = elevator, F = baby room, G = lockers.",
    phases: {
      boarding: "Pregunta cómo van al colegio. Acepta «bus», «car» o «walk» y devuélvelo en frase completa: «Oh, you go by bus!». Muestra la foto de los torniquetes y pregunta si se parece al metro de Santiago.",
      explore: "Comparte las fotos del metro de Seúl. Pide que busquen una señal y digan qué significa, aunque no lean coreano. Remarca la idea clave: los pictogramas se entienden sin traducción.",
      prepare: "Modela el diálogo con el audio. Marca bien la diferencia entre «can» y «can't» (en «can't» la vocal es más larga y hay una «t» suave). Practica a coro «Where can I…?» con tres lugares. Haz las preguntas de control.",
      practice: {
        explorers: "Juego de emparejar en la pantalla compartida: cada niño, por turnos, hace clic en una señal y luego en su significado, y lo dice en voz alta. Si alguien duda, puede señalar primero y después decir la frase.",
        voyagers: "Parejas: uno señala una señal y el otro dice la regla con una razón («You can't eat here because…»). Cambian de rol a mitad de tiempo.",
      },
      mission: {
        explorers: "Envía la tarjeta A (guía) a un niño y la B (visitante) al otro. El visitante pregunta «Where can I…?» y busca la puerta en su plano; el guía responde con su plano completo y una regla («You can't eat on the train»). Luego cambian: el nuevo visitante usa la tarjeta C.",
        voyagers: "Tríos: visitante, guía y guardián de reglas. Cada plan de visitante tiene uno o más errores (escaleras con maleta, comer en el andén, llamar en la zona silenciosa, correr, dejar bolsos solos). El guía sabe dónde están las cosas y el guardián conoce las reglas: juntos encuentran la confusión y proponen la solución. Rotan con V1, V2 y V3.",
      },
      share: "Explorers: cada pareja muestra una señal y dice qué significa; la clase pregunta «Where can I…?». Voyagers: cada equipo cuenta una confusión y su solución con «You need to… because…». Valida con una frase concreta: «Explicaste la regla y diste otra opción».",
      close: "Retoma «Where can I…?» y «You can't… / You need to…» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«You can't to eat» → «You can't eat» (sin «to» después de can/can't).",
      "«Where can I to buy…?» → «Where can I buy…?».",
      "«You need buy a ticket» → «You need to buy a ticket».",
      "«Is prohibited eat» → «You can't eat here».",
      "Pronunciación: «can» suena corto y débil (/kən/); «can't» es largo y fuerte (/kænt/).",
    ],
    noPortal: "Muestra los pictogramas en una diapositiva y dibuja el plano de la estación en la pizarra de Meet. Envía por chat privado al visitante sus necesidades y al guía la clave de las puertas.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c11-cover.jpg", {"title":"Seoul-metro-220-Seolleung-station-platform-20181121-151412","author":"LERK","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Seoul-metro-220-Seolleung-station-platform-20181121-151412.jpg"});
SK.photo("c11-signs.jpg", {"title":"Seoul Station (Seoul Subway Line 4) 20230408 006","author":"Mobius6","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Seoul_Station_(Seoul_Subway_Line_4)_20230408_006.jpg"});
SK.photo("c11-no-food.png", {"title":"ISO 7010 P022","author":"ISO","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:ISO_7010_P022.svg"});
SK.photo("c11-gates.jpg", {"title":"Seoul-metro-424-Myeongdong-station-gate-20181124-081950","author":"LERK","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Seoul-metro-424-Myeongdong-station-gate-20181124-081950.jpg"});
