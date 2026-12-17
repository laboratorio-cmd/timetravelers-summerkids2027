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

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Thumbs Up, Thumbs Down", kind: "moving", mins: 5, how: "Listen. Stand up and show your thumb. Then answer!", blocks: [
        { t: "items", items: [{ w: "Yes, I do!", o: "1F44D" }, { w: "No, I don't.", o: "1F44E" }] },
        { t: "say", lines: ["Do you like rice?", "Do you like fish?", "Do you like carrots?", "Do you like strawberries?", "Do you like corn?"] },
        { t: "tip", text: "Thumbs up: Yes, I do! Thumbs down: No, I don't." },
      ] },
      { title: "Mystery Food", kind: "game", mins: 5, how: "Look at the picture. What food is it?", blocks: [
        { t: "widget", id: "foodReveal" },
        { t: "say", lines: ["I think it's…", "It's a rice ball!"] },
      ] },
      { title: "Bento Colors", kind: "speaking", mins: 4, how: "Look at the bento. Say the food and its color.", blocks: [
        { t: "photo", img: "c10-cover.jpg", caption: "A bento box" },
        { t: "ask", lines: ["What's white?", "What's red?", "What's yellow?", "What's black?"] },
        { t: "say", lines: ["The rice is white.", "The tomatoes are red.", "I can see eggs!"] },
      ] },
    ],
    voyagers: [
      { title: "Mystery Food", kind: "game", mins: 4, how: "What food is it? Say if you like it.", blocks: [
        { t: "widget", id: "foodReveal" },
        { t: "say", lines: ["I think it's…", "I like it. / I don't like it. I'd prefer…"] },
      ] },
      { title: "Food Questions", kind: "speaking", mins: 6, how: "Spin the wheel. Answer the question. Then ask a friend.", blocks: [
        { t: "widget", id: "foodQWheel" },
        { t: "say", lines: ["I'd prefer… because…", "I usually eat…", "What about you?"] },
      ] },
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddFood" },
        { t: "say", lines: ["… is different because it's not a fruit.", "… is different because…"] },
      ] },
    ],
  },

  /* Language Focus: words, phrases, how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "Do you like…?", text: "Ask Do you like…? Answer Yes, I do. or No, I don't.",
        examples: ["**Do you like** fish?", "**Yes, I do.**", "**Do you like** tomatoes?", "**No, I don't.**"],
        es: "Do you like…? = ¿te gusta…? La respuesta corta es Yes, I do / No, I don't (no: Yes, I like)." },
      { t: "rule", title: "I'd like some… / I'd prefer…", text: "Ask for food: I'd like some… Say no nicely: I'd prefer…",
        examples: ["**I'd like some** rice, please.", "No, thanks. **I'd prefer** carrots.", "**What about** chicken?", "Yes, please!"],
        es: "I'd like some… = quisiera un poco de… (para pedir). I'd prefer… = preferiría… (decir que no con amabilidad). What about…? = ¿y qué tal…? (ofrecer otra cosa)." },
      { t: "pron", text: "Food words have a strong part. Say it louder!", words: ["to**ma**toes", "**straw**berries", "**broc**coli", "**dump**lings", "**car**rots", "**chick**en", "I'd pre**fer**"] },
      { t: "widget", id: "checkE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "I like or I'd like?", text: "I like = always. I'd like = I want it now (polite).",
        examples: ["I **like** fish. It's my favorite.", "**I'd like** some fish, please.", "**Do you like** rice? Yes, I **do**.", "**Would you like** some rice? Yes, **please**."],
        es: "I like = me gusta (en general). I'd like = quisiera (para pedir ahora, cortés). Do you like…? → Yes, I do. Would you like…? → Yes, please / No, thanks." },
      { t: "rule", title: "Saying no politely", text: "Say No, thanks + I'd prefer… Offer something new: What about…?",
        examples: ["**No, thanks. I'd prefer** corn.", "**I'd prefer** carrots **because** they're sweet.", "**What about** dumplings?", "**What about** two rice balls?"],
        es: "I'd prefer = preferiría: rechaza con cortesía y propone otra cosa. What about…? = ¿y qué tal…? para ofrecer una alternativa sin discutir." },
      { t: "rule", title: "some and How many…?", text: "some + food. How many + things you can count.",
        examples: ["I'd like **some** rice.", "I'd like **some** grapes.", "**How many** rice balls would you like?", "**Two**, please. / **Just one**, please."],
        es: "some = un poco de / unos (a veces no se traduce). How many + plural sirve para contar (How many eggs?). How much se usa para el precio (How much is it?)." },
      { t: "pron", text: "Yes/no questions and offers go up at the end.", words: ["Do you like **fish**?", "Would you like some **rice**?", "What about **chick**en?", "Is that **OK**?"] },
      { t: "widget", id: "checkV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Who Am I?", kind: "speaking", mins: 7, how: "Be Ema, Tomás or Mia. Your partner asks and guesses.", blocks: [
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
      { t: "act", title: "Bento Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the food and its name!", blocks: [
        { t: "widget", id: "foodMemory" },
        { t: "say", lines: ["A1 and B3, please!", "Shrimp! I'd like some shrimp, please."] },
      ] },
      { t: "act", title: "Spin and Ask", kind: "speaking", mins: 6, how: "Spin the wheel. Ask a friend: Do you like…?", blocks: [
        { t: "widget", id: "foodWheel" },
        { t: "steps", items: ["Spin the wheel.", "Ask a friend: Do you like…?", "Your friend answers. Then your friend spins."] },
        { t: "say", lines: ["Yes, I do. I'd like some, please!", "No, I don't. I'd prefer…"] },
      ] },
      { t: "act", title: "Bento Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the food.", blocks: [
        { t: "widget", id: "bingo" },
        { t: "say", lines: ["Bingo! I have rice, fish and grapes."] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Food Interview", kind: "speaking", mins: 7, how: "Ask about four foods. Say no to one politely.", blocks: [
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
      { t: "act", title: "Polite or Not?", kind: "reading", mins: 5, how: "Read the situation. Choose the polite answer.", blocks: [
        { t: "widget", id: "politeQuiz" },
        { t: "tip", text: "Polite words: please, thanks, I'd like, I'd prefer, What about…?" },
      ] },
      { t: "act", title: "Spin a Customer", kind: "speaking", mins: 7, how: "Spin the wheel. A is the chef. B is the customer.", blocks: [
        { t: "widget", id: "customerWheel" },
        { t: "model", lines: [["A", "Would you like some broccoli, Kenji?"], ["B", "No, thanks. I'd prefer corn."], ["A", "OK. What about chicken?"], ["B", "Yes, please! I'd like two."]] },
        { t: "say", lines: ["Would you like some…?", "No, thanks. I'd prefer…", "What about…?"] },
      ] },
      { t: "act", title: "Bento Bingo", kind: "listening", mins: 7, how: "Listen and click the food. Then ask a partner: Do you like it?", blocks: [
        { t: "widget", id: "bingo" },
        { t: "say", lines: ["Bingo!", "Do you like shrimp? / Would you like some?"] },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "Character Bento", kind: "drawing", mins: 10, how: "Draw a bento with a funny face. Use rice, eggs and fruit!", es: "En Japón se hacen bentos con caras de personajes (kyaraben). Dibujan uno en papel y lo muestran a la cámara.", blocks: [
        { t: "draw", label: "Draw a bento with a funny face." },
        { t: "say", lines: ["The eyes are eggs.", "The mouth is a carrot.", "Do you like my bento?"] },
        { t: "ask", lines: ["Class: Yes, I do! I'd like some!"] },
      ] },
      { title: "Chef Says", kind: "moving", mins: 5, how: "Do it only when you hear: Chef says!", es: "Como Simón dice, pero con el chef; mímica de cocina para recuperar energía.", blocks: [
        { t: "items", items: [{ w: "chopsticks", o: "1F962" }, { w: "rice ball", o: "1F359" }, { w: "bento box", o: "1F371" }] },
        { t: "say", lines: ["Chef says: make a rice ball!", "Chef says: eat with chopsticks!", "Chef says: cut the carrots!", "Chef says: open your bento box!", "Wash the strawberries!"] },
        { t: "tip", text: "No Chef says? Don't move!" },
      ] },
      { title: "Listen and Choose", kind: "listening", mins: 6, how: "Click Listen. Which food is it?", es: "Comprensión auditiva con las frases del día.", blocks: [
        { t: "widget", id: "listenE" },
      ] },
      { title: "Fruit, Vegetable or Sea?", kind: "game", mins: 5, how: "Click a food. Then click its group.", es: "Clasifican la comida y dicen «I'd like some…» con la que eligen.", blocks: [
        { t: "widget", id: "foodSort" },
        { t: "say", lines: ["Shrimp is from the sea.", "I'd like some grapes, please."] },
      ] },
      { title: "Table Detective", kind: "reading", mins: 5, how: "Look at the table. Answer the questions.", es: "Lectura de la tabla de Who Am I? (Ema, Tomás y Mia) con Does he / she like…?", blocks: [
        { t: "table", head: ["Food", "Ema", "Tomás", "Mia"], rows: [
          ["rice", "✓", "✓", "✗"],
          ["fish", "✓", "✗", "✓"],
          ["eggs", "✗", "✓", "✓"],
          ["carrots", "✓", "✗", "✗"],
          ["strawberries", "✗", "✓", "✓"],
        ] },
        { t: "widget", id: "tableQuiz" },
      ] },
      { title: "Bento Spy", kind: "game", mins: 6, how: "Listen. Find the food in the box. Say its symbol!", es: "Di «I'd like some shrimp, please»; buscan la comida en la caja y dicen su símbolo: star, circle, triangle, square o diamond.", blocks: [
        { t: "widget", id: "bentoScene" },
        { t: "steps", items: ["The teacher says: I'd like some…", "Find the food in the box.", "Say the food and its symbol."] },
        { t: "say", lines: ["The shrimp! It's the triangle!"] },
      ] },
      { title: "Bento Chant", kind: "speaking", mins: 5, how: "Clap and say the chant. Then change the food!", es: "Canto con palmas; luego cambian la comida.", blocks: [
        { t: "say", lines: ["Rice ball, rice ball, do you like rice balls?", "Yes, I do! Yes, I do! I'd like some, please!", "Broccoli, broccoli, do you like broccoli?", "No, I don't! No, I don't! I'd prefer corn, please!"] },
      ] },
    ],
    voyagers: [
      { title: "Train Bento Menu", kind: "writing", mins: 8, how: "Create a bento for a train trip. Write the menu. Sell it!", es: "Inventan un bento para el tren rápido (ekiben), escriben el menú y lo ofrecen a la clase con «Would you like…?».", blocks: [
        { t: "form", title: "Our train bento", fields: ["Name of the bento:", "Food (3 or 4 things):", "Price: ___ yen", "It's good for people who like…", "It's not good for people who don't like…"] },
        { t: "say", lines: ["Would you like our… bento?", "It has… and… It costs… yen."] },
      ] },
      { title: "Find Someone Who…", kind: "speaking", mins: 10, how: "Ask your classmates. Write a name for each line.", es: "Preguntas Do you like…? / Would you prefer…? / Can you…? Solo gustos: no preguntes por alergias ni dietas.", blocks: [
        { t: "table", head: ["Find someone who…", "Name"], rows: [["likes sushi.", ""], ["would prefer noodles to rice.", ""], ["can eat with chopsticks.", ""], ["likes strawberries.", ""], ["doesn't like tomatoes.", ""]] },
        { t: "ask", lines: ["Do you like sushi?", "Would you prefer noodles or rice?", "Can you eat with chopsticks?"] },
      ] },
      { title: "Picky Eater", kind: "speaking", mins: 8, how: "Draw a card. The picky eater says no. The chef offers new food.", es: "Role-play: el «picky eater» rechaza con cortesía (I'd prefer…) y el chef ofrece alternativas con What about…? hasta lograr un sí.", blocks: [
        { t: "widget", id: "pickyCards" },
        { t: "model", lines: [["A", "Would you like some broccoli?"], ["B", "No, thanks. No green food for me!"], ["A", "What about carrots?"], ["B", "Yes, please! I'd like some carrots."]] },
        { t: "tip", text: "A is the chef. B is the picky eater." },
        { t: "say", lines: ["Would you like some…?", "No, thanks. I'd prefer…", "What about…?"] },
      ] },
      { title: "Japanese Food Memory", kind: "game", mins: 6, how: "Find the food and its Japanese name.", es: "Comidas típicas de Japón: sushi, ramen (fideos), onigiri (bola de arroz), gyoza (empanaditas), tempura (fritura), té verde, dango y curry con arroz.", blocks: [
        { t: "widget", id: "japanMemory" },
        { t: "say", lines: ["B2 and D1! Gyoza. They're dumplings.", "I'd like to try…"] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct?", es: "Corrección de los errores típicos de la clase (the, Yes I do, I'd like, how many).", blocks: [
        { t: "widget", id: "errorQuiz" },
      ] },
      { title: "Price Check", kind: "listening", mins: 6, how: "Listen to the price. Choose the number.", es: "Números grandes en yenes: one hundred fifty, three hundred fifty, one thousand two hundred.", blocks: [
        { t: "widget", id: "priceQuiz" },
      ] },
      { title: "Which Bento?", kind: "speaking", mins: 7, how: "Compare the two bentos. Which one would you prefer? Why?", es: "Comparan dos bentos (cheaper, bigger) y justifican su preferencia con because.", blocks: [
        { t: "table", head: ["", "Sea Bento", "Farm Bento"], rows: [
          ["Main food", "fish, shrimp and rice", "chicken, eggs and rice"],
          ["Vegetables", "cucumber", "broccoli and carrots"],
          ["Fruit", "grapes", "strawberries"],
          ["Price", "¥1,200", "¥900"],
        ] },
        { t: "say", lines: ["I'd prefer the… bento because…", "The Farm Bento is cheaper than the Sea Bento.", "What about you?"] },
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

    /* Warm-up */
    foodReveal: { type: "reveal", title: "Mystery food", items: [
      { w: "a rice ball", img: "c10-onigiri.jpg" }, { w: "corn", o: "1F33D" }, { w: "strawberries", o: "1F353" },
      { w: "broccoli", o: "1F966" }, { w: "shrimp", o: "1F364" }, { w: "dumplings", o: "1F95F" },
      { w: "an egg", o: "1F95A" }, { w: "sushi", o: "1F363" }, { w: "a bento box", img: "c10-cover.jpg" },
    ] },
    foodQWheel: { type: "wheel", title: "Food questions", items: [
      { w: "Sweet or salty? Why?", o: "1F36C" }, { w: "Rice or noodles? Why?", o: "1F35C" },
      { w: "Chopsticks or a fork?", o: "1F962" }, { w: "What fruit do you like?", o: "1F353" },
      { w: "What do you usually eat for lunch?", o: "1F371" }, { w: "Fish or chicken? Why?", o: "1F41F" },
      { w: "What food don't you like?", o: "1F44E" }, { w: "What's your favorite snack?", o: "1F36A" },
    ] },
    oddFood: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT a fruit?", options: ["strawberries", "grapes", "broccoli", "apple"], a: 2 },
      { q: "Which one is NOT from the sea?", options: ["fish", "shrimp", "chicken", "octopus"], a: 2 },
      { q: "Which one is NOT a vegetable?", options: ["carrots", "cucumber", "broccoli", "egg"], a: 3 },
      { q: "Which one is NOT Japanese food?", options: ["sushi", "rice balls", "tacos", "ramen"], a: 2 },
      { q: "Which one is NOT a question?", options: ["Do you like fish?", "What about rice?", "I'd prefer corn.", "Would you like some tea?"], a: 2 },
    ] },

    /* Language Focus checks */
    checkE: { type: "quiz", title: "Quick check", items: [
      { o: "1F41F", q: "Do you like fish?", options: ["Yes, I do.", "Yes, I like.", "Yes, I am."], a: 0 },
      { o: "1F345", q: "Do you like tomatoes? You don't. You say…", options: ["No, I not.", "No, I don't.", "No, I'm not."], a: 1 },
      { o: "1F35A", q: "You want rice. You say…", options: ["I like some rice, please.", "I'd some rice, please.", "I'd like some rice, please."], a: 2 },
      { o: "1F966", q: "Broccoli? No, thanks…", options: ["I'd prefer carrots.", "I prefer carrots I'd.", "I'd carrots prefer."], a: 0 },
      { o: "1F357", q: "Offer a new food. You say…", options: ["What chicken about?", "What about chicken?", "About what chicken?"], a: 1 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "Do you like fish?",
      "I'd like some rice, please.",
      "No, I don't.",
      "I'd prefer carrots, please.",
      "What about strawberries?",
    ] },
    checkV: { type: "quiz", title: "Quick check", items: [
      { q: "The chef asks: What would you like? You say…", options: ["I'd like some dumplings, please.", "I like some dumplings, please.", "I'd like dumplings some, please."], a: 0 },
      { q: "A: Do you like shrimp? B: …", options: ["Yes, please.", "Yes, I do.", "Yes, I like."], a: 1 },
      { q: "A: Would you like some tea? B: …", options: ["Yes, please.", "Yes, I do.", "Yes, I would like."], a: 0 },
      { q: "How ___ rice balls would you like?", options: ["much", "many", "some"], a: 1 },
      { q: "Broccoli? No, thanks. ___ corn.", options: ["I'd prefer", "I prefer to", "I'm prefer"], a: 0 },
      { q: "Max doesn't like carrots. Offer a new food.", options: ["What about tomatoes?", "Do you like carrots?", "Carrots, please."], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "Would you like some dumplings?",
      "I'd prefer corn because it's sweet.",
      "How many rice balls would you like?",
      "What about strawberries for dessert?",
      "No, thanks. I'd prefer chicken.",
    ] },

    /* Practice */
    foodMemory: { type: "memory", pairs: [
      { w: "rice ball", o: "1F359" }, { w: "egg", o: "1F95A" }, { w: "fish", o: "1F41F" }, { w: "chicken", o: "1F357" },
      { w: "shrimp", o: "1F364" }, { w: "broccoli", o: "1F966" }, { w: "carrots", o: "1F955" }, { w: "strawberries", o: "1F353" },
    ] },
    foodWheel: { type: "wheel", title: "Do you like…?", items: [
      { w: "rice", o: "1F35A" }, { w: "rice balls", o: "1F359" }, { w: "eggs", o: "1F95A" }, { w: "fish", o: "1F41F" },
      { w: "chicken", o: "1F357" }, { w: "shrimp", o: "1F364" }, { w: "dumplings", o: "1F95F" }, { w: "broccoli", o: "1F966" },
      { w: "tomatoes", o: "1F345" }, { w: "strawberries", o: "1F353" },
    ] },
    bingo: { type: "bingo", title: "Bento Bingo", items: [
      { w: "rice", o: "1F35A" }, { w: "rice ball", o: "1F359" }, { w: "egg", o: "1F95A" }, { w: "fish", o: "1F41F" },
      { w: "chicken", o: "1F357" }, { w: "shrimp", o: "1F364" }, { w: "dumplings", o: "1F95F" }, { w: "broccoli", o: "1F966" },
      { w: "carrots", o: "1F955" }, { w: "tomatoes", o: "1F345" }, { w: "corn", o: "1F33D" }, { w: "strawberries", o: "1F353" },
      { w: "grapes", o: "1F347" }, { w: "apple", o: "1F34E" }, { w: "cucumber", o: "1F952" }, { w: "bento box", o: "1F371" },
    ] },
    politeQuiz: { type: "quiz", title: "Polite or not?", items: [
      { o: "1F966", q: "The chef offers broccoli. You don't like it. You say…", options: ["No! Broccoli is bad.", "No, thanks. I'd prefer corn.", "I don't want it."], a: 1 },
      { o: "1F359", q: "You want two rice balls. You say…", options: ["I'd like two rice balls, please.", "Two rice balls, now!", "Give me rice balls."], a: 0 },
      { o: "1F41F", q: "Your friend says no to fish. You say…", options: ["Fish is good! Eat it!", "Why? Fish is my favorite.", "OK. What about chicken?"], a: 2 },
      { o: "1F95A", q: "The chef asks: How many eggs would you like?", options: ["Just one, please.", "Eggs.", "Yes, I do."], a: 0 },
      { o: "1F371", q: "The chef asks: Is that OK for you?", options: ["OK, OK, OK.", "Yes, thanks! It's perfect.", "Yes, I am."], a: 1 },
    ] },
    customerWheel: { type: "wheel", title: "Your customer", items: [
      { w: "Hana · loves shrimp · no tomatoes", o: "1F364" }, { w: "Kenji · loves chicken · no broccoli", o: "1F357" },
      { w: "Rosa · loves fish · no carrots", o: "1F41F" }, { w: "Ben · loves dumplings · no eggs", o: "1F95F" },
      { w: "Lily · loves eggs · no fish", o: "1F95A" }, { w: "Taro · loves rice balls · no corn", o: "1F359" },
      { w: "Omar · loves grapes · no shrimp", o: "1F347" }, { w: "Nina · loves corn · no chicken", o: "1F33D" },
    ] },

    /* Extras */
    listenE: { type: "quiz", title: "Listen and choose", items: [
      { say: "I'd like some strawberries, please.", options: [{ w: "strawberries", o: "1F353" }, { w: "grapes", o: "1F347" }, { w: "tomatoes", o: "1F345" }], a: 0 },
      { say: "No, thanks. I'd prefer corn.", options: [{ w: "carrots", o: "1F955" }, { w: "corn", o: "1F33D" }, { w: "broccoli", o: "1F966" }], a: 1 },
      { say: "Do you like shrimp?", options: [{ w: "fish", o: "1F41F" }, { w: "chicken", o: "1F357" }, { w: "shrimp", o: "1F364" }], a: 2 },
      { say: "What about dumplings?", options: [{ w: "dumplings", o: "1F95F" }, { w: "rice ball", o: "1F359" }, { w: "egg", o: "1F95A" }], a: 0 },
      { say: "I'd like two eggs, please.", options: [{ w: "apples", o: "1F34E" }, { w: "eggs", o: "1F95A" }, { w: "rice", o: "1F35A" }], a: 1 },
    ] },
    foodSort: { type: "sort", groups: [{ w: "fruit", o: "1F34E" }, { w: "vegetable", o: "1F96C" }, { w: "from the sea", o: "1F30A" }], items: [
      { w: "strawberries", o: "1F353", g: 0 }, { w: "grapes", o: "1F347", g: 0 }, { w: "watermelon", o: "1F349", g: 0 }, { w: "banana", o: "1F34C", g: 0 },
      { w: "broccoli", o: "1F966", g: 1 }, { w: "carrots", o: "1F955", g: 1 }, { w: "cucumber", o: "1F952", g: 1 }, { w: "corn", o: "1F33D", g: 1 },
      { w: "fish", o: "1F41F", g: 2 }, { w: "shrimp", o: "1F364", g: 2 }, { w: "octopus", o: "1F419", g: 2 }, { w: "crab", o: "1F980", g: 2 },
    ] },
    tableQuiz: { type: "quiz", title: "Table detective", items: [
      { o: "1F955", q: "Who likes carrots?", options: ["Ema", "Tomás", "Mia"], a: 0 },
      { o: "1F35A", q: "Who doesn't like rice?", options: ["Ema", "Tomás", "Mia"], a: 2 },
      { o: "1F41F", q: "Does Tomás like fish?", options: ["Yes, he does.", "No, he doesn't."], a: 1 },
      { o: "1F353", q: "Does Mia like strawberries?", options: ["Yes, she does.", "No, she doesn't."], a: 0 },
      { o: "1F371", q: "Make a bento for Ema. Choose:", options: ["eggs and strawberries", "rice, fish and carrots", "eggs, rice and fish"], a: 1 },
    ] },
    bentoScene: { type: "scene", bg: "#E8C99A", items: [
      { o: "1F359", x: 18, y: 30, s: 13, sym: "★" },
      { o: "1F95A", x: 48, y: 30, s: 11, sym: "●" },
      { o: "1F364", x: 78, y: 30, s: 12, sym: "▲" },
      { o: "1F966", x: 25, y: 72, s: 12, sym: "■" },
      { o: "1F353", x: 68, y: 72, s: 11, sym: "◆" },
    ] },

    /* Extras: Voyagers */
    pickyCards: { type: "draw", label: "Picky eater card", cards: [
      { w: "No green food for me!", o: "1F966" },
      { w: "Only sweet food, please!", o: "1F353" },
      { w: "No food from the sea!", o: "1F41F" },
      { w: "No red food for me!", o: "1F345" },
      { w: "Only yellow food, please!", o: "1F33D" },
      { w: "I'm very hungry: two of everything!", o: "1F371" },
    ] },
    japanMemory: { type: "memory", pairs: [
      { w: "sushi", o: "1F363" }, { w: "ramen", o: "1F35C" }, { w: "onigiri", o: "1F359" }, { w: "gyoza", o: "1F95F" },
      { w: "tempura", o: "1F364" }, { w: "green tea", o: "1F375" }, { w: "dango", o: "1F361" }, { w: "curry rice", o: "1F35B" },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which question is better?", options: ["Do you like the fish?", "Do you like fish?"], a: 1 },
      { q: "A: Do you like eggs? B: …", options: ["Yes, I like.", "Yes, I do."], a: 1 },
      { q: "You want eggs now. You say…", options: ["I like some eggs, please.", "I'd like some eggs, please."], a: 1 },
      { q: "Which question is correct?", options: ["How much rice balls?", "How many rice balls?"], a: 1 },
      { q: "Which sentence is correct?", options: ["I'd prefer corn because is sweet.", "I'd prefer corn because it's sweet."], a: 1 },
    ] },
    priceQuiz: { type: "quiz", title: "Price check", items: [
      { say: "The fish is three hundred yen.", options: ["¥300", "¥130", "¥3,000"], a: 0 },
      { say: "One rice ball is one hundred fifty yen.", options: ["¥115", "¥150", "¥500"], a: 1 },
      { say: "The shrimp is three hundred fifty yen.", options: ["¥315", "¥250", "¥350"], a: 2 },
      { say: "Two eggs, please. That's two hundred forty yen.", options: ["¥240", "¥214", "¥420"], a: 0 },
      { say: "The total is one thousand two hundred yen.", options: ["¥12,000", "¥1,200", "¥1,020"], a: 1 },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "1F35A", q: "Do you like rice?", options: ["Yes, I do.", "Yes, I like.", "Yes, I am."], a: 0 },
      { o: "1F345", q: "No, thanks. I'd ___ carrots.", options: ["prefer", "do", "am"], a: 0 },
      { o: "1F353", q: "I'd like some ___, please.", options: ["strawberries", "fish", "eggs"], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "___ you like some rice?", options: ["Would", "Are", "Does"], a: 0 },
      { q: "How ___ rice balls would you like?", options: ["many", "much", "some"], a: 0 },
      { q: "Chef: Broccoli? Friend: No, thanks. ___ corn.", options: ["I'd prefer", "I prefer to", "I'm prefer"], a: 0 },
    ] },
  },

  guide: {
    prep: "Pide a cada niño una hoja y lápices para dibujar una lonchera con cuatro espacios. Ten en el chat los enlaces de las tarjetas. Los gustos son siempre de personajes inventados: no preguntes por alergias, dietas ni datos de salud.",
    phases: {
      boarding: "Pregunta «What do you usually eat for lunch?». Acepta una palabra y devuélvela en frase completa: «Oh, you usually eat rice!».",
      warmup: {
        explorers: "Thumbs Up, Thumbs Down: lee «Do you like…?»; se paran, muestran el pulgar y contestan a coro «Yes, I do! / No, I don't.». Mystery Food: amplía la imagen y adivinan. Bento Colors: con la foto del bento preguntan y dicen colores (The rice is white).",
        voyagers: "Mystery Food diciendo si les gusta o qué preferirían. Food Questions: gira la ruleta, uno responde con una razón y pregunta a otro «What about you?». Odd One Out con because. Solo gustos: no preguntes por alergias ni dietas.",
      },
      focus: {
        explorers: "Máximo 4 minutos: «Do you like…?» con pulgar arriba o abajo y la respuesta corta Yes, I do / No, I don't. Luego «I'd like some…» para pedir y «I'd prefer…» para decir que no con amabilidad. Repitan a coro las comidas marcando la sílaba fuerte. Haz los dos ejercicios juntos.",
        voyagers: "Tres reglas cortas: I like (siempre) frente a I'd like (pedir ahora), cómo decir que no con cortesía (No, thanks. I'd prefer… / What about…?) y some / How many. Contrasta Do you like…? → Yes, I do con Would you like…? → Yes, please. Entonación ascendente en las ofertas. Ejercicios en voz alta.",
      },
      explore: "Muestra los dos bentos. Pide que nombren comidas y colores, y que cuenten los espacios de la caja. Explica en una frase que en Japón muchos niños llevan bento al colegio o de paseo, y que en los trenes rápidos se compra un bento para el viaje.",
      prepare: "Modela el diálogo con el audio. Practica «Do you like…?» con pulgar arriba o abajo. Presenta «I'd prefer…» como la forma amable de decir que no y «What about…?» para ofrecer otra cosa. Haz las preguntas de control.",
      practice: {
        explorers: "Juego «Who am I?»: un niño elige en secreto ser Ema, Tomás o Mia; el otro pregunta «Do you like…?» y adivina con «Are you…?». Rondas de 3 minutos; cambia quién empieza. Se puede señalar la comida antes de decirla. Después, Bento Memory en pantalla compartida, Spin and Ask (la ruleta elige la comida y el niño pregunta a un compañero por su nombre) y Bento Bingo con el enlace en el chat.",
        voyagers: "Parejas: cuatro preguntas «Do you like…?», una respuesta con «I'd prefer… because…» y una pregunta de cantidad («How many… would you like?»). Cambian de rol. Después, Polite or Not? en voz alta, Spin a Customer (A es el chef y ofrece; B es el cliente de la ruleta y rechaza con cortesía) y Bento Bingo. Los clientes de la ruleta no son los de la misión: así no se adelanta la información de las tarjetas.",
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
    focusEs: [
      "Explorers: «Do you like…?» se contesta con la respuesta corta Yes, I do / No, I don't, nunca con «Yes, I like». Para pedir comida se usa «I'd like some…, please» como bloque fijo, y para decir que no con amabilidad, «No, thanks. I'd prefer…».",
      "Voyagers: I like = me gusta en general; I'd like = quisiera, para pedir ahora. Por eso a «Do you like…?» se responde Yes, I do, y a «Would you like…?» se responde Yes, please / No, thanks. What about…? sirve para ofrecer otra opción sin discutir.",
      "Some acompaña a la comida en plural o incontable (some rice, some grapes). How many se usa para contar cosas (How many rice balls?) y How much para el precio (How much is it?). En los gustos generales no va «the»: Do you like fish? (no: Do you like the fish?).",
      "Errores típicos: «Yes, I like», «I like some eggs, please» y «How much rice balls?». Corrige sin detener la actividad: repite la forma correcta con naturalidad («Oh, you'd like some eggs!») y sigue. Recuerda: solo gustos de comida, sin preguntar por alergias, dietas ni salud.",
    ],
    extras: "Chef Says y Bento Chant sirven como pausa activa. Price Check y Which Bento? preparan bien la misión de voyagers (precios en yenes y comparar).",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c10-cover.jpg", {"title":"Handmade bento 03","author":"Novoklimov","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Handmade_bento_03.jpg"});
SK.photo("c10-onigiri.jpg", {"title":"Onigiri 002","author":"Ocdp","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Onigiri_002.jpg"});
SK.photo("c10-train-bento.jpg", {"title":"Japan Pic 1 Bento","author":"Fozzibab at English Wikipedia","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Japan_Pic_1_Bento.jpg"});
