/* =====================================================================
   TIME TRAVELERS · game engines (each one opens in the full-screen stage)
   Keys: space = reveal / next step · arrows = next / previous · T = timer
   ===================================================================== */
TT.G = {};
TT.NUMW = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
TT.inline = function(key, cls){ return '<div class="inl ' + (cls || "") + '">' + ((window.TT_SVG || {})[key] || "") + "</div>"; };

/* ---------- Flashcards: in order / random / What's missing? ---------- */
TT.G.flashcards = function(items, title, sub){
  var st = TT.stage(title || "Flashcards", sub || "Look · listen · repeat"), F = {i: 0, show: false, order: items.map(function(_, i){ return i; }), mode: "order"};
  function draw(){
    if(F.mode === "missing") return TT.G._missing(st, items, draw, function(m){ F.mode = m; draw(); });
    var it = items[F.order[F.i]];
    st.body.innerHTML = '<div class="fc" onclick="TT.stg.reveal()">' + TT.pic(it.pic, "xl") + '<p class="word ' + (F.show ? "on" : "") + '">' + TT.esc(it.w) + '</p><p class="count">' + (F.i + 1) + " / " + items.length + "</p></div>";
    st.foot.innerHTML = TT.btn("", "TT.stg.prev()", "sq", "left") + TT.btn(F.show ? "Hide word" : "Show word", "TT.stg.reveal()", "go", "eye") + TT.btn("", "TT.stg.next()", "sq", "right") +
      '<span class="sep"></span>' + TT.btn("In order", "TT.stg.mode('order')", F.mode === "order" ? "on" : "") + TT.btn("Random", "TT.stg.mode('random')", F.mode === "random" ? "on" : "", "shuffle") + TT.btn("What's missing?", "TT.stg.mode('missing')", "");
  }
  st.reveal = function(){ F.show = !F.show; if(F.show) TT.sfx.pop(); draw(); };
  st.next = function(){ F.i = (F.i + 1) % items.length; F.show = false; draw(); };
  st.prev = function(){ F.i = (F.i - 1 + items.length) % items.length; F.show = false; draw(); };
  st.mode = function(m){ F.mode = m; F.i = 0; F.show = false; F.order = m === "random" ? TT.shuffle(F.order) : items.map(function(_, i){ return i; }); draw(); };
  draw();
};
// What's missing? — show up to 6, cover, take one away, reveal
TT.G._missing = function(st, items, back, setMode){
  var M = {set: TT.shuffle(items).slice(0, Math.min(6, items.length)), gone: -1, phase: 0};
  function draw(){
    var cards = M.set.map(function(it, i){ var g = i === M.gone; return '<div class="mcard ' + (g && M.phase === 2 ? "gone" : "") + (g && M.phase === 3 ? "found" : "") + '">' + (g && M.phase === 2 ? '<div class="q">?</div>' : TT.pic(it.pic, "md")) + '<span>' + (M.phase === 0 || (g && M.phase === 3) ? TT.esc(it.w) : "") + "</span></div>"; }).join("");
    st.body.innerHTML = M.phase === 1 ? '<div class="cover"><img src="assets/global/bolt_confused.svg" alt=""><p>Close your eyes!</p></div>' : '<div class="mgrid">' + cards + "</div>" + (M.phase === 2 ? '<p class="say">Open your eyes! What\'s missing?</p>' : "");
    st.foot.innerHTML = TT.btn(["Close your eyes!", "Open your eyes!", "Show the answer", "Play again"][M.phase], "TT.stg.reveal()", "go", "eye") + '<span class="sep"></span>' + TT.btn("Back to flashcards", "TT.stg.mode('order')", "");
  }
  st.reveal = function(){
    if(M.phase === 0){ M.phase = 1; }
    else if(M.phase === 1){ M.gone = Math.floor(Math.random() * M.set.length); M.phase = 2; }
    else if(M.phase === 2){ M.phase = 3; TT.sfx.ok(); }
    else { M = {set: TT.shuffle(items).slice(0, Math.min(6, items.length)), gone: -1, phase: 0}; }
    draw();
  };
  st.next = st.prev = null;
  draw();
};

/* ---------- Egg Count: N eggs in the nest → How many? ---------- */
TT.G.eggs = function(rounds, title){
  var st = TT.stage(title || "Egg Count", "How many eggs? Count in English!"), E = {i: 0, show: false};
  var R = rounds.map(function(r){ return typeof r === "number" ? r : +(String(r.pic || r.w || r).replace(/\D/g, "")) || 1; });
  function draw(){
    var n = R[E.i];
    st.body.innerHTML = '<div class="eggs">' + TT.inline("egg_nests", "nest") + '<div class="eggans ' + (E.show ? "on" : "") + '"><b>' + n + "</b><span>" + TT.NUMW[n] + "</span></div></div>";
    for(var k = 1; k <= 20; k++){ var e = st.body.querySelector("#egg" + TT.pad(k)); if(e) e.style.display = k <= n ? "" : "none"; }
    st.foot.innerHTML = TT.btn("", "TT.stg.prev()", "sq", "left") + TT.btn(E.show ? "Hide" : "How many? Show", "TT.stg.reveal()", "go", "eye") + TT.btn("", "TT.stg.next()", "sq", "right") + '<span class="sep"></span><span class="count">' + (E.i + 1) + " / " + R.length + "</span>" + TT.btn("Random", "TT.stg.rand()", "", "shuffle");
  }
  st.reveal = function(){ E.show = !E.show; if(E.show) TT.sfx.ok(); draw(); };
  st.next = function(){ E.i = (E.i + 1) % R.length; E.show = false; draw(); };
  st.prev = function(){ E.i = (E.i - 1 + R.length) % R.length; E.show = false; draw(); };
  st.rand = function(){ R = TT.shuffle(R); E.i = 0; E.show = false; draw(); };
  draw();
};

/* ---------- Review wheel (Time Portal) ---------- */
TT.G.wheel = function(prompts, title, sub){
  var st = TT.stage(title || "Time Portal", sub || "Spin the wheel · answer in English"), segs = prompts.map(function(p, i){ return {label: i + 1}; });
  st.body.innerHTML = '<div class="wheelwrap">' + TT.wheelSvg(segs, "rw") + '<div class="wheelres" id="rw-res"><img class="clk" src="assets/global/clockwell_pointing.svg" alt=""><p class="hint">Time Travelers, are you ready? Spin!</p></div></div>';
  st.foot.innerHTML = TT.btn("Spin", "TT.stg.reveal()", "go", "play");
  var used = [];
  st.reveal = function(){
    if(used.length >= prompts.length) used = [];
    var free = prompts.map(function(_, i){ return i; }).filter(function(i){ return used.indexOf(i) < 0; }), pick = free[Math.floor(Math.random() * free.length)]; used.push(pick);
    TT.spinTo("rw", prompts.length, pick, function(){ var r = document.getElementById("rw-res"); if(r) r.innerHTML = '<p class="num">' + (pick + 1) + '</p><p class="big">' + TT.esc(prompts[pick]) + "</p>"; TT.sfx.ok(); });
  };
};

/* ---------- Color Hunt: spin a color → Show me something…! ---------- */
TT.G.colorHunt = function(colors, title){
  var st = TT.stage(title || "Color Hunt", "Find it at home · show it · say it!"), segs = colors.map(function(c){ return {color: c.pic.replace("color:", ""), label: ""}; });
  st.body.innerHTML = '<div class="wheelwrap">' + TT.wheelSvg(segs, "ch") + '<div class="wheelres" id="ch-res"><p class="hint">Spin the color wheel!</p></div></div>';
  st.foot.innerHTML = TT.btn("Spin", "TT.stg.reveal()", "go", "play") + TT.btn("1 minute", "TT.timer(1)", "", "clock");
  st.reveal = function(){
    var pick = Math.floor(Math.random() * colors.length), c = colors[pick];
    TT.spinTo("ch", colors.length, pick, function(){ var r = document.getElementById("ch-res"); if(r) r.innerHTML = TT.pic(c.pic, "lg") + '<p class="big">Show me something ' + TT.esc(c.w) + '!</p><p class="model">“It\'s a ' + TT.esc(c.w) + ' cup!”</p><p class="hint">No camera? Write it in the chat.</p>'; TT.sfx.ok(); TT.timer(1); });
  };
};

/* ---------- Find Pip's Mom: 12 dinosaurs, listen to the clue, click ---------- */
TT.SCENE_M1 = [
  {pic: "svg:M1/dino_red", big: 1, x: 2, y: 30}, {pic: "svg:M1/dino_blue", big: 0, x: 24, y: 58}, {pic: "svg:M1/dino_green", big: 1, x: 37, y: 22},
  {pic: "svg:M1/dino_yellow", big: 0, x: 60, y: 60}, {pic: "svg:M1/dino_orange", big: 1, x: 74, y: 28}, {pic: "svg:M1/dino_purple", big: 0, x: 3, y: 70},
  {pic: "svg:M1/dino_pink", big: 1, x: 40, y: 56}, {pic: "svg:M1/dino_brown", big: 0, x: 84, y: 66}, {pic: "svg:M1/dino_black", big: 1, x: 18, y: 8},
  {pic: "svg:M1/dino_white", big: 0, x: 62, y: 14}, {pic: "svg:M1/pip_mom", big: 1, x: 70, y: 46, mom: 1}, {pic: "svg:M1/pip_happy", big: 0, x: 26, y: 38}
];
TT.G.findMom = function(clues, title){
  var st = TT.stage(title || "Find Pip's Mom", "Listen to the clue · find the dinosaur"), F = {i: 0, show: false, done: {}};
  function draw(){
    var c = clues[F.i];
    st.body.innerHTML = '<div class="scene" style="background-image:url(assets/M1/valley_bg.svg)">' + TT.SCENE_M1.map(function(d, k){
      return '<button class="sd ' + (d.big ? "big" : "small") + (d.mom ? " mom" : "") + (F.done[k] ? " ok" : "") + '" style="left:' + d.x + "%;top:" + d.y + '%" data-k="' + k + '" onclick="TT.stg.pick(' + k + ',this)">' + TT.pic(d.pic) + "</button>";
    }).join("") + '</div><div class="clue"><span class="lbl">Clue ' + (F.i + 1) + " / " + clues.length + '</span><p class="' + (F.show ? "on" : "") + '">' + (F.show ? TT.esc(c.say) : "Listen to the teacher…") + "</p></div>";
    st.foot.innerHTML = TT.btn(F.show ? "Hide clue" : "Show clue", "TT.stg.reveal()", "go", "eye") + TT.btn("", "TT.stg.prev()", "sq", "left") + TT.btn("", "TT.stg.next()", "sq", "right");
  }
  st.pick = function(k, el){
    var c = clues[F.i], ok = TT.SCENE_M1[k].pic === c.answer;
    if(ok){ F.done[k] = 1; TT.sfx.ok(); el.classList.add("ok"); TT.boltSays(c.answer === "svg:M1/pip_mom" ? "Pip found his mom! Hooray!" : "Beep-boop! Great job!"); setTimeout(function(){ if(F.i < clues.length - 1){ F.i++; F.show = false; draw(); } }, 1500); }
    else { TT.sfx.no(); el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
  };
  st.reveal = function(){ F.show = !F.show; draw(); };
  st.next = function(){ if(F.i < clues.length - 1){ F.i++; F.show = false; draw(); } };
  st.prev = function(){ if(F.i > 0){ F.i--; F.show = false; draw(); } };
  draw();
};

/* ---------- Dino Describer: a random dinosaur, 30 seconds to describe it ---------- */
TT.G.describer = function(items, title, model){
  var st = TT.stage(title || "Dino Describer", "Describe your dinosaur!"), D = {it: null, big: 1, show: false, t: 0, id: null};
  function draw(){
    var it = D.it, sz = D.big ? "big" : "small", col = it ? it.w : "";
    st.body.innerHTML = it ? '<div class="desc"><div class="dframe ' + sz + '">' + TT.pic(it.pic) + '</div><div class="dside"><div class="ring" style="--p:' + (D.t / 30 * 100) + '"><b>' + D.t + "</b></div>" +
      '<div class="models ' + (D.show ? "on" : "") + '"><p><span class="role j">Junior</span>' + (D.big ? "Big" : "Small") + ". " + col.charAt(0).toUpperCase() + col.slice(1) + '.</p><p><span class="role c">Captain</span>It\'s a ' + sz + " " + col + " " + (model || "dinosaur") + ".</p></div></div></div>"
      : '<div class="cover"><img src="assets/global/bolt_pointing.svg" alt=""><p>Who\'s next? Get a dinosaur!</p></div>';
    st.foot.innerHTML = TT.btn("New dinosaur", "TT.stg.next()", "go", "shuffle") + TT.btn(D.show ? "Hide model" : "Show model", "TT.stg.reveal()", "", "eye") + TT.btn("Name Wheel", "TT.nameWheel()", "", "users");
  }
  st.next = function(){ clearInterval(D.id); D.it = items[Math.floor(Math.random() * items.length)]; D.big = Math.random() < .5 ? 1 : 0; D.show = false; D.t = 30; draw(); TT.sfx.pop();
    D.id = setInterval(function(){ D.t--; var r = st.body.querySelector(".ring"); if(r){ r.style.setProperty("--p", D.t / 30 * 100); r.querySelector("b").textContent = D.t; } if(D.t <= 0){ clearInterval(D.id); TT.sfx.end(); } }, 1000); };
  st.reveal = function(){ D.show = !D.show; draw(); };
  st.onclose = function(){ clearInterval(D.id); };
  draw();
};

/* ---------- Build-a-Dino: show / hide the parts ---------- */
TT.DPARTS = [
  {k: "neck", opts: [["neck_long", "a long neck"], ["neck_short", "a short neck"]]},
  {k: "head", opts: [["head_teeth", "big teeth"], ["head_horns", "horns"]]},
  {k: "tail", opts: [["tail_long", "a long tail"], ["tail_short", "a short tail"]]},
  {k: "legs", opts: [["legs_claws", "sharp claws"], ["legs", "four legs"]]},
  {k: "wings", opts: [["wings", "wings"], [null, "no wings"]]}
];
TT.G.buildDino = function(title){
  var st = TT.stage(title || "Build-a-Dino", "It has… · click a part"), B = {sel: {neck: null, head: null, tail: null, legs: null, wings: null}, hide: false};
  function sentence(){ var s = []; TT.DPARTS.forEach(function(g){ var v = B.sel[g.k]; if(v) g.opts.forEach(function(o){ if(o[0] === v) s.push("It has " + o[1] + "."); }); }); return s; }
  function draw(){
    var layers = ["tail", "legs", "body", "wings", "neck", "head"].map(function(k){ var f = k === "body" ? "body" : B.sel[k]; return f ? '<img src="assets/M1/dino_parts/' + f + '.svg" alt="">' : ""; }).join("");
    st.body.innerHTML = '<div class="build"><div class="dstack">' + layers + '</div><div class="bpanel">' + TT.DPARTS.map(function(g){
      return '<div class="bgrp">' + g.opts.map(function(o){ return '<button class="chip ' + (B.sel[g.k] === o[0] ? "on" : "") + '" onclick="TT.stg.set(\'' + g.k + "'," + (o[0] ? "'" + o[0] + "'" : "null") + ')">' + o[1] + "</button>"; }).join("") + "</div>";
    }).join("") + '<div class="say ' + (B.hide ? "" : "on") + '">' + (sentence().map(function(s){ return "<p>" + s + "</p>"; }).join("") || "<p>Build a dinosaur!</p>") + "</div></div></div>";
    st.foot.innerHTML = TT.btn("Random dinosaur", "TT.stg.next()", "go", "shuffle") + TT.btn(B.hide ? "Show sentences" : "Hide sentences", "TT.stg.reveal()", "", "eye") + TT.btn("Clear", "TT.stg.clear()", "", "reset");
  }
  st.set = function(k, v){ B.sel[k] = B.sel[k] === v ? null : v; TT.sfx.pop(); draw(); };
  st.next = function(){ TT.DPARTS.forEach(function(g){ B.sel[g.k] = g.opts[Math.floor(Math.random() * g.opts.length)][0]; }); B.hide = true; draw(); TT.sfx.ok(); };
  st.reveal = function(){ B.hide = !B.hide; draw(); };
  st.clear = function(){ for(var k in B.sel) B.sel[k] = null; B.hide = false; draw(); };
  draw();
};

/* ---------- Guess the Dino: clues one by one, click the answer ---------- */
TT.G.riddles = function(riddles, title){
  var st = TT.stage(title || "Guess the Dino", "Listen to the clues · Which dinosaur is it?"), R = {i: 0, n: 1, ok: false};
  var opts = []; riddles.forEach(function(r){ if(opts.indexOf(r.answer) < 0) opts.push(r.answer); });
  function draw(){
    var r = riddles[R.i];
    st.body.innerHTML = '<div class="rid"><div class="clues">' + r.clues.map(function(c, k){ return '<p class="' + (k < R.n ? "on" : "") + '">' + (k < R.n ? TT.esc(c) : "…") + "</p>"; }).join("") + '</div><div class="opts">' + opts.map(function(o, k){
      return '<button class="opt ' + (R.ok && o === r.answer ? "ok" : "") + '" onclick="TT.stg.pick(' + k + ',this)"><b>' + (k + 1) + "</b>" + TT.pic(o) + "</button>"; }).join("") + "</div></div>";
    st.foot.innerHTML = TT.btn("Next clue", "TT.stg.reveal()", "go", "eye") + TT.btn("", "TT.stg.prev()", "sq", "left") + '<span class="count">Riddle ' + (R.i + 1) + " / " + riddles.length + "</span>" + TT.btn("", "TT.stg.next()", "sq", "right");
  }
  st.pick = function(k, el){ var r = riddles[R.i]; if(opts[k] === r.answer){ R.ok = true; R.n = r.clues.length; TT.sfx.ok(); draw(); TT.boltSays(); } else { TT.sfx.no(); el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); } };
  st.reveal = function(){ var r = riddles[R.i]; if(R.n < r.clues.length){ R.n++; TT.sfx.pop(); draw(); } };
  st.next = function(){ R.i = (R.i + 1) % riddles.length; R.n = 1; R.ok = false; draw(); };
  st.prev = function(){ R.i = (R.i - 1 + riddles.length) % riddles.length; R.n = 1; R.ok = false; draw(); };
  draw();
};

/* ---------- Quiz board (Volcano Escape …): stones in order, ✓ lights the stone ---------- */
TT.G.board = function(quiz, opt){
  // opt: {svg: "volcano_board", prefix: "stone", title, sub, crystal, stamp}
  var st = TT.stage(opt.title, opt.sub || "Answer to light the next stone!", "boardst"), Q = {done: 0, open: -1};
  st.body.innerHTML = '<div class="board">' + TT.inline(opt.svg, "bsvg") + '<div class="bq" id="bq"></div></div>';
  var el = function(i){ return st.body.querySelector("#" + opt.prefix + TT.pad(i + 1)); };
  function paint(){
    quiz.forEach(function(_, i){ var e = el(i); if(!e) return; e.classList.add("st"); e.classList.toggle("lit", i < Q.done); e.classList.toggle("next", i === Q.done); e.style.cursor = i === Q.done ? "pointer" : "default"; e.onclick = i === Q.done ? function(){ ask(i); } : null; });
    st.foot.innerHTML = '<span class="count">' + Q.done + " / " + quiz.length + "</span>" + TT.btn("Next question", "TT.stg.reveal()", "go", "play") + TT.btn("Start again", "TT.stg.restart()", "", "reset");
  }
  function ask(i){
    var q = quiz[i]; Q.open = i;
    st.body.querySelector("#bq").innerHTML = '<div class="qcard"><span class="cat">' + TT.esc(q.cat) + " · " + (i + 1) + "</span>" + (q.pic ? TT.pic(q.pic, "md") : "") + '<p class="q">' + TT.esc(q.q) + '</p><p class="a" id="qa">' + TT.esc(q.a) + "</p>" +
      '<div class="qbtns">' + TT.btn("Answer", "document.getElementById('qa').classList.add('on')", "", "eye") + TT.btn("Tick ✓", "TT.stg.right('tick')", "tick", "check") + TT.btn("Tock ✓", "TT.stg.right('tock')", "tock", "check") + TT.btn("Try again", "TT.stg.again()", "", "reset") + "</div></div>";
  }
  st.right = function(team){ TT.score(team, 1); Q.done++; st.body.querySelector("#bq").innerHTML = ""; TT.sfx.ok(); paint(); if(Q.done >= quiz.length){ var bs = st.body.querySelector(".bsvg"); if(bs) bs.classList.add("done"); setTimeout(function(){ TT.unlock(opt.crystal, opt.stamp); }, 700); } };
  st.again = function(){ TT.boltSays("Oops! Try again! Help your team!"); };
  st.reveal = function(){ if(Q.done < quiz.length) ask(Q.done); };
  st.restart = function(){ Q.done = 0; st.body.querySelector("#bq").innerHTML = ""; paint(); };
  paint();
};

/* ---------- Memory Chain: click the items in the order the children say them ---------- */
TT.G.chain = function(chain, title){
  var st = TT.stage(title || "Memory Chain", "Repeat the list and add one more!"), C = {list: [], hide: false};
  function draw(){
    st.body.innerHTML = '<div class="chain"><p class="start">' + TT.esc(chain.start) + '</p><div class="clist ' + (C.hide ? "hid" : "") + '">' + (C.list.map(function(k, n){ var it = chain.items[k]; return '<div class="ci"><b>' + (n + 1) + "</b>" + TT.pic(it.pic, "md") + "<span>" + TT.esc(it.w) + "</span></div>"; }).join("") || '<p class="hint">Click the things the children say, in order.</p>') +
      '</div><div class="palette">' + chain.items.map(function(it, k){ return '<button class="pi ' + (C.list.indexOf(k) >= 0 ? "used" : "") + '" onclick="TT.stg.add(' + k + ')">' + TT.pic(it.pic, "sm") + "<span>" + TT.esc(it.w) + "</span></button>"; }).join("") + "</div></div>";
    st.foot.innerHTML = TT.btn(C.hide ? "Show the list" : "Hide the list", "TT.stg.reveal()", "go", "eye") + TT.btn("Undo", "TT.stg.undo()", "", "left") + TT.btn("New chain", "TT.stg.clear()", "", "reset");
  }
  st.add = function(k){ if(C.list.indexOf(k) < 0){ C.list.push(k); TT.sfx.pop(); draw(); } };
  st.undo = function(){ C.list.pop(); draw(); };
  st.clear = function(){ C.list = []; C.hide = false; draw(); };
  st.reveal = function(){ C.hide = !C.hide; draw(); };
  draw();
};

/* ---------- Avatar Builder ---------- */
TT.G.avatar = function(){
  var st = TT.stage("Avatar Builder", "Choose a suit, a gadget and an explorer name"), A = {k: 0};
  function draw(){
    var K = TT.S.kids[A.k];
    st.body.innerHTML = '<div class="avb"><div class="kidtabs">' + TT.S.kids.map(function(k, i){ return '<button class="' + (i === A.k ? "on" : "") + '" onclick="TT.stg.kid(' + i + ')"><img src="assets/global/avatar_suit_' + (k.suit || 1) + '.svg" alt=""><span>' + TT.esc(k.name || "Name " + (i + 1)) + "</span></button>"; }).join("") + "</div>" +
      '<div class="avmain"><div class="avshow"><img class="av" src="assets/global/avatar_suit_' + (K.suit || 1) + '.svg" alt=""><img class="gd" src="assets/global/gadget_' + (K.gadget || 1) + '.svg" alt=""></div><div class="avpick">' +
      '<label>Name<input value="' + TT.esc(K.name) + '" maxlength="18" placeholder="First name" oninput="TT.S.kids[' + A.k + '].name=this.value;TT.save()"></label>' +
      '<label>Explorer name<input value="' + TT.esc(K.explorer) + '" maxlength="24" placeholder="Explorer Sofi" oninput="TT.S.kids[' + A.k + '].explorer=this.value;TT.save();TT.stg.say()"></label>' +
      "<h4>Suit</h4><div class=\"row\">" + [1, 2, 3, 4, 5, 6].map(function(n){ return '<button class="thumb ' + (K.suit === n ? "on" : "") + '" onclick="TT.stg.set(\'suit\',' + n + ')"><img src="assets/global/avatar_suit_' + n + '.svg" alt=""><i class="num">' + n + '</i></button>'; }).join("") + "</div>" +
      "<h4>Gadget</h4><div class=\"row\">" + [1, 2, 3, 4, 5, 6].map(function(n){ return '<button class="thumb ' + (K.gadget === n ? "on" : "") + '" onclick="TT.stg.set(\'gadget\',' + n + ')"><img src="assets/global/gadget_' + n + '.svg" alt=""><i class="num">' + n + '</i></button>'; }).join("") + "</div>" +
      '<p class="model" id="av-say"></p></div></div></div>';
    st.foot.innerHTML = TT.btn("", "TT.stg.prev()", "sq", "left") + TT.btn("Next traveler", "TT.stg.next()", "go", "right") + TT.btn("Done", "TT.close()", "", "check");
    st.say();
  }
  st.say = function(){ var K = TT.S.kids[A.k], e = document.getElementById("av-say"); if(e) e.textContent = "“My name is " + (K.explorer || K.name || "…") + ".”"; };
  st.kid = function(i){ A.k = i; draw(); };
  st.set = function(k, n){ TT.S.kids[A.k][k] = n; TT.save(); TT.sfx.pop(); draw(); };
  st.next = function(){ A.k = (A.k + 1) % 8; draw(); };
  st.prev = function(){ A.k = (A.k + 7) % 8; draw(); };
  draw();
};

/* ---------- Mission Message: Clockwell's hologram, line by line ---------- */
TT.G.message = function(story, title){
  var st = TT.stage(title || "Mission Message", "A message from Professor Clockwell"), M = {n: 0};
  var lines = story.msg.concat(story.bolt ? ["__bolt__"] : []);
  function draw(){
    var said = lines.slice(0, M.n + 1);
    st.body.innerHTML = '<div class="msg"><img class="holo" src="assets/global/clockwell_message.svg" alt=""><div class="bubbles">' + said.map(function(l, k){
      return l === "__bolt__" ? '<div class="bub bolt"><img src="assets/global/bolt_happy.svg" alt=""><p>' + TT.esc(story.bolt) + "</p></div>" : '<div class="bub' + (k === said.length - 1 ? " type" : "") + '"><p>' + TT.esc(l) + "</p></div>";
    }).join("") + "</div></div>";
    st.foot.innerHTML = TT.btn(M.n < lines.length - 1 ? "Next line" : "From the start", "TT.stg.reveal()", "go", "play");
  }
  st.reveal = function(){ M.n = M.n < lines.length - 1 ? M.n + 1 : 0; TT.sfx.pop(); draw(); };
  st.next = st.reveal;
  draw();
};

/* ---------- Energy Break ---------- */
TT.G.energy = function(){
  var A = [["stand", "Stand up!"], ["stretch", "Stretch!"], ["jump", "Jump!"], ["sit", "Sit down!"]], st = TT.stage("Energy Break", "Listen and do! · Clockwell says…"), E = {i: -1};
  function draw(){ st.body.innerHTML = '<div class="energy4">' + A.map(function(a, k){ return '<div class="ea ' + (k === E.i ? "on" : "") + '">' + TT.pic("icon:" + a[0], "lg") + "<p>" + a[1] + "</p></div>"; }).join("") + "</div>"; st.foot.innerHTML = TT.btn("Next action", "TT.stg.reveal()", "go", "play") + TT.btn("Random", "TT.stg.rand()", "", "shuffle"); }
  st.reveal = function(){ E.i = (E.i + 1) % A.length; TT.sfx.pop(); draw(); };
  st.rand = function(){ E.i = Math.floor(Math.random() * A.length); TT.sfx.pop(); draw(); };
  draw();
};

// English models quoted inside a Spanish teacher note: "Nombre: 'My name is…' (…)" → "My name is…"
TT.enq = function(s){ var out = [], re = /(^|[\s(:¿¡"“])['‘](.+?)['’](?=[\s.,;:)!?]|$)/g, m; while((m = re.exec(String(s || "")))) out.push(m[2]); return out.join("  /  "); };
/* ---------- Crystal Challenge: everyone speaks → unlock ---------- */
TT.G.turns = function(S, opt){
  var st = TT.stage("Crystal Challenge", TT.CRYSTALS[S.n - 1][0] + " · everyone speaks!"), N = TT.names(), T = {on: {}};
  function draw(){
    var all = N.every(function(_, i){ return T.on[i]; });
    st.body.innerHTML = '<div class="turns"><div class="say2"><p class="task">' + TT.esc(S.crystal.say_en) + '</p><div class="two"><div><span class="role j">Junior</span><p>' + TT.esc(TT.enq(S.crystal.junior) || S.crystal.say_en) + '</p></div><div><span class="role c">Captain</span><p>' + TT.esc(TT.enq(S.crystal.captain) || S.crystal.say_en) + "</p></div></div></div>" +
      '<div class="tgrid">' + N.map(function(k, i){ return '<button class="tk ' + (T.on[i] ? "on" : "") + '" onclick="TT.stg.tog(' + i + ')"><img src="assets/global/avatar_suit_' + (k.suit || 1) + '.svg" alt=""><span>' + TT.esc(k.name) + "</span>" + (T.on[i] ? TT.ico("check") : "") + "</button>"; }).join("") + "</div>" +
      '<div class="cprog"><img src="assets/global/crystal_' + TT.pad(S.n) + '.svg" alt="" style="opacity:' + (0.25 + 0.75 * Object.keys(T.on).length / N.length) + '"><p>' + Object.keys(T.on).length + " / " + N.length + "</p></div></div>";
    st.foot.innerHTML = TT.btn("Unlock the crystal", "TT.stg.go()", all ? "go glow" : "", "star") + TT.btn("Name Wheel", "TT.nameWheel()", "", "users");
  }
  st.tog = function(i){ if(T.on[i]) delete T.on[i]; else { T.on[i] = 1; TT.sfx.ok(); } draw(); };
  st.go = function(){ TT.close(); TT.unlock(S.n, opt && opt.stamp); };
  draw();
};

/* ---------- Summer Extra / Team Challenge / Time Log cards ---------- */
TT.G.prompts = function(title, sub, prompts, items, extraBtns){
  var st = TT.stage(title, sub), P = {i: 0};
  function draw(){
    st.body.innerHTML = '<div class="prom">' + (prompts && prompts.length ? '<p class="big">' + TT.esc(prompts[P.i]) + '</p><p class="count">' + (P.i + 1) + " / " + prompts.length + "</p>" : "") +
      (items && items.length ? '<div class="pgrid">' + items.map(function(it){ return '<div class="pc">' + TT.pic(it.pic, "md") + "<span>" + TT.esc(it.w) + "</span></div>"; }).join("") + "</div>" : "") + "</div>";
    st.foot.innerHTML = (prompts && prompts.length > 1 ? TT.btn("", "TT.stg.prev()", "sq", "left") + TT.btn("Next", "TT.stg.next()", "go", "right") : "") + (extraBtns || "");
  }
  st.next = st.reveal = function(){ if(prompts && prompts.length){ P.i = (P.i + 1) % prompts.length; draw(); } };
  st.prev = function(){ if(prompts && prompts.length){ P.i = (P.i - 1 + prompts.length) % prompts.length; draw(); } };
  draw();
};
TT.G.timeLog = function(S, last){
  var st = TT.stage("Time Log", "One word or one sentence from today");
  st.body.innerHTML = '<div class="tlog"><div class="tl1"><img src="assets/global/crystal_' + TT.pad(S.n) + '.svg" alt=""><p class="big">One word from today?</p><p class="hint">Everyone says one word or one sentence.</p></div>' +
    '<div class="tl2"><img src="assets/global/' + (last ? "clockwell_surprised" : "bolt_pointing") + '.svg" alt=""><div><span class="lbl">Next time…</span><p class="big">' + TT.esc(S.story.next_en) + "</p></div></div></div>";
  st.foot.innerHTML = TT.btn("Name Wheel", "TT.nameWheel()", "go", "users") + (TT.won(S.n) ? '<span class="count">' + TT.CRYSTALS[S.n - 1][0] + " saved ✓</span>" : TT.btn("Save the crystal", "TT.close();TT.unlock(" + S.n + ")", "", "star"));
};
