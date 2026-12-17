/* Class 15 · Travel Expo · Module 5 Oceania (final fair, whole course) */
SK.mission({
  n: 15, module: 5,
  title: "Travel Expo",
  where: "Our trip around the world",
  goal: "Recommend a place from our trip and answer questions.",
  goalEs: "Recomendar un destino del curso y contestar preguntas.",
  language: ["Come to…", "You can…", "I'd go there because…", "What would you do there?"],
  cover: "c15-cover.jpg",

  boarding: {
    question: "We visited five continents! What was your favorite place?",
    frames: ["My favorite place was…", "I liked… because…", "I don't know. Maybe…"],
    img: "world-map.jpg",
  },

  explore: {
    blocks: [
      { t: "route", title: "Our trip", stops: [
        { w: "America", o: "1F30E", note: "Chile & Mexico" },
        { w: "Europe", o: "1F30D", note: "UK, France & Italy" },
        { w: "Africa", o: "1F30D", note: "Morocco & Kenya" },
        { w: "Asia", o: "1F30F", note: "Japan & South Korea" },
        { w: "Oceania", o: "1F30F", note: "Australia & New Zealand" },
      ] },
      { t: "photos", items: [
        { img: "m1-cover.jpg", caption: "America" },
        { img: "m2-cover.jpg", caption: "Europe" },
        { img: "m3-cover.jpg", caption: "Africa" },
      ] },
      { t: "photos", items: [
        { img: "m4-cover.jpg", caption: "Asia" },
        { img: "m5-cover.jpg", caption: "Oceania" },
      ] },
      { t: "photos", items: [
        { img: "c15-pyramid.jpg", caption: "Teotihuacan, Mexico" },
        { img: "c15-london.jpg", caption: "Tower Bridge, London, UK" },
        { img: "c15-giraffes.jpg", caption: "Maasai Mara, Kenya" },
      ] },
    ],
    prompts: [
      "Where is it?",
      "What can you do there?",
      "Which place is your favorite?",
      "What would you do there?",
    ],
  },

  prepare: {
    model: [
      ["A", "Hello! Come to Kenya!"],
      ["B", "What can I do there?"],
      ["A", "You can see giraffes and lions."],
      ["B", "What would you do there?"],
      ["A", "I'd go on a safari."],
      ["A", "I'd go there because I love animals."],
      ["B", "Cool! I'd like to go too."],
    ],
    words: [
      { w: "team", o: "1F465" }, { w: "visitor", o: "1F64B" }, { w: "question", o: "2753" },
      { w: "postcard", o: "1F4EE" }, { w: "pitch", o: "1F4E3" }, { w: "passport", o: "1F6C2" },
      { w: "America", o: "1F30E" }, { w: "Europe", o: "1F30D" }, { w: "Africa", o: "1F30D" },
      { w: "Asia", o: "1F30F" }, { w: "Oceania", o: "1F30F" },
    ],
    check: [
      "Does everyone in the team speak? (Yes!)",
      "What does the audience do? (Choose a stop and ask a question)",
      "Voyagers: How long is the pitch? (60 to 90 seconds)",
    ],
  },

  /* Warm-up: review games from the whole trip (Boarding phase) */
  warmup: {
    explorers: [
      { title: "Mystery Stop", kind: "game", mins: 5, how: "Look at the picture. Where is it? Say: I think it's…", blocks: [
        { t: "widget", id: "stopReveal" },
        { t: "say", lines: ["I think it's Japan!", "It's in Africa!"] },
      ] },
      { title: "Around the World Moves", kind: "moving", mins: 5, how: "Listen and do it! Then say the country.", blocks: [
        { t: "items", items: [
          { w: "Swim like a turtle.", o: "1F422", note: "Australia" },
          { w: "Walk like an elephant.", o: "1F418", note: "Kenya" },
          { w: "Jump like a kangaroo.", o: "1F998", note: "Australia" },
          { w: "Ski down the mountain.", o: "26F7", note: "New Zealand" },
          { w: "Ride a camel.", o: "1F42A", note: "Morocco" },
          { w: "Eat a big taco.", o: "1F32E", note: "Mexico" },
          { w: "Take a photo.", o: "1F4F8", note: "France" },
          { w: "Turn left! Turn right!", o: "2B05", note: "Rosebridge" },
        ] },
        { t: "say", lines: ["I'm swimming like a turtle!", "Australia!"] },
      ] },
      { title: "Spin and Invite", kind: "speaking", mins: 5, how: "Spin the wheel. Invite us: Come to…! You can…", blocks: [
        { t: "widget", id: "countryWheel" },
        { t: "say", lines: ["Come to Kenya! You can see lions.", "Come to Italy! You can eat pizza."] },
      ] },
    ],
    voyagers: [
      { title: "Where Are They?", kind: "listening", mins: 5, how: "Listen. Where are the travelers? Choose the place.", blocks: [
        { t: "widget", id: "whereQuiz" },
        { t: "say", lines: ["They're at a market in Mexico.", "I think they're in… because…"] },
      ] },
      { title: "Mystery Stop", kind: "game", mins: 5, how: "Guess the place. Then say one thing you can do there.", blocks: [
        { t: "widget", id: "stopReveal" },
        { t: "say", lines: ["It's… You can… there.", "I'd go there because…"] },
      ] },
      { title: "Three in Thirty", kind: "speaking", mins: 5, how: "Spin a topic. Say three things in 30 seconds!", blocks: [
        { t: "widget", id: "threeWheel" },
        { t: "widget", id: "timer30" },
        { t: "say", lines: ["Pizza, tacos and sushi!", "Lions, zebras and turtles!"] },
      ] },
    ],
  },

  /* Language Focus: the pitch language, review of the course (Get ready phase) */
  focus: {
    explorers: { blocks: [
      { t: "rule", title: "Come to… You can…", text: "Invite people to your place. Then say what they can do.",
        examples: ["**Come to** Kenya!", "**You can** see giraffes.", "**Come to** Mexico! **You can** eat tacos.", "**You can** swim with turtles."],
        es: "Come to + lugar = ¡Ven a…! (invitar). You can + verbo = puedes… Después de can el verbo va solo: You can see (no «You can to see»)." },
      { t: "rule", title: "I'd go there because…", text: "Say I'd go there. Then say why.",
        examples: ["**I'd go there because** I love animals.", "**I'd go there because** it's beautiful.", "What **would you do** there?", "**I'd** eat pizza!"],
        es: "I'd = I would (yo iría / yo haría). La razón va después de because: because I love animals. A la pregunta What would you do there? se responde con I'd + verbo." },
      { t: "pron", text: "I'd is short. Say it like one small word.", words: ["**I'd** go there.", "**I'd** see lions.", "**I'd** eat sushi.", "**I'd** swim with turtles."] },
      { t: "widget", id: "quizE" },
      { t: "widget", id: "orderE" },
    ] },
    voyagers: { blocks: [
      { t: "rule", title: "Recommending a place", text: "Invite, say what people can do, and give advice.",
        examples: ["**Come to** Morocco!", "**You can** visit the souk.", "**You should try** the tagine.", "**If you like** animals, **go to** Kenya."],
        es: "Repaso de las clases 12 y 15: Come to (invitar), You can (posibilidad), You should try (consejo) e If you like…, go to… (recomendar según los gustos del visitante)." },
      { t: "rule", title: "Imagining a trip: would", text: "would + a verb. I'd = I would.",
        examples: ["What **would you do** there?", "**I'd go** on a safari.", "**I'd go** there **because** I love animals.", "**Would you like** to come?"],
        es: "Would + verbo sin to para imaginar: What would you do? → I'd swim / I'd visit. En la pregunta, would va antes de you (no «What you would do?»)." },
      { t: "rule", title: "Comparing two places", text: "Short words: -er than. Long words: more… than.",
        examples: ["Kenya is **hotter than** New Zealand.", "Tokyo is **bigger than** Rome.", "The souk is **more colorful than** the museum.", "The train is **more expensive than** the bus."],
        es: "Palabras cortas: -er + than (hotter, bigger, colder). Palabras largas: more + adjetivo + than (more colorful, more expensive). Nunca las dos juntas: «more hotter» es incorrecto." },
      { t: "pron", text: "Sound excited! Say the big words strong.", words: ["Come to Mo**roc**co!", "It's **beau**tiful!", "You can see **li**ons!", "I'd **love** to go!"] },
      { t: "widget", id: "quizV" },
      { t: "widget", id: "orderV" },
    ] },
  },

  practice: {
    explorers: { blocks: [
      { t: "act", title: "Postcard Practice", kind: "speaking", mins: 8, how: "Make your postcard. Practice your idea in your team.", blocks: [
        { t: "steps", items: [
          "Choose one photo for your postcard.",
          "Each person chooses one idea.",
          "Practice in your team: Hello! Come to…",
          "Swap parts and practice again.",
        ] },
        { t: "widget", id: "postcard" },
        { t: "say", lines: ["Come to…!", "You can…", "I'd go there because…"] },
      ] },
      { t: "act", title: "You Can… Memory", kind: "game", mins: 6, how: "Say two cards, like A1 and B3. Find the picture and its sentence!", blocks: [
        { t: "widget", id: "canMemory" },
        { t: "say", lines: ["A2 and C1, please!", "You can eat tacos!"] },
      ] },
      { t: "act", title: "Trip Bingo", kind: "listening", mins: 8, how: "Open your bingo card. Listen and click.", blocks: [
        { t: "widget", id: "tripBingo" },
        { t: "say", lines: ["Bingo! I have tacos, lions and sushi."] },
      ] },
      { t: "act", title: "Answer the Visitor", kind: "speaking", mins: 6, how: "The teacher draws a question. Your team answers for your place.", blocks: [
        { t: "widget", id: "questions" },
        { t: "say", lines: ["Good question! You can…", "I'd… because…"] },
        { t: "tip", text: "One word is OK. Then say a sentence!" },
      ] },
    ] },
    voyagers: { blocks: [
      { t: "act", title: "Pitch Rehearsal", kind: "speaking", mins: 10, how: "Plan your pitch. Time it. Practice a short answer.", blocks: [
        { t: "steps", items: [
          "Plan your pitch with the five steps.",
          "Each person says one part.",
          "Time it: 60 to 90 seconds.",
          "Draw a question card. Practice a short answer.",
        ] },
        { t: "route", title: "Pitch in five steps", stops: [
          { w: "Hello!", o: "1F44B", note: "Say your team." },
          { w: "Come to…!", o: "1F4CD", note: "Show the photo." },
          { w: "You can…", o: "1F5FA", note: "Two things to do." },
          { w: "I'd go there because…", o: "1F4A1", note: "Your reason." },
          { w: "Any questions?", o: "1F64B", note: "Listen and answer." },
        ] },
        { t: "widget", id: "timer90" },
        { t: "widget", id: "questions" },
      ] },
      { t: "act", title: "Pitch Doctor", kind: "reading", mins: 5, how: "Which pitch line is better? Say why.", blocks: [
        { t: "widget", id: "pitchQuiz" },
        { t: "say", lines: ["This one is better because it has a reason.", "It says what you can do."] },
      ] },
      { t: "act", title: "Surprise Questions", kind: "speaking", mins: 6, how: "Spin a question. Answer in 20 seconds. No script!", blocks: [
        { t: "widget", id: "hotWheel" },
        { t: "say", lines: ["Good question! I think…", "You should… because…"] },
        { t: "tip", text: "Don't know? Say: That's a good question! Maybe…" },
      ] },
      { t: "act", title: "Compare and Choose", kind: "speaking", mins: 7, how: "Read the table. Compare two places. Then choose one.", blocks: [
        { t: "table", title: "Five stops", head: ["Place", "Weather", "You can…"], rows: [
          ["Kenya", "hot · 30°C", "go on a safari"],
          ["Japan", "warm · 22°C", "eat sushi, see Mount Fuji"],
          ["Italy", "sunny · 26°C", "eat pizza, see the Colosseum"],
          ["New Zealand", "cold · 8°C", "ski, see whales"],
          ["Morocco", "hot · 32°C", "ride a camel, visit the souk"],
        ] },
        { t: "ask", lines: ["Which place is hotter?", "Which place would you choose? Why?"] },
        { t: "say", lines: ["Morocco is hotter than Japan.", "I'd go to… because it's… than…"] },
      ] },
    ] },
  },

  /* Extra activities bank: review games from the whole course */
  extras: {
    explorers: [
      { title: "Charades: What Can You Do There?", kind: "moving", mins: 6, how: "Choose an action. Act it out. The class guesses!", es: "Mímica: un niño elige una acción sin decirla; la clase adivina con «You can…!» y dice el país.", blocks: [
        { t: "steps", items: ["Choose an action. Don't say it!", "Act it out for the camera.", "The class guesses: You can…!"] },
        { t: "items", items: [
          { w: "ski", o: "26F7" }, { w: "kayak", o: "1F6F6" }, { w: "eat sushi", o: "1F363" }, { w: "take a train", o: "1F686" },
          { w: "see whales", o: "1F433" }, { w: "ride a bike", o: "1F6B2" }, { w: "climb a mountain", o: "1F9D7" }, { w: "buy a lantern", img: "c07-lantern.jpg" },
        ] },
        { t: "say", lines: ["You can ski!", "Come to New Zealand!"] },
      ] },
      { title: "My Favorite Stop", kind: "drawing", mins: 8, how: "Draw your favorite stop. Show it and talk.", es: "Dibujan en papel su lugar favorito del curso y lo presentan a la cámara.", blocks: [
        { t: "draw", label: "My favorite stop" },
        { t: "say", lines: ["My favorite stop is…", "You can… there.", "I'd go there because…"] },
      ] },
      { title: "Where Can You…?", kind: "game", mins: 6, how: "Click a picture. Is it in Mexico, Kenya or Japan?", es: "Clasificar comidas, animales y lugares del curso por país.", blocks: [
        { t: "widget", id: "whereSort" },
        { t: "say", lines: ["You can see giraffes in Kenya.", "You can eat sushi in Japan."] },
      ] },
      { title: "Listen: Which Country?", kind: "listening", mins: 6, how: "Click Listen. Which country is it?", es: "Comprensión auditiva con Come to… / You can… y banderas.", blocks: [
        { t: "widget", id: "listenE" },
      ] },
      { title: "Remember the Trip", kind: "reading", mins: 6, how: "Do you remember our trip? Choose the answer.", es: "Repaso de datos de las clases anteriores (Francia, Marruecos, Kenia, Japón, Corea, Nueva Zelanda).", blocks: [
        { t: "widget", id: "tripQuiz" },
      ] },
      { title: "Guess My Stop", kind: "speaking", mins: 6, how: "Say two things about a place. Don't say its name!", es: "Un niño describe un lugar del curso sin nombrarlo; la clase adivina con Come to…!", blocks: [
        { t: "steps", items: ["Think of a place from our trip. Don't say it!", "Say two things: You can… It's…", "The class guesses: Come to…!"] },
        { t: "model", lines: [["A", "You can see giraffes. It's hot."], ["B", "Come to Kenya!"], ["A", "Yes! Your turn."]] },
        { t: "say", lines: ["You can… It's…"] },
      ] },
      { title: "Match the Phrase", kind: "game", mins: 5, how: "Click a picture. Then click its sentence.", es: "Una frase clave de cada módulo con su imagen.", blocks: [
        { t: "widget", id: "phraseMatch" },
      ] },
    ],
    voyagers: [
      { title: "Trip Bingo Challenge", kind: "listening", mins: 8, how: "Listen and click. Then say a sentence about it!", es: "Bingo del curso con reto: al marcar dicen una frase sobre el lugar.", blocks: [
        { t: "widget", id: "tripBingo" },
        { t: "say", lines: ["Tacos! You can eat tacos in Mexico.", "Bingo! I have…"] },
      ] },
      { title: "Two Truths and a Lie: Places", kind: "speaking", mins: 6, how: "Say three sentences. One is not true. Find it and fix it!", es: "Repaso de can / can't con los destinos del curso.", blocks: [
        { t: "model", lines: [
          ["A", "In Kenya, you can see lions."],
          ["A", "In Japan, you can eat sushi."],
          ["A", "In New Zealand, you can ride a camel."],
          ["B", "That's the lie! You can ride a camel in Morocco."],
        ] },
        { t: "say", lines: ["In…, you can…", "That's the lie! You can't… in…"] },
      ] },
      { title: "Error Hunt: The Whole Trip", kind: "reading", mins: 6, how: "Which sentence is correct?", es: "Errores típicos de todo el curso: can to, because is, would, comparativos.", blocks: [
        { t: "widget", id: "errorQuiz" },
      ] },
      { title: "Plan a Dream Trip", kind: "writing", mins: 10, how: "Write your dream trip. Then read it to a partner.", es: "Escritura breve que recicla first/then, should y would.", blocks: [
        { t: "form", title: "My dream trip", fields: ["First, I'd go to…", "Then, I'd go to…", "You can… there.", "You should take… because…", "I'd go there because…"] },
        { t: "say", lines: ["First, I'd go to Japan. Then, I'd go to Kenya.", "You should take… because…"] },
      ] },
      { title: "Sell It in 30 Seconds", kind: "speaking", mins: 6, how: "Spin a country. Sell it alone in 30 seconds!", es: "Mini pitch individual; la clase responde «I'd go!» o «Tell me more!».", blocks: [
        { t: "widget", id: "countryWheel" },
        { t: "widget", id: "timer30" },
        { t: "say", lines: ["Come to…! You can…", "I'd go there because…", "Class: I'd go! / Tell me more!"] },
      ] },
      { title: "Continent Sort", kind: "game", mins: 5, how: "Click a place. Is it in Europe, Africa or Asia? Say why.", es: "Clasificar fotos del curso por continente, con una razón.", blocks: [
        { t: "widget", id: "continentSort" },
        { t: "say", lines: ["Mount Fuji is in Asia because it's in Japan."] },
      ] },
      { title: "Find Someone Who…", kind: "speaking", mins: 8, how: "Ask your classmates. Write a name for each line.", es: "Preguntas con Would you…? y respuestas cortas Yes, I would / No, I wouldn't.", blocks: [
        { t: "table", head: ["Find someone who…", "Name"], rows: [
          ["would go to Japan.", ""], ["would like to ski.", ""], ["would try the tagine.", ""],
          ["would swim with turtles.", ""], ["would ride a camel.", ""],
        ] },
        { t: "ask", lines: ["Would you go to Japan?", "Would you like to ski?", "Why?"] },
        { t: "say", lines: ["Yes, I would. / No, I wouldn't.", "I'd go there because…"] },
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
      title: "Postcard Show",
      blocks: [
        { t: "steps", items: [
          "Teams of two or three. Show your postcard.",
          "Each person says one idea.",
          "The class chooses one stop.",
          "The class asks one question.",
          "Your team answers.",
        ] },
        { t: "route", title: "Our show", stops: [
          { w: "Hello! Come to…!", o: "1F44B" },
          { w: "You can…", o: "1F5FA" },
          { w: "I'd go there because…", o: "1F4A1" },
          { w: "Any questions?", o: "1F64B" },
        ] },
        { t: "widget", id: "questions" },
      ],
      cards: ["a", "b", "c", "d"],
      done: "Everyone in your team says one idea, and you answer one question.",
    },
    voyagers: {
      title: "Travel Expo Pitch",
      blocks: [
        { t: "steps", items: [
          "Teams of three. Each person has a part.",
          "Pitch your place: 60 to 90 seconds.",
          "Visitors ask one question. No script!",
          "Visitors listen to two teams.",
          "Visitors compare and choose: I'd go to… because…",
        ] },
        { t: "widget", id: "timer90" },
        { t: "widget", id: "questions" },
        { t: "tip", text: "Visitors: compare two pitches before you choose." },
      ],
      cards: ["a", "b", "c", "d"],
      done: "Your team pitches and answers a surprise question. Visitors choose with because.",
    },
  },

  levelUp: [
    "Compare two places: Kenya is hotter than New Zealand.",
    "Answer a surprise question with because.",
    "Ask a new question: Why? What else can I do?",
    "Ask for help: Can you repeat that, please?",
  ],

  share: {
    explorers: { blocks: [
      { t: "text", text: "Visitors: which stop do you choose?" },
      { t: "say", lines: ["I choose… because…", "I'd like to…"] },
      { t: "ask", lines: ["Team: What would you do there?"] },
    ] },
    voyagers: { blocks: [
      { t: "text", text: "Visitors: compare two pitches and choose one." },
      { t: "say", lines: ["Team… and Team… are good.", "I'd go to… because…"] },
      { t: "ask", lines: ["Class: Which pitch was very clear? Why?"] },
    ] },
  },

  close: {
    can: "I can recommend a place and answer a question.",
    recap: ["Come to…! You can…", "I'd go there because…"],
  },

  cards: {
    explorers: [
      { id: "a", role: "Presenter 1", blocks: [
        { t: "text", text: "Your part: start the show!" },
        { t: "say", lines: ["Hello! We're Team…", "Come to…!", "It's in…"] },
        { t: "widget", id: "postcard" },
        { t: "tip", text: "Show your postcard to the camera." },
      ] },
      { id: "b", role: "Presenter 2", blocks: [
        { t: "text", text: "Your part: say what you can do there." },
        { t: "say", lines: ["You can see…", "You can eat…", "You can…"] },
        { t: "words", items: [
          { w: "see animals", o: "1F992" }, { w: "eat", o: "1F37D" }, { w: "swim", o: "1F3CA" },
          { w: "visit", o: "1F3DB" }, { w: "buy", o: "1F6CD" }, { w: "take photos", o: "1F4F8" },
        ] },
        { t: "tip", text: "Point to the photo, then say your idea." },
      ] },
      { id: "c", role: "Presenter 3", blocks: [
        { t: "text", text: "Your part: say why. Then ask for questions." },
        { t: "say", lines: ["I'd go there because…", "Any questions?", "Good question! You can…"] },
        { t: "levelup", lines: ["Answer with because.", "Sorry, can you repeat that?"] },
      ] },
      { id: "d", role: "Visitor", blocks: [
        { t: "text", text: "Listen to the team. Then choose and ask." },
        { t: "ask", lines: ["What would you do there?", "What can I eat there?", "Is it hot or cold?"] },
        { t: "widget", id: "questions" },
        { t: "form", title: "My choice", fields: ["Place:", "One thing you can do:", "I choose it because…"] },
      ] },
    ],
    voyagers: [
      { id: "a", role: "Speaker 1 · Start", blocks: [
        { t: "text", text: "You start the pitch. About 20 seconds." },
        { t: "say", lines: ["Hello! We're Team…", "Do you like…? Then come to…!", "It's in… It's a city / an island / a park."] },
        { t: "tip", text: "Look at the camera. Smile!" },
        { t: "levelup", lines: ["Start with a question for the visitors."] },
      ] },
      { id: "b", role: "Speaker 2 · Things to do", blocks: [
        { t: "text", text: "You say what visitors can do. About 30 seconds." },
        { t: "say", lines: ["You can… You can also…", "There is… / There are…", "It's bigger / hotter than…"] },
        { t: "words", items: [
          { w: "see animals", o: "1F992" }, { w: "eat", o: "1F37D" }, { w: "swim", o: "1F3CA" },
          { w: "visit", o: "1F3DB" }, { w: "hike", o: "1F97E" }, { w: "take photos", o: "1F4F8" },
        ] },
        { t: "levelup", lines: ["Compare with another place: It's warmer than…"] },
      ] },
      { id: "c", role: "Speaker 3 · Reasons", blocks: [
        { t: "text", text: "You give the reason and answer questions." },
        { t: "say", lines: ["I'd go there because…", "Any questions?", "Good question! I think…", "Sorry, can you repeat that?"] },
        { t: "levelup", lines: ["Give two reasons: because… and…", "Ask the visitor: What would you do there?"] },
      ] },
      { id: "d", role: "Visitor", blocks: [
        { t: "text", text: "Listen to two pitches. Compare. Then choose." },
        { t: "ask", lines: ["What would you do there?", "Why should I go?", "What's the weather like?"] },
        { t: "widget", id: "questions" },
        { t: "form", title: "Compare two pitches", fields: ["Team 1, place:", "Team 1, one idea:", "Team 2, place:", "Team 2, one idea:", "I'd go to… because…"] },
        { t: "levelup", lines: ["Both are good, but… is better because…"] },
      ] },
    ],
  },

  print: [
    { title: "Pitch planner", blocks: [
      { t: "form", title: "Our pitch", fields: ["Hello! We're Team…", "Come to…! It's in…", "You can…", "You can also…", "I'd go there because…", "A question we can answer:"] },
    ] },
    { title: "Postcard", blocks: [
      { t: "draw", label: "Draw your place" },
      { t: "form", title: "Postcard", fields: ["Come to…!", "You can…", "I'd go there because…"] },
    ] },
    { title: "My passport: final page", blocks: [
      { t: "form", title: "Passport", fields: ["My name:", "My favorite stop:", "I can…", "My stamps: America · Europe · Africa · Asia · Oceania"] },
      { t: "draw", label: "Draw your five stamps" },
    ] },
  ],

  widgets: {
    postcard: { type: "postcard",
      photos: ["m1-cover.jpg", "m2-cover.jpg", "m3-cover.jpg", "m4-cover.jpg", "m5-cover.jpg",
        "c15-pyramid.jpg", "c15-london.jpg", "c15-giraffes.jpg", "c12-fuji.jpg", "c13-turtle.jpg", "c14-queenstown.jpg"],
      prompts: ["Come to…!", "You can…", "I'd go there because…"] },
    questions: { type: "draw", label: "Question card", cards: [
      { w: "What would you do there?", o: "1F914" },
      { w: "What can I eat there?", o: "1F37D" },
      { w: "What's the weather like?", o: "26C5" },
      { w: "What can I see there?", o: "1F440" },
      { w: "How do I get there?", o: "2708" },
      { w: "What do I need to pack?", o: "1F9F3" },
      { w: "Why should I go?", o: "2753" },
      { w: "Is it good for families?", o: "1F46A" },
    ] },
    timer90: { type: "timer", minutes: 1.5 },
    timer30: { type: "timer", minutes: 0.5 },

    /* Warm-up */
    stopReveal: { type: "reveal", title: "Mystery stop", items: [
      { w: "Easter Island, Chile", img: "c03-moai.jpg" },
      { w: "Tacos, Mexico", img: "c02-tacos.jpg" },
      { w: "Paris, France", img: "c04-eiffel.jpg" },
      { w: "Rome, Italy", img: "c06-cover.jpg" },
      { w: "Marrakech, Morocco", img: "c07-lantern.jpg" },
      { w: "Maasai Mara, Kenya", img: "c08-zebra.jpg" },
      { w: "Mount Fuji, Japan", img: "c12-fuji.jpg" },
      { w: "Seoul, South Korea", img: "c12-palace.jpg" },
      { w: "Great Barrier Reef, Australia", img: "c13-turtle.jpg" },
      { w: "Queenstown, New Zealand", img: "c14-queenstown.jpg" },
    ] },
    countryWheel: { type: "wheel", title: "Spin a country", items: [
      { w: "Chile", o: "1F1E8-1F1F1" }, { w: "Mexico", o: "1F1F2-1F1FD" }, { w: "the UK", o: "1F1EC-1F1E7" },
      { w: "France", o: "1F1EB-1F1F7" }, { w: "Italy", o: "1F1EE-1F1F9" }, { w: "Morocco", o: "1F1F2-1F1E6" },
      { w: "Kenya", o: "1F1F0-1F1EA" }, { w: "Japan", o: "1F1EF-1F1F5" }, { w: "South Korea", o: "1F1F0-1F1F7" },
      { w: "Australia", o: "1F1E6-1F1FA" }, { w: "New Zealand", o: "1F1F3-1F1FF" },
    ] },
    whereQuiz: { type: "quiz", title: "Where are they?", items: [
      { say: "How much is the mango? It's ten pesos.", options: [{ w: "a market in Mexico", o: "1F1F2-1F1FD" }, { w: "a train station in London", o: "1F1EC-1F1E7" }, { w: "a reef in Australia", o: "1F1E6-1F1FA" }], a: 0 },
      { say: "A ticket to Paris, please. What time does it leave?", options: [{ w: "a reef in Australia", o: "1F1E6-1F1FA" }, { w: "a train station in London", o: "1F1EC-1F1E7" }, { w: "the subway in Seoul", o: "1F1F0-1F1F7" }], a: 1 },
      { say: "I'm looking for a rug. It's red and blue. It's made of wool.", options: [{ w: "a safari in Kenya", o: "1F1F0-1F1EA" }, { w: "a bento shop in Japan", o: "1F1EF-1F1F5" }, { w: "a market in Morocco", o: "1F1F2-1F1E6" }], a: 2 },
      { say: "It lives in the savanna. It can run very fast.", options: [{ w: "a safari in Kenya", o: "1F1F0-1F1EA" }, { w: "a beach in New Zealand", o: "1F1F3-1F1FF" }, { w: "a city in Italy", o: "1F1EE-1F1F9" }], a: 0 },
      { say: "Excuse me. Can I eat on the subway? No, you can't.", options: [{ w: "a market in Mexico", o: "1F1F2-1F1FD" }, { w: "the subway in Seoul", o: "1F1F0-1F1F7" }, { w: "a mountain in Chile", o: "1F1E8-1F1F1" }], a: 1 },
      { say: "I can see a turtle. It's between the coral and the shark.", options: [{ w: "a park in Rome", o: "1F1EE-1F1F9" }, { w: "a market in Morocco", o: "1F1F2-1F1E6" }, { w: "a reef in Australia", o: "1F1E6-1F1FA" }], a: 2 },
    ] },
    threeWheel: { type: "wheel", title: "Three in thirty", items: [
      { w: "Three foods from our trip", o: "1F37D" }, { w: "Three animals from our trip", o: "1F992" },
      { w: "Three countries we visited", o: "1F5FA" }, { w: "Three things in your bag", o: "1F9F3" },
      { w: "Three places in a city", o: "1F3D9" }, { w: "Three kinds of weather", o: "26C5" },
      { w: "Three things at a market", o: "1F6CD" }, { w: "Three ways to travel", o: "2708" },
    ] },

    /* Language Focus checks */
    quizE: { type: "quiz", title: "Quick check", items: [
      { o: "1F1EE-1F1F9", q: "Come to Italy! You can…", options: [{ w: "eat pizza", o: "1F355" }, { w: "see kangaroos", o: "1F998" }, { w: "ski", o: "26F7" }], a: 0 },
      { o: "1F1F0-1F1EA", q: "Come to Kenya! You can…", options: [{ w: "eat sushi", o: "1F363" }, { w: "see giraffes", o: "1F992" }, { w: "take a train", o: "1F686" }], a: 1 },
      { q: "What would you do there?", options: ["I'm from Chile.", "Yes, I do.", "I'd swim with turtles."], a: 2 },
      { q: "Choose the right one.", options: ["You can see lions.", "You can to see lions.", "You see can lions."], a: 0 },
      { q: "I'd go there ___ I love animals.", options: ["and", "because", "to"], a: 1 },
    ] },
    orderE: { type: "order", title: "Make the sentence", items: [
      "Come to Kenya!",
      "You can see lions.",
      "You can eat tacos in Mexico.",
      "What would you do there?",
      "I'd go there because it's beautiful.",
    ] },
    quizV: { type: "quiz", title: "Quick check", items: [
      { q: "What ___ you do there?", options: ["would", "are", "is"], a: 0 },
      { q: "If you like animals, ___ to Kenya.", options: ["going", "go", "goes"], a: 1 },
      { q: "Kenya is ___ New Zealand.", options: ["more hot than", "hot than", "hotter than"], a: 2 },
      { q: "The souk is ___ the museum.", options: ["more colorful than", "colorfuller than", "more colorful that"], a: 0 },
      { q: "You should ___ the tagine.", options: ["to try", "try", "trying"], a: 1 },
    ] },
    orderV: { type: "order", title: "Make the sentence", items: [
      "If you like animals, go to Kenya.",
      "You should try the tagine in Morocco.",
      "I'd go there because it's warmer than London.",
      "Which place would you choose?",
      "Kenya is hotter than New Zealand.",
    ] },

    /* Practice */
    canMemory: { type: "memory", pairs: [
      { w: "You can eat tacos.", o: "1F32E" }, { w: "You can see giraffes.", o: "1F992" },
      { w: "You can eat pizza.", o: "1F355" }, { w: "You can take a train.", o: "1F686" },
      { w: "You can swim with turtles.", o: "1F422" }, { w: "You can ski.", o: "26F7" },
    ] },
    tripBingo: { type: "bingo", title: "Trip Bingo", items: [
      { w: "passport", o: "1F6C2" }, { w: "tacos", o: "1F32E" }, { w: "mango", o: "1F96D" }, { w: "train", o: "1F686" },
      { w: "pizza", o: "1F355" }, { w: "ice cream", o: "1F368" }, { w: "lantern", img: "c07-lantern.jpg" }, { w: "camel", o: "1F42A" },
      { w: "lion", o: "1F981" }, { w: "giraffe", o: "1F992" }, { w: "sushi", o: "1F363" }, { w: "bento box", o: "1F371" },
      { w: "turtle", o: "1F422" }, { w: "kangaroo", o: "1F998" }, { w: "jacket", o: "1F9E5" }, { w: "umbrella", o: "2602" },
    ] },
    pitchQuiz: { type: "quiz", title: "Pitch doctor", items: [
      { q: "Which start is better?", options: ["Queenstown. It's good.", "Hello! We're Team Kiwi. Do you like snow? Come to Queenstown!"], a: 1 },
      { q: "Which line says what you can do?", options: ["You can see whales and kayak at the beach.", "New Zealand is a country."], a: 0 },
      { q: "Which reason is better?", options: ["I'd go there because it's nice.", "I'd go there because the water is warm and you can see turtles."], a: 1 },
      { q: "A visitor asks: What can I eat there? The best answer is…", options: ["Yes.", "Morocco is in Africa.", "You should try the tagine. It's delicious!"], a: 2 },
      { q: "You don't understand the question. You say…", options: ["Sorry, can you repeat that, please?", "Next question!", "I don't know. Bye!"], a: 0 },
      { q: "Which comparison is correct?", options: ["The beach is more warm than the mountains.", "The beach is warmer than the mountains."], a: 1 },
    ] },
    hotWheel: { type: "wheel", title: "Surprise question", items: [
      { w: "What's the weather like there?", o: "26C5" }, { w: "How much is the food?", o: "1FA99" },
      { w: "How do I get there?", o: "2708" }, { w: "What should I pack?", o: "1F9F3" },
      { w: "What animals can I see?", o: "1F992" }, { w: "What time does the museum open?", o: "1F3DB" },
      { w: "Where can I buy souvenirs?", o: "1F6CD" }, { w: "What can't I do there?", o: "1F6AB" },
      { w: "Why is it better than Paris?", o: "1F914" },
    ] },

    /* Extras */
    whereSort: { type: "sort", groups: [{ w: "Mexico", o: "1F1F2-1F1FD" }, { w: "Kenya", o: "1F1F0-1F1EA" }, { w: "Japan", o: "1F1EF-1F1F5" }], items: [
      { w: "tacos", o: "1F32E", g: 0 }, { w: "mango", o: "1F96D", g: 0 }, { w: "pyramid", img: "c15-pyramid.jpg", g: 0 },
      { w: "giraffe", o: "1F992", g: 1 }, { w: "lion", o: "1F981", g: 1 }, { w: "zebra", o: "1F993", g: 1 },
      { w: "sushi", o: "1F363", g: 2 }, { w: "bento box", o: "1F371", g: 2 }, { w: "Mount Fuji", o: "1F5FB", g: 2 },
    ] },
    listenE: { type: "quiz", title: "Listen: which country?", items: [
      { say: "Come to Australia! You can see kangaroos.", options: [{ w: "Australia", o: "1F1E6-1F1FA" }, { w: "Kenya", o: "1F1F0-1F1EA" }, { w: "Italy", o: "1F1EE-1F1F9" }], a: 0 },
      { say: "Come to Italy! You can eat pizza.", options: [{ w: "Japan", o: "1F1EF-1F1F5" }, { w: "Italy", o: "1F1EE-1F1F9" }, { w: "Chile", o: "1F1E8-1F1F1" }], a: 1 },
      { say: "Come to Japan! You can eat sushi.", options: [{ w: "Mexico", o: "1F1F2-1F1FD" }, { w: "Morocco", o: "1F1F2-1F1E6" }, { w: "Japan", o: "1F1EF-1F1F5" }], a: 2 },
      { say: "Come to Kenya! You can see lions.", options: [{ w: "Kenya", o: "1F1F0-1F1EA" }, { w: "New Zealand", o: "1F1F3-1F1FF" }, { w: "the UK", o: "1F1EC-1F1E7" }], a: 0 },
      { say: "Come to Mexico! You can eat tacos.", options: [{ w: "France", o: "1F1EB-1F1F7" }, { w: "Mexico", o: "1F1F2-1F1FD" }, { w: "South Korea", o: "1F1F0-1F1F7" }], a: 1 },
      { say: "Come to New Zealand! You can see whales.", options: [{ w: "Chile", o: "1F1E8-1F1F1" }, { w: "Kenya", o: "1F1F0-1F1EA" }, { w: "New Zealand", o: "1F1F3-1F1FF" }], a: 2 },
    ] },
    tripQuiz: { type: "quiz", title: "Remember the trip", items: [
      { img: "c04-eiffel.jpg", q: "Where is it?", options: [{ w: "France", o: "1F1EB-1F1F7" }, { w: "Japan", o: "1F1EF-1F1F5" }, { w: "Kenya", o: "1F1F0-1F1EA" }], a: 0 },
      { img: "c07-rug.jpg", q: "At the market in Morocco, the rug is made of…", options: ["glass", "wool", "metal"], a: 1 },
      { img: "c08-zebra.jpg", q: "Where does the zebra live?", options: ["in the ocean", "in the snow", "in the savanna"], a: 2 },
      { img: "c10-cover.jpg", q: "What's in a bento box?", options: [{ w: "rice", o: "1F35A" }, { w: "pizza", o: "1F355" }, { w: "tacos", o: "1F32E" }], a: 0 },
      { q: "Can you eat on the subway in Seoul?", options: ["Yes, you can.", "No, you can't.", "Yes, I do."], a: 1 },
      { img: "c14-queenstown.jpg", q: "It's snowy in Queenstown. We need…", options: [{ w: "shorts", o: "1FA73" }, { w: "a swimsuit", o: "1FA71" }, { w: "gloves", o: "1F9E4" }], a: 2 },
    ] },
    phraseMatch: { type: "match", pairs: [
      { o: "1F3AB", w: "A ticket to Paris, please." },
      { o: "1F96D", w: "How much is the mango?" },
      { o: "1F992", w: "It lives in the savanna." },
      { o: "1F9E3", w: "We need a scarf. It's windy." },
      { o: "1F5FA", w: "Turn left. Go straight." },
      { o: "1F371", w: "I'd like some rice, please." },
    ] },
    errorQuiz: { type: "quiz", title: "Error hunt", items: [
      { q: "Which sentence is correct?", options: ["You can to see lions in Kenya.", "You can see lions in Kenya.", "You can seeing lions in Kenya."], a: 1 },
      { q: "Which sentence is correct?", options: ["I'd go there because it's beautiful.", "I'd go there because is beautiful.", "I'd go there because beautiful."], a: 0 },
      { q: "Which question is correct?", options: ["What you would do there?", "What would do you there?", "What would you do there?"], a: 2 },
      { q: "Which sentence is correct?", options: ["Morocco is more hot than London.", "Morocco is hotter than London.", "Morocco is hotter that London."], a: 1 },
      { q: "Which sentence is correct?", options: ["I'm from Chile.", "I'm from Chilean.", "I from Chile."], a: 0 },
      { q: "Which sentence is correct?", options: ["We need take a jacket.", "We needs a jacket.", "We need a jacket."], a: 2 },
    ] },
    continentSort: { type: "sort", groups: [{ w: "Europe", o: "1F30D" }, { w: "Africa", o: "1F30D" }, { w: "Asia", o: "1F30F" }], items: [
      { w: "Paris", img: "c04-eiffel.jpg", g: 0 }, { w: "Rome", img: "c06-cover.jpg", g: 0 }, { w: "London", img: "c15-london.jpg", g: 0 },
      { w: "Marrakech", img: "c07-souk.jpg", g: 1 }, { w: "Maasai Mara", img: "c15-giraffes.jpg", g: 1 }, { w: "the Sahara Desert", img: "c09-camels.jpg", g: 1 },
      { w: "Mount Fuji", img: "c12-fuji.jpg", g: 2 }, { w: "Seoul", img: "c12-palace.jpg", g: 2 }, { w: "Nara Park", img: "c12-deer.jpg", g: 2 },
    ] },

    /* Exit tickets */
    exitE: { type: "quiz", title: "Exit ticket", items: [
      { q: "Your friend asks: What would you do there? You say…", options: ["I'd see the lions.", "I'm from Chile.", "Yes, I do."], a: 0 },
      { o: "1F1F2-1F1FD", q: "Come to Mexico! You can…", options: [{ w: "see penguins", o: "1F427" }, { w: "eat tacos", o: "1F32E" }, { w: "ski", o: "26F7" }], a: 1 },
      { q: "I'd go to Japan ___ I love sushi.", options: ["and", "to", "because"], a: 2 },
    ] },
    exitV: { type: "quiz", title: "Exit ticket", items: [
      { q: "Choose the right question.", options: ["What would you do there?", "What you would do there?", "What would do you there?"], a: 0 },
      { q: "If you like the beach, ___ to Australia.", options: ["going", "go", "goes"], a: 1 },
      { q: "Morocco is ___ New Zealand.", options: ["more hot than", "hotter that", "hotter than"], a: 2 },
    ] },
  },

  guide: {
    prep: "En la clase 14 pide que cada equipo elija un destino del curso. Ten el pasaporte impreso o pide que lo dibujen en una hoja. Arma los equipos antes (2 o 3 niños en Explorers, 3 en Voyagers) y prepara los enlaces de las tarjetas en el chat.",
    phases: {
      boarding: "Muestra el mapa del mundo y recorre la ruta de los cinco módulos. Pregunta «What was your favorite place?» y acepta una palabra; devuélvela en frase completa («Your favorite place was Kenya!»).",
      warmup: {
        explorers: "Mystery Stop: amplía la foto y que adivinen el país; acepta una palabra y devuélvela en frase («Yes! It's Japan!»). Around the World Moves: dices la acción, todos la hacen frente a la cámara y luego dicen el país. Spin and Invite: gira la ruleta y un niño invita con «Come to…! You can…».",
        voyagers: "Where Are They?: reproduce cada frase y que digan dónde están; es un repaso de todo el curso (mercado, tren, souk, safari, metro, arrecife). Mystery Stop con una frase extra («You can…»). Three in Thirty: un voluntario por tema, 30 segundos; la clase ayuda si se bloquea.",
      },
      focus: {
        explorers: "Repasa las dos estructuras del pitch con los ejemplos en pantalla (3 minutos) y practica «I'd» a coro. Haz el quiz juntos y luego ordenen las frases; las frases ordenadas sirven de guion para la postal.",
        voyagers: "Tres reglas de repaso: recomendar (Come to / You can / You should try / If you like…), would para imaginar y comparativos para que los visitantes comparen. Practica la entonación «con entusiasmo» para el pitch. Quiz y frases ordenadas en voz alta.",
      },
      explore: "Galería: muestra las portadas de los módulos y las fotos extra. En cada una pregunta «Where is it?» y «What can you do there?». Al final cada equipo elige su destino.",
      prepare: "Presenta la estructura del pitch y modela el diálogo. Practica a coro «Come to…!», «You can…» y «I'd go there because…». Haz las preguntas de control.",
      practice: {
        explorers: "Cada equipo arma su postal (en el portal o en papel) y ensaya: cada niño dice una idea. Recorre los equipos y ofrece el modelo si alguien se bloquea; puede leer de la postal. Después: You Can… Memory, Trip Bingo (pega en el chat el enlace del cartón) y Answer the Visitor (sacas una pregunta y cada equipo responde por su lugar).",
        voyagers: "Cada equipo planifica el pitch con la plantilla y lo cronometra (60–90 s). Saca una tarjeta de pregunta y que ensayen una respuesta corta sin guion. Después: Pitch Doctor (eligen la mejor frase y dicen por qué), Surprise Questions con la ruleta y Compare and Choose con la tabla, que prepara a los visitantes para comparar.",
      },
      mission: {
        explorers: "Cada equipo presenta su postal en la sala principal. Cada niño dice al menos una idea con apoyo. La audiencia elige una parada (pueden votar con la mano) y hace una pregunta con la tarjeta de preguntas.",
        voyagers: "Feria por turnos: cada equipo hace su pitch de 60–90 s y responde una pregunta sin guion. Los visitantes escuchan dos pitches y comparan antes de elegir con «because». Rota los roles de presentador y visitante.",
      },
      share: "Cada visitante dice qué destino elige y por qué. Valida con frases concretas: «Presentaste tu parada y respondiste una pregunta real». Si alguien no logró responder, dale una segunda oportunidad con una pregunta más simple.",
      close: "Cierre del curso: cada uno completa a mano la última página del pasaporte y marca el sello Embajador del Viaje. Pide que digan su lugar favorito con «I'd go to… because…» y celebra el recorrido.",
    },
    watch: [
      "«Come to visit Mexico» ✓, pero «Come to Mexico!» es más simple.",
      "«You can to see…» → «You can see…».",
      "«I'd go there because is beautiful» → «…because it's beautiful».",
      "«What you would do there?» → «What would you do there?».",
      "Respuestas de una palabra en la ronda de preguntas: anima a agregar «because…».",
    ],
    noPortal: "Muestra las fotos de los destinos en una diapositiva y que cada equipo dibuje su postal en papel. Las preguntas de la audiencia pueden ir escritas en el chat. El pasaporte se completa a mano.",
    focusEs: [
      "Esta clase no introduce estructuras nuevas: reúne las del curso para recomendar un lugar. Come to… invita, You can… dice qué se puede hacer, I'd go there because… da la razón y What would you do there? es la pregunta del público.",
      "Explorers: trabaja con bloques fijos (Come to Kenya! / You can see… / I'd go there because…). I'd es la forma corta de I would; basta con que lo digan como una sola palabra, sin explicar la gramática.",
      "Voyagers: would + verbo sin to para imaginar (I'd go, I'd visit). Para comparar: -er than en palabras cortas (hotter, bigger) y more… than en las largas (more colorful). Nunca «more hotter».",
      "Errores típicos: «You can to see» → «You can see»; «because is beautiful» → «because it's beautiful»; «What you would do?» → «What would you do?». Corrige repitiendo la frase bien y sigue: «Yes! You can see lions!».",
    ],
    extras: "Al ser la última clase, el banco sirve como repaso general del curso: elige los juegos de los módulos que más les gustaron (Trip Bingo, Where Can You…?, Continent Sort, Match the Phrase).",
  },
});

/* Photo credits (Wikimedia Commons). Module covers m1–m5 are credited in the shared files. */
SK.photo("c15-cover.jpg", {"title":"The Blue Marble (The Earth seen from Apollo 17)","author":"NASA/Apollo 17 crew; taken by either Harrison Schmitt or Ron Evans","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg"});
SK.photo("c15-pyramid.jpg", {"title":"Pyramid of the Sun, Teotihuacan, from path to parking lot","author":"Daniel Case","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Pyramid_of_the_Sun,_Teotihuacan,_from_path_to_parking_lot.jpg"});
SK.photo("c15-london.jpg", {"title":"Tower Bridge London Feb 2006","author":"Diliff","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Tower_Bridge_London_Feb_2006.jpg"});
SK.photo("c15-giraffes.jpg", {"title":"Three giraffes in Maasai Mara, Kenya","author":"Renvoy","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Three_giraffes_in_Maasai_Mara,_Kenya.jpg"});
