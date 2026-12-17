/* Class 11 · Signs in Seoul · Module 4 Asia */
SK.mission({
  n: 11, module: 4,
  title: "Signs in Seoul",
  where: "South Korea",
  goal: "Read signs and say what you can and can't do.",
  goalEs: "Interpretar señales y explicar lo que se puede hacer.",
  language: ["You can…", "You can't…", "Where can I…?", "You need to…"],
  cover: "c11-cover.jpg",

  boarding: {
    question: "Hello, travelers! How do you go to school? By bus, by car, by subway?",
    frames: ["I go by…", "I walk.", "I take the subway to…"],
    img: "c11-gates.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c11-cover.jpg", caption: "A subway station in Seoul, South Korea" },
        { img: "c11-signs.jpg", caption: "Signs in a Seoul subway station" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Can you find a sign? What does it mean?",
      "Can you read Korean? How do you know where to go?",
      "Is it like the subway in Santiago? What is different?",
    ],
  },

  prepare: {
    model: [
      ["A", "Excuse me. Where can I buy a ticket?"],
      ["B", "You can buy a ticket here."],
      ["A", "Can I eat on the train?"],
      ["B", "No, you can't. You can eat in the food court."],
      ["A", "Where can I find the toilets?"],
      ["B", "Go along Blue Hall. They're next to the elevator."],
      ["A", "Thank you!"],
    ],
    words: [
      { w: "toilets", o: "1F6BB" }, { w: "elevator", o: "1F6D7" }, { w: "stairs", o: "E202" },
      { w: "exit", o: "E201" }, { w: "information", o: "2139" }, { w: "subway", o: "1F687" },
      { w: "ticket", o: "1F3AB" }, { w: "lockers", o: "1F6C5" }, { w: "baby room", o: "1F6BC" },
      { w: "wheelchair", o: "267F" }, { w: "no smoking", o: "1F6AD" }, { w: "no phones", o: "1F4F5" },
    ],
    check: [
      "Do you need to read Korean? (No! Look at the pictures.)",
      "What does the visitor ask? (Where can I…?)",
      "How do you say a rule? (You can… / You can't…)",
    ],
  },

  /* Warm-up: games to start the class in English */
  warmup: {
    explorers: [
      { title: "Mystery Sign", kind: "game", mins: 5, how: "Look at the picture. What sign is it?", blocks: [
        { t: "widget", id: "signReveal" },
        { t: "say", lines: ["I think it's…", "It's the toilets!", "You can… here."] },
      ] },
      { title: "Stand Up, Sit Down", kind: "moving", mins: 5, how: "Listen. Is it OK? Stand up! Not OK? Sit down!", blocks: [
        { t: "items", items: [{ w: "OK: stand up", o: "1F9CD" }, { w: "Not OK: sit down", o: "1FA91" }] },
        { t: "say", lines: ["In the station, you can run.", "On the train, you can sit.", "In the food court, you can eat.", "In the quiet zone, you can shout.", "In the ticket hall, you can buy a ticket.", "On the train, you can eat ice cream."] },
        { t: "tip", text: "Then say it right: No! You can't run!" },
      ] },
      { title: "How Do You Go?", kind: "speaking", mins: 4, how: "Spin the wheel. Say how you go there.", blocks: [
        { t: "widget", id: "goWheel" },
        { t: "say", lines: ["I go to… by bus.", "I go to… by subway.", "I walk to…"] },
      ] },
    ],
    voyagers: [
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddSign" },
        { t: "say", lines: ["… is different because…", "You can't… there."] },
      ] },
      { title: "This or That?", kind: "speaking", mins: 5, how: "Choose one. Say why with because.", blocks: [
        { t: "ask", lines: ["Stairs or elevator?", "Bus or subway?", "Sit or stand on the train?", "Window seat or aisle seat?", "Map on paper or on a phone?"] },
        { t: "say", lines: ["I'd take the… because…", "I prefer… because it's faster.", "I prefer… because it's easier."] },
      ] },
      { title: "Mystery Sign", kind: "game", mins: 4, how: "What sign is it? Say the rule.", blocks: [
        { t: "widget", id: "signReveal" },
        { t: "say", lines: ["It means: You can't… here.", "You need to…"] },
      ] },
    ],
  },

  /* Language Focus */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "You can… / You can't…", text: "Look at the sign. Is it OK or not OK?",
        examples: ["**You can** eat here.", "**You can't** eat on the train.", "**You can** take the elevator.", "**You can't** run here.", "**You can't** use your phone."],
        es: "You can = puedes / se puede. You can't = no puedes / no se puede. Después de can y can't va la acción directa, sin «to». Usa el gesto: pulgar arriba / pulgar abajo." },
      { t: "rule", title: "Where can I…? / You need to…", text: "Ask for help. Then say what to do.",
        examples: ["**Where can I** buy a ticket?", "**Where can I** find the toilets?", "It's **next to** the elevator.", "**You need to** buy a ticket.", "**You need to** be quiet."],
        es: "Where can I…? = ¿Dónde puedo…? Sirve para pedir ayuda. You need to… = tienes que… (es una regla)." },
      { t: "pron", text: "can is short and soft. can't is long and strong!", words: ["You can **eat** here.", "You **can't** eat here.", "Where can I **buy** a ticket?", "**el**evator", "infor**ma**tion", "**toi**lets"] },
      { t: "widget", id: "quickE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "can / can't + verb", text: "can or can't + a verb. Never add to.",
        examples: ["You **can buy** tickets in the ticket hall.", "You **can't eat** on the platform.", "**Can I use** my phone here?", "No, you **can't**. / Yes, you **can**."],
        es: "Can / can't + verbo en forma base, sin «to» y sin -s: «You can't eat» (no «can't to eat»). En la pregunta, can va antes del sujeto: Can I…? / Where can I…?" },
      { t: "rule", title: "You need to… (a rule)", text: "need to + a verb = you must do it.",
        examples: ["You **need to** buy a ticket.", "You **need to** stand behind the yellow line.", "You **need to** talk quietly in the quiet zone.", "You **need to** take the elevator with a stroller."],
        es: "Need to + verbo = tienes que. Aquí SÍ va «to». Error típico: «You need buy» → «You need to buy»." },
      { t: "rule", title: "Explain the rule", text: "Say the rule. Then add because + a reason.",
        examples: ["You can't run **because** it's dangerous.", "You can't eat on the train **because** it needs to stay clean.", "You need to line up **because** many people are waiting.", "Take the elevator **because** your suitcase is heavy."],
        es: "Para explicar una regla: regla + because + razón completa (con sujeto y verbo: because it's dangerous, no «because dangerous»)." },
      { t: "pron", text: "can is weak and short. can't is strong and long. Listen!", words: ["I can **go**.", "I **can't** go.", "Where can I **sit**?", "You **need** to **line** up."] },
      { t: "widget", id: "quickV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Sign Match", kind: "game", mins: 7, how: "Click a sign. Then click its meaning. Say it!", blocks: [
        { t: "steps", items: [
          "Look at the signs.",
          "Click a sign. Then click its meaning.",
          "Say it: You can… / You can't…",
          "Now your partner clicks the next sign.",
        ] },
        { t: "widget", id: "signs" },
        { t: "say", lines: ["You can… here.", "You can't… here."] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Can or Can't?", kind: "reading", mins: 6, how: "Click a picture. Is it You can or You can't?", blocks: [
        { t: "widget", id: "canSortE" },
        { t: "say", lines: ["You can… in the station.", "You can't… on the train."] },
      ] },
      { t: "act", title: "Visitor Needs", kind: "speaking", mins: 6, how: "Draw a card. Ask: Where can I…? The class points and answers.", blocks: [
        { t: "widget", id: "needDraw" },
        { t: "items", title: "Rainbow Station", items: [
          { w: "toilets", o: "1F6BB" }, { w: "food court", o: "1F37D" }, { w: "water", o: "1F6B0" }, { w: "lockers", o: "1F6C5" },
          { w: "tickets", o: "1F3AB" }, { w: "information", o: "2139" }, { w: "baby room", o: "1F6BC" }, { w: "elevator", o: "1F6D7" },
        ] },
        { t: "ask", lines: ["Excuse me. Where can I…?"] },
        { t: "say", lines: ["Here! You can… here.", "You can leave your bag in the lockers."] },
      ] },
      { t: "act", title: "Station Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the word.", blocks: [
        { t: "widget", id: "stationBingo" },
        { t: "say", lines: ["Bingo! I have toilets, stairs and exit."] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Signs and Reasons", kind: "speaking", mins: 7, how: "Point to a sign. Your partner says the rule and why.", blocks: [
        { t: "steps", items: [
          "Match the signs with your partner.",
          "Partner A points to a sign. Partner B says the rule.",
          "Add a reason: You can't… because…",
          "Swap roles.",
        ] },
        { t: "widget", id: "signs" },
        { t: "say", lines: ["You can't… here because…", "You need to…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Can, Can't or Need To?", kind: "game", mins: 6, how: "Click a picture. Choose the right rule.", blocks: [
        { t: "widget", id: "ruleSortV" },
        { t: "say", lines: ["On the platform, you need to…", "In the quiet zone, you can't…"] },
      ] },
      { t: "act", title: "Help Desk", kind: "speaking", mins: 8, how: "Draw a problem card. The help desk gives advice and a reason.", blocks: [
        { t: "widget", id: "problemDraw" },
        { t: "steps", items: [
          "A is the visitor. Draw a card and ask for help.",
          "B works at the help desk. Say what to do and why.",
          "A asks one more question. Swap.",
        ] },
        { t: "say", lines: ["You can't… here because…", "You need to…", "You can… It's next to the…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Signs Around Seoul", kind: "speaking", mins: 6, how: "Spin a place in Seoul. Say one can, one can't and one need to.", blocks: [
        { t: "widget", id: "cityWheel" },
        { t: "say", lines: ["In a museum, you can…", "But you can't…", "And you need to…"] },
      ] },
    ] },
  },

  /* Extra activities bank */
  extras: {
    explorers: [
      { title: "Make a Sign", kind: "drawing", mins: 10, how: "Draw a sign for your bedroom. Show it and say the rule.", es: "Dibujan en papel una señal para su pieza o la sala de clases y la muestran a la cámara. También está en la plantilla imprimible «Make a sign».", blocks: [
        { t: "draw", label: "Draw a sign for your bedroom or your classroom." },
        { t: "say", lines: ["This is my sign.", "In my bedroom, you can…", "You can't… here!"] },
      ] },
      { title: "Simon Says: Subway", kind: "moving", mins: 5, how: "Do it only when you hear: Simon says!", es: "TPR con acciones del metro; sirve para recuperar energía en cualquier momento.", blocks: [
        { t: "say", lines: ["Simon says take the stairs.", "Simon says push the elevator button.", "Simon says buy a ticket.", "Simon says sit on the train.", "Simon says be quiet. Shh!", "Run!"] },
        { t: "tip", text: "No Simon says? Don't move! You can't run!" },
      ] },
      { title: "Sign Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the sign and its name!", es: "Memorice de señal + palabra. Los niños dicen las coordenadas y tú haces clic.", blocks: [
        { t: "widget", id: "signMemory" },
        { t: "say", lines: ["A1 and B3, please!", "It's the elevator. You can take the elevator here."] },
      ] },
      { title: "Listen and Choose", kind: "listening", mins: 6, how: "Click Listen. Which sign is it?", es: "Comprensión auditiva: escuchan la regla y eligen la señal.", blocks: [
        { t: "widget", id: "listenE" },
      ] },
      { title: "Rainbow Station Quiz", kind: "reading", mins: 6, how: "Read the question. Choose the answer.", es: "Lectura breve con los lugares y las reglas de Rainbow Station. Un niño lee en voz alta y la clase elige.", blocks: [
        { t: "widget", id: "stationQuiz" },
      ] },
      { title: "Mime the Rule", kind: "game", mins: 7, how: "Spin and act it out. The class guesses and says the rule.", es: "Mímica: un niño actúa la acción de la rueda (comer, correr, dormir…) y la clase adivina y dice la regla del tren: «You can't eat on the train!» / «You can read on the train!».", blocks: [
        { t: "widget", id: "mimeWheel" },
        { t: "ask", lines: ["Can I do it on the train?"] },
        { t: "say", lines: ["You're eating! You can't eat on the train!", "You're reading. You can read on the train."] },
      ] },
    ],
    voyagers: [
      { title: "New Zone at Rainbow Station", kind: "writing", mins: 10, how: "Invent a new zone for the station. Write its rules and draw the sign.", es: "Escritura breve en parejas: inventan una zona nueva, escriben tres reglas con una razón y dibujan la señal. Luego la presentan.", blocks: [
        { t: "items", title: "Ideas", items: [
          { w: "a pet zone", o: "1F415" }, { w: "a game zone", o: "1F3AE" }, { w: "a library corner", o: "1F4DA" }, { w: "bike parking", o: "1F6B2" },
        ] },
        { t: "form", title: "Our new zone", fields: ["Name of the zone:", "Here you can…", "Here you can't…", "You need to…", "Because…"] },
        { t: "draw", label: "Draw the sign for your zone" },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct?", es: "Errores típicos: «can't to», «need» sin «to», orden de la pregunta y «because» sin sujeto.", blocks: [
        { t: "widget", id: "errorQuiz" },
      ] },
      { title: "Station Announcements", kind: "listening", mins: 6, how: "Click Listen. Where are you in the station?", es: "Escuchan un anuncio de la estación y deciden en qué zona están. Pide que repitan el anuncio con sus palabras.", blocks: [
        { t: "widget", id: "announceQuiz" },
        { t: "say", lines: ["I think I'm on the platform because…"] },
      ] },
      { title: "Silly Rules", kind: "speaking", mins: 8, how: "Spin a silly rule. Do you agree? Say why.", es: "Opinión con because: I agree / I don't agree. Después proponen una regla mejor con You need to…", blocks: [
        { t: "widget", id: "sillyWheel" },
        { t: "say", lines: ["I don't agree because…", "A better rule is: You need to…", "I agree because…"] },
      ] },
      { title: "Hard Sign Memory", kind: "game", mins: 6, how: "Find the sign and its rule. Say the rule out loud.", es: "Memorice con señales menos comunes (no bicycles, no entry, agua no potable…).", blocks: [
        { t: "widget", id: "ruleMemory" },
        { t: "say", lines: ["This sign means: You can't…", "You need to…"] },
      ] },
      { title: "Seoul or Santiago?", kind: "speaking", mins: 8, how: "Look at the Seoul subway. Compare it with the subway in your city.", es: "Comparan el metro de Seúl con el de Santiago (o la ciudad de cada uno) usando can, can't y need to.", blocks: [
        { t: "photos", items: [
          { img: "c11-gates.jpg", caption: "Ticket gates in Seoul" },
          { img: "c11-signs.jpg", caption: "Signs in Seoul" },
        ] },
        { t: "ask", lines: ["In your city, can you eat on the train?", "Where can you buy a ticket?", "Is it the same in Seoul?"] },
        { t: "say", lines: ["In Seoul, you can… In Santiago, you can't…", "In both cities, you need to…"] },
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
      title: "Help the Visitor",
      blocks: [
        { t: "steps", items: [
          "Card A is the Guide. Card B is the Visitor.",
          "The Visitor reads a need and asks: Where can I…?",
          "The Guide looks at the map and answers.",
          "The Visitor finds the door and asks: Is it Door…?",
          "Swap roles. The new Visitor uses Card C.",
        ] },
        { t: "ask", lines: ["Excuse me. Where can I…?", "Can I… here?"] },
        { t: "say", lines: ["It's next to the…", "You can… / You can't…"] },
      ],
      cards: ["a", "b", "c"],
      done: "The visitor finds three places with your help.",
    },
    voyagers: {
      title: "Station Puzzle",
      blocks: [
        { t: "steps", items: [
          "Make groups of three: Visitor, Guide, Rule Keeper.",
          "The Visitor reads one step of the plan and asks.",
          "The Guide knows the map. The Rule Keeper knows the rules.",
          "Find the confusion. Agree on a solution.",
          "Change roles. Use a new Visitor card.",
        ] },
        { t: "tip", text: "Every Visitor plan has a problem. Can you find it?" },
        { t: "form", title: "Our confusion", fields: ["The visitor wanted to…", "But you can't…", "Solution: You need to…"] },
      ],
      cards: ["guide", "rules", "v1", "v2", "v3"],
      done: "Your team explains one confusion and how to solve it.",
    },
  },

  levelUp: [
    "Ask for clarification: Sorry, is it next to the elevator?",
    "Explain: You can't eat here because the trains are clean.",
    "Answer a new question: Where can I buy water?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Show one sign. Say what it means." },
      { t: "say", lines: ["This sign means: You can… / You can't…", "It's next to the…"] },
      { t: "ask", lines: ["Class, ask: Where can I…?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Tell the class your confusion and your solution." },
      { t: "say", lines: ["The visitor wanted to…", "But you can't… here.", "You need to… because…"] },
      { t: "ask", lines: ["Class: Is it a good solution? Ask one question."] },
    ] },
  },

  close: {
    can: "I can explain a sign and help a visitor.",
    recap: ["Where can I…?", "You can't… / You need to…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Guide", blocks: [
        { t: "text", text: "You are a guide at Rainbow Station. Help the visitor!" },
        { t: "widget", id: "mapGuide" },
        { t: "facts", title: "Station rules", rows: [
          ["Food court", "You can eat here.", "1F37D"],
          ["Trains", "You can't eat here.", "1F687"],
          ["Quiet zone", "You can't use your phone.", "1F4F5"],
          ["Tickets", "You need to buy a ticket.", "1F3AB"],
        ] },
        { t: "say", lines: ["It's next to the…", "Go along Blue Hall.", "You can… / You can't…", "You need to…"] },
        { t: "tip", text: "Don't show your map!" },
        { t: "levelup", lines: ["Ask: Is it Door…? Can you see it?"] },
      ] },
      { id: "b", role: "Visitor 1", blocks: [
        { t: "text", text: "You are a visitor. You can't read the signs!" },
        { t: "items", title: "What do you need?", items: [
          { w: "a toilet", o: "1F6BB" },
          { w: "a place for my big bag", o: "1F9F3" },
          { w: "a snack", o: "1F96A" },
        ] },
        { t: "ask", lines: ["Excuse me. Where can I find the toilets?", "Where can I leave my bag?", "Where can I buy a snack?", "Can I eat on the train?"] },
        { t: "widget", id: "mapV1" },
        { t: "say", lines: ["Is it Door…?", "Thank you!"] },
        { t: "levelup", lines: ["Ask for clarification: Sorry, is it next to the…?"] },
      ] },
      { id: "c", role: "Visitor 2", blocks: [
        { t: "text", text: "You are a visitor with your grandpa and a baby. You can't read the signs!" },
        { t: "items", title: "What do you need?", items: [
          { w: "Grandpa can't take the stairs.", o: "1F474" },
          { w: "a room for the baby", o: "1F476" },
          { w: "lunch", o: "1F37D" },
        ] },
        { t: "ask", lines: ["Excuse me. Where can I find the elevator?", "Where can I change the baby?", "Where can I eat?", "Can I use my phone in the quiet zone?"] },
        { t: "widget", id: "mapV2" },
        { t: "say", lines: ["Is it Door…?", "Thank you!"] },
        { t: "levelup", lines: ["Ask for clarification: Sorry, is it next to the…?"] },
      ] },
    ],
    voyagers: [
      { id: "guide", role: "Guide", blocks: [
        { t: "text", text: "You know the map. You don't know the rules!" },
        { t: "widget", id: "mapStation" },
        { t: "say", lines: ["It's next to the…", "Go along Green Hall.", "You can take the elevator. It's…"] },
        { t: "tip", text: "Don't show your map. Say where things are." },
        { t: "levelup", lines: ["Compare: The elevator is better than the stairs because…"] },
      ] },
      { id: "rules", role: "Rule Keeper", blocks: [
        { t: "text", text: "You know the rules. You don't know the map!" },
        { t: "table", title: "Rainbow Station rules", head: ["Zone", "You can…", "You can't…", "You need to…"], rows: [
          ["Ticket hall", "buy tickets", "run", "line up"],
          ["Platform", "wait for the train", "eat or leave your bag", "stand behind the yellow line"],
          ["Trains", "sit or stand", "eat or drink", "give your seat to older people"],
          ["Quiet zone", "read or rest", "use your phone", "talk quietly"],
          ["Food court", "eat and drink", "leave trash", "clean your table"],
          ["Baby room", "change or feed a baby", "play", "close the door"],
          ["Stairs", "walk up and down", "run", "use the elevator with a big bag or a stroller"],
          ["Lockers", "leave your bag", "leave food", "close the door"],
        ] },
        { t: "say", lines: ["You can… here.", "You can't… here.", "You need to…"] },
        { t: "levelup", lines: ["Explain: You can't… because…"] },
      ] },
      { id: "v1", role: "Visitor 1", blocks: [
        { t: "text", text: "Read your plan. Ask before you do it!" },
        { t: "facts", rows: [["I have", "a big suitcase", "1F9F3"], ["I have", "kimbap (a rice roll)", "cut:kimbap"], ["I want to", "call my friend", "1F4F1"]] },
        { t: "route", title: "My plan", stops: [
          { w: "Take the stairs to the platform.", o: "E202" },
          { w: "Eat my kimbap on the platform.", o: "cut:kimbap" },
          { w: "Call my friend in the quiet zone.", o: "1F4F1" },
        ] },
        { t: "ask", lines: ["Where can I…?", "Can I… here?"] },
        { t: "widget", id: "mapVz1" },
      ] },
      { id: "v2", role: "Visitor 2", blocks: [
        { t: "text", text: "Read your plan. Ask before you do it!" },
        { t: "facts", rows: [["I'm with", "my baby sister", "1F476"], ["I have", "a stroller", "1F6BC"], ["I want to", "catch the train", "1F687"]] },
        { t: "route", title: "My plan", stops: [
          { w: "Change the baby in the toilets.", o: "1F6BB" },
          { w: "Take the stairs with the stroller.", o: "E202" },
          { w: "The train is coming! Run!", o: "1F3C3" },
        ] },
        { t: "ask", lines: ["Where can I…?", "Can I… here?"] },
        { t: "widget", id: "mapVz2" },
      ] },
      { id: "v3", role: "Visitor 3", blocks: [
        { t: "text", text: "Read your plan. Ask before you do it!" },
        { t: "facts", rows: [["I'm with", "a friend in a wheelchair", "1F9D1-200D-1F9BD"], ["I have", "two bags", "1F9F3"], ["I want to", "drink some juice", "1F9C3"]] },
        { t: "route", title: "My plan", stops: [
          { w: "Buy two tickets.", o: "1F3AB" },
          { w: "Leave our bags on the platform. Go to the store.", o: "1F9F3" },
          { w: "Drink juice on the train.", o: "1F9C3" },
        ] },
        { t: "ask", lines: ["Where can I…?", "Can I… here?"] },
        { t: "widget", id: "mapVz3" },
      ] },
    ],
  },

  print: [
    { title: "Make a sign", blocks: [
      { t: "draw", label: "Draw a sign for your house or your classroom" },
      { t: "form", title: "My sign", fields: ["Here you can…", "Here you can't…", "You need to…"] },
    ] },
    { title: "Rainbow Station map", blocks: [
      { t: "widget", id: "mapStation" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    signs: { type: "match", pairs: [
      { o: "1F6AD", w: "You can't smoke here." },
      { o: "1F6BB", w: "You can find the toilets here." },
      { o: "1F6D7", w: "You can take the elevator here." },
      { o: "E201", w: "You can go out here." },
      { img: "c11-no-food.png", w: "You can't eat or drink here." },
      { o: "1F4F5", w: "You can't use your phone here." },
      { o: "2139", w: "You can ask for help here." },
      { o: "1F687", w: "You can take the subway here." },
      { o: "267F", w: "You can go here in a wheelchair." },
      { o: "1F6BC", w: "You can change a baby here." },
    ] },
    /* Rainbow Station (fictional). Same layout on every map. Row 0 = top. */
    mapGuide: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F37D", w: "food court" }, { at: [2, 0], o: "1F687", w: "trains" },
      { at: [3, 0], o: "1F92B", w: "quiet zone" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F3EA", w: "store" }, { at: [1, 1], o: "1F6BB", w: "toilets" }, { at: [2, 1], o: "1F6D7", w: "elevator" },
      { at: [3, 1], o: "1F6BC", w: "baby room" }, { at: [4, 1], o: "1F6C5", w: "lockers" },
      { at: [1, 2], o: "1F3AB", w: "tickets" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapV1: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F6AA", w: "Door A" }, { at: [2, 0], o: "1F687", w: "trains" },
      { at: [3, 0], o: "1F6AA", w: "Door B" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F6AA", w: "Door C" }, { at: [1, 1], o: "1F6AA", w: "Door D" }, { at: [2, 1], o: "1F6AA", w: "Door E" },
      { at: [3, 1], o: "1F6AA", w: "Door F" }, { at: [4, 1], o: "1F6AA", w: "Door G" },
      { at: [1, 2], o: "1F3AB", w: "tickets" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapV2: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F6AA", w: "Door A" }, { at: [2, 0], o: "1F687", w: "trains" },
      { at: [3, 0], o: "1F6AA", w: "Door B" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F6AA", w: "Door C" }, { at: [1, 1], o: "1F6AA", w: "Door D" }, { at: [2, 1], o: "1F6AA", w: "Door E" },
      { at: [3, 1], o: "1F6AA", w: "Door F" }, { at: [4, 1], o: "1F6AA", w: "Door G" },
      { at: [1, 2], o: "1F3AB", w: "tickets" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapStation: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F37D", w: "food court" }, { at: [2, 0], o: "1F687", w: "platform" },
      { at: [3, 0], o: "1F92B", w: "quiet zone" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F3EA", w: "store" }, { at: [1, 1], o: "1F6BB", w: "toilets" }, { at: [2, 1], o: "1F6D7", w: "elevator" },
      { at: [3, 1], o: "1F6BC", w: "baby room" }, { at: [4, 1], o: "1F6C5", w: "lockers" },
      { at: [1, 2], o: "1F3AB", w: "ticket hall" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapVz1: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F6AA", w: "Door A" }, { at: [2, 0], o: "1F687", w: "platform" },
      { at: [3, 0], o: "1F6AA", w: "Door B" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F6AA", w: "Door C" }, { at: [1, 1], o: "1F6AA", w: "Door D" }, { at: [2, 1], o: "1F6AA", w: "Door E" },
      { at: [3, 1], o: "1F6AA", w: "Door F" }, { at: [4, 1], o: "1F6AA", w: "Door G" },
      { at: [1, 2], o: "1F3AB", w: "ticket hall" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapVz2: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F6AA", w: "Door A" }, { at: [2, 0], o: "1F687", w: "platform" },
      { at: [3, 0], o: "1F6AA", w: "Door B" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F6AA", w: "Door C" }, { at: [1, 1], o: "1F6AA", w: "Door D" }, { at: [2, 1], o: "1F6AA", w: "Door E" },
      { at: [3, 1], o: "1F6AA", w: "Door F" }, { at: [4, 1], o: "1F6AA", w: "Door G" },
      { at: [1, 2], o: "1F3AB", w: "ticket hall" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },
    mapVz3: { type: "map", cols: 5, rows: 3, start: [0, 2], streets: { h: ["", "Blue Hall", "Green Hall", ""] }, places: [
      { at: [0, 0], o: "E201", w: "Exit 2" }, { at: [1, 0], o: "1F6AA", w: "Door A" }, { at: [2, 0], o: "1F687", w: "platform" },
      { at: [3, 0], o: "1F6AA", w: "Door B" }, { at: [4, 0], o: "E202", w: "stairs" },
      { at: [0, 1], o: "1F6AA", w: "Door C" }, { at: [1, 1], o: "1F6AA", w: "Door D" }, { at: [2, 1], o: "1F6AA", w: "Door E" },
      { at: [3, 1], o: "1F6AA", w: "Door F" }, { at: [4, 1], o: "1F6AA", w: "Door G" },
      { at: [1, 2], o: "1F3AB", w: "ticket hall" }, { at: [2, 2], o: "2139", w: "info" }, { at: [3, 2], o: "1F6B0", w: "water" },
      { at: [4, 2], o: "E201", w: "Exit 1" },
    ] },

    /* Warm-up */
    signReveal: { type: "reveal", title: "Mystery sign", items: [
      { w: "toilets", o: "1F6BB" }, { w: "elevator", o: "1F6D7" }, { w: "stairs", o: "E202" },
      { w: "no smoking", o: "1F6AD" }, { w: "no phones", o: "1F4F5" }, { w: "exit", o: "E201" },
      { w: "information", o: "2139" }, { w: "lockers", o: "1F6C5" }, { w: "baby room", o: "1F6BC" },
      { w: "no trash here", o: "1F6AF" },
    ] },
    goWheel: { type: "wheel", title: "How do you go?", items: [
      { w: "to school", o: "1F3EB" }, { w: "to the park", o: "1F3DE" }, { w: "to the beach", o: "1F3D6" },
      { w: "to the store", o: "1F3EA" }, { w: "to Grandma's house", o: "1F3E0" }, { w: "to the movies", o: "1F3A6" },
      { w: "to the doctor", o: "1F3E5" }, { w: "to a soccer game", o: "26BD" },
    ] },
    oddSign: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT in a subway station?", options: ["platform", "ticket hall", "swimming pool", "lockers"], a: 2 },
      { q: "Which sign is NOT a You can't sign?", options: [{ w: "no smoking", o: "1F6AD" }, { w: "no phones", o: "1F4F5" }, { w: "elevator", o: "1F6D7" }, { w: "no bikes", o: "1F6B3" }], a: 2 },
      { q: "Which one is NOT a way to travel?", options: ["subway", "bus", "ticket", "taxi"], a: 2 },
      { q: "Which one can you NOT do on the train?", options: ["sit", "read", "eat a big lunch", "listen to music"], a: 2 },
      { q: "Which one is NOT a question?", options: ["Where can I buy a ticket?", "Can I eat here?", "You can't run here.", "Where are the toilets?"], a: 2 },
    ] },

    /* Language Focus checks */
    quickE: { type: "quiz", title: "Quick check", items: [
      { o: "1F4F5", q: "What does this sign mean?", options: ["You can't use your phone.", "You can use your phone.", "You can buy a phone."], a: 0 },
      { o: "1F6BB", q: "What can you find here?", options: ["the trains", "the toilets", "the tickets"], a: 1 },
      { o: "1F37D", q: "Food court. Can you eat here?", options: ["Yes, you can.", "No, you can't."], a: 0 },
      { o: "1F687", q: "On the train. Can you eat?", options: ["Yes, you can.", "No, you can't."], a: 1 },
      { q: "Choose the right one.", options: ["Where I can buy a ticket?", "Where can I to buy a ticket?", "Where can I buy a ticket?"], a: 2 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "Where can I buy a ticket?",
      "You can't eat on the train.",
      "You can take the elevator.",
      "You need to buy a ticket.",
      "The toilets are next to the elevator.",
    ] },
    quickV: { type: "quiz", title: "Quick check", items: [
      { q: "Choose the right sentence.", options: ["You can't to eat here.", "You can't eat here.", "You don't can eat here."], a: 1 },
      { q: "You ___ buy a ticket before the platform.", options: ["need to", "need", "can to"], a: 0 },
      { q: "Choose the right question.", options: ["Where I can leave my bag?", "Where can leave I my bag?", "Where can I leave my bag?"], a: 2 },
      { o: "1F92B", q: "Quiet zone. What's the rule?", options: ["You need to shout.", "You can't use your phone.", "You can play loud music."], a: 1 },
      { q: "You can't run on the stairs ___ it's dangerous.", options: ["because", "but", "to"], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "Can I eat on the platform?",
      "You need to stand behind the yellow line.",
      "Where can I leave my big suitcase?",
      "You can't use your phone in the quiet zone.",
      "You can't run because it's dangerous.",
    ] },

    /* Practice */
    canSortE: { type: "sort", groups: [{ w: "You can", o: "2705" }, { w: "You can't", o: "1F6AB" }], items: [
      { w: "eat in the food court", o: "1F37D", g: 0 }, { w: "eat on the train", o: "1F687", g: 1 },
      { w: "take the elevator", o: "1F6D7", g: 0 }, { w: "run on the stairs", o: "1F3C3", g: 1 },
      { w: "buy a ticket", o: "1F3AB", g: 0 }, { w: "smoke", o: "1F6AD", g: 1 },
      { w: "use a phone in the quiet zone", o: "1F4F5", g: 1 }, { w: "ask for help", o: "2139", g: 0 },
      { w: "drink water", o: "1F6B0", g: 0 }, { w: "leave trash", o: "1F6AF", g: 1 },
    ] },
    needDraw: { type: "draw", label: "Visitor card", cards: [
      { w: "I need the toilets!", o: "1F6BB" }, { w: "I'm hungry.", o: "1F37D" },
      { w: "I'm thirsty.", o: "1F6B0" }, { w: "I have a big bag.", o: "1F9F3" },
      { w: "I need a ticket.", o: "1F3AB" }, { w: "I'm lost. I need help!", o: "2139" },
      { w: "I'm with a baby.", o: "1F476" }, { w: "Grandpa can't take the stairs.", o: "1F474" },
    ] },
    stationBingo: { type: "bingo", title: "Station Bingo", items: [
      { w: "toilets", o: "1F6BB" }, { w: "elevator", o: "1F6D7" }, { w: "stairs", o: "E202" }, { w: "exit", o: "E201" },
      { w: "information", o: "2139" }, { w: "subway", o: "1F687" }, { w: "ticket", o: "1F3AB" }, { w: "lockers", o: "1F6C5" },
      { w: "baby room", o: "1F6BC" }, { w: "wheelchair", o: "267F" }, { w: "no smoking", o: "1F6AD" }, { w: "no phones", o: "1F4F5" },
      { w: "food court", o: "1F37D" }, { w: "water", o: "1F6B0" }, { w: "store", o: "1F3EA" }, { w: "quiet zone", o: "1F92B" },
    ] },
    ruleSortV: { type: "sort", groups: [{ w: "You can", o: "2705" }, { w: "You can't", o: "1F6AB" }, { w: "You need to", o: "26A0" }], items: [
      { w: "line up at the ticket machine", o: "1F3AB", g: 2 }, { w: "stand behind the yellow line", o: "1F687", g: 2 },
      { w: "run on the stairs", o: "1F3C3", g: 1 }, { w: "read in the quiet zone", o: "1F4D6", g: 0 },
      { w: "eat kimbap on the train", o: "cut:kimbap", g: 1 }, { w: "clean your table in the food court", o: "1F37D", g: 2 },
      { w: "leave your bag on the platform", o: "1F9F3", g: 1 }, { w: "buy snacks at the store", o: "1F3EA", g: 0 },
      { w: "give your seat to older people", o: "1F9D3", g: 2 }, { w: "leave your bag in a locker", o: "1F6C5", g: 0 },
    ] },
    problemDraw: { type: "draw", label: "Problem card", cards: [
      { w: "I have a big suitcase. I'm at the stairs.", o: "1F9F3" },
      { w: "I'm hungry, and I'm on the train.", o: "cut:kimbap" },
      { w: "My phone is ringing in the quiet zone.", o: "1F4F1" },
      { w: "I'm with my baby sister. She needs a change.", o: "1F476" },
      { w: "I can't find the exit.", o: "E201" },
      { w: "The train is coming! Can I run?", o: "1F3C3" },
      { w: "I have trash and an empty juice box.", o: "1F5D1" },
      { w: "My friend is in a wheelchair.", o: "267F" },
    ] },
    cityWheel: { type: "wheel", title: "A place in Seoul", items: [
      { w: "a palace", o: "1F3EF" }, { w: "a museum", o: "1F5BC" }, { w: "the bus", o: "1F68C" },
      { w: "a temple", o: "1F6D5" }, { w: "the Han River park", o: "1F3DE" }, { w: "a movie theater", o: "1F3A6" },
      { w: "a swimming pool", o: "1F3CA" }, { w: "a library", o: "1F4DA" }, { w: "a K-pop concert", o: "1F3A4" },
      { w: "the airplane to Seoul", o: "2708" },
    ] },

    /* Extras */
    signMemory: { type: "memory", pairs: [
      { w: "toilets", o: "1F6BB" }, { w: "elevator", o: "1F6D7" }, { w: "stairs", o: "E202" }, { w: "exit", o: "E201" },
      { w: "information", o: "2139" }, { w: "lockers", o: "1F6C5" }, { w: "baby room", o: "1F6BC" }, { w: "no phones", o: "1F4F5" },
    ] },
    listenE: { type: "quiz", title: "Listen and choose", items: [
      { say: "You can't use your phone here.", options: [{ w: "no phones", o: "1F4F5" }, { w: "toilets", o: "1F6BB" }, { w: "exit", o: "E201" }], a: 0 },
      { say: "You can find the toilets here.", options: [{ w: "elevator", o: "1F6D7" }, { w: "toilets", o: "1F6BB" }, { w: "lockers", o: "1F6C5" }], a: 1 },
      { say: "You can take the elevator here.", options: [{ w: "stairs", o: "E202" }, { w: "information", o: "2139" }, { w: "elevator", o: "1F6D7" }], a: 2 },
      { say: "You can't smoke here.", options: [{ w: "no smoking", o: "1F6AD" }, { w: "baby room", o: "1F6BC" }, { w: "subway", o: "1F687" }], a: 0 },
      { say: "You can ask for help here.", options: [{ w: "exit", o: "E201" }, { w: "information", o: "2139" }, { w: "no phones", o: "1F4F5" }], a: 1 },
      { say: "You can leave your bag here.", options: [{ w: "ticket", o: "1F3AB" }, { w: "water", o: "1F6B0" }, { w: "lockers", o: "1F6C5" }], a: 2 },
    ] },
    stationQuiz: { type: "quiz", title: "Rainbow Station quiz", items: [
      { q: "Where can you eat?", options: ["in the food court", "on the train", "in the quiet zone"], a: 0 },
      { q: "Where can you leave a big bag?", options: ["on the platform", "in the lockers", "in the baby room"], a: 1 },
      { q: "Grandpa can't take the stairs. He can take…", options: ["the exit", "the ticket", "the elevator"], a: 2 },
      { q: "In the quiet zone, you can't…", options: ["use your phone", "read a book", "rest"], a: 0 },
      { q: "Where can you buy a ticket?", options: ["in the toilets", "in the ticket hall", "on the train"], a: 1 },
      { q: "You need to ___ a ticket.", options: ["buy", "eat", "run"], a: 0 },
    ] },
    mimeWheel: { type: "wheel", title: "Act it out!", items: [
      { w: "eat a sandwich", o: "1F96A" }, { w: "run", o: "1F3C3" }, { w: "talk on the phone", o: "1F4F1" },
      { w: "sleep", o: "1F634" }, { w: "read a book", o: "1F4D6" }, { w: "drink juice", o: "1F9C3" },
      { w: "take a photo", o: "1F4F7" }, { w: "carry a big bag", o: "1F9F3" },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["You can't to eat here.", "You can't eat here.", "You no can eat here."], a: 1 },
      { q: "Which sentence is correct?", options: ["You need to buy a ticket.", "You need buy a ticket.", "You need buying a ticket."], a: 0 },
      { q: "Which question is correct?", options: ["Where I can find the toilets?", "Where can find I the toilets?", "Where can I find the toilets?"], a: 2 },
      { q: "Which sentence is correct?", options: ["Is prohibited eat here.", "You can't eat here.", "No eat here."], a: 1 },
      { q: "Which question is correct?", options: ["Can I use my phone here?", "Can I to use my phone here?", "I can use my phone here?"], a: 0 },
      { q: "Which sentence is correct?", options: ["You can't run because is dangerous.", "You can't run because dangerous.", "You can't run because it's dangerous."], a: 2 },
    ] },
    announceQuiz: { type: "quiz", title: "Where are you?", items: [
      { say: "Please stand behind the yellow line. The train is coming.", options: ["on the platform", "in the food court", "in the baby room"], a: 0 },
      { say: "Please talk quietly. You can't use your phone here.", options: ["in the ticket hall", "in the quiet zone", "at the lockers"], a: 1 },
      { say: "Please clean your table after you eat.", options: ["on the stairs", "on the train", "in the food court"], a: 2 },
      { say: "Please give your seat to older people.", options: ["on the train", "in the store", "in the toilets"], a: 0 },
      { say: "Please don't run. Use the elevator with a big suitcase.", options: ["in the quiet zone", "at the stairs", "in the food court"], a: 1 },
      { say: "You can change your baby here. Please close the door.", options: ["on the platform", "at the ticket machine", "in the baby room"], a: 2 },
    ] },
    sillyWheel: { type: "wheel", title: "Silly rule", items: [
      { w: "You can't talk on the bus.", o: "1F68C" }, { w: "You need to sing in the elevator.", o: "1F6D7" },
      { w: "You can sleep on the stairs.", o: "E202" }, { w: "You can't drink water in the station.", o: "1F6B0" },
      { w: "You need to run to the train.", o: "1F3C3" }, { w: "You can eat in the quiet zone.", o: "1F92B" },
      { w: "You can't take photos of the trains.", o: "1F4F7" }, { w: "You need to wear a hat on the train.", o: "1F9E2" },
      { w: "You can bring your dog on the train.", o: "1F415" },
    ] },
    ruleMemory: { type: "memory", pairs: [
      { w: "You can't ride bikes.", o: "1F6B3" }, { w: "You can't go in.", o: "26D4" },
      { w: "You can't leave trash.", o: "1F6AF" }, { w: "You can drink this water.", o: "1F6B0" },
      { w: "You can't drink this water.", o: "1F6B1" }, { w: "You can leave your bag.", o: "1F6C5" },
      { w: "You need to use the trash can.", o: "1F6AE" }, { w: "You can't walk here.", o: "1F6B7" },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "1F4F5", q: "What does this sign mean?", options: ["You can't use your phone.", "You can use your phone.", "You need a phone."], a: 0 },
      { q: "Where can I ___ a ticket?", options: ["buy", "to buy", "buying"], a: 0 },
      { o: "1F6BB", q: "You can find the ___ here.", options: ["toilets", "trains", "lockers"], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "Choose the right sentence.", options: ["You can't eat on the train.", "You can't to eat on the train.", "You don't can eat on the train."], a: 0 },
      { q: "You ___ stand behind the yellow line.", options: ["need to", "need", "can to"], a: 0 },
      { q: "You can't run here because…", options: ["it's dangerous.", "it's a ticket.", "you need to run."], a: 0 },
    ] },
  },

  guide: {
    prep: "Ten listos en el chat los enlaces de las tarjetas. Rainbow Station es una estación inventada: tiene el mismo plano en todas las tarjetas, pero el visitante solo ve puertas con letras (Door A–G) y debe preguntar. Clave de puertas: A = food court, B = quiet zone, C = store, D = toilets, E = elevator, F = baby room, G = lockers.",
    phases: {
      boarding: "Pregunta cómo van al colegio. Acepta «bus», «car» o «walk» y devuélvelo en frase completa: «Oh, you go by bus!». Muestra la foto de los torniquetes y pregunta si se parece al metro de Santiago.",
      warmup: {
        explorers: "Mystery Sign: amplía el pictograma poco a poco y deja que adivinen con «I think it's…». Stand Up, Sit Down: lee tú las frases; si está permitido se paran, si no, se sientan, y luego la clase dice la frase correcta («No! You can't run!»). How Do You Go?: gira la rueda y cada niño responde «I go to… by…».",
        voyagers: "Odd One Out: eligen la opción distinta y explican por qué. This or That?: lee una pregunta y pide dos o tres respuestas con because. Si sobra tiempo, Mystery Sign diciendo la regla completa.",
      },
      focus: {
        explorers: "Máximo 4 minutos de explicación: «You can / You can't» con el gesto de pulgar arriba / abajo y «Where can I…?» con los lugares de la estación. Repite a coro el contraste can / can't. Los dos ejercicios se hacen juntos: un niño elige y la clase dice si está bien.",
        voyagers: "Tres reglas cortas: can / can't + verbo sin to, need to + verbo y regla + because. Escribe en el chat «You can't to eat here» y que lo corrijan. Practica el contraste can (débil) / can't (fuerte). Ejercicios en voz alta.",
      },
      explore: "Comparte las fotos del metro de Seúl. Pide que busquen una señal y digan qué significa, aunque no lean coreano. Remarca la idea clave: los pictogramas se entienden sin traducción.",
      prepare: "Modela el diálogo con el audio. Marca bien la diferencia entre «can» y «can't» (en «can't» la vocal es más larga y hay una «t» suave). Practica a coro «Where can I…?» con tres lugares. Haz las preguntas de control.",
      practice: {
        explorers: "Juego de emparejar en la pantalla compartida: cada niño, por turnos, hace clic en una señal y luego en su significado, y lo dice en voz alta. Si alguien duda, puede señalar primero y después decir la frase.",
        voyagers: "Parejas: uno señala una señal y el otro dice la regla con una razón («You can't eat here because…»). Cambian de rol a mitad de tiempo.",
      },
      mission: {
        explorers: "Envía la tarjeta A (guía) a un niño y la B (visitante) al otro. El visitante pregunta «Where can I…?» y busca la puerta en su plano; el guía responde con su plano completo y una regla («You can't eat on the train»). Luego cambian: el nuevo visitante usa la tarjeta C.",
        voyagers: "Tríos: visitante, guía y guardián de reglas. Cada plan de visitante tiene uno o más errores (escaleras con maleta, comer en el andén, llamar en la zona silenciosa, correr, dejar bolsos solos). El guía sabe dónde están las cosas y el guardián conoce las reglas: juntos encuentran la confusión y proponen la solución. Rotan con V1, V2 y V3.",
      },
      share: "Explorers: cada pareja muestra una señal y dice qué significa; la clase pregunta «Where can I…?». Voyagers: cada equipo cuenta una confusión y su solución con «You need to… because…». Valida con una frase concreta: «Explicaste la regla y diste otra opción».",
      close: "Retoma «Where can I…?» y «You can't… / You need to…» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«You can't to eat» → «You can't eat» (sin «to» después de can/can't).",
      "«Where can I to buy…?» → «Where can I buy…?».",
      "«You need buy a ticket» → «You need to buy a ticket».",
      "«Is prohibited eat» → «You can't eat here».",
      "Pronunciación: «can» suena corto y débil (/kən/); «can't» es largo y fuerte (/kænt/).",
    ],
    noPortal: "Muestra los pictogramas en una diapositiva y dibuja el plano de la estación en la pizarra de Meet. Envía por chat privado al visitante sus necesidades y al guía la clave de las puertas.",
    focusEs: [
      "Explorers: «You can» y «You can't» se enseñan como bloques con gesto (pulgar arriba = se puede, pulgar abajo = no se puede). «Where can I…?» es una pregunta fija para pedir ayuda (¿Dónde puedo…?) y «You need to…» es una regla (tienes que…). No hace falta hablar de verbos modales.",
      "Voyagers: después de can / can't el verbo va directo (You can't eat), pero después de need va «to» (You need to buy). En la pregunta, can va antes del sujeto: Can I…? / Where can I…? Para explicar una regla: regla + because + frase completa.",
      "Errores típicos de hispanohablantes: «You can't to eat», «You need buy», «Where I can…?», «because is dangerous» y la traducción literal «Is prohibited…». No detengas la actividad: repite la frase correcta con naturalidad («Right, you can't eat here!») y sigue.",
      "Pronunciación: en inglés americano «can» es corto y débil (/kən/) y «can't» es largo y fuerte (/kænt/); la t final casi no se oye. Por eso el acento de la frase ayuda: «You CAN'T eat» frente a «You can EAT».",
    ],
    extras: "Simon Says y Mime the Rule sirven para recuperar energía en cualquier momento. Station Announcements y Error Hunt son buenos rellenos de 5 minutos al final de la clase.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c11-cover.jpg", {"title":"Seoul-metro-220-Seolleung-station-platform-20181121-151412","author":"LERK","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Seoul-metro-220-Seolleung-station-platform-20181121-151412.jpg"});
SK.photo("c11-signs.jpg", {"title":"Seoul Station (Seoul Subway Line 4) 20230408 006","author":"Mobius6","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Seoul_Station_(Seoul_Subway_Line_4)_20230408_006.jpg"});
SK.photo("c11-no-food.png", {"title":"ISO 7010 P022","author":"ISO","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:ISO_7010_P022.svg"});
SK.photo("c11-gates.jpg", {"title":"Seoul-metro-424-Myeongdong-station-gate-20181124-081950","author":"LERK","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Seoul-metro-424-Myeongdong-station-gate-20181124-081950.jpg"});
