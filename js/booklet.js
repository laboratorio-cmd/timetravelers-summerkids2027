/* TRONWELL Summer Kids 2027 · Around the World — online student booklet.
   Static. What the student writes stays in this browser (localStorage) and is never sent anywhere. */
(() => {
  "use strict";
  const B = window.BK, KEY = "skb27-" + B.g, app = document.getElementById("app"), A = "assets/";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const ic = (c, k = "") => `<img class="om ${k}" src="${A}om/${c}.svg" alt="" aria-hidden="true">`;
  const img = (i, alt = "") => `<img src="${A}${i}" alt="${esc(alt)}" draggable="false">`;

  /* ---------- saved answers ---------- */
  let S = { f: {}, ex: {}, done: {}, draw: {} }, canSave = true;
  try { const x = JSON.parse(localStorage.getItem(KEY) || "null"); if (x && x.f) S = { f: {}, ex: {}, done: {}, draw: {}, ...x }; } catch (e) { canSave = false; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; } const n = $("#nosave"); if (n) n.hidden = canSave; }

  /* ---------- audio (en-US, second click slower) ---------- */
  let voice = null, last = "", lastAt = 0;
  const hasTTS = "speechSynthesis" in window;
  function pick() { const v = speechSynthesis.getVoices().filter(x => /^en[-_]US/i.test(x.lang)); voice = v.find(x => /Aria|Jenny|Samantha|Google US English|Zira/i.test(x.name)) || v[0] || null; }
  if (hasTTS) { pick(); speechSynthesis.onvoiceschanged = pick; }
  function speak(t) {
    if (!hasTTS) return;
    t = t.replace(/\*\*[^*]+:\*\*/g, " ").replace(/\*\*/g, "").replace(/…|_{2,}/g, " ").replace(/\s+/g, " ").trim();
    const slow = t === last && Date.now() - lastAt < 8000; last = t; lastAt = Date.now();
    speechSynthesis.cancel();
    (t.match(/[^.!?]+[.!?]*/g) || [t]).forEach(p => { if (!p.trim()) return; const u = new SpeechSynthesisUtterance(p.trim()); u.lang = "en-US"; if (voice) u.voice = voice; u.rate = slow ? .62 : .88; speechSynthesis.speak(u); });
  }
  const spk = t => hasTTS ? `<button type="button" class="spk" data-say="${esc(t)}" aria-label="Listen" title="Listen (click twice: slower)">${ic("1F50A")}</button>` : "";

  /* ---------- exercises ---------- */
  const cls = n => B.classes[n - 1], modOf = c => B.modules[c.mod - 1];
  const vars = d => `--mc:${d.color};--ms:${d.soft};--md:${d.dark}`;
  const st = (n, i) => { const k = n + "." + i; return S.ex[k] || (S.ex[k] = { v: {} }); };
  const norm = s => String(s || "").toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?,]+$/g, "").replace(/\s+/g, " ").trim();
  let sel = null;                                   // selected chip {n,i,c}

  /* slots: right answer(s) as text, or a group for sort */
  function slotsOf(e) {
    if (e.k === "pics") return e.items.map(x => [x.a]);
    if (e.k === "match") return e.a.map(j => [e.r[j]]);
    if (e.k === "gap" && e.bank) return e.s.flatMap(s => [...s.matchAll(/\{(.+?)\}/g)].map(x => x[1].split("/")));
    return [];
  }
  const chipsOf = e => e.k === "match" ? e.r : e.k === "sort" ? e.items.map(x => x.w) : e.bank || [];
  function mark(n, i, key, ok, filled) { const s = st(n, i); return s.c && filled ? (ok ? " ok" : " no") : ""; }
  function bank(n, i, e) {
    const s = st(n, i), used = new Set(Object.values(s.v).filter(x => x != null).map(Number)), on = e.k === "sort" ? Object.keys(s.v).filter(k => s.v[k] != null).map(Number) : null;
    return `<div class="bk-bank" data-bank>${chipsOf(e).map((w, c) => (on ? on.includes(c) : used.has(c)) ? `<span class="bk-chip gone" aria-hidden="true">${esc(w)}</span>` : chip(n, i, c, w, e)).join("")}</div>`;
  }
  const chip = (n, i, c, w, e, m = "") => `<button type="button" class="bk-chip${sel && sel.n === n && sel.i === i && sel.c === c ? " sel" : ""}${m}" data-chip="${c}">${e.k === "sort" && e.items[c].i ? img(e.items[c].i) : ""}${esc(w)}</button>`;
  function slot(n, i, e, k, wide = "") {
    const s = st(n, i), c = s.v[k], f = c != null, ok = f && slotsOf(e)[k].includes(chipsOf(e)[c]);
    return `<button type="button" class="bk-slot ${wide}${f ? " full" : ""}${mark(n, i, k, ok, f)}" data-slot="${k}" aria-label="${f ? esc(chipsOf(e)[c]) : "Empty space"}">${f ? esc(chipsOf(e)[c]) : ""}</button>`;
  }
  const inp = (n, i, k, ans, size, label) => { const s = st(n, i), v = s.v[k] || "", ok = ans.some(a => norm(a) === norm(v)); return `<input class="bk-in${mark(n, i, k, ok, !!norm(v))}" data-in="${k}" value="${esc(v)}" size="${size}" aria-label="${esc(label)}" autocomplete="off" autocapitalize="off" spellcheck="false">`; };
  const strip = s => `<div class="bk-strip">${s.map(x => `<span>${img(x.i)}${esc(x.w)}</span>`).join("")}</div>`;
  const table = t => `<div class="bk-tw"><table class="bk-t"><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${t.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const opt = (n, i, k, j, text, right) => { const s = st(n, i), on = s.v[k] === j; return `<button type="button" class="bk-op${on ? " on" + mark(n, i, k, right, true) : ""}" data-op="${k}:${j}" aria-pressed="${on}">${esc(text)}</button>`; };

  function body(n, i, e) {
    const s = st(n, i);
    if (e.k === "pics") return bank(n, i, e) + `<div class="bk-pics n${e.items.length}">${e.items.map((x, k) => `<div>${img(x.i)}${slot(n, i, e, k, "w")}</div>`).join("")}</div>`;
    if (e.k === "scramble") return `<div class="bk-pics n${e.items.length}">${e.items.map((x, k) => `<div>${img(x.i)}<b class="bk-j">${[...x.j].join(" ")}</b>${inp(n, i, k, [x.a], 10, "Word " + (k + 1))}</div>`).join("")}</div>`;
    if (e.k === "gap") {
      let k = -1;
      return (e.strip ? strip(e.strip) : "") + (e.bank ? bank(n, i, e) : "") + `<ol class="bk-q">${e.s.map(t => `<li>${t.split(/(\{.+?\})/).map(p => { if (p[0] !== "{") return esc(p); k++; const a = p.slice(1, -1).split("/"); return e.bank ? slot(n, i, e, k) : inp(n, i, k, a, 12, "Answer " + (k + 1)); }).join("")}</li>`).join("")}</ol>`;
    }
    if (e.k === "circle") return `<ol class="bk-q">${e.s.map((t, k) => `<li>${t.split(/(\[.+?\])/).map(p => p[0] !== "[" ? esc(p) : `<span class="bk-ops">${p.slice(1, -1).split("|").map((o, j) => opt(n, i, k, j, o.replace("*", ""), o[0] === "*")).join("")}</span>`).join("")}</li>`).join("")}</ol>`;
    if (e.k === "match") return bank(n, i, e) + `<div class="bk-match">${e.l.map((l, k) => `<div><span>${esc(l)}</span>${slot(n, i, e, k, "w")}</div>`).join("")}</div>`;
    if (e.k === "order") return `<ol class="bk-q">${e.items.map((x, k) => {
      const v = s.v[k] || [], full = v.length === x.t.length, ok = full && [x.a, ...(x.alt || [])].includes(v.map(q => x.t[q]).join(" "));
      return `<li><div class="bk-line${s.c && v.length ? (ok ? " ok" : " no") : ""}">${v.map((q, p) => `<button type="button" class="bk-chip" data-tk="${k}:off:${p}">${esc(x.t[q])}</button>`).join("") || '<em>Tap the words in order.</em>'}</div><div class="bk-bank">${x.t.map((w, q) => v.includes(q) ? `<span class="bk-chip gone" aria-hidden="true">${esc(w)}</span>` : `<button type="button" class="bk-chip" data-tk="${k}:on:${q}">${esc(w)}</button>`).join("")}</div></li>`; }).join("")}</ol>`;
    if (e.k === "sort") return bank(n, i, e) + `<div class="bk-sort">${e.cols.map((c, ci) => `<div data-col="${ci}" role="button" tabindex="0" aria-label="${esc(c)}"><b>${esc(c)}</b><p>${e.items.map((x, q) => s.v[q] === ci ? chip(n, i, q, x.w, e, s.c ? (x.c === ci ? " ok" : " no") : "") : "").join("")}</p></div>`).join("")}</div>`;
    if (e.k === "read") return `<div class="bk-read"><h4>${esc(e.title)}${e.text ? spk(e.text.join(" ")) : ""}</h4>${e.strip ? strip(e.strip) : ""}${(e.text || []).map(p => `<p>${md(p)}</p>`).join("")}${e.table ? table(e.table) : ""}</div>` +
      (e.tf ? `<ol class="bk-q tf">${e.tf.map(([q, a], k) => `<li><span>${esc(q)}</span><span class="bk-ops">${opt(n, i, k, 0, "True", a)}${opt(n, i, k, 1, "False", !a)}</span></li>`).join("")}</ol>`
        : `<ol class="bk-q">${e.q.map((q, k) => `<li><b>${esc(q.q)}</b><span class="bk-ops bl">${q.o.map((o, j) => opt(n, i, k, j, o, j === q.a)).join("")}</span></li>`).join("")}</ol>`);
    return "";
  }
  /* → {total, filled, right} */
  function result(n, i, e) {
    const v = st(n, i).v; let t = 0, f = 0, r = 0; const add = (full, ok) => { t++; if (full) f++; if (full && ok) r++; };
    if (e.k === "scramble") e.items.forEach((x, k) => add(!!norm(v[k]), norm(v[k]) === norm(x.a)));
    else if (e.k === "gap" && !e.bank) e.s.flatMap(s => [...s.matchAll(/\{(.+?)\}/g)]).forEach((m, k) => add(!!norm(v[k]), m[1].split("/").some(a => norm(a) === norm(v[k]))));
    else if (e.k === "circle") e.s.forEach((s, k) => add(v[k] != null, v[k] != null && s.match(/\[(.+?)\]/)[1].split("|")[v[k]][0] === "*"));
    else if (e.k === "order") e.items.forEach((x, k) => { const a = v[k] || []; add(a.length === x.t.length, [x.a, ...(x.alt || [])].includes(a.map(q => x.t[q]).join(" "))); });
    else if (e.k === "sort") e.items.forEach((x, k) => add(v[k] != null, v[k] === x.c));
    else if (e.k === "read" && e.tf) e.tf.forEach(([, a], k) => add(v[k] != null, v[k] === (a ? 0 : 1)));
    else if (e.k === "read") e.q.forEach((q, k) => add(v[k] != null, v[k] === q.a));
    else slotsOf(e).forEach((a, k) => add(v[k] != null, a.includes(chipsOf(e)[v[k]])));
    return { t, f, r };
  }
  const WEB = { match: ["Match. Drag or tap the answers.", "Arrastra o toca cada respuesta."], order: ["Put the words in order.", "Toca las palabras en orden."], pics: ["Drag or tap the word for each picture.", "Arrastra o toca la palabra de cada imagen."] };
  function exHTML(n, i) {
    const e = cls(n).ex[i], s = st(n, i), [t, es] = WEB[e.k] || [e.t, e.es]; let msg = "";
    if (s.c) { const r = result(n, i, e); msg = r.r === r.t ? `<p class="bk-msg ok" role="status">${ic("1F44F")} Great job! All correct.</p>` : `<p class="bk-msg" role="status">${ic("1F4A1")} ${r.f < r.t ? "Some answers are missing. " : ""}${r.r < r.f ? "Look at the orange answers and try again." : "Keep going!"}</p>`; }
    return `<h3><i>${i + 1}</i><span>${esc(t)}<small>${esc(es)}</small></span></h3>${body(n, i, e)}<div class="bk-acts"><button type="button" class="btn sm" data-check>Check</button><button type="button" class="btn sm ghost" data-reset>Clear</button>${msg}</div>`;
  }
  function redraw(el) { const [n, i] = el.dataset.ex.split(".").map(Number); el.innerHTML = exHTML(n, i); }

  /* ---------- free writing and drawing ---------- */
  const field = (k, label, c = "") => `<input class="bk-f ${c}" data-f="${esc(k)}" value="${esc(S.f[k] || "")}" aria-label="${esc(label)}" autocomplete="off" maxlength="160">`;
  const area = (k, label, r = 2) => `<textarea class="bk-f" data-f="${esc(k)}" rows="${r}" aria-label="${esc(label)}" maxlength="1200">${esc(S.f[k] || "")}</textarea>`;
  const starter = (s, k) => { let j = 0; return s.split(/(___)/).map(p => p === "___" ? field(k + "." + j++, s.replace(/___/g, "blank")) : p.trim() ? `<span>${esc(p.trim())}</span>` : "").join(""); };
  const COLORS = ["#13263F", "#D64545", "#F5A000", "#2E9E5B", "#1C6FD1", "#8E44AD", "#8A5A2B"], NAMES = ["black", "red", "orange", "green", "blue", "purple", "brown"];
  const pad = (k, label) => `<div class="bk-pad" data-pad="${esc(k)}"><canvas width="900" height="600" role="img" aria-label="${esc(label)}"></canvas><span class="bk-hint">${esc(label)}</span><div class="bk-tools">${COLORS.map((c, i) => `<button type="button" data-c="${c}" class="${i ? "" : "on"}" style="--c:${c}" aria-label="${NAMES[i]}"></button>`).join("")}<button type="button" class="tx" data-size>Thick</button><button type="button" class="tx" data-undo>Undo</button><button type="button" class="tx" data-wipe>Erase all</button></div></div>`;
  function initPad(el) {
    const k = el.dataset.pad, cv = $("canvas", el), g = cv.getContext("2d"); let col = COLORS[0], w = 6, cur = null;
    const list = () => S.draw[k] || (S.draw[k] = []);
    const one = s => { g.strokeStyle = g.fillStyle = s.c; g.lineWidth = s.w; g.lineCap = g.lineJoin = "round"; g.beginPath(); if (s.p.length === 2) { g.arc(s.p[0], s.p[1], s.w / 2, 0, 7); g.fill(); return; } g.moveTo(s.p[0], s.p[1]); for (let i = 2; i < s.p.length; i += 2) g.lineTo(s.p[i], s.p[i + 1]); g.stroke(); };
    const all = () => { g.clearRect(0, 0, 900, 600); (S.draw[k] || []).forEach(one); el.classList.toggle("has", !!(S.draw[k] || []).length); };
    const at = e => { const r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) * 900 / r.width), Math.round((e.clientY - r.top) * 600 / r.height)]; };
    cv.addEventListener("pointerdown", e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) { } cur = { c: col, w, p: at(e) }; list().push(cur); all(); });
    cv.addEventListener("pointermove", e => { if (!cur) return; const [x, y] = at(e), p = cur.p, L = p.length; if (Math.hypot(x - p[L - 2], y - p[L - 1]) < 4) return; p.push(x, y); g.strokeStyle = cur.c; g.lineWidth = cur.w; g.lineCap = "round"; g.beginPath(); g.moveTo(p[L - 2], p[L - 1]); g.lineTo(x, y); g.stroke(); });
    const end = () => { if (!cur) return; cur = null; save(); }; cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    el.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.c) { col = b.dataset.c; $$("[data-c]", el).forEach(x => x.classList.toggle("on", x === b)); }
      else if ("size" in b.dataset) { w = w === 6 ? 18 : 6; b.classList.toggle("on", w === 18); }
      else if ("undo" in b.dataset) { list().pop(); all(); save(); }
      else if ("wipe" in b.dataset) { if (b.dataset.sure) { S.draw[k] = []; all(); save(); b.textContent = "Erase all"; delete b.dataset.sure; } else { b.dataset.sure = 1; b.textContent = "Sure?"; setTimeout(() => { b.textContent = "Erase all"; delete b.dataset.sure; }, 3000); } }
    });
    all();
  }

  /* ---------- stamps ---------- */
  let sid = 0;
  const modDone = d => B.classes.filter(c => c.mod === d.n).every(c => S.done[c.n]);
  function stamp(d, size, on) { const id = "st" + ++sid; return `<svg class="bk-stamp${on ? " on" : ""}" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="${esc(d.stamp)} stamp${on ? "" : " (not yet)"}"><defs><path id="${id}" d="M100,170 a70,70 0 1,1 0,-140 a70,70 0 1,1 0,140"/></defs><circle cx="100" cy="100" r="94" fill="${on ? d.soft : "#fff"}" stroke="${on ? d.color : "#B8C0CB"}" stroke-width="6" ${on ? "" : 'stroke-dasharray="10 8"'}/><circle cx="100" cy="100" r="56" fill="none" stroke="${on ? d.color : "#B8C0CB"}" stroke-width="3" ${on ? "" : 'stroke-dasharray="6 6"'}/><text font-family="Fredoka, sans-serif" font-weight="700" font-size="18" letter-spacing="1.5" fill="${on ? d.dark : "#6C788A"}"><textPath href="#${id}" startOffset="50%" text-anchor="middle">${esc(d.stamp.toUpperCase())}</textPath></text>${on ? `<image href="${A}om/${d.o}.svg" x="58" y="58" width="84" height="84"/>` : ""}</svg>`; }

  /* ---------- pages ---------- */
  function home() {
    const next = B.classes.find(c => !S.done[c.n]);
    app.innerHTML = `<section class="bk-cover" style="background-image:linear-gradient(90deg,rgba(10,37,64,.92),rgba(10,37,64,.55)),url(${A}${B.cover})"><div class="bk-w"><p class="k">TRONWELL Summer Kids 2027 · ${esc(B.name)}</p><h1>Around the World</h1><h2>My Travel Booklet</h2>
      <label class="bk-name"><span>My name</span>${field("name", "My first name")}</label><p class="es">Escribe solo tu nombre, sin apellido.</p>
      <p class="go"><a class="btn big" href="#/${next ? next.n : 1}">${next ? "Go to Class " + next.n : "Go to Class 1"}</a> <a class="btn big ghost" href="pdf/booklet-${B.g}.pdf" download>${ic("1F5A8")} Download PDF</a></p></div></section>
    <div class="bk-w"><p id="nosave" class="bk-warn" ${canSave ? "hidden" : ""}>This browser can't save your answers. Este navegador no puede guardar tus respuestas. Abre el booklet en una ventana normal, no privada.</p>
    <h2 class="bk-h">Our route <small>Elige una clase.</small></h2>${B.modules.map(d => `<section class="bk-mod" style="${vars(d)}"><h3>${esc(d.name)} <small>${esc(d.where)}</small></h3><div class="bk-cards">${B.classes.filter(c => c.mod === d.n).map(c => `<a class="bk-card${S.done[c.n] ? " done" : ""}" href="#/${c.n}"><img src="${A}${c.cover}" alt="" loading="lazy"><b>${c.n}</b><span>${esc(c.title)}<small>${S.done[c.n] ? "Done!" : esc(c.date)}</small></span></a>`).join("")}</div></section>`).join("")}
    <h2 class="bk-h">My stamps <small>Termina las tres clases de un continente y gana su timbre.</small></h2><div class="bk-stamps">${B.modules.map(d => `<div>${stamp(d, 150, modDone(d))}<b>${esc(d.name)}</b></div>`).join("")}</div>
    <h2 class="bk-h">My passport <small>Dibújate y completa.</small></h2><section class="bk-box bk-dw">${pad("pass", "Draw yourself")}<div class="bk-st">${["I'm from ___.", "I like ___.", "I'd like to visit ___", "because ___.", "My favorite place in our trip is ___."].map((s, i) => `<p>${starter(s, "pass" + i)}</p>`).join("")}</div></section>
    <h2 class="bk-h">Phrases for class <small>Frases para la clase</small></h2><div class="bk-phr">${B.phrases.map(([a, s]) => `<p><span><b>${esc(a)}</b><small>${esc(s)}</small></span>${spk(a)}</p>`).join("")}</div>
    <p class="bk-del"><button type="button" class="btn sm ghost" data-del>Start again</button> <small>Borra todas las respuestas de este equipo.</small></p></div>`;
  }
  function page(n, tab) {
    const c = cls(n), d = modOf(c), N = c.notes, W = c.write, K = "c" + n, heads = N.cols || [""];
    const single = heads.length === 1;
    app.innerHTML = `<div class="bk-pg t-${tab}" style="${vars(d)}"><section class="bk-hd"><div class="bk-w"><b class="n">${n}</b><div><p>${esc(d.name)} · ${esc(c.date)}</p><h1>${esc(c.title)}</h1><p>${esc(c.where)}</p></div><img src="${A}${c.cover}" alt=""></div></section>
    <div class="bk-w"><nav class="bk-tabs" aria-label="Pages"><a href="#/${n}/class" class="${tab === "class" ? "on" : ""}" ${tab === "class" ? 'aria-current="page"' : ""}>In class</a><a href="#/${n}/home" class="${tab === "home" ? "on" : ""}" ${tab === "home" ? 'aria-current="page"' : ""}>At home</a></nav>
    <div class="p-class"><p class="bk-goal"><b>My goal:</b> ${esc(c.can)} ${spk(c.can.replace(/^I can[^:]*: /, ""))}</p>
      <section class="bk-box"><h2>${ic("1F4DA")} My words <small>${B.g === "explorers" ? "Escucha, repite y copia la palabra." : "Escucha, repite y escríbela en español."}</small></h2><div class="bk-words">${c.words.map((w, i) => `<div>${img(w.i)}<b>${esc(w.w)}</b>${spk(w.w)}${field(K + ".w" + i, B.g === "explorers" ? "Copy: " + w.w : w.w + " in Spanish")}</div>`).join("")}</div></section>
      <section class="bk-box"><h2>${ic("1F4AC")} Language box <small>Usa estas frases hoy.</small></h2><div class="bk-rules">${c.rules.map(r => `<div><h3>${esc(r.t)}</h3>${r.x.map(x => `<p><span>${md(x)}</span>${spk(x)}</p>`).join("")}</div>`).join("")}</div></section>
      <section class="bk-box"><h2>${ic("1F9ED")} Mission notes: ${esc(N.t)} <small>Escribe durante la misión.</small></h2><div class="bk-notes${single ? " one" : ""}" style="--n:${heads.length}">${N.cols ? `<div class="r h"><b></b>${heads.map(h => `<b>${esc(h)}</b>`).join("")}</div>` : ""}${N.rows.map((r, i) => `<div class="r"><b>${esc(r)}</b>${heads.map((h, j) => `<label><span>${esc(single ? "" : h)}</span>${area(`${K}.n${i}.${j}`, r + " " + h, 1)}</label>`).join("")}</div>`).join("")}${(N.extra || []).map((r, i) => `<div class="r x"><b>${esc(r)}</b><label>${area(`${K}.x${i}`, r, 1)}</label></div>`).join("")}</div>
      <p class="bk-new"><b>New words I heard today</b>${[0, 1, 2].map(i => field(`${K}.nw${i}`, "New word " + (i + 1))).join("")}</p></section>
      <p class="bk-next noprint"><a class="btn" href="#/${n}/home">Next: At home</a></p></div>
    <div class="p-home"><p class="bk-goal">Do this page after class. <small>Haz esta página después de la clase. Son unos 20 minutos.</small></p>
      ${c.ex.map((e, i) => `<section class="bk-box bk-ex" data-ex="${n}.${i}">${exHTML(n, i)}</section>`).join("")}
      <section class="bk-box"><h3><i>4</i><span>${esc(W.t)}<small>${esc(W.es)}</small></span></h3>${W.draw ? `<div class="bk-dw">${pad(K, W.draw)}<div class="bk-st">${W.s.map((s, i) => `<p>${starter(s, `${K}.s${i}`)}</p>`).join("")}</div></div>` : `<p class="bk-help">${W.s.map(s => `<span>${esc(s)}</span>`).join("")}</p>${area(K + ".t", W.t, 7)}`}</section>
      <section class="bk-box bk-fam">${ic("1F3E0")}<p><b>${esc(c.home[0])}</b>${spk(c.home[0])}<small>${esc(c.home[1])}</small></p></section>
      <section class="bk-box"><h2>How was it? <small>¿Cómo te fue?</small></h2>${["I know the words.", "I can say the sentences.", "I can do the mission."].map((t, i) => `<div class="bk-rate"><span>${t}</span><span class="bk-ops">${["Not yet", "Almost", "Yes!"].map((o, j) => `<button type="button" class="bk-op${S.f[`${K}.r${i}`] === j ? " on" : ""}" data-rate="${K}.r${i}:${j}" aria-pressed="${S.f[`${K}.r${i}`] === j}">${o}</button>`).join("")}</span></div>`).join("")}
      <div class="bk-done" id="done">${doneHTML(n)}</div></section></div>
    <nav class="bk-pn noprint">${n > 1 ? `<a class="btn sm ghost" href="#/${n - 1}">Class ${n - 1}</a>` : "<span></span>"}<button type="button" class="btn sm ghost" data-print>${ic("1F5A8")} Print or save this class</button>${n < 15 ? `<a class="btn sm ghost" href="#/${n + 1}">Class ${n + 1}</a>` : "<span></span>"}</nav></div></div>`;
  }
  function doneHTML(n) { const d = modOf(cls(n)), left = B.classes.filter(c => c.mod === d.n && !S.done[c.n]).length; return S.done[n] ? `${stamp(d, 120, left === 0)}<p><b>Class ${n} is done!</b> ${left ? `${left} more for your ${esc(d.name)} stamp.` : `You have the ${esc(d.name)} stamp!`}<br><button type="button" class="bk-link" data-done>I'm not finished yet</button></p>` : `<button type="button" class="btn big noprint" data-done>${ic("1F6C2")} I'm done with Class ${n}</button>`; }
  function credits() {
    app.innerHTML = `<div class="bk-w"><h1 class="bk-h">Picture credits</h1><p>Photos from Wikimedia Commons. Some pictures were cropped or cut out. Icons: <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p><ul class="bk-cr">${B.credits.map(c => `<li><a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.title)}</a>. ${esc(c.author)}. ${c.licenseUrl ? `<a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>` : esc(c.license)}</li>`).join("")}</ul></div>`;
  }
  const grow = t => { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; };
  let shown = "";
  function route() {
    const [a, b] = location.hash.replace(/^#\/?/, "").split("/"), n = +a; sel = null; if (hasTTS) speechSynthesis.cancel();
    if (n >= 1 && n <= 15) page(n, b === "home" ? "home" : "class"); else if (a === "credits") credits(); else home();
    $$("[data-pad]").forEach(initPad); $$("textarea").forEach(grow);
    document.title = (n >= 1 && n <= 15 ? `${n} · ${cls(n).title} · ` : "") + "My Travel Booklet · " + B.name;
    if (shown !== location.hash) { scrollTo(0, 0); if (shown) app.focus({ preventScroll: true }); } shown = location.hash;
  }

  /* ---------- events ---------- */
  function touch(n, i) { st(n, i).c = 0; save(); }
  function place(el, c, target) {                       // target: slot or column element
    const [n, i] = el.dataset.ex.split(".").map(Number), e = cls(n).ex[i], v = st(n, i).v;
    if (e.k === "sort") { if (target) v[c] = +target.dataset.col; else delete v[c]; }
    else { for (const k in v) if (v[k] === c) delete v[k]; if (target) v[+target.dataset.slot] = c; }
    sel = null; touch(n, i); redraw(el);
  }
  let drag = null, justDragged = 0;
  document.addEventListener("pointerdown", ev => {
    const el = ev.target.closest(".bk-ex"); if (!el || ev.button) return;
    const ch = ev.target.closest("[data-chip]"), sl = ev.target.closest("[data-slot].full"); if (!ch && !sl) return;
    const [n, i] = el.dataset.ex.split(".").map(Number);
    drag = { el, c: ch ? +ch.dataset.chip : st(n, i).v[+sl.dataset.slot], src: ch || sl, x: ev.clientX, y: ev.clientY, id: ev.pointerId };
  });
  document.addEventListener("pointermove", ev => {
    if (!drag || ev.pointerId !== drag.id) return;
    if (!drag.g) { if (Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 7) return; drag.g = document.createElement("div"); drag.g.className = "bk-chip bk-ghost"; drag.g.textContent = drag.src.textContent; document.body.append(drag.g); drag.src.classList.add("lift"); }
    drag.g.style.transform = `translate(${ev.clientX}px,${ev.clientY}px) translate(-50%,-60%)`;
    const t = over(ev); $$(".hot", drag.el).forEach(x => x.classList.toggle("hot", x === t)); if (t) t.classList.add("hot");
  });
  const over = ev => { const x = document.elementFromPoint(ev.clientX, ev.clientY), t = x && x.closest("[data-slot],[data-col]"); return t && drag.el.contains(t) ? t : null; };
  document.addEventListener("pointerup", ev => {
    if (!drag || ev.pointerId !== drag.id) return; const d = drag;
    if (d.g) { const t = over(ev); d.g.remove(); justDragged = Date.now(); place(d.el, d.c, t); } drag = null;
  });
  document.addEventListener("pointercancel", () => { if (drag && drag.g) { drag.g.remove(); drag.src.classList.remove("lift"); } drag = null; });

  document.addEventListener("click", ev => {
    const t = ev.target, q = s => t.closest(s); let b;
    if ((b = q("[data-say]"))) return speak(b.dataset.say);
    if (q("[data-print]")) return window.print();
    if ((b = q("[data-rate]"))) { const [k, j] = b.dataset.rate.split(":"); S.f[k] = +j; save(); $$("[data-rate]", b.parentNode).forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); return; }
    if (q("[data-done]")) { const n = +location.hash.split("/")[1]; if (S.done[n]) delete S.done[n]; else S.done[n] = 1; save(); $("#done").innerHTML = doneHTML(n); return; }
    if ((b = q("[data-del]"))) { if (b.dataset.sure) { S = { f: {}, ex: {}, done: {}, draw: {} }; try { localStorage.removeItem(KEY); } catch (e) { } route(); } else { b.dataset.sure = 1; b.textContent = "Sure? Tap again to erase everything"; setTimeout(() => { if (b.isConnected) { b.textContent = "Start again"; delete b.dataset.sure; } }, 4000); } return; }
    const el = q(".bk-ex"); if (!el || Date.now() - justDragged < 60) return;
    const [n, i] = el.dataset.ex.split(".").map(Number), e = cls(n).ex[i], s = st(n, i);
    if (q("[data-check]")) { s.c = 1; save(); return redraw(el); }
    if (q("[data-reset]")) { S.ex[n + "." + i] = { v: {} }; sel = null; save(); return redraw(el); }
    if ((b = q("[data-op]"))) { const [k, j] = b.dataset.op.split(":").map(Number); s.v[k] = j; touch(n, i); return redraw(el); }
    if ((b = q("[data-tk]"))) { const [k, m, p] = b.dataset.tk.split(":"), a = s.v[k] || (s.v[k] = []); if (m === "on") a.push(+p); else a.splice(+p, 1); touch(n, i); return redraw(el); }
    if ((b = q("[data-chip]"))) { const c = +b.dataset.chip; if (e.k === "sort" && s.v[c] != null) return place(el, c, null); sel = sel && sel.n === n && sel.i === i && sel.c === c ? null : { n, i, c }; return redraw(el); }
    if ((b = q("[data-slot],[data-col]"))) {
      if (sel && sel.n === n && sel.i === i) return place(el, sel.c, b);
      if (b.dataset.slot != null && s.v[+b.dataset.slot] != null) { delete s.v[+b.dataset.slot]; touch(n, i); redraw(el); }
    }
  });
  document.addEventListener("keydown", ev => { const c = ev.target.closest && ev.target.closest("[data-col]"); if (c && ev.target === c && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); c.click(); } });
  document.addEventListener("input", ev => {
    const t = ev.target;
    if (t.dataset.f) { S.f[t.dataset.f] = t.value; if (t.tagName === "TEXTAREA") grow(t); save(); }
    else if (t.dataset.in != null) { const el = t.closest(".bk-ex"), [n, i] = el.dataset.ex.split(".").map(Number), s = st(n, i); s.v[t.dataset.in] = t.value; s.c = 0; t.classList.remove("ok", "no"); const m = $(".bk-msg", el); if (m) m.remove(); save(); }
  });
  addEventListener("hashchange", route); addEventListener("beforeprint", () => $$("textarea").forEach(grow));
  route();
})();
