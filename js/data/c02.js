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

  practice: {
    explorers: { blocks: [
      { t: "steps", items: [
        "Look at the food and the prices.",
        "Buyer: I'd like…, please.",
        "Seller: Here you are. It's… pesos.",
        "Swap! The Seller is the Buyer now.",
      ] },
      { t: "items", items: [
        { w: "a mango", img: "c02-mango.jpg", note: "10 pesos" },
        { w: "corn", img: "c02-corn.jpg", note: "12 pesos" },
        { w: "a taco", img: "c02-tacos.jpg", note: "15 pesos" },
      ] },
      { t: "ask", lines: ["How much is it?"] },
      { t: "say", lines: ["I'd like…, please.", "It's … pesos."] },
      { t: "widget", id: "timer3" },
    ] },
    voyagers: { blocks: [
      { t: "steps", items: [
        "Work in pairs: Seller and Buyer.",
        "Buy two things. Ask the price of each one.",
        "Compare: Is it cheaper than…?",
        "Swap roles. Buy different food.",
      ] },
      { t: "items", items: [
        { w: "a mango", img: "c02-mango.jpg", note: "10 pesos" },
        { w: "a pineapple", o: "1F34D", note: "18 pesos" },
        { w: "a tamale", o: "1FAD4", note: "12 pesos" },
        { w: "a quesadilla", o: "1FAD3", note: "20 pesos" },
      ] },
      { t: "ask", lines: ["How much is it?", "Is the tamale cheaper than the quesadilla?"] },
      { t: "say", lines: ["I'd like…, please.", "Yes, it is. / No, it isn't. It's more expensive."] },
      { t: "widget", id: "timer3" },
    ] },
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
          { w: "Agua fresca · Stall B · 10 pesos", img: "c02-agua.jpg" },
          { w: "Churro · Stall B · 8 pesos", img: "c02-churros.jpg" },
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
          { w: "a mango", img: "c02-mango.jpg", note: "10 pesos" },
          { w: "a pineapple", o: "1F34D", note: "18 pesos" },
          { w: "an avocado", img: "c02-avocado.jpg", note: "8 pesos" },
          { w: "corn", img: "c02-corn.jpg", note: "12 pesos" },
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
          { w: "corn", img: "c02-corn.jpg" },
          { w: "an avocado", img: "c02-avocado.jpg" },
          { w: "a mango or a pineapple?", o: "1F96D", note: "Buy the cheaper one!" },
        ] },
        { t: "ask", lines: ["I'd like…, please.", "How much is it?", "Is the mango cheaper than the pineapple?"] },
        { t: "form", title: "My receipt", fields: ["1. ___ pesos", "2. ___ pesos", "3. ___ pesos", "Total: ___ pesos"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "c", role: "Seller 2", blocks: [
        { t: "text", text: "You sell hot food and drinks. Say the prices." },
        { t: "items", title: "My prices", items: [
          { w: "a taco", img: "c02-tacos.jpg", note: "15 pesos" },
          { w: "tortillas", img: "c02-tortillas.jpg", note: "10 pesos" },
          { w: "a tamale", o: "1FAD4", note: "12 pesos" },
          { w: "a quesadilla", o: "1FAD3", note: "18 pesos" },
          { w: "a churro", img: "c02-churros.jpg", note: "8 pesos" },
          { w: "an agua fresca", img: "c02-agua.jpg", note: "10 pesos" },
        ] },
        { t: "say", lines: ["Hello! Can I help you?", "Here you are. It's … pesos.", "Yes, it is. / No, it isn't."] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "d", role: "Buyer 2", blocks: [
        { t: "text", text: "You are at the food stall. Buy three things." },
        { t: "facts", rows: [["My budget", "50 pesos", "1FA99"]] },
        { t: "items", title: "My shopping list", items: [
          { w: "a tamale", o: "1FAD4" },
          { w: "an agua fresca", img: "c02-agua.jpg" },
          { w: "a churro or a quesadilla?", img: "c02-churros.jpg", note: "Buy the cheaper one!" },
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
          { w: "a taco (meat)", img: "c02-tacos.jpg", note: "18 pesos" },
          { w: "a quesadilla (cheese)", o: "1FAD3", note: "20 pesos" },
          { w: "a mango", img: "c02-mango.jpg", note: "10 pesos" },
          { w: "a watermelon slice", o: "1F349", note: "8 pesos" },
          { w: "an agua fresca", img: "c02-agua.jpg", note: "12 pesos" },
          { w: "a churro", img: "c02-churros.jpg", note: "10 pesos" },
        ] },
        { t: "say", lines: ["We have…", "It's … pesos.", "Yes, it is. / No, it isn't.", "Sorry, it's sold out."] },
        { t: "levelup", lines: ["Sell more: Would you like a drink too?", "Say why: Our mangoes are cheaper!"] },
        { t: "tip", text: "Don't show your card!" },
      ] },
      { id: "b", role: "Stall B", blocks: [
        { t: "text", text: "You sell food at Stall B. Answer the Buyers." },
        { t: "items", title: "Stall B · Prices", items: [
          { w: "a taco (meat)", img: "c02-tacos.jpg", note: "15 pesos" },
          { w: "a quesadilla (cheese)", o: "1FAD3", note: "22 pesos" },
          { w: "a tamale (cheese)", o: "1FAD4", note: "16 pesos" },
          { w: "a mango", img: "c02-mango.jpg", note: "12 pesos" },
          { w: "an agua fresca", img: "c02-agua.jpg", note: "10 pesos" },
          { w: "a churro", img: "c02-churros.jpg", note: "8 pesos" },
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
      { w: "SOLD OUT! No more churros at Stall B.", img: "c02-churros.jpg" },
      { w: "SOLD OUT! No more agua fresca at Stall B.", img: "c02-agua.jpg" },
      { w: "SOLD OUT! No more quesadillas at Stall A.", o: "1FAD3" },
      { w: "Good news! Mangoes are 6 pesos at Stall B today.", o: "1F96D" },
    ] },
  },

  guide: {
    prep: "Pide papel y lápiz, o imprime las monedas ficticias (sección Imprimir). Ten listos en el chat los enlaces de las tarjetas: A y B para la primera ronda; C y D para el cambio de rol.",
    phases: {
      boarding: "Muestra el puesto de frutas y pregunta «What's your favorite fruit?». Acepta una palabra («Mango!») y devuélvela en frase completa: «Your favorite fruit is mango».",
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
