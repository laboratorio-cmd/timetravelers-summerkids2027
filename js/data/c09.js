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

  practice: {
    explorers: { blocks: [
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
    ] },
    voyagers: { blocks: [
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
  },

  guide: {
    prep: "Pide a cada niño una hoja para dibujar una mochila con cinco espacios (o imprime la página «My backpack»). Ten en el chat los enlaces de las tarjetas. Decide de antemano qué tríos de voyagers harán la ruta 1 (desierto) y cuáles la ruta 2 (montaña y sabana).",
    phases: {
      boarding: "Pregunta «The desert or the mountain?». Pide que levanten la mano o digan una palabra; devuélvela en frase completa: «You'd like to go to the desert!».",
      explore: "Comparte las dos rutas. Recorre cada parada: «Is it hot or cold? Day or night?». Compara las rutas y pregunta cuál prefieren y por qué. Remarca que en el desierto hace calor de día y frío de noche.",
      prepare: "Modela el diálogo con el audio. Practica el banco de palabras con gestos (ponerse una gorra, abrir un paraguas). Insiste en «We don't need…» como respuesta negativa y en «because». Haz las preguntas de control.",
      practice: {
        explorers: "Saca una tarjeta de clima en pantalla. Por turnos, un niño señala un objeto y dice «Let's take a…»; el otro responde «Yes! We need…» o «No. We don't need…». Nueva tarjeta en cada ronda.",
        voyagers: "Saca una tarjeta de clima. En parejas eligen tres objetos y explican con «because». Saca otra tarjeta: cambian un objeto y explican el cambio.",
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
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c09-cover.jpg", {"title":"Erg Chebbi in the evening light","author":"Thomas Fuhrmann","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Erg_Chebbi_in_the_evening_light.jpg"});
SK.photo("c09-camels.jpg", {"title":"Les dunes de Merzouga (Une caravane de chameaux )","author":"Houssain tork","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Les_dunes_de_Merzouga_(Une_caravane_de_chameaux_).jpg"});
SK.photo("c09-camp.jpg", {"title":"Sahara Tourist Camp (5282864597)","author":"David Stanley from Nanaimo, Canada","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Sahara_Tourist_Camp_(5282864597).jpg"});
SK.photo("c09-trail.jpg", {"title":"Waldbereich im Mount Kenya Nationalpark","author":"Nina R","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Waldbereich_im_Mount_Kenya_Nationalpark.jpg"});
SK.photo("c09-mtkenya.jpg", {"title":"Mount Kenya - Volcanic Mountain in Central Kenya","author":"VickyOmondi","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Mount_Kenya_-_Volcanic_Mountain_in_Central_Kenya.jpg"});
SK.photo("c09-savanna.jpg", {"title":"Ol Pejeta Conservancy, Kenya","author":"Valentina Storti from Verona, Italia","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Ol_Pejeta_Conservancy,_Kenya.jpg"});
