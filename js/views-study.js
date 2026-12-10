// Vistas de estudio: inicio, temario, repaso express, chuleta, glosario y flashcards.
import { UNITS } from './data/syllabus.js';
import { EXPRESS } from './data/express.js';
import { COMPARE } from './data/compare.js';
import { GLOSSARY } from './data/glossary.js';
import { CARDS } from './data/cards.js';
import { AP, UNIT, APARTADOS, QUESTIONS, pct, shuffle } from './logic.js';
import { getState, toggleStudied, setCard } from './store.js';
import { esc, norm, bar, $, $$, toast } from './ui.js';

const totalSubs = () => APARTADOS.reduce((s, a) => s + a.subs.length, 0);
const studiedCount = () => Object.keys(getState().studied).length;
const apStudied = a => a.subs.filter((_, i) => getState().studied[`${a.id}.${i}`]).length;
const tag = apId => `<span class="tag" style="--c:${UNIT[AP[apId].unit].color}">${UNIT[AP[apId].unit].icon} ${esc(AP[apId].title)}</span>`;

/* ---------- INICIO ---------- */
export function home(main) {
  const st = getState();
  const tot = totalSubs(), done = studiedCount();
  const answered = Object.values(st.answers).reduce((s, a) => s + a.ok + a.ko, 0);
  const okc = Object.values(st.answers).reduce((s, a) => s + a.ok, 0);
  const pend = Object.values(st.wrong).filter(w => !w.resolved).length;
  const next = APARTADOS.find(a => apStudied(a) < a.subs.length);
  main.innerHTML = `
  <section class="hero">
    <div><p class="eyebrow">Diseño funcional de prótesis · 2.º trimestre</p>
    <h1>Unidad 5: Materiales utilizados en prótesis</h1>
    <p class="lead">Plataforma de estudio con temario, tests, exámenes, repaso express, flashcards, chuleta y cuaderno de errores. Tu progreso se guarda en este navegador.</p>
    <div class="hero-actions">${next ? `<a class="btn primary" href="#/temario">Continuar: ${esc(next.title)}</a>` : `<a class="btn primary" href="#/examenes">¡Temario completo! Haz un examen</a>`}<a class="btn" href="#/tests">Empezar un test</a></div></div>
    <div class="hero-stats">
      <div class="stat"><b>${pct(done, tot)}%</b><span>temario repasado</span>${bar(pct(done, tot))}</div>
      <div class="stat"><b>${answered ? pct(okc, answered) + '%' : '—'}</b><span>aciertos (${answered} resp.)</span></div>
      <div class="stat"><b>${pend}</b><span>falladas pendientes</span></div>
    </div>
  </section>
  <h2 class="sect">Herramientas</h2>
  <div class="grid tools">
    ${[['#/temario', '📚', 'Temario', `${tot} subapartados con progreso`], ['#/tests', '✅', 'Tests', `${QUESTIONS.length} preguntas por apartado y unidad`], ['#/examenes', '📝', 'Exámenes', '3 modelos + aleatorio, nota sobre 10'], ['#/repaso', '⚡', 'Repaso express', 'Resúmenes y autoevaluación'], ['#/flashcards', '🃏', 'Flashcards', 'Tarjetas con giro 3D'], ['#/chuleta', '⚖️', 'Chuleta', 'Conceptos que se confunden'], ['#/glosario', '🔎', 'Glosario', 'Buscador instantáneo'], ['#/fallos', '📕', 'Cuaderno de fallos', `${pend} pendientes`], ['#/stats', '📊', 'Estadísticas', 'Evolución y puntos débiles']].map(([h, i, t, d]) => `<a class="card tool" href="${h}"><span class="ico">${i}</span><h3>${t}</h3><p>${d}</p></a>`).join('')}
  </div>
  <h2 class="sect">Progreso por unidad</h2>
  <div class="grid units">${UNITS.map(u => { const subs = u.apartados.reduce((s, a) => s + a.subs.length, 0); const d = u.apartados.reduce((s, a) => s + apStudied(a), 0); return `<div class="card unit" style="--c:${u.color}"><h3>${u.icon} ${esc(u.title)}</h3><p class="muted">${d} de ${subs} subapartados estudiados</p>${bar(pct(d, subs))}</div>`; }).join('')}</div>`;
}

/* ---------- TEMARIO ---------- */
let unitFilter = 'all';
export function temario(main) {
  const draw = () => {
    const open = new Set($$('details[data-k][open]', main).map(d => d.dataset.k));
    const first = !main.dataset.ready; main.dataset.ready = '1';
    const tot = totalSubs(), done = studiedCount();
    main.innerHTML = `
    <div class="pagehead"><h1>📚 Temario completo</h1><p class="muted">Despliega cada subapartado y márcalo como estudiado.</p></div>
    <div class="card sticky-progress"><div class="row"><b>Progreso total</b><span>${done}/${tot} · ${pct(done, tot)}%</span></div>${bar(pct(done, tot))}</div>
    <div class="chips" role="group" aria-label="Filtrar por unidad">
      <button class="chip ${unitFilter === 'all' ? 'on' : ''}" data-a="filter" data-v="all">Todas</button>
      ${UNITS.map(u => `<button class="chip ${unitFilter === u.id ? 'on' : ''}" data-a="filter" data-v="${u.id}">${u.icon} ${esc(u.title)}</button>`).join('')}
      <span class="spacer"></span><button class="chip" data-a="expand">Expandir todo</button><button class="chip" data-a="collapse">Contraer todo</button>
    </div>
    ${UNITS.filter(u => unitFilter === 'all' || u.id === unitFilter).map(u => `
      <section class="unitblock" style="--c:${u.color}"><h2 class="sect">${u.icon} ${esc(u.title)}</h2>
      ${u.apartados.map(a => `
        <article class="card ap" id="ap-${a.id}"><div class="aphead"><h3>${esc(a.title)}</h3><span class="muted">${apStudied(a)}/${a.subs.length} estudiado</span></div>${bar(pct(apStudied(a), a.subs.length))}
        ${a.subs.map((s, i) => { const k = `${a.id}.${i}`; const ok = !!getState().studied[k]; return `
          <details class="sub ${ok ? 'done' : ''}" data-k="${k}" ${open.has(k) ? 'open' : ''}><summary><span class="chk">${ok ? '✓' : '○'}</span>${esc(s.t)}</summary>
          <div class="subbody">${s.html}<div class="subfoot"><button class="btn ${ok ? '' : 'primary'}" data-a="study" data-k="${k}" aria-pressed="${ok}">${ok ? '✓ Estudiado (deshacer)' : 'Marcar como estudiado'}</button></div></div></details>`; }).join('')}
        <div class="apfoot"><a class="btn small" href="#/tests?scope=a:${a.id}">Test de este apartado</a><a class="btn small" href="#/flashcards?scope=a:${a.id}">Flashcards</a></div></article>`).join('')}</section>`).join('')}`;
    if (first && location.hash.includes('ap=')) { const id = location.hash.split('ap=')[1]; const el = $(`#ap-${id}`); if (el) el.scrollIntoView(); }
  };
  main.dataset.ready = '';
  draw();
  main.onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'filter') { unitFilter = b.dataset.v; draw(); }
    else if (a === 'study') { const on = toggleStudied(b.dataset.k); draw(); toast(on ? 'Marcado como estudiado' : 'Desmarcado'); }
    else if (a === 'expand') $$('details.sub', main).forEach(d => d.open = true);
    else if (a === 'collapse') $$('details.sub', main).forEach(d => d.open = false);
  };
}

/* ---------- REPASO EXPRESS ---------- */
let exUnit = 'u1';
export function repaso(main) {
  const draw = () => {
    const ex = EXPRESS.find(e => e.unit === exUnit), u = UNIT[exUnit];
    main.innerHTML = `
    <div class="pagehead"><h1>⚡ Repaso express</h1><p class="muted">Lo esencial de cada unidad para el último repaso.</p></div>
    <div class="chips">${UNITS.map(x => `<button class="chip ${exUnit === x.id ? 'on' : ''}" data-a="u" data-v="${x.id}">${x.icon} ${esc(x.title)}</button>`).join('')}</div>
    <div class="grid two" style="--c:${u.color}">
      <section class="card"><h3>📌 Resumen de la unidad</h3><ul>${ex.summary.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>
      <section class="card"><h3>⭐ Conceptos imprescindibles</h3><ul class="must">${ex.must.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>
      <section class="card"><h3>🧠 Definiciones a memorizar</h3><dl>${ex.defs.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl></section>
      <section class="card"><h3>🗂️ Listas y clasificaciones</h3><dl>${ex.lists.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl></section>
      <section class="card"><h3>🔢 Fórmulas y datos</h3><ul class="data">${ex.data.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>
      <section class="card"><h3>🔗 Esquema de relaciones</h3><div class="flow vertical">${ex.scheme.map(s => `<span>${esc(s)}</span>`).join('<i class="arrow">↓</i>')}</div></section>
    </div>
    <section class="card"><h3>❓ Autoevaluación rápida</h3><p class="muted">Piensa la respuesta y despliega para comprobar.</p>${ex.quick.map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
    <div class="row gap"><a class="btn primary" href="#/tests?scope=u:${exUnit}">Test de esta unidad</a><a class="btn" href="#/flashcards?scope=u:${exUnit}">Flashcards de la unidad</a></div>`;
  };
  draw();
  main.onclick = e => { const b = e.target.closest('[data-a="u"]'); if (b) { exUnit = b.dataset.v; draw(); } };
}

/* ---------- CHULETA ---------- */
let cmpFilter = 'all';
export function chuleta(main) {
  const draw = () => {
    const list = COMPARE.filter(c => cmpFilter === 'all' || AP[c.ap].unit === cmpFilter);
    main.innerHTML = `
    <div class="pagehead"><h1>⚖️ Chuleta de conceptos y diferencias</h1><p class="muted">Pares y grupos de conceptos que se confunden en un examen tipo test.</p></div>
    <div class="chips"><button class="chip ${cmpFilter === 'all' ? 'on' : ''}" data-a="f" data-v="all">Todas</button>${UNITS.map(x => `<button class="chip ${cmpFilter === x.id ? 'on' : ''}" data-a="f" data-v="${x.id}">${x.icon} ${esc(x.title)}</button>`).join('')}</div>
    <div class="grid cmp">${list.map(c => `<article class="card"><div class="cmphead"><h3>${esc(c.title)}</h3>${tag(c.ap)}</div>
      <div class="tablewrap"><table><thead><tr>${c.cols.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${c.rows.map(r => `<tr>${r.map((x, i) => i === 0 ? `<th scope="row">${esc(x)}</th>` : `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="warn">⚠️ <b>Error habitual:</b> ${esc(c.err)}</p></article>`).join('')}</div>`;
  };
  draw();
  main.onclick = e => { const b = e.target.closest('[data-a="f"]'); if (b) { cmpFilter = b.dataset.v; draw(); } };
}

/* ---------- GLOSARIO ---------- */
let glQ = '', glU = 'all';
export function glosario(main) {
  const hl = (txt, terms) => { let s = esc(txt); terms.forEach(t => { if (t.length > 1) s = s.replace(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig'), '<mark>$1</mark>'); }); return s; };
  const results = () => {
    const terms = norm(glQ).split(/\s+/).filter(Boolean);
    return GLOSSARY.filter(g => (glU === 'all' || AP[g[2]].unit === glU) && terms.every(t => norm(`${g[0]} ${g[1]} ${g[3] || ''}`).includes(t))).sort((a, b) => a[0].localeCompare(b[0], 'es'));
  };
  const paint = () => {
    const r = results(), terms = glQ.trim().split(/\s+/).filter(Boolean);
    $('#glres').innerHTML = r.length ? r.map(g => `<article class="card gl"><div class="cmphead"><h3>${hl(g[0], terms)}</h3>${tag(g[2])}</div><p>${hl(g[1], terms)}</p>${g[3] ? `<p class="muted">Relacionado: ${esc(g[3])}</p>` : ''}</article>`).join('') : `<p class="empty">Sin resultados para «${esc(glQ)}».</p>`;
    $('#glcount').textContent = `${r.length} término${r.length === 1 ? '' : 's'}`;
  };
  main.innerHTML = `
  <div class="pagehead"><h1>🔎 Glosario interactivo</h1><p class="muted">Escribe y los resultados aparecen al instante. Busca por término, definición o palabra clave.</p></div>
  <div class="searchbar"><input id="glq" type="search" placeholder="Buscar: ductilidad, berilio, PNT…" value="${esc(glQ)}" autocomplete="off" aria-label="Buscar en el glosario"><span id="glcount" class="muted"></span></div>
  <div class="chips"><button class="chip ${glU === 'all' ? 'on' : ''}" data-a="u" data-v="all">Todas</button>${UNITS.map(x => `<button class="chip ${glU === x.id ? 'on' : ''}" data-a="u" data-v="${x.id}">${x.icon} ${esc(x.title)}</button>`).join('')}</div>
  <div id="glres" class="grid gloss" aria-live="polite"></div>`;
  paint();
  main.oninput = e => { if (e.target.id === 'glq') { glQ = e.target.value; paint(); } };
  main.onclick = e => { const b = e.target.closest('[data-a="u"]'); if (b) { glU = b.dataset.v; glosario(main); $('#glq').focus(); } };
}

/* ---------- FLASHCARDS ---------- */
const DECK = [
  ...GLOSSARY.map((g, i) => ({ id: `g${i}`, q: g[0], a: g[1], ap: g[2], kind: 'Término' })),
  ...CARDS.map((c, i) => ({ id: `c${i}`, q: c[0], a: c[1], ap: c[2], kind: 'Pregunta' }))
];
let fcScope = 'all', fcPos = 0, fcOrder = null, fcFlip = false;
export function flashcards(main, params) {
  if (params.scope && params.scope !== fcScope) { fcScope = params.scope; fcPos = 0; fcOrder = null; }
  const inScope = c => fcScope === 'all' || (fcScope.startsWith('u:') ? AP[c.ap].unit === fcScope.slice(2) : c.ap === fcScope.slice(2));
  const deck = () => { const base = DECK.filter(inScope); if (!fcOrder || fcOrder.length !== base.length) fcOrder = base.map(c => c.id); const m = Object.fromEntries(base.map(c => [c.id, c])); return fcOrder.map(id => m[id]).filter(Boolean); };
  const draw = () => {
    const d = deck(); if (fcPos >= d.length) fcPos = 0;
    const c = d[fcPos], st = getState().cards;
    const known = d.filter(x => st[x.id] && st[x.id].s === 'k').length, seen = d.filter(x => st[x.id]).length;
    main.innerHTML = `
    <div class="pagehead"><h1>🃏 Flashcards</h1><p class="muted">Pulsa la tarjeta (o Espacio) para girarla. Usa ← → para navegar.</p></div>
    <div class="row gap wrap"><label class="sel">Filtrar <select id="fcsel" aria-label="Filtrar tarjetas">
      <option value="all" ${fcScope === 'all' ? 'selected' : ''}>Todo el temario</option>
      ${UNITS.map(u => `<optgroup label="${esc(u.icon + ' ' + u.title)}"><option value="u:${u.id}" ${fcScope === 'u:' + u.id ? 'selected' : ''}>Toda la unidad</option>${u.apartados.map(a => `<option value="a:${a.id}" ${fcScope === 'a:' + a.id ? 'selected' : ''}>${esc(a.title)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <button class="btn" data-a="shuffle">🔀 Mezclar</button><button class="btn" data-a="reset">↺ Orden original</button></div>
    ${c ? `<div class="fc-count" aria-live="polite">Tarjeta <b>${fcPos + 1}</b> de <b>${d.length}</b> · repasadas ${seen} · sabidas ${known}</div>
    <div class="scene"><button class="card3d ${fcFlip ? 'flipped' : ''}" data-a="flip" aria-label="Tarjeta: ${fcFlip ? 'respuesta' : 'pregunta'}. Pulsa para girar."><span class="inner">
      <span class="face front"><small>${c.kind} · ${esc(AP[c.ap].title)}</small><strong>${esc(c.q)}</strong><em>Pulsa para ver la respuesta</em></span>
      <span class="face back"><small>Respuesta</small><span>${esc(c.a)}</span></span></span></button></div>
    <div class="row gap center"><button class="btn" data-a="prev">← Anterior</button><button class="btn good" data-a="know">✓ Ya la sé</button><button class="btn warnb" data-a="again">↻ Repasar</button><button class="btn" data-a="next">Siguiente →</button></div>
    ${bar(pct(fcPos + 1, d.length))}` : '<p class="empty">No hay tarjetas en este filtro.</p>'}`;
  };
  const go = n => { const d = deck(); fcPos = (fcPos + n + d.length) % d.length; fcFlip = false; draw(); };
  const mark = s => { const c = deck()[fcPos]; setCard(c.id, s); toast(s === 'k' ? 'Marcada como sabida' : 'Se repasará de nuevo'); go(1); };
  fcFlip = false; draw();
  main.onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    ({
      flip: () => { fcFlip = !fcFlip; const c = deck()[fcPos]; if (fcFlip && c && !getState().cards[c.id]) setCard(c.id, 's'); $('.card3d', main).classList.toggle('flipped', fcFlip); },
      next: () => go(1), prev: () => go(-1), know: () => mark('k'), again: () => mark('r'),
      shuffle: () => { fcOrder = shuffle(deck().map(c => c.id)); fcPos = 0; fcFlip = false; draw(); },
      reset: () => { fcOrder = null; fcPos = 0; fcFlip = false; draw(); }
    })[b.dataset.a]?.();
  };
  main.onchange = e => { if (e.target.id === 'fcsel') { fcScope = e.target.value; fcOrder = null; fcPos = 0; fcFlip = false; draw(); } };
  const key = e => {
    if (e.target.matches('input,select,textarea')) return;
    if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
  };
  document.addEventListener('keydown', key);
  return () => document.removeEventListener('keydown', key);
}
