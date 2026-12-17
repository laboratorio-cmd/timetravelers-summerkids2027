/* Class 05 · Lost in the City · Module 2 Europe
   Rosebridge is an invented town. Map grid: 5 columns x 4 rows of blocks.
   streets.h = the 3 streets between the block rows (top to bottom);
   streets.v = the 4 avenues between the block columns (left to right).
   On each map, places the partner knows show a plain building icon with w:"?". */
SK.mission({
  n: 5, module: 2,
  title: "Lost in the City",
  where: "Rosebridge (an invented town in Europe)",
  goal: "Give and follow directions with a map.",
  goalEs: "Dar y seguir indicaciones con un mapa.",
  language: ["Turn left.", "Go straight.", "It's next to…", "Is it before or after…?"],
  cover: "c05-cover.jpg",

  boarding: {
    question: "Hello, travelers! Do you ever get lost?",
    frames: ["Yes, I do!", "No, I don't.", "Sometimes."],
    img: "c05-cover.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c05-square.jpg", caption: "A town square in Europe" },
        { img: "c05-street.jpg", caption: "An old street" },
      ] },
      { t: "text", text: "This is Rosebridge. It's a small town." },
      { t: "widget", id: "mapT" },
    ],
    prompts: [
      "What can you see?",
      "Is it a big city or a small town?",
      "Look at the map. Where's the park?",
      "What's next to the fountain?",
    ],
  },

  prepare: {
    model: [
      ["A", "Excuse me! Where's the museum?"],
      ["B", "Go straight. Then turn left."],
      ["A", "Is it before or after the fountain?"],
      ["B", "It's after the fountain. It's next to it."],
      ["A", "Sorry, can you repeat that, please?"],
      ["B", "Sure! Go straight. Turn left. It's next to the fountain."],
      ["A", "Thank you!"],
    ],
    words: [
      { w: "Turn left.", o: "2B05" }, { w: "Turn right.", o: "27A1" }, { w: "Go straight.", o: "2B06" },
      { w: "next to", o: "2194" }, { w: "map", o: "1F5FA" }, { w: "You are here", o: "1F4CD" },
      { w: "closed", o: "1F6A7" }, { w: "fountain", o: "26F2" }, { w: "museum", o: "1F3DB" },
      { w: "bakery", o: "1F950" },
    ],
    check: [
      "How many steps can you give? (Three or less)",
      "Can your partner see your place names? (No!)",
      "You don't understand. What do you say? (Can you repeat that, please?)",
    ],
  },

  practice: {
    explorers: { blocks: [
      { t: "steps", items: [
        "Look at the arrows.",
        "Your teacher says a direction. Point with your hand!",
        "Now you say a direction. The class points.",
        "Swap! A new leader.",
      ] },
      { t: "items", big: true, items: [
        { w: "Turn left.", o: "2B05" },
        { w: "Turn right.", o: "27A1" },
        { w: "Go straight.", o: "2B06" },
        { w: "Stop!", o: "1F6D1" },
      ] },
      { t: "say", lines: ["Turn left.", "Turn right.", "Go straight."] },
      { t: "widget", id: "timer3" },
    ] },
    voyagers: { blocks: [
      { t: "steps", items: [
        "Look at the town map.",
        "Choose a place. Don't say it!",
        "Give directions from You are here.",
        "Your partner says the place. Then swap.",
      ] },
      { t: "widget", id: "mapT" },
      { t: "say", lines: ["Go straight along…", "Turn left on…", "It's next to… / It's after the…"] },
      { t: "ask", lines: ["Is it before or after the…?"] },
      { t: "widget", id: "timer3" },
    ] },
  },

  mission: {
    explorers: {
      title: "Where Is It?",
      blocks: [
        { t: "steps", items: [
          "Open your card and your map. Don't show it!",
          "Guide: choose a place from your list.",
          "Give 3 steps or less: Go straight. Turn left…",
          "Partner: follow on your map. Say: Is it here?",
          "Guide: Yes! or No. Then swap.",
        ] },
        { t: "ask", lines: ["Where's the…?", "Is it here, next to the…?"] },
        { t: "tip", text: "A building with ? is a secret place. Ask your partner!" },
      ],
      cards: ["a", "b"],
      done: "Your partner finds the place after 3 steps or less.",
    },
    voyagers: {
      title: "Road Work in Rosebridge",
      blocks: [
        { t: "steps", items: [
          "Work in pairs: Map A and Map B. Don't show your map!",
          "Map A: give directions. Map B: follow and ask questions.",
          "Check: Is it before or after the…?",
          "Teacher's signal: open the Road work box.",
          "Close the street on your map. Tell your partner.",
          "Agree on a new route together. Then swap roles.",
        ] },
        { t: "ask", lines: ["Sorry, can you repeat that?", "Is it before or after the…?", "Do you mean Rose Street?"] },
        { t: "tip", text: "Click a street on your map to close it." },
      ],
      cards: ["a", "b"],
      done: "Your partner finds the place, and you agree on a new route.",
    },
  },

  levelUp: [
    "Ask for clarification: Is it before or after the bakery?",
    "Check: So I turn left on Rose Street. Is that right?",
    "Give another route: We could go along Market Street.",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Give directions to the class." },
      { t: "widget", id: "mapT" },
      { t: "say", lines: ["Go straight. Turn… It's next to…"] },
      { t: "ask", lines: ["Class: Where is it? Say the place!"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Show your new route on the town map." },
      { t: "widget", id: "mapT" },
      { t: "say", lines: ["… is closed, so we go along…", "It's next to…"] },
      { t: "ask", lines: ["Class: Is there a shorter route?"] },
    ] },
  },

  close: {
    can: "I can give directions: Turn left. Go straight. It's next to…",
    recap: ["Turn left. / Go straight.", "Is it before or after…?"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Guide A", blocks: [
        { t: "widget", id: "mapA" },
        { t: "items", title: "Send your partner to:", items: [
          { w: "the museum", o: "1F3DB" }, { w: "the toy store", o: "1F9F8" }, { w: "the park", o: "1F333" },
        ] },
        { t: "items", title: "Ask your partner: Where's the…?", items: [
          { w: "café", o: "2615" }, { w: "library", o: "1F4DA" }, { w: "ice cream shop", o: "1F368" },
        ] },
        { t: "say", lines: ["Go straight.", "Turn left. / Turn right.", "It's next to the…"] },
        { t: "tip", text: "Give 3 steps or less!" },
      ] },
      { id: "b", role: "Guide B", blocks: [
        { t: "widget", id: "mapB" },
        { t: "items", title: "Send your partner to:", items: [
          { w: "the café", o: "2615" }, { w: "the library", o: "1F4DA" }, { w: "the ice cream shop", o: "1F368" },
        ] },
        { t: "items", title: "Ask your partner: Where's the…?", items: [
          { w: "museum", o: "1F3DB" }, { w: "toy store", o: "1F9F8" }, { w: "park", o: "1F333" },
        ] },
        { t: "say", lines: ["Go straight.", "Turn left. / Turn right.", "It's next to the…"] },
        { t: "tip", text: "Give 3 steps or less!" },
      ] },
    ],
    voyagers: [
      { id: "a", role: "Map A", blocks: [
        { t: "widget", id: "mapA" },
        { t: "items", title: "Send your partner to:", items: [
          { w: "the museum", o: "1F3DB" }, { w: "the toy store", o: "1F9F8" },
          { w: "the hotel", o: "1F3E8" }, { w: "the park", o: "1F333" },
        ] },
        { t: "items", title: "Find these places:", items: [
          { w: "the café", o: "2615" }, { w: "the swimming pool", o: "1F3CA" }, { w: "the post office", o: "1F3E4" },
        ] },
        { t: "secret", label: "Road work! Open it at your teacher's signal.", text: "Rose Street is closed between 2nd Avenue and 3rd Avenue. Close it on your map. Tell your partner." },
        { t: "say", lines: ["Go straight along…", "Turn left on…", "It's next to… / It's after the…", "… is closed. Let's go along… instead."] },
        { t: "levelup", lines: ["Check: So I go straight and turn left. Is that right?", "Give two routes. Which one is shorter?"] },
      ] },
      { id: "b", role: "Map B", blocks: [
        { t: "widget", id: "mapB" },
        { t: "items", title: "Send your partner to:", items: [
          { w: "the café", o: "2615" }, { w: "the swimming pool", o: "1F3CA" },
          { w: "the post office", o: "1F3E4" }, { w: "the ice cream shop", o: "1F368" },
        ] },
        { t: "items", title: "Find these places:", items: [
          { w: "the museum", o: "1F3DB" }, { w: "the hotel", o: "1F3E8" }, { w: "the park", o: "1F333" },
        ] },
        { t: "secret", label: "Road work! Open it at your teacher's signal.", text: "2nd Avenue is closed between River Street and Rose Street. Close it on your map. Tell your partner." },
        { t: "say", lines: ["Go straight along…", "Turn left on…", "It's next to… / It's after the…", "… is closed. Let's go along… instead."] },
        { t: "levelup", lines: ["Check: So I go straight and turn left. Is that right?", "Give two routes. Which one is shorter?"] },
      ] },
    ],
  },

  print: [
    { title: "My directions", blocks: [
      { t: "draw", label: "Draw a small town: You are here + 4 places" },
      { t: "form", title: "Directions", fields: ["From:", "To:", "Step 1:", "Step 2:", "Step 3:", "It's next to:"] },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    mapT: { type: "map", cols: 5, rows: 4, start: [0, 3],
      places: [
        { at: [0, 0], o: "1F3E8", w: "hotel" }, { at: [2, 0], o: "1F9F8", w: "toy store" }, { at: [4, 0], o: "1F3CA", w: "swimming pool" },
        { at: [0, 1], o: "1F3E4", w: "post office" }, { at: [1, 1], o: "1F4DA", w: "library" }, { at: [2, 1], o: "26F2", w: "fountain" },
        { at: [3, 1], o: "1F3DB", w: "museum" }, { at: [2, 2], o: "2615", w: "café" },
        { at: [1, 3], o: "1F950", w: "bakery" }, { at: [3, 3], o: "1F368", w: "ice cream shop" }, { at: [4, 3], o: "1F333", w: "park" },
      ],
      streets: { h: ["River Street", "Rose Street", "Market Street"], v: ["1st Avenue", "2nd Avenue", "3rd Avenue", "4th Avenue"] } },
    mapA: { type: "map", cols: 5, rows: 4, start: [0, 3], closable: true,
      places: [
        { at: [0, 0], o: "1F3E8", w: "hotel" }, { at: [2, 0], o: "1F9F8", w: "toy store" }, { at: [4, 0], o: "1F3E2", w: "?" },
        { at: [0, 1], o: "1F3E2", w: "?" }, { at: [1, 1], o: "1F3E2", w: "?" }, { at: [2, 1], o: "26F2", w: "fountain" },
        { at: [3, 1], o: "1F3DB", w: "museum" }, { at: [2, 2], o: "1F3E2", w: "?" },
        { at: [1, 3], o: "1F950", w: "bakery" }, { at: [3, 3], o: "1F3E2", w: "?" }, { at: [4, 3], o: "1F333", w: "park" },
      ],
      streets: { h: ["River Street", "Rose Street", "Market Street"], v: ["1st Avenue", "2nd Avenue", "3rd Avenue", "4th Avenue"] } },
    mapB: { type: "map", cols: 5, rows: 4, start: [0, 3], closable: true,
      places: [
        { at: [0, 0], o: "1F3E2", w: "?" }, { at: [2, 0], o: "1F3E2", w: "?" }, { at: [4, 0], o: "1F3CA", w: "swimming pool" },
        { at: [0, 1], o: "1F3E4", w: "post office" }, { at: [1, 1], o: "1F4DA", w: "library" }, { at: [2, 1], o: "26F2", w: "fountain" },
        { at: [3, 1], o: "1F3E2", w: "?" }, { at: [2, 2], o: "2615", w: "café" },
        { at: [1, 3], o: "1F3E2", w: "?" }, { at: [3, 3], o: "1F368", w: "ice cream shop" }, { at: [4, 3], o: "1F3E2", w: "?" },
      ],
      streets: { h: ["River Street", "Rose Street", "Market Street"], v: ["1st Avenue", "2nd Avenue", "3rd Avenue", "4th Avenue"] } },
  },

  guide: {
    prep: "Abre antes el mapa del profesor para ubicarte. Prepara en el chat los enlaces de las tarjetas A y B: cada una trae su propio mapa. Si un niño usa celular, que lo gire en horizontal para ver el mapa completo.",
    phases: {
      boarding: "Pregunta «Do you ever get lost?» y acepta respuestas cortas. Cuenta que hoy llegan en tren a Rosebridge, un pueblo inventado de Europa.",
      explore: "Muestra la plaza y la calle antigua: «What can you see?». Luego abre el mapa del profesor y nombra lugares: «Where's the park? What's next to the fountain?».",
      prepare: "Modela con el mapa del profesor: tú das las indicaciones y un niño dice el lugar. Usa gestos para left, right y straight. Practica «Is it before or after…?» con dos lugares en la misma calle. Haz las preguntas de control.",
      practice: {
        explorers: "Juego de flechas: di «Turn left!» y todos señalan con la mano; luego un niño da la orden. Ritmo rápido; cambia quién dirige cada ronda.",
        voyagers: "Con el mapa del profesor, un niño elige un lugar en secreto y da indicaciones desde «You are here»; los demás adivinan. Pide «along…» y «on… Street».",
      },
      mission: {
        explorers: "Parejas: uno abre la tarjeta A y otro la B. Cada mapa muestra nombres que el otro no ve: los edificios con «?» son los lugares del compañero. El guía elige un lugar de su lista y da hasta tres pasos desde «You are here»; el compañero lo busca y pregunta «Is it here, next to the…?». Cambian de rol.",
        voyagers: "Parejas con los mapas A y B. Después de la primera ronda, da la señal para abrir «Road work!»: cada uno cierra un tramo de calle en su mapa (clic) y avisa a su pareja, que también lo cierra. Deben pedir aclaración y acordar otra ruta.",
      },
      share: "Algunas parejas repiten una ruta usando tu mapa en pantalla; la clase dice el lugar. Valida con una frase concreta: «Diste tres pasos claros y tu compañero llegó».",
      close: "Retoma «Turn left / Go straight» e «Is it before or after…?» sin nombrar errores. Este módulo da el sello Guía de Ruta: márcalo cuando el niño dé indicaciones que otro pudo seguir.",
    },
    watch: [
      "«Turn to the left» → «Turn left».",
      "«Is next to the park» → «It's next to the park».",
      "«In front to» → «in front of».",
      "«The street is close» → «The street is closed».",
      "Si confunden left/right, pide que levanten la mano izquierda antes de responder.",
    ],
    noPortal: "Dibuja un plano sencillo de 5 × 4 en una hoja y muéstralo a la cámara. Envía por chat privado a cada niño la lista de lugares que conoce. Para la calle cerrada, táchala tú en el dibujo.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c05-cover.jpg", {"title":"Old Town Rooftops of Kulmbach - 20250725","author":"Izeberg007","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Old_Town_Rooftops_of_Kulmbach_-_20250725.jpg"});
SK.photo("c05-square.jpg", {"title":"Rovinj old-town Marshal-Tito-Square fountain 20250530 143223","author":"Rigorius","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Rovinj_old-town_Marshal-Tito-Square_fountain_20250530_143223.jpg"});
SK.photo("c05-street.jpg", {"title":"Old cobblestone street with sidewalks in Old Town Stockholm - panoramio","author":"Bengt Nyman","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","source":"https://commons.wikimedia.org/wiki/File:Old_cobblestone_street_with_sidewalks_in_Old_Town_Stockholm_-_panoramio.jpg"});
