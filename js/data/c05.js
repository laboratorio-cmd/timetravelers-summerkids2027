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

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Mystery Place", kind: "game", mins: 5, how: "Look at the picture. What place is it?", blocks: [
        { t: "widget", id: "placeReveal" },
        { t: "say", lines: ["I think it's the…", "It's the bakery!"] },
      ] },
      { title: "Left Hand, Right Hand!", kind: "moving", mins: 5, how: "Listen and move. Be fast!", blocks: [
        { t: "items", items: [{ w: "left", o: "1F448" }, { w: "right", o: "1F449" }, { w: "straight", o: "1F446" }, { w: "Stop!", o: "1F6D1" }] },
        { t: "say", lines: ["Show me your left hand.", "Wave your right hand.", "Touch your left ear.", "Point right! Point left!", "Turn left! Turn right!", "Go straight! Walk, walk, walk… Stop!"] },
        { t: "tip", text: "Your left hand makes an L with your finger and thumb!" },
      ] },
      { title: "Where Do I Go?", kind: "speaking", mins: 5, how: "Click for a card. Where do you go in Rosebridge?", blocks: [
        { t: "widget", id: "needDraw" },
        { t: "say", lines: ["Go to the bakery!", "Go to the…"] },
      ] },
    ],
    voyagers: [
      { title: "Place Riddles", kind: "game", mins: 5, how: "Read the clue. What place in Rosebridge is it?", blocks: [
        { t: "widget", id: "riddleQuiz" },
        { t: "say", lines: ["I think it's the… because…"] },
      ] },
      { title: "Would You Rather?", kind: "speaking", mins: 6, how: "Spin the wheel. Choose one and say why.", blocks: [
        { t: "widget", id: "ratherWheel" },
        { t: "say", lines: ["I'd like… because…", "I prefer… because…"] },
      ] },
      { title: "Mystery Place", kind: "game", mins: 4, how: "What place is it? Say what you can do there.", blocks: [
        { t: "widget", id: "placeReveal" },
        { t: "say", lines: ["It's the… You can… there."] },
      ] },
    ],
  },

  /* Language Focus: words, phrases, how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "Turn left. Go straight.", text: "Say the direction. Show it with your hand!",
        examples: ["**Turn left.**", "**Turn right.**", "**Go straight.**", "**Stop!** It's here."],
        es: "Son órdenes cortas: Turn left (dobla a la izquierda), Turn right (a la derecha), Go straight (sigue derecho). No se dice «Turn to the left»: basta Turn left." },
      { t: "rule", title: "Where is it?", text: "Say It's next to… Ask: Is it before or after…?",
        examples: ["**It's next to** the fountain.", "The library **is next to** the post office.", "**Is it before or after** the bakery?", "**It's after** the bakery."],
        es: "It's next to = está al lado de. Before = antes y after = después, mientras caminas por la calle. Recuerda el It's al comienzo: no «Is next to»." },
      { t: "pron", text: "Say the strong part louder!", words: ["Turn **left**.", "Turn **right**.", "Go **straight**.", "It's **next** to the **park**.", "Is it **be**fore or **af**ter?"] },
      { t: "widget", id: "dirQuizE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "Giving directions", text: "Start with the verb: go, turn, stop. Add along or on + the street.",
        examples: ["**Go straight along** Market Street.", "**Turn left on** 2nd Avenue.", "**Turn right on** Rose Street.", "**Stop at** the fountain."],
        es: "Las indicaciones empiezan con el verbo (Go, Turn, Stop). Along = a lo largo de la calle por la que sigues; on = en la calle donde doblas." },
      { t: "rule", title: "Where is it?", text: "Use next to, between, before, after and on the corner of.",
        examples: ["The library is **next to** the post office.", "The fountain is **between** the library and the museum.", "The park is **after** the ice cream shop.", "The hotel is **on the corner of** River Street and 1st Avenue."],
        es: "Next to = al lado de; between = entre; before / after = antes / después en tu camino; on the corner of = en la esquina de. Todos los ejemplos son verdaderos en el mapa de Rosebridge: muéstralos." },
      { t: "rule", title: "Checking and clarifying", text: "Ask to check. It's polite, and it helps!",
        examples: ["**Is it before or after** the fountain?", "**Sorry, can you repeat that**, please?", "**So I** turn left on Rose Street. **Is that right?**", "**Do you mean** Rose Street or River Street?"],
        es: "Pedir aclaración es parte de la misión, no un error. So I… Is that right? sirve para confirmar lo que entendiste; Do you mean…? para elegir entre dos opciones." },
      { t: "pron", text: "Choice questions: your voice goes up on the first choice and down on the last.", words: ["Is it **be**fore or **af**ter the fountain?", "**Rose** Street or **Riv**er Street?", "Go **straight** along **Mar**ket Street.", "Turn **left** on **First** Avenue."] },
      { t: "widget", id: "dirQuizV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Point the Way", kind: "moving", mins: 6, how: "Listen and point with your hand. Then you lead!", blocks: [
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
      { t: "act", title: "Town Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the place and its name!", blocks: [
        { t: "widget", id: "placeMemory" },
        { t: "say", lines: ["A1 and B3, please!", "It's the library!"] },
      ] },
      { t: "act", title: "Listen and Find", kind: "listening", mins: 7, how: "Start at You are here. Listen and follow with your finger.", blocks: [
        { t: "widget", id: "mapT" },
        { t: "widget", id: "listenMapE" },
        { t: "say", lines: ["It's the park!", "Can you repeat that, please?"] },
      ] },
      { t: "act", title: "Before or After?", kind: "reading", mins: 6, how: "Read the street. Is it before or after?", blocks: [
        { t: "route", title: "Walk along Market Street", stops: [
          { w: "You are here", o: "1F4CD" }, { w: "bakery", o: "1F950" }, { w: "ice cream shop", o: "1F368" }, { w: "park", o: "1F333" },
        ] },
        { t: "route", title: "Walk along Rose Street", stops: [
          { w: "post office", o: "1F3E4" }, { w: "library", o: "1F4DA" }, { w: "fountain", o: "26F2" }, { w: "museum", o: "1F3DB" },
        ] },
        { t: "widget", id: "beforeAfterQuiz" },
        { t: "say", lines: ["It's before the…", "It's after the…", "It's next to the…"] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Secret Place", kind: "speaking", mins: 7, how: "Choose a secret place. Give directions. Your partner says the place.", blocks: [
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
      { t: "act", title: "Where Am I Going?", kind: "listening", mins: 6, how: "Start at You are here. Listen to the directions. Where are you?", blocks: [
        { t: "widget", id: "mapT" },
        { t: "widget", id: "listenMapV" },
        { t: "say", lines: ["We're at the… It's next to the…", "Sorry, can you repeat that?"] },
      ] },
      { t: "act", title: "Route Cards", kind: "speaking", mins: 7, how: "Pick a route card. Guide your partner from one place to another.", blocks: [
        { t: "widget", id: "routeDraw" },
        { t: "steps", items: [
          "A picks a card and gives directions. Don't say the last place!",
          "B follows on the map and asks one question.",
          "B says the place. Is it right? Swap roles.",
        ] },
        { t: "say", lines: ["Go straight along…", "Turn right on…", "It's on your left, next to the…"] },
        { t: "ask", lines: ["So I turn left on… Is that right?", "Is it before or after the…?"] },
        { t: "widget", id: "mapT" },
      ] },
      { t: "act", title: "Street Signs", kind: "reading", mins: 5, how: "Click a sign. Then click its meaning.", blocks: [
        { t: "widget", id: "signMatch" },
        { t: "say", lines: ["This sign means…", "You can't… here."] },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "Draw My Town", kind: "drawing", mins: 10, how: "Draw a small town with four places. Then guide a friend.", es: "Dibujan en papel, lo muestran a la cámara y dan dos o tres pasos a un compañero.", blocks: [
        { t: "draw", label: "Draw You are here and four places: a bakery, a park, a museum, a café." },
        { t: "say", lines: ["This is my town.", "Go straight. Turn left. It's next to the…"] },
        { t: "ask", lines: ["Where's the park?", "Is it next to the…?"] },
      ] },
      { title: "Move the Robot", kind: "speaking", mins: 7, how: "The teacher is a robot! Say the directions. The robot moves.", es: "Tú haces de robot frente a la cámara (o mueves un lápiz sobre un mapa en papel) y solo te mueves con indicaciones correctas.", blocks: [
        { t: "items", items: [{ w: "robot", o: "1F916" }, { w: "Turn left.", o: "2B05" }, { w: "Turn right.", o: "27A1" }, { w: "Go straight.", o: "2B06" }, { w: "Stop!", o: "1F6D1" }] },
        { t: "steps", items: ["The robot goes to the door, the window or the table.", "The class gives directions, one at a time.", "Now a friend is the robot!"] },
        { t: "say", lines: ["Robot, go straight!", "Turn left! Stop!", "Good robot!"] },
      ] },
      { title: "Town Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the place.", es: "Pega en el chat el enlace de la tarjeta de bingo; tú pulsas «Call a word».", blocks: [
        { t: "widget", id: "townBingo" },
        { t: "say", lines: ["Bingo! I have the bakery, the park and the museum."] },
      ] },
      { title: "Simon Says: Walk the Town", kind: "moving", mins: 5, how: "Move only when you hear: Simon says!", es: "TPR con las indicaciones del día; caminan en el lugar frente a la cámara.", blocks: [
        { t: "say", lines: ["Simon says go straight. Walk, walk, walk!", "Simon says turn left.", "Simon says turn right.", "Simon says stop!", "Simon says point to the park.", "Turn left!"] },
        { t: "tip", text: "No Simon says? Don't move!" },
      ] },
      { title: "Food, Fun or Books?", kind: "game", mins: 5, how: "Click a place. Then click its group.", es: "Clasifican los lugares del pueblo y dicen una frase con next to usando el mapa.", blocks: [
        { t: "widget", id: "placeSort" },
        { t: "say", lines: ["The bakery! Food!", "The bakery is next to You are here."] },
      ] },
      { title: "I Spy in Rosebridge", kind: "game", mins: 6, how: "Look at the map. I spy a place next to the fountain!", es: "Juego «I spy» con el mapa del profesor: la pista siempre usa next to, before o after.", blocks: [
        { t: "widget", id: "mapT" },
        { t: "say", lines: ["I spy a place next to the…", "Is it the museum?", "Yes, it is! / No, it isn't."] },
      ] },
    ],
    voyagers: [
      { title: "Design Your Dream Town", kind: "drawing", mins: 12, how: "Draw a town with three streets and six places. Guide a partner.", es: "Dibujan su mapa con nombres de calles; luego dictan una ruta y el compañero la sigue en el dibujo.", blocks: [
        { t: "draw", label: "Draw your dream town. Name the streets. Mark You are here." },
        { t: "say", lines: ["Go straight along… Turn right on…", "It's between the… and the…", "It's on the corner of… and…"] },
        { t: "ask", lines: ["Is it before or after the…?", "Do you mean… Street?"] },
      ] },
      { title: "Town Bingo", kind: "listening", mins: 7, how: "Open your bingo card. Listen and click the place.", es: "Variante: en vez del nombre, di una pista («You can send a letter here»).", blocks: [
        { t: "widget", id: "townBingo" },
        { t: "say", lines: ["Bingo! I have the bank, the hotel and the bus stop."] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct?", es: "Corrección de errores típicos de hispanohablantes con indicaciones.", blocks: [
        { t: "widget", id: "errorQuizV" },
      ] },
      { title: "Two Routes, One Place", kind: "speaking", mins: 8, how: "Find two routes to one place. Which one is shorter?", es: "Comparan dos rutas en el mapa con shorter / longer than y eligen una con because.", blocks: [
        { t: "widget", id: "mapT" },
        { t: "steps", items: ["Choose a place: the swimming pool, the museum or the hotel.", "Team 1 gives Route 1. Team 2 gives Route 2.", "Compare: Which route is shorter? Why?"] },
        { t: "say", lines: ["Route 1 is shorter than Route 2.", "Let's take Route 1 because…"] },
      ] },
      { title: "The Lost Tourist", kind: "speaking", mins: 8, how: "Spin for your tourist. Guide the tourist on the map.", es: "Role-play: el turista actúa la característica de la rueda y el guía adapta la ruta.", blocks: [
        { t: "widget", id: "touristWheel" },
        { t: "steps", items: ["A is the tourist. B is the guide.", "The tourist asks: Excuse me! Where's the…?", "The guide gives directions. The tourist acts the wheel card!"] },
        { t: "say", lines: ["Excuse me! Where's the…?", "Go straight along… It's next to…", "Sorry, can you repeat that, please?"] },
        { t: "widget", id: "mapT" },
      ] },
      { title: "Place Riddles: Your Turn", kind: "writing", mins: 6, how: "Write a riddle about a place in Rosebridge. The class guesses.", es: "Escriben en el chat o en papel una adivinanza de dos frases con una preposición de lugar.", blocks: [
        { t: "model", lines: [["A", "It's between the library and the museum. It has water."], ["B", "Is it the fountain?"], ["A", "Yes, it is!"]] },
        { t: "say", lines: ["It's next to / between / after…", "You can… there."] },
      ] },
    ],
  },

  /* Exit ticket (Passport phase) */
  exit: {
    explorers: { blocks: [{ t: "widget", id: "exitE" }] },
    voyagers: { blocks: [{ t: "widget", id: "exitV" }] },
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

    /* Warm-up */
    placeReveal: { type: "reveal", title: "Mystery place", items: [
      { w: "the bakery", o: "1F950" }, { w: "the museum", o: "1F3DB" }, { w: "the fountain", o: "26F2" },
      { w: "the library", o: "1F4DA" }, { w: "the swimming pool", o: "1F3CA" }, { w: "the toy store", o: "1F9F8" },
      { w: "the ice cream shop", o: "1F368" }, { w: "the hotel", o: "1F3E8" }, { w: "a town square", img: "c05-square.jpg" },
    ] },
    needDraw: { type: "draw", label: "Where do I go?", cards: [
      { w: "I'm hungry. I want bread!", o: "1F35E" },
      { w: "I want a book.", o: "1F4D6" },
      { w: "I want to swim.", o: "1FA71" },
      { w: "I want a new toy.", o: "1FA80" },
      { w: "I'm hot. I want something cold.", o: "1F975" },
      { w: "I want to send a letter.", o: "2709" },
      { w: "I'm tired. I need a bed.", o: "1F6CF" },
      { w: "I want to play outside.", o: "26BD" },
      { w: "I want a hot chocolate.", o: "1F36B" },
      { w: "I want to see very old things.", o: "1F3FA" },
    ] },
    riddleQuiz: { type: "quiz", title: "Place riddles", items: [
      { q: "You can borrow books here. It's quiet.", options: ["the library", "the swimming pool", "the bakery"], a: 0 },
      { q: "You can send a letter here.", options: ["the museum", "the post office", "the park"], a: 1 },
      { q: "You can sleep here on vacation.", options: ["the café", "the fountain", "the hotel"], a: 2 },
      { q: "You can see old things and art here.", options: ["the museum", "the toy store", "the ice cream shop"], a: 0 },
      { q: "You can buy bread and cakes here in the morning.", options: ["the library", "the bakery", "the hotel"], a: 1 },
      { q: "It has water, but you can't swim in it.", options: ["the swimming pool", "the park", "the fountain"], a: 2 },
    ] },
    ratherWheel: { type: "wheel", title: "Would you rather…?", items: [
      { w: "Paper map or ask a person? Why?", o: "1F5FA" }, { w: "Walk or take the bus? Why?", o: "1F68C" },
      { w: "Big city or small town? Why?", o: "1F3D9" }, { w: "Live next to a park or a pool?", o: "1F333" },
      { w: "Museum or toy store? Why?", o: "1F3DB" }, { w: "Bakery or ice cream shop? Why?", o: "1F950" },
      { w: "Get lost in a forest or a city?", o: "1F9ED" }, { w: "Phone map or paper map? Why?", o: "1F4CD" },
    ] },

    /* Language Focus checks */
    dirQuizE: { type: "quiz", title: "Quick check", items: [
      { o: "2B05", q: "What does it mean?", options: ["Turn left.", "Turn right.", "Go straight."], a: 0 },
      { o: "2B06", q: "What does it mean?", options: ["Turn right.", "Go straight.", "Stop."], a: 1 },
      { o: "27A1", q: "What does it mean?", options: ["Turn left.", "Stop.", "Turn right."], a: 2 },
      { o: "1F368", q: "The ice cream shop is ___ the park.", options: ["next to", "next", "to next"], a: 0 },
      { q: "Choose the right one.", options: ["It's next to the library.", "Is next to the library.", "It next the library."], a: 0 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "Go straight and turn left.",
      "It's next to the fountain.",
      "Where's the museum?",
      "Is it before or after the bakery?",
    ] },
    dirQuizV: { type: "quiz", title: "Quick check", items: [
      { q: "Choose the right direction.", options: ["Turn left on Rose Street.", "Turn to the left in Rose Street.", "Left turn Rose Street."], a: 0 },
      { q: "The fountain is ___ the library and the museum.", options: ["next", "between", "after of"], a: 1 },
      { q: "You don't understand. You say…", options: ["Turn left, please.", "It's next to the park.", "Sorry, can you repeat that, please?"], a: 2 },
      { q: "Go straight ___ Market Street.", options: ["along", "in", "of"], a: 0 },
      { q: "You want to check the directions. You say…", options: ["So I turn left. Is that right?", "So I turn left. It's right?", "I turn left so?"], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "Go straight along Market Street.",
      "Turn left on 2nd Avenue.",
      "The fountain is between the library and the museum.",
      "Is it before or after the fountain?",
      "So I turn right on Rose Street. Is that right?",
    ] },

    /* Practice */
    placeMemory: { type: "memory", pairs: [
      { w: "bakery", o: "1F950" }, { w: "museum", o: "1F3DB" }, { w: "library", o: "1F4DA" },
      { w: "fountain", o: "26F2" }, { w: "park", o: "1F333" }, { w: "swimming pool", o: "1F3CA" },
    ] },
    listenMapE: { type: "quiz", title: "Listen and find", items: [
      { say: "Go straight along Market Street. It's at the end.", q: "Where is it?", options: [{ w: "the park", o: "1F333" }, { w: "the hotel", o: "1F3E8" }, { w: "the library", o: "1F4DA" }], a: 0 },
      { say: "Go straight along Market Street. It's next to the park.", q: "Where is it?", options: [{ w: "the bakery", o: "1F950" }, { w: "the ice cream shop", o: "1F368" }, { w: "the museum", o: "1F3DB" }], a: 1 },
      { say: "Go straight along 1st Avenue. Turn right on Rose Street. It's before the fountain.", q: "Where is it?", options: [{ w: "the café", o: "2615" }, { w: "the museum", o: "1F3DB" }, { w: "the library", o: "1F4DA" }], a: 2 },
      { say: "Go straight along 1st Avenue. Turn right on Rose Street. It's after the fountain.", q: "Where is it?", options: [{ w: "the museum", o: "1F3DB" }, { w: "the toy store", o: "1F9F8" }, { w: "the bakery", o: "1F950" }], a: 0 },
      { say: "Go straight along 1st Avenue. It's at the end, on your left.", q: "Where is it?", options: [{ w: "the park", o: "1F333" }, { w: "the hotel", o: "1F3E8" }, { w: "the swimming pool", o: "1F3CA" }], a: 1 },
      { say: "Go straight along Market Street. Turn left on 2nd Avenue. Stop! It's on your right.", q: "Where is it?", options: [{ w: "the post office", o: "1F3E4" }, { w: "the library", o: "1F4DA" }, { w: "the café", o: "2615" }], a: 2 },
    ] },
    beforeAfterQuiz: { type: "quiz", title: "Before or after?", items: [
      { q: "Is the bakery before or after the ice cream shop?", options: ["before", "after"], a: 0 },
      { q: "Is the park before or after the ice cream shop?", options: ["before", "after"], a: 1 },
      { q: "Is the library before or after the fountain?", options: ["before", "after"], a: 0 },
      { q: "Is the museum before or after the fountain?", options: ["before", "after"], a: 1 },
      { q: "What's next to the fountain?", options: [{ w: "the library", o: "1F4DA" }, { w: "the park", o: "1F333" }, { w: "the bakery", o: "1F950" }], a: 0 },
      { q: "What's next to the park?", options: [{ w: "the hotel", o: "1F3E8" }, { w: "the ice cream shop", o: "1F368" }, { w: "the post office", o: "1F3E4" }], a: 1 },
    ] },
    listenMapV: { type: "quiz", title: "Where am I going?", items: [
      { say: "Go straight along Market Street. Turn left on 4th Avenue. It's on your right, at the end.", q: "Where are you?", options: [{ w: "the museum", o: "1F3DB" }, { w: "the swimming pool", o: "1F3CA" }, { w: "the park", o: "1F333" }], a: 1 },
      { say: "Go straight along 1st Avenue. Turn right on River Street. It's the first place on your left.", q: "Where are you?", options: [{ w: "the toy store", o: "1F9F8" }, { w: "the library", o: "1F4DA" }, { w: "the hotel", o: "1F3E8" }], a: 0 },
      { say: "It's on Rose Street. It's between the library and the museum.", q: "What is it?", options: [{ w: "the café", o: "2615" }, { w: "the post office", o: "1F3E4" }, { w: "the fountain", o: "26F2" }], a: 2 },
      { say: "Go straight along Market Street. Turn left on 2nd Avenue. It's on your right, before Rose Street.", q: "Where are you?", options: [{ w: "the café", o: "2615" }, { w: "the fountain", o: "26F2" }, { w: "the bakery", o: "1F950" }], a: 0 },
      { say: "Go straight along 1st Avenue. It's on your left, between Rose Street and River Street.", q: "Where are you?", options: [{ w: "the library", o: "1F4DA" }, { w: "the post office", o: "1F3E4" }, { w: "the hotel", o: "1F3E8" }], a: 1 },
      { say: "It's on the corner of Market Street and 4th Avenue. You can play there.", q: "What is it?", options: [{ w: "the ice cream shop", o: "1F368" }, { w: "the swimming pool", o: "1F3CA" }, { w: "the park", o: "1F333" }], a: 2 },
    ] },
    routeDraw: { type: "draw", label: "Route card", cards: [
      { w: "From the hotel to the bakery", o: "1F950" },
      { w: "From the park to the library", o: "1F4DA" },
      { w: "From the swimming pool to the café", o: "2615" },
      { w: "From the museum to the post office", o: "1F3E4" },
      { w: "From the bakery to the toy store", o: "1F9F8" },
      { w: "From the post office to the ice cream shop", o: "1F368" },
      { w: "From the café to the swimming pool", o: "1F3CA" },
      { w: "From the library to the park", o: "1F333" },
    ] },
    signMatch: { type: "match", pairs: [
      { o: "1F6D1", w: "Stop here." },
      { o: "26D4", w: "No entry. You can't go in." },
      { o: "1F6A7", w: "Road work. The street is closed." },
      { o: "1F6B8", w: "Children crossing. Drive slowly." },
      { o: "1F6A6", w: "Wait for the green light." },
      { o: "1F17F", w: "You can park your car here." },
      { o: "1F68F", w: "Wait here for the bus." },
      { o: "1F6B3", w: "You can't ride a bike here." },
    ] },

    /* Extras */
    townBingo: { type: "bingo", title: "Town Bingo", items: [
      { w: "bakery", o: "1F950" }, { w: "museum", o: "1F3DB" }, { w: "library", o: "1F4DA" }, { w: "fountain", o: "26F2" },
      { w: "park", o: "1F333" }, { w: "hotel", o: "1F3E8" }, { w: "swimming pool", o: "1F3CA" }, { w: "café", o: "2615" },
      { w: "toy store", o: "1F9F8" }, { w: "post office", o: "1F3E4" }, { w: "ice cream shop", o: "1F368" }, { w: "school", o: "1F3EB" },
      { w: "bank", o: "1F3E6" }, { w: "hospital", o: "1F3E5" }, { w: "train station", o: "1F689" }, { w: "bus stop", o: "1F68F" },
    ] },
    placeSort: { type: "sort", groups: [{ w: "Food", o: "1F37D" }, { w: "Fun", o: "1F3B2" }, { w: "Books and art", o: "1F5BC" }], items: [
      { w: "bakery", o: "1F950", g: 0 }, { w: "café", o: "2615", g: 0 }, { w: "ice cream shop", o: "1F368", g: 0 },
      { w: "park", o: "1F333", g: 1 }, { w: "swimming pool", o: "1F3CA", g: 1 }, { w: "toy store", o: "1F9F8", g: 1 },
      { w: "library", o: "1F4DA", g: 2 }, { w: "museum", o: "1F3DB", g: 2 },
    ] },
    errorQuizV: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["Turn to the left on Rose Street.", "Turn left on Rose Street.", "Turn left in the Rose Street."], a: 1 },
      { q: "Which sentence is correct?", options: ["Is next to the park.", "It's next to the park.", "It's next the park."], a: 1 },
      { q: "Which sentence is correct?", options: ["The café is in front to the fountain.", "The café is in front of the fountain.", "The café is front the fountain."], a: 1 },
      { q: "Which sentence is correct?", options: ["The street is close.", "The street is closed.", "The street are closed."], a: 1 },
      { q: "Which question is correct?", options: ["It is before or after the bakery?", "Is it before or after the bakery?", "Is before or after the bakery?"], a: 1 },
      { q: "Which sentence is correct?", options: ["Go along straight Market Street.", "Go straight along Market Street.", "Straight go along Market Street."], a: 1 },
    ] },
    touristWheel: { type: "wheel", title: "Your tourist", items: [
      { w: "In a hurry! Find the shortest way.", o: "23F1" }, { w: "Doesn't hear well. Repeat and check.", o: "1F442" },
      { w: "Has a big suitcase. No long walks!", o: "1F9F3" }, { w: "Loves ice cream. Stop for one!", o: "1F368" },
      { w: "Is very tired. Find the hotel.", o: "1F971" }, { w: "Asks a lot of questions!", o: "2753" },
      { w: "Wants to see the museum first.", o: "1F3DB" }, { w: "Has a dog. Go to the park.", o: "1F415" },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "2B05", q: "What does it mean?", options: ["Turn left.", "Turn right.", "Go straight."], a: 0 },
      { o: "2B06", q: "What does it mean?", options: ["Stop!", "Go straight.", "Turn right."], a: 1 },
      { q: "The park is ___ the ice cream shop.", options: ["next to", "next", "to next"], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "Choose the right one.", options: ["Turn left on Rose Street.", "Turn to the left on Rose Street.", "Turn left in the Rose Street."], a: 0 },
      { q: "Ask for clarification.", options: ["Is it before or after the fountain?", "It is before or after the fountain?", "Is before or after the fountain?"], a: 0 },
      { q: "Rose Street is closed. You say…", options: ["Let's go along River Street instead.", "We go to River Street close.", "Is closed, River Street go."], a: 0 },
    ] },
  },

  guide: {
    prep: "Abre antes el mapa del profesor para ubicarte. Prepara en el chat los enlaces de las tarjetas A y B: cada una trae su propio mapa. Si un niño usa celular, que lo gire en horizontal para ver el mapa completo.",
    phases: {
      boarding: "Pregunta «Do you ever get lost?» y acepta respuestas cortas. Cuenta que hoy llegan en tren a Rosebridge, un pueblo inventado de Europa.",
      warmup: {
        explorers: "Mystery Place: aleja el zoom de a poco y acepta «I think it's the…». Left Hand, Right Hand!: da órdenes rápidas; ojo, en Meet los niños ven tu izquierda a su derecha, así que ponte de espaldas o de lado a la cámara. Where Do I Go?: saca una tarjeta y la clase responde «Go to the…».",
        voyagers: "Place Riddles: leen la pista y responden con el lugar y una razón. Would You Rather?: gira la rueda y pide dos o tres respuestas con because. Si sobra tiempo, Mystery Place con «You can… there».",
      },
      focus: {
        explorers: "Máximo 5 minutos. Dos reglas con gestos: la mano marca cada dirección y las dos manos juntas muestran «next to». Repitan a coro el acento (Turn LEFT). Los dos ejercicios se hacen juntos: un niño elige y la clase dice si está bien.",
        voyagers: "Tres reglas cortas: verbos de dirección con along / on, lugares (muéstralos en el mapa del profesor) y frases para aclarar. Practica la entonación de «before or after?». Ejercicios en voz alta; pide que expliquen por qué las otras opciones están mal.",
      },
      explore: "Muestra la plaza y la calle antigua: «What can you see?». Luego abre el mapa del profesor y nombra lugares: «Where's the park? What's next to the fountain?».",
      prepare: "Modela con el mapa del profesor: tú das las indicaciones y un niño dice el lugar. Usa gestos para left, right y straight. Practica «Is it before or after…?» con dos lugares en la misma calle. Haz las preguntas de control.",
      practice: {
        explorers: "Juego de flechas: di «Turn left!» y todos señalan con la mano; luego un niño da la orden. Ritmo rápido; cambia quién dirige cada ronda. Después: Town Memory (dicen dos casillas), Listen and Find (pulsa Listen; siguen la ruta con el dedo en el mapa) y Before or After? (leen la calle y responden a coro).",
        voyagers: "Con el mapa del profesor, un niño elige un lugar en secreto y da indicaciones desde «You are here»; los demás adivinan. Pide «along…» y «on… Street». Después: Where Am I Going? (escuchan y siguen la ruta), Route Cards en parejas (A guía, B sigue y confirma) y Street Signs para cerrar.",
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
    focusEs: [
      "Explorers: las indicaciones son frases fijas que se aprenden con un gesto: Turn left, Turn right, Go straight, Stop. No hace falta hablar de imperativo. Para ubicar un lugar basta It's next to the… y la pregunta Is it before or after the…? (antes o después, mientras caminas por la calle).",
      "Voyagers: las indicaciones empiezan con el verbo (Go, Turn, Stop). Along sirve para seguir por una calle (Go straight along Market Street) y on para la calle donde doblas (Turn left on Rose Street). Para ubicar: next to, between, before, after y on the corner of.",
      "Errores típicos: «Turn to the left» (calco de «gira a la izquierda»), «Is next to…» sin It, «in front to» y «the street is close». Corrige reformulando sin detener la actividad: «Yes! Turn left. Good!».",
      "Pedir aclaración no es un error: Sorry, can you repeat that? y So I turn left. Is that right? son parte del objetivo. Celébralo cada vez que lo usen.",
    ],
    extras: "Town Bingo y Simon Says sirven como relleno de 5 minutos al volver del descanso. Para Move the Robot basta con que te muevas frente a la cámara.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c05-cover.jpg", {"title":"Old Town Rooftops of Kulmbach - 20250725","author":"Izeberg007","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Old_Town_Rooftops_of_Kulmbach_-_20250725.jpg"});
SK.photo("c05-square.jpg", {"title":"Rovinj old-town Marshal-Tito-Square fountain 20250530 143223","author":"Rigorius","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Rovinj_old-town_Marshal-Tito-Square_fountain_20250530_143223.jpg"});
SK.photo("c05-street.jpg", {"title":"Old cobblestone street with sidewalks in Old Town Stockholm - panoramio","author":"Bengt Nyman","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","source":"https://commons.wikimedia.org/wiki/File:Old_cobblestone_street_with_sidewalks_in_Old_Town_Stockholm_-_panoramio.jpg"});
