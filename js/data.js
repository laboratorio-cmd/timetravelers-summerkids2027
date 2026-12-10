/* =========================================================
   TIME TRAVELERS · Summer Kids 2027 · TRONWELL
   DATA FILE: edit this file to change content.
   Level A1–A2 · American English (color, favorite, pants, soccer, fall…).
   No emojis: every picture is clipart.
   Vocabulary item fields:
     w  = English word (what is said and written)
     o  = OpenMoji clipart code → assets/om/<code>.svg      (helper O)
     i  = own drawing (same style as the first pilot) → assets/<path>   (helper A)
     c  = color swatch (hex) · t = big text glyph (numbers, letters, N/S/E/W)
     p  = preposition diagram: in, on, under, next, behind, between, front
   Session fields:
     goals  = "Today I can…" (with an example)
     phrases= key phrases: each question is followed by its answer
     frame  = Speaking Wheel model for Captains (11–15, A2); ___ = the word on the wheel.
              Juniors (7–10, A1) say the word.
     guide  = (optional) guide character for this session; otherwise the mission guide.
   ========================================================= */

const O = (w, o) => ({ w, o });
const A = (w, i) => ({ w, i });

const PROGRAM = {
  title: "Time Travelers",
  subtitle: "Summer Kids 2027 · TRONWELL",
  level: "A1–A2",
  schedule: "Lunes y miércoles · 17:00–19:00 · Google Meet",
  start: "2027-01-06",
};

/* Guide characters (own drawings). happy = presents the mission; cheer = celebrates in the games. */
const GUIDES = {
  clockwell: { name: "Professor Clockwell", happy: "art/global/clockwell_happy.svg", cheer: "art/global/clockwell_pointing.svg" },
  pip:       { name: "Pip",            happy: "art/m1/pip_happy.svg",    cheer: "art/m1/pip_jumping.svg" },
  nefi:      { name: "Nefi",           happy: "art/m2/nefi_happy.svg",   cheer: "art/m2/nefi_celebrate.svg" },
  wrappy:    { name: "Wrappy",         happy: "art/m2/wrappy_happy.svg", cheer: "art/m2/wrappy_celebrate.svg" },
  crumble:   { name: "Sir Crumble",    happy: "art/m3/crumble_happy.svg", cheer: "art/m3/crumble_celebrate.svg" },
  ember:     { name: "Ember",          happy: "art/m3/ember_hiding.svg", cheer: "art/m3/ember_happy.svg" },
  coral:     { name: "Captain Coral",  happy: "art/m4/coral_happy.svg",  cheer: "art/m4/coral_celebrate.svg" },
  unit:      { name: "Unit 3000",      happy: "art/m5/unit_happy.svg",   cheer: "art/m5/unit_celebrate.svg" },
};

const MISSIONS = [
  { id: 1, name: "Dinosaur Valley", era: "66 million years ago", photo: "assets/img/m1.jpg", guide: "pip",
    c1: "#2D6A4F", c2: "#95D5B2", acc: "#E85D04", sessions: [1, 2, 3] },
  { id: 2, name: "Ancient Egypt", era: "2500 BC", photo: "assets/img/m2.jpg", guide: "nefi",
    c1: "#8A6D12", c2: "#F4E3B1", acc: "#0077B6", sessions: [4, 5, 6] },
  { id: 3, name: "Medieval Castle", era: "AD 1250", photo: "assets/img/m3.jpg", guide: "crumble",
    c1: "#5A189A", c2: "#E0D4F5", acc: "#D00000", sessions: [7, 8, 9] },
  { id: 4, name: "Pirate Seas", era: "AD 1700", photo: "assets/img/m4.jpg", guide: "coral",
    c1: "#0077B6", c2: "#CAF0F8", acc: "#F4A261", sessions: [10, 11, 12] },
  { id: 5, name: "Future City", era: "AD 3000", photo: "assets/img/m5.jpg", guide: "unit",
    c1: "#3A0CA3", c2: "#E0FBFC", acc: "#00F5D4", sessions: [13, 14, 15] },
];

const NUMBERS = ["one","two","three","four","five","six","seven","eight","nine","ten",
  "eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"]
  .map((w, i) => ({ w, t: String(i + 1) }))
  .concat(["thirty","forty","fifty","sixty","seventy","eighty","ninety","one hundred"].map((w, i) => ({ w, t: String((i + 3) * 10) })));

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(l => ({ w: l, t: l }));

const DINO = c => A(c, `art/m1/dino_${c}.svg`);
const PART = (w, f) => A(w, `art/m1/parts/${f}.svg`);

const SESSIONS = [
  { n: 1, m: 1, date: "Wed, Jan 6", title: "The Broken Machine", crystal: "Dawn Crystal", color: "#FFB703", star: false, guide: "clockwell",
    story: "Professor Clockwell's time machine is broken, and the 15 energy crystals are lost in history! Before we travel, we need a strong team. Meet your new friends and tell them about you.",
    goals: ["introduce myself: My name is Ana and I'm ten years old.", "ask and answer: Where are you from? I'm from Chile.", "talk about my family: I have one brother and one sister.", "count from 1 to 100"],
    phrases: ["Hi! I'm Sofi. What's your name?", "My name is Leo. Nice to meet you!", "How old are you?", "I'm eleven years old.", "Where are you from?", "I'm from Chile. I live in Santiago.", "Do you have any brothers or sisters?", "Yes, I have one sister. Her name is Ema.", "When is your birthday?", "My birthday is in March."],
    frame: "This is my ___. / Do you have a ___?",
    vocab: [O("friend","1F9D1-200D-1F91D-200D-1F9D1"), O("team","1F465"), O("family","1F468-200D-1F469-200D-1F467-200D-1F466"), O("mom","1F469"), O("dad","1F468"),
            O("brother","1F466"), O("sister","1F467"), O("grandma","1F475"), O("grandpa","1F474"), O("teacher","1F9D1-200D-1F3EB"),
            O("school","1F3EB"), O("city","1F3D9"), O("country","1F30E"), O("birthday","1F382")],
    extraVocab: NUMBERS,
    extra: { title: "Summer Camp", prompt: "Choose a team name and a secret greeting. Then make your camp rules!", items: ["Speak English all the time!", "Help your team!", "Listen to your friends!", "Be kind!", "Have fun!"] } },

  { n: 2, m: 1, date: "Mon, Jan 11", title: "Colorful Dinosaurs", crystal: "Leaf Crystal", color: "#52B788", star: false,
    story: "Oh no! The time portal changed the colors of the dinosaurs in the valley. Pip, a baby triceratops, is looking for Mom. Describe the dinosaurs and help Pip find the family!",
    goals: ["name 10 colors: purple, brown, pink…", "describe a dinosaur: It's a big green dinosaur.", "compare: The red dinosaur is bigger than the blue one."],
    phrases: ["What color is this dinosaur?", "It's green and yellow.", "It's a big orange dinosaur.", "Which dinosaur is bigger?", "The red dinosaur is bigger than the blue one.", "Is it fast or slow?", "It's very slow.", "My favorite color is purple."],
    frame: "It's a ___ dinosaur. / Is the ___ dinosaur bigger than the blue one?",
    vocab: [DINO("red"), DINO("blue"), DINO("green"), DINO("yellow"), DINO("orange"), DINO("purple"), DINO("pink"), DINO("brown"), DINO("black"), DINO("white"),
            O("big","1F995"), O("small","1F423"), O("tall","1F992"), O("fast","1F406"), O("slow","1F422"), O("strong","1F4AA")],
    extra: { title: "All About Me", prompt: "Answer fast and say why!", items: ["My favorite color is… because…", "My favorite animal is…", "My favorite food is…", "My favorite day is…", "My favorite place is…"] } },

  { n: 3, m: 1, date: "Wed, Jan 13", title: "Escape the Volcano", crystal: "Lava Crystal", color: "#E85D04", star: true,
    story: "The volcano is waking up! To cross the lava river, the team must jump on the stones. Every stone needs a correct sentence about dinosaurs. Hurry up, Time Travelers!",
    goals: ["name dinosaur body parts: horns, claws, wings…", "describe a dinosaur: It has a long neck and a short tail.", "ask and answer: Does it have wings? Can it fly?", "talk about the past: Dinosaurs lived 66 million years ago."],
    phrases: ["It has a long neck and a short tail.", "It has big, sharp teeth.", "Does it have wings?", "Yes, it does.", "No, it doesn't.", "Can it fly?", "No, it can't, but it can run fast.", "Dinosaurs lived 66 million years ago.", "Run! The volcano is very hot!"],
    frame: "Does it have ___? / It has ___.",
    vocab: [PART("tail","tail_long"), PART("short tail","tail_short"), PART("long neck","neck_long"), PART("short neck","neck_short"), PART("teeth","head_teeth"),
            PART("horns","head_horns"), A("claws","art/m1/claws.svg"), PART("wings","wings"), PART("legs","legs"),
            O("eyes","1F440"), O("volcano","1F30B"), O("egg","1F95A"), O("footprints","1F463"), O("T-rex","1F996")],
    extra: { title: "Beach Day", prompt: "I'm going to the beach. In my bag, I have…", items: [O("sunglasses","1F576"), O("a ball","1F3D0"), O("a hat","1F452"), O("water","1F4A7"), O("a sandwich","1F96A"), O("a bucket","1FAA3")] } },

  { n: 4, m: 2, date: "Mon, Jan 18", title: "Secret Hieroglyphs", crystal: "Sand Crystal", color: "#E9C46A", star: false,
    story: "Welcome to Ancient Egypt! Nefi, a clever scribe cat, finds secret messages on the temple walls. Use the Hieroglyph Code to spell and read them. What do they say?",
    goals: ["say the alphabet", "spell words and names: C-A-M-E-L", "ask for help: Can you repeat that, please? What does it say?"],
    phrases: ["How do you spell camel?", "C-A-M-E-L.", "Can you spell your name, please?", "Sure! S-O-F-I.", "Can you repeat that, please?", "What does this message say?", "It says the gold is in the pyramid.", "I'm not sure. Let's look again!"],
    frame: "How do you spell ___? / ___ starts with the letter…",
    vocab: [O("pyramid","E20F"), O("camel","1F42A"), O("desert","1F3DC"), O("palm tree","1F334"), O("river","1F3DE"), O("boat","26F5"), O("sun","2600"),
            O("cat","1F408"), O("king","1FAC5"), O("queen","1F478"), O("eye","1F441"), O("secret","1F92B"), O("message","1F4DC")],
    extraVocab: ALPHABET,
    extra: { title: "Ice Cream Shop", prompt: "Can I have a … ice cream, please? Here you are!", items: [O("chocolate","1F36B"), O("strawberry","1F353"), O("vanilla","1F366"), O("lemon","1F34B"), O("mango","1F96D")] } },

  { n: 5, m: 2, date: "Wed, Jan 20", title: "The Mummy Monster", crystal: "Lotus Crystal", color: "#F28AB2", star: false, guide: "wrappy",
    story: "Wrappy is a friendly mummy from the pyramid museum. Last night, Wrappy lost all the bandages! Now Wrappy has a headache and feels cold. Help Wrappy get better.",
    goals: ["name parts of the body", "follow instructions: Touch your nose! Clap your hands!", "say what's wrong: My head hurts.", "give advice: You should see a doctor."],
    phrases: ["Touch your nose! Clap your hands!", "How many arms does the monster have?", "It has four arms and three eyes.", "What's the matter?", "My head hurts.", "My feet hurt, too.", "You should see a doctor.", "Here's a new bandage, Wrappy!"],
    frame: "Touch your ___! / My ___ hurts.",
    vocab: [O("head","1F464"), O("eyes","1F440"), O("ears","1F442"), O("nose","1F443"), O("mouth","1F444"), O("teeth","1F9B7"), O("arms","1F4AA"),
            O("hands","1F590"), O("legs","1F9B5"), O("feet","1F9B6"), O("bandage","1FA79"), O("doctor","1F9D1-200D-2695-FE0F"), O("medicine","1F48A")],
    extra: { title: "Amazing Animals", prompt: "Guess the animal! It's big and gray. It has a long nose…", items: [O("elephant","1F418"), O("giraffe","1F992"), O("monkey","1F412"), O("penguin","1F427"), O("crocodile","1F40A"), O("owl","1F989"), O("zebra","1F993"), O("kangaroo","1F998")] } },

  { n: 6, m: 2, date: "Mon, Jan 25", title: "Inside the Pyramid", crystal: "Pharaoh Crystal", color: "#C9A227", star: true,
    story: "There are five secret rooms inside the pyramid. A door opens only when you say what is in the room. Be careful: there was a big snake here yesterday!",
    goals: ["say what's in a room: There is a key. There are three coins.", "ask: Is there a ladder? Are there any snakes?", "talk about the past: There was a treasure here!"],
    phrases: ["There is a key on the box.", "There are three coins in the jar.", "Is there a door?", "Yes, there is.", "Are there any snakes?", "No, there aren't, but there is a big spider!", "How many coins are there?", "There was a treasure in this room!"],
    frame: "There is a ___ in the room. / Is there a ___?",
    vocab: [O("box","1F4E6"), O("key","1F5DD"), O("door","1F6AA"), O("treasure","1FA8E"), O("lamp","1FA94"), O("snake","1F40D"), O("jar","1F3FA"),
            O("coin","1FA99"), O("ladder","1FA9C"), O("mirror","1FA9E"), O("map","1F5FA"), O("stairs","E202"), O("spider","1F577"), O("bat","1F987")],
    extra: { title: "Summer Games", prompt: "Mummy Olympics! Listen and do it: Jump three times!", items: [O("run","1F3C3"), O("jump","1F938"), O("swim","1F3CA"), O("kick a ball","26BD"), O("throw a ball","1F3C0")] } },

  { n: 7, m: 3, date: "Wed, Jan 27", title: "The King's Feast", crystal: "Feast Crystal", color: "#9D4EDD", star: false,
    story: "The king is having a big feast for the Time Travelers, but the cook lost the menu! Ask your friends what they would like and make the perfect menu.",
    goals: ["name food and drinks", "order politely: I'd like some soup, please.", "offer food: Would you like some cake? Yes, please! / No, thank you.", "say what I like and don't like"],
    phrases: ["What would you like to eat?", "I'd like some chicken and bread, please.", "Would you like some cake?", "Yes, please!", "No, thank you.", "I like cheese, but I don't like fish.", "Is there any milk?", "Sorry, there isn't any milk.", "Yummy! This pie is delicious!"],
    frame: "I'd like some ___, please. / I don't like ___.",
    vocab: [O("bread","1F35E"), O("cheese","1F9C0"), O("apples","1F34E"), O("grapes","1F347"), O("chicken","1F357"), O("fish","1F41F"), O("soup","1F963"),
            O("cake","1F370"), O("pie","1F967"), O("milk","1F95B"), O("water","1F4A7"), O("juice","1F9C3"), O("carrots","1F955"), O("honey","1F36F")],
    extra: { title: "Travel the World", prompt: "Where is this food from? It's from…", items: [O("pizza · Italy","1F355"), O("sushi · Japan","1F363"), O("tacos · Mexico","1F32E"), O("empanadas · Chile","1F95F"), O("croissant · France","1F950")] } },

  { n: 8, m: 3, date: "Mon, Feb 1", title: "Knights' Wardrobe", crystal: "Shield Crystal", color: "#4361EE", star: false,
    story: "To go into the castle tower, you must dress like the people in the castle. Open the magic wardrobe and choose your clothes. What are you wearing today?",
    goals: ["name clothes", "describe people: She's wearing a gold crown and a long dress.", "say what I'm wearing today", "say whose it is: It's Sir Crumble's helmet."],
    phrases: ["What is he wearing?", "He's wearing a blue jacket and big boots.", "What is she wearing?", "She's wearing a gold crown and a long dress.", "I'm wearing a red T-shirt today.", "These boots are too big!", "Whose helmet is this?", "It's Sir Crumble's helmet."],
    frame: "He's wearing a ___. / I'm wearing ___ today.",
    vocab: [O("crown","1F451"), O("helmet","1FA96"), O("hat","1F3A9"), O("dress","1F457"), O("T-shirt","1F455"), O("pants","1F456"), O("shorts","1FA73"),
            O("jacket","1F9E5"), O("scarf","1F9E3"), O("gloves","1F9E4"), O("socks","1F9E6"), O("shoes","1F45F"), O("boots","1F462"), O("glasses","1F453")],
    extra: { title: "Mystery & Detectives", prompt: "Who took the crown? The thief is wearing…", items: [O("boots","1F97E"), O("a hat","1F3A9"), O("gloves","1F9E4"), O("a coat","1F9E5"), O("glasses","1F453")] } },

  { n: 9, m: 3, date: "Wed, Feb 3", title: "Where Is the Dragon?", crystal: "Dragon Crystal", color: "#D00000", star: true, guide: "ember",
    story: "Ember, a shy baby dragon, is hiding in the castle with the Dragon Crystal. Yesterday, Ember was in the kitchen. Where is he now? Follow the clues and find the dragon!",
    goals: ["say where things are: in, on, under, behind, between, next to, in front of", "name places in a castle", "talk about the past: Ember was in the kitchen yesterday."],
    phrases: ["Where is Ember?", "He's under the table.", "Is he behind the door?", "No, he isn't. He's in front of the stairs.", "Where was Ember yesterday?", "He was in the kitchen.", "Were you in the garden?", "Yes, I was."],
    frame: "Ember is ___ the table. / Was Ember in the ___?",
    vocab: [{w:"in",p:"in"}, {w:"on",p:"on"}, {w:"under",p:"under"}, {w:"next to",p:"next"}, {w:"behind",p:"behind"}, {w:"between",p:"between"}, {w:"in front of",p:"front"},
            O("castle","1F3F0"), O("kitchen","1F373"), O("bedroom","1F6CF"), O("garden","1F337"), O("stairs","E202"), O("dungeon","26D3"), O("chair","1FA91")],
    extra: { title: "Talent Show", prompt: "I can clap! I can sing! Show your talent!", items: [O("clap","1F44F"), O("sing","1F3A4"), O("dance","1F483"), O("play the guitar","1F3B8"), O("play the drums","1F941")] } },

  { n: 10, m: 4, date: "Mon, Feb 8", title: "Pirate School", crystal: "Ocean Crystal", color: "#0096C7", star: false,
    story: "Captain Coral needs new sailors for the ship, but only the best sailors can pass Pirate School. Show the captain what you can do and how well you can do it!",
    goals: ["name actions: swim, climb, ride a bike…", "say what I can and can't do: I can swim very well. I can't fly.", "talk about the past: When I was five, I couldn't ride a bike."],
    phrases: ["I can swim very well.", "I can't fly!", "Can you climb a tree?", "Yes, I can!", "No, I can't.", "Who can run fast?", "Sofi can run very fast.", "When I was five, I couldn't ride a bike."],
    frame: "I can ___ very well. / Can you ___?",
    vocab: [O("swim","1F3CA"), O("climb","1F9D7"), O("jump","1F938"), O("run","1F3C3"), O("dance","1F483"), O("sing","1F3A4"), O("cook","1F9D1-200D-1F373"),
            O("draw","1F3A8"), O("ride a bike","1F6B4"), O("fly","1F985"), O("read","1F4D6"), O("skate","1F6F9"), O("play soccer","26BD"), O("play the guitar","1F3B8")],
    extra: { title: "Space Adventure", prompt: "Can you … in space? Yes, you can! / No, you can't!", items: [O("jump high","1F680"), O("swim","1F3CA"), O("sleep","1F634"), O("eat pizza","1F355"), O("walk","1F9D1-200D-1F680")] } },

  { n: 11, m: 4, date: "Wed, Feb 10", title: "The Treasure Map", crystal: "Compass Crystal", color: "#2A9D8F", star: false,
    story: "The treasure map is in pieces! Put it together, read the directions and find the treasure on the island. First go north, then follow the river…",
    goals: ["give and follow directions: Go straight. Turn left at the big rock.", "use sequence words: first, then, after that", "describe places on a map: The treasure is between the river and the bridge."],
    phrases: ["How do I get to the treasure?", "First, go north.", "Then, turn left at the big rock.", "Go straight and cross the bridge.", "The treasure is in B4.", "Is it near the river?", "Yes, it is. It's between the river and the bridge.", "Stop! We're here!"],
    frame: "Turn left at the ___. / Is the treasure near the ___?",
    vocab: [O("go straight","2B06"), O("turn left","2B05"), O("turn right","27A1"), O("stop","1F6D1"), {w:"north",t:"N"}, {w:"south",t:"S"}, {w:"east",t:"E"}, {w:"west",t:"W"},
            O("beach","1F3D6"), O("island","1F3DD"), O("palm tree","1F334"), O("river","1F3DE"), O("rock","1FAA8"), O("bridge","1F309"), O("mountain","26F0")],
    extra: { title: "Camping & Outdoors", prompt: "Pack your camping bag! I need a … because…", items: [O("a tent","26FA"), O("a flashlight","1F526"), O("a map","1F5FA"), O("water","1F4A7"), O("a compass","1F9ED"), O("a backpack","1F392")] } },

  { n: 12, m: 4, date: "Mon, Feb 15", title: "Storm at Sea", crystal: "Storm Crystal", color: "#6C757D", star: true,
    story: "A big storm hits the ship! Captain Coral usually sails the ship, but now everyone is doing something different. Look, describe and organize the rescue!",
    goals: ["say what people are doing now: He's fishing.", "ask: What are they doing?", "compare: She usually reads, but now she's swimming!"],
    phrases: ["What is he doing?", "He's fishing.", "What are they doing?", "They're dancing on the ship!", "Is she sleeping?", "No, she isn't. She's reading a map.", "The captain usually sails the ship, but now she's swimming!", "Help! The ship is moving!"],
    frame: "He's ___ now. / What are they doing? They're ___.",
    vocab: [O("swimming","1F3CA"), O("running","1F3C3"), O("jumping","1F938"), O("sleeping","1F634"), O("eating","1F37D"), O("climbing","1F9D7"), O("fishing","1F3A3"),
            O("sailing","26F5"), O("dancing","1F483"), O("shouting","1F4E3"), O("cooking","1F373"), O("reading","1F4D6"), O("laughing","1F602"), O("crying","1F622")],
    extra: { title: "Inventions", prompt: "Invent a gadget to save the ship! Our gadget can…", items: [O("fly","1F681"), O("swim","1F41F"), O("talk","1F5E3"), O("see in the dark","1F526"), O("cook","1F373")] } },

  { n: 13, m: 5, date: "Wed, Feb 17", title: "Robot Routines", crystal: "Circuit Crystal", color: "#00C9AE", star: false,
    story: "In Future City, the robots have crazy routines: they have breakfast at night and go to bed at noon! Unit 3000, the robot mayor, needs your help. Fix their daily programs.",
    goals: ["talk about my day: I get up at seven o'clock.", "tell the time: It's seven thirty.", "say how often: always, usually, sometimes, never", "talk about other people: The robot gets up at midnight."],
    phrases: ["What time is it?", "It's seven thirty.", "What time do you get up?", "I usually get up at seven o'clock.", "I always brush my teeth after breakfast.", "I never watch TV in the morning.", "The robot gets up at midnight!", "How often do you do homework?", "Every day!"],
    frame: "I usually ___ at ___ o'clock. / I never ___.",
    vocab: [O("get up","23F0"), O("take a shower","1F6BF"), O("brush my teeth","1FAA5"), O("get dressed","1F454"), O("have breakfast","1F95E"), O("go to school","1F3EB"), O("have lunch","1F96A"),
            O("play","26BD"), O("do homework","1F4DD"), O("walk the dog","1F415"), O("watch TV","1F4FA"), O("have dinner","1F35D"), O("go to bed","1F6CC")],
    extra: { title: "Superheroes", prompt: "Create a hero! My hero can…", items: [O("fly","1F9B8"), O("run fast","26A1"), O("talk to animals","1F43E"), O("be invisible","1F47B"), O("swim like a fish","1F420")] } },

  { n: 14, m: 5, date: "Mon, Feb 22", title: "Weather Station 3000", crystal: "Sky Crystal", color: "#90E0EF", star: false,
    story: "The weather station went crazy: it's snowing in summer and raining inside the houses! You are the new weather reporters. Tell the city about the weather today and tomorrow.",
    goals: ["describe the weather: It's sunny and warm.", "talk about yesterday: It was cold and windy.", "talk about the future: Tomorrow it will be rainy. I'm going to take an umbrella."],
    phrases: ["What's the weather like today?", "It's sunny and hot.", "What was the weather like yesterday?", "It was cold and windy.", "Tomorrow it will be rainy.", "I'm going to take an umbrella.", "What's your favorite season?", "I love summer because I can swim.", "In the future, I will be a pilot."],
    frame: "Today it's ___. / Tomorrow it will be ___.",
    vocab: [O("sunny","2600"), O("rainy","1F327"), O("cloudy","2601"), O("windy","1F32C"), O("snowy","1F328"), O("stormy","26C8"), O("foggy","1F32B"), O("hot","1F975"),
            O("cold","1F976"), O("warm","1F321"), O("spring","1F338"), O("summer","1F3D6"), O("fall","1F342"), O("winter","26C4"), O("umbrella","2602"), O("rainbow","1F308")],
    extra: { title: "Party Planning", prompt: "Plan a summer party! We need music, cake and…", items: [O("music","1F3B5"), O("cake","1F382"), O("balloons","1F388"), O("games","1F3B2"), O("costumes","1F3AD")] } },

  { n: 15, m: 5, date: "Wed, Feb 24", title: "Fix the Time Machine!", crystal: "Time Crystal", color: "#FFFFFF", star: true, guide: "clockwell",
    story: "Fourteen crystals are in the machine. The last crystal needs the English energy of the whole team! Tell everyone about your trips through time, and let's go home!",
    goals: ["remember words from the 5 missions", "talk about my trips: We went to Egypt. I saw a friendly mummy.", "say what I can do now: I can speak English better now!"],
    phrases: ["Where did you go?", "We went to Ancient Egypt.", "What did you see?", "I saw a pyramid and a friendly mummy.", "My favorite trip was to the castle because I liked the dragon.", "I can speak English better now!", "Thank you, Professor Clockwell!", "Goodbye, Time Travelers!"],
    frame: "On our trip, I saw a ___. / I learned the word ___.",
    vocab: "REVIEW",
    extra: { title: "Grand Finale", prompt: "Party time! Every Time Traveler gets an award.", items: ["Best Helper", "Best Explorer", "Most Creative", "Super Speaker", "Team Star"] } },
];

/* Games available in every session (engine id → label). icon = OpenMoji clipart code. */
const GAMES = [
  { id: "flash",   name: "Flashcards",       icon: "1F3B4", desc: "Look, say and check." },
  { id: "listen",  name: "Listen & Click",   icon: "1F3A7", desc: "Listen and click the picture." },
  { id: "quiz",    name: "Picture Quiz",     icon: "2753",  desc: "Look and choose the word." },
  { id: "memory",  name: "Memory Match",     icon: "1F9E0", desc: "Find the picture and its word." },
  { id: "missing", name: "What's Missing?",  icon: "1F50D", desc: "Look, close your eyes… what's missing?" },
  { id: "spell",   name: "Word Builder",     icon: "1F524", desc: "Listen and spell the word." },
  { id: "sentence",name: "Sentence Builder", icon: "1F9E9", desc: "Put the words in order." },
  { id: "wheel",   name: "Speaking Wheel",   icon: "1F3A1", desc: "Spin and speak!" },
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
