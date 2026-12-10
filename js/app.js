// Enrutador y arranque (hash routing: funciona en GitHub Pages sin 404 al recargar).
// Estructura igual a la web de referencia: Temario · Tests por Puntos · Exámenes · Repaso Express (flashcards, chuleta, glosario) · Mis Fallos.
import { temario, repaso, chuleta, glosario, flashcards } from './views-study.js';
import { tests, fallos } from './views-quiz.js';
import { examenes } from './views-exam.js';
import { stats } from './views-stats.js';
import { getState, setTheme, onChange } from './store.js';
import { QUESTIONS } from './logic.js';
import { $, $$ } from './ui.js';

const ROUTES = { '': temario, temario, tests, examenes, repaso, flashcards, chuleta, glosario, fallos, stats };
const GROUP = { '': 'temario', flashcards: 'repaso', chuleta: 'repaso', glosario: 'repaso', stats: 'fallos' };
const main = $('#main');
let cleanup = null;

function parse() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs = ''] = raw.split('?');
  const params = {}; qs.split('&').filter(Boolean).forEach(p => { const [k, v = ''] = p.split('='); params[k] = decodeURIComponent(v); });
  return { path: path.replace(/\/$/, ''), params };
}

export function updateMastered() {
  const st = getState();
  const n = QUESTIONS.filter(q => st.answers[q.id] && st.answers[q.id].ok > 0 && !(st.wrong[q.id] && !st.wrong[q.id].resolved)).length;
  $('#mastered').textContent = `${n}/${QUESTIONS.length}`;
}

function route() {
  if (cleanup) { try { cleanup(); } catch (e) { /* noop */ } cleanup = null; }
  main.onclick = main.onchange = main.oninput = null;
  const { path, params } = parse();
  const view = ROUTES[path] || temario;
  main.classList.remove('fade'); void main.offsetWidth; main.classList.add('fade');
  main.removeAttribute('data-ready');
  try { cleanup = view(main, params) || null; } catch (err) { console.error(err); main.innerHTML = '<p class="empty">Ha ocurrido un error al cargar esta sección.</p>'; }
  const g = GROUP[path] || path;
  $$('#nav a').forEach(a => { const on = a.dataset.r === g; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false');
  if (!params.ap) window.scrollTo(0, 0);
  updateMastered();
  document.title = `${path ? path.charAt(0).toUpperCase() + path.slice(1) + ' · ' : ''}UD5 Materiales en prótesis`;
}

function applyTheme(t) { document.documentElement.dataset.theme = t; $('#theme').textContent = t === 'dark' ? '☀️' : '🌙'; }
applyTheme(getState().theme || 'dark');
$('#theme').addEventListener('click', () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(t); setTheme(t); });
$('#menu').addEventListener('click', () => { const o = $('#nav').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', String(o)); });
onChange(updateMastered);
window.addEventListener('hashchange', route);
route();
