// The hook all three teasers share: "DeepSeek Harness set off a wave. Every piece of software is becoming agent software."
// Two shots. The wave: DeepSeek Harness in the middle, and fourteen custom Harnesses, each its own make, size, accent,
// icon and name, spreading out from it in rows, each with a fine line back to it; the spreading is the content, so they
// arrive on their cue. The software: a row of everyday apps, whole from the cut; as the voice reaches "agent software"
// each one in turn gains an agent core.
TEASER_PARTS.hook = function (K, X) {
  const { L, at, out3, lerp, clamp, ic, tile, box, mv, hl, lit, mixc, P, ACCENT, SIZE } = K;
  const [a0, a1] = X.hookA, [b0, b1] = X.hookB;

  // ---------- the wave ----------
  const DS = { x: 960, y: 470, w: 420, h: 196 };
  // [make, width, height, accent, icon, name, body]: a desktop window (mac), a card, a phone, a document (sheet), a widget
  const FORKS = [
    ['sheet', 220, 160, 0, 'file', L('合同审查', 'Clause Check'), 'doc'],
    ['mac', 232, 150, 1, 'barChart', L('投研助手', 'ResearchPal'), 'spark'],
    ['card', 220, 164, 2, 'penLine', L('写作助手', 'Quill'), 'write'],
    ['phone', 164, 180, 3, 'bubbleLines', L('客服助手', 'HelpDesk'), 'chat'],
    ['widget', 210, 160, 4, 'database', L('数据洞察', 'DataLens'), 'big'],
    ['mac', 220, 156, 6, 'target', L('销售跟进', 'DealFlow'), 'list'],
    ['card', 214, 160, 7, 'sparkles', L('设计助手', 'Design Studio'), 'swatch'],
    ['phone', 164, 176, 0, 'lightbulb', L('学习教练', 'Tutor Pal'), 'chat'],
    ['sheet', 216, 160, 2, 'coin', L('财务对账', 'LedgerLite'), 'kv'],
    ['widget', 214, 158, 3, 'microphone', L('会议速记', 'MinuteMate'), 'wave'],
    ['mac', 230, 152, 5, 'house', L('电商运营', 'ShopPilot'), 'cols'],
    ['card', 220, 160, 6, 'users', L('招聘助理', 'Hire Scout'), 'list'],
    ['sheet', 214, 160, 7, 'globe', L('多语翻译', 'Polyglot'), 'doc'],
    ['widget', 210, 156, 1, 'shieldCheck', L('安全巡检', 'SafeGuard'), 'spark'],
  ];
  // three rows: five above, four in the middle around DeepSeek Harness, five below
  const SLOTS = [[290, 228], [610, 228], [960, 228], [1310, 228], [1630, 228], [290, 470], [610, 470], [1310, 470], [1630, 470], [290, 712], [610, 712], [960, 712], [1310, 712], [1630, 712]];
  // they spread from the middle outwards: the nearest first
  const RANK = SLOTS.map(([x, y], i) => [Math.hypot(x - DS.x, (y - DS.y) * 1.6), i]).sort((p, q) => p[0] - q[0]).reduce((r, [, i], k) => ((r[i] = k), r), []);
  const SPREAD = a0 + 0.4, STEP = 0.05, FLY = 0.8;
  const spark = (pts) => `<svg class="spk" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M${pts.map((v, k) => `${(k * 100 / (pts.length - 1)).toFixed(1)} ${(38 - v * 34).toFixed(1)}`).join(' L')}" vector-effect="non-scaling-stroke"/></svg>`;
  const BODY = {
    doc: () => '<div class="sk"><i style="width:92%"></i><i class="a" style="width:70%"></i><i style="width:84%"></i></div>',
    write: () => '<div class="sk"><i style="width:96%"></i><i style="width:88%"></i><i class="a" style="width:46%"></i></div>',
    chat: () => '<div class="bub"></div><div class="bub me"></div><div class="bub" style="width:60%"></div>',
    spark: () => spark([0.2, 0.35, 0.28, 0.5, 0.44, 0.62, 0.58, 0.8, 0.74, 0.95]),
    big: () => `<div class="big num">1.2M</div><div class="cols" style="height:22px">${[4, 6, 5, 8, 7, 10, 9].map((h) => `<i style="height:${h * 10}%"></i>`).join('')}</div>`,
    list: () => [92, 70, 80].map((w, k) => `<div class="li"><span class="dot${k ? '' : ' a'}"></span><span class="ln" style="width:${w}%"></span></div>`).join(''),
    swatch: () => '<div class="sw"><i class="a"></i><i></i><i class="a"></i><i></i><i></i><i class="a"></i></div>',
    kv: () => [['48,200', 0], ['12,950', 1], ['3,410', 0]].map(([v, a]) => `<div class="li"><span class="ln" style="width:44%"></span><span class="v num${a ? ' a' : ''}">${v}</span></div>`).join(''),
    wave: () => `<div class="cols" style="height:40px;align-items:center">${[5, 8, 4, 9, 6, 10, 7, 3, 8, 5, 9, 6, 4, 7, 9, 5].map((h, k) => `<i class="${k < 9 ? 'a' : ''}" style="height:${h * 10}%"></i>`).join('')}</div>`,
    cols: () => `<div class="cols">${[5, 7, 4, 9, 6, 8].map((h) => `<i style="height:${h * 10}%"></i>`).join('')}</div>`,
  };
  const fork = ([mk, w, h, ac, g, name, body], i) => {
    const [x, y] = SLOTS[i];
    const head = mk === 'mac' ? `<div class="fh"><span class="dots"><i></i><i></i><i></i></span>${ic(g)}<span>${name}</span></div>`
      : mk === 'card' || mk === 'widget' ? `<div class="fh"><span class="ib">${ic(g)}</span><span>${name}</span></div>`
      : mk === 'phone' ? `<div class="fh">${ic(g)}<span>${name}</span></div>`
      : `<div class="fh">${ic(g)}<span>${name}</span></div>`;
    return `<div class="win fk f-${mk} mv" id="fk${i}" style="${box(x, y, w, h)};--ac:${ACCENT[ac]}">${head}<div class="fb">${BODY[body]()}</div></div>`;
  };
  const wave = document.createElement('div');
  wave.className = 'shot'; wave.id = 'shWave';
  wave.innerHTML = `<svg class="fkl" viewBox="0 0 1920 1080">${SLOTS.map(([x, y], i) => `<path id="fl${i}" d="M${DS.x} ${DS.y} L${x} ${y}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>`).join('')}</svg>
    ${FORKS.map(fork).join('')}
    <div class="win hlx mv" id="ds" style="${box(DS.x, DS.y, DS.w, DS.h)}"><div class="tbar">${ic('terminalWindow')}<span>DeepSeek Harness</span></div>
      <div class="sk" style="position:absolute;left:26px;right:26px;top:84px"><i style="width:62%"></i><i class="b" style="width:84%"></i><i style="width:46%"></i><i style="width:72%"></i></div></div>`;
  const $w = (s) => wave.querySelector(s);
  const ds = $w('#ds'), fks = FORKS.map((_, i) => $w(`#fk${i}`)), fls = FORKS.map((_, i) => $w(`#fl${i}`));

  // ---------- every piece of software gains an agent core ----------
  const APPS = [['paperPlane', L('邮件', 'Mail')], ['calendar', L('日历', 'Calendar')], ['file', L('文档', 'Docs')], ['layoutGrid', L('表格', 'Sheets')],
    ['image', L('相册', 'Photos')], ['pin', L('地图', 'Maps')], ['penLine', L('笔记', 'Notes')]];
  const AX = (i) => 960 + (i - 3) * 200, AY = 486;
  const soft = document.createElement('div');
  soft.className = 'shot'; soft.id = 'shSoft';
  soft.innerHTML = APPS.map(([g, n], i) => `${tile(g, SIZE.l, { id: `ap${i}`, cls: 'mv hlx', style: box(AX(i), AY, SIZE.l, SIZE.l), withCore: true })}
    <div class="lbl" style="left:${AX(i) - 90}px;top:${AY + 98}px">${n}</div>`).join('');
  const aps = APPS.map((_, i) => soft.querySelector(`#ap${i}`)), cores = aps.map((el) => el.querySelector('.core')), glyphs = aps.map((el) => el.querySelector(':scope > .ic'));
  const CORE0 = X.M('hook', 1) - 0.15, CSTEP = 0.08;                 // the cores light from "agent software" on, left to right

  const draw = (t) => {
    // the wave
    if (t < a1 + X.OUT) {
      const a = at(t, a0, 0.6, out3);
      mv(ds, { y: 16 * (1 - a), o: at(t, a0, 0.45) });
      hl(ds, lit(t, X.S('hook'), X.F('hook', 0.22)));                 // "DeepSeek Harness"
      FORKS.forEach((_, i) => {
        const e = at(t, SPREAD + STEP * RANK[i], FLY, out3), [x, y] = SLOTS[i];
        mv(fks[i], { x: (DS.x - x) * (1 - e), y: (DS.y - y) * (1 - e), s: lerp(0.4, 1, e), o: at(t, SPREAD + STEP * RANK[i], 0.3) });
        fls[i].setAttribute('stroke-dashoffset', (1 - e).toFixed(4));
      });
    }
    // the software
    if (t >= b0 && t < b1 + X.OUT) {
      aps.forEach((el, i) => {
        const c = at(t, CORE0 + CSTEP * i, 0.45, out3);
        cores[i].style.opacity = at(t, CORE0 + CSTEP * i, 0.3).toFixed(3);
        cores[i].style.transform = `scale(${lerp(0.6, 1, c).toFixed(4)})`;
        glyphs[i].style.color = mixc(P.ink, P.blue, c);
        hl(el, 0.35 * c);                                              // a soft blue edge stays on each app that has its core
      });
    }
  };

  const css = `
  .fkl { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; } .fkl path { fill: none; stroke: rgba(var(--ink),.16); stroke-width: 1.5; }
  .fk { --ac: var(--t2); } .fk .ic { color: var(--ac); font-size: 18px; }
  .fk .fh { position: absolute; left: 0; right: 0; top: 0; height: 44px; display: flex; align-items: center; gap: 10px; padding: 0 14px; font-size: 18px; color: var(--t1); white-space: nowrap; }
  .fk .fb { position: absolute; left: 16px; right: 16px; top: 60px; bottom: 16px; }
  .fk.f-mac .fh { border-bottom: 1px solid var(--hair2); } .fk.f-mac .dots { gap: 6px; margin-right: 2px; } .fk.f-mac .dots i { width: 10px; height: 10px; }
  .fk.f-card { border-radius: 24px; background: var(--surface2); } .fk.f-card .fh { top: 8px; height: 50px; font-weight: 500; font-size: 19px; } .fk.f-card .fb { top: 70px; }
  .fk .ib { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; background: rgba(var(--ink),.05); box-shadow: inset 0 0 0 1px var(--hair); }
  .fk.f-phone { border-radius: 28px; } .fk.f-phone::before { content: ''; position: absolute; left: 50%; top: 9px; width: 40px; height: 6px; margin-left: -20px; border-radius: 3px; background: rgba(var(--ink),.12); }
  .fk.f-phone .fh { top: 18px; justify-content: center; font-size: 17px; } .fk.f-phone .fb { top: 70px; }
  .fk.f-widget { border-radius: 22px; } .fk.f-widget .fh { top: 8px; height: 50px; } .fk.f-widget .fb { top: 66px; }
  .fk.f-sheet { border-radius: 8px; } .fk.f-sheet .fh { border-bottom: 1px solid var(--hair2); }
  .fk .sk i { height: 8px; margin-bottom: 12px; } .fk .sk i.a { background: var(--ac); opacity: .55; }
  .fk .bub { height: 18px; width: 78%; border-radius: 9px; background: rgba(var(--ink),.08); margin-bottom: 10px; } .fk .bub.me { width: 56%; margin-left: auto; background: var(--ac); opacity: .4; }
  .fk .spk { width: 100%; height: 64px; display: block; } .fk .spk path { fill: none; stroke: var(--ac); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
  .fk .big { font-weight: 600; font-size: 34px; line-height: 1; color: var(--t1); margin-bottom: 10px; }
  .fk .cols { display: flex; align-items: flex-end; gap: 6px; height: 64px; } .fk .cols i { flex: 1; border-radius: 3px; background: rgba(var(--ink),.12); } .fk .cols i.a, .fk .cols i:nth-child(4) { background: var(--ac); opacity: .6; }
  .fk .li { display: flex; align-items: center; gap: 10px; height: 26px; } .fk .li .ln { height: 8px; border-radius: 4px; background: rgba(var(--ink),.1); }
  .fk .li .dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(var(--ink),.16); flex: none; } .fk .li .dot.a { background: var(--ac); }
  .fk .li .v { margin-left: auto; font-size: 16px; color: var(--t2); } .fk .li .v.a { color: var(--ac); font-weight: 600; }
  .fk .sw { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .fk .sw i { height: 30px; border-radius: 8px; background: rgba(var(--ink),.08); } .fk .sw i.a { background: var(--ac); opacity: .45; }
  #ds .tbar .ic { color: var(--t1); }
  #shSoft .lbl { font-size: 24px; }
  `;
  return {
    css,
    shots: [{ name: 'wave', el: wave, from: a0, cut: a1, focus: [960, 470] }, { name: 'software', el: soft, from: b0, cut: b1, focus: [960, 500] }],
    draw,
    sfx: [
      ['whoosh', a0 + 0.05, { gain: 0.1 }],
      ...FORKS.map((_, i) => ['pop', SPREAD + STEP * RANK[i] + 0.1, { gain: 0.06 + 0.004 * RANK[i], note: [1, 2, 3, 5, 6, 8][RANK[i] % 6], pan: (SLOTS[i][0] - 960) / 1400 }]).filter((_, i) => RANK[i] % 2 === 0),
      ...APPS.map((_, i) => ['ding', CORE0 + CSTEP * i + 0.05, { gain: 0.12, note: [1, 2, 3, 5, 6, 8, 9][i], pan: (AX(i) - 960) / 1400 }]),
    ],
  };
};
