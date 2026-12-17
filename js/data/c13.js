/* Class 13 · Reef Explorer · Module 5 Oceania */
SK.mission({
  n: 13, module: 5,
  title: "Reef Explorer",
  where: "Australia · Great Barrier Reef",
  goal: "Describe sea animals and find them in a picture.",
  goalEs: "Describir vida marina y ubicar elementos en una imagen.",
  language: ["I can see…", "It's between…", "It's bigger than…"],
  cover: "c13-cover.jpg",

  boarding: {
    question: "We're in Australia! Look down from the plane. What can you see?",
    frames: ["I can see a heart!", "I can see the sea.", "It's blue and…"],
    img: "c13-heart.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c13-clownfish.jpg", caption: "Clownfish" },
        { img: "c13-turtle.jpg", caption: "Green sea turtle" },
        { img: "c13-fish.jpg", caption: "Coral and small fish" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "What colors can you see?",
      "Is the turtle bigger than the clownfish?",
      "Which animal would you like to see?",
    ],
  },

  prepare: {
    model: [
      ["A", "I can see an animal. It's yellow and blue."],
      ["B", "Is it big or small?"],
      ["A", "It's small. It's between the turtle and the shark."],
      ["B", "Is it ●?"],
      ["A", "Yes, it is! Your turn."],
      ["B", "I can see an animal. It's bigger than the crab."],
    ],
    words: [
      { w: "fish", o: "1F420" }, { w: "turtle", o: "1F422" }, { w: "octopus", o: "1F419" },
      { w: "crab", o: "1F980" }, { w: "shark", o: "1F988" }, { w: "jellyfish", o: "1FABC" },
      { w: "shell", o: "1F41A" }, { w: "coral", o: "1FAB8" }, { w: "rock", o: "1FAA8" },
      { w: "between", o: "2194" }, { w: "big / small", o: "1F4CF" },
    ],
    check: [
      "Do you say the animal's name? (No!)",
      "Can you point? (No! Use words.)",
      "What does your partner say? (The symbol)",
    ],
  },

  practice: {
    explorers: { blocks: [
      { t: "steps", items: [
        "Look at the reef picture.",
        "The teacher describes an animal. Say the symbol!",
        "Now you: say a color and a place.",
        "Your partner says the symbol. Swap.",
      ] },
      { t: "widget", id: "sceneA" },
      { t: "words", items: [
        { w: "★ star" }, { w: "● circle" }, { w: "▲ triangle" }, { w: "■ square" },
        { w: "◆ diamond" }, { w: "✚ plus" }, { w: "✿ flower" }, { w: "☾ moon" },
      ] },
      { t: "say", lines: ["It's… (color).", "It's big. / It's small.", "It's between the… and the…"] },
      { t: "ask", lines: ["Is it ★?"] },
    ] },
    voyagers: { blocks: [
      { t: "steps", items: [
        "Work in pairs with the reef picture.",
        "Ask: What's between… and…?",
        "Compare: Is ✚ bigger than ★?",
        "Swap. Ask two new questions.",
      ] },
      { t: "widget", id: "sceneA" },
      { t: "ask", lines: ["What's between ◆ and ☾?", "Is ✚ bigger than ★?", "What can you see on the left?"] },
      { t: "say", lines: ["I can see…", "It's between… and…", "… is bigger than…"] },
      { t: "widget", id: "timer3" },
    ] },
  },

  mission: {
    explorers: {
      title: "Find My Sea Animal",
      blocks: [
        { t: "steps", items: [
          "Open your card. Look at your secret animals.",
          "Describe one animal. Don't say its name!",
          "Don't point. Use words.",
          "Your partner finds it and says the symbol.",
          "Swap. Do three animals each.",
        ] },
        { t: "ask", lines: ["Is it big or small?", "What color is it?", "Is it ★?"] },
        { t: "widget", id: "sceneA" },
        { t: "secret", label: "Answers: all the symbols", items: [
          { w: "★ turtle", o: "1F422" }, { w: "● fish", o: "1F420" }, { w: "▲ blowfish", o: "1F421" },
          { w: "■ octopus", o: "1F419" }, { w: "◆ crab", o: "1F980" }, { w: "✚ shark", o: "1F988" },
          { w: "✿ jellyfish", o: "1FABC" }, { w: "☾ shell", o: "1F41A" },
        ] },
      ],
      cards: ["a", "b"],
      done: "Your partner finds your animal and says the right symbol.",
    },
    voyagers: {
      title: "Spot the Change, Save the Reef",
      blocks: [
        { t: "steps", items: [
          "Work in pairs. Diver A and Diver B have different pictures.",
          "Don't show your picture. Describe it.",
          "Find five changes. Write them down.",
          "Think: Is the reef OK? What's the problem?",
          "Make one rule to protect the reef. Say why.",
        ] },
        { t: "tip", text: "Group of three? The Reef Ranger counts the changes and leads the rule." },
        { t: "secret", label: "Answers: 5 changes", items: [
          { w: "★ The turtle is in a different place.", o: "1F422" },
          { w: "● The fish is bigger in picture B.", o: "1F420" },
          { w: "☾ The shell is not in picture B.", o: "1F41A" },
          { w: "Picture B has a plastic bottle.", o: "E0CC" },
          { w: "Picture B has a swimmer on the coral.", o: "1F3CA" },
        ] },
      ],
      cards: ["a", "b", "c"],
      done: "Your team finds the changes and says one reef rule with because.",
    },
  },

  levelUp: [
    "Ask for help: Is it on the left or the right?",
    "Compare: ✚ is bigger than ★.",
    "Explain with because: Don't touch the coral because it's alive.",
    "Answer a new question: What's next to it?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Describe one animal to the class. Don't say its name!" },
      { t: "say", lines: ["It's… It's big / small.", "It's between the… and the…"] },
      { t: "ask", lines: ["Class: Is it ★?"] },
      { t: "widget", id: "sceneA" },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Tell the class one change and your reef rule." },
      { t: "say", lines: ["In picture A… In picture B…", "Our rule: Please don't… because…"] },
      { t: "ask", lines: ["Class: Is it a good rule? Why?"] },
    ] },
  },

  close: {
    can: "I can describe a sea animal and say where it is.",
    recap: ["I can see… It's between… and…", "It's bigger than…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Diver A", blocks: [
        { t: "items", title: "My secret animals", items: [
          { w: "★", o: "1F422" }, { w: "◆", o: "1F980" }, { w: "✚", o: "1F988" },
        ] },
        { t: "text", text: "Describe one animal. Your partner finds it." },
        { t: "widget", id: "sceneA" },
        { t: "say", lines: ["It's… (color).", "It's big. / It's small.", "It's between the… and the…"] },
        { t: "ask", lines: ["Can you find it?"] },
        { t: "tip", text: "Don't say the name! Don't point!" },
      ] },
      { id: "b", role: "Diver B", blocks: [
        { t: "items", title: "My secret animals", items: [
          { w: "■", o: "1F419" }, { w: "✿", o: "1FABC" }, { w: "▲", o: "1F421" },
        ] },
        { t: "text", text: "Describe one animal. Your partner finds it." },
        { t: "widget", id: "sceneA" },
        { t: "say", lines: ["It's… (color).", "It's big. / It's small.", "It's between the… and the…"] },
        { t: "ask", lines: ["Can you find it?"] },
        { t: "tip", text: "Don't say the name! Don't point!" },
      ] },
    ],
    voyagers: [
      { id: "a", role: "Diver A", blocks: [
        { t: "text", text: "This is your reef. Don't show it!" },
        { t: "widget", id: "sceneA" },
        { t: "say", lines: ["I can see… It's between… and…", "In my picture, ● is small."] },
        { t: "ask", lines: ["Can you see…?", "Where is ★?", "Is ● bigger than ▲?"] },
        { t: "form", title: "Changes we found", fields: ["1.", "2.", "3.", "4.", "5."] },
        { t: "levelup", lines: ["Sorry, is it on the left or on the right?", "I think… because…"] },
      ] },
      { id: "b", role: "Diver B", blocks: [
        { t: "text", text: "This is your reef. Don't show it!" },
        { t: "widget", id: "sceneB" },
        { t: "say", lines: ["I can see… It's between… and…", "In my picture, ● is big."] },
        { t: "ask", lines: ["Can you see…?", "Where is ★?", "Is ● bigger than ▲?"] },
        { t: "form", title: "Changes we found", fields: ["1.", "2.", "3.", "4.", "5."] },
        { t: "levelup", lines: ["Sorry, is it on the left or on the right?", "I think… because…"] },
      ] },
      { id: "c", role: "Reef Ranger", blocks: [
        { t: "text", text: "You don't have a picture. Listen to the divers." },
        { t: "ask", lines: ["Diver A, what can you see?", "Diver B, is it the same?", "What's the problem?"] },
        { t: "words", items: [
          { w: "touch the coral", o: "1FAB8" }, { w: "drop plastic", o: "E0CC" },
          { w: "take shells", o: "1F41A" }, { w: "feed the fish", o: "1F41F" },
        ] },
        { t: "form", title: "Reef report", fields: ["Changes we found: ___ / 5", "Problem:", "Our rule: Please don't…", "Because…"] },
        { t: "say", lines: ["Our rule is: Please don't… because…"] },
      ] },
    ],
  },

  print: [
    { title: "Reef rule poster", blocks: [
      { t: "form", title: "Our reef rule", fields: ["Please don't…", "Because…"] },
      { t: "draw", label: "Draw your rule for the reef" },
    ] },
  ],

  widgets: {
    sceneA: { type: "scene", bg: "#1C9CB8", items: [
      { o: "1FAB8", x: 14, y: 80, s: 16 },
      { o: "1FAB8", x: 74, y: 80, s: 14 },
      { o: "1FAA8", x: 46, y: 88, s: 9 },
      { o: "1F422", x: 30, y: 36, s: 14, sym: "★" },
      { o: "1F420", x: 52, y: 26, s: 7, sym: "●" },
      { o: "1F421", x: 66, y: 54, s: 8, sym: "▲" },
      { o: "1F419", x: 44, y: 62, s: 10, sym: "■" },
      { o: "1F980", x: 28, y: 86, s: 7, sym: "◆" },
      { o: "1F988", x: 82, y: 22, s: 18, sym: "✚" },
      { o: "1FABC", x: 12, y: 24, s: 8, sym: "✿" },
      { o: "1F41A", x: 60, y: 88, s: 5, sym: "☾" },
    ] },
    sceneB: { type: "scene", bg: "#1C9CB8", items: [
      { o: "1FAB8", x: 14, y: 80, s: 16 },
      { o: "1FAB8", x: 74, y: 80, s: 14 },
      { o: "1FAA8", x: 46, y: 88, s: 9 },
      { o: "1F422", x: 22, y: 54, s: 14, sym: "★" },
      { o: "1F420", x: 52, y: 26, s: 12, sym: "●" },
      { o: "1F421", x: 66, y: 54, s: 8, sym: "▲" },
      { o: "1F419", x: 44, y: 62, s: 10, sym: "■" },
      { o: "1F980", x: 28, y: 86, s: 7, sym: "◆" },
      { o: "1F988", x: 82, y: 22, s: 18, sym: "✚" },
      { o: "1FABC", x: 12, y: 24, s: 8, sym: "✿" },
      { o: "E0CC", x: 90, y: 86, s: 6 },
      { o: "1F3CA", x: 76, y: 66, s: 11 },
    ] },
    timer3: { type: "timer", minutes: 3 },
  },

  guide: {
    prep: "Abre las escenas A y B y prueba que se vean bien al compartir pantalla. Ten listos en el chat los enlaces de las tarjetas: los Explorers reciben A o B; cada pareja de Voyagers recibe A y B (y C si son tres).",
    phases: {
      boarding: "Muestra el Heart Reef como si miraran por la ventana del avión. Pregunta «What can you see?» y acepta «heart», «blue», «sea»; devuélvelo en frase completa: «Yes! I can see a heart.»",
      explore: "Compara las tres fotos. Primero nombran animales y colores; luego compara tamaños con «Is the turtle bigger than the clownfish?». Cuenta un dato breve: el arrecife es tan grande que se ve desde el espacio.",
      prepare: "Con la escena A en pantalla, modela el diálogo: describe ● sin nombrarlo y que digan el símbolo. Practica a coro los nombres de los símbolos (star, circle, triangle…) y haz las preguntas de control antes de seguir.",
      practice: {
        explorers: "Describe tú dos animales (por ejemplo ☾ y ▲) y que respondan con el símbolo. Luego en parejas: uno dice color y lugar, el otro dice el símbolo. Si alguien se bloquea, que diga solo el color y tú completas con «between…».",
        voyagers: "Rondas de 3 minutos con la escena A: preguntas «What's between… and…?» y comparaciones «Is ✚ bigger than ★?». Pide respuestas completas y cambio de rol en cada ronda.",
      },
      mission: {
        explorers: "Parejas con tarjeta A y B: misma escena, animales secretos distintos. Cada uno describe tres animales sin nombrarlos ni señalarlos; la pareja responde con el símbolo. Si no hay subgrupos, una pareja juega en la sala principal y el resto busca en silencio.",
        voyagers: "Parejas con escenas distintas (A y B). En tríos, el Reef Ranger no ve imagen: anota los cambios y conduce la regla. Hay cinco cambios; al final revela el bloque de respuestas y pide una regla con «because».",
      },
      share: "Explorers: un niño describe y la clase dice el símbolo. Voyagers: cada equipo cuenta un cambio y su regla; la clase dice si es una buena regla y pregunta «Why?». Valida con una frase concreta: «Usaste between y tu compañero encontró el animal».",
      close: "Retoma «I can see…» y «It's between… and…» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«I can see a fish yellow» → «I can see a yellow fish» (el adjetivo va antes).",
      "«It's more big than…» → «It's bigger than…».",
      "«It's between of the coral…» → «It's between the coral and the rock».",
      "«Two fishes» → «two fish».",
      "«No touch the coral» → «Don't touch the coral».",
    ],
    noPortal: "Comparte una foto del arrecife o arma en Slides una escena con animales y símbolos (★ ● ▲…). Envía por chat privado a cada niño sus tres animales secretos. Para Voyagers, prepara dos diapositivas con cinco cambios y manda una a cada integrante de la pareja.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c13-cover.jpg", {"title":"Great Barrier Reef 005 (5389541898)","author":"Steve Evans from Citizen of the World","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Great_Barrier_Reef_005_(5389541898).jpg"});
SK.photo("c13-heart.jpg", {"title":"The heart reef, part of the Great Barrier Reef near Airlie Beach, Whitsunday Islands, Quee","author":"Ayanadak123","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:The_heart_reef,_part_of_the_Great_Barrier_Reef_near_Airlie_Beach,_Whitsunday_Islands,_Queensland.jpg"});
SK.photo("c13-clownfish.jpg", {"title":"Common clownfish","author":"Janderk","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Common_clownfish.jpg"});
SK.photo("c13-turtle.jpg", {"title":"Green turtle swimming out for a breath at the GBR","author":"Ppmh21","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Green_turtle_swimming_out_for_a_breath_at_the_GBR.jpg"});
SK.photo("c13-fish.jpg", {"title":"Great Barrier Reef 011 (5441015088)","author":"Steve Evans from Citizen of the World","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Great_Barrier_Reef_011_(5441015088).jpg"});
