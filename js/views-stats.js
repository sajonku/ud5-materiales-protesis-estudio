// Estadísticas de estudio, exportación/importación y borrado de datos.
import { UNITS } from './data/syllabus.js';
import { APARTADOS, BY_ID, QUESTIONS, pct } from './logic.js';
import { getState, resetAll, importState } from './store.js';
import { esc, bar, fmtDate, $, modal, toast } from './ui.js';

export function stats(main) {
  const draw = () => {
    const st = getState();
    const totalSubs = APARTADOS.length, done = APARTADOS.filter(a => st.studied[a.id]).length;
    const answers = Object.values(st.answers), nAns = answers.reduce((s, a) => s + a.ok + a.ko, 0), nOk = answers.reduce((s, a) => s + a.ok, 0);
    const avgT = st.tests.length ? Math.round(st.tests.reduce((s, t) => s + t.pct, 0) / st.tests.length) : null;
    const avgE = st.exams.length ? (st.exams.reduce((s, e) => s + e.grade, 0) / st.exams.length).toFixed(2) : null;
    const cards = Object.values(st.cards), known = cards.filter(c => c.s === 'k').length;
    const per = APARTADOS.map(a => { const qs = QUESTIONS.filter(q => q.ap === a.id).map(q => st.answers[q.id]).filter(Boolean); const ok = qs.reduce((s, x) => s + x.ok, 0), tot = qs.reduce((s, x) => s + x.ok + x.ko, 0); return { a, ok, tot }; });
    const weak = per.filter(p => p.tot >= 3).sort((x, y) => pct(x.ok, x.tot) - pct(y.ok, y.tot)).slice(0, 3);
    main.innerHTML = `
    <div class="subnav"><a class="subtab" href="#/fallos">🔥 Cuaderno de preguntas falladas</a><a class="subtab on" href="#/stats">📊 Estadísticas de errores</a></div>
    <div class="pagehead"><h1>📊 Estadísticas de estudio</h1><p class="muted">Tus datos se guardan solo en este navegador y dispositivo.</p></div>
    <div class="grid four">
      <div class="card stat"><b>${pct(done, totalSubs)}%</b><span>temario estudiado (${done}/${totalSubs})</span></div>
      <div class="card stat"><b>${nAns ? pct(nOk, nAns) + '%' : '—'}</b><span>aciertos totales (${nAns} respuestas)</span></div>
      <div class="card stat"><b>${st.tests.length}</b><span>tests completados${avgT !== null ? ` · media ${avgT}%` : ''}</span></div>
      <div class="card stat"><b>${st.exams.length}</b><span>exámenes${avgE ? ` · nota media ${avgE}` : ''}</span></div>
      <div class="card stat"><b>${cards.length}</b><span>flashcards repasadas (${known} sabidas)</span></div>
      <div class="card stat"><b>${Object.values(st.wrong).filter(w => !w.resolved).length}</b><span>falladas pendientes</span></div>
    </div>
    <section class="card"><h3>Rendimiento por apartado</h3>${per.map(p => `<div class="statrow"><span>${esc(p.a.title)}</span><span>${p.tot ? pct(p.ok, p.tot) + '% (' + p.ok + '/' + p.tot + ')' : 'sin datos'}</span>${bar(pct(p.ok, p.tot), p.tot && pct(p.ok, p.tot) < 70 ? 'warn' : '')}</div>`).join('')}</section>
    <section class="card"><h3>🎯 Partes a reforzar</h3>${weak.length ? `<ul>${weak.map(w => `<li><b>${esc(w.a.title)}</b>: ${pct(w.ok, w.tot)}% de aciertos — <a href="#/tests?scope=a:${w.a.id}">hacer test</a></li>`).join('')}</ul>` : '<p class="muted">Responde a más preguntas para detectar tus puntos débiles.</p>'}</section>
    <section class="card"><h3>Últimos tests</h3>${st.tests.length ? `<div class="tablewrap"><table><thead><tr><th>Fecha</th><th>Test</th><th>Resultado</th></tr></thead><tbody>${st.tests.slice(-8).reverse().map(t => `<tr><td>${fmtDate(t.date)}</td><td>${esc(t.title)}</td><td>${t.ok}/${t.total} (${t.pct}%)</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Todavía no has completado ningún test.</p>'}</section>
    <section class="card"><h3>Mis datos</h3><p class="muted">Para llevar tu progreso a otro dispositivo, expórtalo y vuélvelo a importar allí.</p>
      <div class="row gap wrap"><button class="btn" data-a="export">⬇️ Exportar progreso</button><label class="btn">⬆️ Importar<input id="imp" type="file" accept="application/json" hidden></label><button class="btn danger" data-a="reset">🗑️ Borrar todos mis datos</button></div></section>`;
  };
  draw();
  main.onclick = async e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    if (b.dataset.a === 'export') {
      const blob = new Blob([JSON.stringify(getState(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'progreso-ud5-materiales.json'; a.click(); URL.revokeObjectURL(a.href);
    } else if (b.dataset.a === 'reset') {
      const r = await modal({ title: 'Borrar datos', body: '<p>Se eliminarán tu progreso, tests, exámenes, fallos y tarjetas de <b>este navegador</b>. No se puede deshacer.</p>', actions: [{ id: 'no', label: 'Cancelar' }, { id: 'yes', label: 'Borrar todo', primary: true }] });
      if (r === 'yes') { resetAll(); draw(); toast('Datos borrados'); }
    }
  };
  main.onchange = async e => {
    if (e.target.id !== 'imp' || !e.target.files[0]) return;
    try { importState(JSON.parse(await e.target.files[0].text())); toast('Progreso importado'); draw(); } catch (err) { toast('Archivo no válido'); }
  };
}
