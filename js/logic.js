// Lógica de negocio: ensamblado del banco de preguntas, modelos de examen y utilidades.
import { RAW } from './data/questions.js';
import { UNITS } from './data/syllabus.js';

export const LEVELS = [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5];
export const LEVEL_NAME = { 1: 'Básica', 2: 'Intermedia', 3: 'Diferenciar', 4: 'Práctica', 5: 'Trampa' };

export const APARTADOS = [];           // [{id,title,unit,subs}]
export const AP = {};                  // id -> apartado
export const UNIT = {};                // id -> unidad
for (const u of UNITS) {
  UNIT[u.id] = u;
  for (const a of u.apartados) { const o = { ...a, unit: u.id }; APARTADOS.push(o); AP[a.id] = o; }
}

export function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function shuffle(arr, r = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

export const QUESTIONS = [];
export const BY_ID = {};
for (const ap of Object.keys(RAW)) {
  RAW[ap].forEach((row, i) => {
    const [text, correct, d1, d2, d3, expl] = row;
    const id = `${ap}-${String(i + 1).padStart(2, '0')}`;
    const opts = shuffle([{ t: correct, ok: true }, { t: d1 }, { t: d2 }, { t: d3 }], rng(hashStr(id)))
      .map(o => ({ t: o.t, ok: !!o.ok }));
    const q = { id, ap, unit: AP[ap].unit, idx: i, level: LEVELS[i] || 2, text, opts, correct, expl };
    QUESTIONS.push(q); BY_ID[id] = q;
  });
}

export const MODELS = [
  { id: 'm1', name: 'Modelo 1 · Fundamentos', desc: 'Definiciones y comprensión de conceptos (niveles básico e intermedio).', idx: [0, 1, 2, 3] },
  { id: 'm2', name: 'Modelo 2 · Relacionar y diferenciar', desc: 'Conceptos parecidos entre sí y preguntas trampa.', idx: [6, 7, 8, 12] },
  { id: 'm3', name: 'Modelo 3 · Aplicación práctica', desc: 'Casos prácticos, situaciones de laboratorio y errores habituales.', idx: [9, 10, 11, 13] }
];
export const EXAM_SIZE = 30;

// Modelo fijo: mismas preguntas siempre, distintas entre modelos; orden mezclado en cada intento.
export function modelQuestionIds(modelId) {
  const m = MODELS.find(x => x.id === modelId);
  const per = APARTADOS.map(a => m.idx.map(i => `${a.id}-${String(i + 1).padStart(2, '0')}`).filter(id => BY_ID[id]));
  let total = per.reduce((s, l) => s + l.length, 0);
  for (let k = per.length - 1; total > EXAM_SIZE && k >= 0; k = (k - 1 + per.length) % per.length) { if (per[k].length > 3) { per[k].pop(); total--; } }
  return per.flat();
}

// Examen aleatorio: reparto equilibrado entre apartados y sin repetir preguntas.
export function randomExamIds(n = EXAM_SIZE) {
  const pools = APARTADOS.map(a => shuffle(QUESTIONS.filter(q => q.ap === a.id)));
  const out = []; let k = 0;
  const order = shuffle(pools.map((_, i) => i));
  while (out.length < n && pools.some(p => p.length)) {
    const p = pools[order[k % order.length]]; k++;
    if (p.length) out.push(p.pop().id);
  }
  return out;
}

export function scopeIds(scope) {
  if (scope === 'all') return QUESTIONS.map(q => q.id);
  const [t, v] = scope.split(':');
  if (t === 'u') return QUESTIONS.filter(q => q.unit === v).map(q => q.id);
  if (t === 'a') return QUESTIONS.filter(q => q.ap === v).map(q => q.id);
  return [];
}
export function scopeTitle(scope) {
  if (scope === 'all') return 'Todo el temario';
  const [t, v] = scope.split(':');
  return t === 'u' ? `Unidad: ${UNIT[v].title}` : `Apartado: ${AP[v].title}`;
}

export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const grade10 = (ok, total) => (total ? Math.round((ok / total) * 1000) / 100 : 0);
