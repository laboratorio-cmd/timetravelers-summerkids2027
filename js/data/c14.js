/* Class 14 · Pack for New Zealand · Module 5 Oceania */
SK.mission({
  n: 14, module: 5,
  title: "Pack for New Zealand",
  where: "New Zealand",
  goal: "Choose clothes and gear for the weather and the plan.",
  goalEs: "Elegir ropa o equipo según el clima y el plan.",
  language: ["It's windy.", "We need…", "We're going to…", "We should take… because…"],
  cover: "c14-cover.jpg",

  boarding: {
    question: "What's the weather like today where you are?",
    frames: ["It's sunny.", "It's hot.", "It's cloudy.", "It's windy."],
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c14-queenstown.jpg", caption: "Queenstown: snowy mountains" },
        { img: "c14-kayak.jpg", caption: "Abel Tasman: a sunny beach" },
      ] },
      { t: "photos", items: [
        { img: "c14-tongariro.jpg", caption: "Tongariro: a volcano walk" },
        { img: "c14-whale.jpg", caption: "Kaikoura: whale watching" },
      ] },
      { t: "items", title: "Things to do in New Zealand", items: [
        { w: "ski", o: "26F7" }, { w: "go on a boat trip", o: "1F6E5" }, { w: "kayak", o: "1F6F6" },
        { w: "see whales", o: "1F433" }, { w: "hike", o: "1F6B6" }, { w: "go to the hot pools", o: "2668" },
        { w: "sail", o: "26F5" },
      ] },
    ],
    prompts: [
      "What's the weather like here? Is it hot or cold?",
      "What can you do here?",
      "What do you need here?",
      "Where would you like to go? Why?",
    ],
  },

  prepare: {
    model: [
      ["A", "We're going to Queenstown."],
      ["B", "What's the weather like?"],
      ["A", "It's windy and cold. We're going to ski."],
      ["B", "We need a jacket and gloves."],
      ["A", "We should take a scarf because it's windy."],
      ["B", "Good idea! The scarf is for the wind."],
    ],
    words: [
      { w: "sunny", o: "2600" }, { w: "rainy", o: "1F327" }, { w: "windy", o: "1F32C" },
      { w: "snowy", o: "1F328" }, { w: "cold", o: "1F976" }, { w: "hot", o: "1F975" },
      { w: "jacket", o: "1F9E5" }, { w: "gloves", o: "1F9E4" }, { w: "umbrella", o: "2602" },
      { w: "sunscreen", o: "1F9F4" }, { w: "boots", o: "1F97E" }, { w: "swimsuit", o: "1FA71" },
    ],
    check: [
      "How many things in your kit? (Three)",
      "Do you show your weather card? (No!)",
      "What do you say for each thing? (What it's for)",
    ],
  },

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Weather Moves", kind: "moving", mins: 5, how: "Spin the wheel. Say the weather and do the move!", blocks: [
        { t: "widget", id: "weatherWheel" },
        { t: "items", items: [
          { w: "It's sunny.", o: "2600", note: "Make a big sun with your arms." },
          { w: "It's rainy.", o: "1F327", note: "Move your fingers like rain." },
          { w: "It's windy.", o: "1F32C", note: "Blow and move like a tree." },
          { w: "It's snowy.", o: "1F328", note: "Catch the snow!" },
          { w: "It's hot.", o: "1F975", note: "Fan your face." },
          { w: "It's cold.", o: "1F976", note: "Shiver! Brrr!" },
        ] },
        { t: "say", lines: ["It's windy!", "Brrr! It's cold!"] },
      ] },
      { title: "What's in the Bag?", kind: "game", mins: 5, how: "Look at the picture. What is it? Say: I think it's…", blocks: [
        { t: "widget", id: "bagReveal" },
        { t: "say", lines: ["I think it's a scarf.", "It's for the cold!"] },
      ] },
      { title: "Bring It to the Camera!", kind: "moving", mins: 5, how: "Listen. Run and bring it. Show it to the camera!", blocks: [
        { t: "steps", items: [
          "The teacher says: Bring something for the rain!",
          "You have 30 seconds. Run!",
          "Show it to the camera. Say what it's for.",
        ] },
        { t: "items", items: [
          { w: "something for the rain", o: "1F327" }, { w: "something for the sun", o: "2600" },
          { w: "something for the cold", o: "1F976" }, { w: "something for the wind", o: "1F32C" },
        ] },
        { t: "say", lines: ["This is my jacket. It's for the cold.", "These are my sunglasses. They're for the sun."] },
      ] },
    ],
    voyagers: [
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why with because.", blocks: [
        { t: "widget", id: "oddOneV" },
        { t: "say", lines: ["… is different because it's for the sun.", "I think… because…"] },
      ] },
      { title: "Mystery Place", kind: "game", mins: 5, how: "Guess the place. Say the weather and one thing we need.", blocks: [
        { t: "widget", id: "placeReveal" },
        { t: "say", lines: ["I think it's… It's snowy there.", "We need… because…"] },
      ] },
      { title: "Guess My Thing", kind: "speaking", mins: 5, how: "Think of one thing for the trip. The class asks yes/no questions.", blocks: [
        { t: "model", lines: [
          ["A", "I have a secret thing for the trip."],
          ["B", "Is it for the rain?"],
          ["A", "No, it isn't."],
          ["B", "Do we need it in Queenstown?"],
          ["A", "Yes, we do. It's for the cold."],
          ["B", "Is it the scarf?"],
          ["A", "Yes, it is! Your turn."],
        ] },
        { t: "ask", lines: ["Is it for the sun / the rain / the cold?", "Do we need it in…?", "Is it big or small?"] },
        { t: "tip", text: "Only yes/no questions!" },
      ] },
    ],
  },

  /* Language Focus: words, phrases, how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "What's the weather like?", text: "Say It's + a weather word.",
        examples: ["What's the **weather** like?", "**It's** sunny.", "**It's** windy and cold.", "**It's** rainy in Milford Sound.", "**It's** snowy in Queenstown."],
        es: "Para el clima decimos siempre It's + palabra del clima: sunny, rainy, windy, snowy, cloudy (todas terminan en -y). No se dice «It's wind» ni «Is raining»." },
      { t: "rule", title: "We need… for…", text: "Say the plan. Then say what we need and what it's for.",
        examples: ["**We're going to** ski.", "**We need** gloves.", "**We need** a jacket **for** the cold.", "**We need** sunscreen **for** the sun."],
        es: "We're going to + actividad = lo que vamos a hacer. We need = necesitamos. Con for the… decimos para qué sirve: for the rain, for the sun, for the cold." },
      { t: "pron", text: "Say the first part strong. The end sounds like ee.", words: ["**sun**ny", "**rain**y", "**wind**y", "**snow**y", "**cloud**y"] },
      { t: "widget", id: "quizE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "Plans: going to", text: "We're going to + a verb. Use it for the plan.",
        examples: ["**We're going to** ski in Queenstown.", "**We're going to** see whales in Kaikoura.", "**Are we going to** kayak?", "**We aren't going to** swim. It's too cold."],
        es: "Going to + verbo para planes decididos. Ojo: «We're going to ski» (verbo), no «We're going to the ski». Con un lugar sí: We're going to Rotorua." },
      { t: "rule", title: "Advice: should + because", text: "We should + a verb. Then give the reason.",
        examples: ["**We should take** an umbrella **because** it's rainy.", "**We should take** sunscreen **because** it's hot.", "**We don't need** a swimsuit **because** it's cold.", "**Should we take** gloves?"],
        es: "Should + verbo sin to = deberíamos. Después de because va una frase completa con sujeto: because IT'S rainy (no «because is rainy»)." },
      { t: "rule", title: "Comparing two trips", text: "Short words: add -er + than. Words with y: -ier + than.",
        examples: ["Trip A is **colder than** Trip B.", "Auckland is **hotter than** Queenstown.", "Kaikoura is **windier than** Abel Tasman.", "Milford Sound is **rainier than** Auckland."],
        es: "Adjetivo corto + -er + than: cold → colder. Si termina en -y cambia a -ier: windy → windier, rainy → rainier. Hot dobla la t: hotter. No se dice «more cold»." },
      { t: "pron", text: "In should, the L is silent. Say: shud.", words: ["We **should** take a jacket.", "**Should** we take boots?", "We **should** go to Rotorua."] },
      { t: "widget", id: "quizV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Weather Card Round", kind: "speaking", mins: 6, how: "Draw a weather card. Say the weather and one thing we need.", blocks: [
        { t: "steps", items: [
          "The teacher draws a weather card.",
          "Say the weather: It's…",
          "Say one thing: We need… for…",
          "Now in pairs: you draw, your partner says.",
        ] },
        { t: "widget", id: "weather" },
        { t: "ask", lines: ["What's the weather like?"] },
        { t: "say", lines: ["It's windy.", "We need a jacket for the wind."] },
      ] },
      { t: "act", title: "Hot Day or Cold Day?", kind: "game", mins: 6, how: "Click a thing. Is it for a hot day or a cold day?", blocks: [
        { t: "widget", id: "packSort" },
        { t: "say", lines: ["Sunscreen is for a hot day.", "We need gloves for the cold."] },
      ] },
      { t: "act", title: "Weather Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the weather and its sentence!", blocks: [
        { t: "widget", id: "weatherMemory" },
        { t: "say", lines: ["B2 and C4, please!", "It's windy!"] },
      ] },
      { t: "act", title: "Packing Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the thing.", blocks: [
        { t: "widget", id: "packBingo" },
        { t: "say", lines: ["Bingo! I have gloves, a scarf and boots."] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Weather Card Pairs", kind: "speaking", mins: 6, how: "Draw a weather card. Your partner gives advice with because.", blocks: [
        { t: "steps", items: [
          "Draw a weather card.",
          "Your partner says two things: We should take… because…",
          "You say one thing you don't need.",
          "Swap roles.",
        ] },
        { t: "widget", id: "weather" },
        { t: "say", lines: ["We should take… because…", "We don't need… because…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Spin a Trip", kind: "speaking", mins: 6, how: "Spin a place. Your partner asks. You plan the day together.", blocks: [
        { t: "widget", id: "tripWheel" },
        { t: "steps", items: [
          "A spins the wheel.",
          "B asks: What's the weather like? What are we going to do?",
          "A answers. A chooses the weather!",
          "B says: We should take… because…",
          "Swap roles.",
        ] },
        { t: "ask", lines: ["What's the weather like?", "What are we going to do?"] },
        { t: "say", lines: ["It's… We're going to…", "We should take… because…"] },
      ] },
      { t: "act", title: "Good Advice?", kind: "reading", mins: 5, how: "Read the plan. Choose the best answer. Say why.", blocks: [
        { t: "widget", id: "adviceQuiz" },
        { t: "say", lines: ["We should take… because…"] },
      ] },
      { t: "act", title: "Which Place Is Colder?", kind: "speaking", mins: 7, how: "Look at the forecast. Compare two places. Then choose one.", blocks: [
        { t: "table", title: "Weekend forecast", head: ["Place", "Weather", "°C", "Plan"], rows: [
          ["Queenstown", "snowy", "0", "ski"],
          ["Auckland", "sunny", "25", "sail"],
          ["Kaikoura", "windy", "12", "see whales"],
          ["Rotorua", "rainy", "18", "hot pools"],
          ["Abel Tasman", "sunny", "27", "kayak"],
        ] },
        { t: "ask", lines: ["Which place is colder?", "Which place is windier?", "Where would you like to go? Why?"] },
        { t: "say", lines: ["Queenstown is colder than Auckland.", "I'd prefer… because it's warmer than…"] },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "Simon Says: Get Dressed!", kind: "moving", mins: 5, how: "Do it only when you hear: Simon says!", es: "TPR con ropa: hacen la mímica de ponerse cada prenda frente a la cámara.", blocks: [
        { t: "say", lines: ["Simon says put on your gloves.", "Simon says open your umbrella.", "Simon says put on your sunglasses.", "Simon says ski!", "Simon says swim!", "Take off your hat!"] },
        { t: "tip", text: "No Simon says? Don't move!" },
      ] },
      { title: "Draw My Bag", kind: "drawing", mins: 8, how: "Listen to the place. Draw three things for your bag. Show the camera.", es: "Dices un lugar y su clima; dibujan tres cosas en papel y explican para qué sirven.", blocks: [
        { t: "steps", items: [
          "The teacher says a place and the weather.",
          "Draw three things for your bag.",
          "Show the camera. Say what each thing is for.",
        ] },
        { t: "draw", label: "My bag for New Zealand" },
        { t: "say", lines: ["I have… for the…", "We need… because it's…"] },
      ] },
      { title: "Listen and Pack", kind: "listening", mins: 6, how: "Click Listen. Which thing is it?", es: "Comprensión auditiva: escuchan la frase y eligen la imagen.", blocks: [
        { t: "widget", id: "listenE" },
      ] },
      { title: "What Do We Need?", kind: "game", mins: 5, how: "Click the picture. Then click what we need.", es: "Emparejar el clima o la actividad con lo que necesitamos.", blocks: [
        { t: "widget", id: "needMatch" },
        { t: "say", lines: ["It's rainy. We need an umbrella."] },
      ] },
      { title: "I Spy in New Zealand", kind: "game", mins: 6, how: "Listen to the clue. Find the thing. Say its symbol!", es: "«I spy» con pistas de for…: los niños buscan el objeto y dicen el símbolo.", blocks: [
        { t: "widget", id: "spyScene" },
        { t: "model", lines: [["A", "I spy something for the rain!"], ["B", "The umbrella! It's ■."]] },
        { t: "say", lines: ["I spy something for the…", "It's ★!"] },
      ] },
      { title: "Weather Reporter TV", kind: "speaking", mins: 8, how: "Spin a place. Be a TV weather reporter!", es: "Cada niño hace de reportero del clima con gestos; la clase dice qué necesitan.", blocks: [
        { t: "widget", id: "tripWheel" },
        { t: "model", lines: [["A", "Hello! This is the weather in Kaikoura."], ["A", "It's windy and cold."], ["A", "We need a jacket. Bye!"]] },
        { t: "say", lines: ["Hello! This is the weather in…", "It's… We need…"] },
      ] },
      { title: "Suitcase Chain", kind: "speaking", mins: 6, how: "Say the bag. Add one thing. Remember them all!", es: "Juego de memoria en cadena: cada niño repite la lista y agrega una cosa.", blocks: [
        { t: "model", lines: [
          ["A", "We're going to Queenstown. We need gloves."],
          ["B", "We need gloves and a scarf."],
          ["A", "We need gloves, a scarf and boots."],
        ] },
        { t: "words", items: [
          { w: "gloves", o: "1F9E4" }, { w: "a scarf", o: "1F9E3" }, { w: "boots", o: "1F97E" }, { w: "a jacket", o: "1F9E5" },
          { w: "socks", o: "1F9E6" }, { w: "a camera", o: "1F4F7" }, { w: "a water bottle", o: "E0CC" }, { w: "a backpack", o: "1F392" },
        ] },
        { t: "tip", text: "Forgot one? Your friends can help!" },
      ] },
    ],
    voyagers: [
      { title: "Problem Solvers", kind: "speaking", mins: 8, how: "Spin a problem. Your team finds an answer with because.", es: "Resolver problemas de viaje con should / let's + because.", blocks: [
        { t: "widget", id: "problemWheel" },
        { t: "say", lines: ["We should… because…", "Let's take… instead of…"] },
      ] },
      { title: "Gear Memory", kind: "game", mins: 6, how: "Find the thing and what it's for. Then say a sentence.", es: "Memoria: objeto + para qué sirve. Al encontrar un par dicen la frase completa.", blocks: [
        { t: "widget", id: "gearMemory" },
        { t: "say", lines: ["The flashlight is for the dark."] },
      ] },
      { title: "This or That?", kind: "speaking", mins: 8, how: "Choose one trip. Give two reasons. Then ask a friend.", es: "Mini debate: eligen entre dos planes y justifican con comparativos y because.", blocks: [
        { t: "table", head: ["Trip 1", "or", "Trip 2"], rows: [
          ["ski in Queenstown", "or", "kayak in Abel Tasman"],
          ["see whales in Kaikoura", "or", "hike on Tongariro"],
          ["a boat trip in Milford Sound", "or", "the hot pools in Rotorua"],
          ["sail in Auckland", "or", "a glacier walk in Franz Josef"],
        ] },
        { t: "ask", lines: ["Ski or kayak? Which do you prefer?", "Why?"] },
        { t: "say", lines: ["I'd prefer to kayak because it's warmer.", "Skiing is more fun than kayaking because…"] },
      ] },
      { title: "Text from New Zealand", kind: "writing", mins: 8, how: "Write a text to a friend from New Zealand. Then read it.", es: "Escritura breve: mensaje desde un destino con clima, plan y consejo.", blocks: [
        { t: "form", title: "My text message", fields: ["Hi! We're in…", "The weather is…", "Today we're going to…", "Tomorrow we're going to…", "You should bring… because…"] },
        { t: "say", lines: ["Hi! We're in Rotorua. It's rainy and warm.", "You should bring a swimsuit because…"] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct?", es: "Errores típicos: It's wind, need take, going to the ski, more cold.", blocks: [
        { t: "widget", id: "errorQuiz" },
      ] },
      { title: "Pack for Tongariro", kind: "game", mins: 5, how: "Windy volcano hike, 8°C. Do we need it or not? Say why.", es: "Clasificar: lo necesitamos / no lo necesitamos, siempre con una razón.", blocks: [
        { t: "widget", id: "hikeSort" },
        { t: "say", lines: ["We need… because…", "We don't need an umbrella because it's very windy."] },
      ] },
      { title: "Packing Bingo Plus", kind: "listening", mins: 8, how: "Listen and click. Mark a word? Say why we need it!", es: "Bingo con reto: al marcar una palabra dicen una frase con because.", blocks: [
        { t: "widget", id: "packBingo" },
        { t: "say", lines: ["I have gloves. We need gloves because it's snowy."] },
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
      title: "Kit of Three",
      blocks: [
        { t: "steps", items: [
          "Card A: draw a weather card. Don't show it!",
          "Card A: say the place and the weather.",
          "Card B: choose three things.",
          "Card B: say what each thing is for.",
          "Swap cards and play again.",
        ] },
        { t: "ask", lines: ["What's the weather like?", "What are we going to do?"] },
        { t: "tip", text: "Surprise! The teacher draws an alert. Is it your place? Change one thing." },
        { t: "widget", id: "alert" },
      ],
      cards: ["a", "b"],
      done: "You pack three things and say what each one is for.",
    },
    voyagers: {
      title: "Two Forecasts, One Bag",
      blocks: [
        { t: "steps", items: [
          "Groups of three: Forecaster A, Forecaster B, Packer.",
          "A and B: tell your forecast. Don't show your card.",
          "Compare the two trips. Choose one.",
          "Packer: pack six things only. Say why.",
          "Surprise! The teacher draws an alert. Change your plan.",
        ] },
        { t: "tip", text: "Bag limit: six things. Choose well!" },
        { t: "widget", id: "alert" },
      ],
      cards: ["a", "b", "c"],
      done: "You explain your trip, bag and new plan with because.",
    },
  },

  levelUp: [
    "Compare: Trip A is colder than Trip B.",
    "Explain with because: We should take an umbrella because it's rainy.",
    "Ask for help: Sorry, is it rainy or windy?",
    "Answer a new question: What don't we need?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Show your kit. Say what each thing is for." },
      { t: "say", lines: ["We're going to… It's…", "We need… for…"] },
      { t: "ask", lines: ["Class: Is it good for the weather?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Tell the class your trip and your bag." },
      { t: "say", lines: ["We're going to… because…", "We should take… because…", "After the alert, we…"] },
      { t: "ask", lines: ["Class: What would you change? Why?"] },
    ] },
  },

  close: {
    can: "I can choose clothes for the weather and say why.",
    recap: ["It's windy. We need…", "We should take… because…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Weather Reporter", blocks: [
        { t: "text", text: "Draw a weather card. Don't show it!" },
        { t: "widget", id: "weather" },
        { t: "say", lines: ["We're going to…", "It's…"] },
        { t: "ask", lines: ["What do we need?", "What is it for?"] },
        { t: "tip", text: "Listen. Is the kit good for the weather?" },
      ] },
      { id: "b", role: "Packer", blocks: [
        { t: "ask", lines: ["Where are we going?", "What's the weather like?"] },
        { t: "items", title: "Clothes and gear", items: [
          { w: "jacket", o: "1F9E5" }, { w: "scarf", o: "1F9E3" }, { w: "gloves", o: "1F9E4" },
          { w: "boots", o: "1F97E" }, { w: "umbrella", o: "2602" }, { w: "sunglasses", o: "1F576" },
          { w: "sunscreen", o: "1F9F4" }, { w: "swimsuit", o: "1FA71" }, { w: "sun hat", o: "1F452" },
          { w: "T-shirt", o: "1F455" }, { w: "shorts", o: "1FA73" }, { w: "water bottle", o: "E0CC" },
        ] },
        { t: "say", lines: ["We need… for the…", "We should take… because…"] },
        { t: "form", title: "My kit", fields: ["1.", "2.", "3."] },
        { t: "tip", text: "Choose three things only!" },
      ] },
    ],
    voyagers: [
      { id: "a", role: "Forecaster A", blocks: [
        { t: "text", text: "Trip A: South Island, three days." },
        { t: "route", title: "Trip A forecast", stops: [
          { w: "Day 1: Queenstown", o: "1F328", note: "snowy · 0°C · ski" },
          { w: "Day 2: Milford Sound", o: "1F327", note: "rainy · 9°C · boat trip" },
          { w: "Day 3: Franz Josef", o: "2601", note: "cloudy · 5°C · glacier walk" },
        ] },
        { t: "say", lines: ["On day 1 we're going to… It's…", "Trip A is colder than Trip B."] },
        { t: "ask", lines: ["What's the weather like in Trip B?", "What can we do there?"] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Trip A is rainier than Trip B.", "I'd prefer Trip… because…"] },
      ] },
      { id: "b", role: "Forecaster B", blocks: [
        { t: "text", text: "Trip B: North Island, three days." },
        { t: "route", title: "Trip B forecast", stops: [
          { w: "Day 1: Auckland", o: "2600", note: "sunny · 25°C · sail" },
          { w: "Day 2: Rotorua", o: "1F327", note: "rainy · 18°C · hot pools" },
          { w: "Day 3: Tongariro", o: "1F32C", note: "windy · 8°C · volcano hike" },
        ] },
        { t: "say", lines: ["On day 1 we're going to… It's…", "Trip B is hotter than Trip A."] },
        { t: "ask", lines: ["What's the weather like in Trip A?", "What can we do there?"] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Trip B is windier than Trip A.", "I'd prefer Trip… because…"] },
      ] },
      { id: "c", role: "Packer", blocks: [
        { t: "text", text: "You pack the bag. Limit: six things." },
        { t: "ask", lines: ["What's the weather like?", "What are we going to do?"] },
        { t: "items", title: "Clothes and gear", items: [
          { w: "jacket", o: "1F9E5" }, { w: "scarf", o: "1F9E3" }, { w: "gloves", o: "1F9E4" },
          { w: "boots", o: "1F97E" }, { w: "umbrella", o: "2602" }, { w: "sunglasses", o: "1F576" },
          { w: "sunscreen", o: "1F9F4" }, { w: "swimsuit", o: "1FA71" }, { w: "sun hat", o: "1F452" },
          { w: "T-shirt", o: "1F455" }, { w: "shorts", o: "1FA73" }, { w: "water bottle", o: "E0CC" },
          { w: "flashlight", o: "1F526" }, { w: "camera", o: "1F4F7" },
        ] },
        { t: "say", lines: ["We should take… because…", "We don't need… because…"] },
        { t: "form", title: "Our bag (six things)", fields: ["1.", "2.", "3.", "4.", "5.", "6."] },
        { t: "levelup", lines: ["Let's take… instead of…", "We can't take… It's too big."] },
      ] },
    ],
  },

  print: [
    { title: "Packing list", blocks: [
      { t: "form", title: "My packing list", fields: ["We're going to:", "The weather:", "We need:", "We should take… because…"] },
      { t: "draw", label: "Draw your bag" },
    ] },
  ],

  widgets: {
    weather: { type: "draw", label: "Weather card", cards: [
      { w: "Queenstown: It's snowy. We're going to ski.", o: "1F328" },
      { w: "Milford Sound: It's rainy. We're going on a boat trip.", o: "1F327" },
      { w: "Abel Tasman: It's sunny and hot. We're going to kayak.", o: "2600" },
      { w: "Kaikoura: It's windy. We're going to see whales.", o: "1F32C" },
      { w: "Tongariro: It's cold and cloudy. We're going to hike.", o: "2601" },
      { w: "Rotorua: It's rainy and warm. We're going to the hot pools.", o: "1F326" },
    ] },
    alert: { type: "draw", label: "Surprise alert", cards: [
      { w: "Queenstown: Big snow! The ski road is closed.", o: "2744" },
      { w: "Milford Sound: Storm! No boat trips today.", o: "26C8" },
      { w: "Franz Josef: Very cold! It's -5°C on the glacier.", o: "1F976" },
      { w: "Abel Tasman: Very hot! It's 31°C. No shade.", o: "1F975" },
      { w: "Kaikoura: Strong wind! The whale boats stay home.", o: "1F32A" },
      { w: "Tongariro: Fog on the volcano! Short walk only.", o: "1F32B" },
      { w: "Rotorua: Rain all day! Change your plan.", o: "2614" },
      { w: "Auckland: Very hot and sunny! It's 31°C.", o: "1F975" },
    ] },
    timer3: { type: "timer", minutes: 3 },

    /* Warm-up */
    weatherWheel: { type: "wheel", title: "What's the weather like?", items: [
      { w: "It's sunny.", o: "2600" }, { w: "It's rainy.", o: "1F327" }, { w: "It's windy.", o: "1F32C" },
      { w: "It's snowy.", o: "1F328" }, { w: "It's hot.", o: "1F975" }, { w: "It's cold.", o: "1F976" },
      { w: "It's cloudy.", o: "2601" },
    ] },
    bagReveal: { type: "reveal", title: "What's in the bag?", items: [
      { w: "a scarf", o: "1F9E3" }, { w: "gloves", o: "1F9E4" }, { w: "an umbrella", o: "2602" },
      { w: "sunglasses", o: "1F576" }, { w: "boots", o: "1F97E" }, { w: "a swimsuit", o: "1FA71" },
      { w: "a sun hat", o: "1F452" }, { w: "a jacket", o: "1F9E5" }, { w: "sunscreen", o: "1F9F4" },
    ] },
    oddOneV: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT for the cold?", options: ["gloves", "a scarf", "a swimsuit", "boots"], a: 2 },
      { q: "Which one is NOT weather?", options: ["windy", "rainy", "snowy", "sunscreen"], a: 3 },
      { q: "Which one is NOT for a sunny beach?", options: ["sunglasses", "gloves", "a sun hat", "sunscreen"], a: 1 },
      { q: "Which one is NOT in New Zealand?", options: ["Queenstown", "Rotorua", "Nairobi", "Kaikoura"], a: 2 },
      { q: "Which one is NOT a thing to do?", options: ["ski", "cloudy", "kayak", "hike"], a: 1 },
      { q: "Which one is NOT good in a strong wind?", options: ["a jacket", "a scarf", "boots", "an umbrella"], a: 3 },
    ] },
    placeReveal: { type: "reveal", title: "Mystery place", items: [
      { w: "Queenstown: snowy mountains", img: "c14-queenstown.jpg" },
      { w: "Abel Tasman: a sunny beach", img: "c14-kayak.jpg" },
      { w: "Tongariro: a volcano walk", img: "c14-tongariro.jpg" },
      { w: "Kaikoura: whale watching", img: "c14-whale.jpg" },
      { w: "Milford Sound: boats and waterfalls", img: "c14-cover.jpg" },
    ] },

    /* Language Focus checks */
    quizE: { type: "quiz", title: "Quick check", items: [
      { o: "1F327", q: "What's the weather like?", options: ["It's rainy.", "It's sunny.", "It's snowy."], a: 0 },
      { o: "1F328", q: "What's the weather like?", options: ["It's hot.", "It's snowy.", "It's windy."], a: 1 },
      { o: "1F976", q: "It's cold. We need…", options: [{ w: "gloves", o: "1F9E4" }, { w: "a swimsuit", o: "1FA71" }, { w: "shorts", o: "1FA73" }], a: 0 },
      { o: "2600", q: "It's sunny. We need…", options: [{ w: "an umbrella", o: "2602" }, { w: "a scarf", o: "1F9E3" }, { w: "sunscreen", o: "1F9F4" }], a: 2 },
      { q: "Choose the right one.", options: ["It's wind.", "It's windy.", "Is windy."], a: 1 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "What's the weather like?",
      "It's windy today.",
      "We need a jacket.",
      "We're going to ski.",
      "We need sunscreen for the sun.",
    ] },
    quizV: { type: "quiz", title: "Quick check", items: [
      { q: "We're going ___ ski in Queenstown.", options: ["to", "the", "for"], a: 0 },
      { q: "We should ___ an umbrella because it's rainy.", options: ["to take", "take", "taking"], a: 1 },
      { q: "Choose the right reason.", options: ["…because is windy.", "…because windy.", "…because it's windy."], a: 2 },
      { q: "Queenstown is 0°C. Auckland is 25°C. Queenstown is…", options: ["colder than Auckland.", "hotter than Auckland.", "more cold than Auckland."], a: 0 },
      { q: "Milford Sound is very rainy. It's ___ than Auckland.", options: ["rainyer", "rainier", "more rainy"], a: 1 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "We should take an umbrella because it's rainy.",
      "Are we going to see the whales?",
      "Trip A is colder than Trip B.",
      "We don't need a swimsuit because it's cold.",
      "What's the weather like in Rotorua?",
    ] },

    /* Practice */
    packSort: { type: "sort", groups: [{ w: "Hot day", o: "1F975" }, { w: "Cold day", o: "1F976" }], items: [
      { w: "sunscreen", o: "1F9F4", g: 0 }, { w: "sunglasses", o: "1F576", g: 0 }, { w: "sun hat", o: "1F452", g: 0 },
      { w: "swimsuit", o: "1FA71", g: 0 }, { w: "shorts", o: "1FA73", g: 0 },
      { w: "jacket", o: "1F9E5", g: 1 }, { w: "scarf", o: "1F9E3", g: 1 }, { w: "gloves", o: "1F9E4", g: 1 },
      { w: "boots", o: "1F97E", g: 1 }, { w: "skis", o: "1F3BF", g: 1 },
    ] },
    weatherMemory: { type: "memory", pairs: [
      { w: "It's sunny.", o: "2600" }, { w: "It's rainy.", o: "1F327" }, { w: "It's windy.", o: "1F32C" },
      { w: "It's snowy.", o: "1F328" }, { w: "It's hot.", o: "1F975" }, { w: "It's cold.", o: "1F976" },
    ] },
    packBingo: { type: "bingo", title: "Packing Bingo", items: [
      { w: "jacket", o: "1F9E5" }, { w: "scarf", o: "1F9E3" }, { w: "gloves", o: "1F9E4" }, { w: "boots", o: "1F97E" },
      { w: "umbrella", o: "2602" }, { w: "sunglasses", o: "1F576" }, { w: "sunscreen", o: "1F9F4" }, { w: "swimsuit", o: "1FA71" },
      { w: "sun hat", o: "1F452" }, { w: "T-shirt", o: "1F455" }, { w: "shorts", o: "1FA73" }, { w: "water bottle", o: "E0CC" },
      { w: "flashlight", o: "1F526" }, { w: "camera", o: "1F4F7" }, { w: "socks", o: "1F9E6" }, { w: "backpack", o: "1F392" },
    ] },
    tripWheel: { type: "wheel", title: "Where are we going?", items: [
      { w: "Queenstown · ski", o: "26F7" }, { w: "Milford Sound · boat trip", o: "1F6E5" },
      { w: "Abel Tasman · kayak", o: "1F6F6" }, { w: "Kaikoura · see whales", o: "1F433" },
      { w: "Tongariro · volcano hike", o: "1F30B" }, { w: "Rotorua · hot pools", o: "2668" },
      { w: "Auckland · sail", o: "26F5" }, { w: "Franz Josef · glacier walk", o: "1F3D4" },
    ] },
    adviceQuiz: { type: "quiz", title: "Good advice?", items: [
      { q: "Queenstown: It's snowy. We're going to ski. We should take…", options: [{ w: "gloves", o: "1F9E4" }, { w: "a swimsuit", o: "1FA71" }, { w: "shorts", o: "1FA73" }], a: 0 },
      { q: "Abel Tasman: It's 31°C. We're going to kayak. We should take…", options: [{ w: "a scarf", o: "1F9E3" }, { w: "sunscreen", o: "1F9F4" }, { w: "boots", o: "1F97E" }], a: 1 },
      { q: "Kaikoura: It's very windy. We shouldn't take an umbrella because…", options: ["it's sunny.", "it's too small.", "the wind can break it."], a: 2 },
      { q: "Milford Sound: Rain all day. We're going on a boat trip. We should take…", options: [{ w: "a sun hat", o: "1F452" }, { w: "a jacket", o: "1F9E5" }, { w: "sunglasses", o: "1F576" }], a: 1 },
      { q: "Tongariro: We should take a water bottle because…", options: ["it's a long walk.", "it's snowy.", "we're going to swim."], a: 0 },
      { q: "Rotorua: hot pools. We don't need gloves because…", options: ["it's windy.", "the water is hot.", "it's cold."], a: 1 },
    ] },

    /* Extras */
    listenE: { type: "quiz", title: "Listen and pack", items: [
      { say: "We need gloves for the snow.", options: [{ w: "gloves", o: "1F9E4" }, { w: "sunglasses", o: "1F576" }, { w: "swimsuit", o: "1FA71" }], a: 0 },
      { say: "It's sunny. We need sunscreen.", options: [{ w: "umbrella", o: "2602" }, { w: "sunscreen", o: "1F9F4" }, { w: "scarf", o: "1F9E3" }], a: 1 },
      { say: "It's rainy. We need an umbrella.", options: [{ w: "sun hat", o: "1F452" }, { w: "shorts", o: "1FA73" }, { w: "umbrella", o: "2602" }], a: 2 },
      { say: "We're going to the hot pools. We need a swimsuit.", options: [{ w: "swimsuit", o: "1FA71" }, { w: "gloves", o: "1F9E4" }, { w: "jacket", o: "1F9E5" }], a: 0 },
      { say: "It's windy. We need a jacket.", options: [{ w: "sunglasses", o: "1F576" }, { w: "jacket", o: "1F9E5" }, { w: "swimsuit", o: "1FA71" }], a: 1 },
      { say: "It's snowy in Queenstown.", options: [{ w: "sunny", o: "2600" }, { w: "rainy", o: "1F327" }, { w: "snowy", o: "1F328" }], a: 2 },
    ] },
    needMatch: { type: "match", pairs: [
      { o: "1F327", w: "We need an umbrella." }, { o: "2600", w: "We need sunglasses." },
      { o: "1F328", w: "We need gloves." }, { o: "1F32C", w: "We need a jacket." },
      { o: "2668", w: "We need a swimsuit." }, { o: "1F30B", w: "We need boots." },
    ] },
    spyScene: { type: "scene", bg: "linear-gradient(180deg,#9ED8F5 0%,#CBEBFA 55%,#7CC47F 55%,#5DAE63 100%)", items: [
      { o: "1F3D4", x: 15, y: 24, s: 26 },
      { o: "1F30B", x: 44, y: 22, s: 20 },
      { o: "2601", x: 70, y: 13, s: 12 },
      { o: "2600", x: 87, y: 13, s: 11, sym: "★" },
      { o: "26F7", x: 18, y: 40, s: 10, sym: "●" },
      { o: "1F411", x: 40, y: 64, s: 12, sym: "▲" },
      { o: "2602", x: 8, y: 74, s: 9, sym: "■" },
      { o: "1F576", x: 26, y: 82, s: 12, sym: "◆" },
      { o: "1F9E4", x: 56, y: 82, s: 11, sym: "✚" },
      { o: "1F392", x: 64, y: 62, s: 10, sym: "✿" },
      { o: "1F433", x: 82, y: 64, s: 14, sym: "☾" },
      { o: "1F9F4", x: 86, y: 86, s: 7, sym: "▼" },
    ] },

    /* Extras (Voyagers) */
    problemWheel: { type: "wheel", title: "Travel problem!", items: [
      { w: "You forgot your jacket!", o: "1F9E5" }, { w: "Your bag is too heavy.", o: "1F9F3" },
      { w: "It's raining at the beach.", o: "2614" }, { w: "The boat trip is closed.", o: "1F6E5" },
      { w: "It's 31°C on the volcano.", o: "1F975" }, { w: "No snow in Queenstown!", o: "26F7" },
      { w: "Your camera is broken.", o: "1F4F7" }, { w: "It's dark. The walk is long.", o: "1F526" },
    ] },
    gearMemory: { type: "memory", pairs: [
      { w: "for the rain", o: "2602" }, { w: "for the sun", o: "1F576" }, { w: "for the dark", o: "1F526" },
      { w: "for the hot pools", o: "1FA71" }, { w: "for the volcano hike", o: "1F97E" }, { w: "for the whales", o: "1F4F7" },
      { w: "for the long walk", o: "E0CC" }, { w: "for the snow", o: "1F9E4" },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["It's wind.", "It's windy.", "Is windy."], a: 1 },
      { q: "Which sentence is correct?", options: ["We need a jacket.", "We need take a jacket.", "We need to a jacket."], a: 0 },
      { q: "Which sentence is correct?", options: ["We're going to the ski.", "We going to ski.", "We're going to ski."], a: 2 },
      { q: "Which sentence is correct?", options: ["Queenstown is more cold than Auckland.", "Queenstown is colder than Auckland.", "Queenstown is colder that Auckland."], a: 1 },
      { q: "Which sentence is correct?", options: ["We should take an umbrella because it's rainy.", "We should take an umbrella because is rainy.", "We should to take an umbrella."], a: 0 },
      { q: "Which sentence is correct?", options: ["Kaikoura is windyer than Auckland.", "Kaikoura is more windy that Auckland.", "Kaikoura is windier than Auckland."], a: 2 },
    ] },
    hikeSort: { type: "sort", groups: [{ w: "We need it", o: "2705" }, { w: "We don't need it", o: "274C" }], items: [
      { w: "boots", o: "1F97E", g: 0 }, { w: "jacket", o: "1F9E5", g: 0 }, { w: "water bottle", o: "E0CC", g: 0 },
      { w: "scarf", o: "1F9E3", g: 0 }, { w: "backpack", o: "1F392", g: 0 },
      { w: "swimsuit", o: "1FA71", g: 1 }, { w: "shorts", o: "1FA73", g: 1 }, { w: "skis", o: "1F3BF", g: 1 },
      { w: "umbrella", o: "2602", g: 1 }, { w: "flip-flops", o: "1FA74", g: 1 },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "1F32C", q: "What's the weather like?", options: ["It's windy.", "It's sunny.", "It's snowy."], a: 0 },
      { q: "It's cold and snowy. We need…", options: [{ w: "sunglasses", o: "1F576" }, { w: "a scarf", o: "1F9E3" }, { w: "a swimsuit", o: "1FA71" }], a: 1 },
      { q: "Choose the right one.", options: ["We going ski.", "We're going to the ski.", "We're going to ski."], a: 2 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "Rotorua: It's rainy. We're going to the hot pools. We should take…", options: ["a swimsuit and an umbrella.", "skis and gloves.", "a scarf and boots."], a: 0 },
      { q: "Kaikoura is very windy. Abel Tasman isn't. Kaikoura is…", options: ["more windy than Abel Tasman.", "windier than Abel Tasman.", "windyer than Abel Tasman."], a: 1 },
      { q: "Choose the right sentence.", options: ["We don't need gloves because is hot.", "We not need gloves because it's hot.", "We don't need gloves because it's hot."], a: 2 },
    ] },
  },

  guide: {
    prep: "Prueba los botones «Weather card» y «Surprise alert». Envía por chat los enlaces de las tarjetas: Explorers A (reporter) y B (packer); Voyagers A, B y C. Si puedes, pide que tengan a mano una mochila o prendas reales para mostrar en cámara.",
    phases: {
      boarding: "Pregunta por el clima de hoy donde está cada uno y acepta respuestas de una palabra; devuélvelas en frase («It's sunny»). Cuenta que en enero también es verano en Nueva Zelanda, pero en las montañas puede nevar.",
      warmup: {
        explorers: "Weather Moves: gira la ruleta; todos dicen la frase y hacen el gesto frente a la cámara. What's in the Bag?: amplía la imagen y que adivinen con «I think it's…». Bring It to the Camera!: da 30 segundos para traer algo de casa (para la lluvia, el sol, el frío o el viento) y lo muestran con «It's for the…».",
        voyagers: "Odd One Out: eligen la opción distinta y dan la razón con because (la del paraguas con viento fuerte genera buena discusión). Mystery Place: además de adivinar, dicen el clima y una cosa que necesitan. Guess My Thing: un voluntario piensa un objeto del equipaje y la clase hace preguntas de sí/no.",
      },
      focus: {
        explorers: "Dos reglas en 3–4 minutos con los ejemplos en pantalla: It's + clima y We need… for… Repite a coro las palabras del clima con un gesto (acento en la primera sílaba). Haz el quiz juntos: un niño elige y la clase dice «Yes!» o «No!»; luego ordenan las frases.",
        voyagers: "Tres reglas cortas: going to + verbo, should + verbo + because, y comparativos -er / -ier than. Escribe en el chat un error («We're going to the ski») y que lo corrijan. Practica la L muda de should. Quiz y frases ordenadas en voz alta.",
      },
      explore: "Muestra las cuatro fotos y pregunta por el clima y qué se puede hacer en cada lugar. Luego muestra las actividades y pide que elijan una: «We're going to kayak!».",
      prepare: "Modela el diálogo y practica el clima con gestos (soplar para windy, dedos como lluvia para rainy, tiritar para cold). Después practica «We need… for…» mostrando prendas reales en cámara. Haz las preguntas de control.",
      practice: {
        explorers: "Saca tú la tarjeta de clima y que todos digan una cosa con «We need… for…». Luego en parejas: uno saca la tarjeta en su dispositivo y el otro responde. Acepta que muestren la prenda primero y luego digan la frase. Después: Hot Day or Cold Day? (clasificar en pantalla), Weather Memory (piden dos cartas, p. ej. «A1 and C2») y Packing Bingo (pega en el chat el enlace del cartón).",
        voyagers: "Parejas en rondas de 3 minutos: uno saca la tarjeta y el otro dice dos cosas con «because»; el primero responde con una cosa que no necesitan («We don't need… because…»). Después: Spin a Trip en parejas, Good Advice? (quiz en voz alta; pide siempre la razón) y Which Place Is Colder? con la tabla de pronóstico.",
      },
      mission: {
        explorers: "Parejas: A (reporter) saca una tarjeta y dice lugar y clima sin mostrarla; B (packer) elige tres cosas y explica para qué sirve cada una. Cambian de tarjeta. Al final saca 2 o 3 alertas: si sale el lugar de una pareja, esa pareja cambia una cosa de su kit.",
        voyagers: "Tríos: A y B tienen pronósticos distintos; C tiene el equipaje. Comparan, eligen un viaje con un motivo y arman una mochila de seis cosas. Luego saca alertas hasta que salga un lugar de su viaje: deben cambiar el plan o la mochila y explicarlo con «because».",
      },
      share: "Cada pareja o equipo muestra su kit (puede ser con prendas reales en cámara). La clase pregunta «Is it good for the weather?» o «Why?». Valida con una frase concreta: «Elegiste tres cosas y dijiste para qué sirve cada una».",
      close: "Retoma «It's windy. We need…» y «We should take… because…». Cada uno marca su pasaporte. Avisa que la próxima clase es la feria final: que piensen en su destino favorito del curso.",
    },
    watch: [
      "«It's wind» → «It's windy» (igual: rainy, snowy, sunny, cloudy).",
      "«We need take…» → «We need… / We should take…».",
      "«Is raining» → «It's raining / It's rainy».",
      "«The gloves are for the hands cold» → «The gloves are for the cold».",
      "«We're going to the ski» → «We're going to ski».",
    ],
    noPortal: "Muestra las fotos y dicta el clima por chat privado al reporter. Los packers pueden mostrar prendas reales en cámara o dibujar su mochila. Para Voyagers, envía cada pronóstico en un mensaje privado distinto y lee tú las alertas en voz alta.",
    focusEs: [
      "Explorers: el clima se dice siempre con It's + una palabra terminada en -y (sunny, rainy, windy, snowy, cloudy). Enséñalo como bloque fijo, con un gesto para cada palabra. «We need… for the…» sirve para decir qué llevamos y para qué: for the rain, for the sun, for the cold.",
      "Voyagers: going to + verbo expresa el plan (We're going to ski); should + verbo da un consejo (We should take…), y because introduce la razón con una frase completa (because it's cold). Para comparar dos viajes: colder than, hotter than, windier than, rainier than.",
      "Errores típicos de hispanohablantes: «It's wind» (falta -y), «Is raining» (falta It), «We need take…» (We need… o We need to take…), «more cold» (colder). Corrige reformulando sin detener la actividad: «Yes! It's windy! We need a jacket.»",
    ],
    extras: "Suitcase Chain y Simon Says sirven como relleno de 5 minutos. Problem Solvers funciona muy bien si un equipo de Voyagers termina la misión antes.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c14-cover.jpg", {"title":"Milford Sound in Fiordland National Park 01","author":"Krzysztof Golik","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Milford_Sound_in_Fiordland_National_Park_01.jpg"});
SK.photo("c14-queenstown.jpg", {"title":"Tāhuna Queenstown, Part II - Queenstown10167","author":"lumoplank","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:T%C4%81huna_Queenstown,_Part_II_-_Queenstown10167.jpg"});
SK.photo("c14-kayak.jpg", {"title":"Abel tasman sea kayaking","author":"Tobias Thierer","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Abel_tasman_sea_kayaking.jpg"});
SK.photo("c14-tongariro.jpg", {"title":"Tongariro Alpine Crossing","author":"Jeffrey Pang from Madison, NJ, USA","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Tongariro_Alpine_Crossing.jpg"});
SK.photo("c14-whale.jpg", {"title":"NZ280315 Kaikoura Whale Watching 01","author":"Oren Rozen","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:NZ280315_Kaikoura_Whale_Watching_01.jpg"});
