// Tests por apartado/unidad, ejecutor de cuestionarios y cuaderno de preguntas falladas.
import { UNITS } from './data/syllabus.js';
import { AP, UNIT, BY_ID, QUESTIONS, APARTADOS, LEVEL_NAME, scopeIds, scopeTitle, pct, shuffle } from './logic.js';
import { getState, recordAnswer, addTest, resolveWrong, save } from './store.js';
import { esc, bar, LETTERS, fmtDate, $, toast, modal } from './ui.js';

const tag = apId => `<span class="tag" style="--c:${UNIT[AP[apId].unit].color}">${UNIT[AP[apId].unit].icon} ${esc(AP[apId].title)}</span>`;
const lastScore = scope => { const t = getState().tests.filter(x => x.scope === scope).pop(); return t ? `Último: ${t.ok}/${t.total} (${t.pct}%)` : 'Sin realizar'; };

/* ---------- MENÚ DE TESTS ---------- */
export function tests(main, params) {
  const n = f => QUESTIONS.filter(f).length;
  main.innerHTML = `
  <section class="panel"><h1>Tests por Unidades y Puntos</h1><p class="muted">Practica punto por punto con corrección inmediata y explicación detallada de cada respuesta. Cada punto tiene 15 preguntas de 5 niveles (básica, intermedia, diferenciar, práctica y trampa).</p>
  <div class="row wrap gap"><label class="check"><input type="checkbox" id="mix" checked> Mezclar el orden de las preguntas</label><button class="btn small" data-a="start" data-scope="all">🌐 Test de todo el temario (${QUESTIONS.length} preg.)</button></div>
  <div class="grid unitcols">${UNITS.map((u, ui) => `<div class="ucol" style="--c:${u.color}"><div class="uhead"><span class="ulabel">UNIDAD ${ui + 1}</span><button class="ubtn" data-a="start" data-scope="u:${u.id}">Test U${ui + 1} Completa (${n(q => q.unit === u.id)} preg.)</button></div><h3>${esc(u.title)}</h3>
    ${u.apartados.map((a, ai) => `<button class="pitem" data-a="start" data-scope="a:${a.id}"><span><small>Punto ${ui + 1}.${ai + 1}</small><b>${esc(a.title)}</b><em>${lastScore('a:' + a.id)}</em></span><span class="npreg">${n(q => q.ap === a.id)} preg.</span></button>`).join('')}</div>`).join('')}</div></section>`;
  main.onclick = e => {
    const b = e.target.closest('[data-a="start"]'); if (!b) return;
    const scope = b.dataset.scope; let ids = scopeIds(scope);
    if ($('#mix').checked) ids = shuffle(ids);
    runQuiz(main, { title: scopeTitle(scope), scope, ids, mode: 'test', back: '#/tests' });
  };
  if (params.scope) {
    let ids = scopeIds(params.scope); if (ids.length) runQuiz(main, { title: scopeTitle(params.scope), scope: params.scope, ids: shuffle(ids), mode: 'test', back: '#/tests' });
  }
}

/* ---------- EJECUTOR (tests y repaso de fallos) ---------- */
export function runQuiz(main, cfg) {
  const { ids, mode } = cfg;
  let i = 0, ok = 0, answered = false, sel = -1;
  const results = []; // {id, sel, ok}
  const q = () => BY_ID[ids[i]];

  const draw = () => {
    const cur = q(); const done = results.length;
    main.innerHTML = `
    <div class="quizhead"><div><small class="muted">${esc(cfg.title)}${mode === 'review' ? ' · Repaso de fallos' : ''}</small><h2>Pregunta ${i + 1} de ${ids.length}</h2></div>
      <div class="counters"><span class="pill">Realizadas <b>${done}</b></span><span class="pill good">Aciertos <b>${ok}</b></span><span class="pill">${done ? pct(ok, done) : 0}%</span></div></div>
    ${bar(pct(done, ids.length))}
    <article class="card question"><div class="qmeta">${tag(cur.ap)}<span class="lvl l${cur.level}">${LEVEL_NAME[cur.level]}</span></div>
      <h3 class="qtext">${esc(cur.text)}</h3>
      <div class="options" role="radiogroup" aria-label="Opciones">${cur.opts.map((o, k) => `<button class="opt ${answered ? (o.ok ? 'right' : (k === sel ? 'wrong' : 'dim')) : ''}" data-a="pick" data-k="${k}" ${answered ? 'disabled' : ''} role="radio" aria-checked="${k === sel}"><span class="letter">${LETTERS[k]}</span><span>${esc(o.t)}</span>${answered && o.ok ? '<b class="mark">✓</b>' : ''}${answered && k === sel && !o.ok ? '<b class="mark">✗</b>' : ''}</button>`).join('')}</div>
      ${answered ? `<div class="feedback ${results[results.length - 1].ok ? 'good' : 'bad'}" role="status"><b>${results[results.length - 1].ok ? '✅ ¡Correcto!' : '❌ Incorrecto'}</b>
        ${results[results.length - 1].ok ? '' : `<p>Tu respuesta: <i>${esc(cur.opts[sel].t)}</i> no es la correcta. La respuesta correcta es <b>${LETTERS[cur.opts.findIndex(o => o.ok)]}</b>: ${esc(cur.correct)}.</p>`}
        <p>${esc(cur.expl)}</p>
        ${mode === 'review' && results[results.length - 1].ok ? `<button class="btn good" data-a="solve">✓ Marcar como superada</button>` : ''}</div>
      <div class="row gap"><button class="btn primary" data-a="next">${i + 1 < ids.length ? 'Siguiente →' : 'Ver resultado'}</button></div>` : '<p class="muted">Elige una opción: se corrige al instante.</p>'}
    </article>
    <div class="row"><button class="btn small" data-a="quit">Salir</button></div>`;
  };

  const finish = () => {
    const total = ids.length, fails = results.filter(r => !r.ok);
    if (mode === 'test') addTest({ scope: cfg.scope, title: cfg.title, date: Date.now(), total, ok, pct: pct(ok, total) });
    const p = pct(ok, total);
    main.innerHTML = `
    <div class="pagehead"><h1>Resultado final</h1><p class="muted">${esc(cfg.title)}</p></div>
    <div class="card result"><div class="bigscore ${p >= 50 ? 'good' : 'bad'}"><b>${ok}/${total}</b><span>${p}% de aciertos</span></div>
      <p class="verdict">${p >= 90 ? '🏆 ¡Excelente! Dominas este contenido.' : p >= 70 ? '👍 Muy bien. Repasa los fallos para afianzar.' : p >= 50 ? '📖 Aprobado justo: conviene repasar el temario.' : '🔁 Necesitas reforzar este contenido.'}</p>${bar(p)}</div>
    <div class="row gap wrap"><button class="btn primary" data-a="again">🔁 Repetir test</button>${fails.length ? `<button class="btn" data-a="redo">Repetir solo las falladas (${fails.length})</button>` : ''}<a class="btn" href="${cfg.back}">Volver</a><a class="btn" href="#/fallos">Cuaderno de fallos</a></div>
    ${fails.length ? `<h2 class="sect">Preguntas falladas</h2>${fails.map(r => { const c = BY_ID[r.id]; return `<article class="card"><div class="qmeta">${tag(c.ap)}</div><h4>${esc(c.text)}</h4><p class="bad-t">Tu respuesta: ${esc(c.opts[r.sel].t)}</p><p class="good-t">Correcta: ${esc(c.correct)}</p><p class="muted">${esc(c.expl)}</p></article>`; }).join('')}` : '<p class="empty">¡Sin fallos! 🎉</p>'}`;
  };

  draw();
  main.onclick = async e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'pick' && !answered) {
      sel = +b.dataset.k; answered = true; const good = q().opts[sel].ok; if (good) ok++;
      results.push({ id: q().id, sel, ok: good }); recordAnswer(q(), sel, good); draw();
      $('.feedback', main)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } else if (a === 'next') { if (i + 1 < ids.length) { i++; answered = false; sel = -1; draw(); window.scrollTo(0, 0); } else finish(); }
    else if (a === 'solve') { resolveWrong(q().id, true); toast('Marcada como superada'); b.outerHTML = '<span class="pill good">Superada ✓</span>'; }
    else if (a === 'again') runQuiz(main, { ...cfg, ids: shuffle(cfg.ids) });
    else if (a === 'redo') runQuiz(main, { ...cfg, ids: shuffle(results.filter(r => !r.ok).map(r => r.id)), mode: 'test', scope: cfg.scope + '#fallos' });
    else if (a === 'quit') { const r = await modal({ title: 'Salir del test', body: '<p>Las respuestas ya contestadas se conservan en tus estadísticas. ¿Salir ahora?</p>', actions: [{ id: 'no', label: 'Seguir' }, { id: 'yes', label: 'Salir', primary: true }] }); if (r === 'yes') location.hash = cfg.back; }
  };
}

/* ---------- CUADERNO DE FALLOS ---------- */
export function fallos(main) {
  const draw = () => {
    const w = getState().wrong, all = Object.entries(w);
    const pend = all.filter(([, v]) => !v.resolved), solved = all.filter(([, v]) => v.resolved);
    const byAp = APARTADOS.map(a => ({ a, n: pend.filter(([id]) => BY_ID[id].ap === a.id).length })).filter(x => x.n).sort((x, y) => y.n - x.n);
    const card = ([id, v], res) => { const c = BY_ID[id]; return `<article class="card fail ${res ? 'resolved' : ''}"><div class="qmeta">${tag(c.ap)}<span class="lvl l${c.level}">${LEVEL_NAME[c.level]}</span><span class="muted">Fallos: ${v.count} · ${fmtDate(v.last)}</span></div>
      <h4>${esc(c.text)}</h4><p class="bad-t">❌ Tu respuesta: ${esc(v.sel)}</p><p class="good-t">✅ Correcta: ${esc(v.correct)}</p><p class="muted">💡 ${esc(c.expl)}</p>
      <div class="row gap"><button class="btn small" data-a="${res ? 'reopen' : 'solve'}" data-id="${id}">${res ? '↩ Reabrir' : '✓ Marcar como superada'}</button><a class="btn small" href="#/temario?ap=${c.ap}">Ver en el temario</a></div></article>`; };
    main.innerHTML = `
    <div class="subnav"><a class="subtab on" href="#/fallos">🔥 Cuaderno de preguntas falladas</a><a class="subtab" href="#/stats">📊 Estadísticas de errores</a></div>
    <div class="pagehead"><h1>📕 Cuaderno de preguntas falladas</h1><p class="muted">Cada fallo en un test o examen se guarda aquí automáticamente.</p></div>
    <div class="grid three"><div class="card stat"><b>${pend.length}</b><span>pendientes</span></div><div class="card stat"><b>${solved.length}</b><span>superadas</span></div><div class="card stat"><b>${all.reduce((s, [, v]) => s + v.count, 0)}</b><span>fallos acumulados</span></div></div>
    <div class="row gap wrap"><button class="btn primary" data-a="review" ${pend.length ? '' : 'disabled'}>🔁 Repasar pendientes (${pend.length})</button></div>
    ${byAp.length ? `<section class="card"><h3>📊 Dónde fallas más</h3>${byAp.map(x => `<div class="statrow"><span>${esc(x.a.title)}</span><span>${x.n}</span>${bar(pct(x.n, pend.length), 'warn')}</div>`).join('')}</section>` : ''}
    <h2 class="sect">Pendientes</h2>${pend.length ? pend.sort((a, b) => b[1].last - a[1].last).map(e => card(e, false)).join('') : '<p class="empty">No tienes preguntas pendientes. ¡Buen trabajo! Haz tests para ir llenando tu cuaderno.</p>'}
    ${solved.length ? `<details class="card"><summary><b>Superadas (${solved.length})</b></summary>${solved.map(e => card(e, true)).join('')}</details>` : ''}`;
  };
  draw();
  main.onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    if (b.dataset.a === 'review') { const ids = Object.entries(getState().wrong).filter(([, v]) => !v.resolved).map(([id]) => id); runQuiz(main, { title: 'Cuaderno de fallos', scope: 'fallos', ids: shuffle(ids), mode: 'review', back: '#/fallos' }); }
    else if (b.dataset.a === 'solve') { resolveWrong(b.dataset.id, true); draw(); toast('Marcada como superada'); }
    else if (b.dataset.a === 'reopen') { resolveWrong(b.dataset.id, false); draw(); }
  };
}
