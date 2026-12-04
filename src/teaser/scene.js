// The teaser's picture, drawn on a canvas as a pure function of time, so any frame can be rendered on its own.
// Three departments, one colour each, send in their apps until these knock each other into a heap. The apps are put away
// into three folders, and the folders onto the taskbar. Then the middle belongs to one picture at a time: a coin rolls down
// and leaves the falling curve of what it costs; an app climbs, better each time, and leaves the rising one. Everything
// goes into the penguin tile, which becomes the logo.
window.TeaserScene = function (canvas, logo, B, EN) {
  const W = 1920, H = 1080;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const inOut = (u) => u * u * u * (u * (u * 6 - 15) + 10);
  const out3 = (u) => 1 - (1 - u) ** 3;
  const move = (t, at, d, ease = inOut) => ease(clamp((t - at) / d));
  const c = canvas.getContext('2d');
  c.lineCap = c.lineJoin = 'round';

  const WHITE = [242, 246, 255], GOLD = [255, 200, 92], NIGHT = [5, 11, 29], SKY = [92, 154, 255];
  const rgb = (q) => `rgb(${q.map(Math.round)})`, mix = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));

  // ---------- when things happen ----------
  const OPEN = B(6), FULL = [B(7), B(7.5), B(8)];          // the folders open; then one after the other has its last app
  const PARK = 5.1;                                        // the folders go down to the taskbar
  const RISE = 5.76, ROLL = 6.14, DOWN = 7, GONE = 7.42;   // the coin comes up, rolls, is down; the money leaves
  const GO = 7.76, START = 8.1, BETTER = [B(14), B(15)], TOP = B(16);      // the app leaves its folder, climbs, gets better twice, is up
  const IN = 10.62, GROW = IN + 0.3, LAND = B(18);         // into the tile; the tile becomes the logo

  // ---------- the apps ----------
  const DEPT = [                                           // colour; its folder, from the left; the side it comes from; its apps
    { rgb: [0, 148, 127], col: 1, from: [960, -170], first: [960, 300], apps: ['chart', 'pie', 'page', 'calendar', 'shield'] },
    { rgb: [1, 93, 252], col: 0, from: [-170, 560], first: [440, 590], apps: ['code', 'gear', 'lens', 'folder', 'layers'] },
    { rgb: [214, 48, 112], col: 2, from: [2090, 560], first: [1480, 590], apps: ['horn', 'chat', 'bag', 'mail', 'heart'] },
  ];
  const bar = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
  const sum = (...ps) => { const p = new Path2D(); ps.forEach((q) => p.addPath(typeof q === 'string' ? new Path2D(q) : q)); return p; };
  const round = (n, f) => `${[...Array(n)].map((_, i) => { const [w, r] = f(i); return `${i ? 'L' : 'M'}${r * Math.sin(w)} ${-r * Math.cos(w)}`; }).join('')}z`;
  const GLYPH = {                                          // on a grid from -50 to 50; a shape inside a shape is a hole
    chart: { fill: sum(bar(-43, 4, 24, 38, 5), bar(-12, -18, 24, 60, 5), bar(19, -42, 24, 84, 5)) },
    pie: { fill: sum('M-6-38v44h44a44 44 0 1 1-44-44z', 'M8-46a38 38 0 0 1 38 38h-38z') },
    page: { fill: sum('M-26-46h32l28 28v56a8 8 0 0 1-8 8h-52a8 8 0 0 1-8-8v-76a8 8 0 0 1 8-8z', bar(-18, -6, 36, 10, 5), bar(-18, 16, 36, 10, 5)) },
    calendar: { fill: sum(bar(-42, -40, 84, 24, [10, 10, 3, 3]), bar(-42, -9, 84, 51, [3, 3, 10, 10])) },
    shield: { fill: sum('M0-46l38 13v28c0 24-16 41-38 51c-22-10-38-27-38-51v-28z') },
    code: { line: new Path2D('M-17-27L-42 0L-17 27M17-27L42 0L17 27'), width: 14 },
    gear: { fill: sum(round(32, (i) => [Math.floor(i / 4) * Math.PI / 4 + [-0.24, -0.15, 0.15, 0.24][i % 4], i % 4 % 3 ? 46 : 33]), 'M14 0a14 14 0 1 0-28 0a14 14 0 1 0 28 0z') },
    lens: { line: new Path2D('M18-8a26 26 0 1 0-52 0a26 26 0 1 0 52 0zM13 13L38 38'), width: 14 },
    folder: { fill: sum('M-44-28a8 8 0 0 1 8-8h22l12 13h38a8 8 0 0 1 8 8v42a8 8 0 0 1-8 8h-72a8 8 0 0 1-8-8z') },
    layers: { fill: sum('M0-44l45 24l-45 24l-45-24z'), line: new Path2D('M-40 4L0 25L40 4M-40 22L0 43L40 22'), width: 9 },
    horn: { fill: sum('M-38-16h26l40-25a6 6 0 0 1 9 5v72a6 6 0 0 1-9 5l-40-25h-26a8 8 0 0 1-8-8v-16a8 8 0 0 1 8-8z', 'M-28 22h16l6 20a4 4 0 0 1-4 5h-11a5 5 0 0 1-5-4z') },
    chat: { fill: sum('M-30-40h60a16 16 0 0 1 16 16v30a16 16 0 0 1-16 16h-26l-20 20a4 4 0 0 1-7-3v-17h-7a16 16 0 0 1-16-16v-30a16 16 0 0 1 16-16z') },
    bag: { fill: sum('M-32-16h64a6 6 0 0 1 6 5l5 49a7 7 0 0 1-7 8h-72a7 7 0 0 1-7-8l5-49a6 6 0 0 1 6-5z'), line: new Path2D('M-17-14v-11a17 17 0 0 1 34 0v11') },
    mail: { fill: sum('M-38-34h76a5 5 0 0 1 3 9l-41 27l-41-27a5 5 0 0 1 3-9z', 'M-45-13l45 29l45-29v41a8 8 0 0 1-8 8h-74a8 8 0 0 1-8-8z') },
    heart: { fill: sum('M0 43c-31-20-45-38-45-57c0-15 11-26 24-26c9 0 17 5 21 13c4-8 12-13 21-13c13 0 24 11 24 26c0 19-14 37-45 57z') },
  };

  // the heap: each new app slides in from its department's side into one that has been hit least. An app is moved only by
  // another one running into it; friction stops it. Worked out once, 240 steps a second.
  const FPS = 240, T0 = -0.3, DRAG = 2300, TURN = 9, SIZES = [1.04, 0.86, 1.1, 0.94, 1];
  const ENTER = [716, 374, 1131, 533, 716, 1222, 693, 778, 780, 374, 699, 440];                         // where along its side each one comes in
  const apps = [], hits = [];
  for (let i = 0; i < 5; i++) for (const k of [1, 2, 0]) {
    const d = DEPT[k], n = apps.length - 3, at = i ? 0.47 + 0.335 * n - 0.0095 * n * n : T0;   // sooner and sooner
    const p = i ? (k ? [d.from[0], ENTER[n]] : [ENTER[n], d.from[1]]) : d.from;
    apps.push({ d, i, name: d.apps[i], size: 214 * (i ? SIZES[(i + k) % 5] : 1), at, p: [...p], v: null, a: 0, w: 0, hit: 0, path: [] });
  }
  const edge = (b, w) => b.size / 2 / (Math.cos(w - b.a) ** 4 + Math.sin(w - b.a) ** 4) ** 0.25;     // from the middle to the rim
  const near = new Set();
  for (let n = 0; n <= (OPEN + 0.6 - T0) * FPS; n++) {
    const t = n / FPS + T0, on = apps.filter((b) => t >= b.at);
    for (const b of on) {
      if (!b.v) {                                          // the first ones stop in their places, the others hit at 1000 px/s
        const aim = b.i ? on.filter((q) => q.v && q.d !== b.d).sort((q, r) => (Math.hypot(...q.v) > 1) - (Math.hypot(...r.v) > 1) || q.hit - r.hit || Math.hypot(q.p[0] - 960, q.p[1] - 540) - Math.hypot(r.p[0] - 960, r.p[1] - 540))[0].p : b.d.first;
        const dx = aim[0] - b.p[0], dy = aim[1] - b.p[1], L = Math.hypot(dx, dy), v = Math.sqrt((b.i ? 1e6 : 0) + 2 * DRAG * (L - (b.i ? 200 : 0)));
        b.v = [dx / L * v, dy / L * v];
      }
      const v = Math.hypot(...b.v), slow = Math.max(0, v - DRAG / FPS) / (v || 1);
      b.v = b.v.map((q) => q * slow); b.p = b.p.map((q, j) => q + b.v[j] / FPS);
      b.w = Math.sign(b.w) * Math.max(0, Math.abs(b.w) - TURN / FPS); b.a += b.w / FPS;
    }
    on.forEach((a, i) => on.slice(i + 1).forEach((b, j) => {
      const key = i * 99 + i + 1 + j, dx = b.p[0] - a.p[0], dy = b.p[1] - a.p[1], w = Math.atan2(dy, dx), L = Math.hypot(dx, dy);
      if (L > edge(a, w) + edge(b, w)) return near.delete(key);
      if (near.has(key)) return; near.add(key);            // one hit per meeting; then the one may come to lie on the other
      const [f, o] = Math.hypot(...a.v) > Math.hypot(...b.v) ? [a, b] : [b, a], s = f === a ? 1 : -1, nx = s * dx / L, ny = s * dy / L;
      const u = (f.v[0] - o.v[0]) * nx + (f.v[1] - o.v[1]) * ny; if (u < 60) return;
      const late = clamp(t - 1.4), side = (f.v[0] * ny - f.v[1] * nx) / Math.hypot(...f.v), spin = (Math.sign(side) || 1) * (0.5 + Math.abs(side)) * u / 1000 * 1.9;
      const give = u * lerp(0.8, 0.5, late), lose = u * lerp(0.6, 0.25, late);               // the late ones slide on over what they hit
      o.v = [o.v[0] + nx * give, o.v[1] + ny * give]; f.v = [f.v[0] - nx * lose, f.v[1] - ny * lose];
      o.w += spin * (Math.abs(o.a) > 0.5 && o.a * spin > 0 ? -1 : 1); f.w -= spin * lerp(0.35, 0.9, late); o.hit++;
      hits.push({ t, x: (a.p[0] + b.p[0]) / 2, by: f });
    }));
    for (const b of apps) b.path.push(t >= b.at ? [b.p[0], b.p[1], b.a] : null);
  }
  const heap = (b, t) => { const q = (t - T0) * FPS, n = Math.floor(q), e = b.path[Math.min(n, b.path.length - 1)], f = b.path[Math.min(n + 1, b.path.length - 1)]; return e && f.map((v, j) => lerp(e[j], v, q - n)); };

  // ---------- an icon; lv: 0, 1 or 2, how often it has got better ----------
  // flat; then bigger and raised on a white edge; then bigger again, a white face on a coloured edge twice as high
  const icon = (name, x, y, size, turn, colour, lv, edge) => {
    const g = GLYPH[name], s = size, r = s * 0.25, step = s * 0.09, white = lv > 1;   // the new face is there at once, the pop carries it
    c.save(); c.translate(x, y - lv * step / 2); c.rotate(turn);
    if (edge > 0) { c.beginPath(); c.roundRect(-s / 2, -s / 2, s, s, r); c.lineWidth = 14 * edge; c.strokeStyle = rgb(NIGHT); c.stroke(); }
    const slab = (h, q) => { c.fillStyle = rgb(q); c.beginPath(); c.roundRect(-s / 2, -s / 2, s, s + h, r); c.fill(); };
    if (lv > 0) slab(lv * step, white ? colour : WHITE);
    slab(0, white ? WHITE : colour);
    c.scale(s * 0.0062, s * 0.0062); c.fillStyle = c.strokeStyle = rgb(white ? colour : WHITE);
    if (g.fill) c.fill(g.fill, 'evenodd');
    if (g.line) { c.lineWidth = g.width || 10; c.stroke(g.line); }
    c.restore();
  };

  // ---------- the folders, the taskbar ----------
  const BAR = { y: 944, h: 136 }, TILE = { x: 780, y: 1012, size: 100 }, DOCK = [900, 1020, 1140];
  const SIZE = 420, MINI = 92, SLOT = (i) => [(i < 3 ? i - 1 : i - 3.5) * 122, i < 3 ? -61 : 61];   // three above two
  const lands = (d, i) => FULL[d.col] - 0.05 * (4 - i);    // one after the other
  const folder = (d, t, into) => {                         // where it is and how big: in the middle, then on the taskbar, then in the tile
    const open = move(t, OPEN + 0.05 * d.col, 0.3, out3), park = move(t, PARK + 0.03 * d.col, 0.36), bump = [0, 1, 2, 3, 4].reduce((n, i) => n + (i < 4 ? 0.025 : 0.07) * Math.sin(Math.PI * clamp((t - lands(d, i)) / (i < 4 ? 0.12 : 0.26))), 0);   // it gives a little at every app, more at the last
    const x = lerp(960 + (d.col - 1) * 530, DOCK[d.col], park), y = lerp(470, TILE.y, park);
    return { open, x: TILE.x + (x - TILE.x) * into, y, k: lerp(lerp(0.6, 1, open), 92 / SIZE, park) * (1 + bump) * into };
  };

  // ---------- what it costs ----------
  const under = (edge, to, drop, colour) => { c.fillStyle = rgb(colour); c.beginPath(); c.moveTo(0, H + drop); for (let x = 0; x < to; x += 8) c.lineTo(x, edge(x) + drop); c.lineTo(to, edge(to) + drop); c.lineTo(to, H + drop); c.fill(); };
  const fall = (x) => 870 - 705 * Math.max(0, 1 - x / W) ** 1.6, R = 140;
  const money = (t) => {                                   // the gold is there up to the coin; when the coin stops, it runs on to the edge
    const up = move(t, RISE, 0.32, out3) - move(t, GONE, 0.32); if (up <= 0) return;
    const f = (1 - Math.cos(Math.PI * clamp((t - ROLL) / (DOWN - ROLL)))) / 2, at = lerp(210, 1690, f), s = (fall(at + 1) - fall(at - 1)) / 2, n = Math.hypot(1, s), x = at + R * s / n, drop = (1 - up) * 900;
    under(fall, lerp(x, W, move(t, DOWN - 0.12, 0.24)), drop, GOLD);
    c.save(); c.translate(x, fall(at) - R / n + drop); c.rotate(4 * Math.PI * f);
    for (const [k, q] of [[1, '#4d3005'], [0.955, '#ffe0a0'], [0.8, rgb(GOLD)]]) { c.fillStyle = q; c.beginPath(); c.arc(0, 0, R * k, 0, 7); c.fill(); }
    c.scale(R / 92, R / 92); c.strokeStyle = '#4d3005'; c.lineWidth = 13;
    c.stroke(new Path2D(EN ? 'M26-20c-3-13-13-18-26-18s-26 6-26 18 11 17 26 20 27 7 27 20-13 19-27 19-25-6-27-19M0-56v112' : 'M-32-46L0-4L32-46M0-4V50M-28 8H28M-28 29H28'));
    c.restore();
  };

  // ---------- one app getting better, and the curve it leaves ----------
  const GROWN = [130, 210, 320], X0 = 90, X1 = 1690, rise = (x) => 850 - 612 * (Math.exp(5 * Math.max(0, x - X0) / (X1 - X0)) - 1) / (Math.exp(5) - 1);
  const climb = (t) => lerp(X0, X1, clamp((t - START) / (TOP - START)));
  const area = (t) => { const x = climb(t), up = move(t, START - 0.1, 0.16); if (up > 0) under(rise, lerp(x, W, move(t, TOP, 0.2) - move(t, IN, 0.14)), 120 * (1 - up), SKY); };       // up to the app; when it is up, on to the edge
  const growth = (t) => {
    if (t < GO) return;
    const me = DEPT[1].apps[0], x = climb(t), out = move(t, GO, START - GO), lv = BETTER.filter((at) => t > at).length, put = (px, size, n) => icon(me, px, rise(px), size, 0, DEPT[1].rgb, n, 1);
    BETTER.slice(0, lv).forEach((at, i) => put(climb(at), GROWN[i], i));                                // the versions it has left behind
    const from = lv ? BETTER[lv - 1] : START, to = [...BETTER, TOP][lv], size = lerp(GROWN[Math.max(0, lv - 1)], GROWN[lv], clamp((t - from) / (to - from)) ** 0.7) * (1 + (lv && 0.16) * Math.sin(Math.PI * clamp((t - from) / 0.28)));
    icon(me, lerp(DOCK[0], x, out), lerp(TILE.y, rise(x), out) - 170 * Math.sin(Math.PI * out), lerp(20, size, out ** 0.5), 0, DEPT[1].rgb, lv, out);
  };

  const draw = (t) => {
    c.clearRect(0, 0, W, H);
    const into = 1 - move(t, IN, 0.36), away = 1 - move(t, GROW, 0.25), bar = move(t, OPEN, 0.3, out3);
    money(t);
    const gather = (f) => { if (into <= 0) return; c.save(); c.translate(TILE.x, TILE.y); c.scale(into, into); c.translate(-TILE.x, -TILE.y); f(t); c.restore(); };       // the curve and its apps, into the tile at the end
    gather(area);
    if (bar > 0 && away > 0) { c.globalAlpha = away; c.fillStyle = '#0d1a3e'; c.fillRect(0, BAR.y + BAR.h * (1 - bar), W, BAR.h); c.globalAlpha = 1; }
    const F = DEPT.map((d) => folder(d, t, into));
    if (into > 0) DEPT.forEach((d, i) => { const { open, x, y, k } = F[i]; if (open <= 0) return; c.globalAlpha = Math.min(1, open * 2); c.fillStyle = rgb(mix(d.rgb, NIGHT, 0.5)); c.beginPath(); c.roundRect(x - SIZE * k / 2, y - SIZE * k / 2, SIZE * k, SIZE * k, SIZE * k * 0.24); c.fill(); c.globalAlpha = 1; });
    const put = (b) => move(t, lands(b.d, b.i) - 0.36, 0.36);       // into its folder, one after the other; in front of what is still a heap
    if (into > 0) for (const b of [...apps].sort((p, q) => (put(p) > 0) - (put(q) > 0))) {
      const h = heap(b, t); if (!h || (b.i === 0 && b.d === DEPT[1] && t > GO)) continue;
      const e = put(b), { x, y, k } = F[DEPT.indexOf(b.d)], [sx, sy] = SLOT(b.i);
      icon(b.name, lerp(h[0], x + sx * k, e), lerp(h[1], y + sy * k, e), lerp(b.size, MINI * k, e), h[2] * (1 - e), b.d.rgb, 0, 1 - e);
    }
    gather(growth);
    // the penguin tile: one picture from the taskbar to the end card
    const g = move(t, GROW, LAND - GROW), size = lerp(TILE.size, 270, g);
    logo.style.opacity = move(t, FULL[2] + 0.02, 0.15, out3);
    logo.style.transform = `translate(${lerp(TILE.x, 960, g) - 225}px, ${lerp(TILE.y, EN ? 292 : 334, g) - 225}px) scale(${size / 450})`;
  };
  return { draw, FULL, PARK, RISE, ROLL, DOWN, GONE, GO, BETTER, TOP, IN, LAND, lands: FULL.flatMap((_, col) => [0, 1, 2, 3].map((i) => lands({ col }, i))), hits: hits.filter((h, i) => h.by.i && hits.findIndex((q) => q.by === h.by) === i) };   // the first hit of each newcomer
};
