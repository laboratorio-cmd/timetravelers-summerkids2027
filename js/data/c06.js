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

  practice: {
    explorers: { blocks: [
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
    voyagers: { blocks: [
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
  },

  guide: {
    prep: "Imprime la plantilla de itinerario o pide una hoja con cinco líneas. Prepara en el chat los enlaces de las tarjetas. Repasa antes la solución posible (caja del profesor) para guiar a los grupos de 12+.",
    phases: {
      boarding: "Pregunta «What do you like to do on vacation?» con la foto del gelato. Acepta respuestas cortas y devuélvelas en frase completa.",
      explore: "Comparte las seis fotos de Roma. Pide que señalen o nombren lo que ven. Pregunta «Which place is very old?» y «Where can you eat?». Termina con «Where would you like to go first?».",
      prepare: "Modela el diálogo y marca la secuencia con los dedos: First (1), Then (2), Finally (3). Practica «Let's…» como propuesta y «We could… because…» como sugerencia con razón. Haz las preguntas de control.",
      practice: {
        explorers: "Muestra el día de Ana y léanlo a coro. Luego cada niño cambia el orden y lo dice con First, Then y Finally. Parejas en rondas de 3 minutos.",
        voyagers: "Con los horarios en pantalla, pregunta «Can we go at 5:30 pm?»: deben responder con la hora de cierre. En parejas arman una mañana con dos lugares y una razón.",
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
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c06-borghese.jpg", {"title":"Roma - 2016-05-21 - Villa Borghese - 0697","author":"Pierre-Selim Huard","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Roma_-_2016-05-21_-_Villa_Borghese_-_0697.jpg"});
SK.photo("c06-cover.jpg", {"title":"Colosseum of Rome and Roman forum","author":"Wilfredo Rodríguez (Wilfredor)","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Colosseum_of_Rome_and_Roman_forum.jpg"});
SK.photo("c06-gelato.jpg", {"title":"Gelato in Hamilton","author":"Hannah Clover","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Gelato_in_Hamilton.jpg"});
SK.photo("c06-pizza.jpg", {"title":"Margherita Originale","author":"Mario56","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Margherita_Originale.JPG"});
SK.photo("c06-trevi.jpg", {"title":"Fontaine Trevi - Rome","author":"Wilfredo Rodríguez (Wilfredor)","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Fontaine_Trevi_-_Rome.jpg"});
SK.photo("c06-vatican.jpg", {"title":"Circular staircase of the Vatican Museums 02","author":"Wilfredo Rodríguez (Wilfredor)","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Circular_staircase_of_the_Vatican_Museums_02.jpg"});
