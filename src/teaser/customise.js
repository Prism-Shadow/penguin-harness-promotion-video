// Teaser 3, how to make it your own: "Want an agent app of your own? How do you build it? / Vibe Coding makes your own
// mini apps: imagination without limits."
// The question: your own Harness OS, a desktop of everyday apps with one empty place, whole from its cut; the empty place
// is marked as the voice says "an agent app of your own", then the question lands on its card. The answer, one shot: the
// same desktop with a wish bar. The wish is typed ("Vibe Coding"); a mini app assembles itself as it is sent and holds
// whole ("your own mini apps"), an Agent app on the Harness (an Agent pill in its title bar, the Agent badge on its
// tile); on "imagination without limits" it folds into the empty place, and mini apps keep coming, every one an Agent
// app: they fill the page, then two cramped rows below it, the last cut off by the window's edge, while page dots are
// added; then the pages slide past, every one as full.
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
    <div class="menubar">${logo(22)}<span>${L('我的 Harness OS', 'My Harness OS')}</span><span class="clock num">9:41</span></div>
    ${BASE.map(([g, n], i) => { const [x, y] = SLOT(i); return tile(g, SIZE.m, { style: box(x, y, SIZE.m, SIZE.m) + ';position:absolute' }) + `<div class="lbl" style="position:absolute;left:${x - 90}px;top:${y + 58}px">${n}</div>`; }).join('')}
    ${inner}</div>`;

  // ---------- the question: a desktop with an empty place ----------
  const [ex, ey] = SLOT(8);
  const sq = document.createElement('div');
  sq.className = 'shot'; sq.id = 'shCustomiseQ';
  sq.innerHTML = desk('cDeskQ', tile('plus', SIZE.m, { cls: 'dash hlx', id: 'cEmpty', style: box(ex, ey, SIZE.m, SIZE.m) + ';position:absolute' }))
    + `<div class="qwrap" style="left:0;top:614px;width:1920px;height:232px"><div class="qcard hlx mv" id="cq">${K.q(L('怎么定制？', 'How do you build it?'))}</div></div>`;
  const deskQ = sq.querySelector('#cDeskQ'), empty = sq.querySelector('#cEmpty'), cq = sq.querySelector('#cq');

  // ---------- the answer: a wish becomes a mini app, then mini apps without end ----------
  const WISH = L('做一个记账迷你应用，每月自动汇总', 'Make me a budget mini app that totals each month');
  const APPW = { x: 900, y: 300, w: 520, h: 400 };                   // the mini app's window, in the desktop
  const CATS = [[L('餐饮', 'Food'), 46], [L('购物', 'Shopping'), 36], [L('交通', 'Travel'), 18]];
  // Page 1 is the desktop (BASE, then the wish's app, then MORE); after its three rows the apps keep coming in two
  // cramped rows below, the last of them cut off by the window's bottom edge; then the pages slide past, every one as full.
  const OSLOT = (i) => [170 + 180 * (i % 6), 590 + 136 * Math.floor(i / 6)];   // the overflow rows; the second is half outside
  const POOL = [['sun', L('天气', 'Weather')], ['house', L('家务', 'Chores')], ['gauge', L('油耗', 'Mileage')], ['star', L('收藏', 'Saved')], ['folder', L('合同库', 'Contracts')],
    ['microphone', L('录音', 'Voice memos')], ['kanban', L('看板', 'Board')], ['trophy', L('打卡', 'Streaks')], ['lightbulb', L('灵感', 'Ideas')], ['gift', L('礼物', 'Gifts')],
    ['alarmClock', L('喝水', 'Water')], ['puzzle', L('小游戏', 'Puzzles')], ['globe', L('汇率', 'Currency')], ['database', L('库存', 'Stock')], ['bell', L('提醒', 'Reminders')],
    ['messagePlus', L('群通知', 'Notices')], ['hourglass', L('番茄钟', 'Focus')], ['wrench', L('报修', 'Repairs')], ['target', L('目标', 'Goals')], ['building', L('访客', 'Visitors')],
    ['clipboard', L('点名', 'Roll call')], ['chip', L('设备', 'Devices')], ['hash', L('编号', 'Numbers')], ['history', L('日记', 'Journal')], ['moon', L('睡眠', 'Sleep')],
    ['percent', L('折扣', 'Deals')], ['userPlus', L('通讯录', 'Contacts')], ['dashboard', L('仪表盘', 'Dashboard')], ['anvil', L('工单', 'Tickets')], ['pencil', L('练字', 'Handwriting')]].filter(([g]) => K.GL[g]);
  const OVER = 12, PAGES = 5, PER = 30;                              // tiles in page 1's overflow rows; pages in the track; tiles per later page
  const pageTiles = (p) => [...Array(PER)].map((_, k) => {
    const [g, n] = POOL[((p - 1) * 11 + k) % POOL.length], [x, y] = k < 18 ? SLOT(k) : OSLOT(k - 18), px = x + DESK.w * p;
    return tile(g, SIZE.m, { withCore: true, style: box(px, y, SIZE.m, SIZE.m) + ';position:absolute' }) + `<div class="lbl" style="position:absolute;left:${px - 90}px;top:${y + 58}px">${n}</div>`;
  }).join('');
  const sa = document.createElement('div');
  sa.className = 'shot'; sa.id = 'shCustomiseA';
  sa.innerHTML = desk('cDeskA', `
      ${tile('plus', SIZE.m, { cls: 'dash', id: 'cEmptyA', style: box(ex, ey, SIZE.m, SIZE.m) + ';position:absolute' })}
      ${[MINE, ...MORE, ...POOL.slice(-OVER)].map(([g, n], k) => { const [x, y] = k < 10 ? SLOT(8 + k) : OSLOT(k - 10); return tile(g, SIZE.m, { id: `cm${k}`, cls: 'mv', withCore: true, style: box(x, y, SIZE.m, SIZE.m) + ';position:absolute' })
        + `<div class="lbl mv" id="cml${k}" style="position:absolute;left:${x - 90}px;top:${y + 58}px">${n}</div>`; }).join('')}
      <div class="wish hlx" id="cWish" style="position:absolute;${box(620, 646, 1000, 76)}"><span class="pill blue">${ic('sparkles')}${L('许愿式编程', 'Vibe Coding')}</span><span class="txt" id="cWishT"></span><span class="caret" id="cCaret"></span><span class="go">${ic('arrowUp')}</span></div>
      <div class="win app mv" id="cApp" style="position:absolute;${box(APPW.x, APPW.y, APPW.w, APPW.h)}">
        <div class="tbar"><span class="ab">${ic(MINE[0])}</span><span>${MINE[1]}</span><span class="pill blue ag">${ic('sparkle')}Agent</span></div>
        <div class="ap" style="left:28px;top:84px"><div class="k">${L('本月支出', 'Spent this month')}</div><div class="v num">${money(L('¥', '$'), L(3280, 468))}</div></div>
        ${CATS.map(([c, w], k) => `<div class="ap hb" style="left:28px;right:28px;top:${206 + 52 * k}px"><span class="lab">${c}</span><span class="tr"><i class="${k ? '' : 'on'}" style="width:${w * 1.8}%"></i></span><span class="v">${w}%</span></div>`).join('')}
      </div>`);
  // the desktop's own tiles and the new ones all ride one track, so the pages slide as one; the later pages follow page 1
  const deskA = sa.querySelector('#cDeskA'), track = document.createElement('div');
  track.className = 'track';
  [...deskA.children].filter((el) => el.matches('.tile, .lbl')).forEach((el) => track.appendChild(el));
  track.insertAdjacentHTML('beforeend', [...Array(PAGES - 1)].map((_, p) => pageTiles(p + 1)).join(''));
  deskA.querySelector('.wall').after(track);
  const DOTS = 7;
  deskA.querySelector('.menubar .clock').insertAdjacentHTML('beforebegin', `<div class="pages">${[...Array(DOTS)].map((_, k) => `<i id="pg${k}"></i>`).join('')}</div>`);
  const wish = sa.querySelector('#cWish'), wishT = sa.querySelector('#cWishT'), caret = sa.querySelector('#cCaret');
  const app = sa.querySelector('#cApp'), aps = [...app.querySelectorAll('.ap, .tbar')], emptyA = sa.querySelector('#cEmptyA');
  const NEW = 10 + OVER, cms = [...Array(NEW)].map((_, k) => sa.querySelector(`#cm${k}`)), cmls = cms.map((_, k) => sa.querySelector(`#cml${k}`));
  const cores = cms.map((el) => el.querySelector('.core')), pgs = [...Array(DOTS)].map((_, k) => sa.querySelector(`#pg${k}`));
  const TYPE0 = X.S('a') + 0.05, TYPE1 = X.M('a', 0) - 0.25;
  // the app assembles as the wish is sent, holds whole through "your own mini apps", folds into its tile on "imagination"
  const MAKE = TYPE1 + 0.1, FOLD = Math.max(X.M('a', 1) - 0.05, MAKE + 1.7), FOLDD = 0.4;   // the app holds whole for about 0.8 s at least
  const PILE = FOLD + 0.2, PSTEP = 0.02;                             // then the stream: MORE into page 1, then the overflow rows
  const ARR = (k) => (k ? PILE + PSTEP * (k - 1) : FOLD + FOLDD - 0.25);
  const SLIDE0 = ARR(NEW - 1), SPEED = 1.4;                         // the pages glide past, easing in, about 1.4 pages a second
  const pageAt = (t) => { const u = Math.max(0, t - SLIDE0), e = 0.4; return u < e ? SPEED * u * u / (2 * e) : SPEED * (u - e / 2); };
  const DOT = (k) => (k < 2 ? -1 : ARR(10 + 3 * (k - 2)));             // a page dot added for every few apps that do not fit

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
      mv(wish, { o: 1 - at(t, FOLD, 0.35) });                        // its work done, the wish bar leaves room for the apps
      // the mini app: its frame, then its parts one by one; it folds into its tile in the empty place
      const f = at(t, MAKE, 0.5, out3), fold = at(t, FOLD, FOLDD);
      const [tx, ty] = SLOT(8);
      mv(app, { x: (tx - APPW.x) * fold, y: (ty - APPW.y) * fold, s: lerp(0.94, 1, f) * lerp(1, 0.18, fold), o: at(t, MAKE, 0.3) * (1 - at(t, FOLD + FOLDD - 0.2, 0.2)) });
      aps.forEach((el, k) => { el.style.opacity = at(t, MAKE + 0.15 + 0.08 * k, 0.3).toFixed(3); });
      emptyA.style.opacity = (1 - at(t, ARR(0), 0.35)).toFixed(3);
      cms.forEach((el, k) => {
        const e = at(t, ARR(k), 0.4, out3);
        mv(el, { y: 12 * (1 - e), s: lerp(0.9, 1, e), o: at(t, ARR(k), 0.25) });
        mv(cmls[k], { o: at(t, ARR(k) + 0.1, 0.3) });
        if (cores[k]) cores[k].style.opacity = at(t, ARR(k) + 0.15, 0.3).toFixed(3);
      });
      const pos = pageAt(t);
      track.style.transform = `translate3d(${(-DESK.w * pos).toFixed(1)}px,0,0)`;
      // the page dots: one until the apps outgrow the page, then more for every few; the current one follows the slide
      const cur = Math.min(DOTS - 1, Math.round(pos));
      pgs.forEach((el, k) => {
        el.style.opacity = (k < 2 ? (k ? at(t, ARR(10), 0.25) : 1) : at(t, DOT(k), 0.25)).toFixed(3);
        el.classList.toggle('on', k === cur);
      });
    }
  };

  const css = `
  .desk .wall { position: absolute; inset: 0; background: radial-gradient(70% 60% at 50% 108%, rgba(var(--blue-rgb),.16), rgba(var(--blue-rgb),0) 70%), linear-gradient(var(--surface2), var(--surface)); }
  .light .desk .wall { background: radial-gradient(70% 60% at 50% 108%, rgba(1,93,252,.14), rgba(1,93,252,0) 70%), linear-gradient(#f6f7fa, #e9edf3); }
  .desk .menubar { position: absolute; left: 0; right: 0; top: 0; height: 44px; display: flex; align-items: center; gap: 10px; padding: 0 20px; font-size: 18px; font-weight: 500; color: var(--t1);
    background: rgba(var(--ink),.03); border-bottom: 1px solid var(--hair2); white-space: nowrap; }
  .desk .menubar .clock { margin-left: auto; font-weight: 400; color: var(--t2); }
  .desk .lbl { font-size: 19px; }
  .desk .track { position: absolute; inset: 0; will-change: transform; }
  .desk .menubar .pages { position: absolute; left: 50%; transform: translateX(-50%); display: flex; gap: 10px; }
  .pages i { width: 9px; height: 9px; border-radius: 50%; background: rgba(var(--ink),.22); opacity: 0; } .pages i.on { background: var(--blue); }
  #cWish .txt { font-size: 26px; } #cWish .pill { height: 44px; font-size: 21px; }
  .app { border-radius: 20px; } .app .ab { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; background: rgba(var(--blue-rgb),.1); color: var(--blue-tx); } .app .ab .ic { font-size: 20px; color: var(--blue-tx); }
  .app .tbar .ag { margin-left: auto; height: 32px; padding: 0 12px; font-size: 17px; gap: 6px; } .app .tbar .ag .ic { font-size: 16px; }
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
      ...cms.map((_, k) => k).filter((k) => k && k % 3 === 1).map((k, j) => ['pop', ARR(k) + 0.05, { gain: 0.06 + 0.004 * j, note: [1, 2, 3, 5, 6, 8, 9, 10][j % 8] }]),   // a soft tick for every third app
      ['slide', SLIDE0 + 0.1, { gain: 0.07 }],
    ],
  };
};
