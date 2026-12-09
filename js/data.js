/* =========================================================
   TIME TRAVELERS · Summer Kids 2027 · TRONWELL
   DATA FILE: edit this file to change content.
   American English throughout (color, favorite, pants, flashlight…).
   Vocabulary item fields:
     w  = English word (what is said and written)
     e  = emoji (rendered with Twemoji images, with a native emoji fallback)
     t  = text glyph instead of an emoji (numbers, letters)
     c  = color swatch (hex) instead of an emoji
     p  = preposition diagram (in, on, under, next to, behind, between)
   Session fields:
     goals  = "I can…" statements for the kids (simple English, with an example)
     phrases= key phrases from the program (questions followed by their answers)
     frame  = sentence frame for Captains in the Speaking Wheel (___ = the word on the wheel);
              Juniors just say the word.
   ========================================================= */

const PROGRAM = {
  title: "Time Travelers",
  subtitle: "Summer Kids 2027 · TRONWELL",
  schedule: "Lunes y miércoles · 17:00–19:00 · Google Meet",
  start: "2027-01-06",
};

const MISSIONS = [
  { id: 1, name: "Dinosaur Valley", era: "66 million years ago", photo: "assets/img/m1.jpg",
    c1: "#2D6A4F", c2: "#95D5B2", acc: "#E85D04", sessions: [1, 2, 3] },
  { id: 2, name: "Ancient Egypt", era: "2500 BC", photo: "assets/img/m2.jpg",
    c1: "#8A6D12", c2: "#F4E3B1", acc: "#0077B6", sessions: [4, 5, 6] },
  { id: 3, name: "Medieval Castle", era: "AD 1250", photo: "assets/img/m3.jpg",
    c1: "#5A189A", c2: "#E0D4F5", acc: "#D00000", sessions: [7, 8, 9] },
  { id: 4, name: "Pirate Seas", era: "AD 1700", photo: "assets/img/m4.jpg",
    c1: "#0077B6", c2: "#CAF0F8", acc: "#F4A261", sessions: [10, 11, 12] },
  { id: 5, name: "Future City", era: "AD 3000", photo: "assets/img/m5.jpg",
    c1: "#3A0CA3", c2: "#E0FBFC", acc: "#00F5D4", sessions: [13, 14, 15] },
];

const NUMBERS = ["one","two","three","four","five","six","seven","eight","nine","ten",
  "eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"]
  .map((w, i) => ({ w, t: String(i + 1) }));

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(l => ({ w: l, t: l }));

const SESSIONS = [
  { n: 1, m: 1, date: "Wed, Jan 6", title: "The Broken Machine", crystal: "Dawn Crystal", color: "#FFB703", star: false,
    story: "The Chrono-Machine is broken! The 15 energy crystals are lost in time. First stop: Dinosaur Valley. Say hello to your team and count the dinosaur eggs.",
    goals: ["say hello and goodbye", "say my name and my age: I'm nine years old.", "count from 1 to 20"],
    phrases: ["Hello! What's your name?", "My name is Ana.", "I'm Tomás.", "How old are you?", "I'm nine years old.", "Nice to meet you!", "Goodbye! See you on Monday!"],
    frame: "Hello! My name is ___. I'm ___ years old.",
    vocab: [{w:"hello",e:"👋"},{w:"hi",e:"🙋"},{w:"goodbye",e:"🚶"},{w:"name",e:"🏷️"},{w:"friend",e:"🧑‍🤝‍🧑"},{w:"team",e:"👥"}],
    extraVocab: NUMBERS,
    extra: { title: "Summer Camp", prompt: "Choose your team name and secret greeting!", items: ["Speak English!", "Help your team!", "Have fun!", "Team Tick ⚡", "Team Tock ⏳"] } },

  { n: 2, m: 1, date: "Mon, Jan 11", title: "Colorful Dinosaurs", crystal: "Leaf Crystal", color: "#52B788", star: false,
    story: "The portal changed the colors of the dinosaurs! Describe each dinosaur and help a baby dino find its family.",
    goals: ["name 10 colors", "say big and small", "describe a dinosaur: It's a big green dinosaur."],
    phrases: ["What color is it?", "It's green.", "It's a big green dinosaur.", "It's a small red dinosaur.", "Show me something red!"],
    frame: "It's a big ___ dinosaur.",
    vocab: [{w:"red",c:"#E53935"},{w:"blue",c:"#1E88E5"},{w:"green",c:"#43A047"},{w:"yellow",c:"#FDD835"},{w:"orange",c:"#FB8C00"},
            {w:"purple",c:"#8E24AA"},{w:"pink",c:"#F48FB1"},{w:"brown",c:"#795548"},{w:"black",c:"#212121"},{w:"white",c:"#FFFFFF"},
            {w:"big",e:"🐘"},{w:"small",e:"🐭"},{w:"dinosaur",e:"🦕"}],
    extra: { title: "All About Me", prompt: "Answer fast!", items: ["My favorite color is…", "My favorite number is…", "My favorite animal is…", "My favorite food is…"] } },

  { n: 3, m: 1, date: "Wed, Jan 13", title: "Escape the Volcano", crystal: "Lava Crystal", color: "#E85D04", star: true,
    story: "The volcano is waking up! Cross the lava river. Every stone needs a correct answer in English.",
    goals: ["name parts of an animal: tail, wings, teeth…", "describe an animal: It has a long tail.", "ask: Does it have wings?"],
    phrases: ["It has a long tail.", "It has big teeth.", "Does it have wings?", "Yes, it does.", "No, it doesn't."],
    frame: "It has ___. / Does it have ___?",
    vocab: [{w:"tail",e:"🐒"},{w:"teeth",e:"🦷"},{w:"wings",e:"🪽"},{w:"claws",e:"🦀"},{w:"legs",e:"🦵"},{w:"long neck",e:"🦒"},
            {w:"horns",e:"🦏"},{w:"eyes",e:"👀"},{w:"sharp",e:"✏️"},{w:"long",e:"📏"},{w:"short",e:"🤏"}],
    extra: { title: "Beach Day", prompt: "I'm going to the beach. In my bag I have…", items: [{w:"sunglasses",e:"🕶️"},{w:"a ball",e:"🏐"},{w:"a hat",e:"👒"},{w:"water",e:"💧"},{w:"a sandwich",e:"🥪"},{w:"a bucket",e:"🪣"}] } },

  { n: 4, m: 2, date: "Mon, Jan 18", title: "Secret Hieroglyphs", crystal: "Sand Crystal", color: "#E9C46A", star: false,
    story: "There are secret messages on the temple walls. Use the Hieroglyph Code to spell and read them.",
    goals: ["say the alphabet", "spell words: C-A-T", "ask: How do you spell it?"],
    phrases: ["How do you spell it?", "C-A-T.", "Can you repeat, please?", "What does it say?", "It says cat."],
    frame: "How do you spell ___? Spell it letter by letter!",
    vocab: [{w:"pyramid",e:"🔺"},{w:"cat",e:"🐈"},{w:"sun",e:"☀️"},{w:"river",e:"🏞️"},{w:"gold",e:"💰"},{w:"secret",e:"🤫"},{w:"message",e:"✉️"}],
    extraVocab: ALPHABET,
    extra: { title: "Ice Cream Shop", prompt: "Can I have a … ice cream, please?", items: [{w:"chocolate",e:"🍫"},{w:"strawberry",e:"🍓"},{w:"vanilla",e:"🍦"},{w:"lemon",e:"🍋"},{w:"mango",e:"🥭"}] } },

  { n: 5, m: 2, date: "Wed, Jan 20", title: "The Mummy Monster", crystal: "Lotus Crystal", color: "#F28AB2", star: false,
    story: "A friendly mummy woke up in the pyramid museum. It lost its bandages! Help it build its body again.",
    goals: ["name parts of the body", "follow instructions: Touch your nose!", "describe a monster: It has three eyes."],
    phrases: ["Touch your nose!", "How many arms does it have?", "It has four arms.", "It has three eyes and two mouths."],
    frame: "Touch your ___! (Everyone does it.)",
    vocab: [{w:"head",e:"🙂"},{w:"eyes",e:"👀"},{w:"ears",e:"👂"},{w:"nose",e:"👃"},{w:"mouth",e:"👄"},{w:"hair",e:"💇"},
            {w:"arms",e:"💪"},{w:"hands",e:"🙌"},{w:"legs",e:"🦵"},{w:"feet",e:"🦶"}],
    extra: { title: "Amazing Animals", prompt: "Guess the animal: It's big. It's gray…", items: [{w:"elephant",e:"🐘"},{w:"giraffe",e:"🦒"},{w:"monkey",e:"🐒"},{w:"penguin",e:"🐧"},{w:"crocodile",e:"🐊"},{w:"owl",e:"🦉"},{w:"zebra",e:"🦓"},{w:"kangaroo",e:"🦘"}] } },

  { n: 6, m: 2, date: "Mon, Jan 25", title: "Inside the Pyramid", crystal: "Pharaoh Crystal", color: "#C9A227", star: true,
    story: "Five secret rooms! Each door opens when you say what is inside the room.",
    goals: ["say what is in a room: There is a key.", "count things: There are three coins.", "ask: Is there a door?"],
    phrases: ["There is a key.", "There are three coins.", "Is there a door?", "Yes, there is.", "No, there isn't.", "How many coins are there?"],
    frame: "There is a ___. / Is there a ___?",
    vocab: [{w:"box",e:"📦"},{w:"key",e:"🔑"},{w:"door",e:"🚪"},{w:"treasure",e:"💎"},{w:"statue",e:"🗿"},{w:"torch",e:"🔥"},
            {w:"snake",e:"🐍"},{w:"jar",e:"🏺"},{w:"coin",e:"🪙"},{w:"room",e:"🛋️"}],
    extra: { title: "Summer Games", prompt: "Mummy Olympics! Listen and do it!", items: [{w:"run",e:"🏃"},{w:"jump",e:"🤸"},{w:"swim",e:"🏊"},{w:"kick",e:"⚽"},{w:"throw",e:"🏀"}] } },

  { n: 7, m: 3, date: "Wed, Jan 27", title: "The King's Feast", crystal: "Feast Crystal", color: "#9D4EDD", star: false,
    story: "The king is having a feast for the Time Travelers, but the cook lost the menu. Make the perfect menu!",
    goals: ["name food and drinks", "say what I like and don't like", "ask a friend: Do you like cake?"],
    phrases: ["I like cheese.", "I don't like soup.", "Do you like cake?", "Yes, I do!", "No, I don't.", "Yummy!", "Yuck!", "My favorite food is pizza."],
    frame: "I like ___. / I don't like ___.",
    vocab: [{w:"bread",e:"🍞"},{w:"cheese",e:"🧀"},{w:"apples",e:"🍎"},{w:"grapes",e:"🍇"},{w:"chicken",e:"🍗"},{w:"soup",e:"🍲"},
            {w:"cake",e:"🎂"},{w:"pie",e:"🥧"},{w:"milk",e:"🥛"},{w:"water",e:"💧"},{w:"juice",e:"🧃"}],
    extra: { title: "Travel the World", prompt: "Where is this food from? It's from…", items: [{w:"pizza · Italy",e:"🍕"},{w:"sushi · Japan",e:"🍣"},{w:"tacos · Mexico",e:"🌮"},{w:"empanadas · Chile",e:"🥟"},{w:"croissant · France",e:"🥐"}] } },

  { n: 8, m: 3, date: "Mon, Feb 1", title: "Knights' Wardrobe", crystal: "Shield Crystal", color: "#4361EE", star: false,
    story: "To go into the tower, you must dress like the people in the castle. Open the magic wardrobe!",
    goals: ["name clothes", "say what someone is wearing: She's wearing a crown.", "say what I'm wearing"],
    phrases: ["What is he wearing?", "He's wearing a blue cape.", "She's wearing a crown.", "I'm wearing a red shirt."],
    frame: "He's wearing ___. / I'm wearing ___.",
    vocab: [{w:"hat",e:"🎩"},{w:"crown",e:"👑"},{w:"cape",e:"🦸"},{w:"dress",e:"👗"},{w:"shirt",e:"👕"},{w:"pants",e:"👖"},
            {w:"shoes",e:"👟"},{w:"boots",e:"👢"},{w:"gloves",e:"🧤"},{w:"helmet",e:"🪖"}],
    extra: { title: "Mystery & Detectives", prompt: "Who took the crown? The thief is wearing…", items: [{w:"boots",e:"👢"},{w:"a hat",e:"🎩"},{w:"gloves",e:"🧤"},{w:"a cape",e:"🦸"},{w:"a dress",e:"👗"}] } },

  { n: 9, m: 3, date: "Wed, Feb 3", title: "Where Is the Dragon?", crystal: "Dragon Crystal", color: "#D00000", star: true,
    story: "A shy baby dragon is hiding in the castle with the Dragon Crystal. Follow the clues and find it!",
    goals: ["say where things are: in, on, under, next to, behind, between", "name places in a castle", "ask: Where is the dragon?"],
    phrases: ["Where is the dragon?", "It's under the table.", "It's in the tower.", "Is it behind the door?", "Yes, it is.", "No, it isn't."],
    frame: "Where is the dragon? It's ___ the table. / It's in the ___.",
    vocab: [{w:"in",p:"in"},{w:"on",p:"on"},{w:"under",p:"under"},{w:"next to",p:"next"},{w:"behind",p:"behind"},{w:"between",p:"between"},
            {w:"tower",e:"🏰"},{w:"kitchen",e:"🍳"},{w:"bedroom",e:"🛏️"},{w:"hall",e:"🏛️"},{w:"garden",e:"🌷"},{w:"dungeon",e:"⛓️"}],
    extra: { title: "Talent Show", prompt: "I can clap! I can sing! Show your talent!", items: [{w:"clap",e:"👏"},{w:"sing",e:"🎤"},{w:"dance",e:"💃"},{w:"play the guitar",e:"🎸"},{w:"play the drums",e:"🥁"}] } },

  { n: 10, m: 4, date: "Mon, Feb 8", title: "Pirate School", crystal: "Ocean Crystal", color: "#0096C7", star: false,
    story: "The captain only takes sailors who pass Pirate School. Show what you can do!",
    goals: ["name actions: swim, climb, jump…", "say what I can and can't do: I can swim. I can't fly.", "ask: Can you climb?"],
    phrases: ["I can swim.", "I can't fly.", "Can you climb?", "Yes, I can!", "No, I can't."],
    frame: "I can ___. / Can you ___?",
    vocab: [{w:"swim",e:"🏊"},{w:"climb",e:"🧗"},{w:"jump",e:"🤸"},{w:"run",e:"🏃"},{w:"dance",e:"💃"},{w:"sing",e:"🎤"},
            {w:"cook",e:"🧑‍🍳"},{w:"draw",e:"🎨"},{w:"ride a bike",e:"🚴"},{w:"fly",e:"🦅"},{w:"read",e:"📖"}],
    extra: { title: "Space Adventure", prompt: "Can you … in space?", items: [{w:"jump high",e:"🚀"},{w:"swim",e:"🏊"},{w:"sleep",e:"😴"},{w:"eat pizza",e:"🍕"},{w:"walk",e:"🧑‍🚀"}] } },

  { n: 11, m: 4, date: "Wed, Feb 10", title: "The Treasure Map", crystal: "Compass Crystal", color: "#2A9D8F", star: false,
    story: "The treasure map is in pieces. Put it together and follow the directions to the treasure!",
    goals: ["give and follow directions: Go straight. Turn left.", "find places on a map: B4", "name places on an island"],
    phrases: ["Go straight.", "Turn left.", "Turn right.", "Stop!", "The treasure is in B4.", "Is it next to the cave?"],
    frame: "Is the treasure next to the ___?",
    vocab: [{w:"go straight",e:"⬆️"},{w:"turn left",e:"⬅️"},{w:"turn right",e:"➡️"},{w:"stop",e:"🛑"},{w:"north",t:"N"},{w:"south",t:"S"},
            {w:"east",t:"E"},{w:"west",t:"W"},{w:"beach",e:"🏖️"},{w:"cave",e:"🕳️"},{w:"palm tree",e:"🌴"},{w:"river",e:"🏞️"},{w:"rock",e:"🪨"},{w:"bridge",e:"🌉"}],
    extra: { title: "Camping & Outdoors", prompt: "Pack your camping bag! I need … because…", items: [{w:"a tent",e:"⛺"},{w:"a flashlight",e:"🔦"},{w:"a map",e:"🗺️"},{w:"water",e:"💧"},{w:"a compass",e:"🧭"},{w:"a backpack",e:"🎒"}] } },

  { n: 12, m: 4, date: "Mon, Feb 15", title: "Storm at Sea", crystal: "Storm Crystal", color: "#6C757D", star: true,
    story: "A storm hits the ship! Every pirate is doing something different. Organize the rescue!",
    goals: ["say what people are doing: He's fishing.", "ask: What are they doing?", "describe a picture"],
    phrases: ["What is he doing?", "He's fishing.", "What are they doing?", "They're dancing."],
    frame: "He's ___. / They're ___.",
    vocab: [{w:"swimming",e:"🏊"},{w:"running",e:"🏃"},{w:"jumping",e:"🤸"},{w:"sleeping",e:"😴"},{w:"eating",e:"😋"},
            {w:"climbing",e:"🧗"},{w:"fishing",e:"🎣"},{w:"sailing",e:"⛵"},{w:"dancing",e:"💃"},{w:"shouting",e:"📢"}],
    extra: { title: "Inventions", prompt: "Invent a gadget to save the ship! Our gadget can…", items: [{w:"fly",e:"🚁"},{w:"swim",e:"🐟"},{w:"talk",e:"🗣️"},{w:"see in the dark",e:"🔦"},{w:"cook",e:"🍳"}] } },

  { n: 13, m: 5, date: "Wed, Feb 17", title: "Robot Routines", crystal: "Circuit Crystal", color: "#00C9AE", star: false,
    story: "In Future City, the robots have crazy routines: breakfast at night and bed at noon! Fix their programs.",
    goals: ["name my daily routine: get up, have breakfast…", "tell the time: seven o'clock, seven thirty", "say: I get up at seven o'clock."],
    phrases: ["What time is it?", "It's seven o'clock.", "It's seven thirty.", "I get up at seven o'clock.", "The robot gets up at nine o'clock."],
    frame: "I ___ at ___ o'clock.",
    vocab: [{w:"get up",e:"⏰"},{w:"have breakfast",e:"🥞"},{w:"brush my teeth",e:"🪥"},{w:"get dressed",e:"🧥"},{w:"go to school",e:"🏫"},
            {w:"play",e:"⚽"},{w:"have lunch",e:"🥪"},{w:"do homework",e:"📝"},{w:"have dinner",e:"🍝"},{w:"go to bed",e:"🛌"}],
    extra: { title: "Superheroes", prompt: "Create a hero! My hero can…", items: [{w:"fly",e:"🦸"},{w:"run fast",e:"⚡"},{w:"talk to animals",e:"🐾"},{w:"be invisible",e:"👻"},{w:"swim like a fish",e:"🐠"}] } },

  { n: 14, m: 5, date: "Mon, Feb 22", title: "Weather Station 3000", crystal: "Sky Crystal", color: "#90E0EF", star: false,
    story: "The weather station went crazy: it's raining inside the houses! You are the new weather reporters.",
    goals: ["describe the weather: It's sunny and hot.", "talk about summer and winter", "say: Tomorrow it will be rainy."],
    phrases: ["What's the weather like?", "It's sunny and hot.", "Tomorrow it will be rainy.", "In the future, I will be a pilot."],
    frame: "It's ___ today. / Tomorrow it will be ___.",
    vocab: [{w:"sunny",e:"☀️"},{w:"rainy",e:"🌧️"},{w:"cloudy",e:"☁️"},{w:"windy",e:"🌬️"},{w:"snowy",e:"🌨️"},{w:"stormy",e:"⛈️"},
            {w:"hot",e:"🥵"},{w:"cold",e:"🥶"},{w:"summer",e:"🏖️"},{w:"winter",e:"⛄"}],
    extra: { title: "Party Planning", prompt: "We need music, cake and…", items: [{w:"music",e:"🎵"},{w:"cake",e:"🎂"},{w:"balloons",e:"🎈"},{w:"games",e:"🎲"},{w:"costumes",e:"🎭"}] } },

  { n: 15, m: 5, date: "Wed, Feb 24", title: "Fix the Time Machine!", crystal: "Time Crystal", color: "#FFFFFF", star: true,
    story: "Fourteen crystals are in the machine. The last one is made with the English energy of the whole team. Let's go home!",
    goals: ["remember words from the 5 missions", "talk about my favorite trip", "celebrate in English!"],
    phrases: ["My favorite trip was to Egypt.", "I like it because it's fun!", "I can speak English now!", "Thank you!", "Goodbye, Time Travelers!"],
    frame: "I can say ___ in English now!",
    vocab: "REVIEW",
    extra: { title: "Grand Finale", prompt: "Party time! Every Time Traveler gets an award.", items: ["Best Helper", "Best Explorer", "Most Creative", "Super Speaker", "Team Star"] } },
];

/* Games available in every session (engine id → label). */
const GAMES = [
  { id: "flash",   name: "Flashcards",       icon: "🃏", desc: "Look, listen and repeat." },
  { id: "listen",  name: "Listen & Click",   icon: "🎧", desc: "Listen and click the picture." },
  { id: "quiz",    name: "Picture Quiz",     icon: "❓", desc: "Look and choose the word." },
  { id: "memory",  name: "Memory Match",     icon: "🧠", desc: "Find the picture and its word." },
  { id: "missing", name: "What's Missing?",  icon: "🔍", desc: "Look, close your eyes… what's missing?" },
  { id: "spell",   name: "Word Builder",     icon: "🔤", desc: "Listen and spell the word." },
  { id: "sentence",name: "Sentence Builder", icon: "🧩", desc: "Put the words in order." },
  { id: "wheel",   name: "Speaking Wheel",   icon: "🎡", desc: "Spin and speak!" },
];

/* Photo credits (Wikimedia Commons). Required by the licenses. */
const CREDITS = [
  { file: "assets/img/home.jpg", what: "Pendulum clock by Jacob Kock", author: "Wikimedia Commons (antique furniture photography)", license: "CC0 1.0",
    url: "https://commons.wikimedia.org/wiki/File:Pendulum_clock_by_Jacob_Kock,_antique_furniture_photography,_IMG_0931_edit.jpg" },
  { file: "assets/img/m1.jpg", what: "Arenal Volcano as seen from Monteverde", author: "Peter Andersen", license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Arenal_Volcano_as_seen_from_Monteverde.jpg" },
  { file: "assets/img/m2.jpg", what: "All Gizah Pyramids", author: "Ricardo Liberato", license: "CC BY-SA 2.0",
    url: "https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg" },
  { file: "assets/img/m3.jpg", what: "Eilean Donan Castle, Scotland", author: "David Iliff", license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Eilean_Donan_Castle,_Scotland_-_Jan_2011.jpg" },
  { file: "assets/img/m4.jpg", what: "Beach in Madagascar with pirogues and palm trees", author: "Aleix Cabarrocas Garcia", license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Beach_in_Madagascar_with_pirogues_and_palm_trees.jpg" },
  { file: "assets/img/m5.jpg", what: "Gardens by the Bay, Marina Bay, Singapore (2023)", author: "Diego Delso", license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Gardens_by_the_Bay,_Marina_Bay,_Singapur,_2023-08-19,_DD_05-07_HDR.jpg" },
];
