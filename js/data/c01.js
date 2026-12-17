/* Class 01 · Passport Control · Module 1 America */
SK.mission({
  n: 1, module: 1,
  title: "Passport Control",
  where: "Chile & Mexico",
  goal: "Say where you are from and find out where someone is from.",
  goalEs: "Presentarse y averiguar de dónde viene otra persona.",
  language: ["I'm from…", "Where are you from?", "I'd like to visit… because…"],
  cover: "c01-cover.jpg",

  boarding: {
    question: "Welcome, travelers! Do you have a passport?",
    frames: ["Yes, I do.", "No, I don't.", "I don't know."],
    img: "c01-passport.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c01-santiago.jpg", caption: "Santiago, Chile" },
        { img: "c01-mexico.jpg", caption: "Mexico City, Mexico" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Can you see mountains? Where?",
      "Which city looks bigger?",
      "Which city would you like to visit?",
    ],
  },

  prepare: {
    model: [
      ["A", "Hello! What's your name?"],
      ["B", "Hi! I'm Ana."],
      ["A", "Where are you from, Ana?"],
      ["B", "I'm from Mexico."],
      ["A", "Where would you like to visit?"],
      ["B", "I'd like to visit Japan because I like sushi."],
    ],
    words: [
      { w: "passport", o: "1F6C2" }, { w: "country", o: "1F5FA" }, { w: "city", o: "1F3D9" },
      { w: "Chile", o: "1F1E8-1F1F1" }, { w: "Mexico", o: "1F1F2-1F1FD" }, { w: "Japan", o: "1F1EF-1F1F5" },
      { w: "Kenya", o: "1F1F0-1F1EA" }, { w: "Italy", o: "1F1EE-1F1F9" }, { w: "Australia", o: "1F1E6-1F1FA" },
      { w: "because", o: "1F4AC" },
    ],
    check: [
      "Do you show your card to your partner? (No!)",
      "Who asks first? (Card A)",
      "How many facts do you need? (Two)",
    ],
  },

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Mystery Flag", kind: "game", mins: 5, how: "Look at the picture. What country is it?", blocks: [
        { t: "widget", id: "flagReveal" },
        { t: "say", lines: ["I think it's…", "It's Chile!"] },
      ] },
      { title: "Stand Up If…", kind: "moving", mins: 5, how: "Listen. Stand up if it's true for you!", blocks: [
        { t: "items", items: [{ w: "Stand up", o: "1F9CD" }, { w: "Sit down", o: "1FA91" }, { w: "Wave", o: "1F44B" }] },
        { t: "say", lines: ["Stand up if you have a passport.", "Stand up if you like pizza.", "Stand up if you'd like to visit Japan.", "Wave if you like the beach.", "Sit down if you like trains."] },
      ] },
      { title: "Hello, Travelers!", kind: "speaking", mins: 4, how: "Say hello and your name. Then say a friend's name.", blocks: [
        { t: "steps", items: ["The teacher says: Hello! I'm… What's your name?", "Answer: Hi! I'm…", "Say a friend's name. Now it's their turn."] },
        { t: "say", lines: ["Hi! I'm…", "Nice to meet you!", "Your turn,…!"] },
      ] },
    ],
    voyagers: [
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddOne" },
        { t: "say", lines: ["… is different because it's a city.", "I think… because…"] },
      ] },
      { title: "Two Truths and a Lie", kind: "speaking", mins: 6, how: "Say three sentences. One is not true. Can the class find it?", blocks: [
        { t: "model", lines: [["A", "I'm from Chile. I'd like to visit Kenya. I have a blue passport."], ["B", "Hmm… I think the passport is the lie!"]] },
        { t: "say", lines: ["I'm from…", "I'd like to visit…", "I have…"] },
        { t: "ask", lines: ["Which one is the lie?", "Is it true?"] },
      ] },
      { title: "Mystery Flag", kind: "game", mins: 4, how: "What country is it? Say one more thing about it.", blocks: [
        { t: "widget", id: "flagReveal" },
        { t: "say", lines: ["It's… I'd like to visit it because…"] },
      ] },
    ],
  },

  /* Language Focus: words, phrases, how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "Where are you from?", text: "Say I'm from + a country.",
        examples: ["Where are you **from**?", "**I'm from** Chile.", "**He's from** Japan.", "**She's from** Kenya."],
        es: "Para decir de dónde eres: I'm from + país. Para preguntar: Where are you from? Para otra persona: He's from (él) / She's from (ella)." },
      { t: "rule", title: "I'd like to visit… because…", text: "Say a place. Then say why with because.",
        examples: ["**I'd like to visit** Japan.", "**because** I like sushi.", "I'd like to visit Kenya **because** I like lions."],
        es: "I'd like to visit = me gustaría visitar. Después de because va la razón: because I like… (porque me gusta…)." },
      { t: "pron", text: "Countries have a strong part. Say it louder!", words: ["**Chi**le", "**Mex**ico", "Ja**pan**", "**Ken**ya", "**It**aly", "Aus**tral**ia"] },
      { t: "widget", id: "flagQuiz" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "Asking questions", text: "Question word + are you + the rest.",
        examples: ["**Where are you** from?", "**Where are you** going?", "**Why are you** going there?", "**How long are you** staying?", "**What's** your name?"],
        es: "En la pregunta, are va antes de you: Where ARE YOU from? (no: Where you are from?)." },
      { t: "rule", title: "Giving reasons", text: "Use because + a sentence, or to + a verb.",
        examples: ["I'm going to Mexico **because** I'd like to visit my grandma.", "I'm going to Chile **to** see the mountains.", "I'm going to Mexico **to** watch a soccer game."],
        es: "Dos formas de dar una razón: because + frase completa, o to + verbo (to see, to visit, to watch)." },
      { t: "rule", title: "Talking about your traveler", text: "Use he's / she's for another person.",
        examples: ["My traveler **is** from Australia.", "**She's** going to Mexico.", "**He's** staying for ten days."],
        es: "Cuando cuentas lo que dijo otra persona: he's / she's + going / staying / from." },
      { t: "pron", text: "Wh- questions go down at the end.", words: ["Where are you **from**?", "Why are you **go**ing there?", "How long are you **stay**ing?"] },
      { t: "widget", id: "quizV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Pair Interview", kind: "speaking", mins: 6, how: "Ask and answer with your partner.", blocks: [
        { t: "steps", items: [
          "Look at your country card.",
          "Card A asks: Where are you from?",
          "Card B answers: I'm from…",
          "Now Card B asks. Card A answers.",
        ] },
        { t: "ask", lines: ["Where are you from?"] },
        { t: "say", lines: ["I'm from…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Flag Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the flag and its country!", blocks: [
        { t: "widget", id: "flagMemory" },
        { t: "say", lines: ["A1 and B3, please!", "It's Japan!"] },
      ] },
      { t: "act", title: "Country Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the country.", blocks: [
        { t: "widget", id: "bingo" },
        { t: "say", lines: ["Bingo! I have Chile, Japan and Kenya."] },
      ] },
      { t: "act", title: "Who Am I?", kind: "speaking", mins: 5, how: "Spin the wheel. Be that traveler!", blocks: [
        { t: "widget", id: "whoWheel" },
        { t: "say", lines: ["Hi! I'm… I'm from…", "I'd like to visit… because…"] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Speed Interviews", kind: "speaking", mins: 7, how: "Three questions in three minutes. Then change partners.", blocks: [
        { t: "steps", items: [
          "Work in pairs. Ask three questions: name, country, a place to visit.",
          "Answer with because or to.",
          "Swap roles. Ask one new question.",
        ] },
        { t: "ask", lines: ["What's your name?", "Where are you from?", "Where would you like to visit? Why?"] },
        { t: "say", lines: ["I'm from…", "I'd like to visit… because…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Fix the Question", kind: "game", mins: 5, how: "Put the words in order. Then ask a partner the question.", blocks: [
        { t: "widget", id: "questionsOrder" },
      ] },
      { t: "act", title: "Spin and Answer", kind: "speaking", mins: 6, how: "Spin the wheel. Answer the question with two sentences.", blocks: [
        { t: "widget", id: "qWheel" },
        { t: "tip", text: "Give a reason: because… / to…" },
      ] },
      { t: "act", title: "Country Bingo", kind: "listening", mins: 7, how: "Open your bingo card. Listen and click the country.", blocks: [
        { t: "widget", id: "bingo" },
        { t: "say", lines: ["Bingo! I have Chile, Japan and Kenya."] },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "Flag Painter", kind: "drawing", mins: 10, how: "Draw a flag of a country you'd like to visit. Show it and talk.", es: "Dibujan en papel y lo muestran a la cámara.", blocks: [
        { t: "draw", label: "Draw a flag of a country you'd like to visit." },
        { t: "say", lines: ["This is the flag of…", "I'd like to visit… because…"] },
      ] },
      { title: "Country or City?", kind: "game", mins: 5, how: "Click a word. Is it a country or a city?", es: "Clasificar países y ciudades.", blocks: [
        { t: "widget", id: "cityCountry" },
      ] },
      { title: "Simon Says: Passport Control", kind: "moving", mins: 5, how: "Do it only when you hear: Simon says!", es: "TPR para recuperar energía.", blocks: [
        { t: "say", lines: ["Simon says show me your passport.", "Simon says wave hello.", "Simon says point to Chile.", "Simon says stand up.", "Sit down!"] },
        { t: "tip", text: "No Simon says? Don't move!" },
      ] },
      { title: "Listen and Choose", kind: "listening", mins: 6, how: "Click Listen. Which flag is it?", es: "Comprensión auditiva con banderas.", blocks: [
        { t: "widget", id: "listenE" },
      ] },
      { title: "Spell It!", kind: "listening", mins: 8, how: "Listen to the letters. Write the name. Then spell your name.", es: "Practica el abecedario y How do you spell it?", blocks: [
        { t: "steps", items: ["The teacher spells a name: A, N, A.", "Write it on paper. Show the camera.", "Now spell your name for a friend."] },
        { t: "ask", lines: ["How do you spell it?"] },
        { t: "say", lines: ["L, E, O. Leo!"] },
      ] },
      { title: "Traveler Quiz", kind: "reading", mins: 6, how: "Do you remember the travelers? Choose the answer.", es: "Repaso de las tarjetas de la misión.", blocks: [
        { t: "widget", id: "travelQuiz" },
      ] },
    ],
    voyagers: [
      { title: "Find Someone Who…", kind: "speaking", mins: 10, how: "Ask your classmates. Write a name for each line.", es: "Preguntas sí/no con Do you…? / Would you like…?", blocks: [
        { t: "table", head: ["Find someone who…", "Name"], rows: [["would like to visit Japan.", ""], ["likes trains.", ""], ["has a pet.", ""], ["is from Santiago.", ""], ["likes spicy food.", ""]] },
        { t: "ask", lines: ["Would you like to visit Japan?", "Do you like trains?", "Do you have a pet?"] },
      ] },
      { title: "My Passport Page", kind: "writing", mins: 8, how: "Write your passport page. Then read it to a partner.", es: "Escritura breve y lectura en voz alta.", blocks: [
        { t: "form", title: "My passport", fields: ["Name:", "I'm from:", "I'd like to visit:", "Because:", "I'm staying for:"] },
        { t: "say", lines: ["My name is… I'm from…", "I'd like to visit… because…"] },
      ] },
      { title: "Spell the Country", kind: "listening", mins: 6, how: "Listen to the letters. Which country is it?", es: "Deletreo de países.", blocks: [
        { t: "widget", id: "spellQuiz" },
      ] },
      { title: "Travel Agent", kind: "speaking", mins: 10, how: "A is a travel agent. B spins and chooses a trip.", es: "Role-play con razones y duración del viaje.", blocks: [
        { t: "widget", id: "destWheel" },
        { t: "ask", lines: ["Where would you like to go?", "Why?", "How long are you staying?"] },
        { t: "say", lines: ["I'd like to go to… to…", "I'm staying for… days."] },
      ] },
      { title: "Nationality Memory", kind: "game", mins: 6, how: "Find the flag and its nationality word.", es: "Nacionalidades: Chilean, Mexican, Japanese…", blocks: [
        { t: "widget", id: "natMemory" },
        { t: "say", lines: ["She's from Japan. She's Japanese."] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct?", es: "Corrección de errores típicos.", blocks: [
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
      title: "Passport Interview",
      blocks: [
        { t: "steps", items: [
          "Open your traveler card. Don't show it!",
          "Ask your partner questions.",
          "Remember two facts.",
          "Tell the class your two facts.",
          "Then stamp your passport!",
        ] },
        { t: "ask", lines: ["Where are you from?", "Where would you like to visit?"] },
      ],
      cards: ["a", "b", "c", "d"],
      done: "You tell the class two facts about your partner.",
    },
    voyagers: {
      title: "Customs Check",
      blocks: [
        { t: "steps", items: [
          "Make groups of three: Agent, Traveler, Observer.",
          "The Agent asks questions. The answers are NOT on the Agent's card.",
          "The Traveler answers with the traveler card.",
          "The Observer checks the questions and listens for because.",
          "Change roles. Use a new traveler card.",
        ] },
        { t: "tip", text: "Twist: the Traveler gives one short answer. The Agent asks a new question." },
      ],
      cards: ["agent", "t1", "t2", "t3", "observer"],
      done: "The Agent tells the group where the traveler is going and why.",
    },
  },

  levelUp: [
    "Ask for help: Can you repeat that, please?",
    "Ask: How do you spell it?",
    "Ask a new question: What's your favorite food?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Tell the class about your partner." },
      { t: "say", lines: ["This is… She's / He's from…", "She'd / He'd like to visit… because…"] },
      { t: "ask", lines: ["Class, ask one question: Why?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Agents, report your traveler." },
      { t: "say", lines: ["My traveler is from…", "She's / He's going to… because…"] },
      { t: "ask", lines: ["Class: Is it a good reason? Ask one new question."] },
    ] },
  },

  close: {
    can: "I can say where I'm from and ask: Where are you from?",
    recap: ["Where are you from?", "I'd like to visit… because…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Traveler A", blocks: [
        { t: "facts", rows: [["Name", "Ana"], ["From", "Mexico", "1F1F2-1F1FD"], ["City", "Mexico City"], ["Likes", "tacos", "1F32E"], ["Wants to visit", "Japan", "1F1EF-1F1F5"], ["Because", "I like sushi.", "1F363"]] },
        { t: "say", lines: ["I'm from Mexico.", "I'd like to visit Japan because I like sushi."] },
        { t: "ask", lines: ["Where are you from?", "Where would you like to visit?"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "b", role: "Traveler B", blocks: [
        { t: "facts", rows: [["Name", "Leo"], ["From", "Chile", "1F1E8-1F1F1"], ["City", "Valparaíso"], ["Likes", "the beach", "1F3D6"], ["Wants to visit", "Kenya", "1F1F0-1F1EA"], ["Because", "I like lions.", "1F981"]] },
        { t: "say", lines: ["I'm from Chile.", "I'd like to visit Kenya because I like lions."] },
        { t: "ask", lines: ["Where are you from?", "Where would you like to visit?"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "c", role: "Traveler C", blocks: [
        { t: "facts", rows: [["Name", "Yuki"], ["From", "Japan", "1F1EF-1F1F5"], ["City", "Tokyo"], ["Likes", "trains", "1F685"], ["Wants to visit", "Australia", "1F1E6-1F1FA"], ["Because", "I like kangaroos.", "1F998"]] },
        { t: "say", lines: ["I'm from Japan.", "I'd like to visit Australia because I like kangaroos."] },
        { t: "ask", lines: ["Where are you from?", "Where would you like to visit?"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "d", role: "Traveler D", blocks: [
        { t: "facts", rows: [["Name", "Amara"], ["From", "Kenya", "1F1F0-1F1EA"], ["City", "Nairobi"], ["Likes", "soccer", "26BD"], ["Wants to visit", "Italy", "1F1EE-1F1F9"], ["Because", "I like pizza.", "1F355"]] },
        { t: "say", lines: ["I'm from Kenya.", "I'd like to visit Italy because I like pizza."] },
        { t: "ask", lines: ["Where are you from?", "Where would you like to visit?"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
    ],
    voyagers: [
      { id: "agent", role: "Agent", blocks: [
        { t: "text", text: "You work at passport control. Find out about the traveler." },
        { t: "ask", lines: ["What's your name?", "Where are you from?", "Where are you going?", "Why are you going there?", "How long are you staying?"] },
        { t: "form", title: "Traveler form", fields: ["Name:", "From:", "Going to:", "Reason:", "How long:"] },
        { t: "tip", text: "Short answer? Ask a new question." },
        { t: "levelup", lines: ["Can you repeat that, please?", "How do you spell it?"] },
      ] },
      { id: "t1", role: "Traveler 1", blocks: [
        { t: "facts", rows: [["Name", "Sofi"], ["From", "Chile", "1F1E8-1F1F1"], ["Going to", "Mexico", "1F1F2-1F1FD"], ["Reason", "visit my grandma", "1F475"], ["How long", "two weeks"], ["In my bag", "a gift and a camera", "1F381"]] },
        { t: "say", lines: ["I'm from Chile.", "I'm going to Mexico because I'd like to visit my grandma."] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "t2", role: "Traveler 2", blocks: [
        { t: "facts", rows: [["Name", "Max"], ["From", "Italy", "1F1EE-1F1F9"], ["Going to", "Chile", "1F1E8-1F1F1"], ["Reason", "see the mountains", "1F3D4"], ["How long", "ten days"], ["In my bag", "boots and a big jacket", "1F97E"]] },
        { t: "say", lines: ["I'm from Italy.", "I'm going to Chile because I'd like to see the mountains."] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "t3", role: "Traveler 3", blocks: [
        { t: "facts", rows: [["Name", "Mia"], ["From", "Australia", "1F1E6-1F1FA"], ["Going to", "Mexico", "1F1F2-1F1FD"], ["Reason", "a soccer game", "26BD"], ["How long", "one week"], ["In my bag", "a T-shirt and a ticket", "1F3AB"]] },
        { t: "say", lines: ["I'm from Australia.", "I'm going to Mexico because I'd like to see a soccer game."] },
        { t: "tip", text: "Answer only the questions you hear!" },
      ] },
      { id: "observer", role: "Observer", blocks: [
        { t: "text", text: "Listen to the Agent and the Traveler." },
        { t: "form", title: "Observer check", fields: ["How many questions did the Agent ask?", "Did the Traveler use because? (yes / no)", "One good sentence I heard:"] },
        { t: "say", lines: ["Good question! You asked…"] },
      ] },
    ],
  },

  print: [
    { title: "My passport page", blocks: [
      { t: "form", title: "Passport", fields: ["My name:", "I'm from:", "I'd like to visit:", "Because:"] },
      { t: "draw", label: "Draw your flag or your face" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },

    /* Warm-up */
    flagReveal: { type: "reveal", title: "Mystery flag", items: [
      { w: "Chile", o: "1F1E8-1F1F1" }, { w: "Mexico", o: "1F1F2-1F1FD" }, { w: "Japan", o: "1F1EF-1F1F5" },
      { w: "Kenya", o: "1F1F0-1F1EA" }, { w: "Italy", o: "1F1EE-1F1F9" }, { w: "Brazil", o: "1F1E7-1F1F7" },
      { w: "Canada", o: "1F1E8-1F1E6" }, { w: "South Korea", o: "1F1F0-1F1F7" },
    ] },
    oddOne: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT a country?", options: ["Chile", "Japan", "Paris", "Kenya"], a: 2 },
      { q: "Which one is NOT a city?", options: ["Tokyo", "Mexico City", "Santiago", "Australia"], a: 3 },
      { q: "Which one is NOT in America?", options: ["Mexico", "Canada", "Italy", "Brazil"], a: 2 },
      { q: "Which one is NOT a question?", options: ["Where are you from?", "What's your name?", "I'm from Peru.", "How old are you?"], a: 2 },
      { q: "Which one is NOT in Asia?", options: ["Japan", "South Korea", "China", "Morocco"], a: 3 },
    ] },

    /* Language Focus checks */
    flagQuiz: { type: "quiz", title: "Quick check", items: [
      { o: "1F1EF-1F1F5", q: "Where is she from?", options: ["She's from Japan.", "She's from Chile.", "She's from Kenya."], a: 0 },
      { o: "1F1F2-1F1FD", q: "Where is he from?", options: ["He's from Italy.", "He's from Mexico.", "He's from Japan."], a: 1 },
      { o: "1F1F0-1F1EA", q: "Where are you from?", options: ["I'm from Australia.", "I'm from Mexico.", "I'm from Kenya."], a: 2 },
      { o: "1F1E8-1F1F1", q: "Where are you from?", options: ["I'm from Chile.", "I'm Chile from.", "From Chile I'm."], a: 0 },
      { q: "Choose the right one.", options: ["I'd like to visit Italy because I like pizza.", "I'd like visit Italy because pizza.", "I like to visit Italy because I like pizza is."], a: 0 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "Where are you from?",
      "I'm from Chile.",
      "I'd like to visit Japan.",
      "I like lions because they are big.",
    ] },
    quizV: { type: "quiz", title: "Quick check", items: [
      { q: "Choose the right question.", options: ["Where are you from?", "Where you are from?", "From where you are?"], a: 0 },
      { q: "Choose the right question.", options: ["How long you are staying?", "How long are you staying?", "How long staying are you?"], a: 1 },
      { q: "I'm going to Kenya ___ see the lions.", options: ["to", "because", "for"], a: 0 },
      { q: "I'm going to Japan ___ I love anime.", options: ["to", "because", "and"], a: 1 },
      { q: "Mia is from Australia. ___ going to Mexico.", options: ["He's", "She's", "I'm"], a: 1 },
    ] },
    orderV: { type: "order", title: "Make the question", items: [
      "Where are you going?",
      "Why are you going there?",
      "How long are you staying?",
      "She's going to Mexico to visit her grandma.",
    ] },

    /* Practice */
    flagMemory: { type: "memory", pairs: [
      { w: "Chile", o: "1F1E8-1F1F1" }, { w: "Mexico", o: "1F1F2-1F1FD" }, { w: "Japan", o: "1F1EF-1F1F5" },
      { w: "Kenya", o: "1F1F0-1F1EA" }, { w: "Italy", o: "1F1EE-1F1F9" }, { w: "Australia", o: "1F1E6-1F1FA" },
    ] },
    bingo: { type: "bingo", title: "Country Bingo", items: [
      { w: "Chile", o: "1F1E8-1F1F1" }, { w: "Mexico", o: "1F1F2-1F1FD" }, { w: "Japan", o: "1F1EF-1F1F5" },
      { w: "Kenya", o: "1F1F0-1F1EA" }, { w: "Italy", o: "1F1EE-1F1F9" }, { w: "Australia", o: "1F1E6-1F1FA" },
      { w: "Brazil", o: "1F1E7-1F1F7" }, { w: "Canada", o: "1F1E8-1F1E6" }, { w: "Spain", o: "1F1EA-1F1F8" },
      { w: "France", o: "1F1EB-1F1F7" }, { w: "Morocco", o: "1F1F2-1F1E6" }, { w: "South Korea", o: "1F1F0-1F1F7" },
      { w: "New Zealand", o: "1F1F3-1F1FF" }, { w: "Peru", o: "1F1F5-1F1EA" }, { w: "China", o: "1F1E8-1F1F3" },
      { w: "the USA", o: "1F1FA-1F1F8" },
    ] },
    whoWheel: { type: "wheel", title: "Who are you today?", items: [
      { w: "Ana · Mexico · tacos", o: "1F1F2-1F1FD" }, { w: "Leo · Chile · mountains", o: "1F1E8-1F1F1" },
      { w: "Yuki · Japan · trains", o: "1F1EF-1F1F5" }, { w: "Amara · Kenya · lions", o: "1F1F0-1F1EA" },
      { w: "Marco · Italy · pizza", o: "1F1EE-1F1F9" }, { w: "Jack · Australia · kangaroos", o: "1F1E6-1F1FA" },
    ] },
    questionsOrder: { type: "order", title: "Fix the question", items: [
      "What's your name?",
      "Where are you from?",
      "Where would you like to go?",
      "Why would you like to go there?",
      "How long are you staying?",
      "Do you have a passport?",
    ] },
    qWheel: { type: "wheel", title: "Answer the question", items: [
      { w: "Where are you from?", o: "1F3E0" }, { w: "Where would you like to go? Why?", o: "2708" },
      { w: "What food would you like to try?", o: "1F363" }, { w: "What animal would you like to see?", o: "1F981" },
      { w: "Mountains or beach? Why?", o: "1F3D4" }, { w: "Who would you like to travel with?", o: "1F46A" },
      { w: "What do you put in your suitcase?", o: "1F9F3" }, { w: "Big city or small town? Why?", o: "1F3D9" },
    ] },

    /* Extras */
    cityCountry: { type: "sort", groups: [{ w: "Country", o: "1F5FA" }, { w: "City", o: "1F3D9" }], items: [
      { w: "Chile", o: "1F1E8-1F1F1", g: 0 }, { w: "Japan", o: "1F1EF-1F1F5", g: 0 }, { w: "Kenya", o: "1F1F0-1F1EA", g: 0 },
      { w: "Mexico", o: "1F1F2-1F1FD", g: 0 }, { w: "Santiago", o: "1F3D4", g: 1 }, { w: "Tokyo", o: "1F5FC", g: 1 },
      { w: "Paris", o: "1F5FC", g: 1 }, { w: "Nairobi", o: "1F981", g: 1 },
    ] },
    listenE: { type: "quiz", title: "Listen and choose", items: [
      { say: "I'm from Japan.", options: [{ w: "Japan", o: "1F1EF-1F1F5" }, { w: "Chile", o: "1F1E8-1F1F1" }, { w: "Kenya", o: "1F1F0-1F1EA" }], a: 0 },
      { say: "She's from Mexico.", options: [{ w: "Italy", o: "1F1EE-1F1F9" }, { w: "Mexico", o: "1F1F2-1F1FD" }, { w: "Australia", o: "1F1E6-1F1FA" }], a: 1 },
      { say: "He's from Kenya.", options: [{ w: "Japan", o: "1F1EF-1F1F5" }, { w: "Brazil", o: "1F1E7-1F1F7" }, { w: "Kenya", o: "1F1F0-1F1EA" }], a: 2 },
      { say: "I'd like to visit Italy.", options: [{ w: "Italy", o: "1F1EE-1F1F9" }, { w: "Canada", o: "1F1E8-1F1E6" }, { w: "Chile", o: "1F1E8-1F1F1" }], a: 0 },
      { say: "I'm from Australia.", options: [{ w: "Mexico", o: "1F1F2-1F1FD" }, { w: "Australia", o: "1F1E6-1F1FA" }, { w: "Japan", o: "1F1EF-1F1F5" }], a: 1 },
    ] },
    travelQuiz: { type: "quiz", title: "Traveler quiz", items: [
      { q: "Where is Ana from?", options: ["Mexico", "Chile", "Japan"], a: 0 },
      { q: "Where is Yuki from?", options: ["Kenya", "Japan", "Italy"], a: 1 },
      { q: "Where is Amara from?", options: ["Australia", "Mexico", "Kenya"], a: 2 },
      { q: "Where is Leo from?", options: ["Chile", "Italy", "Japan"], a: 0 },
      { q: "Ana would like to visit Japan because she likes…", options: ["lions", "sushi", "snow"], a: 1 },
    ] },
    spellQuiz: { type: "quiz", title: "Spell the country", items: [
      { say: "K, E, N, Y, A", options: ["Kenya", "Korea", "Canada"], a: 0 },
      { say: "P, E, R, U", options: ["Paris", "Peru", "Spain"], a: 1 },
      { say: "C, H, I, L, E", options: ["China", "Chile", "Canada"], a: 1 },
      { say: "J, A, P, A, N", options: ["Japan", "Spain", "Jamaica"], a: 0 },
      { say: "I, T, A, L, Y", options: ["India", "Ireland", "Italy"], a: 2 },
    ] },
    destWheel: { type: "wheel", title: "Your trip", items: [
      { w: "Japan · 7 days", o: "1F1EF-1F1F5" }, { w: "Kenya · 10 days", o: "1F1F0-1F1EA" },
      { w: "Mexico · 5 days", o: "1F1F2-1F1FD" }, { w: "Italy · 2 weeks", o: "1F1EE-1F1F9" },
      { w: "Australia · 3 weeks", o: "1F1E6-1F1FA" }, { w: "Morocco · 6 days", o: "1F1F2-1F1E6" },
      { w: "South Korea · 8 days", o: "1F1F0-1F1F7" }, { w: "New Zealand · 12 days", o: "1F1F3-1F1FF" },
    ] },
    natMemory: { type: "memory", pairs: [
      { w: "Chilean", o: "1F1E8-1F1F1" }, { w: "Mexican", o: "1F1F2-1F1FD" }, { w: "Japanese", o: "1F1EF-1F1F5" },
      { w: "Kenyan", o: "1F1F0-1F1EA" }, { w: "Italian", o: "1F1EE-1F1F9" }, { w: "Australian", o: "1F1E6-1F1FA" },
      { w: "Brazilian", o: "1F1E7-1F1F7" }, { w: "Korean", o: "1F1F0-1F1F7" },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["I'm from Chilean.", "I'm from Chile.", "I from Chile."], a: 1 },
      { q: "Which sentence is correct?", options: ["I have 12 years.", "I'm 12 years.", "I'm 12 years old."], a: 2 },
      { q: "Which sentence is correct?", options: ["I'd like to visit Japan.", "I like visit Japan.", "I'd like visit Japan."], a: 0 },
      { q: "Which question is correct?", options: ["Why you are going there?", "Why are you going there?", "Why going you there?"], a: 1 },
      { q: "Which sentence is correct?", options: ["She's from Kenya.", "She from Kenya.", "She are from Kenya."], a: 0 },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { q: "Your friend asks: Where are you from? You say…", options: ["I'm from Chile.", "I'm 10.", "Yes, I do."], a: 0 },
      { o: "1F1EF-1F1F5", q: "Yuki is from…", options: ["Japan", "Mexico", "Kenya"], a: 0 },
      { q: "I'd like to visit Kenya ___ I like lions.", options: ["because", "and", "from"], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "Choose the right question.", options: ["How long are you staying?", "How long you are staying?", "How long staying you?"], a: 0 },
      { q: "I'm going to Kenya ___ see the lions.", options: ["to", "because", "from"], a: 0 },
      { q: "Max is from New Zealand. ___ going to Chile.", options: ["She's", "He's", "They"], a: 1 },
    ] },
  },

  guide: {
    prep: "Ten a mano el pasaporte impreso o pide que cada niño doble una hoja en cuatro. Prepara en el chat los enlaces de las tarjetas (botón «Copiar enlace»).",
    phases: {
      boarding: "Saluda a cada niño por su nombre. Pregunta «Do you have a passport?» y acepta respuestas de una palabra; repítelas en frase completa.",
      warmup: {
        explorers: "Mystery Flag: amplía la bandera y deja que adivinen con «I think it's…». Stand Up If…: lee las frases tú; los niños se paran o se sientan frente a la cámara. Cierra con la ronda de nombres.",
        voyagers: "Odd One Out: piden la palabra distinta y dicen por qué. Two Truths and a Lie: modela tú primero; luego dos o tres voluntarios. Si sobra tiempo, Mystery Flag con una razón.",
      },
      focus: {
        explorers: "Explica las dos estructuras con los ejemplos en pantalla (máx. 3 minutos). Practiquen el acento de los países repitiendo a coro. Los dos ejercicios se hacen juntos: un niño elige y la clase dice si está bien.",
        voyagers: "Tres reglas cortas: orden de la pregunta, because / to y he's / she's. Muestra el error típico («Where you are from?») y que lo corrijan. Entonación descendente en las preguntas Wh-. Ejercicios en voz alta.",
      },
      explore: "Comparte las dos fotos. Pide primero que señalen o digan una palabra (mountains, buildings). Luego compara: «Which city looks bigger?».",
      prepare: "Modela el diálogo con tu voz o el botón de audio, y practícalo a coro dos veces: una tú como A y ellos como B, y luego al revés. Haz las preguntas de control antes de seguir.",
      practice: {
        explorers: "Rondas de 3 minutos en parejas. Señala quién parte («Card A, you start»). Si alguien no habla, permite que muestre la bandera primero y luego diga la frase.",
        voyagers: "Parejas rotativas: tres preguntas y una pregunta nueva. Pide «because» en cada respuesta.",
      },
      mission: {
        explorers: "Envía una tarjeta distinta a cada niño (A, B, C, D). En subgrupos o por turnos en la sala principal, cada uno entrevista a otro y retiene dos datos.",
        voyagers: "Tríos con agente, viajero y observador. El agente solo tiene preguntas. Rotan tres veces y usan un viajero distinto cada vez (T1, T2, T3).",
      },
      share: "Cada niño cuenta dos datos de su compañero. La clase hace una pregunta («Why?»). Valida con una frase concreta: «Diste dos datos claros».",
      close: "Retoma dos expresiones útiles sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«I'm from Chilean» → «I'm from Chile» / «I'm Chilean».",
      "«I have 10 years» → «I'm 10 years old».",
      "«I like visit…» → «I'd like to visit…».",
      "Pronunciación de Chile en inglés: /ˈtʃɪli/.",
    ],
    noPortal: "Muestra las banderas en pantalla y dicta los datos de cada tarjeta por chat privado a cada niño. El agente anota en papel.",
    focusEs: [
      "Explorers: «I'm from + país» es un bloque fijo; no hace falta explicar el verbo to be. Para otra persona basta con He's / She's from. «I'd like to visit» se enseña como frase completa (me gustaría visitar) y «because» introduce la razón.",
      "Voyagers: en las preguntas el verbo va antes del sujeto (Where ARE YOU going?). Para dar razones hay dos caminos: because + frase completa o to + verbo. Si alguien dice «for see», reformula: «Ah, to see the lions!».",
      "Usa siempre el ejemplo de un viajero (Ana, Yuki) antes de pedirles que hablen de sí mismos.",
    ],
    extras: "Las actividades de deletreo sirven también como relleno de 5 minutos en cualquier clase.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c01-santiago.jpg", {"title":"Santiago de Chile, Desde Cerro San Cristóbal (cropped)","author":"Omnespsx (D•ES)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Santiago_de_Chile,_Desde_Cerro_San_Crist%C3%B3bal_(cropped).jpg"});
SK.photo("c01-cover.jpg", {"title":"Passport control, Nice (LRM 20260621 095757)","author":"Matti Blume","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Passport_control,_Nice_(LRM_20260621_095757).jpg"});
SK.photo("c01-passport.jpg", {"title":"Passport pages 12-13","author":"Jon Rawlinson","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Passport_pages_12-13.jpg"});
SK.photo("c01-mexico.jpg", {"title":"Mexico City Reforma skyline (cropped)","author":"Jonathan Salvador","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Mexico_City_Reforma_skyline_(cropped).jpg"});
