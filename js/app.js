/* TIME TRAVELERS portal · router, views and games (vanilla JS, no build step) */
(() => {
"use strict";

/* ===================== helpers ===================== */
const $ = (s, el = document) => el.querySelector(s);
const app = () => $("#app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const store = {
  get(k, d) { try { const v = localStorage.getItem("tt27-" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("tt27-" + k, JSON.stringify(v)); } catch (e) {} },
};
const S = n => SESSIONS.find(s => s.n === +n);
const M = id => MISSIONS.find(m => m.id === +id);

/* ---------- pictures: clipart only, no emojis ----------
   o = OpenMoji clipart (assets/om/<code>.svg) · i = own drawing (assets/<path>)
   c = color swatch · t = glyph · p = preposition diagram */
const om = (code, cls = "") => `<img class="omi ${cls}" src="assets/om/${code}.svg" alt="" aria-hidden="true">`;
const hasPic = it => typeof it === "object" && !!(it.o || it.i || it.c || it.t || it.p);
function guideOf(s) { return GUIDES[s.guide || M(s.m).guide] || GUIDES.clockwell; }
const teamIcon = k => `<img class="team-ic" src="assets/art/global/team_${k}.svg" alt="">`;
function prepSVG(p) {
  const box = (x, y, op = 1) => `<rect x="${x}" y="${y}" width="44" height="40" rx="5" fill="#B7793C" stroke="#7A4A1E" stroke-width="3" opacity="${op}"/>`;
  const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="#E85D04" stroke="#9A3B00" stroke-width="3"/>`;
  let g = "";
  if (p === "in") g = box(28, 40) + ball(50, 62) + `<rect x="28" y="40" width="44" height="14" fill="#B7793C" opacity=".85"/>`;
  if (p === "on") g = box(28, 48) + ball(50, 35);
  if (p === "under") g = `<rect x="18" y="26" width="64" height="8" rx="3" fill="#7A4A1E"/><rect x="22" y="34" width="6" height="40" fill="#7A4A1E"/><rect x="72" y="34" width="6" height="40" fill="#7A4A1E"/>` + ball(50, 62);
  if (p === "next") g = box(18, 44) + ball(80, 72);
  if (p === "behind") g = ball(58, 46) + box(28, 44);
  if (p === "between") g = `<rect x="6" y="44" width="30" height="40" rx="5" fill="#B7793C" stroke="#7A4A1E" stroke-width="3"/><rect x="64" y="44" width="30" height="40" rx="5" fill="#B7793C" stroke="#7A4A1E" stroke-width="3"/>` + ball(50, 72);
  if (p === "front") g = box(28, 30) + `<circle cx="50" cy="66" r="17" fill="#E85D04" stroke="#9A3B00" stroke-width="3"/>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${g}</svg>`;
}
function pic(it, cls = "") {
  if (typeof it === "string") return `<span class="pic ${cls}"><span class="glyph">✦</span></span>`;
  if (it.o) return `<span class="pic ${cls}"><img src="assets/om/${it.o}.svg" alt="${esc(it.w)}" loading="lazy"></span>`;
  if (it.i) return `<span class="pic art ${cls}"><img src="assets/${it.i}" alt="${esc(it.w)}" loading="lazy"></span>`;
  if (it.c) return `<span class="pic ${cls}"><span class="sw" style="background:${it.c}"></span></span>`;
  if (it.t) return `<span class="pic ${cls}"><span class="glyph" style="font-size:${it.t.length > 2 ? .4 : it.t.length > 1 ? .5 : .62}em">${esc(it.t)}</span></span>`;
  if (it.p) return `<span class="pic ${cls}">${prepSVG(it.p)}</span>`;
  return `<span class="pic ${cls}"></span>`;
}
/* the guide character of the mission with a speech bubble */
function guideHTML(s, pose = "happy", text = "", cls = "") {
  const g = guideOf(s);
  return `<div class="guide ${cls}"><img src="assets/${g[pose]}" alt="${esc(g.name)}">${text ? `<div class="bubble"><b>${esc(g.name)}</b>${text}</div>` : ""}</div>`;
}

/* ---------- voice (Web Speech API, American English) ---------- */
let VOICE = null;
function loadVoice() {
  const vs = speechSynthesis.getVoices();
  VOICE = vs.find(v => /en-US/i.test(v.lang) && /aria|jenny|samantha|google us english|zira|female/i.test(v.name))
       || vs.find(v => /en-US/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
}
if ("speechSynthesis" in window) { loadVoice(); speechSynthesis.onvoiceschanged = loadVoice; }
/* What the voice reads: "C-A-T" → letter names, "B4" → "B 4", no "· Italy" tails, no "…" */
function speakable(text) {
  return String(text).replace(/·.*$/, "")
    .replace(/\b([A-Z])(?:-(?=[A-Z]\b))/g, "$1, ")        // C-A-T → C, A, T
    .replace(/\b([A-Z])(\d+)\b/g, "$1 $2")                 // B4 → B 4
    .replace(/_+|…/g, " ").trim();
}
/* Clicking the same word again within 6 seconds plays it slower (listen again, slowly). */
let LAST_SAID = { text: "", at: 0 };
function say(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const now = Date.now(), again = LAST_SAID.text === text && now - LAST_SAID.at < 6000;
  LAST_SAID = { text: again ? "" : text, at: now };
  const u = new SpeechSynthesisUtterance(speakable(text));
  u.lang = VOICE ? VOICE.lang : "en-US"; if (VOICE) u.voice = VOICE; u.rate = again ? .6 : .85; u.pitch = 1.05;
  speechSynthesis.speak(u);
}

/* ---------- sounds (Web Audio) ---------- */
let AC = null;
function tone(freqs, dur = .12, type = "sine") {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    freqs.forEach((f, i) => {
      const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f;
      const t = AC.currentTime + i * dur; g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + dur * 1.6);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + dur * 1.7);
    });
  } catch (e) {}
}
const sfx = { ok: () => tone([660, 880]), bad: () => tone([220, 170], .15, "square"), win: () => tone([523, 659, 784, 1047], .13), tick: () => tone([1200], .03) };

function confetti(n = 80) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cols = ["#F5A000", "#1AA3EE", "#2EC27E", "#E5484D", "#9D4EDD", "#fff"];
  for (let i = 0; i < n; i++) {
    const d = document.createElement("i"); d.className = "confetti";
    d.style.left = Math.random() * 100 + "vw"; d.style.background = cols[i % cols.length];
    d.style.animationDuration = 1.8 + Math.random() * 1.8 + "s"; d.style.animationDelay = Math.random() * .4 + "s";
    document.body.appendChild(d); setTimeout(() => d.remove(), 4200);
  }
}
function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }

/* ---------- state: teams & crystals ---------- */
const teams = () => store.get("teams", { tick: 0, tock: 0 });
function addPoints(team, n) { const t = teams(); t[team] = Math.max(0, t[team] + n); store.set("teams", t); renderMiniScore(); }
function renderMiniScore() { const t = teams(); const el = $("#miniScore"); if (el) el.innerHTML = `<span class="tick">${teamIcon("tick")} Tick ${t.tick}</span><span class="tock">${teamIcon("tock")} Tock ${t.tock}</span>`; }
const crystals = () => store.get("crystals", []);
function toggleCrystal(n) {
  let c = crystals(); const on = c.includes(n);
  c = on ? c.filter(x => x !== n) : c.concat(n); store.set("crystals", c);
  if (!on) { sfx.win(); confetti(); toast(`${S(n).crystal} unlocked!`); }
  return !on;
}

/* ---------- vocab pools ---------- */
function allVocab() { return SESSIONS.filter(s => Array.isArray(s.vocab)).flatMap(s => s.vocab.map(v => ({ ...v, s: s.n }))); }
function sessionPool(s, set) {
  if (set === "extra") return s.extra.items.map(x => typeof x === "string" ? { w: x } : x);
  if (set === "alt" && s.extraVocab) return s.extraVocab;
  if (s.vocab === "REVIEW") {
    // 3 words per mission, never the same word or the same picture twice (legs/legs, swim/swimming, beach/summer)
    const out = [], seenW = new Set(), seenP = new Set();
    MISSIONS.slice(0, 5).forEach(m => {
      let k = 0;
      for (const v of shuffle(SESSIONS.filter(x => x.m === m.id && Array.isArray(x.vocab)).flatMap(x => x.vocab))) {
        if (k === 3) break;
        if (seenW.has(v.w) || seenP.has(picKey(v))) continue;
        seenW.add(v.w); seenP.add(picKey(v)); out.push(v); k++;
      }
    });
    return out;
  }
  return s.vocab;
}
/* two items with the same picture must never be options in the same question */
const picKey = v => v.o || v.i || v.c || v.t || v.p || v.w;
const distinct = (a, b) => a.w !== b.w && picKey(a) !== picKey(b);
const setLabel = s => s.n === 1 ? "Numbers 1–100" : s.n === 4 ? "Alphabet" : "Set 2";
function themeVars(m) { return `--c1:${m.c1};--c2:${m.c2};--acc:${m.acc}`; }

/* ===================== views ===================== */
/* crystals: the 15 crystal drawings of the pilot (grey when locked) */
function gemHTML(s, on) {
  return `<span class="gem-w" style="--g:${s.color}"><img class="cry" src="assets/art/global/crystal_${String(s.n).padStart(2, "0")}.svg" alt=""></span>`;
}

function viewHome() {
  const c = crystals();
  const next = SESSIONS.find(s => !c.includes(s.n)) || SESSIONS[14];
  app().innerHTML = `
  <section class="hero"><div class="wrap">
    <div>
      <div class="kicker">Summer Kids 2027 · TRONWELL</div>
      <h1>Time Travelers</h1>
      <p class="lead">The time machine is broken and 15 energy crystals are lost in history. Travel through 5 eras, play, speak English and bring every crystal back!</p>
      <div class="meta"><span class="chip">${om("1F4C5")} Jan 6 – Feb 24, 2027</span><span class="chip">${om("1F554")} Mon &amp; Wed · 5–7 pm</span><span class="chip">${om("1F4BB")} Google Meet</span><span class="chip">${om("1F9D2")} 7–15 years · ${PROGRAM.level}</span></div>
      <a class="btn" href="#/s/${next.n}">Next stop: Session ${next.n} · ${esc(next.title)} →</a>
    </div>
    <div class="portal-w"><div class="portal" aria-hidden="true"><div class="ring"></div><div class="ring r2"></div><div class="ring r3"></div><div class="face"><img src="assets/img/home.jpg" alt=""></div></div>
      <img class="hero-guide" src="assets/${GUIDES.clockwell.happy}" alt="Professor Clockwell"></div>
  </div></section>

  <section class="block"><div class="wrap">
    <div class="sec-head"><div><h2>The Crystal Machine</h2><div class="muted">${c.length} of 15 crystals recovered</div></div>
      <a class="btn ghost sm" href="#/tools">Teacher tools</a></div>
    <div class="panel">
      <div class="machine">${SESSIONS.map(s => `<a class="slot ${c.includes(s.n) ? "on" : "off"} ${s.n === 15 ? "white" : ""}" href="#/s/${s.n}" title="${esc(s.crystal)}">${gemHTML(s)}<small>${s.n}</small></a>`).join("")}</div>
      <div class="progress"><i style="width:${c.length / 15 * 100}%"></i></div>
    </div>
  </div></section>

  <section class="block"><div class="wrap">
    <div class="sec-head"><h2>Choose your mission</h2><span class="muted">5 missions · 3 sessions each</span></div>
    <div class="missions">${MISSIONS.map(m => `
      <a class="mcard" href="#/m/${m.id}" style="${themeVars(m)}">
        <img src="${m.photo}" alt="" loading="lazy">
        <img class="mguide" src="assets/${GUIDES[m.guide].happy}" alt="${esc(GUIDES[m.guide].name)}" loading="lazy">
        <span class="num">Mission ${m.id}</span>
        <span class="era">${esc(m.era)}</span>
        <h3>${esc(m.name)}</h3>
        <div class="dots">${m.sessions.map(n => `<i class="${c.includes(n) ? "on" : ""}"></i>`).join("")}</div>
      </a>`).join("")}</div>
  </div></section>`;
}

function viewMission(id) {
  const m = M(id); if (!m) return viewHome();
  const c = crystals();
  app().innerHTML = `
  <header class="phead deco m${m.id}" style="${themeVars(m)}"><img class="bg" src="${m.photo}" alt="">
    <div class="wrap phead-row"><div><div class="crumbs"><a href="#/">Home</a> › Mission ${m.id}</div>
      <div class="kicker" style="color:var(--acc)">Mission ${m.id} · ${esc(m.era)}</div>
      <h1>${esc(m.name)}</h1>
      <p class="lead" style="max-width:560px">Three sessions, three crystals. Complete the Crystal Challenge in each session to unlock its crystal.</p></div>
      <img class="phead-guide" src="assets/${GUIDES[m.guide].happy}" alt="${esc(GUIDES[m.guide].name)}">
    </div></header>
  <section class="block" style="${themeVars(m)}"><div class="wrap"><div class="scards">
    ${m.sessions.map(n => { const s = S(n); const pool = Array.isArray(s.vocab) ? s.vocab : allVocab();
      return `<a class="scard" href="#/s/${n}">
        <div class="row"><span class="slot ${c.includes(n) ? "on" : "off"} ${n === 15 ? "white" : ""}">${gemHTML(s)}</span>
          <div><div class="muted" style="font-weight:800;font-size:13px">SESSION ${n} · ${esc(s.date)}</div><h3>${esc(s.title)}</h3></div></div>
        <div>${s.star ? `<span class="chip tag-star">★ Mission challenge</span> ` : ""}<span class="chip">${esc(s.crystal)}</span></div>
        <div class="pv">${pick(pool, 6).map(v => pic(v)).join("")}</div>
        <div class="muted" style="font-size:15px">${esc(s.story)}</div>
      </a>`; }).join("")}
  </div>
  <div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap">
    ${id > 1 ? `<a class="btn ghost" href="#/m/${id - 1}">← Mission ${id - 1}</a>` : ""}
    ${id < 5 ? `<a class="btn" href="#/m/${+id + 1}">Mission ${+id + 1} →</a>` : ""}
  </div></div></section>`;
}

function viewSession(n) {
  const s = S(n); if (!s) return viewHome();
  const m = M(s.m); const c = crystals(); const on = c.includes(s.n);
  const vocab = sessionPool(s);
  app().innerHTML = `
  <header class="phead deco m${m.id}" style="${themeVars(m)}"><img class="bg" src="${m.photo}" alt="">
    <div class="wrap"><div class="crumbs"><a href="#/">Home</a> › <a href="#/m/${m.id}">${esc(m.name)}</a> › Session ${s.n}</div>
      <div class="kicker" style="color:var(--acc)">Session ${s.n} · ${esc(s.date)}${s.star ? " · ★ Mission challenge" : ""}</div>
      <h1>${esc(s.title)}</h1>
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
        <span class="slot ${on ? "on" : "off"} ${s.n === 15 ? "white" : ""}" id="sgem">${gemHTML(s)}</span>
        <b style="font-family:var(--fh);font-size:20px">${esc(s.crystal)}</b>
        <button class="btn sm" id="unlock">${on ? "✓ Crystal unlocked" : "Unlock crystal"}</button>
      </div>
    </div></header>

  <div style="${themeVars(m)}">
  <section class="block"><div class="wrap grid2">
    <div class="panel"><h3>Mission message</h3>
      <div class="msg">${guideHTML(s, "happy", "", "big")}<p class="story bubble-l">${esc(s.story)}</p></div>
      <h3 style="margin-top:16px">${om("1F3AF", "h")} Today I can…</h3><ul class="goals">${s.goals.map(g => `<li>${esc(g)}</li>`).join("")}</ul></div>
    <div class="panel"><h3>${om("1F5E3", "h")} Key phrases</h3><div class="phrases">
      ${s.phrases.map(p => `<button class="phrase" data-say="${esc(p)}">${esc(p)}<span class="spk">${om("1F50A")}</span></button>`).join("")}</div></div>
  </div></section>

  <section class="block"><div class="wrap">
    <div class="sec-head"><h2>Vocabulary Lab</h2><span class="muted">Click a card to hear the word · click again to hear it slowly${s.vocab === "REVIEW" ? " · random review from all missions" : ""}</span></div>
    <div class="vgrid">${vocab.map(v => `<button class="vcard" data-say="${esc(v.w)}">${pic(v)}<span>${esc(v.w)}</span></button>`).join("")}</div>
    ${s.extraVocab ? `<details style="margin-top:14px"><summary class="btn ghost sm" style="list-style:none">${setLabel(s)}</summary>
      <div class="vgrid" style="margin-top:12px">${s.extraVocab.map(v => `<button class="vcard" data-say="${esc(v.w)}">${pic(v)}<span>${esc(v.w)}</span></button>`).join("")}</div></details>` : ""}
  </div></section>

  <section class="block"><div class="wrap">
    <div class="sec-head"><h2>Game Zone</h2><span class="muted">Play with today's words</span></div>
    <div class="ggrid">${GAMES.map(g => `<a class="gcard" href="#/g/${g.id}/${s.n}"><span class="ic">${om(g.icon)}</span><b>${g.name}</b><span>${g.desc}</span></a>`).join("")}</div>
  </div></section>

  <section class="block"><div class="wrap"><div class="extra">
    ${om("1F31E", "xl")}
    <div style="flex:1;min-width:220px"><div style="font-weight:800;letter-spacing:2px;font-size:13px">SUMMER EXTRA</div><h3>${esc(s.extra.title)}</h3><div style="font-weight:700">${esc(s.extra.prompt)}</div></div>
    <a class="btn" href="#/g/wheel/${s.n}/extra">${om("1F3A1", "b")} Spin the Summer Wheel</a>
  </div></div></section>

  <section class="block"><div class="wrap" style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
    ${s.n > 1 ? `<a class="btn ghost" href="#/s/${s.n - 1}">← Session ${s.n - 1}</a>` : "<span></span>"}
    ${s.n < 15 ? `<a class="btn" href="#/s/${s.n + 1}">Session ${s.n + 1} →</a>` : ""}
  </div></section></div>`;

  app().querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => {
    say(b.dataset.say); b.classList.add("speaking"); setTimeout(() => b.classList.remove("speaking"), 700);
  }));
  $("#unlock").addEventListener("click", () => {
    const nowOn = toggleCrystal(s.n);
    const g = $("#sgem"); g.classList.toggle("on", nowOn); g.classList.toggle("off", !nowOn);
    if (nowOn) { g.classList.remove("pop"); void g.offsetWidth; g.classList.add("pop"); }
    $("#unlock").textContent = nowOn ? "✓ Crystal unlocked" : "Unlock crystal";
  });
}

/* ===================== game shell ===================== */
function viewGame(id, n, set) {
  const s = S(n); const g = GAMES.find(x => x.id === id); if (!s || !g) return viewHome();
  const m = M(s.m);
  set = set || "main";
  const canAlt = !!s.extraVocab && !["sentence", "wheel"].includes(id);
  app().innerHTML = `
  <div class="stage deco m${m.id}" style="${themeVars(m)}"><div class="wrap">
    <div class="ghead">
      <a class="btn ghost sm" href="#/s/${s.n}">← Session ${s.n}</a>
      <h1>${om(g.icon, "h1")} ${set === "extra" ? "Summer Wheel · " + esc(s.extra.title) : g.name}</h1>
      <span class="sp"></span>
      ${canAlt ? `<a class="btn ghost sm" href="#/g/${id}/${s.n}${set === "alt" ? "" : "/alt"}">${set === "alt" ? "Words" : setLabel(s)}</a>` : ""}
      <span class="scorebox">${om("2B50")} <span id="score">0</span></span>
    </div>
    <div class="board-w"><div class="board frame-m${m.id}" id="board"></div>${guideHTML(s, "happy", "", "corner")}</div>
  </div></div>`;
  const board = $("#board");
  let score = 0;
  const ctx = {
    s, set, board,
    pool: sessionPool(s, set),
    add(n = 1) { score += n; $("#score").textContent = score; },
    get score() { return score; },
    end(total) { endScreen(ctx, total); },
  };
  (ENGINES[id] || ENGINES.flash)(ctx);
}

function endScreen(ctx, total) {
  sfx.win(); confetti();
  const pts = Math.max(1, Math.round(ctx.score / Math.max(1, total) * 5));
  const msg = ctx.score >= total * .8 ? "Excellent work!" : ctx.score >= total / 2 ? "Well done!" : "Good try! Let's play again!";
  ctx.board.innerHTML = `<div class="center end">
    ${guideHTML(ctx.s, "cheer", msg, "end-guide")}
    <p style="font-size:22px;font-weight:800">${om("1F3C6", "h")} You got ${ctx.score} out of ${total}.</p>
    <p class="muted" style="color:#5B6B80">Give <b>${pts}</b> points to the team that played:</p>
    <div class="teams"><button class="btn blue" data-t="tick">${teamIcon("tick")} Team Tick +${pts}</button><button class="btn" data-t="tock">${teamIcon("tock")} Team Tock +${pts}</button></div>
    <div class="row-btns" style="margin-top:8px"><button class="btn ghost sm" style="color:var(--navy);border-color:#D7E3F1" id="again">↻ Play again</button>
      <a class="btn ghost sm" style="color:var(--navy);border-color:#D7E3F1" href="#/s/${ctx.s.n}">Back to session</a></div></div>`;
  ctx.board.querySelectorAll("[data-t]").forEach(b => b.addEventListener("click", () => {
    addPoints(b.dataset.t, pts); toast(`+${pts} for Team ${b.dataset.t === "tick" ? "Tick" : "Tock"}!`);
    ctx.board.querySelectorAll("[data-t]").forEach(x => x.disabled = true);
  }));
  $("#again").addEventListener("click", route);
}

/* ===================== game engines ===================== */
const ENGINES = {};

/* 1. Flashcards */
ENGINES.flash = ctx => {
  const items = shuffle(ctx.pool); let i = 0;
  const draw = () => {
    const it = items[i];
    ctx.board.innerHTML = `<div class="center">
      <div class="round">Card ${i + 1} / ${items.length} · Say the word, then click the card to check</div>
      <button class="flash" id="fc" aria-label="Flip card"><div class="in"><div class="f">${pic(it)}</div><div class="b">${esc(it.w)}</div></div></button>
      <div class="row-btns"><button class="btn ghost sm" style="color:var(--navy);border-color:#D7E3F1" id="prev">← Back</button>
        <button class="btn blue sm" id="hear">${om("1F50A", "b")} Listen</button><button class="btn sm" id="next">Next →</button></div></div>`;
    $("#fc").addEventListener("click", () => { $("#fc").classList.toggle("flip"); if ($("#fc").classList.contains("flip")) say(it.w); });
    $("#hear").addEventListener("click", () => say(it.w));
    $("#prev").addEventListener("click", () => { i = (i - 1 + items.length) % items.length; draw(); });
    $("#next").addEventListener("click", () => { ctx.add(); i = (i + 1) % items.length; draw(); });
  };
  draw();
};

/* 2. Listen & Click */
ENGINES.listen = ctx => {
  const rounds = Math.min(10, ctx.pool.length); const order = pick(ctx.pool, rounds); let r = 0;
  const draw = () => {
    const it = order[r]; const opts = shuffle([it, ...pick(ctx.pool.filter(x => distinct(x, it)), 5)]);
    ctx.board.innerHTML = `<div class="center"><div class="round">Round ${r + 1} / ${rounds}</div>
      <button class="speak-btn" id="sp" aria-label="Listen">${om("1F50A")}</button><div style="font-weight:800;color:#5B6B80">Listen and click the picture</div>
      <div class="tiles">${opts.map(o => `<button class="tile" data-w="${esc(o.w)}" aria-label="option">${pic(o)}</button>`).join("")}</div></div>`;
    const play = () => say(it.w); $("#sp").addEventListener("click", play); setTimeout(play, 300);
    let tried = false;
    ctx.board.querySelectorAll(".tile").forEach(b => b.addEventListener("click", () => {
      if (b.dataset.w === it.w) { b.classList.add("ok"); sfx.ok(); if (!tried) ctx.add(); setTimeout(() => (++r < rounds ? draw() : ctx.end(rounds)), 800); }
      else { b.classList.add("bad"); sfx.bad(); tried = true; }
    }));
  };
  draw();
};

/* 3. Picture quiz */
ENGINES.quiz = ctx => {
  const rounds = Math.min(10, ctx.pool.length); const order = pick(ctx.pool, rounds); let r = 0;
  const draw = () => {
    const it = order[r]; const opts = shuffle([it, ...pick(ctx.pool.filter(x => distinct(x, it)), 3)]);
    ctx.board.innerHTML = `<div class="center"><div class="round">Question ${r + 1} / ${rounds}</div>
      <div class="big-pic">${pic(it)}</div><div style="font-weight:800;color:#5B6B80;font-size:20px">Look and choose the word!</div>
      <div class="opts">${opts.map(o => `<button class="opt" data-w="${esc(o.w)}">${esc(o.w)}</button>`).join("")}</div></div>`;
    let tried = false;
    ctx.board.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
      if (b.dataset.w === it.w) { b.classList.add("ok"); sfx.ok(); say(it.w); if (!tried) ctx.add(); setTimeout(() => (++r < rounds ? draw() : ctx.end(rounds)), 1000); }
      else { b.classList.add("bad"); sfx.bad(); tried = true; }
    }));
  };
  draw();
};

/* 4. Memory match (picture ↔ word) */
ENGINES.memory = ctx => {
  const pairs = pick(ctx.pool, Math.min(6, ctx.pool.length));
  const cards = shuffle(pairs.flatMap((p, k) => [{ k, html: pic(p), w: p.w }, { k, html: `<span>${esc(p.w)}</span>`, w: p.w }]));
  ctx.board.innerHTML = `<div class="center"><div class="round">Find the picture and its word</div>
    <div class="mem">${cards.map((c, i) => `<button class="mc" data-i="${i}" aria-label="card"><div class="in"><div class="f">?</div><div class="b">${c.html}</div></div></button>`).join("")}</div>
    <div style="font-weight:800;color:#5B6B80" id="moves">Moves: 0</div></div>`;
  let open = [], moves = 0, found = 0, lock = false;
  ctx.board.querySelectorAll(".mc").forEach(b => b.addEventListener("click", () => {
    if (lock || b.classList.contains("open") || b.classList.contains("done")) return;
    b.classList.add("open"); open.push(b); sfx.tick();
    if (open.length === 2) {
      moves++; $("#moves").textContent = "Moves: " + moves; lock = true;
      const [a, c] = open.map(x => cards[+x.dataset.i]);
      if (a.k === c.k) { setTimeout(() => { open.forEach(x => x.classList.add("done")); open = []; lock = false; sfx.ok(); say(a.w); ctx.add(); if (++found === pairs.length) setTimeout(() => ctx.end(pairs.length), 900); }, 400); }
      else { setTimeout(() => { open.forEach(x => x.classList.remove("open")); open = []; lock = false; }, 1000); }
    }
  }));
};

/* 5. What's missing? */
ENGINES.missing = ctx => {
  const rounds = 5; let r = 0;
  const draw = () => {
    const show = pick(ctx.pool, Math.min(6, ctx.pool.length)); const gone = show[Math.floor(Math.random() * show.length)];
    ctx.board.innerHTML = `<div class="center"><div class="round">Round ${r + 1} / ${rounds} · look carefully!</div>
      <div class="lineup">${show.map(v => `<div class="slotm">${pic(v)}</div>`).join("")}</div>
      <button class="btn" id="close">${om("1F648", "b")} Close your eyes!</button></div>`;
    $("#close").addEventListener("click", () => {
      const cur = document.createElement("div"); cur.className = "curtain"; cur.innerHTML = `<div>Close your eyes…</div><div id="cd" style="font-size:90px">3</div>`;
      ctx.board.appendChild(cur); let k = 3; sfx.tick();
      const iv = setInterval(() => { k--; sfx.tick(); if (k > 0) $("#cd").textContent = k; else { clearInterval(iv); reveal(); } }, 900);
    });
    const reveal = () => {
      const rest = shuffle(show.filter(v => v !== gone));
      const opts = shuffle([gone, ...pick(show.filter(v => v !== gone), Math.min(2, show.length - 1))]);
      ctx.board.innerHTML = `<div class="center"><div class="round">Round ${r + 1} / ${rounds}</div>
        <div class="lineup">${rest.map(v => `<div class="slotm">${pic(v)}</div>`).join("")}<div class="slotm q">?</div></div>
        <div style="font-weight:800;color:#5B6B80;font-size:20px">Open your eyes! What's missing?</div>
        <div class="opts">${opts.map(o => `<button class="opt" data-w="${esc(o.w)}">${esc(o.w)}</button>`).join("")}</div></div>`;
      let tried = false;
      ctx.board.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
        if (b.dataset.w === gone.w) { b.classList.add("ok"); sfx.ok(); say(gone.w); if (!tried) ctx.add();
          $(".slotm.q").innerHTML = pic(gone); $(".slotm.q").classList.remove("q");
          setTimeout(() => (++r < rounds ? draw() : ctx.end(rounds)), 1300); }
        else { b.classList.add("bad"); sfx.bad(); tried = true; }
      }));
    };
  };
  draw();
};

/* 6. Word builder (spelling) */
ENGINES.spell = ctx => {
  const okWord = v => v.w.replace(/[^a-z]/gi, "").length >= 2 && v.w.length <= 14;
  let pool = ctx.pool.filter(okWord);
  if (!pool.length) pool = (Array.isArray(ctx.s.vocab) ? ctx.s.vocab : SESSIONS[0].vocab).filter(okWord);   // e.g. the alphabet set → today's words
  const rounds = Math.min(8, pool.length); const order = pick(pool, rounds); let r = 0;
  const draw = () => {
    const it = order[r]; const target = it.w.toLowerCase();
    const letters = target.split("").map((ch, i) => ({ ch, i })).filter(x => x.ch !== " ");
    let mix = shuffle(letters); if (mix.map(x => x.ch).join("") === letters.map(x => x.ch).join("") && mix.length > 1) mix = mix.reverse();
    ctx.board.innerHTML = `<div class="center"><div class="round">Word ${r + 1} / ${rounds}</div>
      <div style="font-weight:800;color:#5B6B80;font-size:20px">Listen and spell the word</div>
      <div class="big-pic">${pic(it)}</div>
      <div class="answer" id="ans"></div>
      <div class="pool">${mix.map((x, k) => `<button class="lt" data-k="${k}">${esc(x.ch)}</button>`).join("")}</div>
      <div class="row-btns"><button class="btn blue sm" id="hint">${om("1F50A", "b")} Listen</button><button class="btn ghost sm" style="color:var(--navy);border-color:#D7E3F1" id="undo">⌫ Undo</button></div></div>`;
    const built = [];
    const need = () => letters[built.length] && letters[built.length].ch;   // the next letter of the word
    const paint = () => {
      let out = "", b = 0;
      for (const ch of target) { if (ch === " ") out += `<span style="width:18px"></span>`; else { out += b < built.length ? `<span class="lt">${esc(mix[built[b]].ch)}</span>` : `<span class="lt" style="opacity:.18">_</span>`; b++; } }
      $("#ans").innerHTML = out;
    };
    paint(); setTimeout(() => say(it.w), 300);
    $("#hint").addEventListener("click", () => say(it.w));
    $("#undo").addEventListener("click", () => { const k = built.pop(); if (k !== undefined) ctx.board.querySelector(`.pool [data-k="${k}"]`).classList.remove("used"); paint(); });
    let tried = false;
    ctx.board.querySelectorAll(".pool .lt").forEach(b => b.addEventListener("click", () => {
      if (b.classList.contains("used")) return;
      // immediate feedback: a wrong letter shakes and stays in the pool (no need to start again)
      if (mix[+b.dataset.k].ch !== need()) { b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad"); sfx.bad(); tried = true; return; }
      b.classList.add("used"); built.push(+b.dataset.k); sfx.tick(); paint();
      if (built.length === letters.length) {
        $("#ans").classList.add("ok"); sfx.ok(); say(it.w); if (!tried) ctx.add();
        setTimeout(() => (++r < rounds ? draw() : ctx.end(rounds)), 1300);
      }
    }));
  };
  draw();
};

/* 7. Sentence builder */
ENGINES.sentence = ctx => {
  const list = ctx.s.phrases.filter(p => p.split(" ").length >= 2);
  const rounds = list.length; const order = shuffle(list); let r = 0;
  // chips: no capital letter on the first word (except I, I'm…) and no final . ! ? — they would give the answer away
  const chipsOf = sent => {
    const end = (sent.match(/[.!?]+$/) || [""])[0];
    const words = sent.slice(0, sent.length - end.length).split(" ");
    if (!/^I('|$)/.test(words[0]) && /^[A-Z][a-z]/.test(words[0])) words[0] = words[0][0].toLowerCase() + words[0].slice(1);
    return { words, end };
  };
  const draw = () => {
    const sent = order[r]; const { words, end } = chipsOf(sent);
    let mix = shuffle(words.map((w, i) => ({ w, i }))); if (mix.length > 1 && mix.every((x, k) => x.i === k)) mix = mix.reverse();
    ctx.board.innerHTML = `<div class="center"><div class="round">Sentence ${r + 1} / ${rounds}</div>
      <div style="font-weight:800;color:#5B6B80;font-size:20px">Listen and put the words in order</div>
      <div class="answer" id="ans"></div>
      <div class="pool">${mix.map((x, k) => `<button class="lt w" data-k="${k}">${esc(x.w)}</button>`).join("")}</div>
      <div class="row-btns"><button class="btn blue sm" id="hint">${om("1F50A", "b")} Listen</button><button class="btn ghost sm" style="color:var(--navy);border-color:#D7E3F1" id="undo">⌫ Undo</button></div></div>`;
    const built = [];
    const paint = (done) => {
      $("#ans").innerHTML = done
        ? `<span class="lt w">${esc(sent)}</span>`
        : built.map(k => `<span class="lt w">${esc(mix[k].w)}</span>`).join("") + `<span class="endmark" title="${end === "?" ? "It's a question" : ""}">${esc(end)}</span>`;
    };
    paint();
    $("#hint").addEventListener("click", () => say(sent));
    $("#undo").addEventListener("click", () => { const k = built.pop(); if (k !== undefined) ctx.board.querySelector(`.pool [data-k="${k}"]`).classList.remove("used"); paint(); });
    let tried = false;
    ctx.board.querySelectorAll(".pool .lt").forEach(b => b.addEventListener("click", () => {
      if (b.classList.contains("used")) return;
      // immediate feedback: only the next word of the sentence goes in; a wrong word shakes
      if (mix[+b.dataset.k].w !== words[built.length]) { b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad"); sfx.bad(); tried = true; return; }
      b.classList.add("used"); built.push(+b.dataset.k); sfx.tick(); paint();
      if (built.length === words.length) {
        paint(true); $("#ans").classList.add("ok"); sfx.ok(); say(sent); if (!tried) ctx.add();
        setTimeout(() => (++r < rounds ? draw() : ctx.end(rounds)), 1800);
      }
    }));
  };
  draw();
};

/* 8. Speaking wheel */
ENGINES.wheel = ctx => {
  const items = ctx.set === "extra" ? ctx.pool : pick(ctx.pool, Math.min(10, ctx.pool.length));
  const N = items.length; const seg = 360 / N;
  const cols = ["#0B5FBF", "#F5A000", "#2EC27E", "#E5484D", "#9D4EDD", "#1AA3EE", "#E85D04", "#2A9D8F", "#C9A227", "#3A0CA3", "#D00000", "#0096C7"];
  const grad = items.map((_, i) => `${cols[i % cols.length]} ${i * seg}deg ${(i + 1) * seg}deg`).join(",");
  const prompt = ctx.set === "extra" ? ctx.s.extra.prompt : "Spin and speak!";
  // differentiation for mixed ages: Juniors (7–10) say the word, Captains (11–15) use the sentence frame
  const frame = ctx.s.frame || ctx.s.phrases[0];
  const model = ctx.set === "extra" ? "" : `<div class="frames"><span class="fj"><b>Junior</b> Say the word.</span><span class="fc"><b>Captain</b> ${esc(frame).replace(/___/g, '<u class="blank">&nbsp;?&nbsp;</u>')}</span></div>`;
  ctx.board.innerHTML = `<div class="center">
    <div style="font-weight:800;color:#5B6B80;font-size:20px">${esc(prompt)}</div>
    <div class="wheel-wrap"><div class="pointer"></div>
      <div class="wheel" id="wh" style="background:conic-gradient(${grad})">
        ${items.map((it, i) => `<div class="lab" style="transform:rotate(${i * seg + seg / 2 - 90}deg)">${hasPic(it) ? pic(it) : `<span>${esc(it.w).slice(0, 16)}</span>`}</div>`).join("")}
      </div><div class="hub"></div></div>
    <div class="result" id="res">&nbsp;</div><div style="color:#5B6B80">${model}</div>
    <div class="row-btns"><button class="btn" id="spin">${om("1F3A1", "b")} Spin!</button><button class="btn blue sm" id="pt" disabled>✓ Good answer +1</button></div></div>`;
  let rot = 0, spins = 0, current = null;
  $("#spin").addEventListener("click", () => {
    const k = Math.floor(Math.random() * N);
    rot += 360 * 5 + (360 - (k * seg + seg / 2)) - (rot % 360);
    $("#wh").style.transform = `rotate(${rot}deg)`; $("#res").innerHTML = "&nbsp;"; $("#spin").disabled = true; $("#pt").disabled = true;
    let t = 0; const iv = setInterval(() => { sfx.tick(); if (++t > 14) clearInterval(iv); }, 180);
    setTimeout(() => {
      current = items[k]; $("#res").innerHTML = `${hasPic(current) ? pic(current) : ""} ${esc(current.w)}`;
      say(current.w); $("#spin").disabled = false; $("#pt").disabled = false; spins++;
    }, 4100);
  });
  $("#pt").addEventListener("click", () => { ctx.add(); sfx.ok(); $("#pt").disabled = true; });
};

/* ===================== teacher tools ===================== */
function viewTools() {
  const t = teams(); const names = store.get("names", "");
  app().innerHTML = `<div class="stage"><div class="wrap">
    <div class="ghead"><h1>${om("1F9F0", "h1")} Teacher tools</h1><span class="sp"></span><button class="btn ghost sm" id="fs">⛶ Full screen</button></div>
    <div class="tools">
      <div class="panel"><h3>${om("1F3C6", "h")} Team score</h3><div class="team-score">
        ${["tick", "tock"].map(k => `<div class="tbox ${k}"><div style="font-family:var(--fh);font-size:20px">${teamIcon(k)} ${k === "tick" ? "Team Tick" : "Team Tock"}</div>
          <div class="n" id="n-${k}">${t[k]}</div><div class="b">
          <button data-k="${k}" data-v="1">+1</button><button data-k="${k}" data-v="3">+3</button><button data-k="${k}" data-v="5">+5</button><button data-k="${k}" data-v="-1">−1</button></div></div>`).join("")}
        </div><div class="row-btns" style="margin-top:12px"><button class="btn ghost sm" id="rst">Reset score</button></div></div>

      <div class="panel"><h3>${om("23F1", "h")} Timer</h3><div class="timer" id="tm">01:00</div>
        <div class="row-btns"><button class="btn ghost sm" data-s="30">0:30</button><button class="btn ghost sm" data-s="60">1:00</button><button class="btn ghost sm" data-s="120">2:00</button>
          <button class="btn ghost sm" data-s="180">3:00</button><button class="btn ghost sm" data-s="300">5:00</button></div>
        <div class="row-btns" style="margin-top:10px"><button class="btn sm" id="go">Start</button><button class="btn ghost sm" id="pa">Pause</button></div></div>

      <div class="panel"><h3>${om("1F3B2", "h")} Random student</h3><p class="muted" style="margin-top:0">One name per line (saved only on this computer).</p>
        <textarea id="names" placeholder="Ana&#10;Benja&#10;Sofi">${esc(names)}</textarea>
        <div class="picked" id="pk">&nbsp;</div><div class="row-btns"><button class="btn sm" id="pick">Pick a student</button></div></div>

      <div class="panel"><h3>${om("1F48E", "h")} Crystals</h3><p class="muted" style="margin-top:0">Click to unlock or lock a crystal.</p>
        <div class="machine" style="grid-template-columns:repeat(5,1fr)">${SESSIONS.map(s => `<button class="slot ${crystals().includes(s.n) ? "on" : "off"} ${s.n === 15 ? "white" : ""}" data-c="${s.n}">${gemHTML(s)}<small>${s.n}</small></button>`).join("")}</div>
        <div class="row-btns" style="margin-top:14px"><button class="btn ghost sm" id="rc">Reset crystals</button></div></div>
    </div></div></div>`;

  app().querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => {
    addPoints(b.dataset.k, +b.dataset.v); $("#n-" + b.dataset.k).textContent = teams()[b.dataset.k]; if (+b.dataset.v > 0) sfx.ok();
  }));
  $("#rst").addEventListener("click", () => { if (confirmReset("score")) { store.set("teams", { tick: 0, tock: 0 }); renderMiniScore(); viewTools(); } });
  $("#fs").addEventListener("click", () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); });

  let left = 60, iv = null;
  const show = () => { const m = Math.floor(left / 60), s = left % 60; $("#tm").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`; };
  app().querySelectorAll("[data-s]").forEach(b => b.addEventListener("click", () => { clearInterval(iv); iv = null; left = +b.dataset.s; $("#tm").classList.remove("end"); show(); }));
  $("#go").addEventListener("click", () => { if (iv || left <= 0) return; $("#tm").classList.remove("end");
    iv = setInterval(() => { left--; show(); if (left <= 5 && left > 0) sfx.tick(); if (left <= 0) { clearInterval(iv); iv = null; $("#tm").classList.add("end"); sfx.win(); } }, 1000); });
  $("#pa").addEventListener("click", () => { clearInterval(iv); iv = null; });
  TOOL_TIMER = () => clearInterval(iv);

  $("#names").addEventListener("input", e => store.set("names", e.target.value));
  $("#pick").addEventListener("click", () => {
    const list = $("#names").value.split("\n").map(x => x.trim()).filter(Boolean); if (!list.length) return toast("Write the names first");
    let k = 0; const iv2 = setInterval(() => { $("#pk").textContent = list[Math.floor(Math.random() * list.length)]; sfx.tick();
      if (++k > 14) { clearInterval(iv2); sfx.win(); } }, 90);
  });
  app().querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => {
    const on = toggleCrystal(+b.dataset.c); b.classList.toggle("on", on); b.classList.toggle("off", !on);
    if (on) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
  }));
  $("#rc").addEventListener("click", () => { if (confirmReset("crystals")) { store.set("crystals", []); viewTools(); } });
}
let TOOL_TIMER = null;
function confirmReset(what) {
  // Inline two-click confirmation (no browser dialogs)
  const k = "rst-" + what; if (confirmReset[k]) { confirmReset[k] = false; return true; }
  confirmReset[k] = true; toast("Click again to confirm"); setTimeout(() => confirmReset[k] = false, 2500); return false;
}

/* ===================== credits ===================== */
function viewCredits() {
  app().innerHTML = `<div class="stage"><div class="wrap"><div class="ghead"><h1>Credits</h1></div>
    <div class="panel credits"><h3>Photos (Wikimedia Commons)</h3><ul>
      ${CREDITS.map(c => `<li><b>${esc(c.what)}</b> · ${esc(c.author)} · ${esc(c.license)} · <a href="${c.url}" target="_blank" rel="noopener">source</a></li>`).join("")}</ul>
      <h3 style="margin-top:18px">Clipart</h3><ul><li>Icons by <a href="https://openmoji.org/" target="_blank" rel="noopener">OpenMoji</a>, the open-source emoji and icon project · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a> (<a href="assets/om/LICENSE.txt" target="_blank">license text</a>)</li><li>Characters, dinosaurs, crystals and team badges: original drawings by TRONWELL for Time Travelers · shared under CC BY-SA 4.0</li></ul>
      <h3 style="margin-top:18px">Fonts</h3><ul><li>Fredoka and Nunito · Google Fonts · SIL Open Font License</li></ul>
      <p class="muted">Time Travelers is an original program by TRONWELL for Summer Kids 2027.</p></div></div></div>`;
}

/* ===================== router ===================== */
function route() {
  if (TOOL_TIMER) { TOOL_TIMER(); TOOL_TIMER = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const h = location.hash.replace(/^#\/?/, "").split("/");
  document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#/" + (h[0] || "")));
  if (h[0] === "m") viewMission(+h[1]);
  else if (h[0] === "s") viewSession(+h[1]);
  else if (h[0] === "g") viewGame(h[1], +h[2], h[3]);
  else if (h[0] === "tools") viewTools();
  else if (h[0] === "credits") viewCredits();
  else viewHome();
  window.scrollTo(0, 0); renderMiniScore();
}
window.addEventListener("hashchange", route);
document.addEventListener("DOMContentLoaded", route);
})();
