// The three v10 teasers, one per question (TEASER = manage | tune | customise), each its own 18-second film:
// the shared spoken hook (hook.js), the teaser's question and its answer (manage.js, tune.js, customise.js), then
// "This is PenguinHarness" and the end card (here). One draw(t) sets every style from the time alone, so any frame can
// be rendered on its own.
//
// The rules all three keep: one shot at a time (a shot fades out to the bare stage at its cut and the next fades in only
// then); the picture comes first, whole from its cut, and the voice's subject is marked by a blue edge (--hlo), never
// by dimming the rest; things arrive on their cue only where arriving is the content (the wave of Harnesses, the agents
// piling up, the version bars, a wish turning into an app). Every movement eases in and out without overshoot, and the
// camera's slow push is the shot's arrival, after which it rests. Everything but fills and light stays inside SAFE,
// also in motion and under the push. Tiles come in four sizes only: 64, 96, 144 and 208 px.
//
// Timing follows the voice: lines.js (written by scripts/teaser.sh) gives each line of this teaser, hook, q (the
// question), a (the answer) and name, its start, its length and the shares of it where its later clauses begin.

// ---------- the toolkit every part uses ----------
window.TeaserKit = function (EN, LIGHT) {
  const SAFE = { l: 120, r: 1800, t: 90, b: 990 }, SIZE = { s: 64, m: 96, l: 144, xl: 208 };
  const L = (zh, en) => (EN ? en : zh);
  const clamp = (v) => Math.max(0, Math.min(1, v)), lerp = (a, b, u) => a + (b - a) * u;
  const inOut = (u) => u * u * u * (u * (u * 6 - 15) + 10);
  const out3 = (u) => 1 - (1 - u) ** 3;                              // arrivals: eased out, no overshoot
  const at = (t, a, d, e = inOut) => e(clamp((t - a) / d));
  const mixc = (a, b, u) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], u)))})`;
  // the colours the scene sets itself, per theme (the rest are tokens in index.html): text, its faint grey, red, blue
  const P = LIGHT
    ? { ink: [37, 41, 49], muted: [108, 111, 116], red: [214, 54, 59], blue: [47, 110, 246], lit: [13, 88, 236], glow: [47, 110, 246, 0.05, 0.08] }
    : { ink: [235, 238, 245], muted: [150, 156, 170], red: [255, 98, 98], blue: [92, 150, 255], lit: [138, 180, 255], glow: [47, 123, 255, 0.18, 0.12] };
  // the muted accents of the custom Harnesses; on white they need more depth to read
  const ACCENT = LIGHT ? ['#55708c', '#5f7a45', '#93664c', '#76598a', '#457d80', '#86733a', '#8a5f70', '#5c679c']
    : ['#8fa3b8', '#98ad7e', '#c09a82', '#a891b3', '#7fadb0', '#bfae7a', '#b5929f', '#94a0c8'];
  // PenguinHarness's own line icons (src/glyphs.js)
  const GL = window.GLYPHS || {};
  const ic = (name, px) => `<svg class="ic" viewBox="0 0 24 24"${px ? ` style="width:${px}px;height:${px}px"` : ''}><path d="${GL[name] || ''}"/></svg>`;
  const core = `<span class="core">${ic('sparkle')}</span>`;
  const tile = (name, s = SIZE.m, { cls = '', id = '', style = '', withCore = false } = {}) =>
    `<div class="tile ${cls}"${id ? ` id="${id}"` : ''} style="--s:${s}px;${style}">${ic(name)}${withCore ? core : ''}</div>`;
  const LOGO = 'assets/brand/penguin-logo.svg';
  const logo = (px) => `<img class="logo" src="${LOGO}" alt="" style="width:${px}px;height:${px}px">`;
  const OCTO = `<svg viewBox="0 0 24 24" class="octo"><path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56C20.21 21.38 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/></svg>`;
  // CSS that places a box by its middle
  const box = (x, y, w, h) => `left:${(x - w / 2).toFixed(1)}px;top:${(y - h / 2).toFixed(1)}px;width:${w}px;height:${h}px`;
  // move an element from where the stylesheet put it: offset, scale, turn, opacity, blur
  const mv = (el, { x = 0, y = 0, s = 1, r = 0, o = 1, blur = 0 } = {}) => {
    if (o <= 0.002) { if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden'; return; }
    if (el.style.visibility !== 'visible') el.style.visibility = 'visible';
    el.style.opacity = Math.min(1, o).toFixed(3);
    el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${s.toFixed(4)})`;
    el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
  };
  const hl = (el, v) => el.style.setProperty('--hlo', clamp(v).toFixed(3));
  // the mark the voice puts on a part: on over 0.35 s from a, off over 0.4 s from b
  const lit = (t, a, b = Infinity) => at(t, a, 0.35) * (1 - at(t, b, 0.4));
  // text typed between t0 and t1, a character at a time; the caret shows only while it types
  const typed = (el, caret, text, t0, t1, t) => {
    const cs = [...text], n = Math.round(cs.length * clamp((t - t0) / (t1 - t0))), s = cs.slice(0, n).join('');
    if (el.textContent !== s) el.textContent = s;
    if (caret) caret.style.opacity = t >= t0 - 0.2 && t < t1 + 0.15 ? '1' : '0';
  };
  const money = (cur, v) => cur + Math.round(v).toLocaleString('en-US');
  // a question for its card: each full-width question mark (U+FF1F) in a span that centres it in its em (index.html, .fq)
  const q = (s) => s.replace(/？/g, '<span class="fq">？</span>');
  return { q, SAFE, SIZE, L, clamp, lerp, inOut, out3, at, mixc, P, ACCENT, GL, ic, core, tile, LOGO, logo, OCTO, box, mv, hl, lit, typed, money };
};

window.TEASER_PARTS = window.TEASER_PARTS || {};

// ---------- one teaser: the hook, its question and answer, the name and the end card ----------
window.TeaserScene = function (world, lockup, { EN, LIGHT, TEASER, LINES, DUR }) {
  const K = TeaserKit(EN, LIGHT), { SIZE, clamp, lerp, at, out3, P } = K;
  const OUT = 0.3, IN = 0.45;                                        // a shot fades out at its cut; the next fades in after it
  // the lines of this teaser: S its start, E its end, F a share of the way through, M where its clause i + 1 begins
  const S = (k) => LINES[k].at, E = (k) => LINES[k].at + LINES[k].dur, F = (k, u) => LINES[k].at + LINES[k].dur * u, M = (k, i) => F(k, LINES[k].marks[i]);
  // the cuts: the wave gives way just after the hook's second clause begins; the question and the answer each start just before
  // their line; the answer gives way just before "This is PenguinHarness". No cut falls inside the line before it
  const C1 = M('hook', 0) + 0.15, C2 = Math.max(S('q') - 0.4, E('hook') + 0.1), C3 = Math.max(S('a') - 0.4, E('q') + 0.1), C4 = Math.max(S('name') - 0.55, E('a') + 0.1);
  const HIT = C4 + OUT + IN, RISE = HIT + 1.2, LAND = HIT + 1.8;     // the mark lands; it rises to the end card, which is whole at LAND
  const X = { S, E, F, M, OUT, IN, hookA: [0, C1], hookB: [C1 + OUT, C2], q: [C2 + OUT, C3], a: [C3 + OUT, C4] };

  world.innerHTML = '';
  const hook = TEASER_PARTS.hook(K, X), part = TEASER_PARTS[TEASER](K, X);
  const parts = [hook, part];
  const SHOTS = parts.flatMap((p) => p.shots);
  SHOTS.forEach((s) => world.appendChild(s.el));

  // ---- a shot: fades in from the bare stage, the camera arrives with a slow push about its focus and rests; at its cut
  // it fades out with a slight further push and blur ----
  const shotFx = (s, t) => {
    const end = s.cut + OUT;
    // off screen it is not drawn at all (a hidden parent would not hide the children the parts make visible)
    if (t < s.from || t >= end) { if (s.el.style.display !== 'none') s.el.style.display = 'none'; return false; }
    const a = at(t, s.from, IN), o = at(t, s.cut, OUT);
    const k = 1 + (s.push ?? 0.012) * at(t, s.from, 1.8) + 0.01 * o;
    if (s.el.style.display !== 'block') s.el.style.display = 'block';
    s.el.style.transformOrigin = `${s.focus[0]}px ${s.focus[1]}px`;
    s.el.style.transform = `scale(${k.toFixed(5)})`;
    s.el.style.opacity = (a * (1 - o)).toFixed(3);
    s.el.style.filter = o > 0.01 ? `blur(${(3 * o).toFixed(2)}px)` : 'none';
    return true;
  };

  // ---- the grain: one fixed noise tile, the same in every frame ----
  const grain = document.getElementById('grain');
  if (grain) {
    const n = document.createElement('canvas'); n.width = n.height = 256; const g = n.getContext('2d'), img = g.createImageData(256, 256);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < img.data.length; i += 4) { const v = 255 * rnd(); img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    g.putImageData(img, 0, 0); grain.style.backgroundImage = `url(${n.toDataURL()})`;
  }
  const key = document.getElementById('key');
  const nameEl = lockup.querySelector('#name'), sheen = lockup.querySelector('#sheen');
  const claim = document.getElementById('claim'), repo = document.getElementById('repo');
  const wide = () => lockup.offsetWidth || 1350;
  const MID = [960, 540], END = [960, EN ? 380 : 400];

  const draw = (t) => {
    let focus = MID, from = 0, prev = MID;
    SHOTS.forEach((s, i) => { if (t >= s.from) { from = s.from; focus = s.focus; prev = i ? SHOTS[i - 1].focus : MID; } });
    SHOTS.forEach((s) => shotFx(s, t));
    parts.forEach((p) => p.draw(t));

    // ---- the mark lands in the middle on "This is PenguinHarness", then rises to the end card; the claim and the
    // address rise in under it. One slow light pass crosses the name ----
    {
      const o = at(t, C4 + OUT, IN), z = lerp(1.03, 1, at(t, C4 + OUT, IN + 0.3, out3)), up = at(t, RISE, LAND - RISE);
      const y = lerp(MID[1], END[1], up), s = z;
      lockup.style.opacity = o.toFixed(3);
      lockup.style.transform = `translate(${(960 - (wide() * s) / 2).toFixed(2)}px, ${(y - (SIZE.xl * s) / 2).toFixed(2)}px) scale(${s.toFixed(4)})`;
      const glow = o * (1 - at(t, HIT + 0.1, 1));
      lockup.style.filter = `drop-shadow(0 0 ${(18 + 14 * glow).toFixed(1)}px rgba(${P.glow.slice(0, 3)},${(P.glow[3] + P.glow[4] * glow).toFixed(3)}))`;
      const pos = `${(130 - 160 * at(t, LAND + 0.05, 1.5)).toFixed(2)}% 0`;
      nameEl.style.backgroundPosition = pos; sheen.style.backgroundPosition = pos;
      const c1 = at(t, LAND - 0.3, 0.6, out3), c2 = at(t, LAND - 0.1, 0.6, out3);
      claim.style.opacity = at(t, LAND - 0.3, 0.6).toFixed(3); claim.style.transform = `translateY(${(16 * (1 - c1)).toFixed(2)}px)`;
      repo.style.opacity = at(t, LAND - 0.1, 0.6).toFixed(3); repo.style.transform = `translateY(${(16 * (1 - c2)).toFixed(2)}px)`;
      if (t >= C4) { prev = focus; focus = [960, lerp(500, END[1] + 40, up)]; from = C4; }
    }

    // ---- the key light: behind the focus of the shot on screen, gliding to the next one across the cut ----
    {
      const u = at(t, from - OUT, OUT + IN);
      const kx = lerp(prev[0], focus[0], u), ky = lerp(prev[1], focus[1], u);
      key.style.transform = `translate(${(kx - 900).toFixed(1)}px, ${(ky - 620).toFixed(1)}px)`;
      key.style.opacity = (0.55 + 0.12 * at(t, C4 + OUT, 0.8)).toFixed(3);
    }
  };

  // the sound: a soft whoosh as each shot comes in, the parts' own effects, the impact as the mark lands and as the end card settles
  const SFX = [
    ...SHOTS.slice(1).map((s) => ['whoosh', s.from, { gain: 0.1 }]),
    ...parts.flatMap((p) => p.sfx),
    ['whoosh', C4 + OUT - 0.1, { gain: 0.13 }],
    ['impact', HIT, { gain: 0.3 }],
    ['chime', LAND, { gain: 0.26 }],
  ];
  return {
    draw, OCTO: K.OCTO, HIT, LAND, SFX, CSS: parts.map((p) => p.css || '').join('\n'),
    SHOTS: [...SHOTS.map((s) => ({ name: s.name, start: s.from, end: s.cut + OUT })), { name: 'end', start: C4 + OUT, end: DUR }],
  };
};
