// Exámenes tipo test: 3 modelos fijos + modo aleatorio. Temporizador, navegación, corrección y desglose.
import { UNITS } from './data/syllabus.js';
import { AP, UNIT, BY_ID, APARTADOS, MODELS, EXAM_SIZE, QUESTIONS, modelQuestionIds, randomExamIds, shuffle, pct, grade10 } from './logic.js';
import { getState, recordAnswer, addExam, setActiveExam, setExamMin } from './store.js';
import { esc, bar, LETTERS, fmtDate, fmtTime, $, $$, modal } from './ui.js';

let timer = null;
const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };

export function examenes(main) {
  const st = getState(), act = st.activeExam;
  const hist = st.exams.slice().reverse();
  main.innerHTML = `
  <section class="panel"><div class="row wrap"><div><span class="badge-o">Simulador Oficial · ${EXAM_SIZE} Preguntas</span><h1>Exámenes Tipo Test de ${EXAM_SIZE} Preguntas</h1><p class="muted">Pon a prueba tu nivel real. Cada examen contiene ${EXAM_SIZE} preguntas equilibradas entre las 4 unidades, con nota sobre 10 (sin penalización) y diagnóstico por temas.</p></div>
  <label class="timersel">Temporizador <select id="mins">${[[15, '15 minutos'], [20, '20 minutos'], [30, '30 minutos (Estándar)'], [45, '45 minutos'], [60, '60 minutos'], [0, 'Sin límite']].map(([v, t]) => `<option value="${v}" ${st.examMin === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
  ${act ? `<div class="resume"><b>Tienes un examen sin terminar:</b> ${esc(act.name)} · ${Object.keys(act.answers).length}/${act.ids.length} contestadas <button class="btn primary small" data-a="resume">Continuar</button><button class="btn small" data-a="discard">Descartar</button></div>` : ''}
  <div class="grid exams">
    ${MODELS.map((m, i) => { const last = st.exams.filter(e => e.name === m.name).pop(); return `<article class="mcard m${i + 1}"><div class="row"><span class="mtag">MODELO ${i + 1}</span><small class="muted">${last ? 'Última nota: ' + last.grade.toFixed(2) : 'Sin realizar'}</small></div><h3>${esc(m.name.split(' · ')[1])}</h3><p class="muted">${esc(m.desc)}</p><button class="mbtn" data-a="start" data-m="${m.id}">Empezar Examen ${i + 1}</button></article>`; }).join('')}
    <article class="mcard rnd"><div class="row"><span class="mtag">INFINITO</span><small class="mixb">Mezcla</small></div><h3>Examen Aleatorio</h3><p class="muted">Genera al instante un nuevo examen de ${EXAM_SIZE} preguntas únicas seleccionadas al azar de todo el banco de ${QUESTIONS.length} preguntas.</p><button class="mbtn" data-a="start" data-m="rnd">Generar Aleatorio</button></article>
  </div></section>
  <h2 class="sect">Historial de exámenes</h2>
  ${hist.length ? `<div class="tablewrap"><table><thead><tr><th>Fecha</th><th>Examen</th><th>Nota</th><th>Aciertos</th></tr></thead><tbody>${hist.map(h => `<tr><td>${fmtDate(h.date)}</td><td>${esc(h.name)}</td><td><b>${h.grade.toFixed(2)}</b></td><td>${h.ok}/${h.total}</td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">Aún no has hecho ningún examen.</p>'}`;
  main.onclick = async e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    if (b.dataset.a === 'start') {
      if (getState().activeExam) { const r = await modal({ title: 'Examen en curso', body: '<p>Ya tienes un examen sin terminar. Si empiezas otro, se descartará.</p>', actions: [{ id: 'no', label: 'Cancelar' }, { id: 'yes', label: 'Empezar nuevo', primary: true }] }); if (r !== 'yes') return; }
      let mins = parseInt($('#mins').value, 10); if (!(mins >= 0)) mins = 30; mins = Math.min(mins, 180); setExamMin(mins);
      const m = b.dataset.m; const isR = m === 'rnd';
      const ids = shuffle(isR ? randomExamIds() : modelQuestionIds(m));
      const model = isR ? null : MODELS.find(x => x.id === m);
      const ex = { name: isR ? 'Examen aleatorio' : model.name, ids, answers: {}, cur: 0, minutes: mins, deadline: mins ? Date.now() + mins * 60000 : null, startedAt: Date.now() };
      setActiveExam(ex); run(main);
    } else if (b.dataset.a === 'resume') run(main);
    else if (b.dataset.a === 'discard') { setActiveExam(null); examenes(main); }
  };
  return stopTimer;
}

function run(main) {
  const ex = getState().activeExam; if (!ex) { examenes(main); return; }
  const persist = () => setActiveExam(ex);
  const q = () => BY_ID[ex.ids[ex.cur]];
  const remaining = () => ex.deadline ? Math.max(0, Math.round((ex.deadline - Date.now()) / 1000)) : null;
  const draw = () => {
    const cur = q(), ans = ex.answers[cur.id], n = Object.keys(ex.answers).length, rem = remaining();
    main.innerHTML = `
    <div class="examhead"><div><small class="muted">${esc(ex.name)}</small><h2>Pregunta ${ex.cur + 1} de ${ex.ids.length}</h2></div>
      <div class="counters"><span class="pill">Contestadas <b>${n}</b></span><span class="pill">Pendientes <b>${ex.ids.length - n}</b></span>${rem !== null ? `<span class="pill timer ${rem < 120 ? 'low' : ''}" id="clock">⏱ ${fmtTime(rem)}</span>` : '<span class="pill">Sin límite</span>'}</div></div>
    ${bar(pct(n, ex.ids.length))}
    <div class="examlayout"><article class="card question"><h3 class="qtext">${esc(cur.text)}</h3>
      <div class="options" role="radiogroup">${cur.opts.map((o, k) => `<button class="opt ${ans === k ? 'selected' : ''}" data-a="pick" data-k="${k}" role="radio" aria-checked="${ans === k}"><span class="letter">${LETTERS[k]}</span><span>${esc(o.t)}</span></button>`).join('')}</div>
      <div class="row gap wrap"><button class="btn" data-a="prev" ${ex.cur === 0 ? 'disabled' : ''}>← Anterior</button><button class="btn" data-a="next" ${ex.cur === ex.ids.length - 1 ? 'disabled' : ''}>Siguiente →</button>${ans !== undefined ? '<button class="btn small" data-a="clear">Borrar respuesta</button>' : ''}<span class="spacer"></span><button class="btn primary" data-a="finish">Finalizar examen</button></div></article>
      <aside class="card navgrid" aria-label="Navegación"><h4>Preguntas</h4><div class="qgrid">${ex.ids.map((id, i) => `<button class="qn ${ex.answers[id] !== undefined ? 'done' : ''} ${i === ex.cur ? 'cur' : ''}" data-a="go" data-i="${i}" aria-label="Pregunta ${i + 1}${ex.answers[id] !== undefined ? ', contestada' : ', pendiente'}">${i + 1}</button>`).join('')}</div><p class="muted small"><span class="dot done"></span> contestada · <span class="dot"></span> pendiente</p></aside></div>`;
  };
  const tick = () => { const r = remaining(); const c = $('#clock'); if (c) { c.textContent = `⏱ ${fmtTime(r)}`; c.classList.toggle('low', r < 120); } if (r === 0) { stopTimer(); submit(true); } };
  const submit = auto => {
    stopTimer();
    const total = ex.ids.length; let ok = 0, blank = 0;
    const items = ex.ids.map(id => { const c = BY_ID[id], s = ex.answers[id]; const good = s !== undefined && c.opts[s].ok; if (good) ok++; if (s === undefined) blank++; if (s !== undefined) recordAnswer(c, s, good); return { id, sel: s, ok: good }; });
    const rec = { name: ex.name, date: Date.now(), total, ok, blank, grade: grade10(ok, total), pct: pct(ok, total), secs: Math.round((Date.now() - ex.startedAt) / 1000), by: {} };
    APARTADOS.forEach(a => { const its = items.filter(i => BY_ID[i.id].ap === a.id); if (its.length) rec.by[a.id] = [its.filter(i => i.ok).length, its.length]; });
    addExam(rec); setActiveExam(null); results(main, rec, items, auto);
  };
  draw();
  if (ex.deadline) { stopTimer(); timer = setInterval(tick, 1000); if (remaining() === 0) { submit(true); return stopTimer; } }
  main.onclick = async e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
    if (a === 'pick') { ex.answers[q().id] = +b.dataset.k; persist(); draw(); }
    else if (a === 'clear') { delete ex.answers[q().id]; persist(); draw(); }
    else if (a === 'next') { ex.cur++; persist(); draw(); }
    else if (a === 'prev') { ex.cur--; persist(); draw(); }
    else if (a === 'go') { ex.cur = +b.dataset.i; persist(); draw(); }
    else if (a === 'finish') {
      const pend = ex.ids.length - Object.keys(ex.answers).length;
      const r = await modal({ title: 'Entregar examen', body: pend ? `<p>Te quedan <b>${pend}</b> preguntas sin contestar. Cuentan como no acertadas.</p><p>¿Quieres entregar ya?</p>` : '<p>Has contestado todas las preguntas. ¿Entregar el examen?</p>', actions: [{ id: 'no', label: 'Seguir revisando' }, { id: 'yes', label: 'Entregar', primary: true }] });
      if (r === 'yes') submit(false);
    }
  };
  return stopTimer;
}

function results(main, rec, items, auto) {
  const weak = APARTADOS.filter(a => rec.by[a.id] && pct(rec.by[a.id][0], rec.by[a.id][1]) < 70).sort((x, y) => pct(rec.by[x.id][0], rec.by[x.id][1]) - pct(rec.by[y.id][0], rec.by[y.id][1]));
  const unitStat = UNITS.map(u => { const l = u.apartados.map(a => rec.by[a.id]).filter(Boolean); return { u, ok: l.reduce((s, x) => s + x[0], 0), n: l.reduce((s, x) => s + x[1], 0) }; });
  main.innerHTML = `
  <div class="pagehead"><h1>Resultado del examen</h1><p class="muted">${esc(rec.name)}${auto ? ' · Se terminó el tiempo y se entregó automáticamente.' : ''}</p></div>
  <div class="card result"><div class="bigscore ${rec.grade >= 5 ? 'good' : 'bad'}"><b id="nota">${rec.grade.toFixed(2)}</b><span>nota sobre 10 · ${rec.pct}% de aciertos</span></div>
    <p class="verdict">${rec.grade >= 5 ? '✅ Aprobado' : '❌ Suspenso'} · ${rec.ok} aciertos · ${rec.total - rec.ok - rec.blank} fallos · ${rec.blank} en blanco · tiempo ${fmtTime(rec.secs)}</p>${bar(rec.pct)}</div>
  <div class="grid two"><section class="card"><h3>Desglose por unidades</h3>${unitStat.map(s => `<div class="statrow"><span>${s.u.icon} ${esc(s.u.title)}</span><span>${s.ok}/${s.n}</span>${bar(pct(s.ok, s.n))}</div>`).join('')}</section>
  <section class="card"><h3>Desglose por apartados</h3>${APARTADOS.filter(a => rec.by[a.id]).map(a => `<div class="statrow"><span>${esc(a.title)}</span><span>${rec.by[a.id][0]}/${rec.by[a.id][1]}</span>${bar(pct(rec.by[a.id][0], rec.by[a.id][1]), pct(rec.by[a.id][0], rec.by[a.id][1]) < 70 ? 'warn' : '')}</div>`).join('')}</section></div>
  <section class="card"><h3>🎯 Conceptos que debes reforzar</h3>${weak.length ? `<ul>${weak.map(a => `<li><b>${esc(a.title)}</b> (${rec.by[a.id][0]}/${rec.by[a.id][1]}) — <a href="#/temario?ap=${a.id}">repasar temario</a> · <a href="#/tests?scope=a:${a.id}">hacer test</a></li>`).join('')}</ul>` : '<p>No hay apartados por debajo del 70 %. ¡Muy bien!</p>'}</section>
  <div class="row gap wrap"><a class="btn primary" href="#/examenes">Otro examen</a><a class="btn" href="#/fallos">Cuaderno de fallos</a></div>
  <h2 class="sect">Corrección pregunta a pregunta</h2>
  ${items.map((it, i) => { const c = BY_ID[it.id]; const st = it.sel === undefined ? 'blank' : it.ok ? 'good' : 'bad'; return `<article class="card review ${st}"><div class="qmeta"><b>${i + 1}.</b><span class="tag" style="--c:${UNIT[c.unit].color}">${esc(AP[c.ap].title)}</span><span class="pill ${st}">${st === 'good' ? 'Acierto' : st === 'bad' ? 'Fallo' : 'En blanco'}</span></div><h4>${esc(c.text)}</h4>
    <ul class="revopts">${c.opts.map((o, k) => `<li class="${o.ok ? 'right' : ''} ${it.sel === k && !o.ok ? 'wrong' : ''}"><span class="letter">${LETTERS[k]}</span>${esc(o.t)}${o.ok ? ' ✓' : ''}${it.sel === k ? ' ← tu respuesta' : ''}</li>`).join('')}</ul><p class="muted">💡 ${esc(c.expl)}</p></article>`; }).join('')}`;
  main.onclick = null; window.scrollTo(0, 0);
}
