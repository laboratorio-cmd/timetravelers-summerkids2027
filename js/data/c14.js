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

  practice: {
    explorers: { blocks: [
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
    voyagers: { blocks: [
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
  },

  guide: {
    prep: "Prueba los botones «Weather card» y «Surprise alert». Envía por chat los enlaces de las tarjetas: Explorers A (reporter) y B (packer); Voyagers A, B y C. Si puedes, pide que tengan a mano una mochila o prendas reales para mostrar en cámara.",
    phases: {
      boarding: "Pregunta por el clima de hoy donde está cada uno y acepta respuestas de una palabra; devuélvelas en frase («It's sunny»). Cuenta que en enero también es verano en Nueva Zelanda, pero en las montañas puede nevar.",
      explore: "Muestra las cuatro fotos y pregunta por el clima y qué se puede hacer en cada lugar. Luego muestra las actividades y pide que elijan una: «We're going to kayak!».",
      prepare: "Modela el diálogo y practica el clima con gestos (soplar para windy, dedos como lluvia para rainy, tiritar para cold). Después practica «We need… for…» mostrando prendas reales en cámara. Haz las preguntas de control.",
      practice: {
        explorers: "Saca tú la tarjeta de clima y que todos digan una cosa con «We need… for…». Luego en parejas: uno saca la tarjeta en su dispositivo y el otro responde. Acepta que muestren la prenda primero y luego digan la frase.",
        voyagers: "Parejas en rondas de 3 minutos: uno saca la tarjeta y el otro dice dos cosas con «because»; el primero responde con una cosa que no necesitan («We don't need… because…»).",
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
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c14-cover.jpg", {"title":"Milford Sound in Fiordland National Park 01","author":"Krzysztof Golik","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Milford_Sound_in_Fiordland_National_Park_01.jpg"});
SK.photo("c14-queenstown.jpg", {"title":"Tāhuna Queenstown, Part II - Queenstown10167","author":"lumoplank","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:T%C4%81huna_Queenstown,_Part_II_-_Queenstown10167.jpg"});
SK.photo("c14-kayak.jpg", {"title":"Abel tasman sea kayaking","author":"Tobias Thierer","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Abel_tasman_sea_kayaking.jpg"});
SK.photo("c14-tongariro.jpg", {"title":"Tongariro Alpine Crossing","author":"Jeffrey Pang from Madison, NJ, USA","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Tongariro_Alpine_Crossing.jpg"});
SK.photo("c14-whale.jpg", {"title":"NZ280315 Kaikoura Whale Watching 01","author":"Oren Rozen","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:NZ280315_Kaikoura_Whale_Watching_01.jpg"});
