/* Class 04 · Catch the Right Train · Module 2 Europe */
SK.mission({
  n: 4, module: 2,
  title: "Catch the Right Train",
  where: "United Kingdom & France",
  goal: "Ask for a ticket and choose a train with a timetable.",
  goalEs: "Pedir un ticket y elegir un trayecto usando horarios.",
  language: ["What time does it leave?", "A ticket to…, please.", "This train is earlier."],
  cover: "c04-cover.jpg",

  boarding: {
    question: "Welcome to Europe! How do you go to school?",
    frames: ["I go by car.", "I go by bus.", "I walk."],
    img: "c04-cover.jpg",
  },

  explore: {
    blocks: [
      { t: "photos", items: [
        { img: "c04-board.jpg", caption: "A departures board" },
        { img: "c04-paris.jpg", caption: "A train station in Paris" },
      ] },
      { t: "route", title: "London to Paris by train", stops: [
        { w: "London", img: "c04-bigben.jpg" },
        { w: "under the sea!", o: "1F30A", note: "the Channel Tunnel" },
        { w: "Paris", img: "c04-eiffel.jpg", note: "2 hours 20 minutes" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Look at the board. Can you see times? Cities?",
      "Can a train go under the sea?",
      "Would you like to go to London or Paris?",
    ],
  },

  prepare: {
    model: [
      ["A", "Hello! A ticket to Paris, please."],
      ["B", "Here you are."],
      ["A", "What time does it leave?"],
      ["B", "It leaves at 10:30."],
      ["A", "Oh no! Is there an earlier train?"],
      ["B", "Yes. This train is earlier. It leaves at 9:00."],
      ["A", "Great! Which platform?"],
      ["B", "Platform 2. Have a good trip!"],
    ],
    words: [
      { w: "train", o: "1F686" }, { w: "ticket", o: "1F3AB" }, { w: "platform", o: "1F689" },
      { w: "timetable", o: "1F4C5" }, { w: "leave", o: "27A1" }, { w: "arrive", o: "1F3C1" },
      { w: "early", o: "1F305" }, { w: "late", o: "1F319" },
      { w: "London", o: "1F1EC-1F1E7" }, { w: "Paris", o: "1F1EB-1F1F7" },
    ],
    check: [
      "Does the Passenger see the timetable? (No!)",
      "What does the Passenger ask? (What time does it leave?)",
      "Which is earlier: 9:00 or 10:30? (9:00)",
    ],
  },

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Mystery Transport", kind: "game", mins: 5, how: "Look at the picture. How do you travel?", blocks: [
        { t: "widget", id: "transportReveal" },
        { t: "say", lines: ["I think it's a train!", "I go by bus."] },
      ] },
      { title: "Train Ride!", kind: "moving", mins: 5, how: "Listen and move like a train!", blocks: [
        { t: "items", items: [
          { w: "Show your ticket!", o: "1F3AB" }, { w: "Move your arms. Choo choo!", o: "1F686" },
          { w: "Stop at the station!", o: "1F689" }, { w: "Wave goodbye!", o: "1F44B" },
        ] },
        { t: "say", lines: ["All aboard! Show me your ticket!", "The train leaves! Move your arms!", "Fast train! Faster! Faster!", "Slow train… slow…", "Stop! We're at the station.", "Wave goodbye to London!"] },
      ] },
      { title: "Clock Race", kind: "speaking", mins: 5, how: "Draw a clock card. Be the first to say the time!", blocks: [
        { t: "widget", id: "clockCards" },
        { t: "say", lines: ["It's nine o'clock!", "It's ten thirty!"] },
        { t: "tip", text: "Say the time in words, not numbers!" },
      ] },
    ],
    voyagers: [
      { title: "How Do You Get There?", kind: "speaking", mins: 5, how: "Spin the wheel. Say how you get there and why.", blocks: [
        { t: "widget", id: "getWheel" },
        { t: "say", lines: ["I go by… because it's faster / cheaper.", "I walk because it's near."] },
      ] },
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddTravel" },
        { t: "say", lines: ["… is different because…", "I think… because it isn't in Europe."] },
      ] },
      { title: "Faster or Slower?", kind: "speaking", mins: 5, how: "Compare two ways to travel. Use faster, slower or cheaper.", blocks: [
        { t: "items", items: [
          { w: "a plane or a train?", o: "2708" }, { w: "a bus or a bike?", o: "1F68C" },
          { w: "a taxi or the subway?", o: "1F695" }, { w: "a ship or a plane?", o: "1F6A2" },
          { w: "a car or a high-speed train?", o: "1F684" },
        ] },
        { t: "say", lines: ["A plane is faster than a train.", "A bike is cheaper than a taxi.", "A train is slower than a plane, but it's fun!"] },
      ] },
    ],
  },

  /* Language Focus: how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "A ticket to…, please.", text: "Say A ticket to + city + please.",
        examples: ["**A ticket to** Paris, **please**.", "**A ticket to** London, **please**.", "**Here you are.**", "**Which platform?** The red platform."],
        es: "A ticket to + ciudad = un pasaje a… Siempre termina con please. Error típico: «A ticket for go to Paris»." },
      { t: "rule", title: "What time does it leave?", text: "Ask the time. Answer: It leaves at…",
        examples: ["**What time does it leave?**", "**It leaves at** nine o'clock.", "**It leaves at** ten thirty.", "8:00 or 9:00? **This train is earlier.**"],
        es: "What time does it leave? = ¿a qué hora sale? La respuesta: It leaves at + hora. Earlier = más temprano." },
      { t: "pron", text: "Say o'clock and thirty clearly.", words: ["nine o'**clock**", "ten **thir**ty", "**ear**lier", "**plat**form", "What **time** does it leave?"] },
      { t: "widget", id: "checkE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "What time does it…?", text: "What time + does it + leave / arrive? Answer: It leaves / It arrives at…",
        examples: ["What time **does it leave**?", "What time **does it arrive**?", "It **leaves** at 9:00 am.", "It **arrives in** London at 10:30.", "**Does it stop** in Lyon?"],
        es: "En la pregunta va does y el verbo sin -s (does it leave). En la respuesta el verbo lleva -s (it leaves). Arrive in + ciudad (no «arrive to»)." },
      { t: "rule", title: "Comparing trains", text: "Add -er: earlier, later, faster, cheaper. Then than.",
        examples: ["This train is **earlier**.", "The 11:00 train is **later than** the 9:00 train.", "Train B is **faster than** Train C.", "It arrives at 7:30. That's **too late**!"],
        es: "early → earlier (la y cambia a i), late → later, fast → faster. Nunca «more early». Too late = demasiado tarde." },
      { t: "rule", title: "Plan B", text: "Suggest with Let's… and We could…",
        examples: ["**Let's take** the red train **because** it's faster.", "Plan B: **we could take** the 1:00 pm train.", "**Is there an earlier** train?", "**Is there a later** train?"],
        es: "Let's = vamos a (propuesta). We could = podríamos (alternativa). Is there an earlier / a later train? sirve para pedir otra opción." },
      { t: "pron", text: "Say does it fast and soft. Stress the time.", words: ["What **time** does it leave?", "It leaves at **nine** thirty.", "**ear**lier", "**lat**er", "a **tick**et to **Par**is"] },
      { t: "widget", id: "checkV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Clock Match", kind: "speaking", mins: 6, how: "Match the clocks. Then ask and answer with your partner.", blocks: [
        { t: "steps", items: [
          "Match the clocks and the times.",
          "Card A asks: What time does it leave?",
          "Card B points to a clock and says the time.",
          "Swap!",
        ] },
        { t: "widget", id: "clocks" },
        { t: "ask", lines: ["What time does it leave?"] },
        { t: "say", lines: ["It leaves at…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Time Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the clock.", blocks: [
        { t: "widget", id: "timeBingo" },
        { t: "say", lines: ["Bingo! I have nine o'clock, ten thirty and seven o'clock."] },
      ] },
      { t: "act", title: "Earlier or Later?", kind: "game", mins: 5, how: "Click a clock. Is it earlier or later than ten o'clock?", blocks: [
        { t: "widget", id: "earlySort" },
        { t: "say", lines: ["Eight thirty is earlier.", "Eleven o'clock is later."] },
      ] },
      { t: "act", title: "Spin a Ticket", kind: "speaking", mins: 6, how: "Spin the wheel. Buy a ticket from your partner!", blocks: [
        { t: "widget", id: "ticketWheel" },
        { t: "model", lines: [["A", "A ticket to Oxford, please."], ["B", "Here you are."], ["A", "What time does it leave?"], ["B", "It leaves at nine thirty."]] },
        { t: "say", lines: ["A ticket to…, please.", "It leaves at…"] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Choose a Train", kind: "speaking", mins: 7, how: "Ask about the trains. Compare them. Choose one and say why.", blocks: [
        { t: "steps", items: [
          "Work in pairs: Passenger and Ticket Office.",
          "Ask: What time does it leave? When does it arrive?",
          "Compare: This train is earlier. That train is faster.",
          "Choose a train. Say why. Then swap roles.",
        ] },
        { t: "table", title: "Trains to Edinburgh", head: ["Train", "Leaves", "Arrives"], rows: [
          ["Red", "9:00 am", "1:30 pm"],
          ["Blue", "10:00 am", "2:00 pm"],
          ["Green", "10:30 am", "3:30 pm"],
        ] },
        { t: "say", lines: ["This train is earlier.", "This train is faster.", "Let's take the … train because…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Station Announcements", kind: "listening", mins: 6, how: "Click Listen. Answer the question.", blocks: [
        { t: "widget", id: "announceQuiz" },
        { t: "tip", text: "Listen for the time and the platform." },
      ] },
      { t: "act", title: "Oh No! Plan B", kind: "speaking", mins: 7, how: "Draw a problem card. Your partner offers a Plan B.", blocks: [
        { t: "widget", id: "problemCards" },
        { t: "table", title: "London → Brighton", head: ["Leaves", "Arrives"], rows: [
          ["8:00 am", "9:10 am"],
          ["9:00 am", "10:10 am"],
          ["10:30 am", "11:40 am"],
          ["12:00 pm", "1:10 pm"],
        ] },
        { t: "say", lines: ["Oh no! The … train is canceled.", "We could take the … train. It leaves at…", "Let's take… because…"] },
      ] },
      { t: "act", title: "Departure Bingo", kind: "listening", mins: 6, how: "Open your bingo card. Listen and click the time.", blocks: [
        { t: "widget", id: "timeBingo" },
        { t: "say", lines: ["Bingo! I have…, … and…"] },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "Draw Your Train", kind: "drawing", mins: 10, how: "Draw a train. Give it a color, a city and a time.", es: "Dibujan un tren en papel con color, destino y hora de salida. Lo muestran a la cámara; la clase pregunta What time does it leave?", blocks: [
        { t: "draw", label: "My train: color, city and time" },
        { t: "say", lines: ["My train is red.", "It goes to Paris.", "It leaves at nine o'clock."] },
        { t: "ask", lines: ["What time does it leave?"] },
      ] },
      { title: "Simon Says: All Aboard!", kind: "moving", mins: 5, how: "Do it only when you hear: Simon says!", es: "TPR para recuperar energía con el vocabulario de la estación.", blocks: [
        { t: "say", lines: ["Simon says show me your ticket.", "Simon says sit on the train.", "Simon says look at the clock.", "Simon says wave goodbye.", "Run to the platform!"] },
        { t: "tip", text: "No Simon says? Don't move!" },
      ] },
      { title: "Listen and Choose", kind: "listening", mins: 6, how: "Click Listen. Which picture is it?", es: "Comprensión auditiva de horas, ciudades y colores de plataforma.", blocks: [
        { t: "widget", id: "listenClock" },
      ] },
      { title: "Land, Water or Air?", kind: "game", mins: 5, how: "Click a picture. Then click land, water or air.", es: "Clasificación de medios de transporte. Pide la frase completa: «A train goes on land».", blocks: [
        { t: "widget", id: "transportSort" },
        { t: "say", lines: ["A train goes on land.", "A ship goes on water.", "A plane goes in the air."] },
      ] },
      { title: "Station Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and C2. Find the picture and the word!", es: "Memory de vocabulario de la estación y de las ciudades del viaje.", blocks: [
        { t: "widget", id: "stationMemory" },
        { t: "say", lines: ["A3 and B1, please!", "It's a ticket!"] },
      ] },
      { title: "Read the Board", kind: "reading", mins: 6, how: "Read the departures board. Answer the questions.", es: "Lectura de un tablero de salidas; responden en voz alta con It leaves at…", blocks: [
        { t: "table", title: "London · Departures", head: ["To", "Leaves", "Platform"], rows: [
          ["Oxford", "9:00", "RED"],
          ["Brighton", "9:30", "BLUE"],
          ["Manchester", "10:00", "GREEN"],
          ["Oxford", "11:30", "YELLOW"],
        ] },
        { t: "widget", id: "boardQuiz" },
      ] },
      { title: "Make Your Ticket", kind: "writing", mins: 8, how: "Write your ticket. Your partner asks. You answer.", es: "Escriben un ticket en papel (destino, hora y color de plataforma); en parejas, el otro pregunta y adivina los datos.", blocks: [
        { t: "form", title: "My ticket", fields: ["From:", "To:", "It leaves at:", "Platform color:"] },
        { t: "ask", lines: ["Where are you going?", "What time does it leave?", "Which platform?"] },
        { t: "say", lines: ["A ticket to…, please.", "My train leaves at…"] },
      ] },
    ],
    voyagers: [
      { title: "Make a Timetable", kind: "writing", mins: 10, how: "Write a timetable with three trains. Your partner asks and chooses.", es: "Cada pareja inventa un horario (salida, llegada, precio). Otra pareja pregunta sin mirar y elige un tren con una razón.", blocks: [
        { t: "form", title: "Our timetable: ___ → ___", fields: ["Train 1: leaves ___ arrives ___ price ___", "Train 2: leaves ___ arrives ___ price ___", "Train 3: leaves ___ arrives ___ price ___"] },
        { t: "ask", lines: ["What time does it leave?", "What time does it arrive?", "How much is it?"] },
        { t: "say", lines: ["I'd like the … train because it's earlier / faster / cheaper."] },
      ] },
      { title: "Train or Plane?", kind: "speaking", mins: 8, how: "London to Paris: train, plane or bus? Compare and choose.", es: "Mini debate con datos inventados: comparan tiempo, precio y lugar de salida, y defienden una opción con because.", blocks: [
        { t: "table", title: "London → Paris", head: ["", "Train", "Plane", "Bus"], rows: [
          ["Time", "2 hours 20 minutes", "1 hour 15 minutes (+ 2 hours at the airport)", "8 hours"],
          ["Price", "80 euros", "100 euros", "35 euros"],
          ["Leaves from", "the city center", "the airport", "the city center"],
        ] },
        { t: "say", lines: ["The train is faster than the bus.", "The bus is cheaper, but it's slower.", "Let's take the train because…"] },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct? Say it to the class.", es: "Errores típicos: What time leave the train?, more early, a ticket for go, arrive to, nine and thirty.", blocks: [
        { t: "widget", id: "errorQuiz" },
      ] },
      { title: "Mystery City", kind: "game", mins: 5, how: "Zoom out. What place is it? Say why.", es: "Fotos del viaje ampliadas; justifican con «because I can see…».", blocks: [
        { t: "widget", id: "cityReveal" },
        { t: "say", lines: ["I think it's… because I can see…"] },
      ] },
      { title: "Station Words Memory", kind: "game", mins: 6, how: "Find the picture and the word. Then say a sentence with it.", es: "Memory de vocabulario de la estación; al encontrar un par, dicen una frase con la palabra.", blocks: [
        { t: "widget", id: "stationMemoryV" },
        { t: "say", lines: ["A ticket! A ticket to Paris, please.", "The departures board! The train leaves at…"] },
      ] },
      { title: "Travel Talk Wheel", kind: "speaking", mins: 7, how: "Spin the wheel. Ask your partner. Answer with a reason.", es: "Conversación en parejas con preguntas de viaje y horarios; cada respuesta lleva una razón.", blocks: [
        { t: "widget", id: "talkWheel" },
        { t: "say", lines: ["I'd like… because…", "… is faster / cheaper / more fun than…"] },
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
      title: "Find Your Platform",
      blocks: [
        { t: "steps", items: [
          "Open your card. Don't show it!",
          "Passenger: ask for a ticket and the time.",
          "Ticket Office: say the time and the color.",
          "Passenger: point to the right platform.",
          "Swap! Open your new card.",
        ] },
        { t: "items", title: "Platforms", big: true, items: [
          { w: "red platform", o: "1F534" },
          { w: "blue platform", o: "1F535" },
          { w: "yellow platform", o: "1F7E1" },
          { w: "green platform", o: "1F7E2" },
        ] },
        { t: "ask", lines: ["A ticket to…, please.", "What time does it leave?", "Which platform?"] },
      ],
      cards: ["a", "b", "c", "d"],
      done: "The Passenger says the time and points to the right platform.",
    },
    voyagers: {
      title: "Race to the Party",
      blocks: [
        { t: "steps", items: [
          "Groups of 4: two Travelers and two Ticket Offices.",
          "Traveler 1: plan your trip. Ask both offices.",
          "Traveler 2: plan your trip. Ask the Paris office.",
          "Write your plan and a Plan B.",
          "Teacher's signal: Ticket Offices, open the Problem box!",
          "Travelers: change your plan if you need to. Say why.",
        ] },
        { t: "tip", text: "Remember: you need 30 minutes to change trains." },
        { t: "secret", label: "Teacher: possible plans", items: [
          { w: "Traveler 1: Train B or C, then the 1:00 pm train", o: "1F686" },
          { w: "Both plans arrive in Edinburgh at 5:30 pm", o: "1F3C1" },
          { w: "Traveler 2: Train B, arrives at 10:30 am", o: "26BD" },
        ] },
      ],
      cards: ["a", "b", "c", "d"],
      done: "Each Traveler says the trains, the times, a reason and Plan B.",
    },
  },

  levelUp: [
    "Ask for clarification: Sorry, was that 9:00 or 9:30?",
    "Compare: This train is earlier, but that one is faster.",
    "Offer an alternative: We could take the 1:00 pm train.",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Show your ticket to the class." },
      { t: "say", lines: ["My train to … leaves at…", "It's the … platform."] },
      { t: "ask", lines: ["Class, ask: What time does it leave?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Travelers, present your plan and your Plan B." },
      { t: "say", lines: ["We chose the … train because…", "Plan B: we could take…"] },
      { t: "ask", lines: ["Class: Is there a better plan? Ask one question."] },
    ] },
  },

  close: {
    can: "I can ask for a ticket and say: This train is earlier.",
    recap: ["A ticket to…, please.", "What time does it leave?"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Passenger 1", blocks: [
        { t: "text", text: "You are in London. You want to go to Paris." },
        { t: "items", items: [{ w: "Paris", img: "c04-eiffel.jpg" }] },
        { t: "facts", rows: [["From", "London", "1F1EC-1F1E7"], ["To", "Paris", "1F1EB-1F1F7"], ["I want", "the earlier train", "1F305"]] },
        { t: "ask", lines: ["A ticket to Paris, please.", "What time does it leave?", "Which platform?"] },
        { t: "form", title: "My ticket", fields: ["To:", "Time:", "Platform color:"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "b", role: "Ticket Office 1", blocks: [
        { t: "text", text: "You work at the station in London." },
        { t: "table", title: "London · Departures", head: ["To", "Leaves", "Platform"], rows: [
          ["Paris", "8:30", "RED"],
          ["Edinburgh", "9:00", "BLUE"],
          ["Brighton", "10:00", "YELLOW"],
          ["Paris", "11:30", "GREEN"],
        ] },
        { t: "words", items: [{ w: "red", o: "1F534" }, { w: "blue", o: "1F535" }, { w: "yellow", o: "1F7E1" }, { w: "green", o: "1F7E2" }] },
        { t: "say", lines: ["Here you are.", "It leaves at…", "This train is earlier.", "Go to the … platform."] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "c", role: "Passenger 2", blocks: [
        { t: "text", text: "You are in Paris. You want to go to London." },
        { t: "items", items: [{ w: "London", img: "c04-bigben.jpg" }] },
        { t: "facts", rows: [["From", "Paris", "1F1EB-1F1F7"], ["To", "London", "1F1EC-1F1E7"], ["I want", "the earlier train", "1F305"]] },
        { t: "ask", lines: ["A ticket to London, please.", "What time does it leave?", "Which platform?"] },
        { t: "form", title: "My ticket", fields: ["To:", "Time:", "Platform color:"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "d", role: "Ticket Office 2", blocks: [
        { t: "text", text: "You work at the station in Paris." },
        { t: "table", title: "Paris · Departures", head: ["To", "Leaves", "Platform"], rows: [
          ["London", "7:30", "GREEN"],
          ["Lyon", "8:00", "BLUE"],
          ["Nice", "9:00", "YELLOW"],
          ["London", "10:30", "RED"],
        ] },
        { t: "words", items: [{ w: "red", o: "1F534" }, { w: "blue", o: "1F535" }, { w: "yellow", o: "1F7E1" }, { w: "green", o: "1F7E2" }] },
        { t: "say", lines: ["Here you are.", "It leaves at…", "This train is earlier.", "Go to the … platform."] },
        { t: "tip", text: "Don't show your card!" },
      ] },
    ],
    voyagers: [
      { id: "a", role: "Traveler 1", blocks: [
        { t: "text", text: "You are in Paris. Your cousin's birthday party is in Edinburgh!" },
        { t: "items", items: [{ w: "Edinburgh", img: "c04-edinburgh.jpg" }] },
        { t: "facts", rows: [
          ["From", "Paris", "1F1EB-1F1F7"],
          ["To", "Edinburgh", "1F3F4-E0067-E0062-E0073-E0063-E0074-E007F"],
          ["Change trains in", "London", "1F1EC-1F1E7"],
          ["Arrive before", "6:00 pm", "1F382"],
        ] },
        { t: "ask", lines: ["What time does it leave?", "What time does it arrive?", "Is there an earlier train?", "How long do we need to change trains?"] },
        { t: "form", title: "My plan", fields: ["Train 1 (Paris → London): leaves ___ arrives ___", "Train 2 (London → Edinburgh): leaves ___ arrives ___", "I chose these trains because…", "Plan B: I could take…"] },
        { t: "levelup", lines: ["Explain: I can't take Train D because it arrives too late."] },
      ] },
      { id: "b", role: "Ticket Office Paris", blocks: [
        { t: "text", text: "You sell tickets in Paris. Answer the Travelers." },
        { t: "table", title: "Paris → London", head: ["Train", "Leaves Paris", "Arrives London"], rows: [
          ["A", "7:00 am", "8:30 am"],
          ["B", "9:00 am", "10:30 am"],
          ["C", "11:00 am", "12:30 pm"],
          ["D", "1:00 pm", "2:30 pm"],
        ] },
        { t: "say", lines: ["A ticket to London. Here you are.", "It leaves at… It arrives at…", "This train is earlier.", "Sorry, you can't take it. You could take…"] },
        { t: "secret", label: "Problem! Open it at your teacher's signal.", text: "Train A is canceled today. Tell the Travelers. Offer another train." },
        { t: "levelup", lines: ["Offer help: You could take Train B. It arrives at 10:30."] },
      ] },
      { id: "c", role: "Ticket Office London", blocks: [
        { t: "text", text: "You sell tickets in London. Answer the Travelers." },
        { t: "table", title: "London → Edinburgh", head: ["Leaves London", "Arrives Edinburgh"], rows: [
          ["9:00 am", "1:30 pm"],
          ["11:00 am", "3:30 pm"],
          ["1:00 pm", "5:30 pm"],
          ["3:00 pm", "7:30 pm"],
        ] },
        { t: "facts", rows: [["Change trains", "30 minutes", "23F1"]] },
        { t: "say", lines: ["A ticket to Edinburgh. Here you are.", "It leaves at… It arrives at…", "You need 30 minutes to change trains.", "Sorry, it's full. You could take…"] },
        { t: "secret", label: "Problem! Open it at your teacher's signal.", text: "The 11:00 am train is full today. Tell the Travelers. Offer another train." },
        { t: "levelup", lines: ["Offer help: The 1:00 pm train arrives at 5:30. That's OK!"] },
      ] },
      { id: "d", role: "Traveler 2", blocks: [
        { t: "text", text: "You are in Paris. You have a soccer game in London!" },
        { t: "items", items: [{ w: "London", img: "c04-bigben.jpg" }] },
        { t: "facts", rows: [
          ["From", "Paris", "1F1EB-1F1F7"],
          ["To", "London", "1F1EC-1F1E7"],
          ["Arrive before", "11:00 am", "26BD"],
          ["Don't leave before", "8:00 am. You're sleepy!", "1F634"],
        ] },
        { t: "ask", lines: ["What time does it leave?", "What time does it arrive?", "Is there a later train?"] },
        { t: "form", title: "My plan", fields: ["Train: ___ leaves ___ arrives ___", "I chose this train because…", "Plan B: I could take…"] },
        { t: "levelup", lines: ["Explain: Train C is too late because the game starts at 11:00."] },
      ] },
    ],
  },

  print: [
    { title: "Train ticket", blocks: [
      { t: "form", title: "TICKET", fields: ["From:", "To:", "Date:", "Leaves at:", "Arrives at:", "Change at:", "Platform:"] },
      { t: "draw", label: "Draw your train" },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    clocks: { type: "match", pairs: [
      { o: "1F562", w: "seven thirty" },
      { o: "1F557", w: "eight o'clock" },
      { o: "1F563", w: "eight thirty" },
      { o: "1F558", w: "nine o'clock" },
      { o: "1F565", w: "ten thirty" },
      { o: "1F566", w: "eleven thirty" },
    ] },

    /* Warm-up */
    transportReveal: { type: "reveal", title: "Mystery transport", items: [
      { w: "a train", o: "1F686" }, { w: "a bus", o: "1F68C" }, { w: "a plane", o: "2708" },
      { w: "a ship", o: "1F6A2" }, { w: "a bike", o: "1F6B2" }, { w: "a car", o: "1F697" },
      { w: "a taxi", o: "1F695" }, { w: "the subway", o: "1F687" }, { w: "a high-speed train", o: "1F684" },
    ] },
    clockCards: { type: "draw", label: "Clock card", cards: [
      { w: "7:00", o: "1F556" }, { w: "8:30", o: "1F563" }, { w: "9:00", o: "1F558" },
      { w: "10:30", o: "1F565" }, { w: "11:00", o: "1F55A" }, { w: "12:30", o: "1F567" },
      { w: "1:00", o: "1F550" }, { w: "3:30", o: "1F55E" }, { w: "5:00", o: "1F554" },
    ] },
    getWheel: { type: "wheel", title: "How do you get there?", items: [
      { w: "to school", o: "1F3EB" }, { w: "to the beach", o: "1F3D6" },
      { w: "to your grandma's house", o: "1F475" }, { w: "to the park", o: "1F3DE" },
      { w: "to the movies", o: "1F3A6" }, { w: "to the supermarket", o: "1F6D2" },
      { w: "to another city", o: "1F3D9" }, { w: "to a soccer game", o: "26BD" },
    ] },
    oddTravel: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT transport?", options: ["a train", "a bus", "a plane", "a ticket"], a: 3 },
      { q: "Which one is NOT in Europe?", options: ["London", "Paris", "Edinburgh", "Mexico City"], a: 3 },
      { q: "Which time is the earliest?", options: ["10:30", "9:00", "8:15", "11:00"], a: 2 },
      { q: "Which one is NOT at a train station?", options: ["a platform", "a timetable", "a ticket office", "a pyramid"], a: 3 },
      { q: "Which one is NOT a question?", options: ["What time does it leave?", "Which platform?", "Have a good trip!", "Is there an earlier train?"], a: 2 },
    ] },

    /* Language Focus checks */
    checkE: { type: "quiz", title: "Quick check", items: [
      { o: "1F558", q: "What time does it leave?", options: ["It leaves at nine o'clock.", "It leaves at ten o'clock.", "It leaves at nine thirty."], a: 0 },
      { o: "1F565", q: "What time is it?", options: ["ten o'clock", "ten thirty", "eleven thirty"], a: 1 },
      { q: "You want to go to Paris. You say…", options: ["A ticket to Paris, please.", "Paris is big.", "Paris ticket me."], a: 0 },
      { q: "Train A leaves at 8:00. Train B leaves at 10:00. Which train is earlier?", options: ["Train A", "Train B"], a: 0 },
      { say: "It leaves at eleven thirty.", options: [{ w: "11:30", o: "1F566" }, { w: "7:30", o: "1F562" }, { w: "11:00", o: "1F55A" }], a: 0 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "A ticket to Paris, please.",
      "What time does it leave?",
      "It leaves at nine o'clock.",
      "This train is earlier.",
      "Which platform is it?",
    ] },
    checkV: { type: "quiz", title: "Quick check", items: [
      { q: "What time ___ it leave?", options: ["does", "is", "do"], a: 0 },
      { q: "The train ___ in London at 3:30 pm.", options: ["arrives", "arrive", "arriving"], a: 0 },
      { q: "9:00 or 10:30? The 9:00 train is ___.", options: ["earlier", "more early", "later"], a: 0 },
      { q: "The party starts at 6:00 pm. The train arrives at 7:30 pm. It's ___.", options: ["too late", "earlier", "on time"], a: 0 },
      { q: "Choose the right question.", options: ["Is there an earlier train?", "Is there a more early train?", "There is an earlier train?"], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "What time does the train arrive?",
      "Is there a later train to London?",
      "This train is faster than that one.",
      "We could take the one o'clock train.",
      "Let's take Train B because it's earlier.",
    ] },

    /* Practice */
    timeBingo: { type: "bingo", title: "Time Bingo", items: [
      { w: "seven o'clock", o: "1F556" }, { w: "seven thirty", o: "1F562" }, { w: "eight o'clock", o: "1F557" }, { w: "eight thirty", o: "1F563" },
      { w: "nine o'clock", o: "1F558" }, { w: "nine thirty", o: "1F564" }, { w: "ten o'clock", o: "1F559" }, { w: "ten thirty", o: "1F565" },
      { w: "eleven o'clock", o: "1F55A" }, { w: "eleven thirty", o: "1F566" }, { w: "twelve o'clock", o: "1F55B" }, { w: "twelve thirty", o: "1F567" },
      { w: "one o'clock", o: "1F550" }, { w: "one thirty", o: "1F55C" }, { w: "two o'clock", o: "1F551" }, { w: "two thirty", o: "1F55D" },
    ] },
    earlySort: { type: "sort", groups: [{ w: "Earlier than 10:00", o: "1F305" }, { w: "Later than 10:00", o: "1F319" }], items: [
      { w: "seven thirty", o: "1F562", g: 0 }, { w: "eight o'clock", o: "1F557", g: 0 },
      { w: "nine o'clock", o: "1F558", g: 0 }, { w: "nine thirty", o: "1F564", g: 0 },
      { w: "ten thirty", o: "1F565", g: 1 }, { w: "eleven o'clock", o: "1F55A", g: 1 },
      { w: "eleven thirty", o: "1F566", g: 1 }, { w: "twelve o'clock", o: "1F55B", g: 1 },
    ] },
    ticketWheel: { type: "wheel", title: "Your ticket", items: [
      { w: "Oxford · 9:30", o: "1F1EC-1F1E7" }, { w: "Manchester · 11:00", o: "1F1EC-1F1E7" },
      { w: "Brighton · 12:30", o: "1F1EC-1F1E7" }, { w: "Edinburgh · 8:00", o: "1F3F4-E0067-E0062-E0073-E0063-E0074-E007F" },
      { w: "Lyon · 7:00", o: "1F1EB-1F1F7" }, { w: "Nice · 1:30", o: "1F1EB-1F1F7" },
      { w: "Marseille · 10:30", o: "1F1EB-1F1F7" }, { w: "Paris · 2:00", o: "1F1EB-1F1F7" },
    ] },
    announceQuiz: { type: "quiz", title: "Station announcements", items: [
      { say: "The train to Lyon leaves at nine fifteen from platform four.", q: "What time does the Lyon train leave?", options: ["9:15", "9:50", "4:15"], a: 0 },
      { say: "The ten thirty train to Brighton is late. It leaves at eleven o'clock.", q: "What time does the Brighton train leave now?", options: ["10:30", "11:00", "11:30"], a: 1 },
      { say: "The train to Oxford leaves from platform six.", q: "Which platform?", options: ["Platform 2", "Platform 6", "Platform 16"], a: 1 },
      { say: "The eight o'clock train to Nice is canceled. Please take the nine o'clock train.", q: "What train can you take?", options: ["the 8:00 train", "the 9:00 train", "the 10:00 train"], a: 1 },
      { say: "The train to Manchester arrives at twelve forty-five.", q: "What time does it arrive?", options: ["12:45", "12:15", "2:45"], a: 0 },
    ] },
    problemCards: { type: "draw", label: "Problem card", cards: [
      { w: "The 9:00 train is canceled.", o: "274C" },
      { w: "The 10:30 train is full.", o: "1F465" },
      { w: "You're late! You missed the 8:00 train.", o: "1F3C3" },
      { w: "Your party in Brighton starts at 11:00.", o: "1F382" },
      { w: "Don't leave before 9:00. You're sleepy!", o: "1F634" },
      { w: "You need to arrive before 12:00 for lunch.", o: "1F37D" },
    ] },

    /* Extras */
    listenClock: { type: "quiz", title: "Listen and choose", items: [
      { say: "It leaves at eight thirty.", options: [{ w: "8:30", o: "1F563" }, { w: "3:30", o: "1F55E" }, { w: "8:00", o: "1F557" }], a: 0 },
      { say: "It leaves at seven o'clock.", options: [{ w: "11:00", o: "1F55A" }, { w: "7:00", o: "1F556" }, { w: "7:30", o: "1F562" }], a: 1 },
      { say: "A ticket to Paris, please.", options: [{ w: "London", img: "c04-bigben.jpg" }, { w: "Edinburgh", img: "c04-edinburgh.jpg" }, { w: "Paris", img: "c04-eiffel.jpg" }], a: 2 },
      { say: "It leaves at twelve thirty.", options: [{ w: "12:00", o: "1F55B" }, { w: "12:30", o: "1F567" }, { w: "2:30", o: "1F55D" }], a: 1 },
      { say: "Go to the blue platform.", options: [{ w: "blue", o: "1F535" }, { w: "red", o: "1F534" }, { w: "green", o: "1F7E2" }], a: 0 },
      { say: "A ticket to London, please.", options: [{ w: "Paris", img: "c04-eiffel.jpg" }, { w: "London", img: "c04-bigben.jpg" }, { w: "Edinburgh", img: "c04-edinburgh.jpg" }], a: 1 },
    ] },
    transportSort: { type: "sort", groups: [{ w: "On land", o: "1F6E4" }, { w: "On water", o: "1F30A" }, { w: "In the air", o: "2601" }], items: [
      { w: "a train", o: "1F686", g: 0 }, { w: "a bus", o: "1F68C", g: 0 }, { w: "a bike", o: "1F6B2", g: 0 },
      { w: "a car", o: "1F697", g: 0 }, { w: "a ship", o: "1F6A2", g: 1 }, { w: "a sailboat", o: "26F5", g: 1 },
      { w: "a canoe", o: "1F6F6", g: 1 }, { w: "a plane", o: "2708", g: 2 }, { w: "a helicopter", o: "1F681", g: 2 },
    ] },
    stationMemory: { type: "memory", pairs: [
      { w: "London", img: "c04-bigben.jpg" }, { w: "Paris", img: "c04-eiffel.jpg" }, { w: "Edinburgh", img: "c04-edinburgh.jpg" },
      { w: "ticket", o: "1F3AB" }, { w: "train", o: "1F686" }, { w: "platform", o: "1F689" },
      { w: "timetable", o: "1F4C5" }, { w: "luggage", o: "1F9F3" },
    ] },
    boardQuiz: { type: "quiz", title: "Read the board", items: [
      { q: "What time does the train to Brighton leave?", options: ["9:30", "9:00", "10:00"], a: 0 },
      { q: "Which platform for Manchester?", options: ["red", "green", "blue"], a: 1 },
      { q: "Two trains go to Oxford. Which train is earlier?", options: ["the 9:00 train", "the 11:30 train"], a: 0 },
      { q: "The 11:30 train to Oxford leaves from…", options: ["the yellow platform", "the red platform", "the blue platform"], a: 0 },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which question is correct?", options: ["What time leave the train?", "What time does the train leave?", "What time the train leaves?"], a: 1 },
      { q: "Which sentence is correct?", options: ["This train is earlier.", "This train is more early.", "This train is more earlier."], a: 0 },
      { q: "Which sentence is correct?", options: ["A ticket for go to Paris.", "A ticket at Paris, please.", "A ticket to Paris, please."], a: 2 },
      { q: "Which sentence is correct?", options: ["It arrives to London at 10:30.", "It arrives in London at 10:30.", "It arrive in London at 10:30."], a: 1 },
      { q: "Which sentence is correct?", options: ["The train leaves at nine and thirty.", "The train leave at nine thirty.", "The train leaves at nine thirty."], a: 2 },
    ] },
    cityReveal: { type: "reveal", title: "Mystery city", items: [
      { w: "London", img: "c04-bigben.jpg" }, { w: "Paris", img: "c04-eiffel.jpg" }, { w: "Edinburgh", img: "c04-edinburgh.jpg" },
      { w: "a departures board", img: "c04-board.jpg" }, { w: "a train station in Paris", img: "c04-paris.jpg" },
      { w: "a high-speed train", img: "c04-cover.jpg" },
    ] },
    stationMemoryV: { type: "memory", pairs: [
      { w: "the departures board", img: "c04-board.jpg" }, { w: "a ticket", o: "1F3AB" }, { w: "a platform", o: "1F689" },
      { w: "a timetable", o: "1F4C5" }, { w: "luggage", o: "1F9F3" }, { w: "the subway", o: "1F687" },
      { w: "a high-speed train", o: "1F684" }, { w: "a backpack", o: "1F392" },
    ] },
    talkWheel: { type: "wheel", title: "Travel talk", items: [
      { w: "Train or plane? Why?", o: "1F686" }, { w: "What time does your school start?", o: "1F3EB" },
      { w: "What do you do on a long trip?", o: "1F9F3" }, { w: "Where would you like to go by train?", o: "1F684" },
      { w: "What time do you go to bed?", o: "1F634" }, { w: "Bus or bike? Why?", o: "1F68C" },
      { w: "London or Paris? Why?", o: "1F1EC-1F1E7" }, { w: "Are you early or late for things?", o: "23F0" },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { q: "You want to go to London. You say…", options: ["A ticket to London, please.", "London is big.", "What time is it?"], a: 0 },
      { o: "1F558", q: "What time does it leave?", options: ["It leaves at nine o'clock.", "It leaves at ten thirty.", "It leaves at seven o'clock."], a: 0 },
      { q: "Train A leaves at 8:00. Train B leaves at 9:30. Which train is earlier?", options: ["Train A", "Train B"], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "What time ___ the train arrive?", options: ["does", "is", "do"], a: 0 },
      { q: "The 9:00 train is ___ the 11:00 train.", options: ["earlier than", "more early than", "earlier that"], a: 0 },
      { q: "Train A is canceled. You say…", options: ["We could take Train B.", "We could taking Train B.", "We can took Train B."], a: 0 },
    ] },
  },

  guide: {
    prep: "Ten a mano el ticket imprimible (sección Imprimir) o pide una hoja doblada. Prepara en el chat los enlaces de las tarjetas: A y B para la primera ronda; C y D para el cambio de rol. Los horarios son ficticios y simplificados.",
    phases: {
      boarding: "Pregunta «How do you go to school?» y acepta una palabra (bus, car); devuélvela en frase completa. Muestra la foto del tren y di que hoy viajan por Europa.",
      warmup: {
        explorers: "Mystery Transport: amplía y pregunta «How do you travel?»; aceptan «a train!» y lo devuelves en frase: «I go by train». Train Ride!: tú das las órdenes y todos se mueven frente a la cámara. Clock Race: saca una tarjeta y el primero que diga la hora en palabras (nine o'clock) gana el turno.",
        voyagers: "How Do You Get There?: gira la rueda y pide transporte + razón (faster, cheaper, near). Odd One Out: eligen y explican con because. Faster or Slower?: comparan dos transportes con -er than y, si pueden, agregan but.",
      },
      focus: {
        explorers: "Presenta «A ticket to…, please» y «What time does it leave? – It leaves at…» con los ejemplos (máx. 3 minutos). Repiten las horas a coro (nine o'clock, ten thirty). Haz el quiz y el ordenar juntos: un niño elige y la clase dice si está bien.",
        voyagers: "Tres reglas cortas: preguntas con does (y el verbo con -s en la respuesta), comparativos de horario (earlier, later, faster, too late) y alternativas con Let's / We could. Escribe en el chat «What time leave the train?» y que lo corrijan. Ejercicios en voz alta.",
      },
      explore: "Comparte el tablero de salidas y la estación de París. Pide que busquen horas y ciudades. Muestra la ruta Londres–París: el tren pasa bajo el mar (Channel Tunnel). Pregunta «Would you like to go to London or Paris?».",
      prepare: "Modela el diálogo de la boletería tú como pasajera y un niño como vendedor; luego al revés. Practica la hora en inglés: «nine o'clock», «ten thirty». Haz las preguntas de control.",
      practice: {
        explorers: "Primero juegan a unir relojes y horas en pantalla (clic en el reloj, luego en la hora). Después, en parejas, uno pregunta «What time does it leave?» y el otro dice una hora. Rondas de 3 minutos.",
        voyagers: "Parejas con la tabla en pantalla: preguntan salida y llegada, comparan («earlier», «faster») y eligen un tren con una razón. Cambian de rol.",
      },
      mission: {
        explorers: "Ronda 1: Passenger 1 (A) y Ticket Office 1 (B). Ronda 2: cambian de rol con C y D. En cada horario hay dos trenes al mismo destino: el pasajero quiere el más temprano, así que la boletería usa «This train is earlier». El pasajero señala la plataforma de color en tu pantalla. Respuestas: París 8:30 RED; Londres 7:30 GREEN.",
        voyagers: "Grupos de 4: Traveler 1 (A), Ticket Office Paris (B), Ticket Office London (C) y Traveler 2 (D). Cada viajero arma su plan y un plan B. Cuando todos tengan un plan, da la señal: las boleterías abren «Problem!» (tren A cancelado; el de 11:00 a Edimburgo, lleno). Los viajeros ajustan y justifican. Las soluciones están en la caja del profesor.",
      },
      share: "Cada viajero muestra su ticket o su plan y dice una razón. La clase hace una pregunta. Valida con una frase concreta: «Comparaste dos horarios y diste un plan B».",
      close: "Retoma «What time does it leave?» y «This train is earlier» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«What time leave the train?» → «What time does it leave?».",
      "«Is more early» → «It's earlier».",
      "«A ticket for go to Paris» → «A ticket to Paris, please».",
      "La hora: «nine thirty» (9:30), no «nine and thirty».",
      "«It arrives to London» → «It arrives in London».",
    ],
    noPortal: "Muestra los horarios en pantalla de uno en uno. Envía por chat privado el destino al pasajero y el horario a la boletería. Los colores de plataforma se pueden mostrar con objetos de colores frente a la cámara.",
    focusEs: [
      "Explorers: «A ticket to…, please» y «What time does it leave?» se enseñan como bloques fijos, sin explicar el auxiliar does. La respuesta modelo es siempre «It leaves at…». Practica la hora en inglés: nine o'clock (9:00), ten thirty (10:30).",
      "Voyagers: en la pregunta va does y el verbo queda sin -s (What time does it leave?); en la respuesta el verbo lleva -s (It leaves at 9:00). Error típico: «What time leave the train?». Reformula sin detener: «What time does it leave? It leaves at…».",
      "Comparativos de horario: early → earlier, late → later, fast → faster; nunca «more early». Para dar alternativas: We could take… (podríamos) y Let's take… because… (propuesta con razón).",
      "Inglés estadounidense: subway (no underground), canceled con una sola l, y schedule como sinónimo de timetable. La hora se dice «nine thirty», no «nine and thirty»; arrive in London, no «arrive to London».",
    ],
    extras: "Read the Board y Listen and Choose son rellenos de 5 minutos. Train or Plane? funciona como debate final para Voyagers; Simon Says: All Aboard! recupera la energía de los Explorers.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c04-bigben.jpg", {"title":"Big Ben at sunset - 2014-10-27 17-30","author":"Colin","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Big_Ben_at_sunset_-_2014-10-27_17-30.jpg"});
SK.photo("c04-board.jpg", {"title":"078 Departure board of Brussel Centraal train station in Brussels, Belgium - vertrekbord","author":"Marek Ślusarczyk (Tupungato) Photo portfolio","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","source":"https://commons.wikimedia.org/wiki/File:078_Departure_board_of_Brussel_Centraal_train_station_in_Brussels,_Belgium_-_vertrekbord.jpg"});
SK.photo("c04-cover.jpg", {"title":"Eurostar at St Pancras railway station","author":"Oxyman","license":"CC BY 2.5","licenseUrl":"https://creativecommons.org/licenses/by/2.5","source":"https://commons.wikimedia.org/wiki/File:Eurostar_at_St_Pancras_railway_station.jpg"});
SK.photo("c04-edinburgh.jpg", {"title":"Edinburgh Castle from Esplanade 20211019","author":"Daniel Kraft","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Edinburgh_Castle_from_Esplanade_20211019.jpg"});
SK.photo("c04-eiffel.jpg", {"title":"Tour Eiffel Wikimedia Commons","author":"Benh LIEU SONG","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Tour_Eiffel_Wikimedia_Commons.jpg"});
SK.photo("c04-paris.jpg", {"title":"Gare Du Nord Interior, Paris, France - Diliff","author":"Diliff","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Gare_Du_Nord_Interior,_Paris,_France_-_Diliff.jpg"});
