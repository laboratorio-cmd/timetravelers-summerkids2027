/* Class 02 · Market Mission · Module 1 America */
SK.mission({
  n: 2, module: 1,
  title: "Market Mission",
  where: "Mexico",
  goal: "Order food, ask the price and buy with a budget.",
  goalEs: "Pedir comida, preguntar el precio y comprar con un presupuesto.",
  language: ["I'd like…", "How much is it?", "Is it cheaper than…?"],
  cover: "c02-cover.jpg",

  boarding: {
    question: "Welcome to Mexico! What's your favorite fruit?",
    frames: ["My favorite fruit is…", "I like mangoes.", "I don't know."],
    img: "c02-fruit.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c02-fruit.jpg", caption: "A fruit stall in Mexico City" },
        { img: "c02-agua.jpg", caption: "Aguas frescas: fruit water" },
      ] },
      { t: "items", title: "Market food", items: [
        { w: "tacos", img: "c02-tacos.jpg" },
        { w: "tortillas", img: "c02-tortillas.jpg" },
        { w: "corn", img: "c02-corn.jpg" },
        { w: "mango", img: "c02-mango.jpg" },
        { w: "avocado", img: "c02-avocado.jpg" },
        { w: "churros", img: "c02-churros.jpg" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "What colors can you see?",
      "What food do you know?",
      "What would you like to try?",
    ],
  },

  prepare: {
    model: [
      ["A", "Hello! Can I help you?"],
      ["B", "Hi! I'd like a mango, please."],
      ["A", "Here you are."],
      ["B", "How much is it?"],
      ["A", "It's 10 pesos."],
      ["B", "Is the mango cheaper than the pineapple?"],
      ["A", "Yes, it is. The pineapple is 18 pesos."],
      ["B", "OK. Here you are. Thank you!"],
    ],
    words: [
      { w: "pesos", o: "1FA99" }, { w: "budget", o: "1F4B0" }, { w: "shopping list", o: "1F4DD" },
      { w: "cheaper", o: "2B07" }, { w: "more expensive", o: "2B06" },
      { w: "mango", o: "1F96D" }, { w: "avocado", o: "1F951" }, { w: "corn", o: "1F33D" },
      { w: "tacos", o: "1F32E" }, { w: "tamales", o: "1FAD4" },
    ],
    check: [
      "Does the Buyer see the prices? (No!)",
      "Who asks: How much is it? (The Buyer)",
      "How many things do you buy? (Three)",
    ],
  },

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Mystery Food", kind: "game", mins: 5, how: "Look at the picture. What food is it?", blocks: [
        { t: "widget", id: "foodReveal" },
        { t: "say", lines: ["I think it's a…", "It's a mango!"] },
      ] },
      { title: "Market Moves", kind: "moving", mins: 5, how: "Listen to the food. Do the action and say the word!", blocks: [
        { t: "items", items: [
          { w: "mango: make a big circle", o: "1F96D" },
          { w: "banana: arms up, like a banana", o: "1F34C" },
          { w: "corn: eat the corn", o: "1F33D" },
          { w: "taco: fold your hands", o: "1F32E" },
          { w: "watermelon: it's so heavy!", o: "1F349" },
          { w: "churros: shake the sugar", o: "cut:churros" },
        ] },
        { t: "say", lines: ["Mango! Banana! Corn!", "Fast! Slow! Freeze!"] },
        { t: "tip", text: "The teacher says two foods. Do two actions!" },
      ] },
      { title: "Market Memory Chain", kind: "speaking", mins: 5, how: "Say the list. Then add one more food.", blocks: [
        { t: "model", lines: [
          ["A", "I'd like a mango, please."],
          ["B", "I'd like a mango and a taco, please."],
          ["C", "I'd like a mango, a taco and corn, please."],
        ] },
        { t: "words", items: [
          { w: "a mango", o: "1F96D" }, { w: "a taco", o: "1F32E" }, { w: "corn", o: "1F33D" }, { w: "an avocado", o: "1F951" },
          { w: "a banana", o: "1F34C" }, { w: "a tamale", o: "1FAD4" }, { w: "a churro", o: "cut:churros" }, { w: "a watermelon", o: "1F349" },
        ] },
        { t: "tip", text: "Forget a food? Your friends can help!" },
      ] },
    ],
    voyagers: [
      { title: "Higher or Lower?", kind: "game", mins: 5, how: "Spin the wheel. Guess the price in pesos!", blocks: [
        { t: "widget", id: "priceWheel" },
        { t: "say", lines: ["I think it's … pesos.", "Higher! / Lower!", "Yes! It's … pesos."] },
        { t: "secret", label: "Teacher: today's prices", items: [
          { w: "a banana · 5 pesos", o: "1F34C" }, { w: "an avocado · 8 pesos", o: "1F951" },
          { w: "a mango · 10 pesos", o: "1F96D" }, { w: "corn · 12 pesos", o: "1F33D" },
          { w: "a taco · 15 pesos", o: "1F32E" }, { w: "a pineapple · 18 pesos", o: "1F34D" },
          { w: "a quesadilla · 20 pesos", o: "1FAD3" }, { w: "a watermelon · 20 pesos", o: "1F349" },
        ] },
      ] },
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddFood" },
        { t: "say", lines: ["… is different because it isn't a fruit.", "I think… because…"] },
      ] },
      { title: "This or That?", kind: "speaking", mins: 5, how: "Choose one. Say why with because.", blocks: [
        { t: "ask", lines: ["Mango or pineapple?", "Tacos or quesadillas?", "Churros or ice cream?", "Corn or avocado?", "A market or a supermarket?"] },
        { t: "say", lines: ["I'd like a… because it's sweet.", "I'd like… because it's cheaper.", "… is my favorite because…"] },
        { t: "tip", text: "Ask a friend: What about you?" },
      ] },
    ],
  },

  /* Language Focus: how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "I'd like…, please.", text: "Say I'd like + the food + please.",
        examples: ["**I'd like** a mango, **please**.", "**I'd like** an avocado, **please**.", "**I'd like** two tacos, **please**.", "**Here you are.** Thank you!"],
        es: "I'd like = quisiera. Es la forma amable de pedir; «I want» suena brusco. Se dice a mango, pero an avocado (antes de vocal)." },
      { t: "rule", title: "How much is it?", text: "Ask the price. Answer: It's + number + pesos.",
        examples: ["**How much is it?**", "**It's** 10 pesos.", "The banana is **cheaper**.", "**Is it cheaper than** the mango? **Yes, it is.**"],
        es: "How much is it? = ¿cuánto cuesta? La respuesta es It's + número + pesos. Cheaper = más barato (cuesta menos)." },
      { t: "pron", text: "Teen numbers are strong at the end. Ty numbers are strong at the start.", words: ["fif**teen**", "**fif**ty", "thir**teen**", "**thir**ty", "How **much** is it?"] },
      { t: "widget", id: "checkE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "Ordering politely", text: "I'd like + a / an / two + food. Add please.",
        examples: ["**I'd like a** tamale, please.", "**I'd like an** avocado, please.", "**I'd like two** tacos, please.", "**Would you like** a drink too?", "Yes, please. / No, thank you."],
        es: "I'd like (quisiera) es más cortés que I want. Usa an antes de sonido vocal (an avocado, an agua fresca). El vendedor ofrece con Would you like…? (¿Quieres…?)." },
      { t: "rule", title: "Is it cheaper than…?", text: "Short word + er + than. Long word: more + word + than.",
        examples: ["The taco is **cheaper than** the quesadilla.", "The pineapple is **more expensive than** the mango.", "**Is** the churro **cheaper than** the cookie?", "Yes, **it is**. / No, **it isn't**."],
        es: "Comparativo: palabras cortas + -er (cheap → cheaper); palabras largas con more (more expensive). Después va than, no «that». Nunca «more cheaper»." },
      { t: "rule", title: "is or are?", text: "One thing: is / it's. Two or more: are / they're.",
        examples: ["How much **is** the mango? **It's** 10 pesos.", "How much **are** the tacos? **They're** 30 pesos.", "The tamales **are** cheaper today."],
        es: "Un producto: How much is it? → It's… Varios: How much are they? → They're… Error típico: «The tacos is» → «The tacos are»." },
      { t: "pron", text: "Say the strong part louder. Than is short and soft.", words: ["**cheap**er than", "more ex**pen**sive", "How **much** is it?", "fif**teen** pesos", "**fif**ty pesos"] },
      { t: "widget", id: "checkV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Market Pairs", kind: "speaking", mins: 6, how: "Buy food from your partner. Then swap.", blocks: [
        { t: "steps", items: [
          "Look at the food and the prices.",
          "Buyer: I'd like…, please.",
          "Seller: Here you are. It's… pesos.",
          "Swap! The Seller is the Buyer now.",
        ] },
        { t: "items", items: [
          { w: "a mango", o: "1F96D", note: "10 pesos" },
          { w: "corn", o: "1F33D", note: "12 pesos" },
          { w: "a taco", o: "1F32E", note: "15 pesos" },
        ] },
        { t: "ask", lines: ["How much is it?"] },
        { t: "say", lines: ["I'd like…, please.", "It's … pesos."] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Market Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and B3. Find the food and its name!", blocks: [
        { t: "widget", id: "foodMemory" },
        { t: "say", lines: ["A2 and C1, please!", "It's a mango!"] },
      ] },
      { t: "act", title: "Cheaper or More Expensive?", kind: "game", mins: 5, how: "Click a food. Is it cheaper or more expensive than 10 pesos?", blocks: [
        { t: "widget", id: "priceSort" },
        { t: "say", lines: ["The lime is cheaper.", "The burrito is more expensive."] },
      ] },
      { t: "act", title: "Market Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the food.", blocks: [
        { t: "widget", id: "marketBingo" },
        { t: "say", lines: ["Bingo! I have a mango, corn and a taco."] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Price Check Pairs", kind: "speaking", mins: 7, how: "Buy two things. Ask the prices and compare.", blocks: [
        { t: "steps", items: [
          "Work in pairs: Seller and Buyer.",
          "Buy two things. Ask the price of each one.",
          "Compare: Is it cheaper than…?",
          "Swap roles. Buy different food.",
        ] },
        { t: "items", items: [
          { w: "a mango", o: "1F96D", note: "10 pesos" },
          { w: "a pineapple", o: "1F34D", note: "18 pesos" },
          { w: "a tamale", o: "1FAD4", note: "12 pesos" },
          { w: "a quesadilla", o: "1FAD3", note: "20 pesos" },
        ] },
        { t: "ask", lines: ["How much is it?", "Is the tamale cheaper than the quesadilla?"] },
        { t: "say", lines: ["I'd like…, please.", "Yes, it is. / No, it isn't. It's more expensive."] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Two Stalls", kind: "reading", mins: 6, how: "Read the two price lists. Answer the questions.", blocks: [
        { t: "table", title: "Sol Stall and Luna Stall", head: ["Food", "Sol Stall", "Luna Stall"], rows: [
          ["a burrito", "30 pesos", "25 pesos"],
          ["an ice cream", "14 pesos", "16 pesos"],
          ["a coconut", "25 pesos", "20 pesos"],
          ["strawberries", "12 pesos", "15 pesos"],
          ["a cookie", "6 pesos", "5 pesos"],
        ] },
        { t: "widget", id: "stallsQuiz" },
        { t: "say", lines: ["The burrito is cheaper at Luna Stall.", "The ice cream is more expensive at Luna Stall."] },
      ] },
      { t: "act", title: "Budget Challenge", kind: "speaking", mins: 7, how: "Spin a challenge. Plan with your partner. Tell the class.", blocks: [
        { t: "widget", id: "budgetWheel" },
        { t: "items", title: "Market prices today", items: [
          { w: "a burrito", o: "1F32F", note: "25 pesos" }, { w: "a quesadilla", o: "1FAD3", note: "20 pesos" },
          { w: "a taco", o: "1F32E", note: "15 pesos" }, { w: "a tamale", o: "1FAD4", note: "12 pesos" },
          { w: "a mango", o: "1F96D", note: "10 pesos" }, { w: "a banana", o: "1F34C", note: "5 pesos" },
          { w: "an agua fresca", o: "1F964", note: "10 pesos" }, { w: "an ice cream", o: "1F368", note: "14 pesos" },
          { w: "a cookie", o: "1F36A", note: "5 pesos" },
        ] },
        { t: "say", lines: ["We'd like… and… It's … pesos.", "The tamale is cheaper than the taco, so…", "We have … pesos left."] },
      ] },
      { t: "act", title: "Market Bingo", kind: "listening", mins: 6, how: "Open your bingo card. Listen and click the food.", blocks: [
        { t: "widget", id: "marketBingo" },
        { t: "say", lines: ["Bingo! I have…, … and…"] },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "My Market Stall", kind: "drawing", mins: 10, how: "Draw your stall with four foods and prices. Then sell!", es: "Dibujan en papel su puesto con cuatro comidas y precios. Lo muestran a la cámara y los compañeros compran con I'd like… y How much is it?", blocks: [
        { t: "draw", label: "My market stall: four foods and four prices" },
        { t: "say", lines: ["Welcome to my stall! I have…", "The mango is … pesos."] },
        { t: "ask", lines: ["How much is the…?", "Is it cheaper than the…?"] },
      ] },
      { title: "Bring It to the Market!", kind: "moving", mins: 6, how: "Listen. Run and bring something. Show the camera!", es: "Búsqueda rápida en casa: la profesora pide un objeto («I'd like something yellow, please!»), el niño lo trae en 10 segundos y dice «Here you are!».", blocks: [
        { t: "say", lines: ["I'd like something yellow, please!", "I'd like something round, like an orange!", "I'd like something green, like an avocado!", "I'd like something small, like a coin!"] },
        { t: "say", lines: ["Here you are!", "It's 10 pesos!"] },
        { t: "tip", text: "Ten seconds! Go, go, go!" },
      ] },
      { title: "How Much? Listen!", kind: "listening", mins: 6, how: "Click Listen. Choose the right price or food.", es: "Comprensión auditiva de precios (fifteen / fifty) y de pedidos con I'd like.", blocks: [
        { t: "widget", id: "listenPrices" },
      ] },
      { title: "Fruit, Food or Drink?", kind: "game", mins: 5, how: "Click a picture. Then click its group.", es: "Clasificación del vocabulario del mercado. Pide la frase completa: «A mango is a fruit».", blocks: [
        { t: "widget", id: "foodSort" },
        { t: "say", lines: ["A mango is a fruit.", "A taco is food.", "Agua fresca is a drink."] },
      ] },
      { title: "Coin Count", kind: "game", mins: 6, how: "Read the prices. Count the pesos. Say the total!", es: "Sumas simples en inglés. Dicen el total en voz alta o por el chat: «It's 15 pesos!».", blocks: [
        { t: "widget", id: "coinQuiz" },
        { t: "say", lines: ["It's … pesos!", "I have … pesos left."] },
      ] },
      { title: "Guess My Food", kind: "speaking", mins: 8, how: "Choose a food. Don't say it! The class asks questions.", es: "Juego de preguntas sí/no: un niño elige en secreto una comida de la lista y la clase adivina.", blocks: [
        { t: "items", items: [
          { w: "a mango", o: "1F96D" }, { w: "a banana", o: "1F34C" }, { w: "corn", o: "1F33D" }, { w: "a taco", o: "1F32E" },
          { w: "a churro", o: "cut:churros" }, { w: "a watermelon", o: "1F349" }, { w: "an avocado", o: "1F951" }, { w: "a pineapple", o: "1F34D" },
        ] },
        { t: "ask", lines: ["Is it a fruit?", "Is it yellow?", "Is it sweet?", "Is it big?"] },
        { t: "say", lines: ["Yes, it is. / No, it isn't.", "Is it a mango?"] },
      ] },
    ],
    voyagers: [
      { title: "Market Radio Ad", kind: "writing", mins: 10, how: "Write an ad for your stall. Read it like a radio star!", es: "Escriben un anuncio breve con comparativos (cheaper than) y Would you like…? Lo leen con entusiasmo; la clase dice qué puesto elegiría.", blocks: [
        { t: "model", lines: [["A", "Come to Sol Stall! Our mangoes are only 8 pesos."], ["A", "They're cheaper than at the supermarket! Would you like one?"]] },
        { t: "form", title: "My radio ad", fields: ["Come to…!", "We have…", "Our … is only … pesos.", "It's cheaper than…", "Would you like…?"] },
        { t: "say", lines: ["Come to…!", "It's cheaper than…"] },
      ] },
      { title: "The Picky Customer", kind: "speaking", mins: 10, how: "Draw a customer card. Your partner sells. Find the right food!", es: "Role-play: el comprador recibe una condición (no come carne, poco dinero, ama lo dulce) y debe preguntar, comparar y justificar con because.", blocks: [
        { t: "widget", id: "customerCards" },
        { t: "items", title: "Market prices today", items: [
          { w: "a burrito", o: "1F32F", note: "25 pesos" }, { w: "a quesadilla", o: "1FAD3", note: "20 pesos" },
          { w: "a taco", o: "1F32E", note: "15 pesos" }, { w: "a tamale", o: "1FAD4", note: "12 pesos" },
          { w: "a mango", o: "1F96D", note: "10 pesos" }, { w: "an agua fresca", o: "1F964", note: "10 pesos" },
          { w: "an ice cream", o: "1F368", note: "14 pesos" }, { w: "a cookie", o: "1F36A", note: "5 pesos" },
        ] },
        { t: "ask", lines: ["What do you have?", "Is there meat in it?", "Is it cheaper than…?"] },
        { t: "say", lines: ["I'd like… because…", "Sorry, it's too expensive.", "Would you like… too?"] },
      ] },
      { title: "Mystery Food Clues", kind: "listening", mins: 6, how: "Click Listen. Which food is it?", es: "Escuchan tres pistas y eligen la comida. Después, cada alumno inventa pistas para otra comida.", blocks: [
        { t: "widget", id: "cluesQuiz" },
        { t: "say", lines: ["It's… It's… You can…", "Is it the…?"] },
      ] },
      { title: "Is or Are?", kind: "game", mins: 5, how: "Click the food. Then click the right question.", es: "Singular y plural: How much is it? / How much are they? Pide la pregunta y una respuesta completa.", blocks: [
        { t: "widget", id: "isAreSort" },
        { t: "say", lines: ["How much is the mango? It's…", "How much are the tacos? They're…"] },
      ] },
      { title: "Mystery Market Photo", kind: "game", mins: 5, how: "Zoom out. What is it? Say why you think so.", es: "Fotos reales del mercado ampliadas; justifican con «because I can see…».", blocks: [
        { t: "widget", id: "photoReveal" },
        { t: "say", lines: ["I think it's… because I can see…", "It looks like…"] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct? Say it to the class.", es: "Errores típicos de hispanohablantes: How much is?, more cheap, the tacos is, a avocado.", blocks: [
        { t: "widget", id: "errorQuiz" },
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
      title: "Market Day",
      blocks: [
        { t: "steps", items: [
          "Open your card. Don't show it!",
          "Buyer: buy the three things on your list.",
          "Ask the price. Count your coins.",
          "Seller: give the food and say the price.",
          "Swap! Open your new card.",
        ] },
        { t: "ask", lines: ["I'd like…, please.", "How much is it?", "Is it cheaper than…?"] },
        { t: "tip", text: "You have 50 pesos. Don't spend more!" },
      ],
      cards: ["a", "b", "c", "d"],
      done: "The Buyer says the three things and the total price.",
    },
    voyagers: {
      title: "Picnic on a Budget",
      blocks: [
        { t: "steps", items: [
          "Groups of 3 or 4: Stall A, Stall B, 1–2 Buyers.",
          "Buyers: read your card. Plan a picnic menu.",
          "Visit both stalls. Ask about food and prices.",
          "Compare the stalls. Agree on a menu.",
          "Listen! Your teacher has market news.",
          "Change your menu if you need to. Stay on budget!",
        ] },
        { t: "widget", id: "news" },
        { t: "tip", text: "Sold out? Go to the other stall or choose new food." },
        { t: "secret", label: "Teacher: a possible menu", items: [
          { w: "Cheese tamale · Stall B · 16 pesos", o: "1FAD4" },
          { w: "Watermelon · Stall A · 8 pesos", o: "1F349" },
          { w: "Agua fresca · Stall B · 10 pesos", o: "1F964" },
          { w: "Churro · Stall B · 8 pesos", o: "cut:churros" },
          { w: "Total: 42 pesos", o: "1FA99" },
        ] },
      ],
      cards: ["a", "b", "c"],
      done: "The Buyers say their menu, the total and one reason with because.",
    },
  },

  levelUp: [
    "Ask for help: Sorry, how much is it?",
    "Compare: The tacos are cheaper at Stall B.",
    "Explain: We chose the tamale because Max doesn't eat meat.",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Show your shopping list to the class." },
      { t: "say", lines: ["I have…, … and…", "It's … pesos. I have … pesos left."] },
      { t: "ask", lines: ["Class, ask one question: How much is the…?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Buyers, present your picnic menu." },
      { t: "say", lines: ["Our menu is… It's … pesos.", "We chose… because…"] },
      { t: "ask", lines: ["Class: Is your menu cheaper? Ask one question."] },
    ] },
  },

  close: {
    can: "I can ask How much is it? and shop with a budget.",
    recap: ["I'd like…, please.", "Is it cheaper than…?"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Seller 1", blocks: [
        { t: "text", text: "You sell fruit and corn. Say the prices." },
        { t: "items", title: "My prices", items: [
          { w: "a mango", o: "1F96D", note: "10 pesos" },
          { w: "a pineapple", o: "1F34D", note: "18 pesos" },
          { w: "an avocado", o: "1F951", note: "8 pesos" },
          { w: "corn", o: "1F33D", note: "12 pesos" },
          { w: "a banana", o: "1F34C", note: "5 pesos" },
          { w: "a watermelon", o: "1F349", note: "20 pesos" },
        ] },
        { t: "say", lines: ["Hello! Can I help you?", "Here you are. It's … pesos.", "Yes, it is. / No, it isn't."] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "b", role: "Buyer 1", blocks: [
        { t: "text", text: "You are at the fruit stall. Buy three things." },
        { t: "facts", rows: [["My budget", "50 pesos", "1FA99"]] },
        { t: "items", title: "My shopping list", items: [
          { w: "corn", o: "1F33D" },
          { w: "an avocado", o: "1F951" },
          { w: "a mango or a pineapple?", o: "1F96D", note: "Buy the cheaper one!" },
        ] },
        { t: "ask", lines: ["I'd like…, please.", "How much is it?", "Is the mango cheaper than the pineapple?"] },
        { t: "form", title: "My receipt", fields: ["1. ___ pesos", "2. ___ pesos", "3. ___ pesos", "Total: ___ pesos"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "c", role: "Seller 2", blocks: [
        { t: "text", text: "You sell hot food and drinks. Say the prices." },
        { t: "items", title: "My prices", items: [
          { w: "a taco", o: "1F32E", note: "15 pesos" },
          { w: "tortillas", img: "c02-tortillas.jpg", note: "10 pesos" },
          { w: "a tamale", o: "1FAD4", note: "12 pesos" },
          { w: "a quesadilla", o: "1FAD3", note: "18 pesos" },
          { w: "a churro", o: "cut:churros", note: "8 pesos" },
          { w: "an agua fresca", o: "1F964", note: "10 pesos" },
        ] },
        { t: "say", lines: ["Hello! Can I help you?", "Here you are. It's … pesos.", "Yes, it is. / No, it isn't."] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "d", role: "Buyer 2", blocks: [
        { t: "text", text: "You are at the food stall. Buy three things." },
        { t: "facts", rows: [["My budget", "50 pesos", "1FA99"]] },
        { t: "items", title: "My shopping list", items: [
          { w: "a tamale", o: "1FAD4" },
          { w: "an agua fresca", o: "1F964" },
          { w: "a churro or a quesadilla?", o: "cut:churros", note: "Buy the cheaper one!" },
        ] },
        { t: "ask", lines: ["I'd like…, please.", "How much is it?", "Is the churro cheaper than the quesadilla?"] },
        { t: "form", title: "My receipt", fields: ["1. ___ pesos", "2. ___ pesos", "3. ___ pesos", "Total: ___ pesos"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
    ],
    voyagers: [
      { id: "a", role: "Stall A", blocks: [
        { t: "text", text: "You sell food at Stall A. Answer the Buyers." },
        { t: "items", title: "Stall A · Prices", items: [
          { w: "a taco (meat)", o: "1F32E", note: "18 pesos" },
          { w: "a quesadilla (cheese)", o: "1FAD3", note: "20 pesos" },
          { w: "a mango", o: "1F96D", note: "10 pesos" },
          { w: "a watermelon slice", o: "1F349", note: "8 pesos" },
          { w: "an agua fresca", o: "1F964", note: "12 pesos" },
          { w: "a churro", o: "cut:churros", note: "10 pesos" },
        ] },
        { t: "say", lines: ["We have…", "It's … pesos.", "Yes, it is. / No, it isn't.", "Sorry, it's sold out."] },
        { t: "levelup", lines: ["Sell more: Would you like a drink too?", "Say why: Our mangoes are cheaper!"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "b", role: "Stall B", blocks: [
        { t: "text", text: "You sell food at Stall B. Answer the Buyers." },
        { t: "items", title: "Stall B · Prices", items: [
          { w: "a taco (meat)", o: "1F32E", note: "15 pesos" },
          { w: "a quesadilla (cheese)", o: "1FAD3", note: "22 pesos" },
          { w: "a tamale (cheese)", o: "1FAD4", note: "16 pesos" },
          { w: "a mango", o: "1F96D", note: "12 pesos" },
          { w: "an agua fresca", o: "1F964", note: "10 pesos" },
          { w: "a churro", o: "cut:churros", note: "8 pesos" },
        ] },
        { t: "say", lines: ["We have…", "It's … pesos.", "Yes, it is. / No, it isn't.", "Sorry, it's sold out."] },
        { t: "levelup", lines: ["Sell more: Would you like a drink too?", "Say why: Our tacos are cheaper!"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "c", role: "Buyer", blocks: [
        { t: "text", text: "Plan a picnic menu for you and your friend Max." },
        { t: "facts", title: "Your picnic", rows: [
          ["Budget", "50 pesos", "1FA99"],
          ["Max", "doesn't eat meat!", "1F96C"],
        ] },
        { t: "items", title: "You need", items: [
          { w: "1 main dish", o: "1F32E" },
          { w: "1 fruit", o: "1F96D" },
          { w: "1 drink", o: "1F964" },
          { w: "1 dessert", o: "1F36A" },
        ] },
        { t: "ask", lines: ["What do you have?", "How much is it?", "Is there meat in it?", "Is it cheaper than at Stall A?"] },
        { t: "form", title: "Our menu", fields: ["Main dish (no meat): ___ Stall: ___ Price: ___", "Fruit: ___ Stall: ___ Price: ___", "Drink: ___ Stall: ___ Price: ___", "Dessert: ___ Stall: ___ Price: ___", "Total (50 pesos or less): ___", "We chose it because…"] },
        { t: "levelup", lines: ["Sorry, how much is it?", "The churro is cheaper at Stall B, so…"] },
      ] },
    ],
  },

  print: [
    { title: "Pretend coins and shopping list", blocks: [
      { t: "text", text: "Cut out the coins. You have 50 pesos." },
      { t: "items", items: [
        { w: "20 pesos", o: "1FA99" }, { w: "10 pesos", o: "1FA99" }, { w: "10 pesos", o: "1FA99" },
        { w: "5 pesos", o: "1FA99" }, { w: "5 pesos", o: "1FA99" },
      ] },
      { t: "form", title: "My shopping list", fields: ["1. ___ pesos", "2. ___ pesos", "3. ___ pesos", "Total: ___ pesos"] },
      { t: "draw", label: "Draw your market stall" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    news: { type: "draw", label: "Market news", cards: [
      { w: "SOLD OUT! No more cheese tamales at Stall B.", o: "1FAD4" },
      { w: "SOLD OUT! No more watermelon at Stall A.", o: "1F349" },
      { w: "SOLD OUT! No more churros at Stall B.", o: "cut:churros" },
      { w: "SOLD OUT! No more agua fresca at Stall B.", o: "1F964" },
      { w: "SOLD OUT! No more quesadillas at Stall A.", o: "1FAD3" },
      { w: "Good news! Mangoes are 6 pesos at Stall B today.", o: "1F96D" },
    ] },

    /* Warm-up */
    foodReveal: { type: "reveal", title: "Mystery food", items: [
      { w: "a mango", o: "1F96D" }, { w: "an avocado", o: "1F951" }, { w: "corn", o: "1F33D" },
      { w: "a taco", o: "1F32E" }, { w: "a pineapple", o: "1F34D" }, { w: "a watermelon", o: "1F349" },
      { w: "churros", o: "cut:churros" }, { w: "a banana", o: "1F34C" }, { w: "a tamale", o: "1FAD4" },
    ] },
    priceWheel: { type: "wheel", title: "Guess the price", items: [
      { w: "a banana", o: "1F34C" }, { w: "an avocado", o: "1F951" }, { w: "a mango", o: "1F96D" },
      { w: "corn", o: "1F33D" }, { w: "a taco", o: "1F32E" }, { w: "a pineapple", o: "1F34D" },
      { w: "a quesadilla", o: "1FAD3" }, { w: "a watermelon", o: "1F349" },
    ] },
    oddFood: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT a fruit?", options: ["a mango", "a pineapple", "a taco", "a watermelon"], a: 2 },
      { q: "Which one is NOT a drink?", options: ["agua fresca", "horchata", "juice", "avocado"], a: 3 },
      { q: "Which one is NOT money?", options: ["pesos", "coins", "dollars", "tortillas"], a: 3 },
      { q: "Which one is NOT sweet?", options: ["churros", "a mango", "a hot pepper", "a cookie"], a: 2 },
      { q: "Which one is NOT a question?", options: ["How much is it?", "Can I help you?", "Here you are.", "Is it cheaper?"], a: 2 },
    ] },

    /* Language Focus checks */
    checkE: { type: "quiz", title: "Quick check", items: [
      { o: "1F96D", q: "You want a mango. You say…", options: ["I'd like a mango, please.", "Mango is yellow.", "I like mango is."], a: 0 },
      { q: "You want to know the price. You ask…", options: ["How much is it?", "How many is it?", "What is it?"], a: 0 },
      { say: "It's fifteen pesos.", options: ["15 pesos", "50 pesos", "5 pesos"], a: 0 },
      { say: "It's fifty pesos.", options: ["15 pesos", "50 pesos", "5 pesos"], a: 1 },
      { q: "A banana is 5 pesos. A mango is 10 pesos. Which is cheaper?", options: [{ w: "the banana", o: "1F34C" }, { w: "the mango", o: "1F96D" }], a: 0 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "I'd like a mango, please.",
      "How much is it?",
      "It's ten pesos.",
      "Here you are.",
      "The banana is cheaper.",
    ] },
    checkV: { type: "quiz", title: "Quick check", items: [
      { q: "Taco: 15 pesos. Quesadilla: 20 pesos. The taco is ___ the quesadilla.", options: ["cheaper than", "more cheaper than", "cheap that"], a: 0 },
      { q: "Choose the right one.", options: ["The pineapple is more expensive than the mango.", "The pineapple is expensiver than the mango.", "The pineapple is more expensive that the mango."], a: 0 },
      { q: "How much ___ the tacos?", options: ["is", "are", "does"], a: 1 },
      { q: "Churro: 8 pesos. Agua fresca: 10 pesos. Is the churro cheaper than the agua fresca?", options: ["Yes, it is.", "No, it isn't.", "Yes, it's."], a: 0 },
      { q: "Which one is polite?", options: ["I'd like a tamale, please.", "Give me a tamale.", "I want tamale."], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "Is the mango cheaper than the pineapple?",
      "How much are the tacos?",
      "I'd like two tamales, please.",
      "The quesadilla is more expensive than the taco.",
      "We chose the churro because it's cheaper.",
    ] },

    /* Practice */
    foodMemory: { type: "memory", pairs: [
      { w: "mango", o: "1F96D" }, { w: "avocado", o: "1F951" }, { w: "corn", o: "1F33D" }, { w: "taco", o: "1F32E" },
      { w: "tamale", o: "1FAD4" }, { w: "pineapple", o: "1F34D" }, { w: "watermelon", o: "1F349" }, { w: "churros", o: "cut:churros" },
    ] },
    priceSort: { type: "sort", groups: [{ w: "Cheaper than 10 pesos", o: "2B07" }, { w: "More expensive than 10 pesos", o: "2B06" }], items: [
      { w: "a lime · 3 pesos", o: "1F34B-200D-1F7E9", g: 0 }, { w: "a tomato · 4 pesos", o: "1F345", g: 0 },
      { w: "a cookie · 6 pesos", o: "1F36A", g: 0 }, { w: "strawberries · 9 pesos", o: "1F353", g: 0 },
      { w: "an ice cream · 14 pesos", o: "1F368", g: 1 }, { w: "a coconut · 25 pesos", o: "1F965", g: 1 },
      { w: "a burrito · 30 pesos", o: "1F32F", g: 1 }, { w: "a chocolate bar · 12 pesos", o: "1F36B", g: 1 },
    ] },
    marketBingo: { type: "bingo", title: "Market Bingo", items: [
      { w: "mango", o: "1F96D" }, { w: "avocado", o: "1F951" }, { w: "corn", o: "1F33D" }, { w: "taco", o: "1F32E" },
      { w: "tamale", o: "1FAD4" }, { w: "pineapple", o: "1F34D" }, { w: "quesadilla", o: "1FAD3" }, { w: "watermelon", o: "1F349" },
      { w: "banana", o: "1F34C" }, { w: "agua fresca", o: "1F964" }, { w: "cookie", o: "1F36A" }, { w: "churros", o: "cut:churros" },
      { w: "tomato", o: "1F345" }, { w: "lime", o: "1F34B-200D-1F7E9" }, { w: "coconut", o: "1F965" }, { w: "burrito", o: "1F32F" },
    ] },
    stallsQuiz: { type: "quiz", title: "Two stalls", items: [
      { q: "Where is the burrito cheaper?", options: ["at Sol Stall", "at Luna Stall"], a: 1 },
      { q: "Is the ice cream cheaper at Luna Stall?", options: ["Yes, it is.", "No, it isn't."], a: 1 },
      { q: "How much are the strawberries at Sol Stall?", options: ["They're 12 pesos.", "They're 15 pesos.", "It's 12 pesos."], a: 0 },
      { q: "You have 40 pesos. Can you buy a burrito and an ice cream at Luna Stall?", options: ["Yes, I can.", "No, I can't. It's 41 pesos."], a: 1 },
      { q: "Which is the cheapest at Luna Stall?", options: ["the cookie", "the coconut", "the burrito"], a: 0 },
    ] },
    budgetWheel: { type: "wheel", title: "Budget challenge", items: [
      { w: "30 pesos · lunch for you", o: "1F32E" }, { w: "50 pesos · lunch for two", o: "1F465" },
      { w: "25 pesos · a snack and a drink", o: "1F964" }, { w: "40 pesos · no meat!", o: "1F96C" },
      { w: "60 pesos · a picnic for three", o: "1F9FA" }, { w: "20 pesos · something sweet", o: "1F36A" },
      { w: "45 pesos · a hot lunch and a fruit", o: "1FAD4" }, { w: "35 pesos · two fruits and a drink", o: "1F96D" },
    ] },

    /* Extras */
    listenPrices: { type: "quiz", title: "Listen and choose", items: [
      { say: "The mango is ten pesos.", options: ["10 pesos", "2 pesos", "100 pesos"], a: 0 },
      { say: "It's fifteen pesos.", options: ["50 pesos", "15 pesos", "5 pesos"], a: 1 },
      { say: "It's fifty pesos.", options: ["15 pesos", "5 pesos", "50 pesos"], a: 2 },
      { say: "It's thirteen pesos.", options: ["13 pesos", "30 pesos", "3 pesos"], a: 0 },
      { say: "I'd like an avocado, please.", options: [{ w: "avocado", o: "1F951" }, { w: "mango", o: "1F96D" }, { w: "corn", o: "1F33D" }], a: 0 },
      { say: "I'd like two tacos, please.", options: [{ w: "two tamales", o: "1FAD4" }, { w: "two tacos", o: "1F32E" }, { w: "two churros", o: "cut:churros" }], a: 1 },
    ] },
    foodSort: { type: "sort", groups: [{ w: "Fruit", o: "1F34E" }, { w: "Food", o: "1F37D" }, { w: "Drink", o: "1F9C3" }], items: [
      { w: "a mango", o: "1F96D", g: 0 }, { w: "a pineapple", o: "1F34D", g: 0 }, { w: "a watermelon", o: "1F349", g: 0 },
      { w: "a taco", o: "1F32E", g: 1 }, { w: "a tamale", o: "1FAD4", g: 1 }, { w: "a quesadilla", o: "1FAD3", g: 1 },
      { w: "agua fresca", o: "1F964", g: 2 }, { w: "hot chocolate", o: "2615", g: 2 }, { w: "milk", o: "1F95B", g: 2 },
    ] },
    coinQuiz: { type: "quiz", title: "Coin count", items: [
      { o: "1F34B-200D-1F7E9", q: "A lime is 3 pesos. Two limes?", options: ["6 pesos", "5 pesos", "33 pesos"], a: 0 },
      { q: "A cookie is 6 pesos. A tomato is 4 pesos. Together?", options: ["10 pesos", "12 pesos", "2 pesos"], a: 0 },
      { q: "You have 20 pesos. An ice cream is 14 pesos. How many pesos are left?", options: ["6 pesos", "4 pesos", "34 pesos"], a: 0 },
      { q: "Strawberries are 9 pesos. A cookie is 6 pesos. Together?", options: ["15 pesos", "16 pesos", "3 pesos"], a: 0 },
      { o: "1F32F", q: "You have 10 pesos. A burrito is 30 pesos. Can you buy it?", options: ["Yes, I can.", "No, I can't."], a: 1 },
    ] },
    customerCards: { type: "draw", label: "Customer card", cards: [
      { w: "You don't eat meat.", o: "1F96C" },
      { w: "You have only 20 pesos.", o: "1FA99" },
      { w: "You love sweet things.", o: "1F36A" },
      { w: "You're very hungry!", o: "1F32F" },
      { w: "You're buying lunch for two friends.", o: "1F465" },
      { w: "You don't like spicy food.", o: "1F336" },
      { w: "You want something cold to drink.", o: "1F964" },
    ] },
    cluesQuiz: { type: "quiz", title: "Mystery food clues", items: [
      { say: "It's green. It isn't sweet. You make guacamole with it.", options: [{ w: "avocado", o: "1F951" }, { w: "mango", o: "1F96D" }, { w: "lime", o: "1F34B-200D-1F7E9" }], a: 0 },
      { say: "It's very big and heavy. It's green outside and red inside.", options: [{ w: "pineapple", o: "1F34D" }, { w: "watermelon", o: "1F349" }, { w: "tomato", o: "1F345" }], a: 1 },
      { say: "It's a sweet snack. It's long and it has sugar.", options: [{ w: "churros", o: "cut:churros" }, { w: "corn", o: "1F33D" }, { w: "taco", o: "1F32E" }], a: 0 },
      { say: "It's yellow. You can eat it hot with lime and chili.", options: [{ w: "banana", o: "1F34C" }, { w: "mango", o: "1F96D" }, { w: "corn", o: "1F33D" }], a: 2 },
      { say: "It's hot food. It's inside a corn leaf.", options: [{ w: "quesadilla", o: "1FAD3" }, { w: "tamale", o: "1FAD4" }, { w: "burrito", o: "1F32F" }], a: 1 },
      { say: "It's a big yellow fruit. It has green leaves on top.", options: [{ w: "pineapple", o: "1F34D" }, { w: "banana", o: "1F34C" }, { w: "coconut", o: "1F965" }], a: 0 },
    ] },
    isAreSort: { type: "sort", groups: [{ w: "How much is it?", o: "0031-FE0F-20E3" }, { w: "How much are they?", o: "1F522" }], items: [
      { w: "a mango", o: "1F96D", g: 0 }, { w: "tacos", o: "1F32E", g: 1 }, { w: "a pineapple", o: "1F34D", g: 0 },
      { w: "tortillas", img: "c02-tortillas.jpg", g: 1 }, { w: "churros", o: "cut:churros", g: 1 }, { w: "an avocado", o: "1F951", g: 0 },
      { w: "bananas", o: "1F34C", g: 1 }, { w: "a watermelon", o: "1F349", g: 0 }, { w: "strawberries", o: "1F353", g: 1 },
      { w: "a quesadilla", o: "1FAD3", g: 0 },
    ] },
    photoReveal: { type: "reveal", title: "Mystery market photo", items: [
      { w: "tacos", img: "c02-tacos.jpg" }, { w: "tortillas", img: "c02-tortillas.jpg" }, { w: "corn", img: "c02-corn.jpg" },
      { w: "a mango", img: "c02-mango.jpg" }, { w: "an avocado", img: "c02-avocado.jpg" }, { w: "churros", img: "c02-churros.jpg" },
      { w: "aguas frescas", img: "c02-agua.jpg" },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which question is correct?", options: ["How much is?", "How much is it?", "How much it is?"], a: 1 },
      { q: "Which sentence is correct?", options: ["The taco is more cheap.", "The taco is more cheaper.", "The taco is cheaper."], a: 2 },
      { q: "Which sentence is correct?", options: ["The tacos are 30 pesos.", "The tacos is 30 pesos.", "The tacos be 30 pesos."], a: 0 },
      { q: "Which sentence is correct?", options: ["I'd like a avocado, please.", "I'd like an avocado, please.", "I like an avocado, please."], a: 1 },
      { q: "Which question is correct?", options: ["Is the mango cheaper that the pineapple?", "Is cheaper the mango than the pineapple?", "Is the mango cheaper than the pineapple?"], a: 2 },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "1F33D", q: "You want corn. You say…", options: ["I'd like corn, please.", "Corn is yellow.", "How much corn?"], a: 0 },
      { q: "You want to know the price. You ask…", options: ["How much is it?", "What's your name?", "Where is it?"], a: 0 },
      { q: "A banana is 5 pesos. A mango is 10 pesos. The banana is…", options: ["cheaper", "more expensive"], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "Taco: 15 pesos. Quesadilla: 20 pesos. The taco is ___ the quesadilla.", options: ["cheaper than", "more cheaper than", "cheap that"], a: 0 },
      { q: "How much ___ the tamales?", options: ["are", "is", "does"], a: 0 },
      { q: "Which one is polite?", options: ["I'd like a churro, please.", "Give me a churro.", "I want churro."], a: 0 },
    ] },
  },

  guide: {
    prep: "Pide papel y lápiz, o imprime las monedas ficticias (sección Imprimir). Ten listos en el chat los enlaces de las tarjetas: A y B para la primera ronda; C y D para el cambio de rol.",
    phases: {
      boarding: "Muestra el puesto de frutas y pregunta «What's your favorite fruit?». Acepta una palabra («Mango!») y devuélvela en frase completa: «Your favorite fruit is mango».",
      warmup: {
        explorers: "Mystery Food: amplía la imagen y deja que adivinen con «I think it's…». Market Moves: muestra cada gesto una vez y luego di las comidas cada vez más rápido; todos actúan y repiten la palabra. Market Memory Chain: cada niño repite la lista y agrega una comida; si alguien olvida, la clase ayuda.",
        voyagers: "Higher or Lower?: gira la rueda; la clase adivina el precio y tú respondes «Higher!» o «Lower!» con la lista de la caja del profesor. Odd One Out: eligen y explican con because. This or That?: preguntas rápidas; cada respuesta lleva una razón y una pregunta de vuelta («What about you?»).",
      },
      focus: {
        explorers: "Presenta «I'd like…, please» y «How much is it?» con los ejemplos en pantalla (máx. 3 minutos). Practica a coro fifteen / fifty marcando el acento con palmas. Haz el quiz y el ordenar juntos: un niño elige y la clase dice si está bien.",
        voyagers: "Tres reglas cortas: pedir con I'd like + a / an, comparar con cheaper than / more expensive than, e is / are con precios. Escribe en el chat «more cheaper» y que lo corrijan. Haz los dos ejercicios en voz alta, con una razón por respuesta.",
      },
      explore: "Comparte las fotos del mercado. Pide que nombren colores y comidas que conocen. Presenta el peso como la moneda de México y pregunta «What would you like to try?».",
      prepare: "Modela el diálogo: tú eres la vendedora y un niño el comprador; luego al revés. Cuida la entonación de «How much is it?». Practica «cheaper» con dos precios en pantalla: «10 or 18? Which is cheaper?». Haz las preguntas de control antes de seguir.",
      practice: {
        explorers: "Rondas de 3 minutos en parejas con los precios en pantalla. Señala quién compra primero. Si alguien se bloquea, puede señalar la comida y decir solo «I'd like…, please».",
        voyagers: "Parejas: compran dos cosas y comparan precios con «Is it cheaper than…?». Al cambiar de rol, cambian también la comida.",
      },
      mission: {
        explorers: "Ronda 1: Seller 1 (tarjeta A) y Buyer 1 (B). El comprador compra tres cosas, anota los precios y suma. Ronda 2: cambian de rol con Seller 2 (C) y Buyer 2 (D). Cada lista tiene una elección («Buy the cheaper one!»), así que el comprador debe preguntar «Is the… cheaper than the…?». Totales esperados: 30 pesos en ambas rondas.",
        voyagers: "Grupos de 3 o 4: Stall A, Stall B y uno o dos compradores (ambos abren la tarjeta C; si son dos, cada uno visita un puesto y luego comparan). A los 10 minutos haz clic en «Market news» y lee la tarjeta en voz alta: un producto se agota o cambia de precio. Los compradores ajustan el menú sin pasar los 50 pesos, respetan que Max no come carne y explican su decisión con because. Abre la respuesta posible solo al final.",
      },
      share: "Cada comprador presenta su lista o su menú y el total. La clase hace una pregunta. Valida con una frase concreta: «Preguntaste tres precios y no pasaste el presupuesto».",
      close: "Retoma «How much is it?» y «Is it cheaper than…?» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«How much is?» → «How much is it?».",
      "«It's more cheap» → «It's cheaper».",
      "«I want a mango» → «I'd like a mango, please» (más cortés).",
      "«The tacos is…» → «The tacos are…».",
      "Números: fifteen /fɪfˈtiːn/ (acento al final) vs. fifty /ˈfɪfti/ (acento al inicio).",
    ],
    noPortal: "Muestra las fotos de comida en pantalla. Envía por chat privado la lista de precios al vendedor y la lista de compras al comprador. Para el producto agotado, anúncialo tú en voz alta.",
    focusEs: [
      "Explorers: «I'd like…, please» se enseña como un bloque fijo para pedir con cortesía (quisiera). «How much is it?» pregunta el precio y la respuesta es siempre «It's … pesos». No hace falta explicar gramática: modela, repite y señala la comida.",
      "Voyagers: el comparativo de palabras cortas se forma con -er (cheap → cheaper) y el de palabras largas con more (more expensive); después va than, no «that». Error típico: «more cheaper» o «more cheap». Reformula sin detener la actividad: «Ah, it's cheaper!».",
      "Uno o varios: How much is it? / It's… para un producto; How much are they? / They're… para varios (tacos, tortillas). Si dicen «The tacos is…», repite la frase correcta con énfasis: «The tacos ARE 30 pesos? OK!».",
      "Números: fifteen (acento al final) y fifty (acento al inicio) se confunden mucho y cambian el precio. Marca el acento con palmas y pide que lo repitan en parejas antes de la misión.",
    ],
    extras: "Coin Count y How Much? Listen! sirven de relleno de 5 minutos. The Picky Customer es ideal si los Voyagers terminan la misión antes; Bring It to the Market! recupera la energía de los Explorers.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c02-agua.jpg", {"title":"Agua de frutas en el mercado Roma","author":"Mariann Villegas","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Agua_de_frutas_en_el_mercado_Roma.jpg"});
SK.photo("c02-avocado.jpg", {"title":"Avocado Hass - single and halved","author":"Ivar Leidus","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Avocado_Hass_-_single_and_halved.jpg"});
SK.photo("c02-churros.jpg", {"title":"Churros en vasos en Londres - A Taste of Spain","author":"Garry Knight from London, England","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0","source":"https://commons.wikimedia.org/wiki/File:Churros_en_vasos_en_Londres_-_A_Taste_of_Spain.jpg"});
SK.photo("c02-corn.jpg", {"title":"Elote asándose","author":"ProtoplasmaKid","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Elote_as%C3%A1ndose.jpg"});
SK.photo("c02-cover.jpg", {"title":"Frutas y verduras en el mercado de Metepec 26","author":"Avecus","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Frutas_y_verduras_en_el_mercado_de_Metepec_26.jpg"});
SK.photo("c02-fruit.jpg", {"title":"Puesto frutas en el Mercado de Medellín","author":"Karinadejesus","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Puesto_frutas_en_el_Mercado_de_Medell%C3%ADn.jpg"});
SK.photo("c02-mango.jpg", {"title":"Mangos - single and halved","author":"Ivar Leidus","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Mangos_-_single_and_halved.jpg"});
SK.photo("c02-tacos.jpg", {"title":"Tacos al pastor, taco de panza","author":"T.Tseng","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Tacos_al_pastor,_taco_de_panza.jpg"});
SK.photo("c02-tortillas.jpg", {"title":"Tortillas de maiz blanco (México) 02","author":"ProtoplasmaKid","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Tortillas_de_maiz_blanco_(M%C3%A9xico)_02.jpg"});
