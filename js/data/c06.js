/* Class 06 · One Day in Europe · Module 2 Europe */
SK.mission({
  n: 6, module: 2,
  title: "One Day in Europe",
  where: "Rome, Italy",
  goal: "Plan a day trip with your team.",
  goalEs: "Organizar y proponer un paseo en equipo.",
  language: ["Let's…", "First… then…", "We could… because…"],
  cover: "c06-cover.jpg",

  boarding: {
    question: "Hello, travelers! What do you like to do on vacation?",
    frames: ["I like to swim.", "I like to visit museums.", "I like to eat ice cream!"],
    img: "c06-gelato.jpg",
  },

  explore: {
    blocks: [
      { t: "items", big: true, items: [
        { w: "the Colosseum", img: "c06-cover.jpg" },
        { w: "the Trevi Fountain", img: "c06-trevi.jpg" },
        { w: "the Vatican Museums", img: "c06-vatican.jpg" },
        { w: "pizza", img: "c06-pizza.jpg" },
        { w: "gelato (Italian ice cream)", img: "c06-gelato.jpg" },
        { w: "Villa Borghese park", img: "c06-borghese.jpg" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Which place is very old?",
      "Where can you eat?",
      "Where would you like to go first?",
    ],
  },

  prepare: {
    model: [
      ["A", "Let's go to the Colosseum!"],
      ["B", "Good idea! What time does it open?"],
      ["A", "It opens at 9:00. It closes at 4:30."],
      ["B", "OK. First, the Colosseum. Then, let's eat pizza."],
      ["A", "We could ride bikes in the park because it's sunny."],
      ["B", "Great! Finally, let's get ice cream!"],
    ],
    words: [
      { w: "First", o: "0031-FE0F-20E3" }, { w: "Then", o: "0032-FE0F-20E3" }, { w: "Finally", o: "0033-FE0F-20E3" },
      { w: "opens", o: "1F513" }, { w: "closes", o: "1F512" }, { w: "walk", o: "1F6B6" },
      { w: "bus", o: "1F68C" }, { w: "minutes", o: "23F1" }, { w: "pizza", o: "1F355" },
      { w: "ice cream", o: "1F368" },
    ],
    check: [
      "Explorers: how many places do you choose? (Three)",
      "What's the last word? (Finally)",
      "Can you go to a place after it closes? (No!)",
    ],
  },

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Mystery Rome", kind: "game", mins: 5, how: "Look at the picture. What is it?", blocks: [
        { t: "widget", id: "romeReveal" },
        { t: "say", lines: ["I think it's…", "It's pizza!"] },
      ] },
      { title: "Let's Move!", kind: "moving", mins: 5, how: "Listen to Let's… and do it! Then you lead.", blocks: [
        { t: "items", items: [
          { w: "swim", o: "1F3CA" }, { w: "ride a bike", o: "1F6B2" }, { w: "eat pizza", o: "1F355" },
          { w: "walk", o: "1F6B6" }, { w: "take a photo", o: "1F4F8" }, { w: "throw a coin", o: "1FA99" },
        ] },
        { t: "say", lines: ["Let's swim!", "Let's ride a bike!", "Let's eat pizza!", "Let's take a photo!", "Let's throw a coin in the fountain!", "Let's walk! Walk, walk… Stop!"] },
      ] },
      { title: "Good Idea!", kind: "speaking", mins: 4, how: "Spin the wheel. Say Good idea! or No, thanks.", blocks: [
        { t: "widget", id: "letsWheel" },
        { t: "say", lines: ["Good idea!", "No, thanks. Let's…"] },
      ] },
    ],
    voyagers: [
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddRome" },
        { t: "say", lines: ["… is different because…", "I think… because…"] },
      ] },
      { title: "Vacation Choices", kind: "speaking", mins: 6, how: "Spin the wheel. Choose one and say why.", blocks: [
        { t: "widget", id: "ratherWheel" },
        { t: "say", lines: ["I'd like… because…", "I prefer… because…"] },
      ] },
      { title: "Mystery Rome", kind: "game", mins: 4, how: "What is it? Say one thing we could do there.", blocks: [
        { t: "widget", id: "romeReveal" },
        { t: "say", lines: ["It's… We could… there."] },
      ] },
    ],
  },

  /* Language Focus: words, phrases, how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "Let's…", text: "Say Let's + what to do.",
        examples: ["**Let's** eat pizza!", "**Let's** go to the park.", "**Let's** ride a bike.", "**Good idea!** / **No, thanks.**"],
        es: "Let's = ¡vamos a…! / hagamos… Después va la acción sin «to»: Let's go (no «Let's to go»). Para responder: Good idea! o No, thanks." },
      { t: "rule", title: "First, then, finally", text: "Put your day in order: 1, 2, 3.",
        examples: ["**First**, the Colosseum.", "**Then**, pizza.", "**Finally**, ice cream!", "**First**, let's eat. **Then**, let's walk."],
        es: "First (primero), Then (luego), Finally (por último). Muestren 1, 2 y 3 con los dedos mientras lo dicen." },
      { t: "pron", text: "Let's is short. Say the s! Say the strong part louder.", words: ["**Let's** go!", "**Let's** eat **pi**zza!", "**First**, the Colos**se**um.", "**Fi**nally, ice **cream**!", "Good i**de**a!"] },
      { t: "widget", id: "focusQuizE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "Making suggestions", text: "Let's or We could + a verb. Add because + a reason.",
        examples: ["**Let's** go to the Colosseum.", "**We could** ride bikes in the park.", "**We could** eat pizza **because** it's lunchtime.", "Good idea, **but** it closes at 4:30."],
        es: "Let's es una propuesta directa; We could es más suave (podríamos). Los dos van con el verbo sin «to». Para no estar de acuerdo con cortesía: Good idea, but…" },
      { t: "rule", title: "Putting a plan in order", text: "First, then, after that, finally.",
        examples: ["**First**, we visit the Colosseum at 9:00.", "**Then**, we walk to the Trevi Fountain.", "**After that**, we have lunch.", "**Finally**, we eat gelato."],
        es: "Conectores de secuencia: van al comienzo de la frase, con coma. After that (después de eso) evita repetir then." },
      { t: "rule", title: "Open and close", text: "Ask with What time does it…? Answer with It opens / It closes.",
        examples: ["**What time does** it **open**?", "It **opens at** 9:00. It **closes at** 4:30.", "We **can't** go at 5:00 **because** it's closed.", "It's a **20-minute** walk."],
        es: "Con it el verbo lleva -s: it opens, it closes. En la pregunta va does y el verbo queda sin -s: What time does it open? (no: What time it opens?)." },
      { t: "pron", text: "Could has a silent L: say cud. Let's is short.", words: ["We **could** go.", "We **could** ride **bikes**.", "**Let's** eat **pi**zza.", "It **o**pens at **nine**.", "It **clo**ses at four **thir**ty."] },
      { t: "widget", id: "focusQuizV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Ana's Day", kind: "speaking", mins: 6, how: "Read Ana's day. Then change the order and say your day.", blocks: [
        { t: "steps", items: [
          "Look at Ana's day in Rome.",
          "Say it: First… Then… Finally…",
          "Now change the order. Say your day!",
          "Your partner says a different order.",
        ] },
        { t: "route", title: "Ana's day in Rome", stops: [
          { w: "First: the Colosseum", img: "c06-cover.jpg" },
          { w: "Then: pizza", img: "c06-pizza.jpg" },
          { w: "Finally: ice cream", img: "c06-gelato.jpg" },
        ] },
        { t: "say", lines: ["First, let's… Then, let's… Finally, let's…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Eat, See or Play?", kind: "game", mins: 5, how: "Click a picture. Then click its group.", blocks: [
        { t: "widget", id: "romeSort" },
        { t: "say", lines: ["Let's eat pizza!", "Let's see the Colosseum!", "Let's ride a bike!"] },
      ] },
      { t: "act", title: "What Time?", kind: "listening", mins: 6, how: "Listen. Click the right clock.", blocks: [
        { t: "widget", id: "timeListenE" },
        { t: "say", lines: ["It opens at nine o'clock.", "It closes at five o'clock."] },
      ] },
      { t: "act", title: "Spin Your Day", kind: "speaking", mins: 6, how: "Spin three times. Say your day: First… Then… Finally…", blocks: [
        { t: "widget", id: "placeWheel" },
        { t: "say", lines: ["First, let's go to…", "Then, let's…", "Finally, let's…"] },
        { t: "ask", lines: ["Class: Good idea?"] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Check the Times", kind: "speaking", mins: 7, how: "Read the times. Plan a morning with two places.", blocks: [
        { t: "steps", items: [
          "Look at the times.",
          "Ask: What time does it open? What time does it close?",
          "Can we go at 5:30 pm? Why or why not?",
          "Plan a morning with two places. Then swap.",
        ] },
        { t: "items", items: [
          { w: "the Pantheon", o: "1F3DB", note: "9:00 am – 7:00 pm" },
          { w: "the zoo", o: "1F992", note: "9:30 am – 5:00 pm" },
          { w: "a castle", o: "1F3F0", note: "9:00 am – 7:30 pm" },
          { w: "a pasta lunch", o: "1F35D", note: "12:30 – 3:00 pm" },
        ] },
        { t: "say", lines: ["Let's go to… first because…", "We can't go at… because it closes at…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Time Puzzles", kind: "game", mins: 6, how: "Read the problem. Choose the answer. Say why.", blocks: [
        { t: "widget", id: "timePuzzle" },
        { t: "say", lines: ["We finish at… because…", "We can't… because it closes at…"] },
      ] },
      { t: "act", title: "Best Reason", kind: "reading", mins: 5, how: "Click a picture. Then click the best suggestion.", blocks: [
        { t: "widget", id: "reasonMatch" },
        { t: "say", lines: ["It's raining, so we could…", "Let's… because…"] },
      ] },
      { t: "act", title: "Suggestion Tennis", kind: "speaking", mins: 6, how: "Spin the wheel. Suggest a plan. Your partner answers with a new idea.", blocks: [
        { t: "widget", id: "situationWheel" },
        { t: "steps", items: [
          "A spins and suggests: We could… because…",
          "B answers: Good idea! / Good idea, but…",
          "B suggests a new idea. Keep the ball going!",
        ] },
        { t: "say", lines: ["We could… because…", "Good idea, but…", "OK! Let's…"] },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "My Day in Rome", kind: "drawing", mins: 10, how: "Draw three pictures: First, Then, Finally. Show and tell.", es: "Dibujan en papel tres viñetas y presentan su día con First, Then y Finally.", blocks: [
        { t: "draw", label: "Draw three pictures: 1. First  2. Then  3. Finally" },
        { t: "say", lines: ["First, let's… Then, let's… Finally, let's…"] },
        { t: "ask", lines: ["Class: Good idea? Why?"] },
      ] },
      { title: "Rome Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the picture and its name!", es: "Memorice con las fotos de Roma.", blocks: [
        { t: "widget", id: "romeMemory" },
        { t: "say", lines: ["A1 and B3, please!", "It's the Trevi Fountain!"] },
      ] },
      { title: "Three Moves", kind: "moving", mins: 5, how: "Listen to the order. Do the three moves!", es: "TPR de secuencias: hacen tres acciones en orden; luego un niño da las órdenes.", blocks: [
        { t: "say", lines: ["First, walk to the fountain. Then, throw a coin. Finally, jump!", "First, ride a bike. Then, eat pizza. Finally, sit down.", "First, take a photo. Then, swim. Finally, wave!"] },
        { t: "tip", text: "Listen to the order: First, Then, Finally!" },
      ] },
      { title: "Rome Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the picture.", es: "Pega el enlace del bingo en el chat; tú pulsas «Call a word».", blocks: [
        { t: "widget", id: "romeBingo" },
        { t: "say", lines: ["Bingo! I have pizza, the bus and the zoo."] },
      ] },
      { title: "Leo's Day", kind: "reading", mins: 6, how: "Read about Leo's day. Then choose the answer.", es: "Lectura breve con secuencia y preguntas de comprensión.", blocks: [
        { t: "text", text: "Leo is in Rome with his mom." },
        { t: "text", text: "First, he goes to the zoo. Then, he eats pasta. Finally, he rides a boat in the park." },
        { t: "widget", id: "leoQuiz" },
      ] },
      { title: "Postcard from Rome", kind: "writing", mins: 8, how: "Choose a photo. Write your day: First… Then… Finally…", es: "Eligen una foto y dictan o escriben tres frases; se puede imprimir.", blocks: [
        { t: "widget", id: "romeCard" },
      ] },
    ],
    voyagers: [
      { title: "Rome Riddles", kind: "reading", mins: 6, how: "Read the clue. What is it?", es: "Adivinanzas sobre los lugares de Roma.", blocks: [
        { t: "widget", id: "riddleRome" },
        { t: "say", lines: ["It's… We could go there because…"] },
      ] },
      { title: "Clock Memory", kind: "game", mins: 6, how: "Find the clock and its time. Then say a Rome sentence.", es: "Memorice de horas: luego dicen una frase con opens / closes.", blocks: [
        { t: "widget", id: "clockMemory" },
        { t: "say", lines: ["The zoo opens at nine thirty.", "The Colosseum closes at four thirty."] },
      ] },
      { title: "Rome Bingo", kind: "listening", mins: 7, how: "Open your bingo card. Listen and click the picture.", es: "Variante: en vez del nombre, di una pista («You can throw a coin here»).", blocks: [
        { t: "widget", id: "romeBingo" },
        { t: "say", lines: ["Bingo! I have the castle, the boat and gelato."] },
      ] },
      { title: "Bus, Bike or Walk?", kind: "speaking", mins: 8, how: "Two teams. Which is the best way to travel in Rome? Give reasons.", es: "Mini debate con comparativos y because; la clase elige el mejor argumento.", blocks: [
        { t: "items", items: [{ w: "walk", o: "1F6B6" }, { w: "bus", o: "1F68C" }, { w: "bike", o: "1F6B2" }, { w: "taxi", o: "1F695" }] },
        { t: "steps", items: ["Make two teams. Each team chooses one way to travel.", "Give three reasons with because.", "The class chooses the best reasons."] },
        { t: "say", lines: ["The bus is faster than walking.", "Walking is cheaper because…", "We could ride bikes because it's sunny."] },
      ] },
      { title: "Tour Guide: My City", kind: "writing", mins: 10, how: "Plan a day in your city for a visitor. Then present it.", es: "Escriben un plan breve de su ciudad con conectores y razones, y lo presentan.", blocks: [
        { t: "form", title: "A day in my city", fields: ["First, let's…", "Then, we could…", "After that, let's…", "Finally, we could…", "This is a great day because…"] },
        { t: "say", lines: ["First, let's go to… because…", "We could… It opens at…"] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 5, how: "Which sentence is correct?", es: "Corrección de errores típicos de hispanohablantes.", blocks: [
        { t: "widget", id: "errorRome" },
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
      title: "Our Day in Rome",
      blocks: [
        { t: "steps", items: [
          "Open your card. Don't show it!",
          "Tell your partner about your three places.",
          "Choose three places together: Let's go to…",
          "Put them in order: First, Then, Finally.",
          "Tell the class your plan!",
        ] },
        { t: "ask", lines: ["What can you do there?", "What time does it close?"] },
        { t: "form", title: "Our day", fields: ["First:", "Then:", "Finally:"] },
        { t: "tip", text: "Choose places from both cards!" },
      ],
      cards: ["a", "b"],
      done: "Your team says the plan: First…, then…, finally…",
    },
    voyagers: {
      title: "Three Teams, One Day",
      blocks: [
        { t: "facts", title: "The rules", rows: [
          ["Start", "9:00 am near the Colosseum", "1F558"],
          ["Finish", "6:00 pm", "1F555"],
          ["Visit", "4 or more places", "1F4CD"],
          ["Every team", "gets one favorite place", "1F44D"],
        ] },
        { t: "steps", items: [
          "Groups of 3: Team History, Team Food, Team Fun.",
          "Read your card. Tell the others your places and times.",
          "Plan the day together: Let's… / We could… because…",
          "Check: Is it open? How long is the trip?",
          "Write your itinerary. Then present it!",
        ] },
        { t: "widget", id: "twist" },
        { t: "secret", label: "Teacher: one plan that works", items: [
          { w: "9:00 the Colosseum", o: "1F3DF" },
          { w: "10:50 the Trevi Fountain", o: "26F2" },
          { w: "11:15 gelato", o: "1F368" },
          { w: "12:10 pizza", o: "1F355" },
          { w: "1:30 the Vatican Museums", o: "1F5BC" },
          { w: "4:00 bikes in Villa Borghese (they close at 5:00)", o: "1F6B2" },
        ] },
      ],
      cards: ["a", "b", "c"],
      done: "The team presents a plan that works, with one reason per team.",
    },
  },

  levelUp: [
    "Disagree politely: Good idea, but it closes at 4:30.",
    "Explain: Let's go early because it's busy at noon.",
    "Compare: The bus is faster than walking.",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Present your day in Rome." },
      { t: "say", lines: ["First, let's… Then, let's… Finally, let's…"] },
      { t: "ask", lines: ["Class, ask one question: Why?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Present your itinerary. Say one reason for each team." },
      { t: "say", lines: ["First, we… at 9:00. Then…", "We could… because…"] },
      { t: "ask", lines: ["Class: Is everything open? Ask one question."] },
    ] },
  },

  close: {
    can: "I can plan a day with my team: First… then… finally…",
    recap: ["Let's…", "We could… because…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Planner A", blocks: [
        { t: "text", text: "You have three places in Rome." },
        { t: "items", items: [
          { w: "the Colosseum", img: "c06-cover.jpg", note: "Open 9:00 – 4:30" },
          { w: "the Trevi Fountain", img: "c06-trevi.jpg", note: "Open all day" },
          { w: "a pizza place", img: "c06-pizza.jpg", note: "Open 12:00 – 3:00" },
        ] },
        { t: "facts", title: "You can…", rows: [
          ["Colosseum", "see an old arena", "1F3DF"],
          ["Trevi Fountain", "throw a coin", "1FA99"],
          ["Pizza place", "eat lunch", "1F355"],
        ] },
        { t: "say", lines: ["I have the Colosseum. You can see an old arena.", "It closes at 4:30."] },
        { t: "ask", lines: ["What places do you have?", "What can you do there?"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "b", role: "Planner B", blocks: [
        { t: "text", text: "You have three places in Rome." },
        { t: "items", items: [
          { w: "Villa Borghese park", img: "c06-borghese.jpg", note: "Bikes 10:00 – 5:00" },
          { w: "the Vatican Museums", img: "c06-vatican.jpg", note: "Open 9:00 – 6:00" },
          { w: "an ice cream shop", img: "c06-gelato.jpg", note: "Open 11:00 – 9:00" },
        ] },
        { t: "facts", title: "You can…", rows: [
          ["Park", "ride a bike or a boat", "1F6B2"],
          ["Vatican Museums", "see art and a big spiral staircase", "1F5BC"],
          ["Ice cream shop", "eat gelato", "1F368"],
        ] },
        { t: "say", lines: ["I have the park. You can ride a boat.", "It closes at 5:00."] },
        { t: "ask", lines: ["What places do you have?", "What can you do there?"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
    ],
    voyagers: [
      { id: "a", role: "Team History", blocks: [
        { t: "text", text: "You love old places! Your favorites:" },
        { t: "items", items: [
          { w: "the Colosseum", img: "c06-cover.jpg", note: "9:00 am – 4:30 pm · Visit: 1 h 30 min" },
          { w: "the Vatican Museums", img: "c06-vatican.jpg", note: "9:00 am – 6:00 pm · Last entry 4:00 pm · Visit: 2 h" },
        ] },
        { t: "route", title: "Travel time", stops: [
          { w: "Colosseum", o: "1F3DF" }, { w: "walk 20 min", o: "1F6B6" }, { w: "Trevi Fountain", o: "26F2" },
        ] },
        { t: "route", title: "Travel time", stops: [
          { w: "Pizza place", o: "1F355" }, { w: "walk 20 min", o: "1F6B6" }, { w: "Vatican Museums", o: "1F5BC" },
        ] },
        { t: "ask", lines: ["What time does it open?", "How long is the trip?"] },
        { t: "say", lines: ["We could go to… because…", "It closes at…, so…"] },
        { t: "levelup", lines: ["Disagree politely: Good idea, but it closes at 4:30."] },
      ] },
      { id: "b", role: "Team Food", blocks: [
        { t: "text", text: "You love Italian food! Your favorites:" },
        { t: "items", items: [
          { w: "a pizza place", img: "c06-pizza.jpg", note: "12:00 – 3:00 pm · Lunch: 1 hour" },
          { w: "a gelato shop", img: "c06-gelato.jpg", note: "11:00 am – 9:00 pm · 30 min" },
        ] },
        { t: "route", title: "Travel time", stops: [
          { w: "Trevi Fountain", o: "26F2" }, { w: "walk 10 min", o: "1F6B6" }, { w: "Gelato shop", o: "1F368" },
        ] },
        { t: "route", title: "Travel time", stops: [
          { w: "Gelato shop", o: "1F368" }, { w: "walk 25 min", o: "1F6B6" }, { w: "Pizza place", o: "1F355" },
        ] },
        { t: "ask", lines: ["What time does it open?", "How long is the trip?"] },
        { t: "say", lines: ["We could have lunch at… because…", "Let's… first, then…"] },
        { t: "levelup", lines: ["Explain: We can't eat pizza at 11:00 because it opens at 12:00."] },
      ] },
      { id: "c", role: "Team Fun", blocks: [
        { t: "text", text: "You love being outside! Your favorites:" },
        { t: "items", items: [
          { w: "bikes and boats in Villa Borghese", img: "c06-borghese.jpg", note: "10:00 am – 5:00 pm · 1 hour" },
          { w: "the Trevi Fountain", img: "c06-trevi.jpg", note: "Open all day · 15 min · Very busy 12:00 – 3:00!" },
        ] },
        { t: "route", title: "Travel time", stops: [
          { w: "Trevi Fountain", o: "26F2" }, { w: "walk 20 min", o: "1F6B6" }, { w: "Villa Borghese", o: "1F6B2" },
        ] },
        { t: "route", title: "Travel time", stops: [
          { w: "Vatican Museums", o: "1F5BC" }, { w: "bus 30 min", o: "1F68C" }, { w: "Villa Borghese", o: "1F6B2" },
        ] },
        { t: "ask", lines: ["What time does it open?", "How long is the trip?"] },
        { t: "say", lines: ["We could ride bikes at… because…", "Let's go to the fountain early because…"] },
        { t: "levelup", lines: ["Compare: The bus is faster than walking."] },
      ] },
    ],
  },

  print: [
    { title: "Our itinerary", blocks: [
      { t: "form", title: "Our day in Rome", fields: [
        "9:00 — First, we…",
        "___ — Then, we…",
        "___ — Then, we…",
        "___ — Then, we…",
        "___ — Finally, we…",
        "We travel by: walk / bus",
        "We chose this plan because…",
      ] },
      { t: "draw", label: "Draw your favorite stop" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    twist: { type: "draw", label: "Twist card (optional)", cards: [
      { w: "It's raining from 2:00 to 4:00! Plan something inside.", o: "1F327" },
      { w: "The bus is late. Add 15 minutes to every bus trip.", o: "1F68C" },
      { w: "Your feet hurt! Only one long walk today.", o: "1F6B6" },
      { w: "The Vatican Museums close at 3:00 pm today.", o: "1F5BC" },
      { w: "Good news! The bikes are open until 6:00 pm.", o: "1F6B2" },
    ] },

    /* Warm-up */
    romeReveal: { type: "reveal", title: "Mystery Rome", items: [
      { w: "the Colosseum", img: "c06-cover.jpg" }, { w: "the Trevi Fountain", img: "c06-trevi.jpg" },
      { w: "pizza", img: "c06-pizza.jpg" }, { w: "gelato (ice cream)", img: "c06-gelato.jpg" },
      { w: "the Vatican Museums", img: "c06-vatican.jpg" }, { w: "Villa Borghese park", img: "c06-borghese.jpg" },
      { w: "pasta", o: "1F35D" }, { w: "a bike", o: "1F6B2" },
    ] },
    letsWheel: { type: "wheel", title: "Let's…!", items: [
      { w: "Let's eat pizza!", o: "1F355" }, { w: "Let's ride a bike!", o: "1F6B2" },
      { w: "Let's go to the zoo!", o: "1F992" }, { w: "Let's eat gelato!", o: "1F368" },
      { w: "Let's see the Colosseum!", o: "1F3DF" }, { w: "Let's take a boat!", o: "1F6A3" },
      { w: "Let's go to a castle!", o: "1F3F0" }, { w: "Let's take the bus!", o: "1F68C" },
    ] },
    oddRome: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT in Rome?", options: ["the Colosseum", "the Trevi Fountain", "the Eiffel Tower", "the Vatican Museums"], a: 2 },
      { q: "Which one is NOT Italian food?", options: ["pizza", "gelato", "pasta", "tacos"], a: 3 },
      { q: "Which one is NOT a way to travel?", options: ["bus", "bike", "fountain", "walk"], a: 2 },
      { q: "Which time is NOT in the afternoon?", options: ["2:00 pm", "9:00 am", "4:30 pm", "5:00 pm"], a: 1 },
      { q: "Which one is NOT an order word?", options: ["First", "Then", "Finally", "Because"], a: 3 },
    ] },
    ratherWheel: { type: "wheel", title: "Vacation choices", items: [
      { w: "Museum or beach? Why?", o: "1F3DB" }, { w: "Pizza or pasta? Why?", o: "1F355" },
      { w: "Walk or take the bus? Why?", o: "1F68C" }, { w: "Get up early or late on vacation?", o: "23F0" },
      { w: "Bike or boat in the park? Why?", o: "1F6B2" }, { w: "Old places or new places? Why?", o: "1F3DF" },
      { w: "Plan everything or be free? Why?", o: "1F5D3" }, { w: "Gelato or cake? Why?", o: "1F368" },
    ] },

    /* Language Focus checks */
    focusQuizE: { type: "quiz", title: "Quick check", items: [
      { q: "Let's ___ pizza!", options: ["eat", "to eat", "eats"], a: 0 },
      { q: "Choose the right one.", options: ["Let's to go to the park!", "Let's go to the park!", "Let go the park!"], a: 1 },
      { o: "0031-FE0F-20E3", q: "Which word goes with 1?", options: ["First", "Then", "Finally"], a: 0 },
      { o: "0033-FE0F-20E3", q: "Which word goes with 3?", options: ["Then", "Finally", "First"], a: 1 },
      { o: "1F512", q: "The museum is closed. You say…", options: ["Let's go to the museum!", "It's open!", "Let's go to the park!"], a: 2 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "Let's go to the Colosseum.",
      "First, let's eat pizza.",
      "Then, let's ride a bike.",
      "Finally, let's eat ice cream.",
    ] },
    focusQuizV: { type: "quiz", title: "Quick check", items: [
      { q: "We could ___ bikes in the park.", options: ["ride", "to ride", "riding"], a: 0 },
      { q: "Choose the right question.", options: ["What time it opens?", "What time does it open?", "What time does it opens?"], a: 1 },
      { q: "The zoo closes at 5:00. It's 5:30. You say…", options: ["Let's go to the zoo now!", "We could go because it's open.", "We can't go because it's closed."], a: 2 },
      { q: "Choose the right sentence.", options: ["It closes at 4:30.", "It close at 4:30.", "It closes at the 4:30."], a: 0 },
      { q: "Disagree politely.", options: ["No. Bad idea.", "Good idea, but it's very busy at noon.", "I don't want."], a: 1 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "What time does the museum open?",
      "We could ride bikes because it's sunny.",
      "First, we visit the Colosseum at nine.",
      "Good idea, but it closes at 4:30.",
    ] },

    /* Practice */
    romeSort: { type: "sort", groups: [{ w: "Eat", o: "1F37D" }, { w: "See", o: "1F440" }, { w: "Play", o: "1F3A1" }], items: [
      { w: "pizza", img: "c06-pizza.jpg", g: 0 }, { w: "gelato", img: "c06-gelato.jpg", g: 0 }, { w: "pasta", o: "1F35D", g: 0 },
      { w: "the Colosseum", img: "c06-cover.jpg", g: 1 }, { w: "the Trevi Fountain", img: "c06-trevi.jpg", g: 1 }, { w: "the Vatican Museums", img: "c06-vatican.jpg", g: 1 },
      { w: "ride a bike", o: "1F6B2", g: 2 }, { w: "take a boat", o: "1F6A3", g: 2 }, { w: "the zoo", o: "1F992", g: 2 },
    ] },
    timeListenE: { type: "quiz", title: "What time?", items: [
      { say: "The Colosseum opens at nine o'clock.", q: "What time?", options: [{ w: "9:00", o: "1F558" }, { w: "12:00", o: "1F55B" }, { w: "5:00", o: "1F554" }], a: 0 },
      { say: "The pizza place opens at twelve o'clock.", q: "What time?", options: [{ w: "3:00", o: "1F552" }, { w: "12:00", o: "1F55B" }, { w: "9:00", o: "1F558" }], a: 1 },
      { say: "The bikes in the park close at five o'clock.", q: "What time?", options: [{ w: "5:00", o: "1F554" }, { w: "6:00", o: "1F555" }, { w: "11:00", o: "1F55A" }], a: 0 },
      { say: "The Colosseum closes at four thirty.", q: "What time?", options: [{ w: "9:30", o: "1F564" }, { w: "12:30", o: "1F567" }, { w: "4:30", o: "1F55F" }], a: 2 },
      { say: "The ice cream shop opens at eleven o'clock.", q: "What time?", options: [{ w: "1:00", o: "1F550" }, { w: "11:00", o: "1F55A" }, { w: "7:00", o: "1F556" }], a: 1 },
      { say: "The Vatican Museums close at six o'clock.", q: "What time?", options: [{ w: "6:00", o: "1F555" }, { w: "4:00", o: "1F553" }, { w: "9:00", o: "1F558" }], a: 0 },
    ] },
    placeWheel: { type: "wheel", title: "Where in Rome?", items: [
      { w: "the Colosseum", o: "1F3DF" }, { w: "the Trevi Fountain", o: "26F2" }, { w: "the Vatican Museums", o: "1F5BC" },
      { w: "pizza", o: "1F355" }, { w: "gelato", o: "1F368" }, { w: "Villa Borghese park", o: "1F333" },
      { w: "the zoo", o: "1F992" }, { w: "a castle", o: "1F3F0" }, { w: "pasta", o: "1F35D" }, { w: "a boat ride", o: "1F6A3" },
    ] },
    timePuzzle: { type: "quiz", title: "Time puzzles", items: [
      { q: "We start at the Colosseum at 9:00. The visit is 1 hour 30 minutes. We finish at…", options: ["10:30", "11:00", "9:30"], a: 0 },
      { q: "Then we walk 20 minutes to the Trevi Fountain. We arrive at…", options: ["11:30", "10:50", "10:20"], a: 1 },
      { q: "The zoo closes at 5:00. It's 5:30. Can we go?", options: ["Yes, we can.", "Yes, because it closes at 5:30.", "No, we can't because it's closed."], a: 2 },
      { q: "The pizza place opens at 12:00. It's 11:00. What do we say?", options: ["We could get gelato first. It opens at 11:00.", "Let's eat pizza now!", "The pizza place is open."], a: 0 },
      { q: "The bus takes 30 minutes. Walking takes 50 minutes. Which is faster?", options: ["Walking is faster.", "The bus is faster.", "They're the same."], a: 1 },
      { q: "The Vatican Museums: last entry 4:00 pm. We arrive at 4:15. Can we go in?", options: ["Yes, it closes at 6:00.", "Yes, let's go in.", "No, we can't. The last entry is 4:00."], a: 2 },
    ] },
    reasonMatch: { type: "match", pairs: [
      { o: "1F327", w: "We could visit a museum because it's raining." },
      { o: "2600", w: "Let's ride bikes because it's sunny." },
      { o: "1F37D", w: "We could have pizza because it's lunchtime." },
      { o: "1F975", w: "Let's get gelato because it's hot." },
      { o: "1F971", w: "We could take the bus because we're tired." },
      { o: "1F992", w: "Let's go to the zoo because we love animals." },
    ] },
    situationWheel: { type: "wheel", title: "What's the situation?", items: [
      { w: "It's raining.", o: "1F327" }, { w: "It's very hot.", o: "1F975" },
      { w: "We're hungry.", o: "1F37D" }, { w: "We're tired.", o: "1F971" },
      { w: "We love animals.", o: "1F992" }, { w: "It's 8:00 pm.", o: "1F319" },
      { w: "We have only one hour.", o: "23F1" }, { w: "It's sunny and warm.", o: "2600" },
    ] },

    /* Extras */
    romeMemory: { type: "memory", pairs: [
      { w: "the Colosseum", img: "c06-cover.jpg" }, { w: "the Trevi Fountain", img: "c06-trevi.jpg" },
      { w: "the Vatican Museums", img: "c06-vatican.jpg" }, { w: "pizza", img: "c06-pizza.jpg" },
      { w: "gelato", img: "c06-gelato.jpg" }, { w: "Villa Borghese park", img: "c06-borghese.jpg" },
    ] },
    romeBingo: { type: "bingo", title: "Rome Bingo", items: [
      { w: "the Colosseum", img: "c06-cover.jpg" }, { w: "the Trevi Fountain", img: "c06-trevi.jpg" },
      { w: "the Vatican Museums", img: "c06-vatican.jpg" }, { w: "Villa Borghese", img: "c06-borghese.jpg" },
      { w: "pizza", img: "c06-pizza.jpg" }, { w: "gelato", img: "c06-gelato.jpg" },
      { w: "pasta", o: "1F35D" }, { w: "bike", o: "1F6B2" }, { w: "boat", o: "1F6A3" }, { w: "bus", o: "1F68C" },
      { w: "walk", o: "1F6B6" }, { w: "zoo", o: "1F992" }, { w: "castle", o: "1F3F0" }, { w: "coin", o: "1FA99" },
      { w: "camera", o: "1F4F7" }, { w: "map", o: "1F5FA" },
    ] },
    leoQuiz: { type: "quiz", title: "Leo's day", items: [
      { q: "What does Leo do first?", options: [{ w: "the zoo", o: "1F992" }, { w: "pasta", o: "1F35D" }, { w: "a boat", o: "1F6A3" }], a: 0 },
      { q: "What does Leo eat?", options: [{ w: "pizza", o: "1F355" }, { w: "pasta", o: "1F35D" }, { w: "gelato", o: "1F368" }], a: 1 },
      { q: "Then, Leo…", options: ["eats pasta.", "goes to the zoo.", "rides a boat."], a: 0 },
      { q: "What does Leo do finally?", options: [{ w: "see the Colosseum", o: "1F3DF" }, { w: "take the bus", o: "1F68C" }, { w: "ride a boat", o: "1F6A3" }], a: 2 },
      { q: "Where does Leo ride a boat?", options: ["in the park", "in the fountain", "at the zoo"], a: 0 },
    ] },
    romeCard: { type: "postcard", photos: ["c06-cover.jpg", "c06-trevi.jpg", "c06-gelato.jpg", "c06-borghese.jpg", "c06-pizza.jpg"],
      prompts: ["Hello from Rome!", "First, I…", "Then, I…", "Finally, I…"] },
    riddleRome: { type: "quiz", title: "Rome riddles", items: [
      { q: "It's very old and round. People watched games here 2,000 years ago.", options: ["the Colosseum", "the Trevi Fountain", "Villa Borghese"], a: 0 },
      { q: "It's a big fountain. People throw a coin in it.", options: ["the Pantheon", "the Trevi Fountain", "the zoo"], a: 1 },
      { q: "It's a big park. You can ride a bike or a boat.", options: ["the Vatican Museums", "the Colosseum", "Villa Borghese"], a: 2 },
      { q: "It has a lot of art and a big spiral staircase.", options: ["the Vatican Museums", "the pizza place", "the castle"], a: 0 },
      { q: "It's cold and sweet. Italians call it gelato.", options: ["pasta", "ice cream", "pizza"], a: 1 },
      { q: "You can see giraffes and lions here.", options: ["the Pantheon", "the fountain", "the zoo"], a: 2 },
    ] },
    clockMemory: { type: "memory", pairs: [
      { w: "nine o'clock", o: "1F558" }, { w: "nine thirty", o: "1F564" }, { w: "twelve o'clock", o: "1F55B" },
      { w: "twelve thirty", o: "1F567" }, { w: "four thirty", o: "1F55F" }, { w: "five o'clock", o: "1F554" },
    ] },
    errorRome: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["Let's to go to the Colosseum.", "Let's go to the Colosseum.", "Let's going to the Colosseum."], a: 1 },
      { q: "Which sentence is correct?", options: ["We could to visit the zoo.", "We could visiting the zoo.", "We could visit the zoo."], a: 2 },
      { q: "Which sentence is correct?", options: ["Finally, we eat gelato.", "At finally, we eat gelato.", "Finally we eats gelato."], a: 0 },
      { q: "Which sentence is correct?", options: ["It closes at the 4:30.", "It closes at 4:30.", "It close at 4:30."], a: 1 },
      { q: "Which question is correct?", options: ["Is open?", "It open?", "Is it open?"], a: 2 },
      { q: "Which sentence is correct?", options: ["The bus is faster than walking.", "The bus is more fast than walking.", "The bus is faster that walking."], a: 0 },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "1F6B2", q: "Choose the right one.", options: ["Let's ride a bike!", "Let's to ride a bike!", "Let ride bike!"], a: 0 },
      { q: "First, the Colosseum. Then, pizza. ___, ice cream!", options: ["Finally", "First", "Hello"], a: 0 },
      { q: "Your friend says: Let's eat gelato! You say…", options: ["It closes.", "Good idea!", "I'm from Rome."], a: 1 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "Choose the best suggestion.", options: ["We could visit a museum because it's raining.", "We could to visit a museum because raining.", "We visit could a museum because it's raining."], a: 0 },
      { q: "What time does it open?", options: ["It open at 9:00.", "It opens at 9:00.", "It's open 9:00 at."], a: 1 },
      { q: "First, we see the Colosseum. ___, we have lunch.", options: ["After that", "First", "Because"], a: 0 },
    ] },
  },

  guide: {
    prep: "Imprime la plantilla de itinerario o pide una hoja con cinco líneas. Prepara en el chat los enlaces de las tarjetas. Repasa antes la solución posible (caja del profesor) para guiar a los grupos de 12+.",
    phases: {
      boarding: "Pregunta «What do you like to do on vacation?» con la foto del gelato. Acepta respuestas cortas y devuélvelas en frase completa.",
      warmup: {
        explorers: "Mystery Rome: aleja el zoom de a poco; aceptan «I think it's…». Let's Move!: di «Let's swim!» y todos hacen la mímica frente a la cámara; luego dirige un niño. Good Idea!: gira la rueda y la clase responde a coro «Good idea!» o «No, thanks. Let's…».",
        voyagers: "Odd One Out: eligen la palabra distinta y explican por qué. Vacation Choices: gira la rueda y pide dos o tres respuestas con because. Si sobra tiempo, Mystery Rome con «We could… there».",
      },
      focus: {
        explorers: "Máximo 5 minutos. «Let's…» con mímica y First / Then / Finally con los dedos (1, 2, 3). Repitan a coro la s de Let's. Los dos ejercicios se hacen juntos: un niño elige y la clase dice si está bien.",
        voyagers: "Tres reglas cortas: Let's / We could + because, conectores de secuencia y horarios (opens / closes, What time does it…?). Destaca la L muda de could. Ejercicios en voz alta y pide que corrijan las opciones incorrectas.",
      },
      explore: "Comparte las seis fotos de Roma. Pide que señalen o nombren lo que ven. Pregunta «Which place is very old?» y «Where can you eat?». Termina con «Where would you like to go first?».",
      prepare: "Modela el diálogo y marca la secuencia con los dedos: First (1), Then (2), Finally (3). Practica «Let's…» como propuesta y «We could… because…» como sugerencia con razón. Haz las preguntas de control.",
      practice: {
        explorers: "Muestra el día de Ana y léanlo a coro. Luego cada niño cambia el orden y lo dice con First, Then y Finally. Parejas en rondas de 3 minutos. Después: Eat, See or Play? (clasifican y dicen «Let's…»), What Time? (pulsa Listen; eligen el reloj) y Spin Your Day (tres giros y un día completo).",
        voyagers: "Con los horarios en pantalla, pregunta «Can we go at 5:30 pm?»: deben responder con la hora de cierre. En parejas arman una mañana con dos lugares y una razón. Después: Time Puzzles (calculan horas en voz alta), Best Reason (modelo de sugerencias) y Suggestion Tennis en parejas.",
      },
      mission: {
        explorers: "Parejas: Planner A y Planner B. Cada uno tiene tres lugares que el otro no ve. Se cuentan qué hay y qué se puede hacer, eligen tres lugares (de ambas tarjetas), los ordenan y los escriben con First, Then y Finally.",
        voyagers: "Tríos: Team History, Team Food y Team Fun. Cada tarjeta tiene horarios y tiempos de traslado distintos: deben compartirlos para armar un itinerario que funcione y que incluya un favorito de cada equipo. Si un grupo termina pronto, haz clic en «Twist card» y pide que ajusten el plan.",
      },
      share: "Cada equipo presenta su día. La clase pregunta («Why?», «Is it open?»). Valida con una frase concreta: «Propusieron un orden y explicaron por qué». Este módulo da el sello Guía de Ruta.",
      close: "Retoma «Let's…» y «We could… because…» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«Let's to go…» → «Let's go…».",
      "«We could to visit…» → «We could visit…».",
      "«At finally» → «Finally».",
      "«It closes at the 4:30» → «It closes at 4:30».",
      "«Is open?» → «Is it open?».",
    ],
    noPortal: "Muestra las fotos de Roma en pantalla. Envía por chat privado a cada niño o equipo sus lugares con horarios. Los niños escriben el itinerario en papel y lo muestran a la cámara.",
    focusEs: [
      "Explorers: «Let's + acción» es un bloque fijo para proponer (¡vamos a…!). La acción va sin «to»: Let's go, Let's eat. First, Then y Finally ordenan el día; se enseñan con los dedos 1, 2, 3 y con las fotos de Roma.",
      "Voyagers: Let's es una propuesta directa y We could una más suave (podríamos); las dos llevan el verbo sin «to» y se completan con because + razón. Para no estar de acuerdo con cortesía: Good idea, but… Agrega After that para no repetir then.",
      "Horarios: con it el verbo lleva -s (it opens, it closes) y la pregunta usa does sin -s (What time does it open?). En inglés de EE. UU. se dice nine thirty o four thirty para las medias horas.",
      "Errores típicos: «Let's to go», «We could to visit», «At finally», «It closes at the 4:30» e «Is open?». Corrige reformulando sin cortar: «Yes! Let's go to the zoo!».",
    ],
    extras: "Rome Bingo y Three Moves sirven como relleno de 5 minutos al volver del descanso. Postcard from Rome se puede imprimir como recuerdo de la clase.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c06-borghese.jpg", {"title":"Roma - 2016-05-21 - Villa Borghese - 0697","author":"Pierre-Selim Huard","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Roma_-_2016-05-21_-_Villa_Borghese_-_0697.jpg"});
SK.photo("c06-cover.jpg", {"title":"Colosseum of Rome and Roman forum","author":"Wilfredo Rodríguez (Wilfredor)","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Colosseum_of_Rome_and_Roman_forum.jpg"});
SK.photo("c06-gelato.jpg", {"title":"Gelato in Hamilton","author":"Hannah Clover","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Gelato_in_Hamilton.jpg"});
SK.photo("c06-pizza.jpg", {"title":"Margherita Originale","author":"Mario56","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Margherita_Originale.JPG"});
SK.photo("c06-trevi.jpg", {"title":"Fontaine Trevi - Rome","author":"Wilfredo Rodríguez (Wilfredor)","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Fontaine_Trevi_-_Rome.jpg"});
SK.photo("c06-vatican.jpg", {"title":"Circular staircase of the Vatican Museums 02","author":"Wilfredo Rodríguez (Wilfredor)","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Circular_staircase_of_the_Vatican_Museums_02.jpg"});
