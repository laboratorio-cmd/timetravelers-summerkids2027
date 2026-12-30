/* TRONWELL Summer Kids 2027 · Around the World — portal app (static, no data stored) */
(() => {
  "use strict";
  const SK = window.SK;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $("#app");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const om = (code, cls = "") => !code ? "" : SK.cutouts[code]
    ? `<img class="om cut ${cls}" src="assets/cut/${SK.cutouts[code].file}" alt="" aria-hidden="true" loading="lazy">`
    : `<img class="om ${cls}" src="assets/om/${code}.svg" alt="" aria-hidden="true" loading="lazy">`;
  const photo = (f, alt = "", cls = "") => `<img class="ph ${cls}" src="assets/photos/${esc(f)}" alt="${esc(alt)}" loading="lazy">`;
  const pic = (it, cls = "") => it.img ? photo(it.img, it.w, cls) : it.o ? om(it.o, cls) : "";
  const mission = n => SK.missions[n];
  const moduleOf = m => SK.modules[m.module - 1];
  const allMissions = () => Object.values(SK.missions).sort((a, b) => a.n - b.n);
  const modVars = md => `--mc:${md.color};--ms:${md.soft}`;
  const CARD_COLORS = ["#2F6DB5", "#E4572E", "#0E9AA7", "#8E44AD", "#D98E04", "#2E8B57"];

  /* ---------- route state ---------- */
  let G = "explorers";
  function parse() {
    const h = location.hash.replace(/^#/, "") || "/";
    const [p, q] = h.split("?");
    const qs = new URLSearchParams(q || "");
    if (qs.get("g") && SK.groups[qs.get("g")]) G = qs.get("g");
    return { parts: p.split("/").filter(Boolean), qs };
  }
  const link = (path, g = G) => `#${path}?g=${g}`;
  const absLink = path => location.href.split("#")[0] + link(path);

  /* ---------- audio (en-US, 2nd click slower) ---------- */
  let voice = null, lastSaid = "", lastAt = 0;
  function pickVoice() {
    const vs = speechSynthesis.getVoices().filter(v => /^en[-_]US/i.test(v.lang));
    voice = vs.find(v => /Aria|Jenny|Samantha|Google US English|Zira/i.test(v.name)) || vs[0] || null;
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    const t = String(text).replace(/…|\.\.\.|_{2,}/g, " ").replace(/\s*\/\s*/g, ". ").replace(/\s+/g, " ").trim();
    const slow = t === lastSaid && Date.now() - lastAt < 6000;
    lastSaid = t; lastAt = Date.now();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "en-US"; if (voice) u.voice = voice; u.rate = slow ? 0.62 : 0.88;
    speechSynthesis.speak(u);
  }
  const spk = t => `<button class="spk" data-say="${esc(t)}" aria-label="Listen" title="Listen (click twice: slower)">${om("1F50A")}</button>`;

  /* ---------- blocks ---------- */
  function blocks(arr, m, opt = {}) { return (arr || []).map(b => block(b, m, opt)).join(""); }
  function block(b, m, opt) {
    switch (b.t) {
      case "text": return `<p class="b-text">${esc(b.text)}</p>`;
      case "tip": return `<p class="b-tip">${om("1F4A1")} ${esc(b.text)}</p>`;
      case "steps": return `<ol class="b-steps">${b.items.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`;
      case "facts": return `<div class="b-facts">${b.title ? `<h4>${esc(b.title)}</h4>` : ""}<dl>${b.rows.map(r => `<dt>${esc(r[0])}</dt><dd>${r[2] ? om(r[2]) : ""}<span>${esc(r[1])}</span></dd>`).join("")}</dl></div>`;
      case "items": return `<div class="b-items${b.big ? " big" : ""}">${b.title ? `<h4>${esc(b.title)}</h4>` : ""}<div class="grid">${b.items.map(it =>
        `<figure class="it${it.tag ? " tagged" : ""}">${pic(it)}<figcaption>${esc(it.w)}${it.note ? `<small>${esc(it.note)}</small>` : ""}</figcaption>${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : ""}</figure>`).join("")}</div></div>`;
      case "table": return `<div class="b-table">${b.title ? `<h4>${esc(b.title)}</h4>` : ""}<table><thead><tr>${b.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "ask": return `<div class="b-ask"><span class="lbl">${om("2753")} Ask</span>${b.lines.map(l => `<p class="bub q">${esc(l)}${spk(l)}</p>`).join("")}</div>`;
      case "say": return `<div class="b-say"><span class="lbl">${om("1F5E3")} Say</span>${b.lines.map(l => `<p class="bub a">${frame(l)}${spk(l)}</p>`).join("")}</div>`;
      case "model": return modelHTML(b.lines);
      case "words": return wordsHTML(b.items);
      case "photo": return `<figure class="b-photo">${photo(b.img, b.caption)}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`;
      case "photos": return `<div class="b-photos n${b.items.length}">${b.items.map(it => `<figure>${photo(it.img, it.caption)}${it.caption ? `<figcaption>${esc(it.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`;
      case "route": return `<div class="b-route">${b.title ? `<h4>${esc(b.title)}</h4>` : ""}<ol>${b.stops.map((s, i) => `<li>${pic(s)}<b>${esc(s.w)}</b>${s.note ? `<small>${esc(s.note)}</small>` : ""}</li>${i < b.stops.length - 1 ? '<li class="arr" aria-hidden="true">→</li>' : ""}`).join("")}</ol></div>`;
      case "form": return `<div class="b-form"><h4>${om("270F")} ${esc(b.title)}</h4>${b.fields.map(f => `<div class="fl"><span>${esc(f)}</span><i></i></div>`).join("")}<p class="paper">${om("1F4DD")} Write on paper or in your notebook.</p></div>`;
      case "draw": return `<div class="b-draw"><span>${om("1F58D")} ${esc(b.label)}</span></div>`;
      case "secret": return `<div class="b-secret"><button class="btn ghost reveal" data-reveal>${om("1F50E")} ${esc(b.label)}</button><div class="hidden-c" hidden>${b.text ? `<p>${esc(b.text)}</p>` : ""}${b.items ? `<div class="b-items"><div class="grid">${b.items.map(it => `<figure class="it">${pic(it)}<figcaption>${esc(it.w)}</figcaption></figure>`).join("")}</div></div>` : ""}</div></div>`;
      case "levelup": return `<div class="b-level"><span class="lbl">${om("1F680")} Level up</span><ul>${b.lines.map(l => `<li>${esc(l)}${spk(l)}</li>`).join("")}</ul></div>`;
      case "act": return actHTML(b, m, opt);
      case "rule": return `<div class="b-rule"><h4>${om("1F9E9", "h")} ${esc(b.title)}</h4>${b.text ? `<p class="r-txt">${esc(b.text)}</p>` : ""}
        <ul class="r-ex">${b.examples.map(x => `<li><span>${marks(x)}</span>${spk(x.replace(/\*\*/g, ""))}</li>`).join("")}</ul>
        ${b.es ? `<div class="r-es"><button class="btn ghost sm" data-reveal>${om("1F1E8-1F1F1", "b")} En español</button><p hidden>${esc(b.es)}</p></div>` : ""}</div>`;
      case "pron": return `<div class="b-pron"><span class="lbl">${om("1F444")} Say it well</span><p>${esc(b.text)}</p><div class="b-words">${b.words.map(w => `<button class="chip" data-say="${esc(w.replace(/\*\*/g, ""))}"><span>${marks(w)}</span>${om("1F50A")}</button>`).join("")}</div></div>`;
      case "widget": return widget(b.id, m, opt);
      default: return "";
    }
  }
  const frame = l => `<span class="ft">${esc(l).replace(/…|_{2,}/g, '<span class="blank">…</span>')}</span>`;
  const marks = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<mark>$1</mark>");
  const KINDS = { game: ["1F3B2", "Game"], speaking: ["1F5E3", "Speaking"], listening: ["1F442", "Listening"], reading: ["1F4D6", "Reading"], writing: ["270F", "Writing"], moving: ["1F3C3", "Move"], drawing: ["1F58D", "Drawing"] };
  // Activity container: title, minutes, kind, one-line instruction and its own blocks
  function actHTML(a, m, opt = {}, id = "") {
    const k = KINDS[a.kind] || KINDS.game;
    return `<section class="b-act k-${esc(a.kind || "game")}"${id ? ` id="${id}"` : ""}><header>${om(k[0], "h")}<b>${esc(a.title)}</b><span class="a-kind">${k[1]}</span>${a.mins ? `<span class="a-min">${a.mins} min</span>` : ""}</header>
      ${a.how ? `<p class="a-how">${esc(a.how)}${opt.print ? "" : spk(a.how)}</p>` : ""}${blocks(a.blocks, m, opt)}</section>`;
  }
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const jattr = o => esc(JSON.stringify(o));
  const modelHTML = lines => `<div class="b-model"><button class="btn sm playall" data-playall>${om("25B6")} Play all</button>${lines.map(([who, t]) =>
    `<p class="ml ${who === "A" ? "a" : who === "C" ? "c" : who === "D" ? "d" : "b"}"><span class="who">${esc(who)}</span><span class="t">${esc(t)}</span>${spk(t)}</p>`).join("")}</div>`;
  const wordsHTML = items => `<div class="b-words">${items.map(it => `<button class="chip" data-say="${esc(it.w)}">${pic(it)}<span>${esc(it.w)}</span></button>`).join("")}</div>`;

  /* ---------- widgets ---------- */
  function widget(id, m, opt) {
    const w = (m.widgets || {})[id];
    if (!w) return "";
    const key = `w-${m.n}-${id}-${Math.random().toString(36).slice(2, 7)}`;
    if (opt.print) return widgetPrint(w, m);
    switch (w.type) {
      case "timer": return `<div class="w-timer" id="${key}" data-min="${w.minutes}"><span class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg"/></svg><b>${pad(Math.floor(w.minutes))}:${pad(Math.round(w.minutes * 60) % 60)}</b></span><span class="tbtns"><button class="btn sm" data-t="go">Start</button><button class="btn ghost sm" data-t="reset">Reset</button></span></div>`;
      case "map": return `<div class="w-map" id="${key}">${mapSVG(w, true)}${w.closable ? `<p class="hint">${om("1F6A7")} Click a street to close it. Click again to open it.</p>` : ""}</div>`;
      case "scene": return `<div class="w-scene">${sceneHTML(w)}</div>`;
      case "draw": return `<div class="w-draw" data-w='${esc(JSON.stringify(w.cards))}'><div class="dcard empty"><span>${om("1F0CF")}</span><b>${esc(w.label)}</b></div><button class="btn" data-draw>${om("1F3B2", "b")} Draw a card</button></div>`;
      case "postcard": return postcardHTML(w);
      case "match": return matchHTML(w);
      case "quiz": return `<div class="w-quiz" data-w="${jattr(w)}" data-i="0">${quizBody(w, 0)}</div>`;
      case "order": return `<div class="w-order" data-w="${jattr(w)}" data-i="0">${orderBody(w, 0)}</div>`;
      case "memory": return memoryHTML(w);
      case "bingo": return bingoCaller(w, m, id);
      case "wheel": return wheelHTML(w);
      case "reveal": return `<div class="w-reveal" data-w="${jattr(w)}" data-i="0">${revealBody(w, 0)}</div>`;
      case "sort": return sortHTML(w);
      default: return "";
    }
  }
  function widgetPrint(w, m) {
    switch (w.type) {
      case "timer": return "";
      case "map": return `<div class="w-map">${mapSVG(w, false)}</div>`;
      case "scene": return `<div class="w-scene">${sceneHTML(w)}</div>`;
      case "draw": return `<div class="b-items"><h4>${esc(w.label)}s</h4><div class="grid">${w.cards.map(c => `<figure class="it">${pic(c)}<figcaption>${esc(c.w)}</figcaption></figure>`).join("")}</div></div>`;
      case "postcard": return `<div class="pc-print"><div class="pc-l">${w.prompts.map(p => `<div class="fl"><span>${esc(p)}</span><i></i></div>`).join("")}</div><div class="pc-r"><div class="stamp-box">${om("1F4EE")}</div><div class="fl"><span>To:</span><i></i></div><div class="fl"><span></span><i></i></div></div></div>`;
      case "match": return `<div class="b-items"><div class="grid">${w.pairs.map(p => `<figure class="it">${pic(p)}<figcaption>${esc(p.w)}</figcaption></figure>`).join("")}</div></div>`;
      case "quiz": return `<ol class="pr-quiz">${w.items.map(it => `<li>${it.say ? `<span class="small">Listen.</span> ` : ""}${it.o || it.img ? pic(it, "qpic") : ""}${esc(it.q || "")}
        <span class="opts">${it.options.map((o, k) => `<span>${"abcdef"[k]}) ${typeof o === "string" ? esc(o) : pic(o, "opic") + esc(o.w || "")}</span>`).join("")}</span></li>`).join("")}</ol>`;
      case "order": return `<ol class="pr-order">${w.items.map(s => `<li><span class="scr">${shuffle(s.split(/\s+/)).map(esc).join("  /  ")}</span><i></i></li>`).join("")}</ol>`;
      case "memory": return `<div class="pr-mem">${w.pairs.flatMap(p => [`<div>${pic(p)}</div>`, `<div><b>${esc(p.w)}</b></div>`]).join("")}</div><p class="small">Cut out the cards. Play in pairs.</p>`;
      case "bingo": return `<div class="pr-bingo">${[0, 1, 2, 3].map(() => bingoGrid(w, false)).join("")}</div>`;
      case "wheel": case "reveal": return `<div class="b-items"><div class="grid">${w.items.map(it => `<figure class="it">${pic(it)}<figcaption>${esc(it.w)}</figcaption></figure>`).join("")}</div></div>`;
      case "sort": return `<table class="pr-sort"><thead><tr>${w.groups.map(g => `<th>${g.o ? om(g.o) : ""} ${esc(g.w)}</th>`).join("")}</tr></thead><tbody>${Array.from({ length: Math.ceil(w.items.length / w.groups.length) + 1 }, () => `<tr>${w.groups.map(() => "<td></td>").join("")}</tr>`).join("")}</tbody></table>
        <p class="small">Write the words in the right group: ${shuffle(w.items).map(i => esc(i.w)).join(" · ")}</p>`;
      default: return "";
    }
  }

  /* quiz: one question at a time (choose, listen and choose, true/false, odd one out) */
  function quizBody(w, i) {
    const it = w.items[i], opts = shuffle(it.options.map((o, k) => ({ o, k })));
    return `<div class="qz-top"><span class="qz-n">${w.title ? esc(w.title) + " · " : ""}${i + 1} / ${w.items.length}</span>
      <span><button class="btn ghost sm" data-qz="-1"${i ? "" : " disabled"}>←</button> <button class="btn ghost sm" data-qz="1"${i < w.items.length - 1 ? "" : " disabled"}>Next →</button></span></div>
      <div class="qz-q">${it.say ? `<button class="btn big qz-listen" data-say="${esc(it.say)}">${om("1F50A", "b")} Listen</button>` : ""}${it.o || it.img ? pic(it, "qpic") : ""}${it.q ? `<p>${esc(it.q)}${it.say ? "" : spk(it.q)}</p>` : ""}</div>
      <div class="qz-opts${opts.some(x => typeof x.o !== "string") ? " pics" : ""}">${opts.map(({ o, k }) => `<button class="qz-o" data-k="${k}" data-a="${it.a}">${typeof o === "string" ? esc(o) : pic(o, "opic") + `<span>${esc(o.w || "")}</span>`}</button>`).join("")}</div>`;
  }
  /* order: tap the words to build the sentence */
  function orderBody(w, i) {
    const s = w.items[i], parts = s.split(/\s+/);
    let sh; do { sh = shuffle(parts.map((p, k) => ({ p, k }))); } while (parts.length > 2 && sh.every((x, j) => x.k === j));
    return `<div class="qz-top"><span class="qz-n">${w.title ? esc(w.title) + " · " : ""}${i + 1} / ${w.items.length}</span>
      <span><button class="btn ghost sm" data-od="-1"${i ? "" : " disabled"}>←</button> <button class="btn ghost sm" data-od="1"${i < w.items.length - 1 ? "" : " disabled"}>Next →</button></span></div>
      <div class="od-line" data-ans="${esc(s)}"></div>
      <div class="od-pool">${sh.map(x => `<button class="od-w">${esc(x.p)}</button>`).join("")}</div>
      <p class="od-tools"><button class="btn sm" data-od-check>${om("2705", "b")} Check</button> <button class="btn ghost sm" data-od-show>Show</button></p>`;
  }
  /* memory: picture card + word card, called by grid position (A1, B3…) */
  function memoryHTML(w) {
    const cards = shuffle(w.pairs.flatMap((p, i) => [{ i, t: "p", p }, { i, t: "w", p }]));
    const cols = cards.length > 12 ? 4 : cards.length > 8 ? 4 : 3;
    return `<div class="w-mem" data-w="${jattr(w)}"><div class="mem-grid c${cols}">${cards.map((c, j) => `<button class="mem-c" data-i="${c.i}" data-t="${c.t}"><span class="mem-back">${"ABCDEFGH"[Math.floor(j / cols)]}${j % cols + 1}</span>
      <span class="mem-front">${c.t === "p" ? pic(c.p).replace(' loading="lazy"', "") : `<b>${esc(c.p.w)}</b>`}</span></button>`).join("")}</div>
      <p class="hint">Students say two cards: "A1 and C3!" <button class="btn ghost sm" data-mem-new>Start again</button></p></div>`;
  }
  /* bingo: the teacher calls, each student opens a different card */
  function bingoGrid(w, live) {
    const n = w.size || 3, pick = shuffle(w.items).slice(0, n * n);
    return `<div class="bingo-g s${n}">${pick.map(it => `<button class="bg-c"${live ? "" : " disabled"}>${pic(it)}<span>${esc(it.w)}</span></button>`).join("")}</div>`;
  }
  function bingoCaller(w, m, id) {
    return `<div class="w-bingo" data-w="${jattr(w)}"><div class="bc-card"><span class="bc-empty">${om("1F3B1")}<b>Bingo!</b></span></div>
      <p class="bc-tools"><button class="btn" data-bingo-call>${om("1F3B2", "b")} Call a word</button>
      <button class="btn ghost sm" data-copy="${esc(absLink(`/c/${m.n}/bingo/${id}`))}">${om("1F517", "b")} Copy bingo card link</button>
      <button class="btn ghost sm" data-bingo-new>New game</button></p><div class="bc-called"></div>
      <p class="hint">Paste the link in the Meet chat: every student gets a different card.</p></div>`;
  }
  /* wheel of prompts */
  function wheelHTML(w) {
    const n = w.items.length, R = 100, cols = ["#F5A000", "#2F6DB5", "#E4572E", "#0E9AA7", "#8E44AD", "#2E8B57"];
    const seg = (i) => { const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      const p = a => `${110 + R * Math.cos(a)},${110 + R * Math.sin(a)}`, mid = (a0 + a1) / 2;
      const cx = 110 + R * .62 * Math.cos(mid), cy = 110 + R * .62 * Math.sin(mid), it = w.items[i];
      const icon = it.o ? (SK.cutouts[it.o] ? `assets/cut/${SK.cutouts[it.o].file}` : `assets/om/${it.o}.svg`) : "";
      return `<path d="M110,110 L${p(a0)} A${R},${R} 0 ${n === 1 ? 1 : 0},1 ${p(a1)} Z" fill="${cols[i % cols.length]}" stroke="#fff" stroke-width="2"/>` +
        (icon ? `<image href="${icon}" x="${cx - 15}" y="${cy - 15}" width="30" height="30"/>` : `<text x="${cx}" y="${cy + 6}" text-anchor="middle" class="wh-n">${i + 1}</text>`); };
    return `<div class="w-wheel" data-w="${jattr(w)}"><div class="wh-box"><svg class="wh" viewBox="0 0 220 220">${w.items.map((_, i) => seg(i)).join("")}<circle cx="110" cy="110" r="16" fill="#0A2540"/></svg><span class="wh-ptr"></span></div>
      <div class="wh-r"><div class="wh-res"><span class="small">${esc(w.title || "Spin the wheel!")}</span></div><button class="btn big" data-spin>${om("1F3A1", "b")} Spin</button></div></div>`;
  }
  /* mystery picture: start zoomed in, zoom out step by step */
  const ZOOMS = [5, 3.2, 2, 1];
  function revealBody(w, i) {
    const it = w.items[i], fx = 20 + Math.round(Math.random() * 60), fy = 20 + Math.round(Math.random() * 60);
    return `<div class="qz-top"><span class="qz-n">${w.title ? esc(w.title) + " · " : ""}${i + 1} / ${w.items.length}</span>
      <span><button class="btn ghost sm" data-rv="-1"${i ? "" : " disabled"}>←</button> <button class="btn ghost sm" data-rv="1"${i < w.items.length - 1 ? "" : " disabled"}>Next →</button></span></div>
      <div class="rv-box" data-z="0"><div class="rv-in" style="transform:scale(${ZOOMS[0]});transform-origin:${fx}% ${fy}%">${pic(it, "rv-pic")}</div></div>
      <p class="rv-tools"><button class="btn" data-rv-out>${om("1F50D", "b")} Zoom out</button> <button class="btn ghost" data-rv-show>Show the answer</button></p>
      <p class="rv-ans" hidden><b>${esc(it.w)}</b>${spk(it.w)}</p>`;
  }
  /* sort into groups */
  function sortHTML(w) {
    return `<div class="w-sort" data-w="${jattr(w)}"><div class="so-pool">${shuffle(w.items.map((it, k) => ({ it, k }))).map(({ it, k }) => `<button class="so-i" data-g="${it.g}">${pic(it)}<span>${esc(it.w)}</span></button>`).join("")}</div>
      <div class="so-groups n${w.groups.length}">${w.groups.map((g, i) => `<div class="so-g" data-gi="${i}"><h5>${g.o ? om(g.o) : ""} ${esc(g.w)}</h5><div class="so-in"></div></div>`).join("")}</div>
      <p class="hint">Click a picture, then click its group. <button class="btn ghost sm" data-so-new>Start again</button></p></div>`;
  }

  // City map: blocks + streets, optional closable street segments
  function mapSVG(w, interactive) {
    const B = 120, S = 34, W = w.cols * B + (w.cols + 1) * S, H = w.rows * B + (w.rows + 1) * S;
    const bx = c => S + c * (B + S), by = r => S + r * (B + S);
    let g = `<rect width="${W}" height="${H}" rx="18" class="m-street"/>`;
    // street segments (clickable)
    let seg = "";
    for (let r = 0; r <= w.rows; r++) for (let c = 0; c < w.cols; c++) { const x = bx(c), y = r * (B + S); seg += `<rect class="m-seg" data-seg="h${r}-${c}" x="${x}" y="${y}" width="${B}" height="${S}"/>`; }
    for (let c = 0; c <= w.cols; c++) for (let r = 0; r < w.rows; r++) { const x = c * (B + S), y = by(r); seg += `<rect class="m-seg" data-seg="v${c}-${r}" x="${x}" y="${y}" width="${S}" height="${B}"/>`; }
    // dashed center lines
    let lines = "";
    for (let r = 0; r <= w.rows; r++) { const y = r * (B + S) + S / 2; lines += `<line x1="6" x2="${W - 6}" y1="${y}" y2="${y}" class="m-dash"/>`; }
    for (let c = 0; c <= w.cols; c++) { const x = c * (B + S) + S / 2; lines += `<line y1="6" y2="${H - 6}" x1="${x}" x2="${x}" class="m-dash"/>`; }
    let blocksS = "";
    for (let r = 0; r < w.rows; r++) for (let c = 0; c < w.cols; c++) blocksS += `<rect x="${bx(c)}" y="${by(r)}" width="${B}" height="${B}" rx="12" class="m-block"/>`;
    let places = "";
    for (const p of w.places || []) {
      const [c, r] = p.at, x = bx(c), y = by(r);
      places += `<image href="assets/om/${p.o}.svg" x="${x + B / 2 - 34}" y="${y + 8}" width="68" height="68"/>` +
        `<text x="${x + B / 2}" y="${y + B - 14}" class="m-label${p.w === "?" ? " q" : ""}">${esc(p.w === "?" ? "?" : p.w)}</text>`;
    }
    if (w.start) {
      const [c, r] = w.start, x = bx(c), y = by(r);
      places += `<rect x="${x + 6}" y="${y + 6}" width="${B - 12}" height="${B - 12}" rx="10" class="m-start"/><image href="assets/om/1F4CD.svg" x="${x + B / 2 - 30}" y="${y + 6}" width="60" height="60"/><text x="${x + B / 2}" y="${y + B - 14}" class="m-label you">You are here</text>`;
    }
    let names = "";
    const st = w.streets || {};
    // street names: either all streets (rows+1 / cols+1) or only the inner ones (rows-1 / cols-1)
    const ho = (st.h || []).length <= w.rows - 1 ? 1 : 0, vo = (st.v || []).length <= w.cols - 1 ? 1 : 0;
    (st.h || []).forEach((n, i) => { const r = i + ho; if (n) names += `<rect x="${S + 2}" y="${r * (B + S) + 5}" width="${n.length * 8.6 + 12}" height="${S - 10}" rx="6" class="m-sbg"/><text x="${S + 8}" y="${r * (B + S) + S / 2 + 5}" class="m-sname">${esc(n)}</text>`; });
    (st.v || []).forEach((n, i) => { const c = i + vo; if (n) { const x = c * (B + S) + S / 2, y = S + 4; names += `<g transform="rotate(90 ${x} ${y})"><rect x="${x - 2}" y="${y - S / 2 + 5}" width="${n.length * 8.6 + 12}" height="${S - 10}" rx="6" class="m-sbg"/><text x="${x + 4}" y="${y + 5}" class="m-sname">${esc(n)}</text></g>`; } });
    return `<svg class="map-svg${interactive && w.closable ? " closable" : ""}" viewBox="0 0 ${W} ${H}" role="img" aria-label="City map">${g}${lines}${seg}${names}${blocksS}${places}<g class="m-closed"></g></svg>`;
  }
  function sceneHTML(w) {
    const bg = /\.(jpg|png)$/i.test(w.bg || "") ? `background-image:linear-gradient(rgba(0,40,70,.15),rgba(0,40,70,.15)),url('assets/photos/${w.bg}')` : `background:${w.bg || "#0E9AA7"}`;
    return `<div class="scene" style="${bg}">${w.items.map(it => `<span class="si" style="left:${it.x}%;top:${it.y}%;width:${it.s || 10}%">${om(it.o)}${it.sym ? `<b>${esc(it.sym)}</b>` : ""}</span>`).join("")}</div>`;
  }
  function postcardHTML(w) {
    return `<div class="w-post"><div class="pc-pick">${w.photos.map((f, i) => `<button class="pc-th${i ? "" : " on"}" data-pc="${esc(f)}">${photo(f)}</button>`).join("")}</div>
      <div class="postcard"><div class="pc-img">${photo(w.photos[0])}</div><div class="pc-txt">${w.prompts.map(p => `<div class="pc-line" contenteditable="true" spellcheck="false" data-ph="${esc(p)}"></div>`).join("")}
      <div class="pc-to"><div class="stamp-box">${om("1F4EE")}</div><span>To: my class</span></div></div></div>
      <p class="hint">${om("1F4DD")} Pick a photo and write your lines. Nothing is saved. <button class="btn ghost sm" data-print>${om("1F5A8", "b")} Print</button></p></div>`;
  }
  function matchHTML(w) {
    const sh = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    const idx = w.pairs.map((p, i) => i);
    return `<div class="w-match"><div class="mcol pics">${sh(idx).map(i => `<button class="mp" data-i="${i}">${pic(w.pairs[i])}</button>`).join("")}</div>
      <div class="mcol mean">${sh(idx).map(i => `<button class="mm" data-i="${i}">${esc(w.pairs[i].w)}</button>`).join("")}</div>
      <p class="hint">Click a picture, then click its meaning. <button class="btn ghost sm" data-mreset>Start again</button></p></div>`;
  }

  /* ---------- stamp (module badge) ---------- */
  function stampSVG(md, size = 160, empty = false) {
    const id = "sp" + md.n + Math.random().toString(36).slice(2, 6);
    const name = md.stamp.toUpperCase();
    return `<svg class="stamp${empty ? " empty" : ""}" viewBox="0 0 200 200" width="${size}" height="${size}" aria-label="${esc(md.stamp)} stamp">
      <defs><path id="${id}" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"/></defs>
      <circle cx="100" cy="100" r="94" fill="${empty ? "none" : md.soft}" stroke="${md.color}" stroke-width="6" ${empty ? 'stroke-dasharray="10 8"' : ""}/>
      <circle cx="100" cy="100" r="56" fill="none" stroke="${md.color}" stroke-width="3" ${empty ? 'stroke-dasharray="6 6"' : ""}/>
      ${empty ? "" : `<text font-family="Fredoka, sans-serif" font-weight="700" font-size="19" letter-spacing="2" fill="${md.color}"><textPath href="#${id}" startOffset="50%" text-anchor="middle">${esc(name)} · ${esc(md.name.toUpperCase())}</textPath></text>
      <image href="assets/om/${md.o}.svg" x="58" y="58" width="84" height="84"/>`}
    </svg>`;
  }

  /* ---------- group switch ---------- */
  function renderSwitch(show) {
    const el = $("#gswitch");
    el.hidden = !show;
    el.innerHTML = Object.entries(SK.groups).map(([k, g]) => `<button class="${k === G ? "on" : ""}" data-g="${k}"><b>${g.name}</b><small>${g.ages}</small></button>`).join("");
  }

  /* ---------- views ---------- */
  const PINS = [
    { m: 1, name: "Santiago", lat: -33.45, lon: -70.67 }, { m: 1, name: "Mexico City", lat: 19.43, lon: -99.13 },
    { m: 2, name: "London", lat: 51.51, lon: -0.13, pos: "up" }, { m: 2, name: "Paris", lat: 48.86, lon: 2.35, pos: "left" }, { m: 2, name: "Rome", lat: 41.9, lon: 12.5, pos: "right" },
    { m: 3, name: "Marrakech", lat: 31.63, lon: -8.0 }, { m: 3, name: "Nairobi", lat: -1.29, lon: 36.82 },
    { m: 4, name: "Seoul", lat: 37.57, lon: 126.98, pos: "left" }, { m: 4, name: "Tokyo", lat: 35.68, lon: 139.69, pos: "right" },
    { m: 5, name: "Cairns", lat: -16.92, lon: 145.77 }, { m: 5, name: "Queenstown", lat: -45.03, lon: 168.66 },
  ];
  const xy = p => [(p.lon + 180) / 360 * 100, (90 - p.lat) / 180 * 100];

  function viewHome() {
    renderSwitch(true);
    const route = PINS.map(xy);
    const hasMap = !!SK.photos["world-map.jpg"];
    app.innerHTML = `
    <section class="hero"${SK.photos["home-cover.jpg"] ? ` style="background-image:linear-gradient(90deg,rgba(10,37,64,.92) 0%,rgba(10,37,64,.75) 45%,rgba(10,37,64,.15) 100%),url('assets/photos/home-cover.jpg')"` : ""}>
      <div class="wrap hero-in">
        <p class="kicker">${esc(SK.program.brand)}</p>
        <h1>Around the <span>World</span></h1>
        <p class="lead">Five continents, fifteen missions. Travel, talk and solve real challenges in English.</p>
        <div class="chips"><span class="chip-i">${om("1F4C5")} ${esc(SK.program.dates)}</span><span class="chip-i">${om("1F552")} ${esc(SK.program.schedule)}</span>
        <span class="chip-i">${om("1F4BB")} Google Meet</span><span class="chip-i">${om("1F5E3")} ${esc(SK.program.level)}</span></div>
        <div class="hero-btns"><a class="btn big" href="${link("/c/" + nextClass())}">${om("2708", "b")} Class ${pad(nextClass())}: ${esc((mission(nextClass()) || {}).title || "")}</a>
        <a class="btn ghost big" href="#/passport">${om("1F6C2", "b")} My passport</a></div>
      </div>
    </section>
    <section class="wrap">
      <div class="sec-h"><h2>${om("1F5FA", "h")} Our route</h2><p>Click a continent to see its missions.</p></div>
      <div class="worldmap${hasMap ? "" : " nomap"}">
        ${hasMap ? `<img src="assets/photos/world-map.jpg" alt="World map with the route of the course">` : ""}
        <svg viewBox="0 0 100 50" preserveAspectRatio="none" class="route-line"><polyline points="${route.map(([x, y]) => `${x},${y / 2}`).join(" ")}"/></svg>
        ${PINS.map(p => { const [x, y] = xy(p); const md = SK.modules[p.m - 1]; return `<a class="pin ${p.pos || ""}" href="${link("/m/" + p.m)}" style="left:${x}%;top:${y}%;--mc:${md.color}" title="${esc(p.name)}"><i></i><span>${esc(p.name)}</span></a>`; }).join("")}
      </div>
      <div class="mods">${SK.modules.map(md => modCard(md)).join("")}</div>
    </section>
    <section class="wrap">
      <div class="sec-h"><h2>${om("23F1", "h")} One class, 120 minutes</h2><p>The same 8 steps every class.</p></div>
      <ol class="flow">${SK.phases.map(p => `<li><span class="t">${p.time}</span>${om(p.o)}<b>${p.name}</b><small>${p.mins} min</small></li>`).join("")}</ol>
    </section>`;
  }
  function nextClass() {
    const now = new Date(), year = 2027;
    const mon = { Jan: 0, Feb: 1 };
    for (let i = 0; i < SK.dates.length; i++) {
      const [, mo, d] = SK.dates[i].split(" ");
      const dt = new Date(year, mon[mo], +d, 19, 0);
      if (dt >= now) return i + 1;
    }
    return 15;
  }
  function modCard(md) {
    const ms = allMissions().filter(m => m.module === md.n);
    return `<article class="mod" style="${modVars(md)}">
      <a class="mod-top" href="${link("/m/" + md.n)}">${SK.photos[md.cover] ? photo(md.cover, md.name) : `<span class="ph noimg">${om(md.o)}</span>`}
        <span class="mod-n">Module ${md.n}</span><h3>${esc(md.name)}</h3><small>${esc(md.where)}</small></a>
      <ul>${[1, 2, 3].map(k => { const n = (md.n - 1) * 3 + k, m = mission(n); return `<li><a href="${link("/c/" + n)}"><span class="cn">${pad(n)}</span><span class="ct">${m ? esc(m.title) : "Coming soon"}</span><small>${esc(SK.dates[n - 1])}</small></a></li>`; }).join("")}</ul>
    </article>`;
  }

  function viewModule(n) {
    renderSwitch(true);
    const md = SK.modules[n - 1]; if (!md) return notFound();
    app.innerHTML = `
    <section class="mhead" style="${modVars(md)}">
      ${SK.photos[md.cover] ? photo(md.cover, md.name, "bgimg") : ""}
      <div class="wrap mhead-in">
        <p class="crumbs"><a href="${link("/")}">Route</a> › Module ${md.n}</p>
        <h1>${esc(md.name)}</h1>
        <p class="lead">${esc(md.where)} · ${esc(md.theme)}</p>
      </div>
    </section>
    <section class="wrap" style="${modVars(md)}">
      <div class="stamp-row">${stampSVG(md, 150)}<div><p class="kicker">Module stamp</p><h2>${esc(md.stamp)}</h2><p class="crit">${om("2705")} ${esc(md.criterion)}</p><p class="es">${esc(md.stampEs)}: ${esc(md.criterionEs)}</p></div></div>
      <div class="mlist">${[1, 2, 3].map(k => { const c = (md.n - 1) * 3 + k, m = mission(c); return m ? `
        <a class="mcard" href="${link("/c/" + c)}">${photo(m.cover, m.title)}<div><span class="cn">Class ${pad(c)} · ${esc(SK.dates[c - 1])}</span><h3>${esc(m.title)}</h3><p>${esc(m.goal)}</p></div></a>` :
        `<div class="mcard soon"><div><span class="cn">Class ${pad(c)}</span><h3>Coming soon</h3></div></div>`; }).join("")}</div>
      <div class="pager">${n > 1 ? `<a class="btn ghost" href="${link("/m/" + (n - 1))}">← ${esc(SK.modules[n - 2].name)}</a>` : "<span></span>"}${n < 5 ? `<a class="btn" href="${link("/m/" + (n + 1))}">${esc(SK.modules[n].name)} →</a>` : ""}</div>
    </section>`;
  }

  /* Mission presenter: one phase at a time */
  function viewMission(n, phaseId) {
    const m = mission(n); if (!m) return notFound();
    renderSwitch(true);
    const md = moduleOf(m);
    const pi = Math.max(0, SK.phases.findIndex(p => p.id === phaseId));
    const ph = SK.phases[pi];
    const grp = SK.groups[G];
    app.innerHTML = `
    <section class="pres" style="${modVars(md)}">
      <div class="pres-top wrap">
        <a class="btn ghost sm" href="${link("/m/" + md.n)}">← ${esc(md.name)}</a>
        <div class="ptitle"><span class="cn">Class ${pad(n)} · ${esc(SK.dates[n - 1])}</span><h1>${esc(m.title)}</h1></div>
        <span class="sp"></span>
        ${((m.extras || {})[G] || []).length ? `<a class="btn ghost sm" href="${link(`/c/${n}/extra`)}">${om("2795", "b")} Extras</a>` : ""}
        <a class="btn ghost sm" href="${link(`/c/${n}/cards`)}">${om("1F0CF", "b")} Cards</a>
        <a class="btn ghost sm" href="${link(`/c/${n}/print`)}">${om("1F5A8", "b")} Print</a>
        <a class="btn ghost sm" href="${link(`/c/${n}/guide`)}" target="_blank" rel="noopener">${om("1F4D8", "b")} Guía</a>
      </div>
      <ol class="phases wrap">${SK.phases.map((p, i) => `<li class="${i === pi ? "on" : i < pi ? "done" : ""}"><a href="${link(`/c/${n}/p/${p.id}`)}">${om(p.o)}<span><b>${p.name}</b><small>${p.time}</small></span></a></li>`).join("")}</ol>
      <div class="stage wrap"><div class="stage-in" data-phase="${ph.id}">
        <div class="stage-h"><span class="ph-chip">${om(ph.o)} ${ph.name} · ${ph.mins} min</span>${ph.id !== "explore" && ph.id !== "break" ? `<span class="g-chip">${grp.name} · ${grp.ages}</span>` : ""}</div>
        ${phaseHTML(m, md, ph.id)}
      </div></div>
      <div class="pres-nav wrap">
        ${pi > 0 ? `<a class="btn ghost" href="${link(`/c/${n}/p/${SK.phases[pi - 1].id}`)}">← ${SK.phases[pi - 1].name}</a>` : `<span></span>`}
        <span class="keys">Keys ← → · F full screen</span>
        ${pi < SK.phases.length - 1 ? `<a class="btn" href="${link(`/c/${n}/p/${SK.phases[pi + 1].id}`)}">${SK.phases[pi + 1].name} →</a>` : n < 15 ? `<a class="btn" href="${link("/c/" + (n + 1))}">Class ${pad(n + 1)} →</a>` : ""}
      </div>
    </section>`;
    app.dataset.mission = n;
    app.dataset.phase = ph.id;
  }

  function phaseHTML(m, md, id) {
    const g = G;
    switch (id) {
      case "boarding": return `<div class="ph-board">
        <div class="pb-l"><p class="kicker">${esc(md.name)} · ${esc(m.where)}</p><h2 class="bigq">${esc(m.boarding.question)}${spk(m.boarding.question)}</h2>
        <div class="b-say"><span class="lbl">${om("1F5E3")} Answer</span>${m.boarding.frames.map(f => `<p class="bub a">${frame(f)}${spk(f)}</p>`).join("")}</div>
        <div class="goal">${om("1F3AF")} <span><b>Today's mission:</b> ${esc(m.goal)}</span></div></div>
        <div class="pb-r">${photo(m.boarding.img || m.cover, m.title, "round")}</div></div>
        ${((m.warmup || {})[g] || []).length ? `<h3 class="sec-t">${om("1F525", "h")} Warm-up games</h3><div class="acts">${m.warmup[g].map(a => actHTML(a, m)).join("")}</div>` : ""}`;
      case "explore": return `<div class="ph-explore">${blocks(m.explore.blocks, m)}
        <ol class="prompts">${m.explore.prompts.map(p => `<li>${esc(p)}${spk(p)}</li>`).join("")}</ol></div>`;
      case "prepare": return `<div class="ph-prep">
        <div class="pp-l"><h3>${om("1F4AC", "h")} Today's phrases</h3><div class="lang">${m.language.map(l => `<span class="lchip">${frame(l)}${spk(l)}</span>`).join("")}</div>
          <h3>${om("1F5E3", "h")} Listen and repeat</h3>${modelHTML(m.prepare.model)}</div>
        <div class="pp-r"><h3>${om("1F4DA", "h")} Today's words</h3>${wordsHTML(m.prepare.words)}</div></div>
        ${(m.focus || {})[g] ? `<div class="focus">${blocks(m.focus[g].blocks, m)}</div>` : ""}
        <div class="icq-box"><h3>${om("2705", "h")} Check the mission</h3><ul class="icq">${m.prepare.check.map(c => { const mm = c.match(/^(.*?)\s*\(([^)]*)\)\s*$/); return `<li><span>${esc(mm ? mm[1] : c)}</span>${mm ? `<button class="ans" data-reveal-inline="${esc(mm[2])}">?</button>` : ""}</li>`; }).join("")}</ul></div>`;
      case "practice": return `<div class="ph-group">${blocks(m.practice[g].blocks, m)}</div>
        ${((m.extras || {})[g] || []).length ? `<p class="more">${om("2795", "b")} Need more? <a class="btn ghost sm" href="${link(`/c/${m.n}/extra`)}">Extra activities (${m.extras[g].length})</a></p>` : ""}`;
      case "break": return `<div class="ph-break"><h2>${om("2615", "xl")} Break time!</h2><p class="lead">Stand up. Drink some water. Look out of the window.</p>
        ${widget("_break", { n: m.n, widgets: { _break: { type: "timer", minutes: 10 } } }, {})}
        <ul class="moves"><li>${om("1F9CD")} Stand up</li><li>${om("1F4A7")} Drink water</li><li>${om("1F440")} Rest your eyes</li><li>${om("1F938")} Move!</li></ul></div>`;
      case "mission": {
        const mi = m.mission[g], cards = (mi.cards || []).map(id => m.cards[g].find(c => c.id === id)).filter(Boolean);
        return `<div class="ph-mission"><div class="pm-l"><h2>${om("1F9ED", "h")} ${esc(mi.title)}</h2>${blocks(mi.blocks, m)}
          <div class="done">${om("1F3C1")} <span><b>Mission complete when…</b> ${esc(mi.done)}</span></div></div>
          <div class="pm-r"><h3>${om("1F0CF", "h")} Cards</h3><p class="small">Send each link in the Meet chat, or open and share.</p>
          <ul class="clist">${cards.map((c, i) => `<li style="--cc:${CARD_COLORS[i % CARD_COLORS.length]}"><span class="role">${esc(c.role)}</span>
            <button class="btn sm" data-copy="${esc(absLink(`/c/${m.n}/card/${c.id}`))}">${om("1F517", "b")} Copy link</button>
            <a class="btn ghost sm" href="${link(`/c/${m.n}/card/${c.id}`)}" target="_blank" rel="noopener">Open</a></li>`).join("")}</ul>
          <div class="b-level"><span class="lbl">${om("1F680")} Level up (A2)</span><ul>${m.levelUp.map(l => `<li>${esc(l)}${spk(l)}</li>`).join("")}</ul></div></div></div>`;
      }
      case "share": return `<div class="ph-group">${blocks(m.share[g].blocks, m)}</div>`;
      case "close": {
        const last = m.n % 3 === 0;
        return `<div class="ph-close"><div class="pc-l"><h2>${om("1F6C2", "h")} Passport time</h2>
          <p class="can">${om("2705")} ${esc(m.close.can)}${spk(m.close.can)}</p>
          <h3>Two useful expressions</h3>${m.close.recap.map(r => `<p class="bub a">${frame(r)}${spk(r)}</p>`).join("")}
          <p class="small">Mark today's class in your passport.</p></div>
          ${last ? `<div class="pc-r stamp-time">${stampSVG(md, 220)}<p class="kicker">Stamp time!</p><h3>${esc(md.stamp)}</h3><p>${esc(md.criterion)}</p></div>` :
            `<div class="pc-r next">${(() => { const nx = mission(m.n + 1); return nx ? `<p class="kicker">Next class · ${esc(SK.dates[m.n])}</p>${photo(nx.cover, nx.title, "round")}<h3>${esc(nx.title)}</h3>` : ""; })()}</div>`}</div>
          ${(m.exit || {})[g] ? `<div class="exit"><h3>${om("1F3AB", "h")} Exit ticket</h3>${blocks(m.exit[g].blocks, m)}</div>` : ""}`;
      }
    }
    return "";
  }

  function viewCards(n) {
    const m = mission(n); if (!m) return notFound();
    renderSwitch(true);
    const md = moduleOf(m);
    const order = m.mission[G].cards;
    app.innerHTML = `<section class="wrap page" style="${modVars(md)}">
      <p class="crumbs"><a href="${link("/c/" + n)}">← Class ${pad(n)} · ${esc(m.title)}</a></p>
      <h1>${om("1F0CF", "h")} Cards · ${esc(SK.groups[G].name)} (${esc(SK.groups[G].ages)})</h1>
      <p class="lead">Copy a link and paste it in the Meet chat for one student. Each student sees only their card.</p>
      <ul class="clist big">${order.map((id, i) => { const c = m.cards[G].find(x => x.id === id); return `<li style="--cc:${CARD_COLORS[i % CARD_COLORS.length]}"><span class="role">${esc(c.role)}</span>
        <button class="btn sm" data-copy="${esc(absLink(`/c/${n}/card/${id}`))}">${om("1F517", "b")} Copy link</button>
        <a class="btn ghost sm" href="${link(`/c/${n}/card/${id}`)}" target="_blank" rel="noopener">Open</a></li>`; }).join("")}</ul>
      <p><a class="btn ghost" href="${link(`/c/${n}/print`)}">${om("1F5A8", "b")} Print or save as PDF</a></p></section>`;
  }

  /* Student card: big, simple, for phones and screen share */
  function viewCard(n, id) {
    const m = mission(n); if (!m) return notFound();
    renderSwitch(false);
    document.body.classList.add("cardmode");
    const md = moduleOf(m);
    let list = m.cards[G], c = list.find(x => x.id === id);
    if (!c) { for (const g of Object.keys(SK.groups)) { const f = m.cards[g].find(x => x.id === id); if (f) { c = f; list = m.cards[g]; break; } } }
    if (!c) return notFound();
    const i = Math.max(0, (m.mission[G].cards || []).indexOf(id));
    app.innerHTML = `<section class="scard" style="${modVars(md)};--cc:${CARD_COLORS[i % CARD_COLORS.length]}">
      <header class="sc-h"><span class="cn">Class ${pad(n)} · ${esc(m.title)}</span><h1>${esc(c.role)}</h1></header>
      <div class="sc-b">${blocks(c.blocks, m)}</div>
      <footer class="sc-f">${om("1F512")} This is your card. Don't share your screen!</footer></section>`;
  }

  /* Extra activities bank (more than the class needs, on purpose) */
  function viewExtras(n) {
    const m = mission(n); if (!m) return notFound();
    renderSwitch(true);
    const md = moduleOf(m), list = (m.extras || {})[G] || [];
    const total = list.reduce((s, a) => s + (a.mins || 0), 0);
    app.innerHTML = `<section class="pres" style="${modVars(md)}">
      <div class="pres-top wrap"><a class="btn ghost sm" href="${link("/c/" + n + "/p/practice")}">← Class ${pad(n)}</a>
        <div class="ptitle"><span class="cn">Class ${pad(n)} · ${esc(m.title)}</span><h1>Extra activities</h1></div><span class="sp"></span>
        <a class="btn ghost sm" href="${link(`/c/${n}/print/games`)}">${om("1F5A8", "b")} Print games</a></div>
      <div class="stage wrap"><div class="stage-in">
        <div class="stage-h"><span class="ph-chip">${om("2795")} ${list.length} activities · about ${total} min</span><span class="g-chip">${esc(SK.groups[G].name)} · ${esc(SK.groups[G].ages)}</span></div>
        <p class="small">Use them any time: early finishers, a short class, a mission that ends fast, or a review next class.</p>
        <ul class="ex-idx">${list.map((a, i) => `<li><button class="chip" data-scroll="ex-${i}">${om((KINDS[a.kind] || KINDS.game)[0])}<span>${esc(a.title)}</span><small>${a.mins || ""} min</small></button></li>`).join("")}</ul>
        <div class="acts">${list.map((a, i) => actHTML(a, m, {}, "ex-" + i)).join("")}</div>
      </div></div></section>`;
  }

  /* Student bingo card (random every time the link opens) */
  function viewBingo(n, id) {
    const m = mission(n), w = m && (m.widgets || {})[id];
    if (!w || w.type !== "bingo") return notFound();
    renderSwitch(false);
    document.body.classList.add("cardmode");
    const md = moduleOf(m);
    app.innerHTML = `<section class="scard" style="${modVars(md)};--cc:${md.color}">
      <header class="sc-h"><span class="cn">Class ${pad(n)} · ${esc(m.title)}</span><h1>${esc(w.title || "Bingo")}</h1></header>
      <div class="sc-b"><p class="b-text">Listen to your teacher. Click the word you hear. Three in a line? Say "Bingo!"</p>
        <div class="w-bcard">${bingoGrid(w, true)}</div>
        <p><button class="btn ghost sm" data-bingo-card>New card</button></p></div>
      <footer class="sc-f">${om("1F3B1")} Every student has a different card.</footer></section>`;
  }

  /* Printable games and exercises (plan B without the portal) */
  function viewPrintGames(n) {
    const m = mission(n); if (!m) return notFound();
    renderSwitch(true);
    const md = moduleOf(m), g = G, P = { print: true };
    const sec = (t, html) => html ? `<h2 class="pr-g">${t}</h2>${html}` : "";
    const acts = arr => (arr || []).map(a => `<article class="pcard tpl">${actHTML(a, m, P)}</article>`).join("");
    app.innerHTML = `<section class="wrap page printpage" style="${modVars(md)}">
      <div class="noprint ptools"><a class="btn ghost sm" href="${link("/c/" + n)}">← Class ${pad(n)}</a><button class="btn" data-print>${om("1F5A8", "b")} Print or save as PDF</button>
        <a class="btn ghost sm" href="${link(`/c/${n}/print`)}">Mission cards</a></div>
      <h1 class="pr-title">Class ${pad(n)} · ${esc(m.title)} <small>${esc(SK.groups[g].name)} · games and exercises</small></h1>
      ${sec("Warm-up", acts((m.warmup || {})[g]))}
      ${sec("Language Focus", (m.focus || {})[g] ? `<article class="pcard tpl">${blocks(m.focus[g].blocks, m, P)}</article>` : "")}
      ${sec("Practice", `<article class="pcard tpl">${blocks(m.practice[g].blocks, m, P)}</article>`)}
      ${sec("Extra activities", acts((m.extras || {})[g]))}
      ${sec("Exit ticket", (m.exit || {})[g] ? `<article class="pcard tpl">${blocks(m.exit[g].blocks, m, P)}</article>` : "")}
    </section>`;
  }

  function viewPrint(n, both) {
    const m = mission(n); if (!m) return notFound();
    renderSwitch(true);
    const md = moduleOf(m);
    const groups = both ? Object.keys(SK.groups) : [G];
    app.innerHTML = `<section class="wrap page printpage" style="${modVars(md)}">
      <div class="noprint ptools"><a class="btn ghost sm" href="${link("/c/" + n)}">← Class ${pad(n)}</a>
        <button class="btn" data-print>${om("1F5A8", "b")} Print or save as PDF</button>
        <a class="btn ghost sm" href="${link(`/c/${n}/print${both ? "" : "/all"}`)}">${both ? "Only " + esc(SK.groups[G].name) : "Both groups"}</a>
        <a class="btn ghost sm" href="${link(`/c/${n}/print/games`)}">Games and exercises</a></div>
      <h1 class="pr-title">Class ${pad(n)} · ${esc(m.title)} <small>${esc(md.name)} · ${esc(SK.program.name)}</small></h1>
      ${groups.map(g => `<h2 class="pr-g">${esc(SK.groups[g].name)} · ${esc(SK.groups[g].ages)} · ${esc(m.mission[g].title)}</h2>
        <div class="pr-cards">${m.mission[g].cards.map((id, i) => { const c = m.cards[g].find(x => x.id === id); return `<article class="pcard" style="--cc:${CARD_COLORS[i % CARD_COLORS.length]}"><header><span>Class ${pad(n)} · ${esc(m.title)}</span><b>${esc(c.role)}</b></header>${blocks(c.blocks, m, { print: true })}</article>`; }).join("")}</div>`).join("")}
      ${(m.print || []).map(p => `<article class="pcard tpl"><header><span>Class ${pad(n)} · ${esc(m.title)}</span><b>${esc(p.title)}</b></header>${blocks(p.blocks, m, { print: true })}</article>`).join("")}
    </section>`;
  }

  /* Teacher guide (Spanish), printable */
  function viewGuide(n) {
    const m = mission(n); if (!m) return notFound();
    renderSwitch(false);
    const md = moduleOf(m), gd = m.guide, P = gd.phases;
    const row = (p, a, b) => `<tr><td class="tm">${p.time}<small>${p.mins} min</small></td><td class="fz">${esc(p.es)}</td>${b === undefined || a === b ? `<td colspan="2">${esc(a)}</td>` : `<td>${esc(a)}</td><td>${esc(b)}</td>`}</tr>`;
    const ph = id => SK.phases.find(p => p.id === id);
    const cardsOf = g => m.mission[g].cards.map(id => (m.cards[g].find(c => c.id === id) || {}).role).join(", ");
    const per = (v, g) => v == null ? "" : typeof v === "string" ? v : (v[g] || "");
    const actsOf = arr => (arr || []).map(a => `«${a.title}» (${a.mins || "?"} min)`).join(", ");
    const pActs = g => (m.practice[g].blocks || []).filter(b => b.t === "act");
    const wu = g => [per(P.boarding, g), ((m.warmup || {})[g] || []).length ? `Warm-up: ${actsOf(m.warmup[g])}. ${per(P.warmup, g)}` : ""].filter(Boolean).join(" ");
    const lf = g => [per(P.prepare, g), per(P.focus, g)].filter(Boolean).join(" ");
    const pr = g => [per(P.practice, g), pActs(g).length ? `Actividades: ${actsOf(pActs(g))}.` : ""].filter(Boolean).join(" ");
    const cl = g => [per(P.close, g), (m.exit || {})[g] ? "Exit ticket en pantalla: responden a coro o en el chat." : "", n % 3 === 0 ? `Sello del módulo «${md.stampEs}»: ${md.criterionEs}` : ""].filter(Boolean).join(" ");
    app.innerHTML = `<section class="wrap page guide" style="${modVars(md)}" lang="es">
      <div class="noprint ptools"><a class="btn ghost sm" href="${link("/c/" + n)}">← Volver a la clase</a><button class="btn" data-print>${om("1F5A8", "b")} Imprimir guía</button></div>
      <p class="kicker">Guía docente · Módulo ${md.n} ${esc(md.es)} · ${esc(SK.dates[n - 1])}</p>
      <h1>Clase ${pad(n)}: ${esc(m.title)}</h1>
      <div class="g-top"><p><b>Objetivo oral.</b> ${esc(m.goalEs)}</p><p><b>Inglés en uso.</b> ${m.language.map(esc).join(" / ")}</p>
      <p><b>Antes de clase.</b> ${esc(gd.prep)}</p></div>
      <table class="gtab"><thead><tr><th>Hora</th><th>Fase</th><th>Hasta 11 años (Explorers)</th><th>12 años o más (Voyagers)</th></tr></thead><tbody>
        ${row(ph("boarding"), wu("explorers"), wu("voyagers"))}${row(ph("explore"), P.explore)}${row(ph("prepare"), lf("explorers"), lf("voyagers"))}
        ${row(ph("practice"), pr("explorers"), pr("voyagers"))}
        ${row(ph("break"), "Descanso fuera de pantalla. Muestra el temporizador de 10 minutos.")}
        ${row(ph("mission"), `${m.mission.explorers.title}: ${P.mission.explorers} Tarjetas: ${cardsOf("explorers")}.`, `${m.mission.voyagers.title}: ${P.mission.voyagers} Tarjetas: ${cardsOf("voyagers")}.`)}
        ${row(ph("share"), per(P.share, "explorers"), per(P.share, "voyagers"))}${row(ph("close"), cl("explorers"), cl("voyagers"))}
      </tbody></table>
      ${gd.focusEs ? `<div class="g-focus"><h3>${om("1F4DA", "h")} Language Focus: cómo explicarlo</h3>${(Array.isArray(gd.focusEs) ? gd.focusEs : [gd.focusEs]).map(p => `<p>${esc(p)}</p>`).join("")}</div>` : ""}
      ${(m.extras || {}).explorers || (m.extras || {}).voyagers ? `<div class="g-extras"><h3>${om("2795", "h")} Actividades extra (banco de reserva)</h3>
        <p class="small">Úsalas si la misión termina antes, si un grupo va más rápido o para repasar al inicio de la clase siguiente. ${esc(gd.extras || "")}</p>
        <div class="g-cols two">${Object.keys(SK.groups).map(g => `<div><h4>${esc(SK.groups[g].name)}</h4><ul>${((m.extras || {})[g] || []).map(a => `<li><b>${esc(a.title)}</b> · ${a.mins || "?"} min · ${esc((KINDS[a.kind] || KINDS.game)[1])}${a.es ? ` — ${esc(a.es)}` : ""}</li>`).join("")}</ul></div>`).join("")}</div></div>` : ""}
      <div class="g-cols">
        <div><h3>Apoyos A1</h3><p>Imágenes, banco de palabras y frases incompletas en cada tarjeta. Tiempo breve para ensayar.</p><p class="words-es">${m.prepare.words.map(w => esc(w.w)).join(" · ")}</p></div>
        <div><h3>Extensión A2 (Level up)</h3><ul>${m.levelUp.map(l => `<li>${esc(l)}</li>`).join("")}</ul></div>
        <div><h3>Qué observar</h3><ul>${gd.watch.map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>
        <div><h3>Sin portal</h3><p>${esc(gd.noPortal)}</p></div>
      </div>
      <div class="g-rules"><h3>Recordatorios de cada clase</h3><ul>
        <li>No cortes una intervención por errores menores. Al cierre, retoma dos expresiones útiles sin nombrar errores individuales y da una segunda oportunidad para usarlas.</li>
        <li>Cambia quién habla primero en cada ronda. Sin subgrupos, haz turnos en la sala principal mientras los demás preparan su respuesta.</li>
        <li>Si falla el micrófono, permite señalar o escribir una palabra en el chat y recupera la intervención oral cuando sea posible.</li>
        <li>El sello se valida en vivo con una frase concreta (por ejemplo: «Diste dos indicaciones y tu compañero llegó»). El portal no guarda logros.</li>
      </ul></div></section>`;
  }

  function viewPassport() {
    renderSwitch(false);
    app.innerHTML = `<section class="wrap page passport-page">
      <div class="noprint ptools"><a class="btn ghost sm" href="${link("/")}">← Route</a><button class="btn" data-print>${om("1F5A8", "b")} Print or save as PDF</button>
      <p class="small">Print it or copy it into your notebook and draw it. Nothing is saved on the website.</p></div>
      <article class="pp-cover">
        <div><p class="kicker">${esc(SK.program.brand)}</p><h1>PASSPORT</h1><h2>Around the World</h2></div>
        <div class="pp-id"><div class="ph-box">${om("1F642")}<small>Draw yourself</small></div>
          <div class="pp-f"><div class="fl"><span>Name:</span><i></i></div><div class="fl"><span>I'm from:</span><i></i></div><div class="fl"><span>I'd like to visit:</span><i></i></div></div></div>
      </article>
      <article class="pp-stamps">${SK.modules.map(md => `<div class="pp-st" style="${modVars(md)}">${stampSVG(md, 120, true)}<div><small class="kicker">Module ${md.n} · ${esc(md.name)}</small><b>${esc(md.stamp)}</b><p>${esc(md.criterion)}</p></div></div>`).join("")}</article>
      <article class="pp-log"><h3>${om("1F4D2", "h")} Travel log</h3><table><tbody>${allMissions().map(m => `<tr><td class="cn">${pad(m.n)}</td><td><b>${esc(m.title)}</b><br><small>${esc(m.close.can)}</small></td><td class="ok"><i></i></td></tr>`).join("") ||
        Array.from({ length: 15 }, (_, i) => `<tr><td class="cn">${pad(i + 1)}</td><td></td><td class="ok"><i></i></td></tr>`).join("")}</tbody></table></article>
    </section>`;
  }

  function viewHow() {
    renderSwitch(false);
    app.innerHTML = `<section class="wrap page guide" lang="es">
      <p class="kicker">Guía docente</p><h1>Cómo usar Around the World en Google Meet</h1>
      <div class="g-cols two">
        <div><h3>${om("1F4AC", "h")} Enfoque comunicativo</h3><p>La profe modela frases breves y reparte información distinta: un niño tiene el mapa y otro el destino. Para completar el reto tienen que preguntarse algo y usar la respuesta. Se ensaya, se hace la misión y se repite con otro rol.</p>
          <p><b>A1:</b> imágenes, banco de palabras, frases incompletas y poco tiempo para ensayar. <b>A2:</b> menos apoyos y un paso más (pedir aclaración, comparar, explicar con <i>because</i>), en el recuadro <b>Level up</b>.</p></div>
        <div><h3>${om("1F465", "h")} Dos grupos en paralelo</h3><p><b>Explorers (hasta 11):</b> rondas cortas, consignas de un paso, tarjetas visuales y turnos señalados. Pueden señalar primero y luego decir la frase.</p>
          <p><b>Voyagers (12+):</b> roles rotativos y problemas con restricciones. Deciden en equipo y dan el motivo. Elige tu grupo arriba a la derecha: el enlace de la clase y de las tarjetas lo recuerda.</p></div>
        <div><h3>${om("1F5A5", "h")} En la clase</h3><ol><li>Comparte la pestaña de la clase y avanza por las 8 fases con las flechas del teclado.</li><li>En <b>Mission</b>, copia el enlace de cada tarjeta y pégalo en el chat de Meet (o en el chat de cada subgrupo).</li><li>Abre la <b>Guía</b> de la clase en otra pestaña o en tu teléfono: está en español y se imprime.</li><li>Si no hay portal, usa <b>Print</b>: todas las tarjetas en PDF.</li></ol></div>
        <div><h3>${om("1F3B2", "h")} Juegos en pantalla</h3><p>Tú compartes y haces clic; los niños responden en voz alta o por el chat. <b>Memory:</b> dicen dos casillas («A1 and C3!»). <b>Bingo:</b> pega el enlace en el chat y cada niño abre una tarjeta distinta; tú pulsas «Call a word». <b>Rueda</b>, <b>foto misteriosa</b> (zoom), <b>ordenar palabras</b>, <b>clasificar</b> y <b>quiz</b>.</p>
          <p>Hay más actividades de las necesarias: si sobra tiempo, abre <b>Extras</b>. Todo se imprime en <b>Print → Games and exercises</b>.</p></div>
        <div><h3>${om("1F6C2", "h")} Pasaporte, sin ranking</h3><p>Cada estudiante imprime o dibuja su pasaporte. Marca el sello cuando muestra el logro del módulo en vivo. Los sellos premian acciones observables (preguntar, escuchar, explicar, llegar a un acuerdo), no la rapidez ni los aciertos. Si alguien falta, lo demuestra oralmente en otra clase.</p></div>
        <div><h3>${om("1F399", "h")} Turnos en Meet</h3><p>Roles de viajero, guía u observador: cambia quién habla primero en cada ronda. Sin subgrupos, haz turnos en la sala principal. Si falla el micrófono, permite señalar o escribir una palabra en el chat. No cortes por errores menores; al cierre retoma dos expresiones útiles.</p></div>
        <div><h3>${om("1F512", "h")} Privacidad</h3><p>Sin registro, perfiles, puntajes ni progreso guardado. No publiques nombres, fotos, grabaciones ni enlaces de Meet. El éxito se verifica en la conversación, no en el portal.</p></div>
      </div>
      <h3>Las 8 fases de cada clase (17:00–19:00)</h3>
      <table class="gtab"><tbody>${SK.phases.map(p => `<tr><td class="tm">${p.time}<small>${p.mins} min</small></td><td class="fz">${esc(p.es)}</td><td>${esc({ boarding: "Saludo, pregunta de viaje y un juego de warm-up para entrar en inglés.", explore: "Foto o mapa real del lugar: observar, anticipar y comparar.", prepare: "Language Focus: palabras y frases del día, cómo funciona la estructura (explicación breve con ejemplos), pronunciación y ejercicios rápidos.", practice: "Tres o cuatro juegos y ejercicios con el lenguaje del día. Si sobra tiempo: Extras.", break: "Descanso fuera de pantalla.", mission: "Resolver el reto cooperativo con información repartida (tarjetas A/B).", share: "Mostrar lo creado, contestar una pregunta y probar una mejora.", close: "Reconocer lo logrado, exit ticket rápido y marcar el avance en el pasaporte." }[p.id])}</td></tr>`).join("")}</tbody></table>
    </section>`;
  }

  function viewCredits() {
    renderSwitch(false);
    const byFile = Object.entries(SK.photos);
    app.innerHTML = `<section class="wrap page credits">
      <h1>Credits</h1>
      <h3>Photos · Wikimedia Commons</h3>
      <ul class="cred">${byFile.map(([f, c]) => `<li>${photo(f, c.title)}<div><b>${esc(c.title)}</b><br>${esc(c.author)} · ${c.licenseUrl ? `<a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>` : esc(c.license)} · <a href="${esc(c.source)}" target="_blank" rel="noopener">source</a></div></li>`).join("")}</ul>
      ${Object.keys(SK.cutouts).length ? `<h3>Cut-out pictures · Wikimedia Commons (background removed)</h3>
      <ul class="cred">${Object.values(SK.cutouts).map(c => `<li><span class="cutth"><img src="assets/cut/${esc(c.file)}" alt="" loading="lazy"></span><div><b>${esc(c.title)}</b><br>${esc(c.author)} · ${c.licenseUrl ? `<a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>` : esc(c.license)} · <a href="${esc(c.source)}" target="_blank" rel="noopener">source</a> · background removed</div></li>`).join("")}</ul>` : ""}
      <h3>Icons</h3><p>OpenMoji, the open-source emoji and icon project · <a href="https://openmoji.org/" target="_blank" rel="noopener">openmoji.org</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a> (<a href="assets/om/LICENSE.txt" target="_blank">license</a>)</p>
      <h3>Fonts</h3><p>Fredoka and Nunito · Google Fonts · SIL Open Font License</p>
      <p class="small">Around the World is an original program by TRONWELL for Summer Kids 2027. No personal data is collected.</p></section>`;
  }

  function notFound() { renderSwitch(false); app.innerHTML = `<section class="wrap page"><h1>Not found</h1><p><a class="btn" href="#/">Go to the route</a></p></section>`; }

  /* ---------- router ---------- */
  function router() {
    const { parts } = parse();
    document.body.classList.remove("cardmode");
    delete app.dataset.mission; delete app.dataset.phase;
    const [a, b, c, d] = parts;
    if (!a) viewHome();
    else if (a === "m") viewModule(+b);
    else if (a === "c" && !c) viewMission(+b, "boarding");
    else if (a === "c" && c === "p") viewMission(+b, d);
    else if (a === "c" && c === "card") viewCard(+b, d);
    else if (a === "c" && c === "cards") viewCards(+b);
    else if (a === "c" && c === "print" && d === "games") viewPrintGames(+b);
    else if (a === "c" && c === "print") viewPrint(+b, d === "all");
    else if (a === "c" && c === "extra") viewExtras(+b);
    else if (a === "c" && c === "bingo") viewBingo(+b, d);
    else if (a === "c" && c === "guide") viewGuide(+b);
    else if (a === "passport") viewPassport();
    else if (a === "how") viewHow();
    else if (a === "credits") viewCredits();
    else notFound();
    $$("#nav a").forEach(x => x.classList.toggle("on", x.dataset.nav === ({ "": "home", m: "home", c: "home" }[a || ""] ?? a)));
    $$("#nav a[data-nav]").forEach(x => { const base = x.getAttribute("href").split("?")[0]; x.setAttribute("href", link(base.slice(1))); });
    $("#navBooklet").href = `booklet-${G}.html`;
    window.scrollTo(0, 0);
    stopTimers();
  }
  window.addEventListener("hashchange", router);

  /* ---------- interactions ---------- */
  const timers = new Set();
  function stopTimers() { timers.forEach(t => clearInterval(t)); timers.clear(); }
  function beep() { try { const a = new (window.AudioContext || window.webkitAudioContext)(); [0, .25, .5].forEach(d => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.15, a.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d + .2); o.start(a.currentTime + d); o.stop(a.currentTime + d + .22); }); } catch (e) { } }
  function toast(msg) { let t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); } t.textContent = msg; t.className = "show"; clearTimeout(t._h); t._h = setTimeout(() => t.className = "", 1800); }

  document.addEventListener("click", e => {
    const t = e.target;
    const sayB = t.closest("[data-say]"); if (sayB) { speak(sayB.dataset.say); return; }
    const gB = t.closest("#gswitch [data-g]");
    if (gB) { const { parts } = parse(); G = gB.dataset.g; location.hash = link("/" + parts.join("/")); return; }
    if (t.closest("[data-playall]")) { const ls = $$(".ml .t", t.closest(".b-model")).map(x => x.textContent); speechSynthesis.cancel(); ls.forEach(l => { const u = new SpeechSynthesisUtterance(l); u.lang = "en-US"; if (voice) u.voice = voice; u.rate = .88; speechSynthesis.speak(u); }); return; }
    const rv = t.closest("[data-reveal]"); if (rv) { const h = rv.nextElementSibling; h.hidden = !h.hidden; rv.classList.toggle("open", !h.hidden); return; }
    const ri = t.closest("[data-reveal-inline]"); if (ri) { ri.textContent = ri.dataset.revealInline; ri.classList.add("shown"); return; }
    const cp = t.closest("[data-copy]"); if (cp) { (navigator.clipboard ? navigator.clipboard.writeText(cp.dataset.copy) : Promise.reject()).then(() => toast("Link copied. Paste it in the Meet chat."), () => prompt("Copy this link:", cp.dataset.copy)); return; }
    if (t.closest("[data-print]")) { window.print(); return; }
    // timer
    const tb = t.closest(".w-timer [data-t]");
    if (tb) {
      const w = tb.closest(".w-timer"), total = Math.round(+w.dataset.min * 60);
      if (tb.dataset.t === "reset") { clearInterval(w._iv); timers.delete(w._iv); w._left = total; w._run = false; paintTimer(w, total); $("[data-t=go]", w).textContent = "Start"; return; }
      if (w._run) { clearInterval(w._iv); timers.delete(w._iv); w._run = false; tb.textContent = "Start"; return; }
      w._left = w._left ?? total; w._run = true; tb.textContent = "Pause";
      w._iv = setInterval(() => { w._left--; paintTimer(w, total); if (w._left <= 0) { clearInterval(w._iv); timers.delete(w._iv); w._run = false; tb.textContent = "Start"; w._left = total; beep(); w.classList.add("ding"); setTimeout(() => w.classList.remove("ding"), 2500); } }, 1000);
      timers.add(w._iv); return;
    }
    // draw a card
    const db = t.closest("[data-draw]");
    if (db) {
      const w = db.closest(".w-draw"), cards = JSON.parse(w.dataset.w);
      let i; do { i = Math.floor(Math.random() * cards.length); } while (cards.length > 1 && i === w._last);
      w._last = i; const c = cards[i], box = $(".dcard", w);
      box.className = "dcard flip"; box.innerHTML = `${pic(c, "dpic")}<b>${esc(c.w)}</b>${spk(c.w)}`;
      setTimeout(() => box.classList.remove("flip"), 450); return;
    }
    // postcard photo
    const pc = t.closest("[data-pc]");
    if (pc) { const w = pc.closest(".w-post"); $$(".pc-th", w).forEach(x => x.classList.toggle("on", x === pc)); $(".pc-img img", w).src = "assets/photos/" + pc.dataset.pc; return; }
    // match
    const mp = t.closest(".w-match .mp, .w-match .mm");
    if (mp && !mp.classList.contains("ok")) {
      const w = mp.closest(".w-match"), isPic = mp.classList.contains("mp");
      $$(isPic ? ".mp" : ".mm", w).forEach(x => x.classList.toggle("sel", x === mp && !x.classList.contains("sel")));
      const a = $(".mp.sel", w), b = $(".mm.sel", w);
      if (a && b) {
        if (a.dataset.i === b.dataset.i) { a.className = "mp ok"; b.className = "mm ok"; speak(b.textContent); if (!$$(".mp:not(.ok)", w).length) toast("Great job! All matched."); }
        else { [a, b].forEach(x => { x.classList.remove("sel"); x.classList.add("no"); setTimeout(() => x.classList.remove("no"), 500); }); }
      }
      return;
    }
    if (t.closest("[data-mreset]")) { const w = t.closest(".w-match"); $$(".mp,.mm", w).forEach(x => x.className = x.classList.contains("mp") ? "mp" : "mm"); return; }
    // map: close / open street
    const sg = t.closest(".map-svg.closable .m-seg");
    if (sg) { sg.classList.toggle("closed"); return; }
    // scroll to an activity (extras index)
    const sc = t.closest("[data-scroll]"); if (sc) { const el = document.getElementById(sc.dataset.scroll); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    // quiz
    const qn = t.closest("[data-qz]");
    if (qn) { const w = qn.closest(".w-quiz"), d = JSON.parse(w.dataset.w), i = Math.min(d.items.length - 1, Math.max(0, +w.dataset.i + +qn.dataset.qz)); w.dataset.i = i; w.innerHTML = quizBody(d, i); return; }
    const qo = t.closest(".qz-o");
    if (qo) {
      const box = qo.closest(".qz-opts"); if (box.classList.contains("done")) return;
      if (qo.dataset.k === qo.dataset.a) { qo.classList.add("ok"); box.classList.add("done"); speak(qo.textContent.trim()); toast("Yes! Well done."); }
      else { qo.classList.add("no"); setTimeout(() => qo.classList.remove("no"), 600); }
      return;
    }
    // order the words
    const on = t.closest("[data-od]");
    if (on) { const w = on.closest(".w-order"), d = JSON.parse(w.dataset.w), i = Math.min(d.items.length - 1, Math.max(0, +w.dataset.i + +on.dataset.od)); w.dataset.i = i; w.innerHTML = orderBody(d, i); return; }
    const ow = t.closest(".od-w");
    if (ow) { const w = ow.closest(".w-order"), line = $(".od-line", w), pool = $(".od-pool", w); (ow.parentElement === pool ? line : pool).appendChild(ow); line.classList.remove("ok", "no"); return; }
    const oc = t.closest("[data-od-check], [data-od-show]");
    if (oc) {
      const w = oc.closest(".w-order"), line = $(".od-line", w), ans = line.dataset.ans;
      if (oc.hasAttribute("data-od-show")) { line.innerHTML = ans.split(/\s+/).map(x => `<button class="od-w">${esc(x)}</button>`).join(""); $(".od-pool", w).innerHTML = ""; line.classList.add("ok"); speak(ans); return; }
      const got = $$(".od-w", line).map(x => x.textContent).join(" ");
      if (got === ans) { line.classList.add("ok"); speak(ans); toast("Perfect!"); } else { line.classList.add("no"); setTimeout(() => line.classList.remove("no"), 600); }
      return;
    }
    // memory
    const mc = t.closest(".mem-c");
    if (mc) {
      const w = mc.closest(".w-mem"); if (w._busy || mc.classList.contains("up") || mc.classList.contains("ok")) return;
      mc.classList.add("up"); const up = $$(".mem-c.up", w);
      if (up.length === 2) {
        const [a, b] = up;
        if (a.dataset.i === b.dataset.i && a.dataset.t !== b.dataset.t) { up.forEach(x => { x.classList.remove("up"); x.classList.add("ok"); }); speak(JSON.parse(w.dataset.w).pairs[+a.dataset.i].w); if (!$$(".mem-c:not(.ok)", w).length) toast("All pairs found!"); }
        else { w._busy = true; setTimeout(() => { up.forEach(x => x.classList.remove("up")); w._busy = false; }, 1300); }
      }
      return;
    }
    if (t.closest("[data-mem-new]")) { const w = t.closest(".w-mem"); w.outerHTML = memoryHTML(JSON.parse(w.dataset.w)); return; }
    // bingo caller
    const bcall = t.closest("[data-bingo-call]");
    if (bcall) {
      const w = bcall.closest(".w-bingo"), d = JSON.parse(w.dataset.w); w._called = w._called || [];
      const left = d.items.map((_, i) => i).filter(i => !w._called.includes(i));
      if (!left.length) { toast("All words called!"); return; }
      const i = left[Math.floor(Math.random() * left.length)], it = d.items[i]; w._called.push(i);
      $(".bc-card", w).innerHTML = `${pic(it, "dpic")}<b>${esc(it.w)}</b>${spk(it.w)}`; speak(it.w);
      $(".bc-called", w).innerHTML = w._called.map(k => `<span class="lchip">${esc(d.items[k].w)}</span>`).join("");
      return;
    }
    if (t.closest("[data-bingo-new]")) { const w = t.closest(".w-bingo"); w._called = []; $(".bc-called", w).innerHTML = ""; $(".bc-card", w).innerHTML = `<span class="bc-empty">${om("1F3B1")}<b>New game</b></span>`; return; }
    const bgc = t.closest(".w-bcard .bg-c");
    if (bgc) {
      bgc.classList.toggle("on"); const g = bgc.parentElement, cells = $$(".bg-c", g), n = Math.round(Math.sqrt(cells.length)), on = cells.map(c => c.classList.contains("on"));
      const lines = []; for (let r = 0; r < n; r++) { lines.push([...Array(n)].map((_, c) => r * n + c)); lines.push([...Array(n)].map((_, c) => c * n + r)); }
      lines.push([...Array(n)].map((_, k) => k * n + k), [...Array(n)].map((_, k) => k * n + (n - 1 - k)));
      if (lines.some(l => l.every(k => on[k]))) { g.classList.add("win"); toast("BINGO! Say it in the Meet!"); } else g.classList.remove("win");
      return;
    }
    if (t.closest("[data-bingo-card]")) { router(); return; }
    // wheel
    const sp = t.closest("[data-spin]");
    if (sp) {
      const w = sp.closest(".w-wheel"), d = JSON.parse(w.dataset.w), n = d.items.length, svg = $(".wh", w);
      const i = Math.floor(Math.random() * n), base = (w._rot || 0) - ((w._rot || 0) % 360);
      const target = base + 360 * 5 + (360 - (i + 0.5) * 360 / n);
      w._rot = target; svg.style.transform = `rotate(${target}deg)`; sp.disabled = true;
      setTimeout(() => { const it = d.items[i]; $(".wh-res", w).innerHTML = `${it.o ? om(it.o, "dpic") : ""}<b>${esc(it.w)}</b>${spk(it.w)}`; speak(it.w); sp.disabled = false; }, 3100);
      return;
    }
    // mystery picture
    const rn = t.closest("[data-rv]");
    if (rn) { const w = rn.closest(".w-reveal"), d = JSON.parse(w.dataset.w), i = Math.min(d.items.length - 1, Math.max(0, +w.dataset.i + +rn.dataset.rv)); w.dataset.i = i; w.innerHTML = revealBody(d, i); return; }
    const ro = t.closest("[data-rv-out], [data-rv-show]");
    if (ro) {
      const w = ro.closest(".w-reveal"), box = $(".rv-box", w), inn = $(".rv-in", w);
      const z = ro.hasAttribute("data-rv-show") ? ZOOMS.length - 1 : Math.min(ZOOMS.length - 1, +box.dataset.z + 1);
      box.dataset.z = z; inn.style.transform = `scale(${ZOOMS[z]})`;
      if (ro.hasAttribute("data-rv-show")) { $(".rv-ans", w).hidden = false; speak($(".rv-ans b", w).textContent); }
      return;
    }
    // sort into groups
    const si = t.closest(".so-i");
    if (si && !si.classList.contains("ok")) { const w = si.closest(".w-sort"); $$(".so-i", w).forEach(x => x.classList.toggle("sel", x === si && !x.classList.contains("sel"))); return; }
    const sgp = t.closest(".so-g");
    if (sgp) {
      const w = sgp.closest(".w-sort"), sel = $(".so-i.sel", w); if (!sel) return;
      if (sel.dataset.g === sgp.dataset.gi) { sel.classList.remove("sel"); sel.classList.add("ok"); $(".so-in", sgp).appendChild(sel); speak($("span", sel).textContent); if (!$$(".so-pool .so-i", w).length) toast("Great sorting!"); }
      else { sel.classList.add("no"); setTimeout(() => sel.classList.remove("no"), 600); }
      return;
    }
    if (t.closest("[data-so-new]")) { const w = t.closest(".w-sort"); w.outerHTML = sortHTML(JSON.parse(w.dataset.w)); return; }
  });
  function paintTimer(w, total) {
    const left = Math.max(0, w._left), fg = $(".fg", w);
    $("b", w).textContent = `${pad(Math.floor(left / 60))}:${pad(left % 60)}`;
    const C = 2 * Math.PI * 52; fg.style.strokeDasharray = C; fg.style.strokeDashoffset = C * (1 - left / total);
    w.classList.toggle("last", left <= 10 && left > 0);
  }
  document.addEventListener("keydown", e => {
    if (e.target.closest("[contenteditable], input, textarea")) return;
    const n = +app.dataset.mission, ph = app.dataset.phase;
    if (!n || !ph) return;
    const i = SK.phases.findIndex(p => p.id === ph);
    if (e.key === "ArrowRight" && i < SK.phases.length - 1) location.hash = link(`/c/${n}/p/${SK.phases[i + 1].id}`);
    if (e.key === "ArrowLeft" && i > 0) location.hash = link(`/c/${n}/p/${SK.phases[i - 1].id}`);
    if (e.key.toLowerCase() === "f") { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { }); }
  });

  router();
})();
