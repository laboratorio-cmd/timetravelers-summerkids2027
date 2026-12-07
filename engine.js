/* =====================================================================
   TIME TRAVELERS · Game Hub — core: storage, toolbar, stage, crystals, setup
   Plain JavaScript, works from file:// and any static hosting. No external files.
   ===================================================================== */
var TT = window.TT || {};
TT.CRYSTALS = [
  ["Dawn Crystal", "#FFB703"], ["Leaf Crystal", "#52B788"], ["Lava Crystal", "#E85D04"],
  ["Sand Crystal", "#E9C46A"], ["Lotus Crystal", "#F28AB2"], ["Pharaoh Crystal", "#C9A227"],
  ["Feast Crystal", "#9D4EDD"], ["Shield Crystal", "#4361EE"], ["Dragon Crystal", "#D00000"],
  ["Ocean Crystal", "#0096C7"], ["Compass Crystal", "#2A9D8F"], ["Storm Crystal", "#6C757D"],
  ["Circuit Crystal", "#00F5D4"], ["Sky Crystal", "#90E0EF"], ["Time Crystal", "#BDE0FE"]
];
TT.ERAS = [
  {n: 1, name: "Dinosaur Valley", when: "66 million years ago", c: "#2D6A4F", c2: "#95D5B2", a: "#E85D04"},
  {n: 2, name: "Ancient Egypt", when: "2500 BC", c: "#C9A227", c2: "#F4E3B1", a: "#0077B6"},
  {n: 3, name: "Medieval Castle", when: "The year 1200", c: "#5A189A", c2: "#E0D4F5", a: "#D00000"},
  {n: 4, name: "Pirate Seas", when: "The year 1700", c: "#0077B6", c2: "#CAF0F8", a: "#F4A261"},
  {n: 5, name: "Future City", when: "The year 3000", c: "#3A0CA3", c2: "#E0FBFC", a: "#00F5D4"}
];
TT.BOLT = ["Beep-boop! Great job!", "Energy level: 100%!", "Energy up!", "Super speaking!", "Help your team!", "You can do it!", "Wow! Amazing English!", "Beep! Try again!", "Time Travelers rock!", "Big smile, big voice!"];

/* ---------- storage (localStorage, never breaks the page) ---------- */
TT.KEY = "tt_summerkids27_v1";
TT.S = (function(){
  var d = {kids: [], crystals: [], stamps: [], unlockAll: false, score: {tick: 0, tock: 0}, mute: false};
  try{ var s = JSON.parse(localStorage.getItem(TT.KEY) || "null"); if(s) for(var k in s) d[k] = s[k]; }catch(e){}
  while(d.kids.length < 8) d.kids.push({name: "", team: d.kids.length % 2 ? "tock" : "tick", suit: d.kids.length % 6 + 1, gadget: d.kids.length % 6 + 1, explorer: ""});
  return d;
})();
TT.save = function(){ try{ localStorage.setItem(TT.KEY, JSON.stringify(TT.S)); }catch(e){} };

/* ---------- tiny helpers ---------- */
TT.$ = function(s, r){ return (r || document).querySelector(s); };
TT.$$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
TT.esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); };
TT.shuffle = function(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
TT.reduced = function(){ return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
TT.pad = function(n){ return (n < 10 ? "0" : "") + n; };
TT.names = function(){
  var k = TT.S.kids.filter(function(x){ return x.name && x.name.trim(); });
  return k.length ? k : TT.S.kids.map(function(x, i){ return {name: "Traveler " + (i + 1), team: x.team, suit: x.suit, gadget: x.gadget, placeholder: true}; });
};
// picture tokens → HTML (icon:… svg:… num:… color:…)
TT.pic = function(t, cls){
  t = String(t || ""); var i = t.indexOf(":"), k = t.slice(0, i), v = t.slice(i + 1), c = "pic" + (cls ? " " + cls : "");
  if(k === "icon") return '<img class="' + c + '" src="assets/M' + (TT.MISSION || 1) + '/icons/icon_' + v + '.svg" alt="">';
  if(k === "svg") return '<img class="' + c + '" src="assets/' + v.replace("M1/dino_parts/", "M1/dino_parts_crop/") + '.svg" alt="">';
  if(k === "num") return '<div class="' + c + ' num"><span>' + TT.esc(v) + '</span></div>';
  if(k === "color") return '<div class="' + c + ' swatch" style="--c:' + v + '"></div>';
  return '<div class="' + c + ' missing">?</div>';
};
// small line icons (no fonts needed)
TT.ico = function(n){
  var P = {
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.3c2.6.2 4.4 2 5 5"/>',
    sound: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>',
    mute: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/>',
    reset: '<path d="M4 12a8 8 0 108-8 8.5 8.5 0 00-6 2.5L4 8"/><path d="M4 3v5h5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>', left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    shuffle: '<path d="M3 6h4l10 12h4M3 18h4l3-3.6M14 9.6L17 6h4M18 3l3 3-3 3M18 15l3 3-3 3"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>', check: '<path d="M4.5 12.5l5 5 10-11"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    home: '<path d="M3.5 11L12 4l8.5 7M6 9.5V20h12V9.5"/>', star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>'
  };
  return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || "") + "</svg>";
};

/* ---------- sound (WebAudio, gentle) ---------- */
TT.ac = null;
TT.tone = function(seq){
  if(TT.S.mute) return;
  try{
    TT.ac = TT.ac || new (window.AudioContext || window.webkitAudioContext)();
    var t0 = TT.ac.currentTime + .02;
    seq.forEach(function(s){
      var o = TT.ac.createOscillator(), g = TT.ac.createGain();
      o.type = s.w || "sine"; o.frequency.value = s.f;
      g.gain.setValueAtTime(0, t0 + s.t); g.gain.linearRampToValueAtTime(s.v || .18, t0 + s.t + .02); g.gain.exponentialRampToValueAtTime(.001, t0 + s.t + s.d);
      o.connect(g); g.connect(TT.ac.destination); o.start(t0 + s.t); o.stop(t0 + s.t + s.d + .05);
    });
  }catch(e){}
};
TT.sfx = {
  ok: function(){ TT.tone([{f: 660, t: 0, d: .18}, {f: 880, t: .12, d: .28}]); },
  no: function(){ TT.tone([{f: 330, t: 0, d: .22, w: "triangle", v: .12}]); },
  pop: function(){ TT.tone([{f: 520, t: 0, d: .12, v: .12}]); },
  chime: function(){ TT.tone([{f: 784, t: 0, d: .5}, {f: 988, t: .18, d: .5}, {f: 1175, t: .36, d: .8}]); },
  end: function(){ TT.tone([{f: 523, t: 0, d: .4}, {f: 659, t: .35, d: .4}, {f: 784, t: .7, d: .9}]); },
  tick: function(){ TT.tone([{f: 1200, t: 0, d: .04, v: .05}]); }
};

/* ---------- toolbar: team score · timer · names · Bolt says · sound ---------- */
TT.toolbar = function(){
  var b = document.createElement("div"); b.className = "tbar"; b.id = "tbar";
  b.innerHTML =
    '<div class="team tick"><img src="assets/global/team_tick.svg" alt=""><b>Tick</b><button class="sq" onclick="TT.score(\'tick\',-1)" title="−1">' + TT.ico("minus") + '</button><span id="sc-tick">0</span><button class="sq" onclick="TT.score(\'tick\',1)" title="+1">' + TT.ico("plus") + '</button></div>' +
    '<div class="team tock"><img src="assets/global/team_tock.svg" alt=""><b>Tock</b><button class="sq" onclick="TT.score(\'tock\',-1)" title="−1">' + TT.ico("minus") + '</button><span id="sc-tock">0</span><button class="sq" onclick="TT.score(\'tock\',1)" title="+1">' + TT.ico("plus") + '</button></div>' +
    '<button class="sq" onclick="TT.scoreReset()" title="New session: scores back to 0">' + TT.ico("reset") + '</button>' +
    '<div class="timer">' + TT.ico("clock") + [1, 3, 5, 10].map(function(m){ return '<button onclick="TT.timer(' + m + ')">' + m + '′</button>'; }).join("") + '<div class="sand"><i id="tm-bar"></i></div><span id="tm-left">–</span></div>' +
    '<button class="tb" onclick="TT.nameWheel()">' + TT.ico("users") + '<span>Names</span></button>' +
    '<button class="tb bolt" onclick="TT.boltSays()"><img src="assets/global/bolt_happy.svg" alt=""><span>Bolt says</span></button>' +
    '<button class="sq" id="tb-mute" onclick="TT.mute()" title="Sound on / off">' + TT.ico(TT.S.mute ? "mute" : "sound") + '</button>';
  document.body.appendChild(b);
  TT.score("tick", 0); TT.score("tock", 0);
};
TT.score = function(t, d){
  TT.S.score[t] = Math.max(0, (TT.S.score[t] || 0) + d); TT.save();
  var e = document.getElementById("sc-" + t); if(e){ e.textContent = TT.S.score[t]; if(d){ e.classList.remove("bump"); void e.offsetWidth; e.classList.add("bump"); } }
  if(d > 0) TT.sfx.pop();
};
TT.scoreReset = function(){ TT.S.score = {tick: 0, tock: 0}; TT.save(); TT.score("tick", 0); TT.score("tock", 0); };
TT.mute = function(){ TT.S.mute = !TT.S.mute; TT.save(); var b = document.getElementById("tb-mute"); if(b) b.innerHTML = TT.ico(TT.S.mute ? "mute" : "sound"); };

/* timer with a sand bar */
TT.T = {total: 0, left: 0, id: null, last: 3};
TT.timer = function(m){
  clearInterval(TT.T.id); TT.T.last = m || TT.T.last; TT.T.total = TT.T.left = TT.T.last * 60;
  TT.tdraw(); TT.T.id = setInterval(function(){
    TT.T.left--; TT.tdraw();
    if(TT.T.left <= 5 && TT.T.left > 0) TT.sfx.tick();
    if(TT.T.left <= 0){ clearInterval(TT.T.id); TT.T.id = null; TT.sfx.end(); var t = document.querySelector(".timer"); if(t){ t.classList.add("done"); setTimeout(function(){ t.classList.remove("done"); }, 4000); } }
  }, 1000);
};
TT.timerToggle = function(){ if(TT.T.id){ clearInterval(TT.T.id); TT.T.id = null; var l = document.getElementById("tm-left"); if(l) l.textContent += " ❚❚"; } else if(TT.T.left > 0){ TT.T.total = TT.T.total || TT.T.left; var keep = TT.T.left; TT.timer(); TT.T.left = keep; TT.tdraw(); } else TT.timer(); };
TT.tdraw = function(){
  var l = document.getElementById("tm-left"), b = document.getElementById("tm-bar");
  if(l) l.textContent = Math.floor(TT.T.left / 60) + ":" + TT.pad(TT.T.left % 60);
  if(b) b.style.width = (TT.T.total ? TT.T.left / TT.T.total * 100 : 0) + "%";
  var s = document.getElementById("st-timer"); if(s) s.textContent = l ? l.textContent : "";
};

/* Bolt says */
TT.boltSays = function(txt){
  var old = document.getElementById("boltpop"); if(old) old.remove();
  var d = document.createElement("div"); d.id = "boltpop"; d.className = "boltpop";
  d.innerHTML = '<img src="assets/global/bolt_' + TT.shuffle(["happy", "excited", "celebrate"])[0] + '.svg" alt=""><p>' + TT.esc(txt || TT.shuffle(TT.BOLT)[0]) + "</p>";
  document.body.appendChild(d); TT.sfx.pop();
  setTimeout(function(){ d.classList.add("out"); setTimeout(function(){ d.remove(); }, 400); }, 2600);
};

/* ---------- stage: full-screen game window ---------- */
TT.stg = null;
TT.stage = function(title, sub, cls){
  TT.close();
  var o = document.createElement("div"); o.className = "stage " + (cls || ""); o.id = "stage";
  o.innerHTML = '<div class="sthead"><div><b>' + TT.esc(title) + '</b>' + (sub ? '<span>' + TT.esc(sub) + "</span>" : "") + '</div><span class="sttimer" id="st-timer"></span><button class="sq" onclick="TT.close()" title="Close (Esc)">' + TT.ico("x") + '</button></div><div class="stbody" id="stbody"></div><div class="stfoot" id="stfoot"></div>';
  document.body.appendChild(o); document.body.classList.add("stage-on");
  TT.stg = {el: o, body: o.querySelector("#stbody"), foot: o.querySelector("#stfoot"), reveal: null, next: null, prev: null};
  TT.tdraw();
  return TT.stg;
};
TT.close = function(){ var o = document.getElementById("stage"); if(o){ o.remove(); } document.body.classList.remove("stage-on"); if(TT.stg && TT.stg.onclose) TT.stg.onclose(); TT.stg = null; };
TT.btn = function(label, fn, cls, ico){ return '<button class="btn ' + (cls || "") + '" onclick="' + fn + '">' + (ico ? TT.ico(ico) : "") + "<span>" + label + "</span></button>"; };
document.addEventListener("keydown", function(e){
  var t = e.target, typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
  if(e.key === "Escape"){ if(document.getElementById("modal")) TT.modalClose(); else TT.close(); return; }
  if(typing) return;
  if((e.key === "t" || e.key === "T") && !e.ctrlKey && !e.metaKey){ TT.timerToggle(); e.preventDefault(); return; }
  if(!TT.stg) return;
  if(e.key === " " && TT.stg.reveal){ TT.stg.reveal(); e.preventDefault(); }
  if(e.key === "ArrowRight" && TT.stg.next){ TT.stg.next(); e.preventDefault(); }
  if(e.key === "ArrowLeft" && TT.stg.prev){ TT.stg.prev(); e.preventDefault(); }
});

/* ---------- modal (setup, questions) ---------- */
TT.modal = function(html, cls){
  TT.modalClose();
  var m = document.createElement("div"); m.id = "modal"; m.className = "modal"; m.innerHTML = '<div class="mbox ' + (cls || "") + '">' + html + "</div>";
  m.addEventListener("click", function(e){ if(e.target === m) TT.modalClose(); });
  document.body.appendChild(m); return m.firstChild;
};
TT.modalClose = function(){ var m = document.getElementById("modal"); if(m) m.remove(); };

/* ---------- name wheel: no repeats until everyone had a turn ---------- */
TT.NW = {left: [], angle: 0};
TT.nameWheel = function(){
  var N = TT.names(), st = TT.stage("Name Wheel", "Who's next? · no repeats until everyone has a turn", "wheelst");
  var segs = N.map(function(k){ return {label: k.name, color: k.team === "tock" ? "#F5A000" : "#0B5FBF"}; });
  st.body.innerHTML = '<div class="wheelwrap">' + TT.wheelSvg(segs, "nw") + '<div class="wheelres" id="nw-res"><p class="hint">Press <b>Spin</b> (or the space bar)</p></div></div>';
  st.foot.innerHTML = TT.btn("Spin", "TT.nameSpin()", "go", "play") + TT.btn("New round", "TT.NW.left=[];TT.nameSpin(true)", "", "reset");
  st.reveal = TT.nameSpin;
};
TT.nameSpin = function(onlyReset){
  var N = TT.names();
  if(!TT.NW.left.length || TT.NW.left.some(function(i){ return i >= N.length; })) TT.NW.left = N.map(function(_, i){ return i; });
  if(onlyReset === true){ var r0 = document.getElementById("nw-res"); if(r0) r0.innerHTML = '<p class="hint">New round: everyone is back in the wheel.</p>'; return; }
  var pick = TT.NW.left.splice(Math.floor(Math.random() * TT.NW.left.length), 1)[0];
  TT.spinTo("nw", N.length, pick, function(){
    var k = N[pick], r = document.getElementById("nw-res");
    if(r) r.innerHTML = '<img class="av" src="assets/global/avatar_suit_' + (k.suit || 1) + '.svg" alt=""><div><p class="big">' + TT.esc(k.name) + '</p><p class="tm ' + (k.team || "tick") + '">Team ' + (k.team === "tock" ? "Tock" : "Tick") + '</p><p class="hint">' + (TT.NW.left.length ? TT.NW.left.length + " still to go" : "Everyone had a turn!") + "</p></div>";
    TT.sfx.ok();
  });
};
// generic SVG wheel
TT.wheelSvg = function(segs, id){
  var n = segs.length, R = 200, out = '<div class="wheel"><svg viewBox="-210 -210 420 420" id="' + id + '-svg"><g id="' + id + '-rot">';
  segs.forEach(function(s, i){
    var a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2, mid = (a0 + a1) / 2;
    var x0 = R * Math.cos(a0), y0 = R * Math.sin(a0), x1 = R * Math.cos(a1), y1 = R * Math.sin(a1);
    var col = s.color || ["#0B5FBF", "#1AA3EE", "#F5A000", "#2D6A4F", "#9D4EDD", "#E85D04", "#2A9D8F", "#D00000"][i % 8];
    out += '<path d="M0 0L' + x0.toFixed(1) + " " + y0.toFixed(1) + "A" + R + " " + R + " 0 " + (a1 - a0 > Math.PI ? 1 : 0) + " 1 " + x1.toFixed(1) + " " + y1.toFixed(1) + 'Z" fill="' + col + '" stroke="#fff" stroke-width="3"/>';
    if(s.label != null){
      var deg = mid * 180 / Math.PI, flip = Math.cos(mid) < 0, lab = String(s.label); if(lab.length > 16) lab = lab.slice(0, 15) + "…";
      out += '<text x="' + (R * .58 * Math.cos(mid)).toFixed(1) + '" y="' + (R * .58 * Math.sin(mid)).toFixed(1) + '" transform="rotate(' + (flip ? deg + 180 : deg).toFixed(1) + " " + (R * .58 * Math.cos(mid)).toFixed(1) + " " + (R * .58 * Math.sin(mid)).toFixed(1) + ')" text-anchor="middle" dominant-baseline="middle" fill="' + (s.dark ? "#0A2540" : "#fff") + '" font-size="' + (n > 8 ? 17 : 21) + '" font-weight="800">' + TT.esc(lab) + "</text>";
    }
  });
  return out + '</g><circle r="26" fill="#fff" stroke="#0A2540" stroke-opacity=".6" stroke-width="3"/><circle r="9" fill="#F5A000"/></svg><div class="pointer"></div></div>';
};
TT.spinTo = function(id, n, idx, done){
  var g = document.getElementById(id + "-rot"); if(!g){ if(done) done(); return; }
  var seg = 360 / n, target = 360 - (idx * seg + seg / 2), cur = TT.NW[id] || 0;
  var turns = TT.reduced() ? 0 : 5, end = cur - (cur % 360) + turns * 360 + target + (Math.random() - .5) * seg * .6;
  if(end <= cur) end += 360;
  TT.NW[id] = end;
  g.style.transition = TT.reduced() ? "none" : "transform 3.2s cubic-bezier(.12,.67,.15,1)";
  g.style.transform = "rotate(" + end + "deg)";
  var tk = TT.reduced() ? null : setInterval(TT.sfx.tick, 160);
  setTimeout(function(){ clearInterval(tk); if(done) done(); }, TT.reduced() ? 50 : 3250);
};

/* ---------- crystals ---------- */
TT.won = function(n){ return TT.S.crystals.indexOf(n) >= 0; };
TT.unlock = function(n, stamp){
  var C = TT.CRYSTALS[n - 1], first = !TT.won(n);
  if(first){ TT.S.crystals.push(n); }
  if(stamp && TT.S.stamps.indexOf(stamp) < 0) TT.S.stamps.push(stamp);
  TT.save();
  var o = document.createElement("div"); o.className = "unlock"; o.id = "unlock";
  var conf = ""; for(var i = 0; i < 36; i++) conf += '<i style="--x:' + (Math.random() * 100).toFixed(0) + "%;--d:" + (Math.random() * .8).toFixed(2) + "s;--r:" + (Math.random() * 360).toFixed(0) + "deg;--c:" + ["#FFB703", "#1AA3EE", "#52B788", "#F28AB2", "#F5A000", C[1]][i % 6] + '"></i>';
  o.innerHTML = '<div class="confetti">' + conf + '</div><div class="ubox" style="--glow:' + C[1] + '"><p class="kick">Crystal Unlocked!</p><img class="ucrystal" src="assets/global/crystal_' + TT.pad(n) + '.svg" alt=""><h2>' + C[0] + '</h2><p class="energy">Energy: <b>' + TT.S.crystals.length + " / 15</b></p>" +
    (stamp ? '<img class="ustamp" src="assets/M' + stamp + "/stamp_m" + stamp + '.svg" alt=""><p class="stp">' + TT.ERAS[stamp - 1].name + " stamp!</p>" : "") +
    '<img class="ubolt" src="assets/global/bolt_celebrate.svg" alt=""><button class="btn go" onclick="document.getElementById(\'unlock\').remove();TT.refresh&&TT.refresh()"><span>Continue</span></button></div>';
  document.body.appendChild(o); TT.sfx.chime();
  if(stamp) setTimeout(TT.sfx.ok, 1300);
};
TT.relock = function(n){ TT.S.crystals = TT.S.crystals.filter(function(x){ return x !== n; }); TT.save(); if(TT.refresh) TT.refresh(); };

/* ---------- team setup (index page) ---------- */
TT.setup = function(){
  var b = TT.modal('<h2>' + TT.ico("gear") + ' Team setup</h2><p class="hint">First names only. Mix ages in each team so the Captains can help the Juniors.</p>' +
    '<div class="kids">' + TT.S.kids.map(function(k, i){
      return '<div class="kid"><img src="assets/global/avatar_suit_' + (k.suit || 1) + '.svg" alt=""><input value="' + TT.esc(k.name) + '" placeholder="Name ' + (i + 1) + '" maxlength="18" oninput="TT.S.kids[' + i + '].name=this.value;TT.save()">' +
        '<div class="seg"><button class="' + (k.team !== "tock" ? "on tick" : "") + '" onclick="TT.S.kids[' + i + '].team=\'tick\';TT.save();TT.setup()">Tick</button><button class="' + (k.team === "tock" ? "on tock" : "") + '" onclick="TT.S.kids[' + i + '].team=\'tock\';TT.save();TT.setup()">Tock</button></div></div>';
    }).join("") + '</div>' +
    '<label class="chk"><input type="checkbox" ' + (TT.S.unlockAll ? "checked" : "") + ' onchange="TT.S.unlockAll=this.checked;TT.save();TT.refresh&&TT.refresh()"> Open all missions now (for planning)</label>' +
    '<div class="mfoot">' + TT.btn("Done", "TT.modalClose();TT.refresh&&TT.refresh()", "go", "check") + TT.btn("Reset program", "TT.resetAll()", "danger", "reset") + '</div>', "wide");
};
TT.resetAll = function(){
  if(!confirm("Reset the whole program? Crystals, stamps, names and scores will be deleted on this computer.")) return;
  if(!confirm("Are you sure? This cannot be undone.")) return;
  try{ localStorage.removeItem(TT.KEY); }catch(e){}
  location.reload();
};

/* ---------- page frame: header + toolbar ---------- */
TT.frame = function(active){
  var h = document.createElement("header"); h.className = "top";
  h.innerHTML = '<a class="brand" href="index.html"><img src="assets/global/tronwell_logo.png" alt="Tronwell"><span><b>Time Travelers</b><small>Summer Kids 2027</small></span></a>' +
    '<nav>' + '<a href="index.html" class="' + (active === 0 ? "on" : "") + '">' + TT.ico("home") + '<span>Timeline</span></a>' +
    TT.ERAS.map(function(e){ var open = TT.eraOpen(e.n); return '<a href="mision' + e.n + '.html" class="era ' + (active === e.n ? "on " : "") + (open ? "" : "locked") + '" style="--e:' + e.c + '" title="' + e.name + '"><img src="assets/M' + e.n + "/stamp_m" + e.n + '.svg" alt=""><span>' + e.n + "</span></a>"; }).join("") +
    '<a href="extras.html" class="' + (active === "x" ? "on" : "") + '">' + TT.ico("star") + '<span>Extras</span></a></nav>' +
    '<div class="energy" title="Crystals won">' + '<img src="assets/global/crystal.svg" alt=""><b id="energy">' + TT.S.crystals.length + '</b><span>/15</span></div>';
  document.body.insertBefore(h, document.body.firstChild);
  TT.toolbar();
};
TT.eraOpen = function(n){ return TT.S.unlockAll || n === 1 || TT.won((n - 1) * 3); };
TT.portalIntro = function(color){
  if(TT.reduced()) return;
  var p = document.createElement("div"); p.className = "portal-intro"; p.style.setProperty("--e", color || "#1AA3EE");
  p.innerHTML = '<img src="assets/global/portal_ring.svg" alt="">';
  document.body.appendChild(p); setTimeout(function(){ p.remove(); }, 1500);
};
