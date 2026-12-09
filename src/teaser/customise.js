// Teaser 3, how to make it your own: "Want an app of your own? How do you build it? / Vibe Coding makes your own small
// apps: imagination without limits."
// The question: your own OS, a desktop of everyday apps with one empty place, whole from its cut; the empty place is
// marked as the voice says "an app of your own", then the question lands on its card. The answer, one shot: the same
// desktop with a wish bar. The wish is typed ("Vibe Coding"); a small app assembles itself on the desktop and takes the
// empty place ("your own small apps"); then it folds into its tile and more small apps fill the desktop one after
// another while the page dots under them keep adding pages ("imagination without limits").
TEASER_PARTS.customise = function (K, X) {
  const { L, at, out3, lerp, clamp, ic, tile, logo, box, mv, hl, lit, typed, money, SIZE } = K;
  const [q0, q1] = X.q, [a0, a1] = X.a;
  const QQ = X.M('q', 0);                                            // "how do you build it?"

  const DESK = { x: 960, y: 520, w: 1240, h: 720 };
  const dl = DESK.x - DESK.w / 2, dt = DESK.y - DESK.h / 2;
  const SLOT = (i) => [170 + 180 * (i % 6), 116 + 168 * Math.floor(i / 6)];   // in the desktop
  const BASE = [['paperPlane', L('邮件', 'Mail')], ['calendar', L('日历', 'Calendar')], ['file', L('文档', 'Docs')], ['layoutGrid', L('表格', 'Sheets')],
    ['image', L('相册', 'Photos')], ['pin', L('地图', 'Maps')], ['penLine', L('笔记', 'Notes')], ['gear', L('设置', 'Settings')]];
  const MINE = ['coin', L('记账', 'Budget')];
  const MORE = [['clockCompact', L('排班', 'Shifts')], ['barChart', L('周报', 'Weekly')], ['users', L('客户跟进', 'Clients')], ['pulse', L('健身计划', 'Workouts')],
    ['bookOpen', L('菜谱', 'Recipes')], ['airplane', L('旅行', 'Trips')], ['quote', L('读书笔记', 'Reading')], ['rectangleCheck', L('待办', 'To-dos')], ['textLines', L('背单词', 'Words')]];
  const desk = (id, inner) => `<div class="win desk" id="${id}" style="${box(DESK.x, DESK.y, DESK.w, DESK.h)}"><div class="wall"></div>
    <div class="menubar">${logo(22)}<span>${L('我的 OS', 'My OS')}</span><span class="clock num">9:41</span></div>
    ${BASE.map(([g, n], i) => { const [x, y] = SLOT(i); return tile(g, SIZE.m, { style: box(x, y, SIZE.m, SIZE.m) + ';position:absolute' }) + `<div class="lbl" style="position:absolute;left:${x - 90}px;top:${y + 58}px">${n}</div>`; }).join('')}
    ${inner}</div>`;

  // ---------- the question: a desktop with an empty place ----------
  const [ex, ey] = SLOT(8);
  const sq = document.createElement('div');
  sq.className = 'shot'; sq.id = 'shCustomiseQ';
  sq.innerHTML = desk('cDeskQ', tile('plus', SIZE.m, { cls: 'dash hlx', id: 'cEmpty', style: box(ex, ey, SIZE.m, SIZE.m) + ';position:absolute' }))
    + `<div class="qwrap" style="left:0;top:614px;width:1920px;height:232px"><div class="qcard hlx mv" id="cq">${L('怎么定制？', 'How do you build it?')}</div></div>`;
  const deskQ = sq.querySelector('#cDeskQ'), empty = sq.querySelector('#cEmpty'), cq = sq.querySelector('#cq');

  // ---------- the answer: a wish becomes a small app, and small apps fill the desktop ----------
  const WISH = L('做一个记账小应用，每月自动汇总', 'Make me a budget app that totals each month');
  const APPW = { x: 900, y: 300, w: 520, h: 400 };                   // the small app's window, in the desktop
  const CATS = [[L('餐饮', 'Food'), 46], [L('购物', 'Shopping'), 36], [L('交通', 'Travel'), 18]];
  const PAGES = 6;
  const sa = document.createElement('div');
  sa.className = 'shot'; sa.id = 'shCustomiseA';
  sa.innerHTML = desk('cDeskA', `
      ${tile('plus', SIZE.m, { cls: 'dash', id: 'cEmptyA', style: box(ex, ey, SIZE.m, SIZE.m) + ';position:absolute' })}
      ${[MINE, ...MORE].map(([g, n], k) => { const [x, y] = SLOT(8 + k); return tile(g, SIZE.m, { id: `cm${k}`, cls: 'mv', withCore: true, style: box(x, y, SIZE.m, SIZE.m) + ';position:absolute' })
        + `<div class="lbl mv" id="cml${k}" style="position:absolute;left:${x - 90}px;top:${y + 58}px">${n}</div>`; }).join('')}
      <div class="pages" style="position:absolute;left:0;right:0;top:572px">${[...Array(PAGES)].map((_, k) => `<i id="pg${k}"${k ? '' : ' class="on"'}></i>`).join('')}</div>
      <div class="wish hlx" id="cWish" style="position:absolute;${box(620, 646, 1000, 76)}"><span class="pill blue">${ic('sparkles')}${L('许愿式编程', 'Vibe Coding')}</span><span class="txt" id="cWishT"></span><span class="caret" id="cCaret"></span><span class="go">${ic('arrowUp')}</span></div>
      <div class="win app mv" id="cApp" style="position:absolute;${box(APPW.x, APPW.y, APPW.w, APPW.h)}">
        <div class="tbar"><span class="ab">${ic(MINE[0])}</span><span>${MINE[1]}</span></div>
        <div class="ap" style="left:28px;top:84px"><div class="k">${L('本月支出', 'Spent this month')}</div><div class="v num">${money(L('¥', '$'), L(3280, 468))}</div></div>
        ${CATS.map(([c, w], k) => `<div class="ap hb" style="left:28px;right:28px;top:${206 + 52 * k}px"><span class="lab">${c}</span><span class="tr"><i class="${k ? '' : 'on'}" style="width:${w * 1.8}%"></i></span><span class="v">${w}%</span></div>`).join('')}
      </div>`);
  const wish = sa.querySelector('#cWish'), wishT = sa.querySelector('#cWishT'), caret = sa.querySelector('#cCaret');
  const app = sa.querySelector('#cApp'), aps = [...app.querySelectorAll('.ap, .tbar')], emptyA = sa.querySelector('#cEmptyA');
  const cms = [MINE, ...MORE].map((_, k) => sa.querySelector(`#cm${k}`)), cmls = [MINE, ...MORE].map((_, k) => sa.querySelector(`#cml${k}`));
  const cores = cms.map((el) => el.querySelector('.core')), pgs = [...Array(PAGES)].map((_, k) => sa.querySelector(`#pg${k}`));
  const TYPE0 = X.S('a') + 0.05, TYPE1 = X.M('a', 0) - 0.2;
  const MAKE = X.M('a', 0) - 0.05, FOLD = X.M('a', 1) - 0.15, FOLDD = 0.5;   // the app assembles on "your own small apps"; folds on "imagination without limits"
  const PILE = FOLD + FOLDD - 0.05, PSTEP = 0.09, PG = (k) => PILE + PSTEP * MORE.length + 0.1 * k;

  const draw = (t) => {
    if (t >= q0 && t < q1 + X.OUT) {
      const back = at(t, QQ - 0.1, 0.5);
      mv(deskQ, { s: lerp(1, 0.98, back), o: lerp(1, 0.92, back), blur: 2.5 * back });
      hl(empty, lit(t, X.S('q'), QQ - 0.1));
      const c = at(t, QQ - 0.1, 0.6, out3);
      mv(cq, { y: 24 * (1 - c), s: lerp(0.98, 1, c), o: at(t, QQ - 0.1, 0.4) });
      hl(cq, 1);
    }
    if (t >= a0 && t < a1 + X.OUT) {
      typed(wishT, caret, WISH, TYPE0, TYPE1, t);
      hl(wish, lit(t, X.S('a') - 0.1, TYPE1 + 0.3));
      // the small app: its frame, then its parts one by one; it folds into its tile in the empty place
      const f = at(t, MAKE, 0.5, out3), fold = at(t, FOLD, FOLDD);
      const [tx, ty] = SLOT(8);
      mv(app, { x: (tx - APPW.x) * fold, y: (ty - APPW.y) * fold, s: lerp(0.94, 1, f) * lerp(1, 0.18, fold), o: at(t, MAKE, 0.3) * (1 - at(t, FOLD + FOLDD - 0.2, 0.2)) });
      aps.forEach((el, k) => { el.style.opacity = at(t, MAKE + 0.15 + 0.08 * k, 0.3).toFixed(3); });
      const mine = at(t, FOLD + FOLDD - 0.25, 0.35);
      emptyA.style.opacity = (1 - mine).toFixed(3);
      [MINE, ...MORE].forEach((_, k) => {
        const a0k = k ? PILE + PSTEP * (k - 1) : FOLD + FOLDD - 0.25, e = at(t, a0k, 0.45, out3);
        mv(cms[k], { y: 12 * (1 - e), s: lerp(0.9, 1, e), o: at(t, a0k, 0.25) });
        mv(cmls[k], { o: at(t, a0k + 0.1, 0.3) });
        cores[k].style.opacity = at(t, a0k + 0.15, 0.3).toFixed(3);
      });
      pgs.forEach((el, k) => { if (k) el.style.opacity = at(t, PG(k), 0.25).toFixed(3); });
    }
  };

  const css = `
  .desk .wall { position: absolute; inset: 0; background: radial-gradient(70% 60% at 50% 108%, rgba(var(--blue-rgb),.16), rgba(var(--blue-rgb),0) 70%), linear-gradient(var(--surface2), var(--surface)); }
  .light .desk .wall { background: radial-gradient(70% 60% at 50% 108%, rgba(1,93,252,.14), rgba(1,93,252,0) 70%), linear-gradient(#f6f7fa, #e9edf3); }
  .desk .menubar { position: absolute; left: 0; right: 0; top: 0; height: 44px; display: flex; align-items: center; gap: 10px; padding: 0 20px; font-size: 18px; font-weight: 500; color: var(--t1);
    background: rgba(var(--ink),.03); border-bottom: 1px solid var(--hair2); white-space: nowrap; }
  .desk .menubar .clock { margin-left: auto; font-weight: 400; color: var(--t2); }
  .desk .lbl { font-size: 19px; }
  .pages { display: flex; justify-content: center; gap: 12px; } .pages i { width: 10px; height: 10px; border-radius: 50%; background: rgba(var(--ink),.2); opacity: 0; } .pages i.on { background: var(--blue); opacity: 1; }
  #cWish .txt { font-size: 26px; } #cWish .pill { height: 44px; font-size: 21px; }
  .app { border-radius: 20px; } .app .ab { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; background: rgba(var(--blue-rgb),.1); color: var(--blue-tx); } .app .ab .ic { font-size: 20px; color: var(--blue-tx); }
  .app .ap { position: absolute; } .app .k { font-size: 20px; color: var(--t3); } .app .v.num { margin-top: 6px; font-weight: 600; font-size: 64px; line-height: 1; letter-spacing: -.025em; color: var(--t1); }
  .app .hb .tr { height: 16px; } .app .hb .v { width: 64px; font-size: 19px; }
  `;
  return {
    css,
    shots: [{ name: 'customise-question', el: sq, from: q0, cut: q1, focus: [960, 520] }, { name: 'customise-answer', el: sa, from: a0, cut: a1, focus: [960, 520] }],
    draw,
    sfx: [
      ['thud', QQ - 0.05, { gain: 0.1 }],
      ['whoosh', MAKE, { gain: 0.1 }],
      ['chime', MAKE + 0.5, { gain: 0.16 }],
      ['whoosh', FOLD, { gain: 0.08 }],
      ...MORE.map((_, k) => ['pop', PILE + PSTEP * k + 0.05, { gain: 0.06 + 0.004 * k, note: [1, 2, 3, 5, 6, 8, 9, 10, 12][k] }]),
    ],
  };
};
