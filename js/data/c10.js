/* Class 10 · Build a Bento · Module 4 Asia */
SK.mission({
  n: 10, module: 4,
  title: "Build a Bento",
  where: "Japan",
  goal: "Ask what people like and choose food for them.",
  goalEs: "Preguntar por preferencias y elegir qué preparar.",
  language: ["Do you like…?", "I'd like some…", "I'd prefer…", "What about…?"],
  cover: "c10-cover.jpg",

  boarding: {
    question: "Hello, travelers! What do you usually eat for lunch?",
    frames: ["I usually eat…", "I like…", "My favorite lunch is…"],
    img: "c10-onigiri.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c10-cover.jpg", caption: "A bento box from Japan" },
        { img: "c10-train-bento.jpg", caption: "A bento on a fast train in Japan" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "What food can you see? What colors?",
      "How many spaces are in the box?",
      "Would you like this lunch? Why?",
    ],
  },

  prepare: {
    model: [
      ["A", "Hi, Yuki! Do you like fish?"],
      ["B", "Yes, I do. I'd like some fish, please."],
      ["A", "Do you like tomatoes?"],
      ["B", "No, I don't. I'd prefer carrots."],
      ["A", "OK. What about rice balls?"],
      ["B", "Yes, please! I'd like two."],
    ],
    words: [
      { w: "bento box", o: "1F371" }, { w: "rice", o: "1F35A" }, { w: "rice ball", o: "1F359" },
      { w: "egg", o: "1F95A" }, { w: "fish", o: "1F41F" }, { w: "chicken", o: "1F357" },
      { w: "shrimp", o: "1F364" }, { w: "dumplings", o: "1F95F" }, { w: "broccoli", o: "1F966" },
      { w: "carrots", o: "1F955" }, { w: "tomatoes", o: "1F345" }, { w: "corn", o: "1F33D" },
      { w: "strawberries", o: "1F353" }, { w: "grapes", o: "1F347" },
    ],
    check: [
      "Do you choose your favorite food? (No! Your partner's.)",
      "What do you ask? (Do you like…?)",
      "How many likes do you find? (Two)",
    ],
  },

  practice: {
    explorers: { blocks: [
      { t: "table", title: "Who am I?", head: ["Food", "Ema", "Tomás", "Mia"], rows: [
        ["rice", "✓", "✓", "✗"],
        ["fish", "✓", "✗", "✓"],
        ["eggs", "✗", "✓", "✓"],
        ["carrots", "✓", "✗", "✗"],
        ["strawberries", "✗", "✓", "✓"],
      ] },
      { t: "steps", items: [
        "Partner A: choose Ema, Tomás or Mia. Don't say it!",
        "Partner B asks: Do you like…?",
        "Partner A answers: Yes, I do. / No, I don't.",
        "Partner B guesses: Are you Mia?",
        "Swap roles.",
      ] },
      { t: "ask", lines: ["Do you like fish?", "Are you…?"] },
      { t: "say", lines: ["Yes, I do.", "No, I don't."] },
      { t: "widget", id: "timer3" },
    ] },
    voyagers: { blocks: [
      { t: "steps", items: [
        "Work in pairs. Ask about four foods.",
        "Say no to one food. Use: I'd prefer…",
        "Ask one question about numbers: How many…?",
        "Swap roles.",
      ] },
      { t: "items", items: [
        { w: "rice ball", o: "1F359" }, { w: "fish", o: "1F41F" }, { w: "chicken", o: "1F357" },
        { w: "egg", o: "1F95A" }, { w: "broccoli", o: "1F966" }, { w: "strawberries", o: "1F353" },
      ] },
      { t: "ask", lines: ["Do you like…?", "How many… would you like?", "What about…?"] },
      { t: "say", lines: ["I'd like some…", "I'd prefer… because…"] },
      { t: "widget", id: "timer3" },
    ] },
  },

  mission: {
    explorers: {
      title: "Bento for a Friend",
      blocks: [
        { t: "steps", items: [
          "Open your card. You are a new person!",
          "Your partner asks: Do you like…?",
          "Find two things your partner likes.",
          "Make a bento for your partner. Draw it or point.",
          "Show it. Your partner says: Yes, thanks! or I'd prefer…",
          "Swap roles.",
        ] },
        { t: "items", title: "The bento shop", items: [
          { w: "rice", o: "1F35A" }, { w: "rice ball", o: "1F359" }, { w: "egg", o: "1F95A" },
          { w: "fish", o: "1F41F" }, { w: "chicken", o: "1F357" }, { w: "shrimp", o: "1F364" },
          { w: "dumplings", o: "1F95F" }, { w: "broccoli", o: "1F966" }, { w: "carrots", o: "1F955" },
          { w: "tomatoes", o: "1F345" }, { w: "corn", o: "1F33D" }, { w: "strawberries", o: "1F353" },
          { w: "grapes", o: "1F347" }, { w: "apple", o: "1F34E" },
        ] },
        { t: "ask", lines: ["Do you like…?", "What about…?"] },
      ],
      cards: ["a", "b", "c", "d"],
      done: "Your partner says yes to the bento you made.",
    },
    voyagers: {
      title: "Team Bento Shop",
      blocks: [
        { t: "steps", items: [
          "Make groups of three: one Chef and two Friends.",
          "Only the Chef has the prices and the budget.",
          "The Chef asks about likes and how many.",
          "A Friend says no? The Chef offers a new food: What about…?",
          "Make one team bento for 1,500 yen or less.",
          "Change roles. Use new Friend cards.",
        ] },
        { t: "tip", text: "Twist: the teacher draws a Shop news card. Change your bento!" },
        { t: "widget", id: "shopNews" },
      ],
      cards: ["chef", "f1", "f2", "f3", "f4"],
      done: "Your team bento costs 1,500 yen or less, and everyone says yes.",
    },
  },

  levelUp: [
    "Ask: How many rice balls would you like?",
    "Explain: I'd prefer carrots because they're sweet.",
    "Compare: Chicken is cheaper than shrimp.",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Show the bento you made." },
      { t: "say", lines: ["This is ___'s bento.", "It has… and…", "She / He likes…"] },
      { t: "ask", lines: ["Class, ask: Would you like this bento?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Present your team bento." },
      { t: "say", lines: ["Our bento has…", "It costs ___ yen.", "We changed… for… because…"] },
      { t: "ask", lines: ["Class: Which bento would you prefer? Why?"] },
    ] },
  },

  close: {
    can: "I can ask what people like and choose food for them.",
    recap: ["Do you like…?", "I'd prefer…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Friend A", blocks: [
        { t: "facts", title: "You are Yuki", rows: [["I like", "fish", "1F41F"], ["I like", "rice balls", "1F359"], ["I don't like", "tomatoes", "1F345"], ["I'd prefer", "carrots", "1F955"]] },
        { t: "say", lines: ["Yes, I do. I'd like some…", "No, I don't. I'd prefer…"] },
        { t: "ask", lines: ["Do you like…?", "What about…?"] },
        { t: "draw", label: "Draw your partner's bento: four foods" },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Ask: How many… would you like?", "Say why: I'd prefer… because…"] },
      ] },
      { id: "b", role: "Friend B", blocks: [
        { t: "facts", title: "You are Leo", rows: [["I like", "chicken", "1F357"], ["I like", "strawberries", "1F353"], ["I don't like", "broccoli", "1F966"], ["I'd prefer", "corn", "1F33D"]] },
        { t: "say", lines: ["Yes, I do. I'd like some…", "No, I don't. I'd prefer…"] },
        { t: "ask", lines: ["Do you like…?", "What about…?"] },
        { t: "draw", label: "Draw your partner's bento: four foods" },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Ask: How many… would you like?", "Say why: I'd prefer… because…"] },
      ] },
      { id: "c", role: "Friend C", blocks: [
        { t: "facts", title: "You are Amara", rows: [["I like", "eggs", "1F95A"], ["I like", "grapes", "1F347"], ["I don't like", "fish", "1F41F"], ["I'd prefer", "shrimp", "1F364"]] },
        { t: "say", lines: ["Yes, I do. I'd like some…", "No, I don't. I'd prefer…"] },
        { t: "ask", lines: ["Do you like…?", "What about…?"] },
        { t: "draw", label: "Draw your partner's bento: four foods" },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Ask: How many… would you like?", "Say why: I'd prefer… because…"] },
      ] },
      { id: "d", role: "Friend D", blocks: [
        { t: "facts", title: "You are Benja", rows: [["I like", "dumplings", "1F95F"], ["I like", "carrots", "1F955"], ["I don't like", "eggs", "1F95A"], ["I'd prefer", "rice", "1F35A"]] },
        { t: "say", lines: ["Yes, I do. I'd like some…", "No, I don't. I'd prefer…"] },
        { t: "ask", lines: ["Do you like…?", "What about…?"] },
        { t: "draw", label: "Draw your partner's bento: four foods" },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Ask: How many… would you like?", "Say why: I'd prefer… because…"] },
      ] },
    ],
    voyagers: [
      { id: "chef", role: "Chef", blocks: [
        { t: "text", text: "You make one bento for your team: you and two friends." },
        { t: "facts", rows: [["Budget", "1,500 yen", "1F4B4"], ["Rule", "Everyone gets one rice food.", "1F359"], ["Box", "food for three people", "1F371"]] },
        { t: "table", title: "Prices", head: ["Food (one)", "Price"], rows: [
          ["rice ball", "¥150"], ["rice", "¥100"], ["egg", "¥120"], ["fish", "¥300"],
          ["chicken", "¥250"], ["shrimp", "¥350"], ["dumplings", "¥200"], ["broccoli", "¥80"],
          ["carrots", "¥80"], ["tomatoes", "¥80"], ["corn", "¥100"], ["cucumber", "¥80"],
          ["strawberries", "¥200"], ["grapes", "¥180"], ["apple", "¥120"],
        ] },
        { t: "ask", lines: ["Do you like…?", "How many… would you like?", "What about…?"] },
        { t: "say", lines: ["Sorry, … is expensive. What about…?", "OK. We have ___ yen left."] },
        { t: "form", title: "Team bento", fields: ["Food and how many:", "Food and how many:", "Food and how many:", "Total: ___ yen"] },
        { t: "levelup", lines: ["Compare: … is cheaper than…", "Ask: Is that OK for you?"] },
      ] },
      { id: "f1", role: "Friend 1", blocks: [
        { t: "facts", title: "You are Ema", rows: [["I like", "rice balls: two, please!", "1F359"], ["I like", "shrimp", "1F364"], ["I like", "strawberries", "1F353"], ["I don't like", "broccoli", "1F966"]] },
        { t: "tip", text: "The Chef says broccoli? Say: Hmm, I'd prefer corn." },
        { t: "say", lines: ["Yes, I do. I'd like some…", "No, thanks. I'd prefer…", "I'd like two, please."] },
        { t: "levelup", lines: ["Explain: I'd prefer corn because it's sweet."] },
      ] },
      { id: "f2", role: "Friend 2", blocks: [
        { t: "facts", title: "You are Max", rows: [["I like", "chicken", "1F357"], ["I like", "rice", "1F35A"], ["I like", "grapes", "1F347"], ["I don't like", "carrots", "1F955"]] },
        { t: "tip", text: "The Chef says carrots? Say: Hmm, I'd prefer tomatoes." },
        { t: "say", lines: ["Yes, I do. I'd like some…", "No, thanks. I'd prefer…", "Just one, please."] },
        { t: "levelup", lines: ["Ask the Chef: What about…? Is it cheaper?"] },
      ] },
      { id: "f3", role: "Friend 3", blocks: [
        { t: "facts", title: "You are Sofi", rows: [["I like", "fish", "1F41F"], ["I like", "eggs: two, please!", "1F95A"], ["I like", "apples", "1F34E"], ["I don't like", "corn", "1F33D"]] },
        { t: "tip", text: "The Chef says corn? Say: Hmm, I'd prefer cucumber." },
        { t: "say", lines: ["Yes, I do. I'd like some…", "No, thanks. I'd prefer…", "I'd like two, please."] },
        { t: "levelup", lines: ["Explain: I'd prefer… because…"] },
      ] },
      { id: "f4", role: "Friend 4", blocks: [
        { t: "facts", title: "You are Tomás", rows: [["I like", "dumplings: three, please!", "1F95F"], ["I like", "broccoli", "1F966"], ["I like", "strawberries", "1F353"], ["I don't like", "fish", "1F41F"]] },
        { t: "tip", text: "The Chef says fish? Say: Hmm, I'd prefer chicken." },
        { t: "say", lines: ["Yes, I do. I'd like some…", "No, thanks. I'd prefer…", "I'd like three, please."] },
        { t: "levelup", lines: ["Say yes to a new idea: OK, what about two?"] },
      ] },
    ],
  },

  print: [
    { title: "My bento box", blocks: [
      { t: "form", title: "Bento order", fields: ["For:", "Likes:", "Doesn't like:", "In the bento:"] },
      { t: "draw", label: "Draw the bento: four spaces, four foods" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    shopNews: { type: "draw", label: "Shop news", cards: [
      { w: "Sold out: shrimp!", o: "1F364" },
      { w: "Sale! Strawberries are 100 yen.", o: "1F353" },
      { w: "Sold out: rice balls! Use rice.", o: "1F359" },
      { w: "Good news! Corn is free today.", o: "1F33D" },
      { w: "Sold out: chicken!", o: "1F357" },
    ] },
  },

  guide: {
    prep: "Pide a cada niño una hoja y lápices para dibujar una lonchera con cuatro espacios. Ten en el chat los enlaces de las tarjetas. Los gustos son siempre de personajes inventados: no preguntes por alergias, dietas ni datos de salud.",
    phases: {
      boarding: "Pregunta «What do you usually eat for lunch?». Acepta una palabra y devuélvela en frase completa: «Oh, you usually eat rice!».",
      explore: "Muestra los dos bentos. Pide que nombren comidas y colores, y que cuenten los espacios de la caja. Explica en una frase que en Japón muchos niños llevan bento al colegio o de paseo, y que en los trenes rápidos se compra un bento para el viaje.",
      prepare: "Modela el diálogo con el audio. Practica «Do you like…?» con pulgar arriba o abajo. Presenta «I'd prefer…» como la forma amable de decir que no y «What about…?» para ofrecer otra cosa. Haz las preguntas de control.",
      practice: {
        explorers: "Juego «Who am I?»: un niño elige en secreto ser Ema, Tomás o Mia; el otro pregunta «Do you like…?» y adivina con «Are you…?». Rondas de 3 minutos; cambia quién empieza. Se puede señalar la comida antes de decirla.",
        voyagers: "Parejas: cuatro preguntas «Do you like…?», una respuesta con «I'd prefer… because…» y una pregunta de cantidad («How many… would you like?»). Cambian de rol.",
      },
      mission: {
        explorers: "Envía las tarjetas A, B, C y D. Cada niño es un personaje. Su pareja le pregunta, descubre dos gustos y arma una lonchera de cuatro alimentos (la dibuja o señala en «The bento shop»). Al mostrarla, el personaje confirma o pide un cambio con «I'd prefer…». Luego intercambian.",
        voyagers: "Tríos: un chef y dos amigos. Solo el chef ve los precios y el presupuesto de 1.500 yenes; los amigos tienen gustos, cantidades y una objeción escondida. Si piden todo lo que quieren, se pasan del presupuesto: el chef debe proponer sustitutos con «What about…?». A mitad de la misión, saca una tarjeta «Shop news». Rotan el chef y usan otras tarjetas de amigo (F1 y F2, luego F3 y F4).",
      },
      share: "Explorers: dicen para quién es la lonchera y dos alimentos; la clase pregunta «Would you like this bento?». Voyagers: dicen el total y un cambio que hicieron, con «because». Valida con una frase concreta: «Preguntaste y cambiaste la comida cuando tu amiga dijo que no».",
      close: "Retoma «Do you like…?» y «I'd prefer…» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«Do you like the fish?» → «Do you like fish?» (gustos en general, sin «the»).",
      "«Yes, I like» → «Yes, I do.» / «No, I don't.».",
      "«I like some eggs, please» → «I'd like some eggs, please» para pedir; «I like eggs» = me gustan.",
      "«I prefer» → «I'd prefer…» para pedir con cortesía.",
      "«How much rice balls?» → «How many rice balls?».",
    ],
    noPortal: "Muestra los alimentos en una diapositiva o dibújalos en la pizarra; envía por chat privado a cada niño su personaje y sus gustos. En voyagers, solo el chef recibe la lista de precios.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c10-cover.jpg", {"title":"Handmade bento 03","author":"Novoklimov","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Handmade_bento_03.jpg"});
SK.photo("c10-onigiri.jpg", {"title":"Onigiri 002","author":"Ocdp","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Onigiri_002.jpg"});
SK.photo("c10-train-bento.jpg", {"title":"Japan Pic 1 Bento","author":"Fozzibab at English Wikipedia","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Japan_Pic_1_Bento.jpg"});
