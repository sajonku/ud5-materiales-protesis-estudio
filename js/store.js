// Persistencia en localStorage. Los datos son locales a cada navegador/dispositivo (no hay backend).
const KEY = 'ud5-materiales-protesis-v1';
const def = () => ({ v: 1, studied: {}, tests: [], exams: [], wrong: {}, answers: {}, cards: {}, theme: null, examMin: 30, activeExam: null, created: Date.now() });

function load() {
  try { const r = localStorage.getItem(KEY); if (r) return { ...def(), ...JSON.parse(r) }; } catch (e) { /* almacenamiento no disponible */ }
  return def();
}
let state = load();
export const getState = () => state;
const listeners = [];
export const onChange = fn => listeners.push(fn);
export function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignorar */ } listeners.forEach(f => f()); }
export function resetAll() { state = def(); save(); }
export function importState(obj) {
  if (!obj || typeof obj !== 'object' || obj.v !== 1) throw new Error('Archivo no válido');
  state = { ...def(), ...obj }; save();
}

export function toggleStudied(key) { if (state.studied[key]) delete state.studied[key]; else state.studied[key] = Date.now(); save(); return !!state.studied[key]; }

export function recordAnswer(q, selIdx, ok) {
  const a = state.answers[q.id] || (state.answers[q.id] = { ok: 0, ko: 0 });
  if (ok) a.ok++; else a.ko++;
  if (!ok) {
    const prev = state.wrong[q.id];
    state.wrong[q.id] = { sel: q.opts[selIdx].t, correct: q.correct, count: (prev ? prev.count : 0) + 1, resolved: false, last: Date.now() };
  }
  save();
}
export function resolveWrong(id, v = true) { if (state.wrong[id]) { state.wrong[id].resolved = v; if (v) state.wrong[id].solvedAt = Date.now(); save(); } }
export function addTest(rec) { state.tests.push(rec); save(); }
export function addExam(rec) { state.exams.push(rec); save(); }
export function setCard(id, status) { state.cards[id] = { s: status, t: Date.now() }; save(); }
export function setTheme(t) { state.theme = t; save(); }
export function setActiveExam(e) { state.activeExam = e; save(); }
export function setExamMin(m) { state.examMin = m; save(); }
