'use strict';
const by = id => document.getElementById(id);
const canvas = by('poster');
const ctx = canvas.getContext('2d');
const colors = {
  violet: { a:'#241350', b:'#5937a0', ink:'#fff8ed', accent:'#ffd378', soft:'#e8dbf5' },
  radio:  { a:'#10111a', b:'#272734', ink:'#fff6eb', accent:'#ff9144', soft:'#ffd9bc' },
  aqua:   { a:'#071d31', b:'#114d62', ink:'#f2ffff', accent:'#75efd8', soft:'#bdedea' },
  paper:  { a:'#fff6e7', b:'#ead8c4', ink:'#251925', accent:'#962e43', soft:'#543444' }
};
const font = (weight, size) => weight + ' ' + size + 'px system-ui, sans-serif';
const titleText = () => by('title').value.trim() || 'Tu título';
function polygon(points, style) {
  ctx.fillStyle = style; ctx.beginPath(); ctx.moveTo(points[0][0], points[0][1]);
  for (const [x,y] of points.slice(1)) ctx.lineTo(x,y);
  ctx.closePath(); ctx.fill();
}
function wrap(text, maxWidth) {
  const lines = [];
  for (const paragraph of text.split(/\r?\n/)) {
    let line = '';
    for (const word of paragraph.trim().split(/\s+/).filter(Boolean)) {
      const next = line ? line + ' ' + word : word;
      if (ctx.measureText(next).width <= maxWidth) { line = next; continue; }
      if (line) { lines.push(line); line = ''; }
      for (const ch of word) {
        if (line && ctx.measureText(line + ch).width > maxWidth) { lines.push(line); line = ''; }
        line += ch;
      }
    }
    lines.push(line);
  }
  return lines;
}
function draw() {
  const p = colors[by('palette').value] || colors.violet;
  const title = titleText();
  const subtitle = by('subtitle').value.trim();
  const gradient = ctx.createLinearGradient(0, 0, 1050, 1250);
  gradient.addColorStop(0, p.a); gradient.addColorStop(1, p.b);
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 1080, 1350);
  ctx.globalAlpha = .23;
  polygon([[765,0],[1080,0],[1080,570],[465,180]], p.accent);
  ctx.globalAlpha = .09;
  polygon([[0,1100],[1080,875],[1080,1350],[0,1350]], p.ink);
  ctx.globalAlpha = .35;
  ctx.lineWidth = 2; ctx.strokeStyle = p.accent;
  for (let i=0;i<6;i++) {ctx.beginPath();ctx.ellipse(987,1040,305+i*29,190+i*21,-.72,0,Math.PI*2);ctx.stroke();}
  ctx.globalAlpha = 1;
  ctx.fillStyle = p.accent; ctx.fillRect(86, 134, 125, 12);
  ctx.strokeStyle = p.accent; ctx.strokeRect(86, 83, 43, 29);
  ctx.textBaseline = 'alphabetic';
  const normalized = title.replace(/\n{2,}/g,'\n').replace(/\s+$/,'').toLocaleUpperCase('es');
  let size = 148, lines;
  while (size >= 24) {
    ctx.font = font(900, size);
    lines = wrap(normalized, 910);
    if (lines.length * size * 1.03 <= 650) break;
    size -= 3;
  }
  if (lines.length * size * 1.03 > 650) {
    ctx.font = font(900, 22);
    size = 22;
    lines = wrap(normalized.replace(/\s+/g, ' '), 910);
  }
  ctx.fillStyle = p.ink;
  const titleHeight = (lines.length - 1) * size * 1.03 + size;
  const first = 318 + Math.max(0,(650 - titleHeight)*.27) + size*.75;
  lines.forEach((line,i) => ctx.fillText(line, 83, first + i * size * 1.03));
  const bottom = first + (lines.length - 1) * size * 1.03;
  ctx.fillStyle = p.accent; ctx.fillRect(86, bottom + 57, 92, 7);
  if (subtitle) {
    ctx.font = font(600, 42); ctx.fillStyle = p.soft;
    wrap(subtitle, 880).forEach((line,i) => ctx.fillText(line, 86, bottom + 124 + i * 48));
  }
  ctx.fillStyle = p.accent; ctx.fillRect(86, 1238, 908, 5);
  canvas.setAttribute('aria-label', 'Portada: ' + title + (subtitle ? '. ' + subtitle : ''));
}
['title','subtitle','palette'].forEach(id => by(id).addEventListener('input', draw));
by('download').addEventListener('click', () => {
  canvas.toBlob(blob => {
    if (!blob) { by('status').textContent = 'No se pudo crear el PNG.'; return; }
    const link = document.createElement('a'), url = URL.createObjectURL(blob);
    const name = titleText().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60);
    link.href = url; link.download = (name || 'portada') + '.png'; document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    by('status').textContent = 'PNG de 1080 × 1350 descargado.';
  }, 'image/png');
});
draw();
