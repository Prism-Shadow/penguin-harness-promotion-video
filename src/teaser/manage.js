// Teaser 1, how to manage: "More and more agents. How do you manage them? / One Harness OS runs them all, sharing
// resources and memory, for less."
// The question: agents pile up across the frame, each its own make with its own meter (compute, Token, a monthly bill),
// and a count climbs under them; then the question lands on its card. The answer, one shot: one Harness OS window, whole
// from its cut, with empty places for the agents, the shared resources and memory, and the monthly Token cost; the agents
// fly in and take their places ("runs them all"), the shared card is marked ("sharing resources and memory"), and the
// cost card is marked as the cost of running them in one OS falls to about a third of running them apart ("for less").
TEASER_PARTS.manage = function (K, X) {
  const { L, at, out3, lerp, clamp, ic, tile, logo, box, mv, hl, lit, money, ACCENT, SIZE } = K;
  const [q0, q1] = X.q, [a0, a1] = X.a;

  // ---------- the question: agents piling up ----------
  // [make, x, y, width, height, turn, accent, icon, name, meter: c compute, t Token, b monthly bill, value]
  const AG = [
    ['mac', 330, 210, 250, 140, -2.4, 0, 'rectangleCheck', L('合同助手', 'Contracts'), 'c', 72],
    ['card', 742, 186, 232, 140, 1.6, 1, 'penLine', L('周报助手', 'Weekly report'), 't', '1.2M'],
    ['phone', 1170, 206, 196, 150, -1.2, 2, 'bubbleLines', L('客服 Agent', 'Support'), 'b', 860],
    ['mac', 1580, 226, 250, 140, 2.2, 3, 'eye', L('竞品监测', 'Market watch'), 'c', 91],
    ['card', 262, 482, 232, 140, 1.8, 4, 'barChart', L('数据分析', 'Analytics'), 't', '3.4M'],
    ['mac', 640, 452, 240, 140, -2.0, 5, 'appWindow', L('PPT 助手', 'Slides'), 'b', 420],
    ['card', 1290, 462, 232, 140, 2.6, 6, 'calendar', L('日程助手', 'Planner'), 'c', 64],
    ['phone', 1650, 506, 196, 150, -1.8, 7, 'bookOpen', L('知识库问答', 'Knowledge Q&A'), 't', '2.1M'],
    ['mac', 380, 770, 250, 140, 1.4, 1, 'microphone', L('会议纪要', 'Meeting notes'), 'b', 310],
    ['card', 790, 796, 232, 140, -1.6, 3, 'coin', L('报销助手', 'Expenses'), 'c', 83],
    ['mac', 1190, 776, 240, 140, 2.0, 5, 'paperPlane', L('邮件助手', 'Mail'), 't', '0.9M'],
    ['card', 1590, 792, 232, 140, -2.2, 0, 'users', L('简历筛选', 'Hiring'), 'b', 540],
  ];
  const CUR = L('¥', '$'), PER = L('/月', '/mo');
  const meter = (kind, v) => kind === 'c' ? `<div class="mt"><span>${L('算力', 'Compute')}</span><span class="tr"><i style="width:${v}%"></i></span><b class="num">${v}%</b></div>`
    : kind === 't' ? `<div class="mt"><span>Token</span><span class="tr"><i style="width:70%"></i></span><b class="num">${v}</b></div>`
    : `<div class="mt"><span>${L('账单', 'Bill')}</span><b class="num big">${money(CUR, EN_BILL(v))}<i>${PER}</i></b></div>`;
  function EN_BILL(v) { return L(v, Math.round(v / 7)); }
  const FIRST = 3;                                                   // agents already running at the cut; the rest arrive one by one
  const QQ = X.M('q', 0);                                            // the question's clause: "how do you manage them?"
  const ARRIVE = (i) => q0 + 0.25 + (i - FIRST) * ((QQ - 0.45 - q0 - 0.25) / (AG.length - FIRST));
  const sq = document.createElement('div');
  sq.className = 'shot'; sq.id = 'shManageQ';
  sq.innerHTML = AG.map(([mk, x, y, w, h, r, ac, g, n, kind, v], i) => `<div class="win ag f-${mk} mv" id="ag${i}" style="${box(x, y, w, h)};--ac:${ACCENT[ac]}">
      <div class="ah">${mk === 'mac' ? '<span class="dots"><i></i><i></i><i></i></span>' : ''}${ic(g)}<span>${n}</span><span class="run"></span></div>${meter(kind, v)}</div>`).join('')
    + `<div class="pill cnt mv" id="agCnt" style="left:760px;top:904px;width:400px;justify-content:center">${ic('robot')}<span>${L('运行中的 Agent', 'Agents running')}</span><b class="num" id="agN"></b></div>
    <div class="qwrap" style="left:0;top:614px;width:1920px;height:232px"><div class="qcard hlx mv" id="mq">${L('怎么管？', 'How do you manage them?')}</div></div>`;
  const ags = AG.map((_, i) => sq.querySelector(`#ag${i}`)), cnt = sq.querySelector('#agCnt'), cntN = sq.querySelector('#agN'), mq = sq.querySelector('#mq');

  // ---------- the answer: one Harness OS ----------
  const WIN = { x: 960, y: 530, w: 1440, h: 740 };
  const wl = WIN.x - WIN.w / 2, wt = WIN.y - WIN.h / 2;
  const APPS = [['rectangleCheck', L('合同', 'Contracts')], ['penLine', L('周报', 'Weekly')], ['bubbleLines', L('客服', 'Support')], ['eye', L('竞品', 'Watch')],
    ['barChart', L('分析', 'Analytics')], ['appWindow', 'PPT'], ['calendar', L('日程', 'Planner')], ['bookOpen', L('知识库', 'Knowledge')],
    ['microphone', L('纪要', 'Notes')], ['coin', L('报销', 'Expenses')], ['paperPlane', L('邮件', 'Mail')], ['users', L('招聘', 'Hiring')]];
  const SLOT = (i) => [170 + 200 * (i % 4), 210 + 190 * Math.floor(i / 4)];   // in the window
  const BEFORE = L(12640, 1820), AFTER = L(4380, 630);
  const MEM = [L('客户偏好', 'Customer prefs'), L('产品资料', 'Product docs'), L('历史工单', 'Past tickets'), L('业务经验', 'Know-how')];
  const sa = document.createElement('div');
  sa.className = 'shot'; sa.id = 'shManageA';
  sa.innerHTML = `<div class="win hlx" id="os" style="${box(WIN.x, WIN.y, WIN.w, WIN.h)}">
      <div class="tbar">${logo(30)}<span>Harness OS</span><span class="r">${ic('robot')}<span>${L('12 个 Agent', '12 agents')}</span></span></div>
      ${APPS.map((_, i) => { const [x, y] = SLOT(i); return tile('plus', SIZE.m, { cls: 'dash', id: `md${i}`, style: box(x, y, SIZE.m, SIZE.m) + ';position:absolute' }); }).join('')}
      ${APPS.map(([, n], i) => { const [x, y] = SLOT(i); return `<div class="lbl" style="position:absolute;left:${x - 90}px;top:${y + 58}px">${n}</div>`; }).join('')}
      <div class="card hlx" id="mShare" style="position:absolute;left:930px;top:88px;width:470px;height:300px">
        <div class="ch" style="position:absolute;left:24px;top:22px">${ic('squareStack')}<span>${L('共享资源与记忆', 'Shared resources and memory')}</span></div>
        <div class="hb" style="position:absolute;left:24px;right:24px;top:86px"><span class="lab">${L('模型 Token', 'Model Token')}</span><span class="tr"><i class="on" style="width:64%"></i></span></div>
        <div class="hb" style="position:absolute;left:24px;right:24px;top:132px"><span class="lab">${L('算力', 'Compute')}</span><span class="tr"><i class="on" style="width:48%"></i></span></div>
        <div class="mem" style="position:absolute;left:24px;right:24px;top:184px">${MEM.map((m) => `<span class="pill">${m}</span>`).join('')}</div>
      </div>
      <div class="card hlx" id="mCost" style="position:absolute;left:930px;top:408px;width:470px;height:300px">
        <div class="ch" style="position:absolute;left:24px;top:22px">${ic('coin')}<span>${L('每月 Token 成本', 'Token cost per month')}</span></div>
        <div class="cv num" style="position:absolute;left:22px;top:66px"><span id="mCostV"></span><i>${PER}</i></div>
        <div class="hb" style="position:absolute;left:24px;right:24px;top:180px"><span class="lab">${L('各自运行', 'Apart')}</span><span class="tr"><i style="width:100%"></i></span><span class="v">${money(CUR, BEFORE)}</span></div>
        <div class="hb" style="position:absolute;left:24px;right:24px;top:230px"><span class="lab">${L('统一管理', 'In one OS')}</span><span class="tr"><i class="on" id="mAfterB" style="width:100%"></i></span><span class="v" id="mAfterV"></span></div>
      </div>
    </div>
    ${APPS.map(([g], i) => { const [x, y] = SLOT(i); return tile(g, SIZE.m, { id: `mt${i}`, cls: 'mv', style: box(wl + x, wt + y, SIZE.m, SIZE.m) }); }).join('')}`;
  const os = sa.querySelector('#os'), share = sa.querySelector('#mShare'), cost = sa.querySelector('#mCost');
  const costV = sa.querySelector('#mCostV'), afterB = sa.querySelector('#mAfterB'), afterV = sa.querySelector('#mAfterV');
  const mts = APPS.map((_, i) => sa.querySelector(`#mt${i}`)), mds = APPS.map((_, i) => sa.querySelector(`#md${i}`));
  const IN0 = X.S('a') - 0.05, ISTEP = 0.05, IFLY = 0.8;            // the agents fly in on "one Harness OS runs them all"
  const SH = X.M('a', 0), LESS = X.M('a', 1);                       // "sharing resources and memory"; "for less"
  const FALL = LESS - 0.1, FALLD = 0.9;

  const draw = (t) => {
    if (t >= q0 && t < q1 + X.OUT) {
      let n = 0;
      const back = at(t, QQ - 0.1, 0.5);
      AG.forEach((g, i) => {
        const a = i < FIRST ? 1 : at(t, ARRIVE(i), 0.5, out3); if (a > 0) n++;
        mv(ags[i], { y: 14 * (1 - a), r: g[5], s: lerp(0.96, 1, a) * lerp(1, 0.98, back), o: (i < FIRST ? 1 : at(t, ARRIVE(i), 0.3)) * lerp(1, 0.92, back), blur: 2.5 * back });
      });
      const nn = String(n + 0);
      if (cntN.textContent !== nn) cntN.textContent = nn;
      mv(cnt, { o: lerp(1, 0.92, back), blur: 2.5 * back });
      const c = at(t, QQ - 0.1, 0.6, out3);
      mv(mq, { y: 24 * (1 - c), s: lerp(0.98, 1, c), o: at(t, QQ - 0.1, 0.4) });
      hl(mq, 1);
    }
    if (t >= a0 && t < a1 + X.OUT) {
      hl(os, lit(t, X.S('a'), SH));
      hl(share, lit(t, SH, LESS - 0.1));
      hl(cost, lit(t, LESS - 0.1));
      APPS.forEach((_, i) => {
        const g = AG[i], e = at(t, IN0 + ISTEP * i, IFLY), [x, y] = SLOT(i);
        const sx = g[1] - (wl + x), sy = g[2] - (wt + y);
        mv(mts[i], { x: sx * (1 - e), y: sy * (1 - e) - 26 * Math.sin(Math.PI * e), s: lerp(0.66, 1, e), r: g[5] * (1 - e), o: at(t, IN0 + ISTEP * i, 0.25) });
        mds[i].style.opacity = (1 - at(t, IN0 + ISTEP * i + IFLY - 0.15, 0.15)).toFixed(3);   // its empty place, filled
      });
      const f = at(t, FALL, FALLD), v = lerp(BEFORE, AFTER, f);
      costV.textContent = money(CUR, v); afterV.textContent = money(CUR, v);
      afterB.style.width = `${(100 * v / BEFORE).toFixed(2)}%`;
      costV.parentElement.style.color = K.mixc(K.P.ink, K.P.lit, f);
    }
  };

  const css = `
  .ag { --ac: var(--t2); } .ag .ic { font-size: 20px; color: var(--ac); }
  .ag .ah { position: absolute; left: 0; right: 0; top: 0; height: 52px; display: flex; align-items: center; gap: 10px; padding: 0 16px; font-size: 19px; color: var(--t1); white-space: nowrap; border-bottom: 1px solid var(--hair2); }
  .ag .dots { gap: 6px; margin-right: 2px; } .ag .dots i { width: 10px; height: 10px; }
  .ag .run { margin-left: auto; width: 9px; height: 9px; border-radius: 50%; background: var(--ac); box-shadow: 0 0 0 4px rgba(var(--ink),.05); flex: none; }
  .ag.f-card { border-radius: 24px; background: var(--surface2); } .ag.f-phone { border-radius: 28px; } .ag.f-phone .ah { border-bottom: none; padding-top: 6px; }
  .ag .mt { position: absolute; left: 16px; right: 16px; bottom: 26px; display: flex; align-items: center; gap: 10px; font-size: 16px; color: var(--t3); white-space: nowrap; }
  .ag .mt .tr { position: relative; flex: 1; height: 8px; border-radius: 4px; background: rgba(var(--ink),.08); } .ag .mt .tr i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 4px; background: var(--ac); }
  .ag .mt b { font-weight: 600; font-size: 17px; color: var(--t1); } .ag .mt b.big { margin-left: auto; font-size: 26px; } .ag .mt b i { font-style: normal; font-weight: 400; font-size: 15px; color: var(--t3); margin-left: 2px; }
  .cnt { height: 52px; border-radius: 26px; font-size: 20px; gap: 10px; background: var(--surface); box-shadow: var(--lift-s); } .cnt .ic { font-size: 20px; } .cnt b { font-size: 22px; color: var(--t1); min-width: 28px; }
  #mShare .tr, #mCost .tr { height: 18px; } .mem { display: flex; flex-wrap: wrap; gap: 10px; } .mem .pill { height: 34px; font-size: 17px; background: var(--surface); }
  #mCost .cv { font-weight: 600; font-size: 72px; line-height: 1; letter-spacing: -.025em; } #mCost .cv i { font-style: normal; font-weight: 400; font-size: 24px; letter-spacing: 0; color: var(--t3); margin-left: 6px; }
  `;
  return {
    css,
    shots: [{ name: 'manage-question', el: sq, from: q0, cut: q1, focus: [960, 520] }, { name: 'manage-answer', el: sa, from: a0, cut: a1, focus: [960, 520] }],
    draw,
    sfx: [
      ...AG.slice(FIRST).map((g, k) => ['pop', ARRIVE(k + FIRST) + 0.05, { gain: 0.07 + 0.006 * k, note: [1, 2, 3, 5, 6, 8, 9, 10, 12][k], pan: (g[1] - 960) / 1400 }]),
      ['thud', QQ - 0.05, { gain: 0.12 }],
      ...APPS.map((_, i) => ['pop', IN0 + ISTEP * i + IFLY - 0.05, { gain: 0.05, note: 5 }]).filter((_, i) => i % 3 === 0),
      ['slide', FALL, { gain: 0.06, dur: FALLD }],
      ['ding', FALL + FALLD, { gain: 0.18, note: 5 }],
    ],
  };
};
