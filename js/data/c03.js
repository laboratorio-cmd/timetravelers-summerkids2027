/* Class 03 · Send a Postcard · Module 1 America */
SK.mission({
  n: 3, module: 1,
  title: "Send a Postcard",
  where: "Chile & Mexico",
  goal: "Describe a place and recommend it to a friend.",
  goalEs: "Describir y recomendar un lugar a otra persona.",
  language: ["There is…", "There are…", "My favorite place is…", "I'd recommend… because…"],
  cover: "c03-cover.jpg",

  boarding: {
    question: "Hello, travelers! What's your favorite place in your city?",
    frames: ["My favorite place is…", "It's the park.", "It's my grandma's house."],
    img: "c03-cover.jpg",
  },

  explore: {
    blocks: [
      { t: "items", big: true, items: [
        { w: "Valparaíso", img: "c03-valparaiso.jpg", note: "Chile" },
        { w: "Torres del Paine", img: "c03-paine.jpg", note: "Chile" },
        { w: "the Atacama Desert", img: "c03-atacama.jpg", note: "Chile" },
        { w: "Rapa Nui", img: "c03-moai.jpg", note: "Chile" },
        { w: "Chichén Itzá", img: "c03-chichen.jpg", note: "Mexico" },
        { w: "Tulum", img: "c03-tulum.jpg", note: "Mexico" },
      ] },
    ],
    prompts: [
      "What can you see?",
      "Which places are in Chile? Which are in Mexico?",
      "Where can you swim?",
      "Which place is cold?",
      "Which place would you like to visit?",
    ],
  },

  prepare: {
    model: [
      ["A", "Look at my postcard! There are colorful houses."],
      ["B", "Where is it?"],
      ["A", "It's Valparaíso, in Chile. There is a big port."],
      ["B", "What's your favorite place there?"],
      ["A", "My favorite place is the hill. You can see the ocean!"],
      ["B", "Would you recommend it?"],
      ["A", "Yes! I'd recommend it because it's beautiful."],
    ],
    words: [
      { w: "beach", o: "1F3D6" }, { w: "mountains", o: "1F3D4" }, { w: "desert", o: "1F3DC" },
      { w: "ocean", o: "1F30A" }, { w: "houses", o: "1F3D8" }, { w: "pyramid", img: "c03-chichen.jpg" },
      { w: "stars", o: "1F30C" }, { w: "ship", o: "1F6A2" }, { w: "postcard", o: "1F4EE" },
      { w: "because", o: "1F4AC" },
    ],
    check: [
      "How many sentences do you write? (Two)",
      "One house: There is or There are? (There is)",
      "Do you say the name of your place? (No! The team guesses)",
    ],
  },

  /* Warm-up: games to start the class in English (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Mystery Picture", kind: "game", mins: 5, how: "Look at the picture. What place is it?", blocks: [
        { t: "widget", id: "placeReveal" },
        { t: "say", lines: ["I think it's a beach.", "It's a desert!"] },
      ] },
      { title: "Act the Place", kind: "moving", mins: 5, how: "Listen to the place. Do the action. Say the word!", blocks: [
        { t: "items", items: [
          { w: "beach: swim!", o: "1F3CA" },
          { w: "mountains: climb!", o: "1F9D7" },
          { w: "desert: it's so hot!", o: "1F975" },
          { w: "ocean: make waves!", o: "1F30A" },
          { w: "stars: twinkle, twinkle!", o: "2B50" },
          { w: "pyramid: make a triangle!", o: "1F53A" },
        ] },
        { t: "say", lines: ["There is a beach! Swim!", "There are mountains! Climb!"] },
        { t: "tip", text: "Freeze when the teacher says: Postcard!" },
      ] },
      { title: "Count and Say", kind: "speaking", mins: 5, how: "Look at the picture. Count and say: There is… There are…", blocks: [
        { t: "widget", id: "countScene" },
        { t: "say", lines: ["There is one train.", "There are four houses.", "There are three birds."] },
        { t: "secret", label: "Teacher: how many?", text: "4 houses · 1 train · 2 ships · 3 birds · 1 sun · 2 trees" },
      ] },
    ],
    voyagers: [
      { title: "Odd One Out", kind: "game", mins: 5, how: "Which one is different? Say why.", blocks: [
        { t: "widget", id: "oddPlace" },
        { t: "say", lines: ["… is different because…", "I think… because it's in Mexico."] },
      ] },
      { title: "Is There a Volcano?", kind: "speaking", mins: 6, how: "The teacher thinks of a place. Ask yes/no questions. Guess it!", blocks: [
        { t: "items", items: [
          { w: "Santiago", o: "1F3D9", note: "Chile" }, { w: "Chiloé", o: "1F427", note: "Chile" },
          { w: "Patagonia", o: "1F3D4", note: "Chile" }, { w: "Mexico City", o: "1F3DB", note: "Mexico" },
          { w: "Cancún", o: "1F3D6", note: "Mexico" }, { w: "Popocatépetl", o: "1F30B", note: "Mexico" },
        ] },
        { t: "ask", lines: ["Is there a beach?", "Are there mountains?", "Is it in Chile?", "Can you swim there?"] },
        { t: "say", lines: ["Yes, there is. / No, there isn't.", "Yes, there are. / No, there aren't.", "Is it…?"] },
        { t: "tip", text: "Now you think of a place. The class asks!" },
      ] },
      { title: "Favorite Place For…", kind: "speaking", mins: 4, how: "Spin the wheel. Answer with My favorite place… because…", blocks: [
        { t: "widget", id: "favWheel" },
        { t: "say", lines: ["My favorite place for ice cream is… because…", "There is… There are…"] },
      ] },
    ],
  },

  /* Language Focus: how it works, pronunciation, quick checks (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "There is / There are", text: "One thing: There is. Two or more: There are.",
        examples: ["**There is** a beach.", "**There is** a big pyramid.", "**There are** colorful houses.", "**There are** many stars."],
        es: "There is = hay (una cosa). There are = hay (varias cosas). Muestra un dedo para «is» y varios dedos para «are»." },
      { t: "rule", title: "My favorite place is…", text: "Say your favorite place. Then say why with because.",
        examples: ["**My favorite place is** the beach.", "**My favorite place is** the park **because** it's big.", "**I'd recommend** Tulum **because** it's beautiful."],
        es: "Favorite va antes del lugar: my favorite place (no «my place favorite»). I'd recommend = yo recomendaría; después de because va la razón." },
      { t: "pron", text: "Say the strong part louder.", words: ["**fa**vorite", "**des**ert", "**moun**tains", "**o**cean", "**pyr**amid", "re**com**mend"] },
      { t: "widget", id: "checkE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "There is / There are", text: "There is + one thing. There are + many things. Questions: Is there…? Are there…?",
        examples: ["**There is a** blue lake.", "**There are three** tall towers.", "**Is there a** beach? Yes, **there is**.", "**Are there** iguanas? Yes, **there are**.", "**There aren't** any trains."],
        es: "En la pregunta se invierte el orden: Is there…? / Are there…? Respuestas cortas: Yes, there is / No, there isn't. Con negativo plural se usa any: There aren't any trains." },
      { t: "rule", title: "Comparing places", text: "Short word + er + than. Long word: more + word + than.",
        examples: ["Tulum is **hotter than** Torres del Paine.", "Chichén Itzá is **older than** Valparaíso.", "Valparaíso is **more colorful than** Santiago.", "Rapa Nui is **better for** beaches."],
        es: "hot → hotter (doble t), old → older, colorful → more colorful, good → better. Después va than, no «that»." },
      { t: "rule", title: "Recommending", text: "I'd recommend + place + because + reason. Add a tip with so.",
        examples: ["**I'd recommend** Tulum **because** you can swim.", "**You can** hike and camp there.", "It's **good for** people who love history.", "It's windy, **so** take a jacket."],
        es: "I'd recommend… because… para recomendar con una razón. You can… para decir qué se puede hacer. So introduce un consejo o consecuencia (así que)." },
      { t: "pron", text: "Stress the strong part. Than is short and soft.", words: ["re**com**mend", "be**cause**", "**hot**ter than", "more **col**orful than", "Is there a **beach**?"] },
      { t: "widget", id: "checkV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Two Photos, Two Sentences", kind: "speaking", mins: 6, how: "Look at the photos. Say one sentence each. Then swap.", blocks: [
        { t: "steps", items: [
          "Look at the two photos.",
          "Say one thing: There is… / There are…",
          "Your partner says one more thing.",
          "Swap! Who starts now?",
        ] },
        { t: "photos", items: [
          { img: "c03-paine.jpg", caption: "Torres del Paine, Chile" },
          { img: "c03-moai.jpg", caption: "Rapa Nui, Chile" },
        ] },
        { t: "say", lines: ["There is a…", "There are…", "My favorite place is…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "There Is or There Are?", kind: "game", mins: 5, how: "Click a picture. Is it There is or There are?", blocks: [
        { t: "widget", id: "isAreSort" },
        { t: "say", lines: ["There is a ship.", "There are flamingos."] },
      ] },
      { t: "act", title: "Spot the Difference", kind: "game", mins: 8, how: "Look at picture A and picture B. Find four differences!", blocks: [
        { t: "text", text: "Picture A" },
        { t: "widget", id: "beachA" },
        { t: "text", text: "Picture B" },
        { t: "widget", id: "beachB" },
        { t: "say", lines: ["In picture A, there are two palm trees.", "In picture B, there are three palm trees."] },
        { t: "secret", label: "Teacher: the four differences", items: [
          { w: "Ships: one in A, two in B", o: "1F6A2" },
          { w: "Birds: two in A, one in B", o: "1F426" },
          { w: "Palm trees: two in A, three in B", o: "1F334" },
          { w: "Umbrella: one in A, none in B", o: "26F1" },
        ] },
      ] },
      { t: "act", title: "Postcard Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and B3. Find the place and its name!", blocks: [
        { t: "widget", id: "placeMemory" },
        { t: "say", lines: ["B2 and C4, please!", "It's Valparaíso!"] },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Compare Two Places", kind: "speaking", mins: 7, how: "Describe and compare the two places. Then recommend one.", blocks: [
        { t: "steps", items: [
          "Work in pairs. Look at the two places.",
          "Say two things about each place.",
          "Compare: … is hotter / bigger / more colorful than…",
          "Say which one you'd recommend and why.",
        ] },
        { t: "photos", items: [
          { img: "c03-valparaiso.jpg", caption: "Valparaíso, Chile" },
          { img: "c03-atacama.jpg", caption: "The Atacama Desert, Chile" },
        ] },
        { t: "say", lines: ["There is… There are…", "… is hotter than…", "I'd recommend… because…"] },
        { t: "widget", id: "timer3" },
      ] },
      { t: "act", title: "Ask About It", kind: "speaking", mins: 6, how: "Spin a place. Ask your partner three questions about it.", blocks: [
        { t: "widget", id: "placeWheel" },
        { t: "ask", lines: ["Is there a beach?", "Are there any animals?", "What can you do there?", "Is it hotter than…?"] },
        { t: "say", lines: ["Yes, there is. / No, there isn't.", "You can…", "I think it's…"] },
      ] },
      { t: "act", title: "Which Place Is It?", kind: "listening", mins: 6, how: "Click Listen. Which place is it? Say why.", blocks: [
        { t: "widget", id: "listenPlaces" },
        { t: "say", lines: ["It's… because there are…"] },
      ] },
      { t: "act", title: "Travel Advisor", kind: "speaking", mins: 7, how: "Draw a friend card. Recommend a place. Give two reasons.", blocks: [
        { t: "widget", id: "friendCards" },
        { t: "say", lines: ["I'd recommend… because…", "You can… There is…", "It's better than… because…"] },
        { t: "tip", text: "Your partner asks one more question. Answer it!" },
      ] },
    ] },
  },

  /* Extra activities bank: more than the class needs, on purpose */
  extras: {
    explorers: [
      { title: "Draw a Dream Place", kind: "drawing", mins: 10, how: "Draw your dream place. Show it. Say three sentences.", es: "Dibujan en papel un lugar soñado y lo muestran a la cámara. Dicen tres frases con There is / There are / My favorite place is; la clase hace una pregunta.", blocks: [
        { t: "draw", label: "My dream place" },
        { t: "say", lines: ["There is a…", "There are…", "My favorite place is… because…"] },
        { t: "ask", lines: ["Class: Is there a beach? Are there animals?"] },
      ] },
      { title: "Freeze Frame Postcard", kind: "moving", mins: 5, how: "Make a pose for a place. Freeze! The class guesses.", es: "Un niño hace una pose congelada (nadar, escalar, mirar estrellas) y la clase adivina con Are you at the…?", blocks: [
        { t: "items", items: [
          { w: "the beach", o: "1F3D6" }, { w: "the mountains", o: "1F3D4" }, { w: "the desert", o: "1F3DC" },
          { w: "the ocean", o: "1F30A" }, { w: "the pyramid", img: "c03-chichen.jpg" }, { w: "the stars", o: "1F30C" },
        ] },
        { t: "ask", lines: ["Are you at the beach?", "Are there mountains?"] },
        { t: "say", lines: ["Yes! I'm at the beach.", "No! Try again."] },
      ] },
      { title: "Listen and Point", kind: "listening", mins: 6, how: "Click Listen. Which picture is it?", es: "Comprensión auditiva de There is / There are con apoyo visual.", blocks: [
        { t: "widget", id: "listenE" },
      ] },
      { title: "Place Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click the picture.", es: "Pega el enlace del bingo en el chat. Al cantar, di la frase completa: «There is a volcano!».", blocks: [
        { t: "widget", id: "placeBingo" },
        { t: "say", lines: ["Bingo! I have a beach, a ship and stars."] },
      ] },
      { title: "Postcard to a Friend", kind: "writing", mins: 8, how: "Write a short postcard about a place you like. Read it to a partner.", es: "Escritura breve en papel con el modelo de postal; luego leen en parejas o a la clase.", blocks: [
        { t: "form", title: "My postcard", fields: ["Dear…,", "I'm in…", "There is…", "There are…", "My favorite place is…", "From,…"] },
        { t: "say", lines: ["Dear Leo, I'm in Valparaíso. There is a big port."] },
      ] },
      { title: "Read the Clues", kind: "reading", mins: 6, how: "Read the postcard. Which place is it?", es: "Lectura de pistas cortas con There is / There are; eligen la foto correcta.", blocks: [
        { t: "widget", id: "readClues" },
      ] },
    ],
    voyagers: [
      { title: "Travel Blog Post", kind: "writing", mins: 10, how: "Write a blog post about a place you love. Read it to the class.", es: "Escriben 5 frases sobre un lugar que conocen o les gustaría visitar, con comparativo y recomendación. Lo leen y la clase pregunta.", blocks: [
        { t: "form", title: "My travel blog", fields: ["Title: My favorite place is…", "There is… / There are…", "You can…", "It's better than… because…", "I'd recommend it because…"] },
        { t: "say", lines: ["My favorite place is…", "I'd recommend it because…"] },
      ] },
      { title: "Place and Feature Memory", kind: "game", mins: 6, how: "Find the photo and the sentence that goes with it.", es: "Memory de foto + frase. Al encontrar un par, dicen la frase completa con el nombre del lugar.", blocks: [
        { t: "widget", id: "featureMemory" },
        { t: "say", lines: ["There are big stone heads. It's Rapa Nui!"] },
      ] },
      { title: "Beach or Mountains?", kind: "speaking", mins: 8, how: "Two teams. Give three reasons. Use better than and because.", es: "Mini debate: dos equipos preparan tres razones en 2 minutos y las dicen por turnos. El otro equipo responde con I agree / I don't agree because…", blocks: [
        { t: "items", items: [{ w: "Team Beach", o: "1F3D6" }, { w: "Team Mountains", o: "1F3D4" }] },
        { t: "say", lines: ["The beach is better because it's hotter.", "The mountains are better because you can hike.", "I agree. / I don't agree because…"] },
        { t: "widget", id: "timer2" },
      ] },
      { title: "Error Hunt", kind: "reading", mins: 6, how: "Which sentence is correct? Say it to the class.", es: "Errores típicos: There is many, Have a beach, my place favorite, I recommend you to go, more hot.", blocks: [
        { t: "widget", id: "errorQuiz" },
      ] },
      { title: "Mystery Place Photo", kind: "game", mins: 5, how: "Zoom out. Which place is it? Say why you think so.", es: "Fotos de los seis lugares ampliadas; justifican con «because I can see…».", blocks: [
        { t: "widget", id: "photoReveal" },
        { t: "say", lines: ["I think it's… because I can see…"] },
      ] },
      { title: "Just a Minute", kind: "speaking", mins: 7, how: "Spin the wheel. Talk for 30 seconds. Don't stop!", es: "Fluidez: hablan 30 segundos sobre el tema de la rueda. La clase cuenta cuántas veces usa There is / There are.", blocks: [
        { t: "widget", id: "minuteWheel" },
        { t: "say", lines: ["There is… There are…", "You can…", "I'd recommend it because…"] },
        { t: "widget", id: "timer1" },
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
      title: "My Postcard",
      blocks: [
        { t: "steps", items: [
          "Open your place card. Don't show it!",
          "Make your postcard. Choose the photo of your place.",
          "Write two sentences.",
          "Read your postcard. Don't say the name!",
          "The team guesses the place and asks one question.",
        ] },
        { t: "items", title: "Which place is it?", items: [
          { w: "Valparaíso", img: "c03-valparaiso.jpg" },
          { w: "the Atacama Desert", img: "c03-atacama.jpg" },
          { w: "Chichén Itzá", img: "c03-chichen.jpg" },
          { w: "Tulum", img: "c03-tulum.jpg" },
        ] },
        { t: "ask", lines: ["Is it in Chile or in Mexico?", "Is it hot?", "What can you do there?"] },
      ],
      cards: ["a", "b", "c", "d"],
      done: "You read two sentences and answer one question from your team.",
    },
    voyagers: {
      title: "Pitch Your Stop",
      blocks: [
        { t: "steps", items: [
          "Groups of 4: two teams of two.",
          "Open your stop card. Ask your partner about their stop.",
          "Compare the two stops. Choose one to recommend.",
          "Plan a 1-minute pitch together.",
          "Give your pitch. The other team listens as visitors.",
          "Visitors: ask about one detail. Then choose a stop.",
        ] },
        { t: "widget", id: "visitor" },
        { t: "say", lines: ["There is… There are… You can…", "It's better than… because…", "I'd recommend… because…"] },
      ],
      cards: ["a", "b", "c", "d", "e"],
      done: "The visitors choose a stop, ask one question and get an answer.",
    },
  },

  levelUp: [
    "Add a detail: You can… / It's good for…",
    "Compare: Tulum is hotter than Torres del Paine.",
    "Answer a new question: How do I get there?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Read your postcard to the class." },
      { t: "say", lines: ["There is… There are…", "My favorite place is…"] },
      { t: "ask", lines: ["Class, ask one question: What can you do there?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Give your pitch again. Add one new detail." },
      { t: "say", lines: ["I'd recommend… because…", "It's better than… because…"] },
      { t: "ask", lines: ["Class: Which stop would you choose? Ask about one detail."] },
    ] },
  },

  close: {
    can: "I can describe a place and say: I'd recommend it because…",
    recap: ["There is… / There are…", "I'd recommend… because…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Traveler A", blocks: [
        { t: "photo", img: "c03-valparaiso.jpg" },
        { t: "facts", title: "My place", rows: [
          ["Place", "Valparaíso"], ["Country", "Chile", "1F1E8-1F1F1"],
          ["There are", "colorful houses on the hills", "1F3D8"],
          ["There is", "a big port with ships", "1F6A2"],
          ["You can", "ride a little train up the hill", "1F69E"],
          ["Weather", "sunny and windy", "1F32C"],
        ] },
        { t: "widget", id: "postcard" },
        { t: "say", lines: ["There are colorful houses.", "My favorite place is the port."] },
        { t: "tip", text: "Don't say the name of your place!" },
      ] },
      { id: "b", role: "Traveler B", blocks: [
        { t: "photo", img: "c03-atacama.jpg" },
        { t: "facts", title: "My place", rows: [
          ["Place", "the Atacama Desert"], ["Country", "Chile", "1F1E8-1F1F1"],
          ["There is", "a big, dry desert", "1F3DC"],
          ["There are", "many stars at night", "1F30C"],
          ["You can", "see pink flamingos", "1F9A9"],
          ["Weather", "hot in the day, cold at night", "1F975"],
        ] },
        { t: "widget", id: "postcard" },
        { t: "say", lines: ["There is a big desert.", "My favorite place is… because…"] },
        { t: "tip", text: "Don't say the name of your place!" },
      ] },
      { id: "c", role: "Traveler C", blocks: [
        { t: "photo", img: "c03-chichen.jpg" },
        { t: "facts", title: "My place", rows: [
          ["Place", "Chichén Itzá"], ["Country", "Mexico", "1F1F2-1F1FD"],
          ["There is", "a big, old pyramid", "1F3DB"],
          ["There are", "365 steps on the pyramid", "1F522"],
          ["You can", "clap and hear a bird sound", "1F426"],
          ["Weather", "very hot and sunny", "2600"],
        ] },
        { t: "widget", id: "postcard" },
        { t: "say", lines: ["There is a big pyramid.", "My favorite place is… because…"] },
        { t: "tip", text: "Don't say the name of your place!" },
      ] },
      { id: "d", role: "Traveler D", blocks: [
        { t: "photo", img: "c03-tulum.jpg" },
        { t: "facts", title: "My place", rows: [
          ["Place", "Tulum"], ["Country", "Mexico", "1F1F2-1F1FD"],
          ["There is", "a white beach", "1F3D6"],
          ["There are", "old ruins next to the sea", "1F3DB"],
          ["You can", "swim and see iguanas", "1F98E"],
          ["Weather", "hot and sunny", "2600"],
        ] },
        { t: "widget", id: "postcard" },
        { t: "say", lines: ["There is a white beach.", "My favorite place is… because…"] },
        { t: "tip", text: "Don't say the name of your place!" },
      ] },
    ],
    voyagers: [
      { id: "a", role: "Stop 1 · Team Chile", blocks: [
        { t: "photo", img: "c03-paine.jpg" },
        { t: "facts", title: "Torres del Paine", rows: [
          ["Country", "Chile", "1F1E8-1F1F1"],
          ["There are", "three tall rock towers", "1F3D4"],
          ["There is", "a blue lake", "1F30A"],
          ["You can", "hike, camp and see guanacos", "1F999"],
          ["Weather", "cold and very windy", "1F32C"],
          ["Getting there", "a plane, then 5 hours by bus", "1F68C"],
          ["Good for", "people who love nature", "1F97E"],
        ] },
        { t: "ask", lines: ["What is there?", "What can you do there?", "Is it hot or cold?"] },
        { t: "say", lines: ["There are… / There is…", "Torres del Paine is colder than…", "I'd recommend… because…"] },
        { t: "levelup", lines: ["Say a problem and an answer: It's windy, so take a jacket."] },
      ] },
      { id: "b", role: "Stop 2 · Team Chile", blocks: [
        { t: "photo", img: "c03-moai.jpg" },
        { t: "facts", title: "Rapa Nui (Easter Island)", rows: [
          ["Country", "Chile", "1F1E8-1F1F1"],
          ["There are", "big stone heads called moai", "1F5FF"],
          ["There is", "a beach with palm trees", "1F3DD"],
          ["You can", "swim and watch the sunrise", "1F305"],
          ["Weather", "warm and sunny", "2600"],
          ["Getting there", "5 hours by plane from Santiago", "2708"],
          ["Good for", "people who love history and beaches", "1F4DC"],
        ] },
        { t: "ask", lines: ["What is there?", "What can you do there?", "Is it hot or cold?"] },
        { t: "say", lines: ["There are… / There is…", "Rapa Nui is warmer than…", "I'd recommend… because…"] },
        { t: "levelup", lines: ["Say a problem and an answer: It's far, but the plane is fast."] },
      ] },
      { id: "c", role: "Stop 3 · Team Mexico", blocks: [
        { t: "photo", img: "c03-chichen.jpg" },
        { t: "facts", title: "Chichén Itzá", rows: [
          ["Country", "Mexico", "1F1F2-1F1FD"],
          ["There is", "a big pyramid, about 1,000 years old", "1F3DB"],
          ["There are", "365 steps on the pyramid", "1F522"],
          ["You can", "clap and hear a bird sound", "1F426"],
          ["Weather", "very hot! Go early in the morning.", "1F975"],
          ["Getting there", "3 hours by bus from Cancún", "1F68C"],
          ["Good for", "people who love history", "1F4DC"],
        ] },
        { t: "ask", lines: ["What is there?", "What can you do there?", "Is it hot or cold?"] },
        { t: "say", lines: ["There is… / There are…", "Chichén Itzá is older than…", "I'd recommend… because…"] },
        { t: "levelup", lines: ["Say a problem and an answer: It's hot, so go early."] },
      ] },
      { id: "d", role: "Stop 4 · Team Mexico", blocks: [
        { t: "photo", img: "c03-tulum.jpg" },
        { t: "facts", title: "Tulum", rows: [
          ["Country", "Mexico", "1F1F2-1F1FD"],
          ["There is", "a white beach", "1F3D6"],
          ["There are", "old Maya ruins next to the sea", "1F3DB"],
          ["You can", "swim, snorkel and see iguanas", "1F98E"],
          ["Weather", "hot and sunny", "2600"],
          ["Getting there", "2 hours by bus from Cancún", "1F68C"],
          ["Good for", "people who love the beach", "1F3D6"],
        ] },
        { t: "ask", lines: ["What is there?", "What can you do there?", "Is it hot or cold?"] },
        { t: "say", lines: ["There is… / There are…", "Tulum is better for swimming than…", "I'd recommend… because…"] },
        { t: "levelup", lines: ["Say a problem and an answer: It's sunny, so take a hat."] },
      ] },
      { id: "e", role: "Visitor", blocks: [
        { t: "text", text: "Listen to two pitches. Then choose one stop." },
        { t: "ask", lines: ["What can you do there?", "Is it hot or cold?", "How do I get there?", "Is it good for kids?"] },
        { t: "form", title: "My choice", fields: ["Stop 1:", "Stop 2:", "I'd like to visit:", "Because:", "My question:"] },
        { t: "say", lines: ["I'd like to visit… because…"] },
        { t: "levelup", lines: ["Compare: … is better for me because…"] },
      ] },
    ],
  },

  print: [
    { title: "My postcard", blocks: [
      { t: "draw", label: "Front: draw your place" },
      { t: "form", title: "Back: write your postcard", fields: ["Dear …,", "I'm in …", "There is …", "There are …", "My favorite place is …", "I'd recommend it because …", "From, …"] },
    ] },
  ],

  widgets: {
    timer3: { type: "timer", minutes: 3 },
    postcard: { type: "postcard",
      photos: ["c03-valparaiso.jpg", "c03-paine.jpg", "c03-atacama.jpg", "c03-moai.jpg", "c03-chichen.jpg", "c03-tulum.jpg"],
      prompts: ["Dear…,", "There is…", "There are…", "My favorite place is…", "I'd recommend it because…"] },
    visitor: { type: "draw", label: "Who is the visitor?", cards: [
      { w: "Ema loves animals. She doesn't like cold weather.", o: "1F98E" },
      { w: "Tomás loves old places and history.", o: "1F3DB" },
      { w: "Benja loves sports and long walks.", o: "1F97E" },
      { w: "Mia loves the beach. She doesn't like long bus trips.", o: "1F3D6" },
      { w: "Max loves taking photos of the stars.", o: "1F30C" },
    ] },
    timer1: { type: "timer", minutes: 1 },
    timer2: { type: "timer", minutes: 2 },

    /* Warm-up */
    placeReveal: { type: "reveal", title: "Mystery picture", items: [
      { w: "a beach", o: "1F3D6" }, { w: "a desert", o: "1F3DC" }, { w: "mountains", o: "1F3D4" },
      { w: "a volcano", o: "1F30B" }, { w: "an island", o: "1F3DD" }, { w: "the ocean", o: "1F30A" },
      { w: "houses", o: "1F3D8" }, { w: "a ship", o: "1F6A2" }, { w: "stars", o: "1F30C" },
    ] },
    countScene: { type: "scene", bg: "linear-gradient(#BFE6F7 0 45%, #8CCB7E 45% 78%, #2F9FC9 78% 100%)", items: [
      { o: "2600", x: 88, y: 14, s: 10 },
      { o: "1F426", x: 20, y: 12, s: 8 }, { o: "1F426", x: 35, y: 22, s: 8 }, { o: "1F426", x: 55, y: 10, s: 8 },
      { o: "1F3E0", x: 12, y: 55, s: 9 }, { o: "1F3E0", x: 27, y: 63, s: 9 }, { o: "1F3E0", x: 42, y: 52, s: 9 }, { o: "1F3E0", x: 57, y: 61, s: 9 },
      { o: "1F69E", x: 77, y: 57, s: 12 },
      { o: "1F333", x: 68, y: 68, s: 9 }, { o: "1F333", x: 93, y: 62, s: 9 },
      { o: "1F6A2", x: 28, y: 89, s: 16 }, { o: "1F6A2", x: 70, y: 89, s: 16 },
    ] },
    oddPlace: { type: "quiz", title: "Odd one out", items: [
      { q: "Which one is NOT in Chile?", options: ["Valparaíso", "Rapa Nui", "Tulum", "the Atacama Desert"], a: 2 },
      { q: "Which one is NOT in Mexico?", options: ["Chichén Itzá", "Tulum", "Cancún", "Torres del Paine"], a: 3 },
      { q: "Which one is NOT water?", options: ["the ocean", "a lake", "a river", "a desert"], a: 3 },
      { q: "Which one is NOT an animal?", options: ["an iguana", "a flamingo", "a guanaco", "a pyramid"], a: 3 },
      { q: "Which one is NOT a place?", options: ["a beach", "a mountain", "a park", "because"], a: 3 },
    ] },
    favWheel: { type: "wheel", title: "My favorite place", items: [
      { w: "Favorite place for ice cream?", o: "1F368" }, { w: "Favorite place for soccer?", o: "26BD" },
      { w: "Favorite place for reading?", o: "1F4DA" }, { w: "Favorite place for a weekend?", o: "1F3D5" },
      { w: "Favorite place for swimming?", o: "1F3CA" }, { w: "Favorite place for photos?", o: "1F4F7" },
      { w: "Favorite place in your house?", o: "1F3E0" }, { w: "Favorite place in your city?", o: "1F3D9" },
    ] },

    /* Language Focus checks */
    checkE: { type: "quiz", title: "Quick check", items: [
      { o: "1F3D6", q: "___ a beach.", options: ["There is", "There are"], a: 0 },
      { o: "1F3D8", q: "___ colorful houses.", options: ["There is", "There are"], a: 1 },
      { o: "1F30C", q: "There are many ___.", options: ["stars", "star"], a: 0 },
      { q: "My ___ place is the park.", options: ["favorite", "favorites", "place"], a: 0 },
      { q: "I'd recommend Tulum ___ it's beautiful.", options: ["because", "and", "but"], a: 0 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "There is a big pyramid.",
      "There are colorful houses.",
      "My favorite place is the beach.",
      "I'd recommend it because it's beautiful.",
    ] },
    checkV: { type: "quiz", title: "Quick check", items: [
      { q: "___ many stars in the Atacama Desert.", options: ["There are", "There is", "It has"], a: 0 },
      { q: "___ a beach on Rapa Nui? Yes, there is.", options: ["Is there", "Are there", "There is"], a: 0 },
      { q: "Tulum is ___ Torres del Paine.", options: ["hotter than", "more hot than", "hot than"], a: 0 },
      { q: "I'd recommend Chichén Itzá ___ it's very old.", options: ["because", "so", "than"], a: 0 },
      { q: "Choose the right one.", options: ["Valparaíso is more colorful than Santiago.", "Valparaíso is colorfuler than Santiago.", "Valparaíso is more colorful that Santiago."], a: 0 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "Are there any iguanas in Tulum?",
      "Is there a beach on Rapa Nui?",
      "I'd recommend Torres del Paine because you can hike.",
      "Tulum is hotter than Torres del Paine.",
      "It's windy, so take a jacket.",
    ] },

    /* Practice */
    isAreSort: { type: "sort", groups: [{ w: "There is…", o: "0031-FE0F-20E3" }, { w: "There are…", o: "1F522" }], items: [
      { w: "a beach", o: "1F3D6", g: 0 }, { w: "colorful houses", o: "1F3D8", g: 1 }, { w: "a pyramid", img: "c03-chichen.jpg", g: 0 },
      { w: "many stars", o: "1F30C", g: 1 }, { w: "a ship", o: "1F6A2", g: 0 }, { w: "iguanas", o: "1F98E", g: 1 },
      { w: "a desert", o: "1F3DC", g: 0 }, { w: "flamingos", o: "1F9A9", g: 1 }, { w: "a volcano", o: "1F30B", g: 0 },
      { w: "palm trees", o: "1F334", g: 1 },
    ] },
    beachA: { type: "scene", bg: "linear-gradient(#A9DDF3 0 40%, #2F9FC9 40% 62%, #F2D99B 62% 100%)", items: [
      { o: "2600", x: 88, y: 13, s: 10 },
      { o: "1F426", x: 20, y: 14, s: 8 }, { o: "1F426", x: 42, y: 22, s: 8 },
      { o: "1F6A2", x: 30, y: 48, s: 18 },
      { o: "1F41F", x: 62, y: 54, s: 6 }, { o: "1F41F", x: 74, y: 57, s: 6 },
      { o: "1F334", x: 10, y: 68, s: 14 }, { o: "1F334", x: 88, y: 68, s: 14 },
      { o: "26F1", x: 55, y: 78, s: 12 },
      { o: "1F98E", x: 32, y: 86, s: 14 },
    ] },
    beachB: { type: "scene", bg: "linear-gradient(#A9DDF3 0 40%, #2F9FC9 40% 62%, #F2D99B 62% 100%)", items: [
      { o: "2600", x: 88, y: 13, s: 10 },
      { o: "1F426", x: 20, y: 14, s: 8 },
      { o: "1F6A2", x: 24, y: 48, s: 18 }, { o: "1F6A2", x: 46, y: 48, s: 18 },
      { o: "1F41F", x: 62, y: 54, s: 6 }, { o: "1F41F", x: 74, y: 57, s: 6 },
      { o: "1F334", x: 10, y: 68, s: 14 }, { o: "1F334", x: 88, y: 68, s: 14 }, { o: "1F334", x: 70, y: 72, s: 14 },
      { o: "1F98E", x: 32, y: 86, s: 14 },
    ] },
    placeMemory: { type: "memory", pairs: [
      { w: "Valparaíso", img: "c03-valparaiso.jpg" }, { w: "Torres del Paine", img: "c03-paine.jpg" },
      { w: "the Atacama Desert", img: "c03-atacama.jpg" }, { w: "Rapa Nui", img: "c03-moai.jpg" },
      { w: "Chichén Itzá", img: "c03-chichen.jpg" }, { w: "Tulum", img: "c03-tulum.jpg" },
    ] },
    placeWheel: { type: "wheel", title: "Ask about a place", items: [
      { w: "Valparaíso", o: "1F3D8" }, { w: "Torres del Paine", o: "1F3D4" }, { w: "the Atacama Desert", o: "1F3DC" },
      { w: "Rapa Nui", o: "1F5FF" }, { w: "Chichén Itzá", o: "1F3DB" }, { w: "Tulum", o: "1F3D6" },
      { w: "your city", o: "1F3D9" }, { w: "your favorite park", o: "1F3DE" },
    ] },
    listenPlaces: { type: "quiz", title: "Which place is it?", items: [
      { say: "There are big stone heads. There is a beach with palm trees.", options: [{ w: "Rapa Nui", img: "c03-moai.jpg" }, { w: "Tulum", img: "c03-tulum.jpg" }, { w: "Valparaíso", img: "c03-valparaiso.jpg" }], a: 0 },
      { say: "There are colorful houses on the hills. There is a big port.", options: [{ w: "the Atacama Desert", img: "c03-atacama.jpg" }, { w: "Valparaíso", img: "c03-valparaiso.jpg" }, { w: "Chichén Itzá", img: "c03-chichen.jpg" }], a: 1 },
      { say: "There is a dry desert. There are many stars at night.", options: [{ w: "Torres del Paine", img: "c03-paine.jpg" }, { w: "Tulum", img: "c03-tulum.jpg" }, { w: "the Atacama Desert", img: "c03-atacama.jpg" }], a: 2 },
      { say: "There are three tall rock towers. It's cold and windy.", options: [{ w: "Torres del Paine", img: "c03-paine.jpg" }, { w: "Rapa Nui", img: "c03-moai.jpg" }, { w: "Valparaíso", img: "c03-valparaiso.jpg" }], a: 0 },
      { say: "There is a big, old pyramid. It's very hot.", options: [{ w: "Tulum", img: "c03-tulum.jpg" }, { w: "Chichén Itzá", img: "c03-chichen.jpg" }, { w: "the Atacama Desert", img: "c03-atacama.jpg" }], a: 1 },
      { say: "There are old ruins next to the sea. You can swim there.", options: [{ w: "Valparaíso", img: "c03-valparaiso.jpg" }, { w: "Rapa Nui", img: "c03-moai.jpg" }, { w: "Tulum", img: "c03-tulum.jpg" }], a: 2 },
    ] },
    friendCards: { type: "draw", label: "Friend card", cards: [
      { w: "Sofi loves swimming. She doesn't like cold water.", o: "1F3CA" },
      { w: "Leo loves hiking and camping.", o: "1F3D5" },
      { w: "Yuki loves trains and colorful streets.", o: "1F69E" },
      { w: "Amara loves flamingos and big skies.", o: "1F9A9" },
      { w: "Ana loves history and old places.", o: "1F3DB" },
      { w: "Lucas loves the night sky and the stars.", o: "1F30C" },
    ] },

    /* Extras */
    listenE: { type: "quiz", title: "Listen and point", items: [
      { say: "There is a ship.", options: [{ w: "a ship", o: "1F6A2" }, { w: "a train", o: "1F69E" }, { w: "a house", o: "1F3E0" }], a: 0 },
      { say: "There are many stars.", options: [{ w: "the sun", o: "2600" }, { w: "stars", o: "1F30C" }, { w: "the ocean", o: "1F30A" }], a: 1 },
      { say: "There are mountains.", options: [{ w: "a desert", o: "1F3DC" }, { w: "a beach", o: "1F3D6" }, { w: "mountains", o: "1F3D4" }], a: 2 },
      { say: "There is a big pyramid.", options: [{ w: "a pyramid", img: "c03-chichen.jpg" }, { w: "stone heads", o: "1F5FF" }, { w: "houses", o: "1F3D8" }], a: 0 },
      { say: "There are flamingos.", options: [{ w: "iguanas", o: "1F98E" }, { w: "flamingos", o: "1F9A9" }, { w: "guanacos", o: "1F999" }], a: 1 },
      { say: "My favorite place is the beach.", options: [{ w: "the park", o: "1F3DE" }, { w: "the desert", o: "1F3DC" }, { w: "the beach", o: "1F3D6" }], a: 2 },
    ] },
    placeBingo: { type: "bingo", title: "Place Bingo", items: [
      { w: "beach", o: "1F3D6" }, { w: "mountains", o: "1F3D4" }, { w: "desert", o: "1F3DC" }, { w: "ocean", o: "1F30A" },
      { w: "houses", o: "1F3D8" }, { w: "stars", o: "1F30C" }, { w: "ship", o: "1F6A2" }, { w: "volcano", o: "1F30B" },
      { w: "island", o: "1F3DD" }, { w: "palm trees", o: "1F334" }, { w: "park", o: "1F3DE" }, { w: "flamingos", o: "1F9A9" },
      { w: "iguanas", o: "1F98E" }, { w: "stone heads", o: "1F5FF" }, { w: "sun", o: "2600" }, { w: "train", o: "1F69E" },
    ] },
    readClues: { type: "quiz", title: "Read the clues", items: [
      { q: "There are big stone heads. Where is it?", options: [{ w: "Rapa Nui", img: "c03-moai.jpg" }, { w: "Tulum", img: "c03-tulum.jpg" }, { w: "Valparaíso", img: "c03-valparaiso.jpg" }], a: 0 },
      { q: "There are tall rock towers. There is a blue lake. Where is it?", options: [{ w: "the Atacama Desert", img: "c03-atacama.jpg" }, { w: "Torres del Paine", img: "c03-paine.jpg" }, { w: "Chichén Itzá", img: "c03-chichen.jpg" }], a: 1 },
      { q: "There are many colorful houses. There are many stairs. Where is it?", options: [{ w: "Valparaíso", img: "c03-valparaiso.jpg" }, { w: "Rapa Nui", img: "c03-moai.jpg" }, { w: "the Atacama Desert", img: "c03-atacama.jpg" }], a: 0 },
      { q: "There is sand. There is no water. It's very dry. Where is it?", options: [{ w: "Tulum", img: "c03-tulum.jpg" }, { w: "Torres del Paine", img: "c03-paine.jpg" }, { w: "the Atacama Desert", img: "c03-atacama.jpg" }], a: 2 },
      { q: "There is a white beach. There are old ruins. Where is it?", options: [{ w: "Chichén Itzá", img: "c03-chichen.jpg" }, { w: "Tulum", img: "c03-tulum.jpg" }, { w: "Valparaíso", img: "c03-valparaiso.jpg" }], a: 1 },
    ] },
    featureMemory: { type: "memory", pairs: [
      { w: "There are colorful houses.", img: "c03-valparaiso.jpg" },
      { w: "There are three rock towers.", img: "c03-paine.jpg" },
      { w: "There is a dry desert.", img: "c03-atacama.jpg" },
      { w: "There are big stone heads.", img: "c03-moai.jpg" },
      { w: "There is an old pyramid.", img: "c03-chichen.jpg" },
      { w: "There are ruins next to the sea.", img: "c03-tulum.jpg" },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["There is many houses.", "There are many houses.", "There have many houses."], a: 1 },
      { q: "Which sentence is correct?", options: ["Have a beach in Tulum.", "There are a beach in Tulum.", "There is a beach in Tulum."], a: 2 },
      { q: "Which sentence is correct?", options: ["My favorite place is Rapa Nui.", "My place favorite is Rapa Nui.", "My favorite is place Rapa Nui."], a: 0 },
      { q: "Which sentence is correct?", options: ["I recommend you to go to Tulum.", "I'd recommend Tulum because you can swim.", "I'd recommend go to Tulum."], a: 1 },
      { q: "Which sentence is correct?", options: ["Tulum is more hot than Torres del Paine.", "Tulum is hotter that Torres del Paine.", "Tulum is hotter than Torres del Paine."], a: 2 },
    ] },
    photoReveal: { type: "reveal", title: "Mystery place", items: [
      { w: "Valparaíso", img: "c03-valparaiso.jpg" }, { w: "Torres del Paine", img: "c03-paine.jpg" },
      { w: "the Atacama Desert", img: "c03-atacama.jpg" }, { w: "Rapa Nui", img: "c03-moai.jpg" },
      { w: "Chichén Itzá", img: "c03-chichen.jpg" }, { w: "Tulum", img: "c03-tulum.jpg" },
    ] },
    minuteWheel: { type: "wheel", title: "Talk for 30 seconds", items: [
      { w: "a beach you know", o: "1F3D6" }, { w: "a park in your city", o: "1F3DE" },
      { w: "a good place for ice cream", o: "1F368" }, { w: "a place for a birthday party", o: "1F382" },
      { w: "a place with animals", o: "1F98E" }, { w: "a place for a rainy day", o: "2614" },
      { w: "a place you'd like to visit", o: "2708" }, { w: "the best place in your city", o: "1F3D9" },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { o: "1F3D6", q: "One beach. You say…", options: ["There is a beach.", "There are a beach.", "There beach."], a: 0 },
      { o: "1F30C", q: "Many stars. You say…", options: ["There is many stars.", "There are many stars.", "Is many stars."], a: 1 },
      { q: "My ___ place is Tulum.", options: ["favorite", "favorites", "place"], a: 0 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "___ any iguanas in Tulum? Yes, there are.", options: ["Are there", "Is there", "There are"], a: 0 },
      { q: "I'd recommend Rapa Nui ___ you can swim.", options: ["because", "but", "than"], a: 0 },
      { q: "Tulum is ___ Torres del Paine.", options: ["hotter than", "more hot than", "hotter that"], a: 0 },
    ] },
  },

  guide: {
    prep: "Pide papel y lápices de colores, o imprime la plantilla de postal. Prepara en el chat los enlaces de las tarjetas. La postal del portal no se guarda: si quieren conservarla, que la impriman o la copien en papel.",
    phases: {
      boarding: "Muestra la foto de postales. Pregunta «What's your favorite place in your city?» y acepta respuestas cortas; devuélvelas en frase completa.",
      warmup: {
        explorers: "Mystery Picture: amplía y deja que adivinen con «I think it's…». Act the Place: modela cada gesto; luego di los lugares cada vez más rápido y ellos actúan y repiten la palabra («Postcard!» = todos congelados). Count and Say: cuentan en voz alta y dicen la frase completa con There is / There are; las respuestas están en la caja del profesor.",
        voyagers: "Odd One Out: eligen y explican con because. Is There a Volcano?: piensa en un lugar de la lista; preguntan con Is there…? / Are there…? y respondes solo con respuestas cortas hasta que adivinen; luego un alumno toma tu rol. Favorite Place For…: respuestas rápidas con because.",
      },
      focus: {
        explorers: "Muestra There is (un dedo) y There are (varios dedos) con los ejemplos, y luego My favorite place is… because… (máx. 3 minutos). Repiten el acento de las palabras a coro. Haz el quiz y el ordenar juntos: un niño elige y la clase dice si está bien.",
        voyagers: "Tres reglas cortas: There is / are con preguntas y respuestas cortas, comparativos (hotter than, more colorful than) y recomendar con because / so. Haz notar que «than» es suave. Ejercicios en voz alta; pide una razón en cada respuesta.",
      },
      explore: "Comparte las seis fotos. Primero señalan y dicen una palabra (beach, desert). Luego clasifican: ¿Chile o México? Pregunta «Which place is cold?» y «Where can you swim?».",
      prepare: "Modela el diálogo y marca con los dedos la diferencia entre «There is» (uno) y «There are» (varios). Practiquen a coro «My favorite place is…» y «I'd recommend it because…». Haz las preguntas de control.",
      practice: {
        explorers: "Muestra Torres del Paine y Rapa Nui. En parejas, cada uno dice una frase con There is / There are por foto. Rondas de 3 minutos; cambia quién parte.",
        voyagers: "Muestra Valparaíso y Atacama. En parejas comparan (hotter, bigger, more colorful) y cierran con «I'd recommend… because…».",
      },
      mission: {
        explorers: "Envía una tarjeta distinta a cada niño (A–D). Cada uno arma su postal con la foto de su lugar y dos frases, sin decir el nombre. La lee en voz alta; el equipo adivina mirando las cuatro fotos y hace una pregunta, que el niño responde con los datos de su tarjeta.",
        voyagers: "Grupos de cuatro: equipo Chile (tarjetas A y B) y equipo México (C y D). Cada niño conoce solo su parada: se preguntan, comparan y eligen una para recomendar. Antes de cada pitch, haz clic en «Who is the visitor?»: el otro equipo escucha con ese perfil y la tarjeta E, pregunta por un detalle y elige.",
      },
      share: "Algunos niños leen su postal o repiten su pitch con un detalle nuevo. La clase pregunta. Valida con una frase concreta: «Diste dos detalles y una razón con because».",
      close: "Retoma «There is / There are» y «I'd recommend… because…» sin nombrar errores. Cada uno marca en su pasaporte lo que logró hoy.",
    },
    watch: [
      "«There is many houses» → «There are many houses».",
      "«Have a beach» → «There is a beach».",
      "«My place favorite» → «My favorite place».",
      "«I recommend you to go» → «I'd recommend it because…».",
      "Pronunciación: desert /ˈdɛzərt/ (desierto) no es dessert /dɪˈzɜrt/ (postre).",
    ],
    noPortal: "Muestra las fotos en pantalla y envía por chat privado los datos de cada lugar. Los niños dibujan la postal en papel y la muestran a la cámara.",
    focusEs: [
      "There is / There are equivalen a «hay». Se usa is con una cosa (There is a beach) y are con varias (There are many stars). Errores típicos: «Have a beach» (calco de «hay») o «There is many houses». Reformula sin detener: «Yes! There ARE many houses».",
      "My favorite place is…: el adjetivo va antes del sustantivo (my favorite place, no «my place favorite»). I'd recommend… because… es la forma de recomendar con una razón; evita «I recommend you to go», que es un calco del español.",
      "Voyagers: preguntas Is there…? / Are there…? con respuestas cortas (Yes, there is / No, there aren't). Comparativos: hot → hotter (doble t), big → bigger, colorful → more colorful, good → better. So da un consejo: It's windy, so take a jacket.",
      "Pronunciación: desert (desierto, acento al inicio) no es dessert (postre, acento al final). Marca el acento con palmas y pide que lo repitan.",
    ],
    extras: "Place Bingo y Listen and Point sirven de cierre si sobran 10 minutos. El mini debate Beach or Mountains? es ideal para Voyagers que terminan antes; Freeze Frame Postcard recupera la energía de los Explorers.",
  },
});

/* Photo credits (Wikimedia Commons) */
SK.photo("c03-atacama.jpg", {"title":"Valle de la Luna, San Pedro de Atacama, Chile, 2016-02-01, DD 162","author":"Diego Delso","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Valle_de_la_Luna,_San_Pedro_de_Atacama,_Chile,_2016-02-01,_DD_162.JPG"});
SK.photo("c03-chichen.jpg", {"title":"Chichen Itza 3","author":"Daniel Schwen","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Chichen_Itza_3.jpg"});
SK.photo("c03-cover.jpg", {"title":"Dinan 21 Cartes postales 2007","author":"JLPC","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Dinan_21_Cartes_postales_2007.jpg"});
SK.photo("c03-moai.jpg", {"title":"Rapa Nui Moai (Easter Island)","author":"Docrgd","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Rapa_Nui_Moai_(Easter_Island).jpg"});
SK.photo("c03-paine.jpg", {"title":"Towers of Paine - Torres del Paine National Park 13","author":"Thomas Fuhrmann","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Towers_of_Paine_-_Torres_del_Paine_National_Park_13.jpg"});
SK.photo("c03-tulum.jpg", {"title":"Tulum - God of the Winds Temple 03","author":"Martin Falbisoner","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Tulum_-_God_of_the_Winds_Temple_03.JPG"});
SK.photo("c03-valparaiso.jpg", {"title":"Colorful Valparaiso houses","author":"Gabrielinfante92","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Colorful_Valparaiso_houses.jpg"});
