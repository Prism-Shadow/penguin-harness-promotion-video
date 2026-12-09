// Teaser 2, how to tune: "Agent not good enough? How do you tune it? / Say what you want, and it evolves on its own:
// under two dollars, better every run."
// The question: an agent's window, whole from its cut: the ask, the report it wrote with wrong figures marked, and its
// eval score below the target; the report is marked as the voice says "not good enough", then the question lands on its
// card. The answer, one shot: a wish bar over the agent's eval card. The wish is typed ("say what you want"); version
// bars rise one after another, each scoring higher, the newest in blue ("it evolves on its own", "better every run");
// the tuning cost, on the card from its cut, is marked on "under two dollars".
TEASER_PARTS.tune = function (K, X) {
  const { L, at, out3, lerp, clamp, ic, tile, box, mv, hl, lit, typed, mixc, P, SIZE } = K;
  const [q0, q1] = X.q, [a0, a1] = X.a;
  const QQ = X.M('q', 0);                                            // "how do you tune it?"

  // ---------- the question: an agent that gets it wrong ----------
  const QW = { x: 960, y: 520, w: 1180, h: 660 };
  const ROWS = [[L('华东', 'East'), '482,000', 0], [L('华南', 'South'), '3,960,000', 1], [L('华北', 'North'), '—', 1]];
  const sq = document.createElement('div');
  sq.className = 'shot'; sq.id = 'shTuneQ';
  sq.innerHTML = `<div class="win" id="tWin" style="${box(QW.x, QW.y, QW.w, QW.h)}">
      <div class="tbar"><span class="dots"><i></i><i></i><i></i></span>${ic('robot')}<span>${L('周报助手', 'Weekly report agent')}</span></div>
      <div class="ask" style="position:absolute;right:40px;top:92px">${L('把本周销售数据写成周报', 'Turn this week’s sales into a report')}</div>
      <div class="card hlx" id="tRes" style="position:absolute;left:40px;top:168px;width:1100px;height:330px">
        <div class="ch" style="position:absolute;left:24px;top:22px">${ic('file')}<span>${L('本周销售周报', 'Weekly sales report')}</span></div>
        <span class="pill bad" style="position:absolute;right:22px;top:16px">${ic('alertCircle')}<span>${L('数据有误 · 2 处', '2 wrong figures')}</span></span>
        <div class="sk" style="position:absolute;left:24px;top:84px;width:470px"><i style="width:94%"></i><i style="width:80%"></i><i style="width:88%"></i><i style="width:62%"></i><i style="width:74%"></i></div>
        <div class="tbl" style="position:absolute;left:560px;top:80px;width:514px">${ROWS.map(([r, v, bad]) => `<div class="tr${bad ? ' bad' : ''}"><span>${r}</span><span class="num">${L('¥', '$')}${v}</span>${bad ? ic('alertCircle') : ic('check')}</div>`).join('')}</div>
      </div>
      <div class="card" style="position:absolute;left:40px;top:526px;width:1100px;height:96px">
        <div class="ch" style="position:absolute;left:24px;top:36px">${ic('trophy')}<span>${L('评测得分', 'Eval score')}</span></div>
        <div class="score num" style="position:absolute;left:${L(190, 196)}px;top:18px">58<i>/100</i></div>
        <span class="pill bad" style="position:absolute;left:${L(370, 376)}px;top:30px">${L('未达标', 'Below target')}</span>
        <span class="tgt" style="position:absolute;right:26px;top:36px">${L('目标 85', 'Target 85')}</span>
      </div>
    </div>
    <div class="qwrap" style="left:0;top:614px;width:1920px;height:232px"><div class="qcard hlx mv" id="tq">${K.q(L('怎么调优？', 'How do you tune it?'))}</div></div>`;
  const tWin = sq.querySelector('#tWin'), tRes = sq.querySelector('#tRes'), tq = sq.querySelector('#tq');

  // ---------- the answer: a wish, and the agent evolving ----------
  const WISH = L('周报要简洁，数字一个都不能错', 'Keep it short, and get every number right');
  const EV = { x: 960, y: 588, w: 1180, h: 660, base: 584, H: 360, bw: 150, bx: (k) => 590 + (k - 1.5) * 230 };
  const SCORES = [58, 71, 84, 93];
  const sa = document.createElement('div');
  sa.className = 'shot'; sa.id = 'shTuneA';
  sa.innerHTML = `<div class="wish hlx" id="tWish" style="${box(960, 152, 1100, 84)}"><span class="pill blue">${ic('sparkles')}${L('许愿式调优', 'Vibe Finetuning')}</span><span class="txt" id="tWishT"></span><span class="caret" id="tCaret"></span><span class="go">${ic('arrowUp')}</span></div>
    <div class="win" id="tEval" style="${box(EV.x, EV.y, EV.w, EV.h)}">
      ${tile('penLine', SIZE.s, { style: 'position:absolute;left:40px;top:36px' })}
      <div style="position:absolute;left:128px;top:40px"><div class="nm">${L('周报助手', 'Weekly report agent')}</div><div class="mt">${L('评测得分，逐个版本', 'Eval score, version by version')}</div></div>
      <div class="cost hlx" id="tCost" style="position:absolute;right:40px;top:28px"><div class="k">${L('调优成本', 'Tuning cost')}</div><div class="v num">&lt; $2</div></div>
      <div class="base" style="position:absolute;left:44px;right:44px;top:${EV.base}px"></div>
      ${SCORES.map((_, k) => `<div class="bar" style="position:absolute;left:${EV.bx(k) - EV.bw / 2}px;width:${EV.bw}px;top:${EV.base}px;height:0"><div class="hi"></div></div>
        <div class="sc" style="position:absolute;left:${EV.bx(k) - 100}px"></div><div class="vl" style="position:absolute;left:${EV.bx(k) - 60}px;top:${EV.base + 24}px">v${k + 1}</div>`).join('')}
    </div>`;
  const wish = sa.querySelector('#tWish'), wishT = sa.querySelector('#tWishT'), caret = sa.querySelector('#tCaret'), costEl = sa.querySelector('#tCost');
  const bars = [...sa.querySelectorAll('.bar')], his = [...sa.querySelectorAll('.bar .hi')], scs = [...sa.querySelectorAll('.sc')], vls = [...sa.querySelectorAll('.vl')];
  const TYPE0 = X.S('a') + 0.05, TYPE1 = X.M('a', 0) - 0.25;
  const E1 = X.M('a', 0), E2 = X.M('a', 1), E3 = X.M('a', 2);
  const VERS = [a0 - 1, E1, lerp(E1, E2, 0.55), E3], RISE = 0.7;     // v1 stands from the cut; v2 and v3 rise on "evolves on its own", v4 on "better every run"

  const draw = (t) => {
    if (t >= q0 && t < q1 + X.OUT) {
      const back = at(t, QQ - 0.1, 0.5);
      mv(tWin, { s: lerp(1, 0.98, back), o: lerp(1, 0.92, back), blur: 2.5 * back });
      hl(tRes, lit(t, X.S('q'), QQ - 0.1));
      const c = at(t, QQ - 0.1, 0.6, out3);
      mv(tq, { y: 24 * (1 - c), s: lerp(0.98, 1, c), o: at(t, QQ - 0.1, 0.4) });
      hl(tq, 1);
    }
    if (t >= a0 && t < a1 + X.OUT) {
      typed(wishT, caret, WISH, TYPE0, TYPE1, t);
      hl(wish, lit(t, X.S('a') - 0.1, TYPE1 + 0.3));
      hl(costEl, lit(t, E2 - 0.05));
      SCORES.forEach((v, k) => {
        const e = out3(clamp((t - VERS[k]) / RISE)), h = (EV.H * v) / 100 * e, next = VERS[k + 1];
        const on = at(t, VERS[k], 0.3) * (next ? 1 - at(t, next, 0.4) : 1);   // the newest bar is the blue one
        bars[k].style.opacity = at(t, VERS[k], 0.15).toFixed(3);
        bars[k].style.top = `${(EV.base - h).toFixed(2)}px`; bars[k].style.height = `${h.toFixed(2)}px`;
        his[k].style.opacity = on.toFixed(3);
        const n = String(k ? Math.round(lerp(SCORES[k - 1], v, e)) : v);
        if (scs[k].textContent !== n) scs[k].textContent = n;
        scs[k].style.opacity = at(t, VERS[k], 0.25).toFixed(3); scs[k].style.top = `${(EV.base - h - 58).toFixed(2)}px`;
        scs[k].style.color = mixc(P.muted, P.ink, on); vls[k].style.color = mixc(P.muted, P.lit, on);
        vls[k].style.opacity = at(t, VERS[k], 0.25).toFixed(3);
      });
    }
  };

  const css = `
  .ask { height: 50px; padding: 0 22px; border-radius: 16px; background: rgba(var(--ink),.07); font-size: 20px; line-height: 50px; white-space: nowrap; color: var(--t1); }
  .tbl .tr { height: 66px; display: flex; align-items: center; gap: 18px; padding: 0 18px; border-bottom: 1px solid var(--hair2); font-size: 20px; color: var(--t2); }
  .tbl .tr:last-child { border-bottom: none; } .tbl .tr .num { margin-left: auto; font-size: 24px; font-weight: 500; color: var(--t1); } .tbl .tr .ic { font-size: 22px; color: var(--blue-tx); }
  .tbl .tr.bad .num { color: var(--red-tx); text-decoration: underline wavy rgba(214,54,59,.6); text-underline-offset: 6px; } .tbl .tr.bad .ic { color: var(--red-tx); }
  .score { font-weight: 600; font-size: 52px; line-height: 1; color: var(--red-tx); } .score i { font-style: normal; font-weight: 400; font-size: 22px; color: var(--t3); margin-left: 4px; }
  .tgt { font-size: 20px; color: var(--t3); }
  #tEval .nm { font-size: 30px; font-weight: 500; line-height: 1; } #tEval .mt { margin-top: 10px; font-size: 20px; line-height: 1; color: var(--t3); }
  #tEval .base { height: 1px; background: rgba(var(--ink),.12); }
  .cost { padding: 10px 20px 12px; border-radius: 18px; text-align: right; white-space: nowrap; } .cost.hlx { box-shadow: var(--hlring); }
  .cost .k { font-size: 20px; color: var(--t3); } .cost .v { margin-top: 2px; font-weight: 600; font-size: 56px; line-height: 1.05; letter-spacing: -.02em; color: var(--t1); }
  `;
  return {
    css,
    shots: [{ name: 'tune-question', el: sq, from: q0, cut: q1, focus: [960, 520] }, { name: 'tune-answer', el: sa, from: a0, cut: a1, focus: [960, 560] }],
    draw,
    sfx: [
      ['thud', X.S('q') + 0.1, { gain: 0.1 }],
      ['thud', QQ - 0.05, { gain: 0.1 }],
      ...VERS.slice(1).map((v, k) => ['ding', v + 0.06, { gain: 0.2, note: [5, 6, 8][k] }]),
    ],
  };
};
