/* Class 07 · Find It at the Market · Module 3 Africa */
SK.mission({
  n: 7, module: 3,
  title: "Find It at the Market",
  where: "Morocco",
  goal: "Describe things so your partner can find them.",
  goalEs: "Describir objetos para que otra persona los identifique.",
  language: ["I'm looking for…", "It's red.", "It's made of…"],
  cover: "c07-cover.jpg",

  boarding: {
    question: "Welcome to Africa, travelers! Do you like markets? What do you buy there?",
    frames: ["Yes, I do. I buy…", "No, I don't.", "I buy fruit / clothes / toys."],
    img: "c07-spices.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c07-cover.jpg", caption: "Lanterns at a market in Marrakech, Morocco" },
        { img: "c07-souk.jpg", caption: "A covered market street in Marrakech" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "What colors can you see?",
      "Can you see something round? Something long?",
      "What would you like to buy?",
    ],
  },

  prepare: {
    model: [
      ["A", "Hello! I'm looking for something."],
      ["B", "OK! What color is it?"],
      ["A", "It's red and blue. It's very big."],
      ["B", "What is it made of?"],
      ["A", "It's made of wool."],
      ["B", "Is it the rug?"],
      ["A", "Yes, it is! Thank you!"],
    ],
    words: [
      { w: "red", o: "1F534" }, { w: "blue", o: "1F535" }, { w: "yellow", o: "1F7E1" }, { w: "brown", o: "1F7E4" },
      { w: "round", o: "26AA" }, { w: "long", o: "1F4CF" }, { w: "big", o: "1F418" }, { w: "small", o: "1F401" },
      { w: "metal", o: "1F529" }, { w: "glass", o: "1F943" }, { w: "clay", o: "1F3FA" }, { w: "wool", o: "1F9F6" },
      { w: "leather", o: "1F45C" }, { w: "straw", o: "1F9FA" },
    ],
    check: [
      "Do you say the name of your thing? (No!)",
      "How many clues do you give? (Two)",
      "How does your partner guess? (Is it the…?)",
    ],
  },

  practice: {
    explorers: { blocks: [
      { t: "items", title: "The market", items: [
        { w: "lantern", img: "c07-lantern.jpg" }, { w: "rug", img: "c07-rug.jpg" }, { w: "teapot", img: "c07-teapot.jpg" },
        { w: "basket", img: "c07-basket.jpg" }, { w: "slippers", img: "c07-slippers.jpg" }, { w: "bowl", img: "c07-bowl.jpg" },
        { w: "scarf", o: "1F9E3" }, { w: "spices", img: "c07-spices.jpg" }, { w: "tagine pot", img: "c07-tagine.jpg" },
      ] },
      { t: "steps", items: [
        "Partner A: choose one thing. Don't say it!",
        "Say: I'm looking for something.",
        "Give two clues: It's red. It's big.",
        "Partner B points and asks: Is it the rug?",
        "Swap roles.",
      ] },
      { t: "ask", lines: ["What color is it?", "Is it big or small?", "Is it the…?"] },
      { t: "say", lines: ["I'm looking for something.", "It's ___. It's ___."] },
      { t: "widget", id: "timer3" },
    ] },
    voyagers: { blocks: [
      { t: "items", title: "The market", items: [
        { w: "lantern", img: "c07-lantern.jpg" }, { w: "rug", img: "c07-rug.jpg" }, { w: "teapot", img: "c07-teapot.jpg" },
        { w: "basket", img: "c07-basket.jpg" }, { w: "slippers", img: "c07-slippers.jpg" }, { w: "bowl", img: "c07-bowl.jpg" },
        { w: "scarf", o: "1F9E3" }, { w: "spices", img: "c07-spices.jpg" }, { w: "tagine pot", img: "c07-tagine.jpg" },
      ] },
      { t: "steps", items: [
        "Work in pairs. Choose one thing. Don't say it!",
        "Give three clues: color, shape and material.",
        "Your partner asks one question. Then your partner guesses.",
        "Swap roles. Choose a new thing.",
      ] },
      { t: "ask", lines: ["What is it made of?", "What is it for?", "Is it big or small?"] },
      { t: "say", lines: ["It's made of…", "It's for…", "You use it to…"] },
      { t: "widget", id: "timer3" },
    ] },
  },

  mission: {
    explorers: {
      title: "Market Detectives",
      blocks: [
        { t: "steps", items: [
          "Open your card. Don't show it!",
          "Say: I'm looking for something.",
          "Give two clues.",
          "Your partner asks one question. Then your partner guesses.",
          "Find all three things. Then swap.",
        ] },
        { t: "items", title: "The market", items: [
          { w: "lantern", img: "c07-lantern.jpg" }, { w: "rug", img: "c07-rug.jpg" }, { w: "teapot", img: "c07-teapot.jpg" },
          { w: "basket", img: "c07-basket.jpg" }, { w: "slippers", img: "c07-slippers.jpg" }, { w: "bowl", img: "c07-bowl.jpg" },
          { w: "scarf", o: "1F9E3" }, { w: "spices", img: "c07-spices.jpg" }, { w: "tagine pot", img: "c07-tagine.jpg" },
        ] },
        { t: "ask", lines: ["What color is it?", "Is it big or small?", "Is it the…?"] },
      ],
      cards: ["a", "b", "c"],
      done: "Your partner finds your three things with your clues.",
    },
    voyagers: {
      title: "The Best Buy",
      blocks: [
        { t: "steps", items: [
          "Make groups of three: Seller, Buyer, Observer.",
          "The Seller describes three similar things.",
          "The Buyer asks about material, use or price.",
          "The Buyer chooses one and says why.",
          "The Observer checks the questions.",
          "Change roles. Use new Seller and Buyer cards.",
        ] },
        { t: "tip", text: "Twist: too expensive? Ask: Is there a cheaper one?" },
        { t: "secret", label: "Best buys (open at the end)", text: "Other choices are OK with a good reason!", items: [
          { w: "Buyer 1: Lantern 3", img: "c07-lantern.jpg" },
          { w: "Buyer 2: Teapot 1", img: "c07-teapot.jpg" },
          { w: "Buyer 3: Basket 1", img: "c07-basket.jpg" },
        ] },
      ],
      cards: ["s1", "b1", "s2", "b2", "s3", "b3", "observer"],
      done: "The Buyer chooses one thing and explains why with because.",
    },
  },

  levelUp: [
    "Ask for clarification: Sorry, is it big or small?",
    "Compare: The blue bowl is smaller than the red bowl.",
    "Explain: I'd like the… because…",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Choose one thing from your card. Give two clues." },
      { t: "say", lines: ["I'm looking for something.", "It's ___. It's ___."] },
      { t: "ask", lines: ["Class, guess: Is it the…?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Buyers, tell the class what you bought and why." },
      { t: "say", lines: ["I bought the…", "It's made of… It's for…", "I chose it because…"] },
      { t: "ask", lines: ["Class: Was it a good choice? Ask one question."] },
    ] },
  },

  close: {
    can: "I can describe a thing with its color, size and material.",
    recap: ["I'm looking for…", "It's made of…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Shopper A", blocks: [
        { t: "text", text: "Your shopping list. Don't say the names!" },
        { t: "items", items: [
          { w: "lantern", img: "c07-lantern.jpg", note: "It's gold. It's round. Extra: made of metal" },
          { w: "slippers", img: "c07-slippers.jpg", note: "They're red and yellow. They're small. Extra: made of leather" },
          { w: "bowl", img: "c07-bowl.jpg", note: "It's blue. It's round. Extra: made of clay" },
        ] },
        { t: "say", lines: ["I'm looking for something.", "It's ___. It's ___."] },
        { t: "ask", lines: ["Is it the…? (Yes / No)"] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Give the extra clue: It's made of…", "Answer: What is it for? It's for…"] },
      ] },
      { id: "b", role: "Shopper B", blocks: [
        { t: "text", text: "Your shopping list. Don't say the names!" },
        { t: "items", items: [
          { w: "rug", img: "c07-rug.jpg", note: "It's colorful. It's very big. Extra: made of wool" },
          { w: "teapot", img: "c07-teapot.jpg", note: "It's silver. It has a long nose! Extra: made of metal" },
          { w: "spices", img: "c07-spices.jpg", note: "They're orange and yellow. They're like sand. Extra: you put them in food" },
        ] },
        { t: "say", lines: ["I'm looking for something.", "It's ___. It's ___."] },
        { t: "ask", lines: ["Is it the…? (Yes / No)"] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Give the extra clue: It's made of…", "Answer: What is it for? It's for…"] },
      ] },
      { id: "c", role: "Shopper C", blocks: [
        { t: "text", text: "Your shopping list. Don't say the names!" },
        { t: "items", items: [
          { w: "basket", img: "c07-basket.jpg", note: "It's yellow and brown. It's big. Extra: made of straw" },
          { w: "scarf", o: "1F9E3", note: "It's long. It's soft. Extra: you wear it on your neck" },
          { w: "tagine pot", img: "c07-tagine.jpg", note: "It's brown. It has a tall hat! Extra: made of clay" },
        ] },
        { t: "say", lines: ["I'm looking for something.", "It's ___. It's ___."] },
        { t: "ask", lines: ["Is it the…? (Yes / No)"] },
        { t: "tip", text: "Don't show your card!" },
        { t: "levelup", lines: ["Give the extra clue: It's made of…", "Answer: What is it for? It's for…"] },
      ] },
    ],
    voyagers: [
      { id: "s1", role: "Seller 1: Lanterns", blocks: [
        { t: "photo", img: "c07-lantern.jpg" },
        { t: "text", text: "Describe your three lanterns. Don't say which one is best!" },
        { t: "table", head: ["", "Made of", "Size", "Use", "Price"], rows: [
          ["Lantern 1", "metal and colored glass", "big", "for a big living room", "300 dirhams"],
          ["Lantern 2", "metal", "small", "for a table, with a candle", "90 dirhams"],
          ["Lantern 3", "leather", "medium", "soft light, for a bedroom", "150 dirhams"],
        ] },
        { t: "say", lines: ["This one is made of…", "It's for…", "It's ___ dirhams."] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "b1", role: "Buyer 1", blocks: [
        { t: "text", text: "Go to Seller 1. Ask before you choose!" },
        { t: "facts", rows: [["You need", "a gift for your aunt", "1F381"], ["She likes", "reading in bed at night", "1F4D6"], ["Your money", "200 dirhams", "1FA99"]] },
        { t: "say", lines: ["I'm looking for a lantern.", "I'll take Lantern… because…"] },
        { t: "ask", lines: ["What is it made of?", "What is it for?", "How much is it?"] },
        { t: "levelup", lines: ["Compare: Lantern 2 is cheaper than Lantern 3.", "Ask: Is there a cheaper one?"] },
      ] },
      { id: "s2", role: "Seller 2: Teapots", blocks: [
        { t: "photo", img: "c07-teapot.jpg" },
        { t: "text", text: "Describe your three teapots. Don't say which one is best!" },
        { t: "table", head: ["", "Made of", "Size", "Use", "Price"], rows: [
          ["Teapot 1", "metal (silver)", "big: 6 glasses", "strong, for big families", "250 dirhams"],
          ["Teapot 2", "metal (gold)", "small: 2 glasses", "for two people", "120 dirhams"],
          ["Teapot 3", "clay (blue)", "medium: 4 glasses", "pretty, but it can break", "80 dirhams"],
        ] },
        { t: "say", lines: ["This one is made of…", "It's for…", "It's ___ dirhams."] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "b2", role: "Buyer 2", blocks: [
        { t: "text", text: "Go to Seller 2. Ask before you choose!" },
        { t: "facts", rows: [["You need", "a teapot for your family", "1FAD6"], ["Your family", "six people", "1F46A"], ["Your little brother", "plays a lot. You need a strong teapot.", "26BD"], ["Your money", "300 dirhams", "1FA99"]] },
        { t: "say", lines: ["I'm looking for a teapot.", "I'll take Teapot… because…"] },
        { t: "ask", lines: ["What is it made of?", "How big is it?", "How much is it?"] },
        { t: "levelup", lines: ["Compare: Teapot 1 is bigger than Teapot 2.", "Ask: Can it break?"] },
      ] },
      { id: "s3", role: "Seller 3: Baskets and bags", blocks: [
        { t: "photo", img: "c07-basket.jpg" },
        { t: "text", text: "Describe your three baskets and bags. Don't say which one is best!" },
        { t: "table", head: ["", "Made of", "Size", "Use", "Price"], rows: [
          ["Basket 1", "straw", "big", "for fruit and vegetables", "60 dirhams"],
          ["Bag 2", "leather", "medium", "for school books, very strong", "280 dirhams"],
          ["Basket 3", "straw and wool", "small", "for bread", "45 dirhams"],
        ] },
        { t: "say", lines: ["This one is made of…", "It's for…", "It's ___ dirhams."] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "b3", role: "Buyer 3", blocks: [
        { t: "text", text: "Go to Seller 3. Ask before you choose!" },
        { t: "facts", rows: [["You need", "something for the market", "1F9FA"], ["Every day", "you buy a lot of fruit", "1F34E"], ["Your money", "100 dirhams", "1FA99"]] },
        { t: "say", lines: ["I'm looking for a basket.", "I'll take… because…"] },
        { t: "ask", lines: ["What is it made of?", "What is it for?", "How much is it?"] },
        { t: "levelup", lines: ["Compare: Basket 1 is bigger than Basket 3.", "Ask: Is it strong?"] },
      ] },
      { id: "observer", role: "Observer", blocks: [
        { t: "text", text: "Listen to the Buyer and the Seller." },
        { t: "form", title: "Observer check", fields: ["Did the Buyer ask about material? (yes / no)", "About use? (yes / no)", "About price? (yes / no)", "The Buyer chose… because…"] },
        { t: "say", lines: ["Good question! You asked…"] },
      ] },
    ],
  },

  print: [
    { title: "My market clue card", blocks: [
      { t: "form", title: "Clue card", fields: ["My thing:", "Color:", "Size: big / small", "It's made of:", "It's for:"] },
      { t: "draw", label: "Draw your thing. Your family guesses!" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
  },

  guide: {
    prep: "Ten a mano los enlaces de las tarjetas. Si quieres, pide a cada niño un objeto de su casa (una taza, una bufanda) para la ronda final. Los precios están en dírhams (la moneda de Marruecos) y son inventados.",
    phases: {
      boarding: "Da la bienvenida al módulo de África y muestra Marruecos en el mapa. Pregunta si les gustan los mercados y qué compran ahí. Acepta una palabra y devuélvela en frase completa.",
      explore: "Comparte las dos fotos del zoco de Marrakech. Primero que nombren colores; luego formas («Can you see something round?»). Explica en una frase que un zoco es un mercado tradicional.",
      prepare: "Modela el diálogo con el audio. Practica el banco de palabras: colores, tamaños y materiales. Insiste en «It's made of…». Haz las preguntas de control antes de seguir.",
      practice: {
        explorers: "Rondas de 3 minutos en parejas con la cuadrícula del mercado en pantalla. El que describe elige un objeto en secreto y da dos pistas; el otro señala y pregunta «Is it the…?». Cambia quién empieza.",
        voyagers: "Parejas: tres pistas (color, forma, material) y una pregunta antes de adivinar. Pide «What is it made of?» o «What is it for?».",
      },
      mission: {
        explorers: "Envía las tarjetas A, B y C. Cada niño tiene tres objetos secretos con dos pistas y una pista extra. Su pareja hace una pregunta y adivina con la cuadrícula en pantalla. Luego intercambian; la tarjeta C sirve para una tercera ronda o un trío.",
        voyagers: "Tríos: vendedor, comprador y observador. El vendedor describe tres opciones parecidas; el comprador conoce su necesidad y su dinero, pero no las opciones, así que debe preguntar por material, uso o precio antes de elegir. Rotan tres veces: S1+B1, S2+B2 y S3+B3. Al final abre «Best buys» y acepta otras elecciones con una buena razón.",
      },
      share: "Explorers: cada niño describe un objeto y la clase adivina. Voyagers: cada comprador cuenta qué compró y por qué. Valida con una frase concreta: «Diste dos pistas claras y tu compañero lo encontró».",
      close: "Retoma «I'm looking for…» e «It's made of…» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«It's a red» → «It's red» / «It's a red rug».",
      "«A rug red» → «a red rug» (el color va antes del objeto).",
      "«It's of wool» → «It's made of wool».",
      "«Is the rug?» → «Is it the rug?».",
      "«I search a lamp» → «I'm looking for a lamp».",
    ],
    noPortal: "Muestra la cuadrícula de objetos en una diapositiva y envía por chat privado a cada niño sus tres objetos con las pistas. En voyagers, el vendedor recibe su tabla y el comprador su necesidad por chat.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c07-cover.jpg", {"title":"Oriental hanging lanterns. Souk Haddadine, Marrakech Medina (سوق الحدادين مراكش)","author":"Petar Milošević","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Oriental_hanging_lanterns._Souk_Haddadine,_Marrakech_Medina_(%D8%B3%D9%88%D9%82_%D8%A7%D9%84%D8%AD%D8%AF%D8%A7%D8%AF%D9%8A%D9%86_%D9%85%D8%B1%D8%A7%D9%83%D8%B4).jpg"});
SK.photo("c07-souk.jpg", {"title":"Covered Souk Semmarine, Marrakech, 2008","author":"DimiTalen","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Covered_Souk_Semmarine,_Marrakech,_2008.jpg"});
SK.photo("c07-lantern.jpg", {"title":"Arabic Moroccan Lanterns","author":"MarwanAndrew","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Arabic_Moroccan_Lanterns.jpg"});
SK.photo("c07-rug.jpg", {"title":"Traditional Moroccan carpets and rugs in the Medina of Fes","author":"AdilElouarti","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Traditional_Moroccan_carpets_and_rugs_in_the_Medina_of_Fes.jpg"});
SK.photo("c07-teapot.jpg", {"title":"Moroccan Teapots","author":"Mazen Munaf Al-Shekhly","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Moroccan_Teapots.jpg"});
SK.photo("c07-basket.jpg", {"title":"Baskets on display, Marrakech (2901404315)","author":"mwanasimba from La Réunion","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0","source":"https://commons.wikimedia.org/wiki/File:Baskets_on_display,_Marrakech_(2901404315).jpg"});
SK.photo("c07-slippers.jpg", {"title":"Babuchas 01 -- 2014 -- Marrakech, Marruecos","author":"J.Ligero & I.Barrios","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Babuchas_01_--_2014_--_Marrakech,_Marruecos.jpg"});
SK.photo("c07-bowl.jpg", {"title":"Ceramic goods Fes 04","author":"Schorle","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Ceramic_goods_Fes_04.jpg"});
SK.photo("c07-tagine.jpg", {"title":"Tajine marocain","author":"Bawdeep2010","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Tajine_marocain.jpg"});
SK.photo("c07-spices.jpg", {"title":"Spices - Marrakech, Morocco","author":"Miquel C. from Sant Boi, Catalunya","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Spices_-_Marrakech,_Morocco.jpg"});
