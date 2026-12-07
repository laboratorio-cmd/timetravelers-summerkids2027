/* =====================================================================
   TIME TRAVELERS · mission page (generic: reads window.TT_M<n>)
   ===================================================================== */
TT.COLORS = {red: "#E63946", blue: "#1A73E8", green: "#3BB273", yellow: "#FFD23F", orange: "#F77F00", purple: "#8E44C9", pink: "#F48FB1", brown: "#8B5A2B", black: "#2B2D42", white: "#FFFFFF"};
TT.BLOCKS = {
  portal: ["Time Portal", "#1AA3EE"], message: ["Mission Message", "#7B2CBF"], vocab: ["Vocabulary", "#2BA84A"], game: ["Speaking Game", "#F5A000"],
  "break": ["Energy Break", "#F28AB2"], team: ["Team Challenge", "#0B5FBF"], crystal: ["Crystal Challenge", "#E85D04"], extra: ["Summer Extra", "#2A9D8F"], log: ["Time Log", "#5B6B7F"]
};
TT.missionPage = function(n){
  var M = window["TT_M" + n], E = TT.ERAS[n - 1];
  TT.MISSION = n; TT.M = M;
  document.body.style.setProperty("--e", E.c); document.body.style.setProperty("--e2", E.c2); document.body.style.setProperty("--ea", E.a);
  TT.frame(n);
  var main = document.getElementById("main");
  if(!TT.eraOpen(n)){
    main.innerHTML = '<div class="wrap sec" style="text-align:center"><img src="assets/global/lock.svg" alt="" style="width:120px"><h2 style="justify-content:center">This era is still locked</h2><p class="hint">Win the crystal of session ' + (n - 1) * 3 + ' to open it, or tick “Open all missions now” in Team setup.</p>' + TT.btn("Team setup", "TT.setup()", "go", "gear") + "</div>";
    TT.refresh = function(){ location.reload(); }; return;
  }
  if(!M){ main.innerHTML = '<div class="wrap sec"><h2>Coming soon</h2><p class="hint">This mission is being prepared.</p></div>'; return; }
  var cur = +(sessionStorage.getItem("tt_s" + n) || 0);
  TT.refresh = function(){ TT.renderMission(n, cur); };
  TT.pickSession = function(i){ cur = i; try{ sessionStorage.setItem("tt_s" + n, i); }catch(e){} TT.renderMission(n, i); };
  TT.renderMission(n, cur);
  if(!sessionStorage.getItem("tt_intro" + n)){ TT.portalIntro(E.c); try{ sessionStorage.setItem("tt_intro" + n, 1); }catch(e){} }
};
TT.renderMission = function(n, si){
  TT.SI = si;
  var M = TT.M, E = TT.ERAS[n - 1], S = M.sessions[si], main = document.getElementById("main");
  var e = document.getElementById("energy"); if(e) e.textContent = TT.S.crystals.length;
  var stampOn = TT.S.stamps.indexOf(n) >= 0;
  var html = '<section class="mhero" style="background-image:url(assets/M' + n + '/m' + n + '_fondo.jpg)"><div class="wrap"><img class="stamp ' + (stampOn ? "" : "off") + '" src="assets/M' + n + "/stamp_m" + n + '.svg" alt="">' +
    '<div><p class="kick">Mission ' + n + " · " + TT.esc(M.when || E.when) + '</p><h1>' + TT.esc(M.era || E.name) + '</h1><p class="goal">' + TT.esc(M.goal_en) + '</p><div class="gems">' +
    M.sessions.map(function(s){ return '<img class="' + (TT.won(s.n) ? "" : "off") + '" src="assets/global/crystal_' + TT.pad(s.n) + '.svg" alt="" title="' + TT.CRYSTALS[s.n - 1][0] + '">'; }).join("") + "</div></div>" +
    (M.friendPic ? '<img class="friend" src="assets/' + M.friendPic + '.svg" alt="">' : "") + "</div></section>";
  html += '<div class="wrap"><div class="stabs">' + M.sessions.map(function(s, i){
    return '<button class="stab ' + (i === si ? "on" : "") + '" onclick="TT.pickSession(' + i + ')"><span class="sn">' + s.n + "</span><span><b>" + TT.esc(s.title) + (s.star ? " ★" : "") + "</b><small>" + TT.fdate(s.date) + "</small></span>" + (TT.won(s.n) ? '<img class="won" src="assets/global/crystal_' + TT.pad(s.n) + '.svg" alt="">' : "") + "</button>";
  }).join("") + '<button class="btn tview" onclick="TT.tv()">' + TT.ico("eye") + "<span>Teacher view</span></button></div>";
  // teacher panel (Spanish, hidden from the kids by default)
  html += '<div class="tpanel">' +
    '<div class="teach"><span class="t">Objetivos</span><ul>' + S.goals.map(li).join("") + "</ul><span class=\"t\">Escena</span>" + TT.esc(S.story.scene_es) + "</div>" +
    '<div class="teach"><span class="t">Preparar antes</span><ul>' + S.prep.map(li).join("") + "</ul></div>" +
    '<div class="teach"><span class="t">Google Meet</span><ul>' + S.meet.map(li).join("") + '</ul><span class="t">Plan B</span><ul>' + S.planB.map(li).join("") + "</ul></div></div>";
  // today
  html += '<div class="today"><div class="panel"><h3>' + TT.ico("star") + "Today's mission</h3><p class=\"mission\">" + TT.esc(S.story.today_en) + '</p><div class="vstrip" style="margin-top:10px">' +
    S.vocab.map(function(v, i){ return '<button class="vchip" onclick="TT.go(\'flash\',' + i + ')">' + TT.pic(v.pic) + "<span>" + TT.esc(v.w) + "</span></button>"; }).join("") + "</div></div>" +
    '<div class="panel"><h3>' + TT.ico("users") + 'Useful phrases</h3><ul class="phr">' + S.phrases.map(function(p){ return "<li>" + TT.esc(p.en) + (p.reply ? "<small>→ " + TT.esc(p.reply) + "</small>" : "") + "</li>"; }).join("") + "</ul></div></div>";
  // the 9 blocks
  html += '<div class="blocks">' + S.blocks.map(function(B, i){
    var K = TT.BLOCKS[B.k] || [B.k, "#0B5FBF"], star = B.k === "crystal" && S.star;
    return '<div class="blk ' + (star ? "star" : "") + '" style="--bc:' + K[1] + '"><div class="bh"><span class="bn">' + (i + 1) + '</span><div><span class="bk">' + K[0] + "</span><h4>" + TT.esc(B.name) + '</h4></div><span class="min">' + B.min + "′</span></div>" +
      '<ul class="tt">' + B.tt.map(function(t){ return "<li>" + TT.esc(t) + "</li>"; }).join("") + "</ul>" +
      '<div class="teach"><p class="jc"><span class="role j">Junior</span>' + TT.esc(B.junior) + '</p><p class="jc"><span class="role c">Captain</span>' + TT.esc(B.captain) + '</p><span class="t">Paso a paso</span><ol>' + B.steps.map(li).join("") + "</ol>" + (B.nocam ? '<span class="t">Sin cámara</span>' + TT.esc(B.nocam) : "") + '<span class="t">Recursos</span>' + TT.esc(B.res) + "</div>" +
      '<div class="go">' + TT.launchers(B, i).join("") + "</div></div>";
  }).join("") + "</div></div>";
  main.innerHTML = html;
  if(sessionStorage.getItem("tt_tv")) document.body.classList.add("tv");
  function li(x){ return "<li>" + TT.esc(x) + "</li>"; }
};
TT.tv = function(set){ var on = set == null ? !document.body.classList.contains("tv") : set; document.body.classList.toggle("tv", on); try{ sessionStorage.setItem("tt_tv", on ? 1 : ""); }catch(e){} };
TT.fdate = function(d){ var p = String(d).split("-"), m = ["", "January", "February", "March"][+p[1]] || ""; var wd = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][new Date(+p[0], +p[1] - 1, +p[2]).getDay()]; return wd + ", " + m + " " + (+p[2]); };

// which buttons each block gets: from the game names in `res`, plus the block type
TT.GAMES = [
  ["Avatar Builder", "avatar"], ["Name Wheel", "names"], ["What's Missing?", "missing"], ["Flashcards", "flash"], ["Egg Count", "eggs"], ["Color Hunt", "color"],
  ["Find Pip's Mom", "mom"], ["Dino Describer", "describe"], ["Build-a-Dino", "build"], ["Guess the Dino", "riddles"], ["Volcano Escape", "board"], ["Memory Chain", "chain"]
];
TT.launchers = function(B, i){
  var S = TT.M.sessions[TT.curS()], out = [], seen = {}, res = (B.name || "") + " · " + (B.res || "");
  function add(key, label, ico){ if(seen[key]) return; seen[key] = 1; out.push(TT.btn(label, "TT.go('" + key + "')", out.length ? "" : "go", ico || "play")); }
  var found = TT.GAMES.map(function(g){ return [res.indexOf(g[0]), g]; }).filter(function(x){ return x[0] >= 0; }).sort(function(a, b){ return a[0] - b[0]; });
  if(B.k === "message") add("message", "Play message");
  if(B.k === "crystal" && !/Volcano Escape/.test(res)) add("turns", "Crystal Challenge", "star");
  if(B.k === "break") add("energy", "Energy Break");
  if(B.k === "log") add("log", "Time Log");
  found.forEach(function(x){ add(x[1][1], x[1][0]); });
  if(B.k === "portal" || (B.k === "game" && /ruleta/.test(res))) add("wheel", B.k === "portal" ? "Time Portal wheel" : "Challenge wheel");
  if(/egg_nests|Egg/.test(res) && (S.game.rounds || [])[0] && typeof S.game.rounds[0] === "number") add("eggs", "Egg Count");
  if(B.k === "vocab" && !seen.flash && !seen.build && !seen.eggs) add("flash", "Flashcards");
  if(B.k === "team" && /dino_parts/.test(res)) add("build", "Build-a-Dino");
  if(B.k === "team" && S.game.team && !out.length) add("team", "Team task");
  if(B.k === "extra" && !out.length) add("extra", B.name);
  out.push(TT.btn(B.min + "′", "TT.timer(" + B.min + ")", "", "clock"));
  return out;
};
TT.curS = function(){ return TT.SI || 0; };
TT.go = function(key, arg){
  var S = TT.M.sessions[TT.curS()], g = S.game || {}, isLast = S.star;
  var colorItems = S.vocab.filter(function(v){ return TT.COLORS[v.w.toLowerCase()]; });
  var dinos = colorItems.map(function(v){ return {w: v.w.toLowerCase(), pic: "svg:M1/dino_" + v.w.toLowerCase()}; });
  switch(key){
    case "wheel": return TT.G.wheel(g.wheel || [], "Time Portal", "Spin the wheel · answer in English");
    case "message": return TT.G.message(S.story);
    case "avatar": return TT.G.avatar();
    case "names": return TT.nameWheel();
    case "flash": TT.G.flashcards(S.vocab, "Flashcards", S.title); if(arg){ var st = TT.stg; for(var k = 0; k < arg; k++) st.next(); } return;
    case "missing": TT.G.flashcards(g.rounds && g.rounds.length && typeof g.rounds[0] === "object" ? g.rounds : S.vocab, "What's Missing?"); return TT.stg.mode("missing");
    case "eggs": return TT.G.eggs(g.rounds && g.rounds.length ? g.rounds : S.vocab.filter(function(v){ return /^num:/.test(v.pic); }), "Egg Count");
    case "color": return TT.G.colorHunt(colorItems.map(function(v){ return {w: v.w, pic: "color:" + TT.COLORS[v.w.toLowerCase()]}; }));
    case "mom": return TT.G.findMom(g.clues || []);
    case "describe": return TT.G.describer(dinos.length ? dinos : TT.M.sessions[1].vocab.filter(function(v){ return TT.COLORS[v.w.toLowerCase()]; }).map(function(v){ return {w: v.w.toLowerCase(), pic: "svg:M1/dino_" + v.w.toLowerCase()}; }));
    case "build": return TT.G.buildDino();
    case "riddles": return TT.G.riddles(g.riddles || []);
    case "board": return TT.G.board(g.quiz || [], {svg: "volcano_board", prefix: "stone", title: "Volcano Escape", sub: "Answer to light a stone · reach the crystal!", crystal: S.n, stamp: TT.MISSION});
    case "chain": return TT.G.chain(g.chain);
    case "energy": return TT.G.energy();
    case "team": return TT.G.prompts("Team Challenge", g.team.task_en, [g.team.task_en], g.team.items);
    case "turns": return TT.G.turns(S);
    case "extra": return TT.G.prompts(S.extra, "Summer Extra", (g.extra || {}).prompts, (g.extra || {}).items);
    case "log": return TT.G.timeLog(S, isLast);
  }
};

/* ---------- index page ---------- */
TT.indexPage = function(){
  TT.frame(0);
  TT.refresh = TT.renderIndex; TT.renderIndex();
};
TT.renderIndex = function(){
  var won = TT.S.crystals, next = 1; while(TT.won(next) && next < 15) next++;
  var curEra = Math.ceil(next / 3), e = document.getElementById("energy"); if(e) e.textContent = won.length;
  var DATES = ["Jan 6 – Jan 13", "Jan 18 – Jan 25", "Jan 27 – Feb 3", "Feb 8 – Feb 15", "Feb 17 – Feb 24"];
  var h = '<section class="hero" style="background-image:url(assets/global/workshop.jpg)"><div class="wrap"><div><h1><small>Professor Clockwell\'s Workshop</small>The Time Machine is broken!</h1>' +
    '<p class="lead">Travel to 5 eras, speak English and win the <b>15 Time Crystals</b>. Every crystal gives the machine energy. Let\'s fix it together!</p>' +
    '<div class="btns">' + TT.btn("Mission " + curEra + ": " + TT.ERAS[curEra - 1].name, "location.href='mision" + curEra + ".html'", "go", "play") + TT.btn("Team setup", "TT.setup()", "", "gear") + TT.btn("Name Wheel", "TT.nameWheel()", "", "users") + "</div></div>" +
    '<div class="machine">' + TT.inline("machine") + '<img class="cw" src="assets/global/clockwell_pointing.svg" alt=""></div></div></section>';
  h += '<div class="wrap"><section class="sec"><h2>' + TT.ico("clock") + 'Timeline</h2><div class="eras">' + TT.ERAS.map(function(E, i){
    var open = TT.eraOpen(E.n), done = TT.won(E.n * 3), now = E.n === curEra && !done;
    return '<a class="eracard ' + (open ? "" : "locked ") + (done ? "done " : "") + (now ? "now" : "") + '" href="mision' + E.n + '.html" style="--c:' + E.c + ';--c2:' + E.c2 + '"><div class="top"><img src="assets/M' + E.n + "/stamp_m" + E.n + '.svg" alt=""></div><div class="bd"><span class="n">Mission ' + E.n + "</span><h3>" + E.name + '</h3><p class="when">' + E.when + '</p><p class="dates">' + DATES[i] + '</p><div class="gems">' +
      [1, 2, 3].map(function(k){ var c = (E.n - 1) * 3 + k; return '<img src="assets/global/crystal_' + TT.pad(c) + '.svg" alt="" style="' + (TT.won(c) ? "" : "filter:grayscale(1);opacity:.3") + '">'; }).join("") + "</div></div></a>";
  }).join("") + "</div></section>";
  h += '<section class="sec"><h2>' + TT.ico("star") + "Time Crystals · " + won.length + ' / 15</h2><div class="gemrow">' + TT.CRYSTALS.map(function(C, i){
    var n = i + 1, on = TT.won(n);
    return '<button class="gem ' + (on ? "on" : "off") + '" style="--c:' + C[1] + '" onclick="TT.gemInfo(' + n + ')"><b>' + n + '</b><img src="assets/global/crystal_' + TT.pad(n) + '.svg" alt=""><span>' + C[0].replace(" Crystal", "") + "</span></button>";
  }).join("") + "</div></section>";
  var N = TT.names();
  h += '<section class="sec"><h2>' + TT.ico("users") + 'Our team</h2><div class="teamrow">' + N.map(function(k){ return '<span class="tchip ' + (k.team === "tock" ? "tock" : "") + (k.placeholder ? " ph" : "") + '"><img src="assets/global/avatar_suit_' + (k.suit || 1) + '.svg" alt="">' + TT.esc(k.explorer || k.name) + "</span>"; }).join("") +
    TT.btn("Edit", "TT.setup()", "", "gear") + "</div></section>";
  h += '<footer class="foot">Tronwell · Summer Kids 2027 · <a href="extras.html">Extras</a> · <a href="creditos.html">Credits</a></footer></div>';
  document.getElementById("main").innerHTML = h;
  won.forEach(function(n){ var g = document.getElementById("gem" + TT.pad(n)); if(g) g.classList.add("lit"); });
  var d = document.getElementById("dial"); if(d){ d.style.transformBox = "fill-box"; d.style.transformOrigin = "center"; d.style.transition = "transform 1s"; d.style.transform = "rotate(" + (won.length * 24) + "deg)"; }
};
TT.gemInfo = function(n){
  var C = TT.CRYSTALS[n - 1], on = TT.won(n);
  TT.modal('<div style="text-align:center"><img src="assets/global/crystal_' + TT.pad(n) + '.svg" alt="" style="width:130px' + (on ? "" : ";filter:grayscale(1);opacity:.4") + '"><h2 style="justify-content:center">' + C[0] + '</h2><p class="hint">Session ' + n + " · " + TT.ERAS[Math.ceil(n / 3) - 1].name + "</p>" +
    (on ? '<p>This crystal is in the machine.</p><div class="mfoot" style="justify-content:center">' + TT.btn("OK", "TT.modalClose()", "go", "check") + TT.btn("Remove it (mistake)", "TT.modalClose();TT.relock(" + n + ")", "danger", "reset") + "</div>"
      : '<p>Win it in the Crystal Challenge of session ' + n + '.</p><div class="mfoot" style="justify-content:center">' + TT.btn("OK", "TT.modalClose()", "go", "check") + "</div>") + "</div>");
};

/* ---------- extras page ---------- */
TT.extrasPage = function(){
  TT.frame("x");
  var X = [
    ["Name Wheel", "Choose who speaks · no repeats", "assets/global/bolt_pointing.svg", "TT.nameWheel()"],
    ["Avatar Builder", "Suits, gadgets and explorer names", "assets/global/avatar_suit_3.svg", "TT.G.avatar()"],
    ["Energy Break", "Stand up · stretch · jump · sit down", "assets/global/bolt_excited.svg", "TT.G.energy()"],
    ["Team setup", "Names and teams (Tick / Tock)", "assets/global/team_tick.svg", "TT.setup()"],
    ["Timer · 5 minutes", "Also: press T to pause", "assets/global/clock_frame.svg", "TT.timer(5)"],
    ["Bolt says", "A quick cheer for the team", "assets/global/bolt_celebrate.svg", "TT.boltSays()"]
  ];
  document.getElementById("main").innerHTML = '<div class="wrap"><section class="sec"><h2>' + TT.ico("star") + 'Extras</h2><div class="cards">' + X.map(function(x){ return '<button class="xcard" onclick="' + x[3] + '"><img src="' + x[2] + '" alt=""><span><b>' + x[0] + "</b><small>" + x[1] + "</small></span></button>"; }).join("") + "</div></section>" +
    '<section class="sec"><h2>' + TT.ico("gear") + 'Keyboard</h2><div class="credits"><table><tr><td><b>Space</b></td><td>Show / next step in the game</td></tr><tr><td><b>← →</b></td><td>Previous / next card</td></tr><tr><td><b>T</b></td><td>Start or pause the timer</td></tr><tr><td><b>Esc</b></td><td>Close the game</td></tr></table></div></section>' +
    '<footer class="foot"><a href="creditos.html">Credits</a></footer></div>';
};
