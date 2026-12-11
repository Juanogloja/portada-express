'use strict';
/* Portada Express · Juano Labs · @diegx_xd_gl */
const $ = id => document.getElementById(id);
const lienzo = $('lienzo'), ctx = lienzo.getContext('2d');
const F = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
const SERIF = 'Georgia,"Times New Roman",serif';

const st = { w: 1080, h: 1350, tpl: 0, emoji: '🔥', foto: null, tam: 1, guia: false };
const EMOJIS = ['', '🔥', '✨', '💡', '🚀', '😱', '💸', '📈', '🎯', '❤️', '👀', '⚡'];

function grad(g, W, H, stops, ang = 135) {
  const a = ang * Math.PI / 180, cx = W / 2, cy = H / 2, r = Math.hypot(W, H) / 2;
  const gr = g.createLinearGradient(cx - Math.cos(a) * r, cy - Math.sin(a) * r, cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr;
}
function blob(g, x, y, r, c) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, 'transparent'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }

/* Cada plantilla: fondo, tipografía y colores. */
const PLANTILLAS = [
  { n: 'Neón', bg(g, W, H) { g.fillStyle = '#0b0614'; g.fillRect(0, 0, W, H); blob(g, W * .2, H * .2, W * .9, 'rgba(139,92,255,.75)'); blob(g, W * .9, H * .75, W * .9, 'rgba(255,61,129,.6)'); },
    font: '900', fam: F, color: '#ffffff', sub: '#e6dcff', tag: ['#ff3d81', '#fff'], align: 'left', up: true, glow: 'rgba(255,61,129,.8)' },
  { n: 'Atardecer', bg(g, W, H) { g.fillStyle = grad(g, W, H, ['#ff3d81', '#ffa53b', '#ffd76a'], 110); g.fillRect(0, 0, W, H); },
    font: '900', fam: F, color: '#1a0d12', sub: '#3a1820', tag: ['#1a0d12', '#ffd76a'], align: 'left', up: true },
  { n: 'Editorial', bg(g, W, H) { g.fillStyle = '#f3ede4'; g.fillRect(0, 0, W, H); g.fillStyle = '#d43f2a'; g.fillRect(0, 0, W, H * .012); },
    font: 'italic 400', fam: SERIF, color: '#1c1714', sub: '#5b4f45', tag: ['#d43f2a', '#f3ede4'], align: 'left', up: false },
  { n: 'Minimal', bg(g, W, H) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); },
    font: '800', fam: F, color: '#111111', sub: '#666666', tag: ['#111', '#fff'], align: 'center', up: false },
  { n: 'Brutal', bg(g, W, H) { g.fillStyle = '#e8ff3a'; g.fillRect(0, 0, W, H); g.strokeStyle = '#000'; g.lineWidth = W * .02; g.strokeRect(W * .04, W * .04, W - W * .08, H - W * .08); },
    font: '900', fam: F, color: '#000000', sub: '#000000', tag: ['#000', '#e8ff3a'], align: 'left', up: true, shadow: '#ff3d81' },
  { n: 'Océano', bg(g, W, H) { g.fillStyle = grad(g, W, H, ['#03203a', '#0a5c7a', '#2de2e6'], 75); g.fillRect(0, 0, W, H); blob(g, W * .8, H * .1, W * .6, 'rgba(255,255,255,.18)'); },
    font: '900', fam: F, color: '#ffffff', sub: '#c8f7ff', tag: ['#2de2e6', '#03203a'], align: 'center', up: true },
  { n: 'Y2K', bg(g, W, H) { g.fillStyle = '#ff9be3'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.35)';
      for (let i = 0; i < 26; i++) { const x = (i * 397) % W, y = (i * 613) % H, s = 18 + (i % 4) * 12; g.save(); g.translate(x, y); g.rotate(.4); g.fillRect(-s / 2, -2, s, 4); g.fillRect(-2, -s / 2, 4, s); g.restore(); } },
    font: '900', fam: F, color: '#2b0a3d', sub: '#4a1666', tag: ['#2b0a3d', '#ff9be3'], align: 'center', up: true, shadow: '#ffffff' },
  { n: 'Noche', bg(g, W, H) { g.fillStyle = grad(g, W, H, ['#000000', '#151020'], 90); g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.7)';
      for (let i = 0; i < 90; i++) { g.globalAlpha = (i % 5) / 6 + .1; g.fillRect((i * 733) % W, (i * 389) % H, 3, 3); } g.globalAlpha = 1; },
    font: '800', fam: F, color: '#ffffff', sub: '#a9a1c4', tag: ['#ffa53b', '#000'], align: 'left', up: false }
];

function lineas(g, text, maxW) {
  const out = [];
  for (const par of String(text).split('\n')) {
    let line = '';
    for (const w of par.split(/\s+/).filter(Boolean)) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
    if (line) out.push(line);
  }
  return out;
}

function dibujar(g, W, H, ti, prev) {
  const p = PLANTILLAS[ti];
  const titulo = $('titulo').value.trim() || 'Tu título aquí', sub = $('sub').value.trim(), tag = $('tag').value.trim(), user = $('usuario').value.trim();
  g.save(); g.clearRect(0, 0, W, H); p.bg(g, W, H);
  if (st.foto && !prev) {
    const im = st.foto, k = Math.max(W / im.width, H / im.height);
    g.drawImage(im, (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k);
    g.fillStyle = grad(g, W, H, ['rgba(0,0,0,.05)', 'rgba(0,0,0,.35)', 'rgba(0,0,0,.85)'], 90); g.fillRect(0, 0, W, H);
  }
  const conFoto = st.foto && !prev;
  const pad = W * .08, maxW = W - pad * 2, s = Math.min(W, H * .8) / 1080 * (prev ? 1 : st.tam);
  const x = p.align === 'center' ? W / 2 : pad;
  g.textAlign = p.align; g.textBaseline = 'alphabetic';
  // título: auto-ajuste
  let fs = 150 * s, ls;
  const txt = p.up ? titulo.toUpperCase() : titulo;
  for (; fs > 40 * s; fs -= 6 * s) { g.font = p.font + ' ' + fs + 'px ' + p.fam; ls = lineas(g, txt, maxW); if (ls.length * fs * .98 < H * .46) break; }
  const lh = fs * (p.fam === SERIF ? 1.05 : .98);
  const bloque = ls.length * lh + (sub ? 70 * s : 0);
  let y = conFoto || p.align === 'left' ? H - pad * 1.3 - bloque - (user ? 60 * s : 0) : (H - bloque) / 2 + fs * .2;
  if (H > W * 1.5) y = Math.min(y, H * .62 - bloque / 2);
  // etiqueta
  if (tag) {
    g.font = '800 ' + 34 * s + 'px ' + F;
    const tw = g.measureText(tag.toUpperCase()).width + 44 * s, th = 64 * s;
    const tx = p.align === 'center' ? W / 2 - tw / 2 : pad, ty = y - fs - th - 10 * s;
    g.fillStyle = conFoto ? '#ffffff' : p.tag[0]; JL.rr(g, tx, ty, tw, th, th / 2); g.fill();
    g.fillStyle = conFoto ? '#000' : p.tag[1]; g.textAlign = 'center'; g.fillText(tag.toUpperCase(), tx + tw / 2, ty + th * .66);
    g.textAlign = p.align;
  }
  // emoji
  if (st.emoji) {
    g.font = 200 * s + 'px ' + F;
    if (p.align === 'center') g.fillText(st.emoji, W / 2, Math.max(260 * s, y - fs - 140 * s));
    else { g.save(); g.translate(W - pad - 90 * s, pad + 190 * s); g.rotate(.18); g.textAlign = 'center'; g.fillText(st.emoji, 0, 0); g.restore(); }
  }
  g.font = p.font + ' ' + fs + 'px ' + p.fam;
  if (p.glow && !conFoto) { g.shadowColor = p.glow; g.shadowBlur = 50 * s; }
  ls.forEach((l, i) => {
    if (p.shadow && !conFoto) { g.fillStyle = p.shadow; g.fillText(l, x + 8 * s, y + i * lh + 8 * s); }
    g.fillStyle = conFoto ? '#ffffff' : p.color; g.fillText(l, x, y + i * lh);
  });
  g.shadowBlur = 0;
  if (sub) { g.font = '600 ' + 44 * s + 'px ' + F; g.fillStyle = conFoto ? 'rgba(255,255,255,.88)' : p.sub; lineas(g, sub, maxW).slice(0, 2).forEach((l, i) => g.fillText(l, x, y + ls.length * lh + 20 * s + i * 54 * s)); }
  if (user) { g.font = '700 ' + 34 * s + 'px ' + F; g.fillStyle = conFoto ? 'rgba(255,255,255,.8)' : p.sub; g.textAlign = p.align === 'center' ? 'center' : 'left'; g.fillText(user, p.align === 'center' ? W / 2 : pad, H - pad * .7); }
  g.restore();
  if (st.guia && !prev && H > W) {
    const gh = W * 4 / 3, gy = (H - gh) / 2;
    g.save(); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, W, gy); g.fillRect(0, gy + gh, W, H - gy - gh);
    g.setLineDash([16, 12]); g.lineWidth = 4; g.strokeStyle = '#fff'; g.strokeRect(2, gy, W - 4, gh); g.restore();
  }
}

function pintar() {
  if (lienzo.width !== st.w) lienzo.width = st.w;
  if (lienzo.height !== st.h) lienzo.height = st.h;
  dibujar(ctx, st.w, st.h, st.tpl, false);
}

/* plantillas con miniatura */
$('plantillas').replaceChildren(...PLANTILLAS.map((p, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', String(i === 0)); b.setAttribute('aria-label', 'Plantilla ' + p.n);
  const c = document.createElement('canvas'); c.width = 216; c.height = 270; b.append(c);
  const s = document.createElement('span'); s.textContent = p.n; b.append(s);
  b.onclick = () => { st.tpl = i; marcar($('plantillas'), b); pintar(); };
  return b;
}));
function minis() { [...$('plantillas').children].forEach((b, i) => { const c = b.querySelector('canvas'), g = c.getContext('2d'); g.save(); g.scale(.2, .2); dibujar(g, 1080, 1350, i, true); g.restore(); }); }
function marcar(grupo, act) { grupo.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === act))); }

$('emojis').replaceChildren(...EMOJIS.map(e => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = e || '∅'; b.setAttribute('aria-label', e ? 'Sticker ' + e : 'Sin sticker');
  b.setAttribute('aria-pressed', String(e === st.emoji)); b.onclick = () => { st.emoji = e; marcar($('emojis'), b); pintar(); minis(); }; return b;
}));
$('formatos').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.w = +b.dataset.w; st.h = +b.dataset.h; marcar($('formatos'), b); pintar(); });
['titulo', 'sub', 'tag', 'usuario'].forEach(id => $(id).addEventListener('input', () => { pintar(); clearTimeout(minis.t); minis.t = setTimeout(minis, 250); }));
$('tam').oninput = e => { st.tam = e.target.value / 100; pintar(); };
$('guia').onchange = e => { st.guia = e.target.checked; pintar(); };
$('foto').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const u = URL.createObjectURL(f), im = new Image();
  im.onload = () => { st.foto = im; $('quitarFoto').hidden = false; pintar(); };
  im.src = u;
};
$('quitarFoto').onclick = () => { st.foto = null; $('quitarFoto').hidden = true; $('foto').value = ''; pintar(); };

const IDEAS = [
  ['5 apps gratis que parecen ilegales', 'La #4 te ahorra horas', 'TECNOLOGÍA', '🚀'],
  ['Así gané mis primeros $100 online', 'Sin invertir nada', 'HISTORIA REAL', '💸'],
  ['Nadie te dice esto sobre el gym', 'Guárdalo para mañana', 'FITNESS', '⚡'],
  ['Receta de 5 minutos que cambió mi vida', 'Solo 3 ingredientes', 'COMIDA', '❤️'],
  ['Deja de hacer esto en tus fotos', 'Error #1 de principiantes', 'FOTOGRAFÍA', '😱'],
  ['Mi rutina para estudiar 4h sin distraerme', 'Método probado', 'PRODUCTIVIDAD', '🎯']
];
$('random').onclick = () => {
  const [t, s, g, e] = IDEAS[(Math.random() * IDEAS.length) | 0];
  $('titulo').value = t; $('sub').value = s; $('tag').value = g; st.emoji = e;
  st.tpl = (Math.random() * PLANTILLAS.length) | 0;
  marcar($('plantillas'), $('plantillas').children[st.tpl]);
  marcar($('emojis'), [...$('emojis').children].find(b => b.textContent === e));
  pintar(); minis();
};

function exportar() { const g0 = st.guia; st.guia = false; const c = document.createElement('canvas'); c.width = st.w; c.height = st.h; dibujar(c.getContext('2d'), st.w, st.h, st.tpl, false); st.guia = g0; return c; }
$('descargar').onclick = () => { JL.download(exportar(), 'portada-' + st.w + 'x' + st.h + '.png'); JL.confetti(60); };
$('compartir').onclick = () => JL.shareImage(exportar(), 'portada.png', 'Hecha con Portada Express');

pintar(); minis();
