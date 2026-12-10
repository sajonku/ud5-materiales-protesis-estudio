// Enrutador y arranque de la aplicación (hash routing: funciona en GitHub Pages sin 404 al recargar).
import { home, temario, repaso, chuleta, glosario, flashcards } from './views-study.js';
import { tests, fallos } from './views-quiz.js';
import { examenes } from './views-exam.js';
import { stats } from './views-stats.js';
import { getState, setTheme } from './store.js';
import { $, $$ } from './ui.js';

const ROUTES = {
  '': home, inicio: home, temario, tests, examenes, repaso, flashcards, chuleta, glosario, fallos, stats
};
const main = $('#main');
let cleanup = null;

function parse() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs = ''] = raw.split('?');
  const params = {}; qs.split('&').filter(Boolean).forEach(p => { const [k, v = ''] = p.split('='); params[k] = decodeURIComponent(v); });
  return { path: path.replace(/\/$/, ''), params };
}

function route() {
  if (cleanup) { try { cleanup(); } catch (e) { /* noop */ } cleanup = null; }
  main.onclick = main.onchange = main.oninput = null;
  const { path, params } = parse();
  const view = ROUTES[path] || home;
  main.classList.remove('fade'); void main.offsetWidth; main.classList.add('fade');
  main.removeAttribute('data-ready');
  try { cleanup = view(main, params) || null; } catch (err) { console.error(err); main.innerHTML = '<p class="empty">Ha ocurrido un error al cargar esta sección.</p>'; }
  $$('#nav a').forEach(a => { const on = a.getAttribute('href') === `#/${path}` || (path === '' && a.dataset.home); a.classList.toggle('on', !!on); a.toggleAttribute('aria-current', !!on); });
  $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false');
  if (!(params.ap)) window.scrollTo(0, 0);
  document.title = `${path ? path.charAt(0).toUpperCase() + path.slice(1) + ' · ' : ''}UD5 Materiales en prótesis`;
}

function applyTheme(t) { document.documentElement.dataset.theme = t; $('#theme').textContent = t === 'dark' ? '☀️' : '🌙'; $('#theme').setAttribute('aria-label', t === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'); }
applyTheme(getState().theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('#theme').addEventListener('click', () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(t); setTheme(t); });
$('#menu').addEventListener('click', () => { const o = $('#nav').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', String(o)); });
window.addEventListener('hashchange', route);
route();
