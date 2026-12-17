/* TRONWELL Summer Kids 2027 · Around the World — shared data
   Every mission file (c01.js … c15.js) calls SK.mission({...}) and SK.photo(...). */
window.SK = {
  missions: {},
  photos: {},
  mission(m) { this.missions[m.n] = m; },
  photo(file, credit) { this.photos[file] = credit; },
  cutouts: {},
  cutout(code, file, credit) { this.cutouts[code] = Object.assign({ file }, credit); },

  program: {
    name: "Around the World",
    brand: "TRONWELL Summer Kids 2027",
    dates: "Jan 6 – Feb 24, 2027",
    schedule: "Mon & Wed · 5–7 pm (Santiago)",
    level: "A1–A2",
  },

  /* Two groups work in parallel, same route, different tasks. */
  groups: {
    explorers: { name: "Explorers", ages: "up to 11", es: "Hasta 11 años" },
    voyagers: { name: "Voyagers", ages: "12+", es: "12 años o más" },
  },

  /* The fixed 120-minute class in Google Meet */
  phases: [
    { id: "boarding", name: "Warm-up", es: "Embarque · warm-up", time: "5:00", mins: 10, o: "1F6EB" },
    { id: "explore", name: "Explore", es: "Explorar", time: "5:10", mins: 15, o: "1F50D" },
    { id: "prepare", name: "Language Focus", es: "Preparar · Language Focus", time: "5:25", mins: 15, o: "1F4DA" },
    { id: "practice", name: "Practice", es: "Ensayar", time: "5:40", mins: 20, o: "1F501" },
    { id: "break", name: "Break", es: "Pausa", time: "6:00", mins: 10, o: "2615" },
    { id: "mission", name: "Mission", es: "Jugar la misión", time: "6:10", mins: 30, o: "1F9ED" },
    { id: "share", name: "Share", es: "Compartir", time: "6:40", mins: 15, o: "1F44F" },
    { id: "close", name: "Passport", es: "Pasaporte", time: "6:55", mins: 5, o: "1F6C2" },
  ],

  modules: [
    { n: 1, name: "America", es: "América", where: "Chile & Mexico", theme: "Passport, market and postcard",
      color: "#E4572E", soft: "#FDE3D9", o: "1F30E", cover: "m1-cover.jpg",
      stamp: "America Explorer", stampEs: "Explorador de América",
      criterion: "Introduce yourself and recommend a place with at least one detail.",
      criterionEs: "Presentarse y recomendar un lugar con al menos un detalle." },
    { n: 2, name: "Europe", es: "Europa", where: "United Kingdom, France & Italy", theme: "Trains, maps and city tours",
      color: "#2F6DB5", soft: "#DCE8F7", o: "1F30D", cover: "m2-cover.jpg",
      stamp: "Route Guide", stampEs: "Guía de Ruta",
      criterion: "Give directions that another student can follow.",
      criterionEs: "Dar indicaciones que otro estudiante pueda seguir." },
    { n: 3, name: "Africa", es: "África", where: "Morocco & Kenya", theme: "Market, animals and landscapes",
      color: "#D98E04", soft: "#FCEFD2", o: "1F30D", cover: "m3-cover.jpg",
      stamp: "Landscape Detective", stampEs: "Detective de Paisajes",
      criterion: "Describe something with clues or explain a choice for the trip.",
      criterionEs: "Describir algo con pistas o explicar una elección para el viaje." },
    { n: 4, name: "Asia", es: "Asia", where: "Japan & South Korea", theme: "Food, signs and guides",
      color: "#C2185B", soft: "#F8DCE8", o: "1F30F", cover: "m4-cover.jpg",
      stamp: "Host", stampEs: "Anfitrión",
      criterion: "Make a useful recommendation or help a visitor find their way.",
      criterionEs: "Hacer una recomendación útil u orientar a un visitante." },
    { n: 5, name: "Oceania", es: "Oceanía", where: "Australia & New Zealand", theme: "Reef, weather and travel expo",
      color: "#0E9AA7", soft: "#D5F1F3", o: "1F30F", cover: "m5-cover.jpg",
      stamp: "Travel Ambassador", stampEs: "Embajador del Viaje",
      criterion: "Present a stop and answer a real question from the audience.",
      criterionEs: "Presentar una parada y responder una pregunta real de la audiencia." },
  ],

  /* Class dates: Mon & Wed from Jan 6 to Feb 24, 2027 (15 classes) */
  dates: ["Wed Jan 6", "Mon Jan 11", "Wed Jan 13", "Mon Jan 18", "Wed Jan 20", "Mon Jan 25", "Wed Jan 27",
    "Mon Feb 1", "Wed Feb 3", "Mon Feb 8", "Wed Feb 10", "Mon Feb 15", "Wed Feb 17", "Mon Feb 22", "Wed Feb 24"],
};
