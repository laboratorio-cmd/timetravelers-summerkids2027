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

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Color Hunt", kind: "moving", mins: 5, how: "Listen. Find it at home. Show the camera!", blocks: [
        { t: "items", items: [
          { w: "red", o: "1F534" }, { w: "blue", o: "1F535" }, { w: "yellow", o: "1F7E1" },
          { w: "green", o: "1F7E2" }, { w: "round", o: "26AA" }, { w: "small", o: "1F401" },
        ] },
        { t: "say", lines: ["Find something red!", "Find something blue and small!", "Find something round!", "It's red. It's a cup!"] },
        { t: "tip", text: "Come back fast! You have ten seconds." },
      ] },
      { title: "Mystery Market", kind: "game", mins: 5, how: "Look at the picture. What is it?", blocks: [
        { t: "widget", id: "marketReveal" },
        { t: "say", lines: ["I think it's the…", "It's a teapot!"] },
      ] },
      { title: "I Spy at the Market", kind: "speaking", mins: 5, how: "Look at the photo. I spy something yellow!", blocks: [
        { t: "photo", img: "c07-cover.jpg", caption: "Lanterns at a market in Marrakech" },
        { t: "steps", items: ["The teacher says: I spy something red.", "Guess: Is it the big lantern?", "Now you say: I spy something…"] },
        { t: "say", lines: ["I spy something…", "Is it the…?", "Yes, it is! / No, it isn't."] },
      ] },
    ],
    voyagers: [
      { title: "Mystery Market", kind: "game", mins: 5, how: "What is it? Say what it's made of.", blocks: [
        { t: "widget", id: "marketReveal" },
        { t: "say", lines: ["It's a… It's made of…"] },
      ] },
      { title: "Guess My Object", kind: "speaking", mins: 6, how: "The teacher has a secret thing from the market. Ask yes/no questions.", blocks: [
        { t: "steps", items: ["The teacher chooses a thing from the market. It's a secret!", "Ask yes/no questions. Ten questions only!", "Guess: Is it the…?", "Now a student chooses a thing."] },
        { t: "ask", lines: ["Is it made of metal?", "Is it round?", "Is it for the kitchen?", "Is it bigger than a book?"] },
        { t: "say", lines: ["Yes, it is. / No, it isn't."] },
      ] },
      { title: "Odd One Out", kind: "game", mins: 4, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddV" },
        { t: "say", lines: ["… is different because it's not a…"] },
      ] },
    ],
  },

  /* Language Focus: words, phrases, how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "I'm looking for…", text: "Say what you want to find.",
        examples: ["**I'm looking for** a lantern.", "**I'm looking for** something.", "Is it the rug? **Yes, it is!**", "Is it the bowl? **No, it isn't.**"],
        es: "I'm looking for = estoy buscando. Se enseña como bloque fijo. Para adivinar: Is it the…? y se responde Yes, it is / No, it isn't." },
      { t: "rule", title: "It's red. It's big.", text: "Say It's + a color, a size or a shape.",
        examples: ["**It's** red.", "**It's** big. / **It's** small.", "**It's** round.", "a **red** rug (the color comes first!)", "**It's made of** wool."],
        es: "It's + adjetivo va sin «a»: It's red (no «It's a red»). Si nombras el objeto, el color va antes: a red rug. It's made of = está hecho de." },
      { t: "pron", text: "Say the s in It's! Say the strong part louder.", words: ["**It's** red.", "**It's** round.", "It's **made** of **wool**.", "I'm **look**ing for a **lan**tern.", "Is it the **rug**?"] },
      { t: "widget", id: "focusQuizE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "Describing things", text: "Size, then color, then the thing.",
        examples: ["**It's** big. **It's** red.", "It's a **big red** rug.", "a **small blue** bowl", "**They're** red and yellow. (the slippers)"],
        es: "El adjetivo va antes del sustantivo y no cambia en plural: a red rug, red slippers. Orden fácil: tamaño + color + cosa. Para plurales: They're…" },
      { t: "rule", title: "Material and use", text: "made of + material · for + a thing · use it to + a verb",
        examples: ["It's **made of** clay.", "It's **for** bread and fruit.", "You **use it to** make tea.", "**What is it made of?** **What is it for?**"],
        es: "Made of = hecho de. It's for + sustantivo (for bread). You use it to + verbo (to make tea). En las preguntas la preposición va al final: What is it made of? What is it for?" },
      { t: "rule", title: "Comparing and choosing", text: "Short word + er + than. Then choose with because.",
        examples: ["Teapot 1 is **bigger than** Teapot 2.", "Lantern 2 is **cheaper than** Lantern 3.", "Is there a **cheaper** one?", "I'll take Basket 1 **because** it's big and cheap."],
        es: "Comparativos cortos: big → bigger, cheap → cheaper, small → smaller + than. Con palabras largas: more expensive than. Para decidir: I'll take… because…" },
      { t: "pron", text: "Say made of together: may-dov. Stress the important words.", words: ["It's **made** of **wool**.", "I'm **look**ing for a **tea**pot.", "What is it **for**?", "It's **cheap**er than **that** one.", "I'll **take** this one."] },
      { t: "widget", id: "focusQuizV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "What Am I Looking For?", kind: "speaking", mins: 6, how: "Choose a secret thing. Give two clues. Your partner guesses.", blocks: [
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
      { t: "act", title: "Listen and Find", kind: "listening", mins: 6, how: "Listen to the clues. Click the right thing.", blocks: [
        { t: "widget", id: "listenE" },
        { t: "say", lines: ["It's the bowl!", "Can you repeat that, please?"] },
      ] },
      { t: "act", title: "The Fruit Stand", kind: "game", mins: 5, how: "Click a food. Then click its color.", blocks: [
        { t: "widget", id: "colorSort" },
        { t: "say", lines: ["The lemon! It's yellow.", "The olive! It's green."] },
      ] },
      { t: "act", title: "Market Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the thing and its name!", blocks: [
        { t: "widget", id: "marketMemory" },
        { t: "say", lines: ["A1 and B3, please!", "It's the teapot! It's made of metal."] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Three Clues", kind: "speaking", mins: 7, how: "Give three clues: color, shape and material. Your partner guesses.", blocks: [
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
      { t: "act", title: "What Is It Made Of?", kind: "game", mins: 5, how: "Click a thing. Then click its material.", blocks: [
        { t: "widget", id: "materialSort" },
        { t: "say", lines: ["The teapot is made of metal.", "The slippers are made of leather."] },
      ] },
      { t: "act", title: "What Is It For?", kind: "reading", mins: 5, how: "Click a picture. Then click what it's for.", blocks: [
        { t: "widget", id: "useMatch" },
        { t: "say", lines: ["It's for…", "You use it to…"] },
      ] },
      { t: "act", title: "Price Tag", kind: "speaking", mins: 7, how: "Spin the wheel. Seller describes it. Buyer asks and reacts to the price.", blocks: [
        { t: "widget", id: "priceWheel" },
        { t: "steps", items: [
          "Seller: describe the thing. Say the price.",
          "Buyer: ask one question. What is it made of? What is it for?",
          "Buyer: That's cheap! / That's expensive! Is there a cheaper one?",
          "Seller: Yes! This one is cheaper. Then swap roles.",
        ] },
        { t: "say", lines: ["It's made of… It's for…", "That's expensive! Is there a cheaper one?", "This one is cheaper. It's… dirhams."] },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "Design a Lantern", kind: "drawing", mins: 10, how: "Draw a lantern or a rug. Use three colors. Then describe it.", es: "Dibujan en papel, lo muestran a la cámara y lo describen con dos frases.", blocks: [
        { t: "draw", label: "Draw a lantern or a rug. Use three colors!" },
        { t: "say", lines: ["It's red, blue and yellow.", "It's big. It's round."] },
        { t: "ask", lines: ["Class: What color is it?"] },
      ] },
      { title: "Market Simon Says", kind: "moving", mins: 5, how: "Move only when you hear: Simon says!", es: "TPR con objetos del mercado; pueden usar objetos reales de la casa.", blocks: [
        { t: "say", lines: ["Simon says carry a big basket.", "Simon says drink hot tea.", "Simon says put on your slippers.", "Simon says smell the spices.", "Simon says hold a lantern up high.", "Wear your scarf!"] },
        { t: "tip", text: "No Simon says? Don't move!" },
      ] },
      { title: "Market Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the thing.", es: "Pega el enlace del bingo en el chat; tú pulsas «Call a word».", blocks: [
        { t: "widget", id: "marketBingo" },
        { t: "say", lines: ["Bingo! I have the rug, the lemons and the camel."] },
      ] },
      { title: "Ana at the Market", kind: "reading", mins: 6, how: "Read about Ana. Then choose the answer.", es: "Lectura breve: colores y materiales en contexto.", blocks: [
        { t: "text", text: "Ana is at the market in Marrakech." },
        { t: "text", text: "She's looking for a gift for her mom. She buys a blue bowl. It's made of clay." },
        { t: "text", text: "Then she buys yellow slippers for her dad." },
        { t: "widget", id: "anaQuiz" },
      ] },
      { title: "My Market Stall", kind: "speaking", mins: 8, how: "Find three things at home. Sell them! A friend looks for one.", es: "Cada niño trae tres objetos de su casa y los «vende»; los demás piden con I'm looking for something…", blocks: [
        { t: "steps", items: ["Find three things at home: one red, one big, one round.", "Show them to the camera. Don't say the names!", "A friend says: I'm looking for something red.", "You say: This one? It's red. It's made of…"] },
        { t: "say", lines: ["I'm looking for something…", "This one? It's… It's made of…"] },
      ] },
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", es: "Odd one out con forma, material y uso.", blocks: [
        { t: "widget", id: "oddE" },
        { t: "say", lines: ["The scarf! It isn't round. It's long."] },
      ] },
    ],
    voyagers: [
      { title: "Listen and Choose", kind: "listening", mins: 6, how: "Click Listen. Which thing is it?", es: "Comprensión auditiva con material, uso y color.", blocks: [
        { t: "widget", id: "listenV" },
      ] },
      { title: "Market Bingo", kind: "listening", mins: 7, how: "Open your bingo card. Listen and click the thing.", es: "Variante: en vez del nombre, di una pista («It's made of straw»).", blocks: [
        { t: "widget", id: "marketBingo" },
        { t: "say", lines: ["Bingo! I have the teapot, the olives and the scarf."] },
      ] },
      { title: "Material Memory", kind: "game", mins: 6, how: "Find the picture and its material. Then name a thing at home.", es: "Memorice de materiales; al encontrar un par dicen un objeto de su casa hecho de ese material.", blocks: [
        { t: "widget", id: "materialMemory" },
        { t: "say", lines: ["It's glass! My cup is made of glass."] },
      ] },
      { title: "The Best Gift", kind: "speaking", mins: 8, how: "Spin for a person. Choose the best gift from the market. Say why.", es: "Decisión en grupo con comparativos y because.", blocks: [
        { t: "widget", id: "giftWheel" },
        { t: "steps", items: ["Spin the wheel. Who is the gift for?", "Your team chooses the best thing from the market.", "Say what it's made of and what it's for.", "Compare: It's better than the… because…"] },
        { t: "say", lines: ["Let's buy the… for… because…", "It's cheaper / bigger / softer than the…"] },
      ] },
      { title: "Design Your Stall", kind: "drawing", mins: 10, how: "Draw your market stall with three things. Then sell them to the class.", es: "Dibujan un puesto con tres productos y su etiqueta; la clase pregunta antes de comprar.", blocks: [
        { t: "draw", label: "Draw your stall. Add a label for each thing: material, use and price." },
        { t: "say", lines: ["This one is made of… It's for…", "It's… dirhams. It's cheaper than…"] },
        { t: "ask", lines: ["What is it made of?", "Is there a cheaper one?"] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 5, how: "Which sentence is correct?", es: "Corrección de errores típicos de hispanohablantes.", blocks: [
        { t: "widget", id: "errorV" },
      ] },
      { title: "Write a Riddle", kind: "writing", mins: 6, how: "Write three clues about a market thing. Don't write its name!", es: "Escriben tres pistas en el chat o en papel; la clase adivina.", blocks: [
        { t: "model", lines: [["A", "It's made of clay. It's brown. You use it to cook."], ["B", "Is it the tagine pot?"], ["A", "Yes, it is!"]] },
        { t: "say", lines: ["It's made of…", "It's for… / You use it to…", "It's bigger / smaller than…"] },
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

    /* Warm-up */
    marketReveal: { type: "reveal", title: "Mystery market", items: [
      { w: "a lantern", img: "c07-lantern.jpg" }, { w: "a rug", img: "c07-rug.jpg" }, { w: "a teapot", img: "c07-teapot.jpg" },
      { w: "a basket", img: "c07-basket.jpg" }, { w: "slippers", img: "c07-slippers.jpg" }, { w: "a bowl", img: "c07-bowl.jpg" },
      { w: "spices", img: "c07-spices.jpg" }, { w: "a tagine pot", img: "c07-tagine.jpg" }, { w: "a scarf", o: "1F9E3" },
    ] },
    oddV: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT a material?", options: ["wool", "leather", "round", "clay"], a: 2 },
      { q: "Which one is NOT a color?", options: ["brown", "small", "silver", "gold"], a: 1 },
      { q: "Which one is NOT made of metal?", options: ["a teapot", "a key", "a lantern", "a scarf"], a: 3 },
      { q: "Which one is NOT for food?", options: ["slippers", "a tagine pot", "a bowl", "a basket"], a: 0 },
      { q: "Which one is NOT a shape?", options: ["round", "long", "soft", "square"], a: 2 },
    ] },

    /* Language Focus checks */
    focusQuizE: { type: "quiz", title: "Quick check", items: [
      { o: "1F534", q: "What color is it?", options: ["It's red.", "It's blue.", "It's yellow."], a: 0 },
      { o: "1F418", q: "Is it big or small?", options: ["It's small.", "It's big.", "It's red."], a: 1 },
      { q: "Choose the right one.", options: ["a rug red", "red a rug", "a red rug"], a: 2 },
      { q: "You want a lantern. You say…", options: ["I'm looking for a lantern.", "I'm a lantern.", "It's a looking lantern."], a: 0 },
      { img: "c07-basket.jpg", q: "The basket is made of…", options: ["glass", "straw", "metal"], a: 1 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "I'm looking for a teapot.",
      "It's red and blue.",
      "It's made of wool.",
      "Is it the big rug?",
    ] },
    focusQuizV: { type: "quiz", title: "Quick check", items: [
      { q: "Choose the right one.", options: ["It's a rug big red.", "It's a big red rug.", "It's a red big rug."], a: 1 },
      { q: "What is it ___? It's for bread.", options: ["for", "of", "to"], a: 0 },
      { q: "You use it ___ make tea.", options: ["for", "of", "to"], a: 2 },
      { q: "Teapot 2 is 120 dirhams. Teapot 1 is 250 dirhams. Teapot 2 is…", options: ["more cheap than Teapot 1.", "cheaper than Teapot 1.", "cheap than Teapot 1."], a: 1 },
      { q: "The bag is too expensive. You ask…", options: ["Is there a cheaper one?", "Is there a more cheap one?", "There is cheaper?"], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "What is it made of?",
      "You use it to make tea.",
      "This lantern is cheaper than that one.",
      "I'll take the blue bowl because it's pretty.",
    ] },

    /* Practice */
    listenE: { type: "quiz", title: "Listen and find", items: [
      { say: "It's blue. It's round. It's made of clay.", q: "What is it?", options: [{ w: "bowl", img: "c07-bowl.jpg" }, { w: "rug", img: "c07-rug.jpg" }, { w: "lantern", img: "c07-lantern.jpg" }], a: 0 },
      { say: "It's very big. It's colorful. It's made of wool.", q: "What is it?", options: [{ w: "basket", img: "c07-basket.jpg" }, { w: "rug", img: "c07-rug.jpg" }, { w: "teapot", img: "c07-teapot.jpg" }], a: 1 },
      { say: "It's silver. It has a long nose. You make tea in it.", q: "What is it?", options: [{ w: "slippers", img: "c07-slippers.jpg" }, { w: "bowl", img: "c07-bowl.jpg" }, { w: "teapot", img: "c07-teapot.jpg" }], a: 2 },
      { say: "They're red and yellow. You wear them on your feet.", q: "What is it?", options: [{ w: "slippers", img: "c07-slippers.jpg" }, { w: "scarf", o: "1F9E3" }, { w: "spices", img: "c07-spices.jpg" }], a: 0 },
      { say: "It's yellow and brown. It's big. It's made of straw.", q: "What is it?", options: [{ w: "tagine pot", img: "c07-tagine.jpg" }, { w: "basket", img: "c07-basket.jpg" }, { w: "lantern", img: "c07-lantern.jpg" }], a: 1 },
      { say: "It's long and soft. You wear it on your neck.", q: "What is it?", options: [{ w: "rug", img: "c07-rug.jpg" }, { w: "bowl", img: "c07-bowl.jpg" }, { w: "scarf", o: "1F9E3" }], a: 2 },
    ] },
    colorSort: { type: "sort", groups: [{ w: "red", o: "1F534" }, { w: "yellow", o: "1F7E1" }, { w: "green", o: "1F7E2" }], items: [
      { w: "a tomato", o: "1F345", g: 0 }, { w: "a strawberry", o: "1F353", g: 0 }, { w: "a hot pepper", o: "1F336", g: 0 },
      { w: "a lemon", o: "1F34B", g: 1 }, { w: "a banana", o: "1F34C", g: 1 }, { w: "corn", o: "1F33D", g: 1 },
      { w: "an olive", o: "1FAD2", g: 2 }, { w: "a cucumber", o: "1F952", g: 2 }, { w: "mint", o: "1F33F", g: 2 },
    ] },
    marketMemory: { type: "memory", pairs: [
      { w: "lantern", img: "c07-lantern.jpg" }, { w: "rug", img: "c07-rug.jpg" }, { w: "teapot", img: "c07-teapot.jpg" },
      { w: "basket", img: "c07-basket.jpg" }, { w: "slippers", img: "c07-slippers.jpg" }, { w: "bowl", img: "c07-bowl.jpg" },
    ] },
    materialSort: { type: "sort", groups: [{ w: "metal", o: "1F529" }, { w: "clay", o: "1F9F1" }, { w: "wool or leather", o: "1F9F6" }], items: [
      { w: "lantern", img: "c07-lantern.jpg", g: 0 }, { w: "teapot", img: "c07-teapot.jpg", g: 0 }, { w: "key", o: "1F511", g: 0 }, { w: "spoon", o: "1F944", g: 0 },
      { w: "bowl", img: "c07-bowl.jpg", g: 1 }, { w: "tagine pot", img: "c07-tagine.jpg", g: 1 }, { w: "vase", o: "1F3FA", g: 1 },
      { w: "rug", img: "c07-rug.jpg", g: 2 }, { w: "slippers", img: "c07-slippers.jpg", g: 2 }, { w: "scarf", o: "1F9E3", g: 2 }, { w: "bag", o: "1F45C", g: 2 },
    ] },
    useMatch: { type: "match", pairs: [
      { img: "c07-teapot.jpg", w: "You use it to make tea." },
      { img: "c07-basket.jpg", w: "It's for fruit and vegetables." },
      { img: "c07-tagine.jpg", w: "You use it to cook food." },
      { img: "c07-slippers.jpg", w: "You wear them on your feet." },
      { img: "c07-lantern.jpg", w: "It gives light at night." },
      { img: "c07-rug.jpg", w: "It's for the floor." },
      { o: "1F9E3", w: "You wear it on your neck." },
      { img: "c07-spices.jpg", w: "You put them in food." },
    ] },
    priceWheel: { type: "wheel", title: "What's for sale?", items: [
      { w: "A big wool rug · 900 dirhams", o: "1F9F6" }, { w: "A small teapot · 120 dirhams", o: "1FAD6" },
      { w: "Leather slippers · 150 dirhams", o: "1F97F" }, { w: "A small clay bowl · 30 dirhams", o: "1F963" },
      { w: "A straw basket · 60 dirhams", o: "1F9FA" }, { w: "A metal lantern · 300 dirhams", o: "1F4A1" },
      { w: "A wool scarf · 80 dirhams", o: "1F9E3" }, { w: "A clay tagine pot · 100 dirhams", o: "cut:tagine" },
    ] },

    /* Extras */
    marketBingo: { type: "bingo", title: "Market Bingo", items: [
      { w: "lantern", img: "c07-lantern.jpg" }, { w: "rug", img: "c07-rug.jpg" }, { w: "teapot", img: "c07-teapot.jpg" },
      { w: "basket", img: "c07-basket.jpg" }, { w: "slippers", img: "c07-slippers.jpg" }, { w: "bowl", img: "c07-bowl.jpg" },
      { w: "spices", img: "c07-spices.jpg" }, { w: "tagine pot", img: "c07-tagine.jpg" }, { w: "scarf", o: "1F9E3" },
      { w: "olives", o: "1FAD2" }, { w: "lemons", o: "1F34B" }, { w: "oranges", o: "1F34A" },
      { w: "mint", o: "1F33F" }, { w: "bread", o: "1F35E" }, { w: "camel", o: "1F42A" },
    ] },
    anaQuiz: { type: "quiz", title: "Ana at the market", items: [
      { q: "Where is Ana?", options: ["at school", "at the market", "at the beach"], a: 1 },
      { q: "What is she looking for?", options: ["a gift for her mom", "a cat", "her phone"], a: 0 },
      { q: "What color is the bowl?", options: [{ w: "red", o: "1F534" }, { w: "green", o: "1F7E2" }, { w: "blue", o: "1F535" }], a: 2 },
      { q: "What is the bowl made of?", options: ["wool", "clay", "metal"], a: 1 },
      { q: "What does she buy for her dad?", options: [{ w: "slippers", img: "c07-slippers.jpg" }, { w: "a rug", img: "c07-rug.jpg" }, { w: "a lantern", img: "c07-lantern.jpg" }], a: 0 },
    ] },
    oddE: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT round?", options: [{ w: "a bowl", img: "c07-bowl.jpg" }, { w: "an orange", o: "1F34A" }, { w: "a scarf", o: "1F9E3" }], a: 2 },
      { q: "Which one is NOT made of clay?", options: [{ w: "a bowl", img: "c07-bowl.jpg" }, { w: "slippers", img: "c07-slippers.jpg" }, { w: "a tagine pot", img: "c07-tagine.jpg" }], a: 1 },
      { q: "Which one is NOT for the kitchen?", options: [{ w: "a rug", img: "c07-rug.jpg" }, { w: "a teapot", img: "c07-teapot.jpg" }, { w: "a tagine pot", img: "c07-tagine.jpg" }], a: 0 },
      { q: "Which one is NOT long?", options: [{ w: "a scarf", o: "1F9E3" }, { w: "a spoon", o: "1F944" }, { w: "a ball", o: "26BD" }], a: 2 },
      { q: "Which one is NOT small?", options: [{ w: "a camel", o: "1F42A" }, { w: "a coin", o: "1FA99" }, { w: "a key", o: "1F511" }], a: 0 },
    ] },
    listenV: { type: "quiz", title: "Listen and choose", items: [
      { say: "I'm looking for something for my kitchen. It's made of clay. You use it to cook.", q: "What is it?", options: [{ w: "tagine pot", img: "c07-tagine.jpg" }, { w: "bowl", img: "c07-bowl.jpg" }, { w: "basket", img: "c07-basket.jpg" }], a: 0 },
      { say: "They're made of leather. You wear them on your feet. They're yellow.", q: "What is it?", options: [{ w: "scarf", o: "1F9E3" }, { w: "slippers", img: "c07-slippers.jpg" }, { w: "rug", img: "c07-rug.jpg" }], a: 1 },
      { say: "It's made of metal and colored glass. It gives light at night.", q: "What is it?", options: [{ w: "teapot", img: "c07-teapot.jpg" }, { w: "bowl", img: "c07-bowl.jpg" }, { w: "lantern", img: "c07-lantern.jpg" }], a: 2 },
      { say: "They're orange, red and yellow. You put them in food. They smell great.", q: "What is it?", options: [{ w: "spices", img: "c07-spices.jpg" }, { w: "slippers", img: "c07-slippers.jpg" }, { w: "rug", img: "c07-rug.jpg" }], a: 0 },
      { say: "It's made of straw. It's for bread and fruit. It's bigger than a bowl.", q: "What is it?", options: [{ w: "tagine pot", img: "c07-tagine.jpg" }, { w: "basket", img: "c07-basket.jpg" }, { w: "lantern", img: "c07-lantern.jpg" }], a: 1 },
      { say: "It's made of wool. It's very big. You put it on the floor.", q: "What is it?", options: [{ w: "scarf", o: "1F9E3" }, { w: "basket", img: "c07-basket.jpg" }, { w: "rug", img: "c07-rug.jpg" }], a: 2 },
    ] },
    materialMemory: { type: "memory", pairs: [
      { w: "metal", o: "1F529" }, { w: "glass", o: "1F943" }, { w: "clay", o: "1F3FA" }, { w: "wool", o: "1F9F6" },
      { w: "leather", o: "1F45C" }, { w: "straw", o: "1F9FA" }, { w: "wood", o: "1FAB5" },
    ] },
    giftWheel: { type: "wheel", title: "Who is the gift for?", items: [
      { w: "Grandma · loves tea", o: "1F475" }, { w: "Little brother · plays soccer", o: "26BD" },
      { w: "A friend · reads at night", o: "1F4D6" }, { w: "Mom · loves cooking", o: "1F373" },
      { w: "Dad · is always cold", o: "1F976" }, { w: "A teacher · loves colors", o: "1F3A8" },
      { w: "Uncle · has a new house", o: "1F3E0" }, { w: "A cousin · loves spicy food", o: "1F336" },
    ] },
    errorV: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["It's a red.", "It's red.", "Is red."], a: 1 },
      { q: "Which one is correct?", options: ["a rug red", "a red rug", "a rug of red"], a: 1 },
      { q: "Which sentence is correct?", options: ["It's of wool.", "It's made of wool.", "It's made wool."], a: 1 },
      { q: "Which sentence is correct?", options: ["I search a lamp.", "I'm looking for a lamp.", "I'm looking a lamp."], a: 1 },
      { q: "Which sentence is correct?", options: ["This basket is more cheap.", "This basket is cheaper.", "This basket is more cheaper."], a: 1 },
      { q: "Which question is correct?", options: ["Is the rug?", "Is it the rug?", "It is the rug?"], a: 1 },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "1F535", q: "What color is it?", options: ["It's a blue.", "It's blue.", "Is blue."], a: 1 },
      { q: "You want a basket. You say…", options: ["I'm looking for a basket.", "I look a basket.", "I'm a basket."], a: 0 },
      { img: "c07-rug.jpg", q: "The rug is made of…", options: ["glass", "metal", "wool"], a: 2 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "The bowl is ___ clay.", options: ["made of", "make of", "made to"], a: 0 },
      { q: "Basket 1 is big. Basket 3 is small. Basket 1 is…", options: ["more big than Basket 3.", "bigger than Basket 3.", "biger than Basket 3."], a: 1 },
      { q: "Choose the right question.", options: ["For what is it?", "What it is for?", "What is it for?"], a: 2 },
    ] },
  },

  guide: {
    prep: "Ten a mano los enlaces de las tarjetas. Si quieres, pide a cada niño un objeto de su casa (una taza, una bufanda) para la ronda final. Los precios están en dírhams (la moneda de Marruecos) y son inventados.",
    phases: {
      boarding: "Da la bienvenida al módulo de África y muestra Marruecos en el mapa. Pregunta si les gustan los mercados y qué compran ahí. Acepta una palabra y devuélvela en frase completa.",
      warmup: {
        explorers: "Color Hunt: di «Find something red!» y cuenta hasta diez; cada niño muestra su objeto y dice «It's red». Mystery Market: aleja el zoom de a poco. I Spy: modela tú con la foto de las lámparas y luego cede el turno.",
        voyagers: "Mystery Market: además del nombre, piden el material. Guess My Object: piensa en un objeto del mercado; solo responde Yes, it is / No, it isn't; máximo diez preguntas. Si sobra tiempo, Odd One Out con «because».",
      },
      focus: {
        explorers: "Máximo 5 minutos. «I'm looking for…» como bloque fijo y It's + color / tamaño / forma con objetos reales (muestra una taza: «It's red. It's small.»). Repitan a coro la s de It's. Los dos ejercicios se hacen juntos.",
        voyagers: "Tres reglas cortas: orden tamaño + color + cosa, made of / for / use it to y comparativos con -er than. Haz la pregunta «What is it made of?» con objetos de tu casa. Ejercicios en voz alta y pide que corrijan las opciones incorrectas.",
      },
      explore: "Comparte las dos fotos del zoco de Marrakech. Primero que nombren colores; luego formas («Can you see something round?»). Explica en una frase que un zoco es un mercado tradicional.",
      prepare: "Modela el diálogo con el audio. Practica el banco de palabras: colores, tamaños y materiales. Insiste en «It's made of…». Haz las preguntas de control antes de seguir.",
      practice: {
        explorers: "Rondas de 3 minutos en parejas con la cuadrícula del mercado en pantalla. El que describe elige un objeto en secreto y da dos pistas; el otro señala y pregunta «Is it the…?». Cambia quién empieza. Después: Listen and Find (pulsa Listen; responden a coro), The Fruit Stand (clasifican por color) y Market Memory (dicen dos casillas y el material).",
        voyagers: "Parejas: tres pistas (color, forma, material) y una pregunta antes de adivinar. Pide «What is it made of?» o «What is it for?». Después: What Is It Made Of? (clasificar), What Is It For? (unir) y Price Tag en parejas como ensayo de la misión.",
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
    focusEs: [
      "Explorers: «I'm looking for…» (estoy buscando) se enseña como bloque fijo. Para describir: It's + color, tamaño o forma, sin «a» (It's red, no «It's a red»). Para adivinar: Is it the…? y se responde Yes, it is / No, it isn't.",
      "Voyagers: el adjetivo va antes del sustantivo y no cambia en plural (a big red rug, red slippers). Material y uso: It's made of + material, It's for + cosa, You use it to + verbo. En la pregunta, la preposición queda al final: What is it made of? What is it for?",
      "Comparar para elegir: big → bigger, cheap → cheaper, small → smaller + than; con palabras largas, more expensive than. Para decidir: I'll take… because… Ojo: nunca «more cheap» ni «more cheaper».",
      "Errores típicos: «a rug red», «It's of wool», «I search a lamp» e «Is the rug?». Corrige reformulando sin detener el juego: «Yes! It's a red rug!».",
    ],
    extras: "Market Simon Says y Market Bingo sirven como relleno de 5 minutos al volver del descanso. Para My Market Stall avisa al inicio de la clase que tengan tres objetos a mano.",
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
