// Teaser 1, how to manage: "More and more agents. How do you manage them? / One Harness OS runs them all, sharing
// resources and memory, for less."
// The question: a crowd of agents piles up across the frame until it gets out of hand, each its own make with its own
// meter (compute, Token, a monthly bill), overlapping, while the count under them climbs fast; then the question lands
// on its card. The answer, one shot: one Harness OS window, whole
// from its cut, with empty places for the agents, the shared resources and memory, and the monthly Token cost; the agents
// fly in and take their places ("runs them all"), the shared card is marked ("sharing resources and memory"), and the
// cost card is marked as the cost of running them in one OS falls to about a third of running them apart ("for less").
TEASER_PARTS.manage = function (K, X) {
  const { L, at, out3, lerp, clamp, ic, tile, logo, box, mv, hl, lit, money, ACCENT, SIZE } = K;
  const [q0, q1] = X.q, [a0, a1] = X.a;

  // ---------- the question: a crowd of agents getting out of hand ----------
  // Thirty-five agents, each its own make, accent, icon and meter (c compute, t Token, b monthly bill), on a jittered
  // seven-by-five grid, turned a little and overlapping their neighbours. A few run at the cut; the rest arrive one after
  // another, each easing in on its own, later ones on top, while the count under them climbs faster still.
  const NAMES = [
    ['rectangleCheck', L('合同助手', 'Contracts')], ['penLine', L('周报助手', 'Weekly report')], ['bubbleLines', L('客服 Agent', 'Support')], ['eye', L('竞品监测', 'Market watch')],
    ['barChart', L('数据分析', 'Analytics')], ['appWindow', L('PPT 助手', 'Slides')], ['calendar', L('日程助手', 'Planner')], ['bookOpen', L('知识库问答', 'Knowledge Q&A')],
    ['microphone', L('会议纪要', 'Meeting notes')], ['coin', L('报销助手', 'Expenses')], ['paperPlane', L('邮件助手', 'Mail')], ['users', L('简历筛选', 'Hiring')],
    ['angleBrackets', L('代码审查', 'Code review')], ['server', L('运维巡检', 'Ops check')], ['bell', L('舆情监测', 'Brand watch')], ['globe', L('翻译助手', 'Translator')],
    ['dollarCircle', L('财务对账', 'Reconcile')], ['squareStack', L('采购助手', 'Purchasing')], ['archive', L('库存预警', 'Stock alerts')], ['shieldCheck', L('法务问答', 'Legal Q&A')],
    ['lightbulb', L('培训助手', 'Training')], ['file', L('投标助手', 'Bids')], ['target', L('销售跟进', 'Sales leads')], ['image', L('设计助手', 'Design')],
    ['userCircle', L('面试助手', 'Interviews')], ['database', L('数据清洗', 'Data cleanup')], ['clock', L('客户回访', 'Callbacks')], ['shieldHalf', L('安全审计', 'Security audit')],
    ['kanban', L('项目看板', 'Projects')], ['wrench', L('IT 支持', 'IT help')], ['chip', L('设备监控', 'Devices')], ['hourglass', L('工时统计', 'Timesheets')],
    ['messagePlus', L('社群运营', 'Community')], ['building', L('访客登记', 'Visitors')], ['quote', L('文案助手', 'Copywriter')],
  ];
  const R = ((s) => () => ((s = (s * 16807) % 2147483647) / 2147483647))(20261209);
  const MAKES = ['mac', 'card', 'phone', 'mac', 'card', 'widget'], KINDS = ['c', 't', 'b'];
  // [make, x, y, width, height, turn, accent, icon, name, meter, value]
  const AG = NAMES.map(([g, n], i) => {
    const c = i % 7, r = Math.floor(i / 7), mk = MAKES[(i * 5 + r) % MAKES.length], kind = KINDS[(i + r) % 3];
    const w = mk === 'phone' ? 180 : 224 + Math.round(22 * R()), h = mk === 'phone' ? 146 : 128;
    const x = Math.max(150 + w / 2, Math.min(1770 - w / 2, 280 + 226.7 * c + (r % 2 ? 30 : -15) + 26 * (R() * 2 - 1))), y = 184 + 158 * r + 22 * (R() * 2 - 1);   // kept clear of the safe area under the push
    const v = kind === 'c' ? 55 + Math.round(44 * R()) : kind === 't' ? `${(0.6 + 3.4 * R()).toFixed(1)}M` : 10 * Math.round(20 + 70 * R());
    return [mk, Math.round(x), Math.round(y), w, h, +(7 * R() - 3.5).toFixed(2), i % ACCENT.length, g, n, kind, v];
  });
  const CUR = L('¥', '$'), PER = L('/月', '/mo');
  const meter = (kind, v) => kind === 'c' ? `<div class="mt"><span>${L('算力', 'Compute')}</span><span class="tr"><i style="width:${v}%"></i></span><b class="num">${v}%</b></div>`
    : kind === 't' ? `<div class="mt"><span>Token</span><span class="tr"><i style="width:70%"></i></span><b class="num">${v}</b></div>`
    : `<div class="mt"><span>${L('账单', 'Bill')}</span><b class="num big">${money(CUR, L(v, Math.round(v / 7)))}<i>${PER}</i></b></div>`;
  const ORDER = AG.map((_, i) => [R(), i]).sort((p, q) => p[0] - q[0]).map(([, i]) => i);   // the order they arrive in
  const FIRST = 4;                                                   // agents already running at the cut
  const QQ = X.M('q', 0);                                            // the question's clause: "how do you manage them?"
  const P0 = q0 + 0.2, P1 = QQ - 0.4;                                // the pile-up
  const ARRIVE = (k) => P0 + (P1 - P0) * Math.pow((k - FIRST) / (AG.length - FIRST), 0.8);   // k: place in ORDER, a little faster as it goes
  const COUNT = [FIRST, 64];                                         // the count under them, from the cut to the question
  const sq = document.createElement('div');
  sq.className = 'shot'; sq.id = 'shManageQ';
  sq.innerHTML = ORDER.map((i) => { const [mk, x, y, w, h, , ac, g, n, kind, v] = AG[i]; return `<div class="win ag f-${mk} mv" id="ag${i}" style="${box(x, y, w, h)};--ac:${ACCENT[ac]}">
      <div class="ah">${mk === 'mac' ? '<span class="dots"><i></i><i></i><i></i></span>' : ''}${ic(g)}<span>${n}</span><span class="run"></span></div>${meter(kind, v)}</div>`; }).join('')
    + `<div class="pill cnt mv" id="agCnt" style="left:760px;top:914px;width:400px;justify-content:center">${ic('robot')}<span>${L('运行中的 Agent', 'Agents running')}</span><b class="num" id="agN"></b></div>
    <div class="qwrap" style="left:0;top:614px;width:1920px;height:232px"><div class="qcard hlx mv" id="mq">${K.q(L('怎么管理？', 'How do you manage them?'))}</div></div>`;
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
      <div class="tbar">${logo(30)}<span>Harness OS</span><span class="r">${ic('robot')}<span>${L(`${COUNT[1]} 个 Agent`, `${COUNT[1]} agents`)}</span></span></div>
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
  const FALL = LESS - 0.1, FALLD = 0.7;

  const draw = (t) => {
    if (t >= q0 && t < q1 + X.OUT) {
      const back = at(t, QQ - 0.1, 0.5);
      ORDER.forEach((i, k) => {
        const g = AG[i], a = k < FIRST ? 1 : at(t, ARRIVE(k), 0.5, out3), o = k < FIRST ? 1 : at(t, ARRIVE(k), 0.3);
        mv(ags[i], { y: 12 * (1 - a), r: g[5], s: lerp(0.96, 1, a) * lerp(1, 0.98, back), o: o * lerp(1, 0.92, back), blur: 2.5 * back });
      });
      const nn = String(Math.round(lerp(COUNT[0], COUNT[1], at(t, P0, P1 + 0.3 - P0, (u) => u * u * (3 - 2 * u)))));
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
      ...ORDER.slice(FIRST).filter((_, k) => k % 3 === 0).map((i, j) => ['pop', ARRIVE(FIRST + 3 * j) + 0.05, { gain: 0.06 + 0.005 * j, note: [1, 2, 3, 5, 6, 8, 9, 10][j % 8], pan: (AG[i][1] - 960) / 1400 }]),   // a soft tick for every third arrival
      ['thud', QQ - 0.05, { gain: 0.12 }],
      ...APPS.map((_, i) => ['pop', IN0 + ISTEP * i + IFLY - 0.05, { gain: 0.05, note: 5 }]).filter((_, i) => i % 3 === 0),
      ['slide', FALL, { gain: 0.06, dur: FALLD }],
      ['ding', FALL + FALLD, { gain: 0.18, note: 5 }],
    ],
  };
};
