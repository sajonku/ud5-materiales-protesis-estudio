// Utilidades de interfaz.
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const LETTERS = ['A', 'B', 'C', 'D'];

export function bar(p, cls = '') {
  const v = Math.max(0, Math.min(100, p));
  return `<div class="bar ${cls}" role="progressbar" aria-valuenow="${Math.round(v)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${v}%"></i></div>`;
}
export function fmtDate(ts) { return new Date(ts).toLocaleString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
export function fmtTime(sec) { const m = Math.floor(sec / 60), s = sec % 60; return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; }

export function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

// Diálogo modal accesible. actions: [{id,label,primary}] -> devuelve el id pulsado (o null).
export function modal({ title, body, actions }) {
  return new Promise(resolve => {
    const ov = document.createElement('div'); ov.className = 'overlay';
    ov.innerHTML = `<div class="dialog" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h3>${esc(title)}</h3><div class="dbody">${body}</div><div class="dact">${actions.map(a => `<button class="btn ${a.primary ? 'primary' : ''}" data-id="${a.id}">${esc(a.label)}</button>`).join('')}</div></div>`;
    const done = v => { document.removeEventListener('keydown', key); ov.remove(); resolve(v); };
    const key = e => { if (e.key === 'Escape') done(null); };
    ov.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (b) done(b.dataset.id); else if (e.target === ov) done(null); });
    document.addEventListener('keydown', key);
    document.body.appendChild(ov);
    (ov.querySelector('.primary') || ov.querySelector('button')).focus();
  });
}
