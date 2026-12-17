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
      ["A", "I can see an animal. It's orange and white."],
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

  /* Warm-up: games to start the class in English */
  warmup: {
    explorers: [
      { title: "Mystery Sea Animal", kind: "game", mins: 5, how: "Look at the picture. What sea animal is it?", blocks: [
        { t: "widget", id: "seaReveal" },
        { t: "say", lines: ["I can see…", "I think it's a…!", "It's orange and white."] },
      ] },
      { title: "Swim Like a…!", kind: "moving", mins: 5, how: "Listen and move like the sea animal!", blocks: [
        { t: "items", items: [
          { w: "Swim like a fish!", o: "1F420" }, { w: "Walk like a crab!", o: "1F980" }, { w: "Move like an octopus!", o: "1F419" },
          { w: "Swim slowly like a turtle!", o: "1F422" }, { w: "Open and close like a shell!", o: "1F41A" }, { w: "Shark! Hide!", o: "1F988" },
        ] },
        { t: "say", lines: ["I'm a crab!", "I can see a shark! Hide!"] },
      ] },
      { title: "I Spy in the Reef", kind: "speaking", mins: 5, how: "Listen: I can see something orange. Find it! Then you play.", blocks: [
        { t: "photos", items: [
          { img: "c13-cover.jpg", caption: "The Great Barrier Reef" },
          { img: "c13-fish.jpg", caption: "Coral and small fish" },
        ] },
        { t: "say", lines: ["I can see something… (color)", "Is it the fish?", "Yes! / No, try again!"] },
      ] },
    ],
    voyagers: [
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddSea" },
        { t: "say", lines: ["… is different because…", "I think… because…"] },
      ] },
      { title: "Size Battle", kind: "speaking", mins: 5, how: "Spin two animals. Compare them in two sentences.", blocks: [
        { t: "widget", id: "sizeWheel" },
        { t: "say", lines: ["A whale is bigger than a shark.", "A shark is faster than a turtle.", "A crab is smaller than an octopus."] },
      ] },
      { title: "Mystery Sea Animal", kind: "game", mins: 4, how: "What is it? Say why you think so.", blocks: [
        { t: "widget", id: "seaReveal" },
        { t: "say", lines: ["I can see… I think it's a… because…"] },
      ] },
    ],
  },

  /* Language Focus */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "I can see…", text: "Say I can see + a or an + color + animal.",
        examples: ["**I can see** a turtle.", "**I can see** an octopus.", "**I can see** a **red** crab.", "**I can see** an **orange** fish."],
        es: "I can see = puedo ver / veo. Antes del animal va a (o an si empieza con vocal: an octopus, an orange fish). El color va ANTES del animal: a red crab (no «a crab red»)." },
      { t: "rule", title: "Where is it? How big is it?", text: "Say where it is. Say big, small or bigger than.",
        examples: ["It's **between** the turtle **and** the shark.", "It's **next to** the rock.", "It's **big**. / It's **small**.", "The shark is **bigger than** the crab."],
        es: "Between… and… = entre (dos cosas). Next to = al lado de. Bigger than = más grande que (big → bigger)." },
      { t: "pron", text: "Find the strong part. Say it louder!", words: ["be**tween**", "**big**ger than", "**oc**topus", "**jel**lyfish", "**tur**tle", "I can **see** a **crab**."] },
      { t: "widget", id: "quickE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "Comparing: -er than", text: "Short word + er + than. Long word: more + word + than.",
        examples: ["The shark is **bigger than** the turtle.", "The crab is **smaller than** the octopus.", "A turtle is **slower than** a shark.", "Coral is **more beautiful than** plastic!"],
        es: "Adjetivo corto + -er + than: small → smaller, fast → faster, big → bigger (doble g). Adjetivos largos: more + adjetivo + than. Nunca «more big»." },
      { t: "rule", title: "Where is it?", text: "Use between, next to, above, below, on the left, on the right.",
        examples: ["What's **between** the rock **and** the coral?", "The crab is **next to** the rock.", "The jellyfish is **above** the turtle.", "The shark is **on the right**."],
        es: "Between… and… (entre), next to (al lado de), above (arriba de), below (abajo de), on the left / on the right. No se dice «between of»." },
      { t: "rule", title: "Reef rules", text: "Please don't + a verb. Then give a reason with because.",
        examples: ["**Please don't** touch the coral **because** it's alive.", "**Don't** drop plastic **because** turtles eat it.", "**Please don't** take shells home.", "**We need to** keep the reef clean."],
        es: "Para una regla: (Please) don't + verbo. Para explicarla: because + razón. Error típico: «No touch the coral» → «Don't touch the coral»." },
      { t: "pron", text: "Say -er than fast, like one word.", words: ["**big**ger than", "**fast**er than", "**small**er than", "be**tween**", "Please **don't** touch the **cor**al."] },
      { t: "widget", id: "quickV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Describe and Find", kind: "speaking", mins: 8, how: "Listen to the color and the place. Say the symbol!", blocks: [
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
      { t: "act", title: "Reef Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the animal and its name!", blocks: [
        { t: "widget", id: "reefMemory" },
        { t: "say", lines: ["A1 and B3, please!", "It's a crab. It's red and small."] },
      ] },
      { t: "act", title: "Big or Small?", kind: "game", mins: 5, how: "Click an animal. Is it big or small?", blocks: [
        { t: "widget", id: "sizeSort" },
        { t: "say", lines: ["The shark is big.", "The shell is small.", "The whale is bigger than the shark."] },
      ] },
      { t: "act", title: "Reef Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the animal.", blocks: [
        { t: "widget", id: "reefBingo" },
        { t: "say", lines: ["Bingo! I can see a crab, a shark and a turtle."] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Between and Bigger", kind: "speaking", mins: 8, how: "Ask about the reef picture. Answer with between and bigger than.", blocks: [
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
      { t: "act", title: "True or False?", kind: "reading", mins: 6, how: "Read the sentence. True or false? Fix the false ones.", blocks: [
        { t: "widget", id: "factQuiz" },
        { t: "say", lines: ["That's false. A crab is slower than a dolphin.", "That's true!"] },
      ] },
      { t: "act", title: "Good or Bad for the Reef?", kind: "game", mins: 6, how: "Click a picture. Is it good or bad for the reef?", blocks: [
        { t: "widget", id: "reefSort" },
        { t: "say", lines: ["Please don't… because…", "It's good for the reef because…"] },
      ] },
      { t: "act", title: "Reef Bingo", kind: "listening", mins: 7, how: "Open your bingo card. Listen and click the animal.", blocks: [
        { t: "widget", id: "reefBingo" },
        { t: "say", lines: ["Bingo! I have a seal, a whale and a crab."] },
      ] },
    ] },
  },

  /* Extra activities bank */
  extras: {
    explorers: [
      { title: "Draw My Reef", kind: "drawing", mins: 10, how: "Listen to the teacher. Draw the reef. Show it!", es: "Dictado de dibujo: lee una frase por vez y espera. Al final comparan los dibujos en cámara y describen con «I can see…».", blocks: [
        { t: "steps", items: [
          "Draw a big rock in the middle.",
          "Draw a crab next to the rock.",
          "Draw a turtle on the left.",
          "Draw a fish between the turtle and the rock.",
          "Draw a shark. It's bigger than the turtle!",
        ] },
        { t: "draw", label: "Draw your reef here" },
        { t: "say", lines: ["I can see a…", "It's between the… and the…"] },
      ] },
      { title: "Color Hunt", kind: "moving", mins: 6, how: "Find something at home with this color. Show it to the camera!", es: "Búsqueda en casa: traen un objeto del color del animal y lo muestran. Da 20 segundos por color.", blocks: [
        { t: "items", items: [
          { w: "orange, like a clownfish", o: "1F420" }, { w: "red, like a crab", o: "1F980" }, { w: "yellow, like a pufferfish", o: "1F421" },
          { w: "green, like a turtle", o: "1F422" }, { w: "purple, like a jellyfish", o: "1FABC" }, { w: "white, like coral", o: "1FAB8" },
        ] },
        { t: "say", lines: ["I can see something orange!", "It's orange, like a clownfish."] },
      ] },
      { title: "Listen and Choose", kind: "listening", mins: 6, how: "Click Listen. Which animal is it?", es: "Comprensión auditiva: descripción corta y elección por imagen.", blocks: [
        { t: "widget", id: "listenE" },
      ] },
      { title: "Who Am I?", kind: "reading", mins: 6, how: "Read the clues. Which sea animal is it?", es: "Adivinanzas de lectura: un niño lee en voz alta y la clase elige.", blocks: [
        { t: "widget", id: "riddleQuiz" },
        { t: "say", lines: ["It's a…! I can see it."] },
      ] },
      { title: "How Many?", kind: "game", mins: 7, how: "Look at the reef. How many can you see?", es: "Conteo y plurales (three crabs, four fish, two jellyfish). Las respuestas están en el bloque oculto.", blocks: [
        { t: "widget", id: "countScene" },
        { t: "ask", lines: ["How many crabs can you see?", "How many turtles can you see?", "How many fish can you see?"] },
        { t: "say", lines: ["I can see three crabs.", "I can see two turtles."] },
        { t: "secret", label: "Answers", items: [
          { w: "1 shark", o: "1F988" }, { w: "2 turtles", o: "1F422" }, { w: "4 fish", o: "1F420" }, { w: "2 jellyfish", o: "1FABC" },
          { w: "1 octopus", o: "1F419" }, { w: "3 crabs", o: "1F980" }, { w: "3 shells", o: "1F41A" },
        ] },
      ] },
      { title: "Reef Chant", kind: "speaking", mins: 5, how: "Say the chant. Then change the animal!", es: "Canto propio con ritmo (palmas). Cambian el animal y la frase final.", blocks: [
        { t: "say", lines: ["Look down, look down, what can you see?", "I can see a turtle, swimming next to me!", "Look down, look down, what can you see?", "I can see a shark! It's bigger than me!"] },
        { t: "tip", text: "Your turn: I can see a crab…" },
      ] },
    ],
    voyagers: [
      { title: "Reef Fact File", kind: "writing", mins: 10, how: "Choose a sea animal. Write its fact file. Then present it.", es: "Escritura breve: ficha de un animal con color, tamaño comparado y lugar. Luego la presentan en 30 segundos.", blocks: [
        { t: "items", title: "Choose one", items: [
          { w: "clownfish", o: "1F420" }, { w: "sea turtle", o: "1F422" }, { w: "octopus", o: "1F419" }, { w: "reef shark", o: "1F988" },
          { w: "jellyfish", o: "1FABC" }, { w: "pufferfish", o: "1F421" },
        ] },
        { t: "form", title: "Fact file", fields: ["Animal:", "Color:", "It's bigger than…", "It's smaller than…", "You can see it between… and…", "Fun fact:"] },
        { t: "say", lines: ["My animal is the… It's bigger than…"] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct?", es: "Errores típicos: adjetivo después del sustantivo, more big, between of, fishes, No touch.", blocks: [
        { t: "widget", id: "errorQuiz" },
      ] },
      { title: "Secret Sea Animal", kind: "game", mins: 8, how: "Think of a sea animal. The class asks yes or no questions.", es: "Veinte preguntas: solo se responde sí o no. Gana quien adivina con menos de diez preguntas.", blocks: [
        { t: "items", items: [
          { w: "clownfish", o: "1F420" }, { w: "sea turtle", o: "1F422" }, { w: "octopus", o: "1F419" }, { w: "crab", o: "1F980" },
          { w: "shark", o: "1F988" }, { w: "jellyfish", o: "1FABC" }, { w: "dolphin", o: "1F42C" }, { w: "whale", o: "1F40B" },
        ] },
        { t: "ask", lines: ["Is it bigger than a crab?", "Is it orange?", "Can it swim fast?", "Does it live in the coral?"] },
        { t: "say", lines: ["Yes, it is. / No, it isn't.", "Yes, it can. / No, it can't."] },
      ] },
      { title: "Describe and Draw", kind: "drawing", mins: 10, how: "A draws a card and describes it. B draws. Compare!", es: "Dictado entre pares: A describe la escena de su tarjeta y B dibuja sin mirar. Luego comparan y cambian.", blocks: [
        { t: "widget", id: "drawCard" },
        { t: "steps", items: ["A draws a card. Don't show it!", "A describes the reef. B draws.", "Compare. Is it the same? Swap."] },
        { t: "draw", label: "Draw your partner's reef here" },
        { t: "ask", lines: ["Is it on the left or on the right?", "Is it bigger than the turtle?"] },
      ] },
      { title: "Reef Memory", kind: "game", mins: 6, how: "Find the animal and its name. Then compare it with another animal.", es: "Memorice con fotos recortadas de animales del arrecife. Por cada par, una comparación.", blocks: [
        { t: "widget", id: "reefMemory" },
        { t: "say", lines: ["It's a turtle. It's bigger than a crab."] },
      ] },
      { title: "Save the Reef", kind: "speaking", mins: 8, how: "Spin a problem. Say why it's bad and make a rule.", es: "Problema → razón → regla: It's a problem because… / Please don't… / We need to…", blocks: [
        { t: "widget", id: "problemWheel" },
        { t: "say", lines: ["It's a problem because…", "Please don't… because…", "We need to…"] },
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
      { o: "1F421", x: 66, y: 54, s: 10, sym: "▲" },
      { o: "1F419", x: 44, y: 62, s: 13, sym: "■" },
      { o: "1F980", x: 28, y: 86, s: 10, sym: "◆" },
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
      { o: "1F421", x: 66, y: 54, s: 10, sym: "▲" },
      { o: "1F419", x: 44, y: 62, s: 13, sym: "■" },
      { o: "1F980", x: 28, y: 86, s: 10, sym: "◆" },
      { o: "1F988", x: 82, y: 22, s: 18, sym: "✚" },
      { o: "1FABC", x: 12, y: 24, s: 8, sym: "✿" },
      { o: "E0CC", x: 90, y: 86, s: 6 },
      { o: "1F3CA", x: 76, y: 66, s: 11 },
    ] },
    timer3: { type: "timer", minutes: 3 },

    /* Warm-up */
    seaReveal: { type: "reveal", title: "Mystery sea animal", items: [
      { w: "a clownfish", o: "1F420" }, { w: "a sea turtle", o: "1F422" }, { w: "an octopus", o: "1F419" },
      { w: "a crab", o: "1F980" }, { w: "a reef shark", o: "1F988" }, { w: "a jellyfish", o: "1FABC" },
      { w: "a pufferfish", o: "1F421" }, { w: "a shell", o: "1F41A" }, { w: "coral", o: "1FAB8" },
    ] },
    oddSea: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT a fish?", options: [{ w: "clownfish", o: "1F420" }, { w: "shark", o: "1F988" }, { w: "octopus", o: "1F419" }, { w: "pufferfish", o: "1F421" }], a: 2 },
      { q: "Which one is alive?", options: [{ w: "coral", o: "1FAB8" }, { w: "a rock", o: "1FAA8" }, { w: "a plastic bottle", o: "E0CC" }], a: 0 },
      { q: "Which one does NOT live in the sea?", options: [{ w: "crab", o: "1F980" }, { w: "jellyfish", o: "1FABC" }, { w: "lion", o: "1F981" }, { w: "sea turtle", o: "1F422" }], a: 2 },
      { q: "Which one is the biggest?", options: [{ w: "shark", o: "1F988" }, { w: "whale", o: "1F40B" }, { w: "turtle", o: "1F422" }, { w: "crab", o: "1F980" }], a: 1 },
      { q: "Which one has eight arms?", options: [{ w: "jellyfish", o: "1FABC" }, { w: "crab", o: "1F980" }, { w: "octopus", o: "1F419" }], a: 2 },
    ] },
    sizeWheel: { type: "wheel", title: "Size battle", items: [
      { w: "a whale and a shark", o: "1F40B" }, { w: "a crab and a turtle", o: "1F980" },
      { w: "a clownfish and an octopus", o: "1F420" }, { w: "a dolphin and a shell", o: "1F42C" },
      { w: "a jellyfish and a shark", o: "1FABC" }, { w: "a turtle and a shark", o: "1F422" },
      { w: "a seal and a crab", o: "1F9AD" }, { w: "a shrimp and a whale", o: "1F990" },
    ] },

    /* Language Focus checks */
    quickE: { type: "quiz", title: "Quick check", items: [
      { o: "1F419", q: "What can you see?", options: ["I can see an octopus.", "I can see a crab.", "I can see a shell."], a: 0 },
      { q: "Which one is bigger?", options: [{ w: "clownfish", o: "1F420" }, { w: "shark", o: "1F988" }], a: 1 },
      { o: "1F980", q: "What color is it?", options: ["It's blue.", "It's red.", "It's green."], a: 1 },
      { q: "Choose the right one.", options: ["I can see a fish yellow.", "I see can a yellow fish.", "I can see a yellow fish."], a: 2 },
      { q: "It's ___ the rock and the coral.", options: ["between", "bigger", "see"], a: 0 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "I can see a turtle.",
      "It's between the rock and the coral.",
      "The shark is bigger than the crab.",
      "I can see an orange fish.",
      "It's small and red.",
    ] },
    quickV: { type: "quiz", title: "Quick check", items: [
      { q: "Choose the right sentence.", options: ["A whale is more big than a shark.", "A whale is bigger than a shark.", "A whale is big than a shark."], a: 1 },
      { q: "A turtle is ___ than a shark.", options: ["slower", "more slow", "slowest"], a: 0 },
      { q: "What's ___ the rock and the coral?", options: ["between of", "next", "between"], a: 2 },
      { q: "Choose the best reef rule.", options: ["No touch the coral.", "Please don't touch the coral because it's alive.", "Don't touching the coral."], a: 1 },
      { q: "Coral is ___ than plastic!", options: ["more beautiful", "beautifuller", "more beautifuller"], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "The shark is bigger than the turtle.",
      "What's between the rock and the coral?",
      "Please don't touch the coral because it's alive.",
      "I can see a crab next to the rock.",
      "A turtle is slower than a shark.",
    ] },

    /* Practice */
    reefMemory: { type: "memory", pairs: [
      { w: "clownfish", o: "1F420" }, { w: "sea turtle", o: "1F422" }, { w: "octopus", o: "1F419" }, { w: "crab", o: "1F980" },
      { w: "shark", o: "1F988" }, { w: "jellyfish", o: "1FABC" }, { w: "pufferfish", o: "1F421" }, { w: "shell", o: "1F41A" },
    ] },
    sizeSort: { type: "sort", groups: [{ w: "big" }, { w: "small" }], items: [
      { w: "shark", o: "1F988", g: 0 }, { w: "whale", o: "1F40B", g: 0 }, { w: "sea turtle", o: "1F422", g: 0 },
      { w: "dolphin", o: "1F42C", g: 0 }, { w: "seal", o: "1F9AD", g: 0 },
      { w: "clownfish", o: "1F420", g: 1 }, { w: "crab", o: "1F980", g: 1 }, { w: "shell", o: "1F41A", g: 1 }, { w: "shrimp", o: "1F990", g: 1 },
    ] },
    reefBingo: { type: "bingo", title: "Reef Bingo", items: [
      { w: "clownfish", o: "1F420" }, { w: "sea turtle", o: "1F422" }, { w: "octopus", o: "1F419" }, { w: "crab", o: "1F980" },
      { w: "shark", o: "1F988" }, { w: "jellyfish", o: "1FABC" }, { w: "pufferfish", o: "1F421" }, { w: "shell", o: "1F41A" },
      { w: "coral", o: "1FAB8" }, { w: "rock", o: "1FAA8" }, { w: "dolphin", o: "1F42C" }, { w: "whale", o: "1F40B" },
      { w: "shrimp", o: "1F990" }, { w: "seal", o: "1F9AD" }, { w: "squid", o: "1F991" }, { w: "diving mask", o: "1F93F" },
    ] },
    factQuiz: { type: "quiz", title: "True or false?", items: [
      { o: "1F40B", q: "A whale is bigger than a shark.", options: ["True", "False"], a: 0 },
      { o: "1F980", q: "A crab is faster than a dolphin.", options: ["True", "False"], a: 1 },
      { o: "1FAB8", q: "Coral is alive.", options: ["True", "False"], a: 0 },
      { o: "1F420", q: "A clownfish is bigger than a sea turtle.", options: ["True", "False"], a: 1 },
      { o: "1F419", q: "An octopus has eight arms.", options: ["True", "False"], a: 0 },
      { o: "1F422", q: "Some sea turtles eat jellyfish.", options: ["True", "False"], a: 0 },
    ] },
    reefSort: { type: "sort", groups: [{ w: "Good for the reef", o: "1F44D" }, { w: "Bad for the reef", o: "1F44E" }], items: [
      { w: "touch the coral", o: "1FAB8", g: 1 }, { w: "drop plastic", o: "E0CC", g: 1 },
      { w: "take shells home", o: "1F41A", g: 1 }, { w: "feed the fish bread", o: "1F35E", g: 1 },
      { w: "swim and look", o: "1F3CA", g: 0 }, { w: "take photos", o: "1F4F7", g: 0 },
      { w: "use a trash can", o: "1F6AE", g: 0 }, { w: "stand on the coral", o: "1F9B6", g: 1 },
      { w: "clean the beach", o: "1F3D6", g: 0 }, { w: "chase the turtles", o: "1F422", g: 1 },
    ] },

    /* Extras */
    listenE: { type: "quiz", title: "Listen and choose", items: [
      { say: "I can see a crab.", options: [{ w: "crab", o: "1F980" }, { w: "shark", o: "1F988" }, { w: "shell", o: "1F41A" }], a: 0 },
      { say: "I can see an octopus.", options: [{ w: "jellyfish", o: "1FABC" }, { w: "octopus", o: "1F419" }, { w: "turtle", o: "1F422" }], a: 1 },
      { say: "It's big and gray. It's bigger than a turtle.", options: [{ w: "clownfish", o: "1F420" }, { w: "crab", o: "1F980" }, { w: "shark", o: "1F988" }], a: 2 },
      { say: "It's small. It's orange and white.", options: [{ w: "clownfish", o: "1F420" }, { w: "whale", o: "1F40B" }, { w: "turtle", o: "1F422" }], a: 0 },
      { say: "It's yellow. It has black spots.", options: [{ w: "crab", o: "1F980" }, { w: "pufferfish", o: "1F421" }, { w: "shell", o: "1F41A" }], a: 1 },
    ] },
    riddleQuiz: { type: "quiz", title: "Who am I?", items: [
      { q: "I'm orange and white. I'm small. I live in the coral. Who am I?", options: [{ w: "clownfish", o: "1F420" }, { w: "shark", o: "1F988" }, { w: "octopus", o: "1F419" }], a: 0 },
      { q: "I'm green. I'm big. I swim slowly. Who am I?", options: [{ w: "crab", o: "1F980" }, { w: "sea turtle", o: "1F422" }, { w: "jellyfish", o: "1FABC" }], a: 1 },
      { q: "I'm red. I walk on the rocks. Who am I?", options: [{ w: "shark", o: "1F988" }, { w: "shell", o: "1F41A" }, { w: "crab", o: "1F980" }], a: 2 },
      { q: "I have eight arms. Who am I?", options: [{ w: "octopus", o: "1F419" }, { w: "pufferfish", o: "1F421" }, { w: "turtle", o: "1F422" }], a: 0 },
      { q: "I'm purple and soft. I have long arms. Who am I?", options: [{ w: "shell", o: "1F41A" }, { w: "jellyfish", o: "1FABC" }, { w: "coral", o: "1FAB8" }], a: 1 },
      { q: "I'm big and gray. I'm bigger than a turtle. Who am I?", options: [{ w: "crab", o: "1F980" }, { w: "clownfish", o: "1F420" }, { w: "shark", o: "1F988" }], a: 2 },
    ] },
    countScene: { type: "scene", bg: "#1C9CB8", items: [
      { o: "1FAB8", x: 12, y: 80, s: 16 }, { o: "1FAB8", x: 88, y: 80, s: 14 }, { o: "1FAA8", x: 50, y: 88, s: 10 },
      { o: "1F988", x: 18, y: 16, s: 18 },
      { o: "1F422", x: 40, y: 38, s: 12 }, { o: "1F422", x: 78, y: 28, s: 12 },
      { o: "1F420", x: 55, y: 14, s: 6 }, { o: "1F420", x: 62, y: 50, s: 6 }, { o: "1F420", x: 9, y: 48, s: 6 }, { o: "1F420", x: 91, y: 52, s: 6 },
      { o: "1FABC", x: 28, y: 60, s: 6 }, { o: "1FABC", x: 94, y: 14, s: 6 },
      { o: "1F419", x: 72, y: 68, s: 11 },
      { o: "1F980", x: 26, y: 90, s: 8 }, { o: "1F980", x: 38, y: 94, s: 7 }, { o: "1F980", x: 64, y: 91, s: 8 },
      { o: "1F41A", x: 5, y: 92, s: 4 }, { o: "1F41A", x: 57, y: 94, s: 4 }, { o: "1F41A", x: 76, y: 93, s: 4 },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["I can see a fish yellow.", "I can see a yellow fish.", "I can see yellow a fish."], a: 1 },
      { q: "Which sentence is correct?", options: ["The shark is more big than the turtle.", "The shark is big than the turtle.", "The shark is bigger than the turtle."], a: 2 },
      { q: "Which sentence is correct?", options: ["It's between the coral and the rock.", "It's between of the coral and the rock.", "It's between the coral or the rock."], a: 0 },
      { q: "Which sentence is correct?", options: ["I can see two fishes.", "I can see two fish.", "I can see two fishs."], a: 1 },
      { q: "Which rule is correct?", options: ["No touch the coral.", "Not touch the coral.", "Don't touch the coral."], a: 2 },
      { q: "Which sentence is correct?", options: ["The turtle is slower than the shark.", "The turtle is more slow than the shark.", "The turtle is slowest than the shark."], a: 0 },
    ] },
    drawCard: { type: "draw", label: "Reef card", cards: [
      { w: "A crab is next to a rock. A turtle is above the crab.", o: "1F980" },
      { w: "A shark is on the right. A small fish is on the left.", o: "1F988" },
      { w: "A jellyfish is between two fish.", o: "1FABC" },
      { w: "An octopus is on a rock. A shell is next to the rock.", o: "1F419" },
      { w: "A turtle is between the coral and a big rock.", o: "1F422" },
      { w: "Two fish are above the coral. A crab is below the coral.", o: "1F420" },
    ] },
    problemWheel: { type: "wheel", title: "Reef problem", items: [
      { w: "A tourist touches the coral.", o: "1FAB8" }, { w: "A boat drops plastic bottles.", o: "E0CC" },
      { w: "Kids take shells home.", o: "1F41A" }, { w: "People feed the fish bread.", o: "1F35E" },
      { w: "A diver stands on the coral.", o: "1F93F" }, { w: "A boat goes too fast.", o: "1F6A4" },
      { w: "People leave trash on the beach.", o: "1F3D6" }, { w: "A swimmer chases a turtle.", o: "1F422" },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "1F422", q: "What can you see?", options: ["I can see a turtle.", "I can see a crab.", "I can see a shark."], a: 0 },
      { q: "The shark is ___ than the crab.", options: ["bigger", "big", "more big"], a: 0 },
      { q: "It's ___ the rock and the coral.", options: ["between", "bigger", "next"], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "A dolphin is ___ than a crab.", options: ["faster", "more fast", "fastest"], a: 0 },
      { q: "What's ___ the turtle and the shark?", options: ["between", "between of", "bigger"], a: 0 },
      { q: "Please don't drop plastic ___ turtles eat it.", options: ["because", "but", "or"], a: 0 },
    ] },
  },

  guide: {
    prep: "Abre las escenas A y B y prueba que se vean bien al compartir pantalla. Ten listos en el chat los enlaces de las tarjetas: los Explorers reciben A o B; cada pareja de Voyagers recibe A y B (y C si son tres).",
    phases: {
      boarding: "Muestra el Heart Reef como si miraran por la ventana del avión. Pregunta «What can you see?» y acepta «heart», «blue», «sea»; devuélvelo en frase completa: «Yes! I can see a heart.»",
      warmup: {
        explorers: "Mystery Sea Animal: amplía la imagen poco a poco; adivinan con «I think it's a…» y dicen el color. Swim Like a…!: tú dices la acción y todos se mueven frente a la cámara; con «Shark! Hide!» se esconden. I Spy: con las fotos del arrecife dices «I can see something orange» y luego juega un niño.",
        voyagers: "Odd One Out: eligen la opción distinta y explican por qué. Size Battle: gira la rueda y pide dos comparaciones por par (bigger / smaller / faster). Si sobra tiempo, Mystery Sea Animal con una razón («I think it's… because…»).",
      },
      focus: {
        explorers: "Con la escena A en pantalla, explica «I can see + color + animal» y «between / bigger than» señalando (máx. 4 minutos). Repite a coro el acento (be-TWEEN, BIG-ger). Los dos ejercicios se hacen juntos: un niño elige y la clase dice si está bien.",
        voyagers: "Tres reglas cortas: comparativos (-er than / more… than), preposiciones de lugar y reglas con Please don't… because… Escribe en el chat «more big» y «No touch the coral» y que lo corrijan. Ejercicios en voz alta, justificando la respuesta.",
      },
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
    focusEs: [
      "Explorers: «I can see…» es un bloque fijo para describir. En inglés el color va antes del animal (a red crab). Between se usa siempre con dos cosas unidas por and: between the turtle and the shark. «Bigger than» se enseña como chunk, mostrando dos animales en pantalla.",
      "Voyagers: comparativos de adjetivos cortos con -er (small → smaller, fast → faster, big → bigger con doble g) y de adjetivos largos con more (more beautiful). Para las reglas del arrecife: Please don't + verbo + because + razón.",
      "Errores típicos de hispanohablantes: «a fish yellow», «more big», «between of», «two fishes» y «No touch». Corrige repitiendo la forma correcta con naturalidad («Yes! A yellow fish!») y sigue con el juego.",
      "Nota sobre las imágenes: en las escenas ● se ve como pez payaso (clownfish) y ▲ es el pez globo; pufferfish y blowfish son dos nombres correctos para el mismo animal. Fish no cambia en plural: one fish, four fish.",
    ],
    extras: "Draw My Reef funciona como dictado: lee una frase por vez y compara los dibujos en cámara. How Many? repasa números y plurales; las respuestas están en el bloque oculto. Save the Reef prepara muy bien la regla final de los Voyagers.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c13-cover.jpg", {"title":"Great Barrier Reef 005 (5389541898)","author":"Steve Evans from Citizen of the World","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Great_Barrier_Reef_005_(5389541898).jpg"});
SK.photo("c13-heart.jpg", {"title":"The heart reef, part of the Great Barrier Reef near Airlie Beach, Whitsunday Islands, Quee","author":"Ayanadak123","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:The_heart_reef,_part_of_the_Great_Barrier_Reef_near_Airlie_Beach,_Whitsunday_Islands,_Queensland.jpg"});
SK.photo("c13-clownfish.jpg", {"title":"Common clownfish","author":"Janderk","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Common_clownfish.jpg"});
SK.photo("c13-turtle.jpg", {"title":"Green turtle swimming out for a breath at the GBR","author":"Ppmh21","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Green_turtle_swimming_out_for_a_breath_at_the_GBR.jpg"});
SK.photo("c13-fish.jpg", {"title":"Great Barrier Reef 011 (5441015088)","author":"Steve Evans from Citizen of the World","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Great_Barrier_Reef_011_(5441015088).jpg"});
