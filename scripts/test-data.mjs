// Comprobaciones de integridad del banco de preguntas y de los exámenes. Uso: npm test
import assert from 'node:assert/strict';
import { QUESTIONS, BY_ID, APARTADOS, MODELS, EXAM_SIZE, modelQuestionIds, randomExamIds, grade10, pct } from '../js/logic.js';
import { GLOSSARY } from '../js/data/glossary.js';
import { COMPARE } from '../js/data/compare.js';

let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

for (const a of APARTADOS) ok(QUESTIONS.filter(q => q.ap === a.id).length >= 15, `${a.id} tiene al menos 15 preguntas`);
for (const q of QUESTIONS) {
  ok(q.opts.length === 4, `${q.id} 4 opciones`);
  ok(q.opts.filter(o => o.ok).length === 1, `${q.id} una sola correcta`);
  ok(new Set(q.opts.map(o => o.t)).size === 4, `${q.id} opciones distintas`);
  ok(q.expl && q.expl.length > 20, `${q.id} explicación`);
}
const texts = QUESTIONS.map(q => q.text); ok(new Set(texts).size === texts.length, 'enunciados únicos');
const dist = [0, 0, 0, 0]; QUESTIONS.forEach(q => dist[q.opts.findIndex(o => o.ok)]++);
console.log('Posición de la correcta A/B/C/D:', dist.join('/'));
ok(Math.max(...dist) < QUESTIONS.length * 0.4, 'posiciones equilibradas');

const sets = MODELS.map(m => modelQuestionIds(m.id));
sets.forEach((s, i) => { ok(s.length === EXAM_SIZE, `modelo ${i + 1} tiene ${EXAM_SIZE}`); ok(new Set(s).size === s.length, `modelo ${i + 1} sin repetidas`); s.forEach(id => ok(BY_ID[id], id)); });
for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) ok(!sets[i].some(id => sets[j].includes(id)), `modelos ${i + 1} y ${j + 1} no comparten preguntas`);
for (let k = 0; k < 200; k++) { const r = randomExamIds(); ok(r.length === EXAM_SIZE && new Set(r).size === EXAM_SIZE, 'aleatorio sin repetidas'); }
const cover = new Set(); for (let k = 0; k < 50; k++) randomExamIds().forEach(id => cover.add(BY_ID[id].ap));
ok(cover.size === APARTADOS.length, 'aleatorio cubre todos los apartados');
ok(grade10(30, 30) === 10 && grade10(15, 30) === 5 && grade10(0, 30) === 0 && grade10(23, 30) === 7.67, 'nota sobre 10');
ok(pct(1, 3) === 33, 'porcentaje');
ok(GLOSSARY.length >= 60 && COMPARE.length >= 15, 'glosario y chuleta');
console.log(`OK: ${n} comprobaciones · ${QUESTIONS.length} preguntas · ${GLOSSARY.length} términos · ${COMPARE.length} comparativas`);
