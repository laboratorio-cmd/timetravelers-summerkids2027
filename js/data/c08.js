/* Class 08 · Wildlife Watch · Module 3 Africa */
SK.mission({
  n: 8, module: 3,
  title: "Wildlife Watch",
  where: "Kenya",
  goal: "Describe an animal and where it lives.",
  goalEs: "Describir un animal y su hábitat.",
  language: ["It lives in…", "It can…", "It's …ing.", "It usually…"],
  cover: "c08-cover.jpg",

  boarding: {
    question: "Hello, travelers! What's your favorite animal? Why?",
    frames: ["My favorite animal is the…", "I like… because…", "I don't know."],
    img: "c08-elephant.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c08-cover.jpg", caption: "Elephants in Amboseli, Kenya" },
        { img: "c08-river.jpg", caption: "A river in Kenya" },
      ] },
      { t: "photos", items: [
        { img: "c08-forest.jpg", caption: "Kakamega Forest, Kenya" },
        { img: "c08-mountain.jpg", caption: "Mount Kenya" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Where is it hot? Where is it cold?",
      "Which animals live here, do you think?",
      "Where would you like to go? Why?",
    ],
  },

  prepare: {
    model: [
      ["A", "I have a secret animal. It lives in the savanna."],
      ["B", "Can it run fast?"],
      ["A", "Yes, it can. It usually lives in big groups."],
      ["B", "What is it doing?"],
      ["A", "It's looking at you!"],
      ["B", "Is it a zebra?"],
      ["A", "Yes, it is!"],
    ],
    words: [
      { w: "savanna", img: "c09-savanna.jpg" }, { w: "river", img: "c08-river.jpg" },
      { w: "forest", img: "c08-forest.jpg" }, { w: "mountain", img: "c08-mountain.jpg" },
      { w: "run", o: "1F3C3" }, { w: "swim", o: "1F3CA" }, { w: "climb", o: "1F9D7" }, { w: "walk", o: "1F6B6" },
      { w: "eat", o: "1F33F" }, { w: "drink", o: "1F4A7" }, { w: "sleep", o: "1F4A4" },
    ],
    check: [
      "Do you say the animal's name? (No!)",
      "How many clues do you give? (Three)",
      "When can your partner guess? (After one question)",
    ],
  },

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Who Can Do It?", kind: "game", mins: 5, how: "The teacher draws an action card. Which animal can do it?", blocks: [
        { t: "widget", id: "actions" },
        { t: "items", items: [
          { w: "lion", o: "1F981" }, { w: "elephant", o: "1F418" }, { w: "giraffe", o: "1F992" }, { w: "zebra", o: "1F993" },
          { w: "hippo", o: "1F99B" }, { w: "crocodile", o: "1F40A" }, { w: "monkey", o: "1F412" },
        ] },
        { t: "say", lines: ["A monkey can climb!", "A hippo can swim!", "It's sleeping. It's a lion!"] },
      ] },
      { title: "Animal Moves", kind: "moving", mins: 5, how: "Listen and move like the animal. Then freeze!", blocks: [
        { t: "items", items: [
          { w: "Walk like an elephant.", o: "1F418" }, { w: "Run like a zebra.", o: "1F993" }, { w: "Climb like a monkey.", o: "1F412" },
          { w: "Swim like a crocodile.", o: "1F40A" }, { w: "Eat like a giraffe.", o: "1F992" }, { w: "Sleep like a lion.", o: "1F981" },
        ] },
        { t: "say", lines: ["Freeze! What are you doing?", "I'm climbing like a monkey!", "I'm sleeping like a lion!"] },
      ] },
      { title: "Mystery Animal", kind: "game", mins: 4, how: "Look at the picture. What animal is it?", blocks: [
        { t: "widget", id: "animalReveal" },
        { t: "say", lines: ["I think it's a…", "It's a hippo!"] },
      ] },
    ],
    voyagers: [
      { title: "Mystery Animal", kind: "game", mins: 4, how: "What animal is it? Say where it lives.", blocks: [
        { t: "widget", id: "animalReveal" },
        { t: "say", lines: ["I think it's a… because I can see…", "It's a… It lives in the…"] },
      ] },
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddAnimal" },
        { t: "say", lines: ["The… is different because it lives in…", "The… is different because it can't…"] },
      ] },
      { title: "Would You Rather?", kind: "speaking", mins: 5, how: "Spin the wheel. Choose one and say why.", blocks: [
        { t: "widget", id: "ratherWheel" },
        { t: "say", lines: ["I'd like to be a… because it can…", "I wouldn't like to be a… because it usually…"] },
        { t: "ask", lines: ["And you? Why?"] },
      ] },
    ],
  },

  /* Language Focus: words, phrases, how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "Where does it live? What can it do?", text: "Say It lives in + a place. Say It can + an action.",
        examples: ["It **lives in** the river.", "It **lives in** the savanna.", "It **can** run fast.", "It **can** climb trees.", "**Can it** swim? **Yes, it can.**"],
        es: "It lives in… = vive en… (con la -s de lives). It can… = puede… y la acción va sin -s: It can run (no: It can runs)." },
      { t: "rule", title: "What is it doing now?", text: "Look at the photo. Say It's + action + ing.",
        examples: ["**It's eating** leaves.", "**It's sleeping** in the sun.", "**It's swimming** in the river.", "It **usually** sleeps in the day."],
        es: "It's …ing = lo que hace AHORA en la foto (It's eating = está comiendo). It usually… = lo que hace normalmente (It usually sleeps = normalmente duerme)." },
      { t: "pron", text: "Animal names have a strong part. Say it louder!", words: ["**li**on", "**el**ephant", "gi**raffe**", "**ze**bra", "**hip**po", "**croc**odile", "**mon**key", "sa**van**na"] },
      { t: "widget", id: "checkE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "Every day: it lives, it eats", text: "For it, he or she, add -s to the action.",
        examples: ["It **lives** in the savanna.", "It **eats** grass.", "It **usually sleeps** in the day.", "It **doesn't live** in the forest."],
        es: "Para costumbres con it / he / she, el verbo lleva -s: lives, eats, sleeps. Usually va antes del verbo: It usually sleeps. En negativo: doesn't + verbo sin -s." },
      { t: "rule", title: "Now: it's …ing", text: "For now, in the photo: it's + action + ing.",
        examples: ["Look! **It's drinking** water.", "**It's resting** in the sun.", "It usually **eats** grass, but now **it's drinking**.", "**What's it doing?**"],
        es: "It's + -ing describe lo que pasa ahora (en la foto). Contrasta: It usually eats (siempre) / It's eating (ahora)." },
      { t: "rule", title: "Asking about animals", text: "Use Can it…? or Does it…? and Where does it…?",
        examples: ["**Can it** swim? Yes, it **can**.", "**Does it** live in groups? Yes, it **does**.", "**Where does it** live?", "**What does it** usually eat?"],
        es: "Preguntas: Can it + verbo? / Does it + verbo sin -s? Where does it live? (no: Where it lives?). Respuestas cortas: Yes, it can / Yes, it does / No, it doesn't." },
      { t: "pron", text: "Say the -s at the end. Don't lose it!", words: ["It live**s** in the river.", "It eat**s** grass.", "It sleep**s** a lot.", "It climb**s** rocks."] },
      { t: "widget", id: "checkV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Guess My Animal", kind: "speaking", mins: 7, how: "Choose a secret animal. Give a clue. Your partner guesses.", blocks: [
        { t: "items", title: "Animals of Kenya", items: [
          { w: "lion", img: "c08-lion.jpg" }, { w: "elephant", img: "c08-elephant.jpg" }, { w: "giraffe", img: "c08-giraffe.jpg" },
          { w: "zebra", img: "c08-zebra.jpg" }, { w: "hippo", img: "c08-hippo.jpg" }, { w: "crocodile", img: "c08-crocodile.jpg" },
          { w: "monkey", img: "c08-monkey.jpg" }, { w: "hyrax", img: "c08-hyrax.jpg" },
        ] },
        { t: "steps", items: [
          "Partner A: choose an animal. Don't say it!",
          "Say one clue: It lives in…",
          "Partner B asks one question.",
          "Partner B guesses: Is it a…?",
          "Swap roles.",
        ] },
        { t: "ask", lines: ["Can it swim?", "Is it big?", "Is it a…?"] },
        { t: "say", lines: ["It lives in…", "It can…", "It's …ing."] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Animal Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the animal and its name!", blocks: [
        { t: "widget", id: "animalMemory" },
        { t: "say", lines: ["A1 and B3, please!", "It's a zebra. It lives in the savanna."] },
      ] },
      { t: "act", title: "Where Does It Live?", kind: "game", mins: 6, how: "Click an animal. Then click its home.", blocks: [
        { t: "widget", id: "homeSort" },
        { t: "say", lines: ["The hippo lives in the river.", "The monkey lives in the forest."] },
      ] },
      { t: "act", title: "Safari Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the animal.", blocks: [
        { t: "widget", id: "bingo" },
        { t: "say", lines: ["Bingo! I have a lion, a hippo and a monkey."] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Four Clues", kind: "speaking", mins: 7, how: "Give four clues. Your partner asks one question, then guesses.", blocks: [
        { t: "items", title: "Animals of Kenya", items: [
          { w: "lion", img: "c08-lion.jpg" }, { w: "elephant", img: "c08-elephant.jpg" }, { w: "giraffe", img: "c08-giraffe.jpg" },
          { w: "zebra", img: "c08-zebra.jpg" }, { w: "hippo", img: "c08-hippo.jpg" }, { w: "crocodile", img: "c08-crocodile.jpg" },
          { w: "monkey", img: "c08-monkey.jpg" }, { w: "hyrax", img: "c08-hyrax.jpg" },
        ] },
        { t: "steps", items: [
          "Work in pairs. Choose an animal. Don't say it!",
          "Give four clues: lives, can, is …ing, usually.",
          "Your partner asks one question. Then your partner guesses.",
          "Swap roles. Use a new animal.",
        ] },
        { t: "say", lines: ["It lives in…", "It can…", "It's …ing.", "It usually…"] },
        { t: "ask", lines: ["Where does it live?", "What can it do?", "What does it usually eat?"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Now or Usually?", kind: "game", mins: 5, how: "Click a sentence. Is it about now or about every day?", blocks: [
        { t: "widget", id: "nowSort" },
        { t: "tip", text: "Now: It's …ing. Every day: It usually + action + s." },
      ] },
      { t: "act", title: "Animal Interview", kind: "speaking", mins: 7, how: "Spin the wheel. Be that animal! Your partner interviews you.", blocks: [
        { t: "widget", id: "beWheel" },
        { t: "ask", lines: ["Where do you live?", "What can you do?", "What are you doing now?", "What do you usually eat?"] },
        { t: "say", lines: ["I live in the…", "I can…", "I'm …ing right now.", "I usually eat…"] },
        { t: "tip", text: "Then report to the class: It lives in… It can…" },
      ] },
      { t: "act", title: "Safari Bingo", kind: "listening", mins: 7, how: "Listen and click the animal. Then say one clue about it.", blocks: [
        { t: "widget", id: "bingo" },
        { t: "say", lines: ["Bingo! I have a lion, a hippo and a rhino.", "The rhino lives in the savanna. It can run fast."] },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "Draw My Animal", kind: "drawing", mins: 10, how: "Draw an animal in its home. Show it and give two clues.", es: "Dibujan en papel su animal en su hábitat y lo muestran a la cámara; la clase adivina antes de oír el nombre.", blocks: [
        { t: "draw", label: "Draw an animal in its home: savanna, river, forest or mountain." },
        { t: "say", lines: ["It lives in the…", "It can…", "In my picture, it's …ing."] },
        { t: "ask", lines: ["Class, guess: Is it a…?"] },
      ] },
      { title: "True or False? Stand Up!", kind: "moving", mins: 5, how: "Listen. True? Stand up! False? Sit down!", es: "Lee cada frase; si es verdad se paran, si es falsa se sientan. Un niño corrige la frase falsa.", blocks: [
        { t: "items", items: [{ w: "True: stand up!", o: "1F9CD" }, { w: "False: sit down!", o: "1FA91" }] },
        { t: "say", lines: ["A monkey can climb trees.", "A hippo lives in the mountains.", "A zebra can run fast.", "A giraffe can fly.", "A crocodile lives in the river.", "A lion usually sleeps a lot in the day."] },
        { t: "tip", text: "False? Fix it! A hippo lives in the river." },
      ] },
      { title: "Listen and Choose", kind: "listening", mins: 6, how: "Click Listen. Which animal is it?", es: "Comprensión auditiva: escuchan dos pistas y eligen el animal.", blocks: [
        { t: "widget", id: "listenE" },
      ] },
      { title: "Animal Match", kind: "game", mins: 6, how: "Click an animal. Then click what it can do.", es: "Relacionan cada animal con lo que puede hacer (It can…) y lo dicen en voz alta.", blocks: [
        { t: "widget", id: "canMatch" },
        { t: "say", lines: ["A monkey can jump from tree to tree."] },
      ] },
      { title: "Photo Detective", kind: "reading", mins: 6, how: "Look at the photo. What's it doing?", es: "Leen las opciones y eligen qué hace el animal en la foto (It's …ing).", blocks: [
        { t: "widget", id: "photoQuiz" },
      ] },
      { title: "Safari Spy", kind: "game", mins: 7, how: "Listen to the clues. Find the animal. Say its symbol!", es: "Da dos pistas (It lives in… / It can…); dicen el animal y su símbolo: star, circle, triangle, square o diamond.", blocks: [
        { t: "widget", id: "safariScene" },
        { t: "steps", items: ["The teacher gives two clues.", "Find the animal in the picture.", "Say the animal and its symbol."] },
        { t: "say", lines: ["It's the zebra! It's the circle!"] },
      ] },
      { title: "Animal Chant", kind: "speaking", mins: 5, how: "Clap and say the chant. Then change the animal!", es: "Canto con palmas; luego cambian el animal, el hábitat y la acción.", blocks: [
        { t: "say", lines: ["Lion, lion, where do you live?", "I live in the savanna, the savanna, the savanna!", "Monkey, monkey, what can you do?", "I can climb, I can climb, I can climb trees!"] },
      ] },
    ],
    voyagers: [
      { title: "Animal Fact File", kind: "writing", mins: 8, how: "Write a fact file. Don't write the name! Your partner guesses.", es: "Escriben la ficha sin el nombre del animal; la leen y el compañero adivina.", blocks: [
        { t: "form", title: "Fact file", fields: ["It lives in:", "It can:", "It usually:", "In the photo, it's:", "A fun fact:", "The animal is: (secret!)"] },
        { t: "say", lines: ["It lives in… It can…", "It usually… Right now, it's …ing."] },
      ] },
      { title: "Ten Questions", kind: "speaking", mins: 8, how: "Think of an animal. The class asks yes/no questions. Only ten!", es: "Solo preguntas de sí/no (Does it…? Can it…? Is it…?). Cuenten las preguntas en voz alta.", blocks: [
        { t: "ask", lines: ["Does it live in the river?", "Can it climb trees?", "Does it usually eat grass?", "Is it bigger than a zebra?"] },
        { t: "say", lines: ["Yes, it does. / No, it doesn't.", "Yes, it can. / No, it can't.", "Is it a…?"] },
        { t: "tip", text: "Count the questions: one, two, three…" },
      ] },
      { title: "Bigger, Faster, Taller", kind: "speaking", mins: 7, how: "Spin the wheel. Compare the two animals in two sentences.", es: "Comparativos (-er than), como en el levelUp. Acepta opiniones si dan una razón.", blocks: [
        { t: "widget", id: "compareWheel" },
        { t: "words", items: [{ w: "taller", o: "1F992" }, { w: "bigger", o: "1F418" }, { w: "faster", o: "1F4A8" }, { w: "smaller", o: "1F401" }] },
        { t: "say", lines: ["A giraffe is taller than an elephant.", "A… is bigger / smaller / faster than a…", "A… can…, but a… can't."] },
      ] },
      { title: "Rules and Reasons", kind: "reading", mins: 6, how: "Match each safari rule with its reason.", es: "Relacionan regla y razón; luego dicen la regla completa con because.", blocks: [
        { t: "widget", id: "rulesMatch" },
        { t: "say", lines: ["We need to be quiet because noise scares the animals."] },
      ] },
      { title: "Habitat Memory", kind: "game", mins: 6, how: "Find the habitat and its name. Then say an animal that lives there.", es: "Al encontrar un par, nombran un animal que vive allí (Hippos live in the river).", blocks: [
        { t: "widget", id: "habitatMemory" },
        { t: "say", lines: ["A2 and C4! The river.", "Hippos and crocodiles live in the river."] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct?", es: "Corrección de los errores típicos de la clase: -s, can + verbo, is + -ing y el orden de la pregunta.", blocks: [
        { t: "widget", id: "errorQuiz" },
      ] },
      { title: "Wildlife Reporter", kind: "speaking", mins: 8, how: "You are on TV! Choose a photo and report live from Kenya.", es: "Hacen de reporteros de TV frente a la cámara, 30 segundos cada uno; la clase hace una pregunta.", blocks: [
        { t: "photos", items: [
          { img: "c08-cover.jpg", caption: "Amboseli National Park" },
          { img: "c08-lion.jpg", caption: "Maasai Mara" },
          { img: "c08-hyrax.jpg", caption: "Mount Kenya" },
        ] },
        { t: "say", lines: ["Hello! I'm in… Look! There's a…", "It's …ing right now.", "It usually… It can…"] },
        { t: "ask", lines: ["Class: ask the reporter one question."] },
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
      title: "Secret Animals",
      blocks: [
        { t: "steps", items: [
          "Open your card. You have two secret animals.",
          "Give clues for animal 1. Don't say the name!",
          "Your partner asks one question.",
          "Then your partner guesses: Is it a…?",
          "Swap. Then do animal 2.",
        ] },
        { t: "items", title: "Animals of Kenya", items: [
          { w: "lion", img: "c08-lion.jpg" }, { w: "elephant", img: "c08-elephant.jpg" }, { w: "giraffe", img: "c08-giraffe.jpg" },
          { w: "zebra", img: "c08-zebra.jpg" }, { w: "hippo", img: "c08-hippo.jpg" }, { w: "crocodile", img: "c08-crocodile.jpg" },
          { w: "monkey", img: "c08-monkey.jpg" }, { w: "hyrax", img: "c08-hyrax.jpg" },
        ] },
        { t: "ask", lines: ["Can it…?", "Is it…?", "Is it a…?"] },
        { t: "secret", label: "Answers: the secret animals (open at the end)", items: [
          { w: "Card A: hippo", img: "c08-hippo.jpg" }, { w: "Card A: giraffe", img: "c08-giraffe.jpg" },
          { w: "Card B: elephant", img: "c08-elephant.jpg" }, { w: "Card B: monkey", img: "c08-monkey.jpg" },
          { w: "Card C: zebra", img: "c08-zebra.jpg" }, { w: "Card C: crocodile", img: "c08-crocodile.jpg" },
          { w: "Card D: lion", img: "c08-lion.jpg" }, { w: "Card D: hyrax", img: "c08-hyrax.jpg" },
        ] },
      ],
      cards: ["a", "b", "c", "d"],
      done: "Your partner guesses your two animals from your clues.",
    },
    voyagers: {
      title: "Respectful Safari",
      blocks: [
        { t: "steps", items: [
          "Make groups of three: Animal Expert, Habitat Expert, Ranger.",
          "The Animal Expert describes an animal. Don't say the name!",
          "The Habitat Expert says where it lives.",
          "The Ranger checks the rules and the time.",
          "Plan three stops. Choose one animal for each stop.",
          "Change roles at every stop.",
        ] },
        { t: "tip", text: "A respectful safari: quiet, far from the animals, no food for them." },
        { t: "secret", label: "Answers: who lives where? (open at the end)", items: [
          { w: "Savanna: lion, giraffe, zebra, elephant", img: "c09-savanna.jpg" },
          { w: "River: hippo, crocodile", img: "c08-river.jpg" },
          { w: "Forest: monkey, elephant", img: "c08-forest.jpg" },
          { w: "Mountain: hyrax", img: "c08-mountain.jpg" },
        ] },
      ],
      cards: ["animals", "habitats", "ranger"],
      done: "Your team presents three stops, three animals and one safari rule.",
    },
  },

  levelUp: [
    "Ask for clarification: Sorry, where does it live?",
    "Compare: A giraffe is taller than an elephant.",
    "Explain: We need to be quiet because…",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Give three clues about one animal. The class guesses." },
      { t: "say", lines: ["It lives in…", "It can…", "It usually…"] },
      { t: "ask", lines: ["Class, guess: Is it a…?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Rangers, present your safari route." },
      { t: "say", lines: ["First, we go to the… in the morning.", "We can see… It usually…", "We need to… because…"] },
      { t: "ask", lines: ["Class: Is it a respectful route? Ask one question."] },
    ] },
  },

  close: {
    can: "I can describe an animal and say where it lives.",
    recap: ["It lives in…", "It usually…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Animal Watcher A", blocks: [
        { t: "text", text: "You have two secret animals. Don't say the names!" },
        { t: "items", items: [{ w: "Animal 1: hippo", img: "c08-hippo.jpg" }, { w: "Animal 2: giraffe", img: "c08-giraffe.jpg" }] },
        { t: "facts", title: "Animal 1", rows: [["It lives in", "the river", "1F30A"], ["It can", "stay under the water", "1F4A7"], ["Now it's", "walking out of the river", "1F6B6"], ["It usually", "sleeps in the water in the day", "1F4A4"]] },
        { t: "facts", title: "Animal 2", rows: [["It lives in", "the savanna", "1F3DE"], ["It can", "eat leaves from tall trees", "1F33F"], ["Now it's", "walking in the tall grass", "1F6B6"], ["It usually", "lives with other animals like it", "1F46A"]] },
        { t: "say", lines: ["It lives in…", "It can…", "It's …ing."] },
        { t: "ask", lines: ["Can it…?", "Is it a…?"] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Add a clue: It usually…", "Answer a question: What color is it?"] },
      ] },
      { id: "b", role: "Animal Watcher B", blocks: [
        { t: "text", text: "You have two secret animals. Don't say the names!" },
        { t: "items", items: [{ w: "Animal 1: elephant", img: "c08-elephant.jpg" }, { w: "Animal 2: monkey", img: "c08-monkey.jpg" }] },
        { t: "facts", title: "Animal 1", rows: [["It lives in", "the savanna and the forest", "1F3DE"], ["It can", "drink with its long nose", "1F4A7"], ["Now it's", "walking with its family", "1F6B6"], ["It usually", "eats grass and leaves all day", "1F33F"]] },
        { t: "facts", title: "Animal 2", rows: [["It lives in", "the forest", "1F333"], ["It can", "jump from tree to tree", "1F9D7"], ["Now it's", "sitting in a tree", "1F333"], ["It usually", "eats leaves", "1F33F"]] },
        { t: "say", lines: ["It lives in…", "It can…", "It's …ing."] },
        { t: "ask", lines: ["Can it…?", "Is it a…?"] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Add a clue: It usually…", "Answer a question: What color is it?"] },
      ] },
      { id: "c", role: "Animal Watcher C", blocks: [
        { t: "text", text: "You have two secret animals. Don't say the names!" },
        { t: "items", items: [{ w: "Animal 1: zebra", img: "c08-zebra.jpg" }, { w: "Animal 2: crocodile", img: "c08-crocodile.jpg" }] },
        { t: "facts", title: "Animal 1", rows: [["It lives in", "the savanna", "1F3DE"], ["It can", "run fast", "1F3C3"], ["Now it's", "looking at you!", "1F440"], ["It usually", "lives in big groups", "1F46A"]] },
        { t: "facts", title: "Animal 2", rows: [["It lives in", "the river", "1F30A"], ["It can", "swim very well", "1F3CA"], ["Now it's", "resting in the sun", "2600"], ["It usually", "opens its mouth to get cool", "1F4A7"]] },
        { t: "say", lines: ["It lives in…", "It can…", "It's …ing."] },
        { t: "ask", lines: ["Can it…?", "Is it a…?"] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Add a clue: It usually…", "Answer a question: What color is it?"] },
      ] },
      { id: "d", role: "Animal Watcher D", blocks: [
        { t: "text", text: "You have two secret animals. Don't say the names!" },
        { t: "items", items: [{ w: "Animal 1: lion", img: "c08-lion.jpg" }, { w: "Animal 2: hyrax", img: "c08-hyrax.jpg" }] },
        { t: "facts", title: "Animal 1", rows: [["It lives in", "the savanna", "1F3DE"], ["It can", "run very fast", "1F3C3"], ["Now it's", "lying in the grass", "1F33F"], ["It usually", "sleeps a lot in the day", "1F4A4"]] },
        { t: "facts", title: "Animal 2", rows: [["It lives in", "the mountains", "26F0"], ["It can", "climb rocks", "1F9D7"], ["Now it's", "sitting on a rock", "2600"], ["It usually", "lives in small groups", "1F46A"]] },
        { t: "say", lines: ["It lives in…", "It can…", "It's …ing."] },
        { t: "ask", lines: ["Can it…?", "Is it a…?"] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Add a clue: It usually…", "Answer a question: What color is it?"] },
      ] },
    ],
    voyagers: [
      { id: "animals", role: "Animal Expert", blocks: [
        { t: "text", text: "You know the animals. You don't know where they live!" },
        { t: "items", items: [
          { w: "lion", img: "c08-lion.jpg", note: "It's lying in the grass." },
          { w: "elephant", img: "c08-elephant.jpg", note: "It's walking with its family." },
          { w: "giraffe", img: "c08-giraffe.jpg", note: "It's walking in the grass." },
          { w: "zebra", img: "c08-zebra.jpg", note: "It's looking at you." },
          { w: "hippo", img: "c08-hippo.jpg", note: "It's walking out of the water." },
          { w: "crocodile", img: "c08-crocodile.jpg", note: "It's resting in the sun." },
          { w: "monkey", img: "c08-monkey.jpg", note: "It's sitting in a tree." },
          { w: "hyrax", img: "c08-hyrax.jpg", note: "It's sitting on a rock." },
        ] },
        { t: "table", head: ["Animal", "It can…", "It usually…"], rows: [
          ["lion", "run very fast", "sleeps in the afternoon"],
          ["elephant", "drink with its long nose", "walks with its family"],
          ["giraffe", "eat leaves from tall trees", "eats in the morning and evening"],
          ["zebra", "run fast", "lives in big groups"],
          ["hippo", "stay under the water", "sleeps in the water in the day and eats grass at night"],
          ["crocodile", "swim very well", "rests in the sun in the morning"],
          ["monkey", "jump from tree to tree", "eats leaves high in the trees"],
          ["hyrax", "climb rocks", "sits in the sun in the morning"],
        ] },
        { t: "say", lines: ["It can…", "It usually…", "In the photo, it's …ing."] },
        { t: "levelup", lines: ["Compare: A giraffe is taller than an elephant."] },
      ] },
      { id: "habitats", role: "Habitat Expert", blocks: [
        { t: "text", text: "You know the habitats. You don't know the animals!" },
        { t: "items", items: [
          { w: "savanna", img: "c09-savanna.jpg" }, { w: "river", img: "c08-river.jpg" },
          { w: "forest", img: "c08-forest.jpg" }, { w: "mountain", img: "c08-mountain.jpg" },
        ] },
        { t: "table", head: ["Habitat", "What is it like?", "Who lives here?"], rows: [
          ["savanna", "big and dry, with tall grass", "animals that eat grass; a very tall animal; a big cat"],
          ["river", "brown water and mud", "a big animal that sleeps in the water; an animal with many teeth"],
          ["forest", "many tall trees, green and cool", "an animal that jumps in the trees; a very big gray animal"],
          ["mountain", "rocks; cold at night", "a small animal that sits on rocks"],
        ] },
        { t: "say", lines: ["It lives in the…", "In the river, there's an animal that…"] },
        { t: "levelup", lines: ["Ask: Can it swim? Then it lives in the…"] },
      ] },
      { id: "ranger", role: "Ranger", blocks: [
        { t: "text", text: "You plan the safari. You know the rules and the time!" },
        { t: "facts", title: "Safari rules", rows: [
          ["Stay", "in the jeep", "1F699"],
          ["Be", "quiet", "1F92B"],
          ["Stay", "far from the animals", "1F4CF"],
          ["Don't", "feed the animals", "1F6AB"],
          ["Don't", "wake up sleeping animals", "1F4A4"],
        ] },
        { t: "facts", title: "Time", rows: [
          ["We have", "time for three habitats", "23F3"],
          ["Morning", "many animals eat and walk", "1F305"],
          ["Afternoon", "it's hot; many animals sleep", "2600"],
          ["Evening", "many animals go to the water", "1F307"],
        ] },
        { t: "form", title: "Our safari route", fields: ["Morning: the… We can see…", "Afternoon: the… We can see…", "Evening: the… We can see…", "Our rule: We need to… because…"] },
        { t: "say", lines: ["Let's go to the… in the morning because…", "We need to be quiet because…"] },
        { t: "levelup", lines: ["Explain: We don't go to… in the afternoon because…"] },
      ] },
    ],
  },

  print: [
    { title: "My animal card", blocks: [
      { t: "form", title: "Animal card", fields: ["My animal:", "It lives in:", "It can:", "It usually:"] },
      { t: "draw", label: "Draw your animal in its home" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    actions: { type: "draw", label: "Action card", cards: [
      { w: "It's sleeping.", o: "1F4A4" },
      { w: "It's eating.", o: "1F33F" },
      { w: "It's running.", o: "1F3C3" },
      { w: "It's swimming.", o: "1F3CA" },
      { w: "It's drinking.", o: "1F4A7" },
      { w: "It's climbing.", o: "1F9D7" },
      { w: "It's walking.", o: "1F6B6" },
    ] },

    /* Warm-up */
    animalReveal: { type: "reveal", title: "Mystery animal", items: [
      { w: "a lion", img: "c08-lion.jpg" }, { w: "an elephant", img: "c08-elephant.jpg" }, { w: "a giraffe", img: "c08-giraffe.jpg" },
      { w: "a zebra", img: "c08-zebra.jpg" }, { w: "a hippo", img: "c08-hippo.jpg" }, { w: "a crocodile", img: "c08-crocodile.jpg" },
      { w: "a monkey", img: "c08-monkey.jpg" }, { w: "a hyrax", img: "c08-hyrax.jpg" },
    ] },
    oddAnimal: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one doesn't live in the river?", options: ["hippo", "crocodile", "giraffe"], a: 2 },
      { q: "Which one can't climb trees?", options: ["monkey", "leopard", "hippo"], a: 2 },
      { q: "Which one usually lives in the forest?", options: ["monkey", "zebra", "lion"], a: 0 },
      { q: "Which one can swim very well?", options: ["giraffe", "crocodile", "hyrax"], a: 1 },
      { q: "Which one is NOT a habitat?", options: ["river", "forest", "mountain", "elephant"], a: 3 },
    ] },
    ratherWheel: { type: "wheel", title: "Would you rather…?", items: [
      { w: "Be a lion or an elephant?", o: "1F981" }, { w: "Be a giraffe or a zebra?", o: "1F992" },
      { w: "Be a hippo or a crocodile?", o: "1F99B" }, { w: "Be a monkey or a hyrax?", o: "1F412" },
      { w: "Live in a river or a forest?", o: "1F30A" }, { w: "Run fast or swim well?", o: "1F3C3" },
      { w: "Climb trees or climb rocks?", o: "1F9D7" }, { w: "Sleep all day or eat all day?", o: "1F4A4" },
    ] },

    /* Language Focus checks */
    checkE: { type: "quiz", title: "Quick check", items: [
      { img: "c08-hippo.jpg", q: "Where does it live?", options: ["It lives in the river.", "It lives in a tree.", "It lives in the mountains."], a: 0 },
      { img: "c08-monkey.jpg", q: "What can it do?", options: ["It can climb trees.", "It can swim very well.", "It can fly."], a: 0 },
      { img: "c08-lion.jpg", q: "What's it doing?", options: ["It's lying in the grass.", "It's swimming in the river.", "It's climbing a tree."], a: 0 },
      { q: "Choose the right one.", options: ["It live in the savanna.", "It lives in the savanna.", "It living in the savanna."], a: 1 },
      { q: "Choose the right one.", options: ["It can runs fast.", "It can running fast.", "It can run fast."], a: 2 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "It lives in the river.",
      "It can climb trees.",
      "It's eating grass.",
      "It usually sleeps in the day.",
      "Is it a zebra?",
    ] },
    checkV: { type: "quiz", title: "Quick check", items: [
      { q: "A hippo ___ in the river.", options: ["lives", "live", "living"], a: 0 },
      { img: "c08-crocodile.jpg", q: "Look! The crocodile ___ in the sun.", options: ["is resting", "rests", "rest"], a: 0 },
      { q: "A lion usually ___ a lot in the day.", options: ["sleeps", "sleep", "is sleep"], a: 0 },
      { q: "___ it climb trees?", options: ["Can", "Is", "Does"], a: 0 },
      { q: "Where ___ it live?", options: ["does", "is", "do"], a: 0 },
      { q: "It usually eats grass. But look! Now…", options: ["it's drinking water.", "it drink water.", "it drinking water."], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "Where does the hippo live?",
      "The giraffe is eating leaves now.",
      "Does it usually live in big groups?",
      "The monkey usually eats leaves high in the trees.",
      "Can the crocodile swim very well?",
    ] },

    /* Practice */
    animalMemory: { type: "memory", pairs: [
      { w: "lion", img: "c08-lion.jpg" }, { w: "elephant", img: "c08-elephant.jpg" }, { w: "giraffe", img: "c08-giraffe.jpg" },
      { w: "zebra", img: "c08-zebra.jpg" }, { w: "hippo", img: "c08-hippo.jpg" }, { w: "crocodile", img: "c08-crocodile.jpg" },
      { w: "monkey", img: "c08-monkey.jpg" }, { w: "hyrax", img: "c08-hyrax.jpg" },
    ] },
    homeSort: { type: "sort", groups: [{ w: "savanna", o: "1F3DE" }, { w: "river", o: "1F30A" }, { w: "forest", o: "1F333" }], items: [
      { w: "lion", o: "1F981", g: 0 }, { w: "zebra", o: "1F993", g: 0 }, { w: "giraffe", o: "1F992", g: 0 }, { w: "rhino", o: "1F98F", g: 0 },
      { w: "hippo", o: "1F99B", g: 1 }, { w: "crocodile", o: "1F40A", g: 1 }, { w: "fish", o: "1F41F", g: 1 },
      { w: "monkey", o: "1F412", g: 2 }, { w: "parrot", o: "1F99C", g: 2 }, { w: "butterfly", o: "1F98B", g: 2 },
    ] },
    bingo: { type: "bingo", title: "Safari Bingo", items: [
      { w: "lion", o: "1F981" }, { w: "elephant", o: "1F418" }, { w: "giraffe", o: "1F992" }, { w: "zebra", o: "1F993" },
      { w: "hippo", o: "1F99B" }, { w: "crocodile", o: "1F40A" }, { w: "monkey", o: "1F412" }, { w: "hyrax", img: "c08-hyrax.jpg" },
      { w: "rhino", o: "1F98F" }, { w: "leopard", o: "1F406" }, { w: "flamingo", o: "1F9A9" }, { w: "snake", o: "1F40D" },
      { w: "parrot", o: "1F99C" }, { w: "butterfly", o: "1F98B" }, { w: "camel", o: "1F42A" }, { w: "frog", o: "1F438" },
    ] },
    nowSort: { type: "sort", groups: [{ w: "Now", o: "1F440" }, { w: "Every day", o: "1F4C5" }], items: [
      { w: "Look! It's drinking water.", o: "1F4A7", g: 0 },
      { w: "It's walking with its family.", o: "1F418", g: 0 },
      { w: "It's lying in the grass.", o: "1F981", g: 0 },
      { w: "It's swimming in the river.", o: "1F40A", g: 0 },
      { w: "It usually sleeps in the water in the day.", o: "1F99B", g: 1 },
      { w: "It usually lives in big groups.", o: "1F993", g: 1 },
      { w: "It eats leaves from tall trees.", o: "1F992", g: 1 },
      { w: "It usually sits on rocks in the morning.", img: "c08-hyrax.jpg", g: 1 },
    ] },
    beWheel: { type: "wheel", title: "You are a…", items: [
      { w: "lion", o: "1F981" }, { w: "elephant", o: "1F418" }, { w: "giraffe", o: "1F992" }, { w: "zebra", o: "1F993" },
      { w: "hippo", o: "1F99B" }, { w: "crocodile", o: "1F40A" }, { w: "monkey", o: "1F412" }, { w: "hyrax" },
    ] },

    /* Extras */
    listenE: { type: "quiz", title: "Listen and choose", items: [
      { say: "It lives in the river. It's very big.", options: [{ w: "hippo", img: "c08-hippo.jpg" }, { w: "giraffe", img: "c08-giraffe.jpg" }, { w: "monkey", img: "c08-monkey.jpg" }], a: 0 },
      { say: "It lives in the forest. It can jump from tree to tree.", options: [{ w: "zebra", img: "c08-zebra.jpg" }, { w: "monkey", img: "c08-monkey.jpg" }, { w: "crocodile", img: "c08-crocodile.jpg" }], a: 1 },
      { say: "It's very tall. It eats leaves from tall trees.", options: [{ w: "lion", img: "c08-lion.jpg" }, { w: "hyrax", img: "c08-hyrax.jpg" }, { w: "giraffe", img: "c08-giraffe.jpg" }], a: 2 },
      { say: "It's black and white. It can run fast.", options: [{ w: "zebra", img: "c08-zebra.jpg" }, { w: "hippo", img: "c08-hippo.jpg" }, { w: "elephant", img: "c08-elephant.jpg" }], a: 0 },
      { say: "It's small. It lives in the mountains. It can climb rocks.", options: [{ w: "elephant", img: "c08-elephant.jpg" }, { w: "hyrax", img: "c08-hyrax.jpg" }, { w: "crocodile", img: "c08-crocodile.jpg" }], a: 1 },
    ] },
    canMatch: { type: "match", pairs: [
      { img: "c08-monkey.jpg", w: "It can jump from tree to tree." },
      { img: "c08-giraffe.jpg", w: "It can eat leaves from tall trees." },
      { img: "c08-elephant.jpg", w: "It can drink with its long nose." },
      { img: "c08-crocodile.jpg", w: "It can swim very well." },
      { img: "c08-zebra.jpg", w: "It can run fast." },
      { img: "c08-hyrax.jpg", w: "It can climb rocks." },
    ] },
    photoQuiz: { type: "quiz", title: "Photo detective", items: [
      { img: "c08-elephant.jpg", q: "What's it doing?", options: ["It's walking with its family.", "It's climbing a tree.", "It's sleeping in the water."], a: 0 },
      { img: "c08-hippo.jpg", q: "What's it doing?", options: ["It's walking out of the water.", "It's sitting in a tree.", "It's running fast."], a: 0 },
      { img: "c08-monkey.jpg", q: "What's it doing?", options: ["It's swimming.", "It's sitting in a tree.", "It's eating grass."], a: 1 },
      { img: "c08-crocodile.jpg", q: "What's it doing?", options: ["It's climbing rocks.", "It's eating leaves.", "It's resting in the sun."], a: 2 },
      { img: "c08-hyrax.jpg", q: "What's it doing?", options: ["It's sitting on a rock.", "It's swimming in the river.", "It's walking with its family."], a: 0 },
    ] },
    safariScene: { type: "scene", bg: "c09-savanna.jpg", items: [
      { o: "1F981", x: 12, y: 82, s: 15, sym: "★" },
      { o: "1F993", x: 31, y: 83, s: 15, sym: "●" },
      { o: "1F992", x: 50, y: 74, s: 15, sym: "▲" },
      { o: "1F418", x: 70, y: 81, s: 18, sym: "■" },
      { o: "1F98F", x: 89, y: 83, s: 15, sym: "◆" },
    ] },

    /* Extras: Voyagers */
    compareWheel: { type: "wheel", title: "Compare them!", items: [
      { w: "giraffe · elephant", o: "1F992" }, { w: "zebra · lion", o: "1F993" }, { w: "hippo · crocodile", o: "1F99B" },
      { w: "monkey · hyrax", o: "1F412" }, { w: "elephant · hippo", o: "1F418" }, { w: "lion · monkey", o: "1F981" },
      { w: "crocodile · zebra", o: "1F40A" }, { w: "giraffe · hyrax", o: "1F992" },
    ] },
    rulesMatch: { type: "match", pairs: [
      { o: "1F92B", w: "Be quiet. Noise scares the animals." },
      { o: "1F699", w: "Stay in the jeep. It's safe." },
      { o: "1F6AB", w: "Don't feed the animals. Our food is bad for them." },
      { o: "1F4A4", w: "Don't wake them up. They need to rest." },
      { o: "1F4CF", w: "Stay far away. Wild animals need space." },
      { o: "1F6AF", w: "Take your trash with you. This is their home." },
    ] },
    habitatMemory: { type: "memory", pairs: [
      { w: "savanna", img: "c09-savanna.jpg" }, { w: "river", img: "c08-river.jpg" }, { w: "forest", img: "c08-forest.jpg" },
      { w: "mountain", img: "c08-mountain.jpg" }, { w: "desert", o: "1F3DC" }, { w: "beach", o: "1F3D6" },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["It live in the river.", "It lives in the river.", "It living in the river."], a: 1 },
      { q: "Which sentence is correct?", options: ["It can runs fast.", "It cans run fast.", "It can run fast."], a: 2 },
      { q: "Which sentence is correct?", options: ["Look! It's eating grass.", "Look! It's eat grass.", "Look! It eating grass."], a: 0 },
      { q: "Which sentence is correct?", options: ["Lives in the forest.", "It lives in the forest."], a: 1 },
      { q: "Which sentence is correct?", options: ["Usually it sleep in the day.", "It usually sleeps in the day.", "It sleeps usually in the day."], a: 1 },
      { q: "Which question is correct?", options: ["Where it lives?", "Where does it lives?", "Where does it live?"], a: 2 },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "1F412", q: "A monkey can…", options: ["climb trees.", "fly.", "swim in the sea."], a: 0 },
      { o: "1F992", q: "Where does a giraffe live?", options: ["It lives in the savanna.", "It lives in the river.", "It lives in the sea."], a: 0 },
      { o: "1F4A4", q: "Look! The lion…", options: ["is sleeping.", "sleeping.", "is sleep."], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "A crocodile ___ very well.", options: ["swims", "swim", "swimming"], a: 0 },
      { q: "Look! The zebra ___ at us.", options: ["is looking", "looks", "look"], a: 0 },
      { q: "___ it usually sleep in the day?", options: ["Does", "Is", "Do"], a: 0 },
    ] },
  },

  guide: {
    prep: "Ten listos en el chat los enlaces de las tarjetas. Repasa los ocho animales y los cuatro hábitats. El hyrax (damán) es un animal pequeño de las rocas del monte Kenia: preséntalo con la foto antes de la misión.",
    phases: {
      boarding: "Pregunta por su animal favorito. Acepta una palabra y devuélvela en frase completa: «Your favorite animal is the elephant!». Muestra la foto de la familia de elefantes.",
      warmup: {
        explorers: "Who Can Do It?: saca una tarjeta de acción y pide que digan qué animal puede hacerlo («A monkey can climb!»). Animal Moves: di la orden y todos imitan al animal frente a la cámara; al decir «Freeze!» pregunta a uno «What are you doing?». Cierra con Mystery Animal.",
        voyagers: "Mystery Animal con una razón («I think it's a zebra because I can see black and white»). Odd One Out: eligen la palabra distinta y explican con because. Would You Rather?: gira la ruleta y pide dos o tres respuestas con it can / it usually.",
      },
      focus: {
        explorers: "Máximo 4 minutos de explicación: «It lives in / It can» con gestos (señalar un lugar, imitar la acción) y luego «It's …ing» mirando una foto. Repitan a coro los nombres de los animales marcando la sílaba fuerte. Los dos ejercicios se hacen juntos: un niño elige y la clase dice si está bien.",
        voyagers: "Tres reglas cortas: -s en las costumbres (It lives, It usually sleeps), -ing para lo que pasa ahora en la foto, y preguntas con Can it / Does it. Contrasta con una foto: «It usually eats grass, but now it's drinking». Practiquen la -s final en voz alta. Ejercicios en voz alta.",
      },
      explore: "Comparte los cuatro hábitats de Kenia: sabana (Amboseli), río, bosque y montaña. Pide que comparen: «Where is it hot? Where is it cold?». Anticipa: «Which animals live here?».",
      prepare: "Modela el diálogo con el audio. Practica las cuatro estructuras con gestos: «It lives in…», «It can…», «It's …ing» (lo que hace en la foto) e «It usually…» (lo que hace normalmente). Haz las preguntas de control.",
      practice: {
        explorers: "Guess My Animal: en parejas, uno elige un animal de la galería y da una pista; el otro hace una pregunta y adivina (rondas de 3 minutos). Animal Memory y Where Does It Live? se juegan en la pantalla compartida: los niños dicen la carta o el animal y tú haces clic. Safari Bingo: pega el enlace del cartón en el chat. (Las tarjetas de acción pasaron al warm-up.)",
        voyagers: "Four Clues: parejas con cuatro pistas (lives, can, is …ing, usually) y una pregunta antes de adivinar; cambian de animal en cada ronda. Now or Usually? juntos en pantalla. Animal Interview: uno es el animal y responde en primera persona (I live in…, I usually eat…). Safari Bingo: al marcar, dicen una pista del animal.",
      },
      mission: {
        explorers: "Envía las tarjetas A, B, C y D. Cada niño tiene dos animales secretos con pistas. Da pistas sin decir el nombre; el compañero pregunta una vez y adivina usando la galería en pantalla. Al final abre «Answers» para revisar juntos.",
        voyagers: "Tríos: experto en animales (habilidades y costumbres, sin hábitat), experto en hábitats (paisajes y pistas, sin nombres) y guardaparques (reglas y horarios). Cruzan la información para saber dónde vive cada animal y planifican tres paradas respetuosas: mañana, tarde y noche. Rotan el rol en cada parada. Al final abre «Answers».",
      },
      share: "Explorers: cada niño da tres pistas y la clase adivina. Voyagers: el guardaparques presenta la ruta con un animal por parada y una regla con «because». Valida con una frase concreta: «Diste tres pistas claras y explicaste la regla».",
      close: "Retoma «It lives in…» e «It usually…» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«It live in the river» → «It lives in the river» (-s en tercera persona).",
      "«It can runs» → «It can run».",
      "«It's eat grass» → «It's eating grass».",
      "«Lives in the forest» → «It lives in the forest» (el sujeto es obligatorio).",
      "«Usually it sleep» → «It usually sleeps».",
    ],
    noPortal: "Muestra la galería de animales y los hábitats en diapositivas. Envía por chat privado a cada niño sus dos animales secretos con las pistas. En voyagers, envía a cada rol su tabla por chat.",
    focusEs: [
      "Explorers: enseña «It lives in…» e «It can…» como bloques fijos. No hace falta hablar de la tercera persona: basta con que oigan y repitan la -s de lives. Después de can, la acción va sin -s (It can run).",
      "La diferencia entre «It's eating» e «It usually eats» se explica con la foto: lo que vemos AHORA lleva -ing; lo que hace siempre o normalmente lleva usually y -s. Un gesto ayuda: señalar la foto para el ahora y dibujar un círculo en el aire (todos los días) para usually.",
      "Voyagers: en las preguntas se usa does y el verbo vuelve a la forma base: Where does it live? (no «Where does it lives?» ni «Where it lives?»). Las respuestas cortas son Yes, it does / No, it doesn't y Yes, it can / No, it can't.",
      "Error típico: omitir el sujeto («Lives in the river») o la -s («It live in…»). Corrige sin detener la actividad: repite la frase bien, con énfasis en lo que faltaba («Ah, IT liveS in the river!»), y sigue.",
    ],
    extras: "Safari Spy y True or False? sirven como pausa activa de 5 minutos. Para Safari Spy, pistas sugeridas: lion (It usually sleeps in the day. It's a big cat.), zebra (It's black and white. It can run fast.), giraffe (It's very tall.), elephant (It can drink with its long nose.), rhino (It has a horn on its nose.). Wildlife Reporter funciona bien antes del cierre.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c08-cover.jpg", {"title":"Amboseli Park - Kilimanjaro elephant","author":"Lafleursauvage","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Amboseli_Park_-_Kilimanjaro_elephant.jpg"});
SK.photo("c08-elephant.jpg", {"title":"African Bush Elephants, Amboseli National Park (32312286377)","author":"Ray in Manila","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:African_Bush_Elephants,_Amboseli_National_Park_(32312286377).jpg"});
SK.photo("c08-giraffe.jpg", {"title":"Three giraffes 01","author":"Byrdyak","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Three_giraffes_01.jpg"});
SK.photo("c08-zebra.jpg", {"title":"Three zebras in Masai Mara National Park, Kenya","author":"Volodymyr Burdiak","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Three_zebras_in_Masai_Mara_National_Park,_Kenya.jpg"});
SK.photo("c08-hippo.jpg", {"title":"Hipopótamo (Hippopotamus amphibius), reserva natural Masái Mara, Kenia, 2024-05-20, DD 74","author":"Diego Delso","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Hipop%C3%B3tamo_(Hippopotamus_amphibius),_reserva_natural_Mas%C3%A1i_Mara,_Kenia,_2024-05-20,_DD_74.jpg"});
SK.photo("c08-crocodile.jpg", {"title":"Kenyan crocodile (Crocodylus niloticus pauciscutatus)","author":"Charles J. Sharp","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Kenyan_crocodile_(Crocodylus_niloticus_pauciscutatus).jpg"});
SK.photo("c08-lion.jpg", {"title":"Male lion resting Maasai Mara Kenya","author":"Smtunli","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Male_lion_resting_Maasai_Mara_Kenya.jpg"});
SK.photo("c08-monkey.jpg", {"title":"Colobus guereza kikuyuensis 230529770","author":"Dan Harville","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Colobus_guereza_kikuyuensis_230529770.jpg"});
SK.photo("c08-river.jpg", {"title":"Mara River crossing 04","author":"Letherian3","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Mara_River_crossing_04.jpg"});
SK.photo("c08-forest.jpg", {"title":"KakamegaForest","author":"User:Doron","license":"CC BY-SA 3.0","licenseUrl":"http://creativecommons.org/licenses/by-sa/3.0/","source":"https://commons.wikimedia.org/wiki/File:KakamegaForest.jpg"});
SK.photo("c08-mountain.jpg", {"title":"Mount Kenya skyline","author":"John Spooner","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Mount_Kenya_skyline.jpg"});
SK.photo("c08-hyrax.jpg", {"title":"Cape Hyrax Mt Kenya 1","author":"Chris 73 / Wikimedia Commons","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Cape_Hyrax_Mt_Kenya_1.JPG"});
