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

  practice: {
    explorers: { blocks: [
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
    voyagers: { blocks: [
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
        { t: "secret", label: "Problem! Open it at your teacher's signal.", text: "Train A is cancelled today. Tell the Travelers. Offer another train." },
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
  },

  guide: {
    prep: "Ten a mano el ticket imprimible (sección Imprimir) o pide una hoja doblada. Prepara en el chat los enlaces de las tarjetas: A y B para la primera ronda; C y D para el cambio de rol. Los horarios son ficticios y simplificados.",
    phases: {
      boarding: "Pregunta «How do you go to school?» y acepta una palabra (bus, car); devuélvela en frase completa. Muestra la foto del tren y di que hoy viajan por Europa.",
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
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c04-bigben.jpg", {"title":"Big Ben at sunset - 2014-10-27 17-30","author":"Colin","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Big_Ben_at_sunset_-_2014-10-27_17-30.jpg"});
SK.photo("c04-board.jpg", {"title":"078 Departure board of Brussel Centraal train station in Brussels, Belgium - vertrekbord","author":"Marek Ślusarczyk (Tupungato) Photo portfolio","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","source":"https://commons.wikimedia.org/wiki/File:078_Departure_board_of_Brussel_Centraal_train_station_in_Brussels,_Belgium_-_vertrekbord.jpg"});
SK.photo("c04-cover.jpg", {"title":"Eurostar at St Pancras railway station","author":"Oxyman","license":"CC BY 2.5","licenseUrl":"https://creativecommons.org/licenses/by/2.5","source":"https://commons.wikimedia.org/wiki/File:Eurostar_at_St_Pancras_railway_station.jpg"});
SK.photo("c04-edinburgh.jpg", {"title":"Edinburgh Castle from Esplanade 20211019","author":"Daniel Kraft","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Edinburgh_Castle_from_Esplanade_20211019.jpg"});
SK.photo("c04-eiffel.jpg", {"title":"Tour Eiffel Wikimedia Commons","author":"Benh LIEU SONG","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Tour_Eiffel_Wikimedia_Commons.jpg"});
SK.photo("c04-paris.jpg", {"title":"Gare Du Nord Interior, Paris, France - Diliff","author":"Diliff","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Gare_Du_Nord_Interior,_Paris,_France_-_Diliff.jpg"});
