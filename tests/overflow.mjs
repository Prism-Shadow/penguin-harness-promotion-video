// usage: node tests/overflow.mjs <zh|en> [step=0.5] [from] [to]
// Measures real boxes in the built film (build/<lang>) every <step> seconds and lists what sticks out:
//   out    text or an icon that leaves the panel it sits in (the nearest ancestor with a background or a border)
//   frame  text that leaves the 1920 x 1080 frame or enters the subtitle band
//   text   two texts on top of each other in one panel
// Every line is one place with the first and last time it was seen. Motion between scenes shows up too, so read the
// times: a place seen once or twice is usually something on its way in or out; one that stays is a mistake.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [lang = 'zh', step = '0.5', from = '0', to = ''] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, '..');
const { openFilm } = await import(pathToFileURL(path.join(root, 'third_party/huashu-motion/cli/lib/capture.js')).href);
const film = await openFilm(path.join(root, 'build', lang, 'index.html'), { video: 'seek', lenient: true });

const probe = () => {
  const film = document.querySelector('#film'), sub = document.querySelector('#sub');
  const shown = new Map(), alpha = (e) => { if (!e || e === document.documentElement) return 1; if (!shown.has(e)) { const c = getComputedStyle(e); shown.set(e, c.display === 'none' || c.visibility === 'hidden' ? 0 : c.opacity * alpha(e.parentElement)); } return shown.get(e); };
  const boxed = (e) => { const c = getComputedStyle(e); return c.backgroundColor !== 'rgba(0, 0, 0, 0)' && c.backgroundColor !== 'transparent' || parseFloat(c.borderTopWidth) > 0 && c.borderTopColor !== 'rgba(0, 0, 0, 0)'; };
  const name = (e) => { let s = ''; for (let x = e; x && x !== film && !s.includes('#'); x = x.parentElement) s = (x.id ? '#' + x.id : '.' + (typeof x.className === 'string' && x.className ? x.className.split(' ')[0] : x.tagName.toLowerCase())) + (s ? ' ' + s : ''); return s; };
  const panel = (e) => { while (e && e !== film && !(boxed(e) && !e.classList.contains('scene'))) e = e.parentElement; return e === film ? null : e; };
  const found = [], texts = [];
  const w = document.createTreeWalker(film, NodeFilter.SHOW_TEXT);
  const items = [];
  while (w.nextNode()) {
    const n = w.currentNode, p = n.parentElement;
    if (!n.nodeValue.trim() || sub.contains(n) || p.closest('svg') || alpha(p) < 0.6) continue;
    const r = document.createRange(), what = n.nodeValue.trim().replace(/\s+/g, ' ').slice(0, 24); r.selectNodeContents(n);
    for (const b of r.getClientRects()) if (b.width > 1) { items.push([p, b, what]); texts.push([p, b, what, panel(p)]); }
  }
  film.querySelectorAll('.icon, svg.g, .chip, .pill').forEach((e) => { if (alpha(e) >= 0.6) { const b = e.getBoundingClientRect(); if (b.width > 1) items.push([e.parentElement, b, name(e)]); } });
  for (const [p, b, what] of items) {
    const box = panel(p); if (!box) continue;
    const c = box.getBoundingClientRect(), d = Math.max(c.left - b.left, b.right - c.right, (c.top - b.top) - b.height * 0.2, (b.bottom - c.bottom) - b.height * 0.2);
    if (d > 1.5) found.push([`out    ${name(box)} < ${what}`, Math.round(d)]);
  }
  for (const [p, b, what] of texts) {
    const d = Math.max(-b.left, b.right - 1920, -b.top, b.bottom - 925);
    if (d > 0) found.push([`frame  ${name(p)} "${what}"`, Math.round(d)]);
  }
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const [p, a, x, u] = texts[i], [q, b, y, v0] = texts[j];
    if (u !== v0) continue;   // windows may lie on top of each other, text inside one may not
    const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top), v = Math.min(a.right, b.right) - Math.max(a.left, b.left);
    if (h > Math.min(a.height, b.height) * 0.35 && v > 3) found.push([`text   ${name(p)} "${x}" / ${name(q)} "${y}"`, Math.round(v)]);
  }
  return found;
};

const seen = new Map(), end = Number(to) || film.info.duration || (await film.evaluate('window.NARRATION?.duration || 160'));
for (let t = Number(from); t < end; t += Number(step)) {
  await film.seek(t);
  for (const [k, d] of await film.evaluate(`(${probe})()`)) { const s = seen.get(k) || { a: t, n: 0, d: 0 }; s.z = t; s.n++; s.d = Math.max(s.d, d); seen.set(k, s); }
}
await film.close();
for (const [k, s] of [...seen].sort((x, y) => x[1].a - y[1].a)) console.log(`${s.a.toFixed(1)}–${s.z.toFixed(1)}s x${s.n} ${s.d}px  ${k}`);
console.log(`${seen.size} places`);
