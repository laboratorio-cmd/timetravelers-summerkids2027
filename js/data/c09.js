/* Class 09 · Choose Your Route · Module 3 Africa */
SK.mission({
  n: 9, module: 3,
  title: "Choose Your Route",
  where: "Morocco & Kenya",
  goal: "Choose what to take on a trip and say why.",
  goalEs: "Decidir qué llevar y explicar por qué.",
  language: ["We need…", "Let's take…", "We don't need…", "I think… because…"],
  cover: "c09-cover.jpg",

  boarding: {
    question: "Hello, travelers! The desert or the mountain? Where would you like to go?",
    frames: ["I'd like to go to the desert.", "I'd like to go to the mountain.", "I don't know."],
    img: "c09-camels.jpg",
  },

  explore: {
    blocks: [
      { t: "route", title: "Route 1: The desert (Morocco)", stops: [
        { w: "Camel ride", img: "c09-camels.jpg", note: "Day 1 · hot and sunny" },
        { w: "Desert camp", img: "c09-camp.jpg", note: "Night 1 · cold" },
        { w: "Sunrise on the dunes", img: "c09-cover.jpg", note: "Day 2 · windy" },
      ] },
      { t: "route", title: "Route 2: Mount Kenya and the savanna (Kenya)", stops: [
        { w: "Forest trail", img: "c09-trail.jpg", note: "Day 1 · rain in the afternoon" },
        { w: "Mountain hut", o: "1F6D6", note: "Night 1 · very cold" },
        { w: "The top of the mountain", img: "c09-mtkenya.jpg", note: "Day 2 · snow and fog" },
        { w: "Savanna safari", img: "c09-savanna.jpg", note: "Day 3 · hot and sunny" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Is it hot or cold there? In the day? At night?",
      "What is different on the two routes?",
      "Which route do you like? Why?",
    ],
  },

  prepare: {
    model: [
      ["A", "We're going to the desert. Let's take a cap."],
      ["B", "Yes! We need a cap because it's sunny."],
      ["A", "Let's take an umbrella."],
      ["B", "No. We don't need an umbrella. It's very dry."],
      ["A", "I think we need a jacket because it's cold at night."],
      ["B", "Good idea!"],
    ],
    words: [
      { w: "sunny", o: "2600" }, { w: "cold", o: "1F976" }, { w: "rainy", o: "1F327" }, { w: "windy", o: "1F32C" },
      { w: "water bottle", o: "E0CC" }, { w: "cap", o: "1F9E2" }, { w: "sunglasses", o: "1F576" }, { w: "sunscreen", o: "1F9F4" },
      { w: "scarf", o: "1F9E3" }, { w: "jacket", o: "1F9E5" }, { w: "umbrella", o: "2602" }, { w: "flashlight", o: "1F526" },
      { w: "boots", o: "1F97E" }, { w: "camera", o: "1F4F7" },
    ],
    check: [
      "How many things can you take? (Five)",
      "How do you say no? (We don't need…)",
      "What word gives a reason? (because)",
    ],
  },

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "What's the Weather?", kind: "moving", mins: 5, how: "Listen to the weather. Do the action!", blocks: [
        { t: "items", items: [
          { w: "It's sunny! Put on your sunglasses.", o: "2600" }, { w: "It's raining! Open your umbrella.", o: "1F327" },
          { w: "It's cold! Put on your jacket.", o: "1F976" }, { w: "It's windy! Hold your cap!", o: "1F32C" },
          { w: "It's hot! Drink some water.", o: "1F975" }, { w: "It's dark! Turn on your flashlight.", o: "1F303" },
        ] },
        { t: "say", lines: ["It's sunny!", "It's raining!", "Brrr! It's cold!"] },
      ] },
      { title: "Mystery Bag", kind: "game", mins: 5, how: "What's in the bag? Look at the picture and guess.", blocks: [
        { t: "widget", id: "gearReveal" },
        { t: "say", lines: ["I think it's a…", "It's a flashlight!"] },
      ] },
      { title: "Backpack Chain", kind: "speaking", mins: 5, how: "Say the list and add one thing. Don't forget!", blocks: [
        { t: "model", lines: [["A", "We're going to the desert. We need a cap."], ["B", "We need a cap and water."], ["C", "We need a cap, water and sunglasses."]] },
        { t: "items", items: [
          { w: "cap", o: "1F9E2" }, { w: "water bottle", o: "E0CC" }, { w: "sunglasses", o: "1F576" }, { w: "sunscreen", o: "1F9F4" },
          { w: "scarf", o: "1F9E3" }, { w: "jacket", o: "1F9E5" }, { w: "flashlight", o: "1F526" }, { w: "boots", o: "1F97E" },
        ] },
        { t: "say", lines: ["We need a… and a…"] },
      ] },
    ],
    voyagers: [
      { title: "Mystery Bag", kind: "game", mins: 4, how: "What's in the bag? Guess, then say where we need it.", blocks: [
        { t: "widget", id: "gearReveal" },
        { t: "say", lines: ["I think it's a…", "We need it in the… because…"] },
      ] },
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddGear" },
        { t: "say", lines: ["… is different because…", "We don't need… in the desert because…"] },
      ] },
      { title: "This or That?", kind: "speaking", mins: 5, how: "Spin the wheel. Choose one and give a reason.", blocks: [
        { t: "widget", id: "choiceWheel" },
        { t: "say", lines: ["I think… is better because…", "I'd like… because…"] },
        { t: "ask", lines: ["Do you agree? Why?"] },
      ] },
    ],
  },

  /* Language Focus: words, phrases, how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "Let's take… / We need…", text: "Say an idea: Let's take… Then say yes or no.",
        examples: ["**Let's take** a cap.", "Yes! **We need** a cap.", "**Let's take** an umbrella.", "No. **We don't need** an umbrella."],
        es: "Let's take… = llevemos… (una idea para el grupo). We need… = necesitamos. We don't need… = no necesitamos. Después de Let's va la acción directa: Let's take (no: Let's to take)." },
      { t: "rule", title: "Say why: because it's…", text: "Say the thing. Then say because + it's + the weather.",
        examples: ["We need sunscreen **because it's** sunny.", "We need boots **because it's** rainy.", "We need a jacket **because it's** cold at night.", "We need water **because it's** very hot."],
        es: "because = porque. Después va it's + el clima: because it's sunny (no: because is sunny)." },
      { t: "pron", text: "Long words have a strong part. Say it louder!", words: ["um**brel**la", "**sun**glasses", "**sun**screen", "**flash**light", "**cam**era", "**jack**et", "**wa**ter bottle"] },
      { t: "widget", id: "checkE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "need / don't need", text: "need + a thing. need to + an action.",
        examples: ["We **need** a flashlight.", "We **don't need** sandals.", "**Do we need** a map? Yes, we **do**.", "We **need to** carry a lot of water."],
        es: "need + cosa (We need a map). need to + verbo (We need to carry water). Pregunta: Do we need…? Respuesta corta: Yes, we do / No, we don't. Nunca «We need take»." },
      { t: "rule", title: "Ideas for the team: Let's…", text: "Let's + action = an idea. Let's not + action = a no idea.",
        examples: ["**Let's take** the boots.", "**Let's not take** the swimsuit.", "**Let's** sleep in the hut.", "Good idea! / **I don't think so.**"],
        es: "Let's + verbo = propuesta para el grupo (hagamos…). Let's not + verbo = no hagamos. Para no estar de acuerdo con amabilidad: I don't think so." },
      { t: "rule", title: "Reasons: because and so", text: "because + the reason. so + the result.",
        examples: ["**I think** we need gloves **because** it's very cold.", "It's very cold, **so** we need gloves.", "**I don't think** we need an umbrella. It's dry.", "Sandals are bad here **because** the ground is wet."],
        es: "because da la razón; so da la consecuencia (por eso). «I don't think we need…» suena más natural que «I think we don't need…»." },
      { t: "pron", text: "Stress the important words. Say don't and not strongly!", words: ["We **need** a **cap**.", "We **don't** need an um**brel**la.", "I **think** we need **gloves**.", "Let's **not** take the **swim**suit."] },
      { t: "widget", id: "checkV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Weather Pack", kind: "speaking", mins: 7, how: "Look at the weather card. Choose things with your partner.", blocks: [
        { t: "steps", items: [
          "The teacher draws a weather card.",
          "Partner A points to one thing and says: Let's take a…",
          "Partner B says: Yes! We need… or No. We don't need…",
          "New card. Swap roles.",
        ] },
        { t: "widget", id: "weather" },
        { t: "items", items: [
          { w: "water bottle", o: "E0CC" }, { w: "cap", o: "1F9E2" }, { w: "sunglasses", o: "1F576" },
          { w: "sunscreen", o: "1F9F4" }, { w: "scarf", o: "1F9E3" }, { w: "jacket", o: "1F9E5" },
          { w: "umbrella", o: "2602" }, { w: "flashlight", o: "1F526" }, { w: "boots", o: "1F97E" },
        ] },
        { t: "say", lines: ["Let's take…", "We need…", "We don't need…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Desert or Mountain?", kind: "game", mins: 6, how: "Click a picture. Is it for the desert or the mountain?", blocks: [
        { t: "widget", id: "placeSort" },
        { t: "say", lines: ["We need gloves on the mountain.", "We need sunscreen in the desert."] },
      ] },
      { t: "act", title: "Backpack Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the thing and its name!", blocks: [
        { t: "widget", id: "gearMemory" },
        { t: "say", lines: ["A1 and B4, please!", "A flashlight! Let's take it!"] },
      ] },
      { t: "act", title: "Gear Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the thing.", blocks: [
        { t: "widget", id: "bingo" },
        { t: "say", lines: ["Bingo! We need a cap, boots and a map."] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Weather Change", kind: "speaking", mins: 7, how: "Choose three things for the weather. Then the weather changes!", blocks: [
        { t: "steps", items: [
          "Work in pairs. The teacher draws a weather card.",
          "Choose three things for this weather.",
          "Say why: I think we need… because…",
          "New card! Change one thing and say why.",
        ] },
        { t: "widget", id: "weather" },
        { t: "say", lines: ["I think we need… because…", "We don't need… because…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Agree or Disagree?", kind: "speaking", mins: 6, how: "Spin the wheel. A suggests it. B agrees or disagrees with a reason.", blocks: [
        { t: "widget", id: "agreeWheel" },
        { t: "model", lines: [["A", "Let's take sandals for Mount Kenya."], ["B", "I don't think so. The ground is wet and rocky."]] },
        { t: "say", lines: ["Let's take…", "I agree because…", "I don't think so because…"] },
      ] },
      { t: "act", title: "Best Choice", kind: "reading", mins: 6, how: "Read the problem. Choose the best thing. Say why.", blocks: [
        { t: "widget", id: "bestQuiz" },
        { t: "say", lines: ["I think we need… because…"] },
      ] },
      { t: "act", title: "Gear Bingo", kind: "listening", mins: 7, how: "Listen and click the thing. Then say when we need it.", blocks: [
        { t: "widget", id: "bingo" },
        { t: "say", lines: ["Bingo!", "We need gloves on the mountain because it's very cold."] },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "Draw and Guess", kind: "drawing", mins: 8, how: "Draw one thing slowly. The class guesses. Then say why we need it.", es: "Un niño dibuja un objeto en papel frente a la cámara; los demás adivinan con «Is it a…?». Quien dibuja termina con «We need it because…».", blocks: [
        { t: "draw", label: "Draw one thing for the trip." },
        { t: "ask", lines: ["Is it a…?"] },
        { t: "say", lines: ["Yes! It's a flashlight.", "We need it because it's dark at night."] },
      ] },
      { title: "Find It at Home!", kind: "moving", mins: 6, how: "Find something at home. Show it to the camera!", es: "Búsqueda rápida en casa (30 segundos): traen un objeto real y lo presentan. Que vuelvan a sentarse antes de la siguiente orden.", blocks: [
        { t: "items", items: [
          { w: "Find something for the sun!", o: "2600" }, { w: "Find something for the rain!", o: "1F327" },
          { w: "Find something for the cold!", o: "1F976" }, { w: "Find something for the night!", o: "1F303" },
        ] },
        { t: "say", lines: ["This is my cap.", "We need it because it's sunny!"] },
      ] },
      { title: "Listen and Pack", kind: "listening", mins: 6, how: "Click Listen. Which thing do we need?", es: "Comprensión auditiva: escuchan el clima y eligen el objeto.", blocks: [
        { t: "widget", id: "listenE" },
      ] },
      { title: "What Do We Need?", kind: "game", mins: 6, how: "Click the weather. Then click what we need.", es: "Relacionan cada clima con el objeto y lo dicen en voz alta.", blocks: [
        { t: "widget", id: "weatherMatch" },
        { t: "say", lines: ["It's raining. We need an umbrella."] },
      ] },
      { title: "Silly or Smart?", kind: "reading", mins: 5, how: "Read the idea. Is it silly or smart?", es: "Ideas absurdas para reírse; si es silly, corrigen con «We don't need…».", blocks: [
        { t: "widget", id: "sillyQuiz" },
        { t: "say", lines: ["Silly! We don't need a swimsuit.", "Smart! We need a flashlight."] },
      ] },
      { title: "Camp Spy", kind: "game", mins: 6, how: "Listen. Find the thing at the camp. Say its symbol!", es: "Di qué se necesita («It's dark. We need…»); buscan el objeto en la foto del campamento y dicen su símbolo.", blocks: [
        { t: "widget", id: "campScene" },
        { t: "steps", items: ["The teacher says: It's dark. We need…", "Find the thing in the picture.", "Say the thing and its symbol."] },
        { t: "say", lines: ["The flashlight! It's the star!"] },
      ] },
      { title: "Packing Chant", kind: "speaking", mins: 5, how: "Clap and say the chant. Then change the weather!", es: "Canto con palmas; los niños cambian el clima y el objeto.", blocks: [
        { t: "say", lines: ["Sunny, sunny, what do we need?", "Sunglasses, sunglasses, that's what we need!", "Rainy, rainy, what do we need?", "An umbrella, an umbrella, that's what we need!"] },
      ] },
    ],
    voyagers: [
      { title: "Trip Blog", kind: "writing", mins: 8, how: "Write a short travel post from your route. Read it to the class.", es: "Escriben 4–5 líneas como si publicaran desde la ruta y las leen en voz alta. No se publica nada.", blocks: [
        { t: "form", title: "Our trip blog", fields: ["Day 1: We're in the…", "The weather is…", "We need… because…", "We don't need…", "Tomorrow, we're going to…"] },
        { t: "say", lines: ["Hi from the desert! It's very hot today.", "We need… because…"] },
      ] },
      { title: "What If…?", kind: "speaking", mins: 8, how: "Draw a problem card. Your team finds a solution.", es: "Situaciones problema: proponen soluciones con Let's / We need to + because. Acepta ideas creativas si dan una razón.", blocks: [
        { t: "widget", id: "problemCards" },
        { t: "say", lines: ["Let's…", "We need to… because…", "I don't think so. Let's… instead."] },
      ] },
      { title: "The Most Useful Thing", kind: "speaking", mins: 8, how: "Choose the most useful thing for a route. Defend it!", es: "Mini debate: cada uno defiende un objeto con dos razones; la clase vota con el pulgar. «The most useful» se enseña como bloque.", blocks: [
        { t: "steps", items: ["Choose a route: the desert or Mount Kenya.", "Choose the most useful thing.", "Give two reasons.", "The class votes: thumbs up!"] },
        { t: "items", items: [
          { w: "water bottle", o: "E0CC" }, { w: "warm jacket", o: "1F9E5" }, { w: "flashlight", o: "1F526" },
          { w: "boots", o: "1F97E" }, { w: "map", o: "1F5FA" }, { w: "scarf", o: "1F9E3" },
        ] },
        { t: "say", lines: ["I think the… is the most useful because…", "Without a…, we can't…"] },
      ] },
      { title: "Weather Memory", kind: "game", mins: 6, how: "Find the weather and its word. Then say what we need.", es: "Al encontrar un par, dicen qué necesitan con ese clima.", blocks: [
        { t: "widget", id: "weatherMemory" },
        { t: "say", lines: ["A2 and C1! Foggy.", "It's foggy, so we need a map."] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct?", es: "Corrección de los errores típicos de la clase (need + to, because it's, Let's sin to).", blocks: [
        { t: "widget", id: "errorQuiz" },
      ] },
      { title: "Weather Report", kind: "listening", mins: 6, how: "Listen to the weather report. Answer the question.", es: "Escuchan un parte del tiempo y deciden qué llevar. Puedes pedir que lo repitan con «Can you repeat that, please?».", blocks: [
        { t: "widget", id: "reportQuiz" },
      ] },
      { title: "Pack in 60 Seconds", kind: "game", mins: 5, how: "Your team says five things in one minute. No repeats!", es: "Juego rápido por equipos: la profe dice una ruta y cada equipo nombra cinco objetos con «We need…».", blocks: [
        { t: "widget", id: "timer1" },
        { t: "steps", items: ["The teacher says a route.", "Your team says five things in one minute.", "Use: We need… / Let's take…", "No repeats!"] },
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
      title: "Pack for Your Route",
      blocks: [
        { t: "steps", items: [
          "Make pairs: a Guide and a Packer.",
          "The Guide opens the route card. Don't show it!",
          "The Packer asks about the route.",
          "Choose five things together.",
          "Each person explains one thing. Then swap with a new route.",
        ] },
        { t: "items", title: "Gear", items: [
          { w: "water bottle", o: "E0CC" }, { w: "cap", o: "1F9E2" }, { w: "sunglasses", o: "1F576" },
          { w: "sunscreen", o: "1F9F4" }, { w: "scarf", o: "1F9E3" }, { w: "warm jacket", o: "1F9E5" },
          { w: "umbrella", o: "2602" }, { w: "flashlight", o: "1F526" }, { w: "boots", o: "1F97E" },
          { w: "sandals", o: "1FA74" }, { w: "camera", o: "1F4F7" }, { w: "sandwiches", o: "1F96A" },
          { w: "map", o: "1F5FA" }, { w: "gloves", o: "1F9E4" }, { w: "swimsuit", o: "1FA71" },
        ] },
        { t: "ask", lines: ["What's the weather like?", "What are we going to do?", "Do we need…?"] },
        { t: "say", lines: ["Let's take…", "We need… because…"] },
      ],
      cards: ["a", "b", "c"],
      done: "Your pair chooses five things, and each person explains one.",
    },
    voyagers: {
      title: "Route Challenge",
      blocks: [
        { t: "steps", items: [
          "Make groups of three: Route Leader, Weather Reporter, Packer.",
          "The Leader describes the route.",
          "The Weather Reporter draws a weather card.",
          "Choose five things. Think about everyone's need.",
          "In the middle, draw a new weather card. Change one thing?",
          "Choose your three best things. Defend them with because.",
        ] },
        { t: "tip", text: "Only five things fit in the backpack!" },
      ],
      cards: ["leader", "weather", "packer"],
      done: "Your team defends three choices with because.",
    },
  },

  levelUp: [
    "Explain: I think we need… because…",
    "Compare: A jacket is more useful than a swimsuit here.",
    "Answer a new question: What if it rains?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Show your five things. Explain one." },
      { t: "say", lines: ["Our route is the…", "We need… because…", "We don't need…"] },
      { t: "ask", lines: ["Class, ask: Why do you need…?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Defend your three best things." },
      { t: "say", lines: ["I think we need… because…", "The weather changed, so we took…", "We don't need… because…"] },
      { t: "ask", lines: ["Class: Do you agree? Ask: What if…?"] },
    ] },
  },

  close: {
    can: "I can choose things for a trip and say why.",
    recap: ["Let's take…", "I think we need… because…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Desert Guide", blocks: [
        { t: "text", text: "Your partner is the Packer. Answer the questions." },
        { t: "facts", title: "Your route: the desert", rows: [
          ["Where", "the Sahara desert, Morocco", "1F1F2-1F1E6"],
          ["In the day", "very hot and sunny", "2600"],
          ["At night", "cold", "1F976"],
          ["The ground", "sand, sand, sand!", "1F3DC"],
          ["Sometimes", "very windy", "1F32C"],
          ["We're going to", "ride camels", "1F42A"],
          ["We sleep", "in a tent", "26FA"],
        ] },
        { t: "say", lines: ["It's very hot in the day.", "We're going to ride camels.", "Yes! We need… / No. We don't need…"] },
        { t: "form", title: "Our five things", fields: ["1.", "2.", "3.", "4.", "5."] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Explain: I think we need… because…", "Ask: Why do we need…?"] },
      ] },
      { id: "b", role: "Mountain Guide", blocks: [
        { t: "text", text: "Your partner is the Packer. Answer the questions." },
        { t: "facts", title: "Your route: Mount Kenya", rows: [
          ["Where", "Mount Kenya, Kenya", "1F1F0-1F1EA"],
          ["In the morning", "cool and sunny", "1F324"],
          ["In the afternoon", "rain", "1F327"],
          ["At night", "very, very cold", "1F976"],
          ["The ground", "rocks and mud", "26F0"],
          ["We're going to", "walk for six hours", "1F6B6"],
          ["We sleep", "in a mountain hut", "1F6D6"],
        ] },
        { t: "say", lines: ["It rains in the afternoon.", "We're going to walk a lot.", "Yes! We need… / No. We don't need…"] },
        { t: "form", title: "Our five things", fields: ["1.", "2.", "3.", "4.", "5."] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Explain: I think we need… because…", "Ask: Why do we need…?"] },
      ] },
      { id: "c", role: "Savanna Guide", blocks: [
        { t: "text", text: "Your partner is the Packer. Answer the questions." },
        { t: "facts", title: "Your route: the savanna", rows: [
          ["Where", "the savanna, Kenya", "1F1F0-1F1EA"],
          ["In the day", "hot and sunny", "2600"],
          ["In the evening", "sometimes rain", "1F327"],
          ["At night", "warm", "1F319"],
          ["We're going to", "watch animals from a jeep", "1F699"],
          ["The animals are", "far away", "1F992"],
          ["We sleep", "in a tent", "26FA"],
        ] },
        { t: "say", lines: ["It's hot and sunny.", "We're going to watch animals.", "Yes! We need… / No. We don't need…"] },
        { t: "form", title: "Our five things", fields: ["1.", "2.", "3.", "4.", "5."] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Explain: I think we need… because…", "Ask: Why do we need…?"] },
      ] },
    ],
    voyagers: [
      { id: "leader", role: "Route Leader", blocks: [
        { t: "text", text: "The teacher tells you your route: Route 1 or Route 2." },
        { t: "facts", title: "Route 1: the desert (Morocco)", rows: [
          ["Day", "very hot, strong sun", "2600"],
          ["Night", "cold", "1F976"],
          ["Plan", "ride camels for 3 hours", "1F42A"],
          ["Sleep", "in a tent", "26FA"],
          ["Water", "no stores, no water in the desert", "E0CC"],
        ] },
        { t: "facts", title: "Route 2: Mount Kenya and the savanna", rows: [
          ["Day 1", "walk 6 hours, rain in the afternoon", "1F327"],
          ["Night", "very cold, in a hut", "1F6D6"],
          ["Day 2", "the top: snow and fog", "1F3D4"],
          ["Day 3", "a hot safari in a jeep", "1F699"],
        ] },
        { t: "facts", title: "Your need", rows: [["You want to", "see the stars at night", "2B50"]] },
        { t: "say", lines: ["Our route is…", "We're going to…", "I think we need… because…"] },
        { t: "levelup", lines: ["Compare: The mountain is colder than the desert at night."] },
      ] },
      { id: "weather", role: "Weather Reporter", blocks: [
        { t: "text", text: "Draw a weather card now. Draw again in the middle!" },
        { t: "widget", id: "weatherCard" },
        { t: "facts", title: "Your need", rows: [["You want to", "take photos of animals", "1F4F7"]] },
        { t: "say", lines: ["The weather is changing! It's…", "Now we need…", "We don't need… now."] },
        { t: "levelup", lines: ["Ask: What if it rains? What can we change?"] },
      ] },
      { id: "packer", role: "Packer", blocks: [
        { t: "text", text: "Only five things fit in the backpack!" },
        { t: "items", title: "Gear", items: [
          { w: "water bottle", o: "E0CC" }, { w: "cap", o: "1F9E2" }, { w: "sunglasses", o: "1F576" },
          { w: "sunscreen", o: "1F9F4" }, { w: "scarf", o: "1F9E3" }, { w: "warm jacket", o: "1F9E5" },
          { w: "umbrella", o: "2602" }, { w: "flashlight", o: "1F526" }, { w: "boots", o: "1F97E" },
          { w: "sandals", o: "1FA74" }, { w: "camera", o: "1F4F7" }, { w: "sandwiches", o: "1F96A" },
          { w: "map", o: "1F5FA" }, { w: "gloves", o: "1F9E4" }, { w: "swimsuit", o: "1FA71" },
        ] },
        { t: "facts", title: "Your need", rows: [["You", "get hungry fast", "1F96A"]] },
        { t: "form", title: "Our backpack", fields: ["1.", "2.", "3.", "4.", "5.", "We don't need…"] },
        { t: "say", lines: ["Let's take…", "Sorry, we can't take… There's no space."] },
        { t: "levelup", lines: ["Ask: Which is more important, … or …?"] },
      ] },
    ],
  },

  print: [
    { title: "My backpack", blocks: [
      { t: "form", title: "Backpack list", fields: ["My route:", "1.", "2.", "3.", "4.", "5.", "We don't need… because…"] },
      { t: "draw", label: "Draw your backpack and your five things" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    weather: { type: "draw", label: "Weather card", cards: [
      { w: "It's very hot and sunny.", o: "2600" },
      { w: "It's windy. There's sand in the air!", o: "1F32C" },
      { w: "It's raining.", o: "1F327" },
      { w: "It's very cold tonight.", o: "1F976" },
      { w: "There's a storm this afternoon.", o: "26C8" },
      { w: "It's foggy.", o: "1F32B" },
      { w: "It's sunny but cold.", o: "1F324" },
    ] },
    weatherCard: { type: "draw", label: "Weather card", cards: [
      { w: "It's very hot and sunny.", o: "2600" },
      { w: "It's windy. There's sand in the air!", o: "1F32C" },
      { w: "It's raining.", o: "1F327" },
      { w: "It's very cold tonight.", o: "1F976" },
      { w: "There's a storm this afternoon.", o: "26C8" },
      { w: "It's foggy.", o: "1F32B" },
      { w: "It's sunny but cold.", o: "1F324" },
    ] },
    timer1: { type: "timer", minutes: 1 },

    /* Warm-up */
    gearReveal: { type: "reveal", title: "Mystery bag", items: [
      { w: "a water bottle", o: "E0CC" }, { w: "a cap", o: "1F9E2" }, { w: "sunglasses", o: "1F576" },
      { w: "an umbrella", o: "2602" }, { w: "a flashlight", o: "1F526" }, { w: "boots", o: "1F97E" },
      { w: "a camera", o: "1F4F7" }, { w: "gloves", o: "1F9E4" }, { w: "a map", o: "1F5FA" },
    ] },
    oddGear: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT for the sun?", options: ["sunglasses", "cap", "sunscreen", "gloves"], a: 3 },
      { q: "Which one is NOT for the cold?", options: ["scarf", "gloves", "warm jacket", "sandals"], a: 3 },
      { q: "Which one is NOT weather?", options: ["windy", "rainy", "foggy", "boots"], a: 3 },
      { q: "Which one do we NOT need in the dry desert?", options: ["water bottle", "sunscreen", "umbrella", "cap"], a: 2 },
      { q: "Which one is NOT a place?", options: ["desert", "mountain", "savanna", "flashlight"], a: 3 },
    ] },
    choiceWheel: { type: "wheel", title: "This or that?", items: [
      { w: "Desert or mountain?", o: "1F3DC" }, { w: "Camel or jeep?", o: "1F42A" },
      { w: "Tent or mountain hut?", o: "26FA" }, { w: "Hot day or cold night?", o: "2600" },
      { w: "Sunrise or stars?", o: "1F305" }, { w: "Snow or sand?", o: "2744" },
      { w: "Camera or map?", o: "1F4F7" }, { w: "Walk six hours or ride three?", o: "1F6B6" },
    ] },

    /* Language Focus checks */
    checkE: { type: "quiz", title: "Quick check", items: [
      { o: "2600", q: "It's sunny. Let's take…", options: [{ w: "sunglasses", o: "1F576" }, { w: "gloves", o: "1F9E4" }, { w: "an umbrella", o: "2602" }], a: 0 },
      { o: "1F327", q: "It's raining. We need…", options: [{ w: "a swimsuit", o: "1FA71" }, { w: "an umbrella", o: "2602" }, { w: "sunglasses", o: "1F576" }], a: 1 },
      { o: "1F976", q: "It's very cold. We need…", options: [{ w: "sandals", o: "1FA74" }, { w: "a cap", o: "1F9E2" }, { w: "a warm jacket", o: "1F9E5" }], a: 2 },
      { o: "1F3DC", q: "The desert is very dry. Do we need an umbrella?", options: ["No. We don't need an umbrella.", "Yes. We need an umbrella."], a: 0 },
      { q: "Choose the right one.", options: ["Let's to take a flashlight.", "Let's take a flashlight.", "Let's taking a flashlight."], a: 1 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "Let's take a cap.",
      "We need a warm jacket.",
      "We don't need an umbrella.",
      "We need water because it's hot.",
      "Let's take a flashlight for the tent.",
    ] },
    checkV: { type: "quiz", title: "Quick check", items: [
      { q: "It's very dry. ___ an umbrella.", options: ["We don't need", "We need", "We aren't need"], a: 0 },
      { q: "I think we need a scarf ___ it's windy.", options: ["because", "so", "but"], a: 0 },
      { q: "It's cold at night, ___ let's take a jacket.", options: ["so", "because", "or"], a: 0 },
      { q: "Choose the right one.", options: ["We need take a map.", "We need a map.", "We need to a map."], a: 1 },
      { q: "A: Let's take sandals to the mountain! B: …", options: ["I don't think so. It's wet and rocky.", "Yes, because it's wet and rocky.", "I don't think. It's rocky."], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "I think we need boots because it's muddy.",
      "We don't need sandals on the mountain.",
      "It's windy, so let's take a scarf.",
      "Do we need a flashlight in the tent?",
      "Let's not take the swimsuit to the desert.",
    ] },

    /* Practice */
    placeSort: { type: "sort", groups: [{ w: "the desert", o: "1F3DC" }, { w: "the mountain", o: "1F3D4" }], items: [
      { w: "sunscreen", o: "1F9F4", g: 0 }, { w: "cap", o: "1F9E2", g: 0 }, { w: "sandals", o: "1FA74", g: 0 },
      { w: "camel ride", o: "1F42A", g: 0 }, { w: "tent on the sand", o: "26FA", g: 0 },
      { w: "gloves", o: "1F9E4", g: 1 }, { w: "boots", o: "1F97E", g: 1 }, { w: "umbrella", o: "2602", g: 1 },
      { w: "snow", o: "2744", g: 1 }, { w: "mountain hut", o: "1F6D6", g: 1 },
    ] },
    gearMemory: { type: "memory", pairs: [
      { w: "water bottle", o: "E0CC" }, { w: "cap", o: "1F9E2" }, { w: "sunglasses", o: "1F576" }, { w: "sunscreen", o: "1F9F4" },
      { w: "scarf", o: "1F9E3" }, { w: "jacket", o: "1F9E5" }, { w: "umbrella", o: "2602" }, { w: "flashlight", o: "1F526" },
    ] },
    bingo: { type: "bingo", title: "Gear Bingo", items: [
      { w: "water bottle", o: "E0CC" }, { w: "cap", o: "1F9E2" }, { w: "sunglasses", o: "1F576" },
      { w: "sunscreen", o: "1F9F4" }, { w: "scarf", o: "1F9E3" }, { w: "warm jacket", o: "1F9E5" },
      { w: "umbrella", o: "2602" }, { w: "flashlight", o: "1F526" }, { w: "boots", o: "1F97E" },
      { w: "sandals", o: "1FA74" }, { w: "camera", o: "1F4F7" }, { w: "sandwiches", o: "1F96A" },
      { w: "map", o: "1F5FA" }, { w: "gloves", o: "1F9E4" }, { w: "swimsuit", o: "1FA71" },
    ] },
    agreeWheel: { type: "wheel", title: "Do we need it?", items: [
      { w: "Sandals for Mount Kenya", o: "1FA74" }, { w: "An umbrella for the desert", o: "2602" },
      { w: "Gloves for the desert night", o: "1F9E4" }, { w: "A flashlight for the tent", o: "1F526" },
      { w: "A swimsuit for the safari", o: "1FA71" }, { w: "Sunscreen for the snow", o: "1F9F4" },
      { w: "A camera for the safari", o: "1F4F7" }, { w: "A scarf for the windy desert", o: "1F9E3" },
    ] },
    bestQuiz: { type: "quiz", title: "Best choice", items: [
      { o: "1F976", q: "Night 1 in the desert: it's cold. Take one more thing.", options: ["a warm jacket", "a swimsuit", "sunglasses"], a: 0 },
      { o: "1F32B", q: "Day 2 on Mount Kenya: snow and fog. What's the most important?", options: ["sandals", "gloves", "a cap"], a: 1 },
      { o: "1F699", q: "Day 3: a hot safari. The animals are far away.", options: ["a camera", "an umbrella", "gloves"], a: 0 },
      { o: "1F327", q: "Day 1 on the mountain: rain in the afternoon.", options: ["sunscreen", "an umbrella", "a swimsuit"], a: 1 },
      { o: "26FA", q: "There are no lights in the camp at night.", options: ["a map", "sunglasses", "a flashlight"], a: 2 },
      { o: "1F3DC", q: "There are no stores in the desert.", options: ["a big water bottle", "a camera", "a scarf"], a: 0 },
    ] },

    /* Extras */
    listenE: { type: "quiz", title: "Listen and pack", items: [
      { say: "It's raining. Let's take an umbrella.", options: [{ w: "umbrella", o: "2602" }, { w: "cap", o: "1F9E2" }, { w: "sandals", o: "1FA74" }], a: 0 },
      { say: "It's very sunny. We need sunglasses.", options: [{ w: "gloves", o: "1F9E4" }, { w: "sunglasses", o: "1F576" }, { w: "scarf", o: "1F9E3" }], a: 1 },
      { say: "It's cold at night. We need a warm jacket.", options: [{ w: "swimsuit", o: "1FA71" }, { w: "sandals", o: "1FA74" }, { w: "jacket", o: "1F9E5" }], a: 2 },
      { say: "It's dark in the tent. Let's take a flashlight.", options: [{ w: "flashlight", o: "1F526" }, { w: "camera", o: "1F4F7" }, { w: "map", o: "1F5FA" }], a: 0 },
      { say: "We're going to walk on rocks. We need boots.", options: [{ w: "sandals", o: "1FA74" }, { w: "boots", o: "1F97E" }, { w: "swimsuit", o: "1FA71" }], a: 1 },
    ] },
    weatherMatch: { type: "match", pairs: [
      { o: "2600", w: "We need sunglasses." },
      { o: "1F327", w: "We need an umbrella." },
      { o: "1F976", w: "We need a warm jacket." },
      { o: "1F303", w: "We need a flashlight." },
      { o: "1F32C", w: "We need a scarf." },
      { o: "2744", w: "We need gloves." },
    ] },
    sillyQuiz: { type: "quiz", title: "Silly or smart?", items: [
      { o: "2744", q: "It's snowing. Let's take a swimsuit!", options: ["Silly!", "Smart!"], a: 0 },
      { o: "2600", q: "It's sunny. Let's take sunglasses!", options: ["Silly!", "Smart!"], a: 1 },
      { o: "1F303", q: "It's dark. Let's take a flashlight!", options: ["Silly!", "Smart!"], a: 1 },
      { o: "1F3DC", q: "We're in the dry desert. Let's take an umbrella!", options: ["Silly!", "Smart!"], a: 0 },
      { o: "1F975", q: "It's very hot. Let's take gloves!", options: ["Silly!", "Smart!"], a: 0 },
      { o: "26F0", q: "We're walking on rocks. Let's take boots!", options: ["Silly!", "Smart!"], a: 1 },
    ] },
    campScene: { type: "scene", bg: "c09-camp.jpg", items: [
      { o: "1F526", x: 12, y: 80, s: 14, sym: "★" },
      { o: "E0CC", x: 30, y: 78, s: 9, sym: "●" },
      { o: "1F9E2", x: 50, y: 80, s: 14, sym: "▲" },
      { o: "1F576", x: 69, y: 81, s: 14, sym: "■" },
      { o: "1F97E", x: 87, y: 80, s: 14, sym: "◆" },
    ] },

    /* Extras: Voyagers */
    problemCards: { type: "draw", label: "Problem card", cards: [
      { w: "Your water bottle is empty!", o: "E0CC" },
      { w: "The camel is tired!", o: "1F42A" },
      { w: "There's a big storm this afternoon!", o: "26C8" },
      { w: "Your boots are wet!", o: "1F97E" },
      { w: "It's dark and the camp is far!", o: "1F303" },
      { w: "Your friend is very cold!", o: "1F976" },
      { w: "It's foggy. We can't see the path!", o: "1F32B" },
      { w: "There's a lot of sun on the snow!", o: "1F3D4" },
    ] },
    weatherMemory: { type: "memory", pairs: [
      { w: "sunny", o: "2600" }, { w: "rainy", o: "1F327" }, { w: "windy", o: "1F32C" }, { w: "foggy", o: "1F32B" },
      { w: "snowy", o: "1F328" }, { w: "stormy", o: "26C8" }, { w: "cloudy", o: "2601" }, { w: "hot", o: "1F975" },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["We need take a cap.", "We need a cap.", "We need to a cap."], a: 1 },
      { q: "Which sentence is correct?", options: ["We don't need nothing.", "We not need anything.", "We don't need anything."], a: 2 },
      { q: "We need a cap…", options: ["because is sunny.", "because it's sunny.", "because it sunny."], a: 1 },
      { q: "Which sentence is correct?", options: ["Let's to take boots.", "Let's take boots.", "Let's taking boots."], a: 1 },
      { q: "It's raining. We need…", options: ["a umbrella.", "an umbrella."], a: 1 },
    ] },
    reportQuiz: { type: "quiz", title: "Weather report", items: [
      { say: "Good morning! Today in the desert it's very hot, but tonight it's cold.", q: "What do we need tonight?", options: ["a warm jacket", "a swimsuit", "sandals"], a: 0 },
      { say: "On Mount Kenya, it's sunny in the morning. It rains in the afternoon.", q: "When do we need an umbrella?", options: ["in the morning", "in the afternoon", "at night"], a: 1 },
      { say: "It's very windy in the desert today. There's sand in the air.", q: "What do we need?", options: ["gloves", "an umbrella", "a scarf"], a: 2 },
      { say: "Tomorrow, there's snow and fog at the top of the mountain.", q: "What's the weather at the top?", options: ["snow and fog", "hot and sunny", "rain and wind"], a: 0 },
      { say: "The savanna is hot today. The animals are far away.", q: "What can we take?", options: ["gloves and a scarf", "a camera and a cap", "an umbrella and boots"], a: 1 },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "2600", q: "It's sunny. Let's take…", options: [{ w: "sunglasses", o: "1F576" }, { w: "an umbrella", o: "2602" }, { w: "gloves", o: "1F9E4" }], a: 0 },
      { o: "1F976", q: "It's cold at night. We need a…", options: ["warm jacket.", "swimsuit.", "pair of sandals."], a: 0 },
      { q: "We need water ___ it's very hot.", options: ["because", "and", "but"], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "I ___ we need gloves because it's cold.", options: ["think", "thinks", "thinking"], a: 0 },
      { q: "It's very dry. We ___ an umbrella.", options: ["don't need", "need", "aren't need"], a: 0 },
      { q: "It's windy, ___ let's take a scarf.", options: ["so", "because", "but"], a: 0 },
    ] },
  },

  guide: {
    prep: "Pide a cada niño una hoja para dibujar una mochila con cinco espacios (o imprime la página «My backpack»). Ten en el chat los enlaces de las tarjetas. Decide de antemano qué tríos de voyagers harán la ruta 1 (desierto) y cuáles la ruta 2 (montaña y sabana).",
    phases: {
      boarding: "Pregunta «The desert or the mountain?». Pide que levanten la mano o digan una palabra; devuélvela en frase completa: «You'd like to go to the desert!».",
      warmup: {
        explorers: "What's the Weather?: di el clima y todos hacen el gesto frente a la cámara (ponerse lentes, abrir el paraguas, tiritar). Mystery Bag: amplía la imagen y adivinan con «I think it's a…». Backpack Chain: cada niño repite la lista y agrega un objeto; ayuda señalando los dibujos.",
        voyagers: "Mystery Bag con una razón («We need it in the desert because…»). Odd One Out: eligen el distinto y explican con because. This or That?: gira la ruleta y pide dos o tres opiniones; anima a que otro diga «I agree / I don't think so».",
      },
      focus: {
        explorers: "Máximo 4 minutos: «Let's take…» con un gesto de meter algo en la mochila, y «Yes! We need… / No. We don't need…» con pulgar arriba o abajo. Luego «because it's…» con las tarjetas de clima. Repitan a coro las palabras largas marcando la sílaba fuerte. Haz los dos ejercicios juntos.",
        voyagers: "Tres reglas cortas: need + cosa / need to + verbo, Let's / Let's not para proponer, y because / so para razonar. Muestra el error típico «We need take a cap» y que lo corrijan. Practiquen el acento en don't y not. Ejercicios en voz alta.",
      },
      explore: "Comparte las dos rutas. Recorre cada parada: «Is it hot or cold? Day or night?». Compara las rutas y pregunta cuál prefieren y por qué. Remarca que en el desierto hace calor de día y frío de noche.",
      prepare: "Modela el diálogo con el audio. Practica el banco de palabras con gestos (ponerse una gorra, abrir un paraguas). Insiste en «We don't need…» como respuesta negativa y en «because». Haz las preguntas de control.",
      practice: {
        explorers: "Weather Pack: saca una tarjeta de clima en pantalla. Por turnos, un niño señala un objeto y dice «Let's take a…»; el otro responde «Yes! We need…» o «No. We don't need…». Nueva tarjeta en cada ronda. Después, Desert or Mountain? y Backpack Memory en la pantalla compartida (los niños dicen y tú haces clic) y Gear Bingo con el enlace en el chat.",
        voyagers: "Weather Change: saca una tarjeta de clima. En parejas eligen tres objetos y explican con «because». Saca otra tarjeta: cambian un objeto y explican el cambio. Después, Agree or Disagree? (A propone, B acepta o rechaza con razón), Best Choice en voz alta y Gear Bingo diciendo cuándo se necesita cada objeto.",
      },
      mission: {
        explorers: "Parejas: guía y mochilero. El guía abre su ruta (A desierto, B montaña, C sabana) y responde; el mochilero pregunta por el clima y el plan, y propone objetos de la lista «Gear». Eligen cinco y cada uno explica uno. Luego cambian de rol con otra ruta.",
        voyagers: "Tríos: líder de ruta (datos de la ruta), reportero del clima (saca tarjetas) y mochilero (lista de equipo y límite de cinco objetos). Cada tarjeta trae una necesidad distinta. A mitad de la misión el reportero saca otra tarjeta de clima y el equipo decide si cambia algo. Al final eligen tres objetos y los defienden.",
      },
      share: "Explorers: muestran sus cinco objetos y explican uno; la clase pregunta «Why do you need…?». Voyagers: defienden tres elecciones y responden «What if…?». Valida con una frase concreta: «Explicaste por qué con because».",
      close: "Retoma «Let's take…» e «I think we need… because…» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«We need take a cap» → «We need a cap» / «Let's take a cap».",
      "«We don't need nothing» → «We don't need anything».",
      "«Because is sunny» → «because it's sunny» (siempre con sujeto).",
      "«Let's to take» → «Let's take».",
      "«An umbrella» y «a jacket»: an antes de sonido vocal.",
    ],
    noPortal: "Muestra las dos rutas en una diapositiva y la lista de equipo en otra. Envía por chat privado la ruta a cada guía. Para el clima, escribe cinco tarjetas en papel y saca una al azar frente a la cámara.",
    focusEs: [
      "Explorers: «Let's take…» (llevemos) es una propuesta y «We need… / We don't need…» la respuesta. Se enseñan como bloques fijos, sin hablar de gramática. La razón va con «because it's + clima»: because it's sunny, because it's cold.",
      "Voyagers: need va seguido de una cosa (We need a map) o de to + verbo (We need to carry water). Let's + verbo propone algo al grupo y Let's not + verbo lo descarta. Because da la razón y so la consecuencia: It's cold, so we need gloves.",
      "Errores típicos de hispanohablantes: «We need take…» (falta to o sobra take), «because is sunny» (falta it), «Let's to take» (sobra to) y «We don't need nothing» (doble negación). Corrige sin detener la actividad: repite la frase bien con naturalidad («Ah, we need a cap!») y sigue.",
      "Para estar en desacuerdo con amabilidad, enseña «I don't think so» como bloque. Si un niño dice «I think we don't need…», acéptalo y reformula: «Right, I don't think we need it».",
    ],
    extras: "Find It at Home! y Packing Chant sirven como pausa activa. What If…? y The Most Useful Thing son buenas para grupos rápidos de voyagers que terminan antes la misión.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c09-cover.jpg", {"title":"Erg Chebbi in the evening light","author":"Thomas Fuhrmann","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Erg_Chebbi_in_the_evening_light.jpg"});
SK.photo("c09-camels.jpg", {"title":"Les dunes de Merzouga (Une caravane de chameaux )","author":"Houssain tork","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Les_dunes_de_Merzouga_(Une_caravane_de_chameaux_).jpg"});
SK.photo("c09-camp.jpg", {"title":"Sahara Tourist Camp (5282864597)","author":"David Stanley from Nanaimo, Canada","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Sahara_Tourist_Camp_(5282864597).jpg"});
SK.photo("c09-trail.jpg", {"title":"Waldbereich im Mount Kenya Nationalpark","author":"Nina R","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Waldbereich_im_Mount_Kenya_Nationalpark.jpg"});
SK.photo("c09-mtkenya.jpg", {"title":"Mount Kenya - Volcanic Mountain in Central Kenya","author":"VickyOmondi","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Mount_Kenya_-_Volcanic_Mountain_in_Central_Kenya.jpg"});
SK.photo("c09-savanna.jpg", {"title":"Ol Pejeta Conservancy, Kenya","author":"Valentina Storti from Verona, Italia","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Ol_Pejeta_Conservancy,_Kenya.jpg"});
