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

  practice: {
    explorers: { blocks: [
      { t: "text", text: "Warm-up: the teacher draws an action card. Which animal can do it?" },
      { t: "widget", id: "actions" },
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
    ] },
    voyagers: { blocks: [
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
  },

  guide: {
    prep: "Ten listos en el chat los enlaces de las tarjetas. Repasa los ocho animales y los cuatro hábitats. El hyrax (damán) es un animal pequeño de las rocas del monte Kenia: preséntalo con la foto antes de la misión.",
    phases: {
      boarding: "Pregunta por su animal favorito. Acepta una palabra y devuélvela en frase completa: «Your favorite animal is the elephant!». Muestra la foto de la familia de elefantes.",
      explore: "Comparte los cuatro hábitats de Kenia: sabana (Amboseli), río, bosque y montaña. Pide que comparen: «Where is it hot? Where is it cold?». Anticipa: «Which animals live here?».",
      prepare: "Modela el diálogo con el audio. Practica las cuatro estructuras con gestos: «It lives in…», «It can…», «It's …ing» (lo que hace en la foto) e «It usually…» (lo que hace normalmente). Haz las preguntas de control.",
      practice: {
        explorers: "Calentamiento: saca una tarjeta de acción y pide que digan qué animal puede hacerlo («A monkey can climb!»). Luego, en parejas, uno elige un animal de la galería y da una pista; el otro hace una pregunta y adivina.",
        voyagers: "Parejas: cuatro pistas (lives, can, is …ing, usually) y una pregunta antes de adivinar. Cambian de animal en cada ronda.",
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
