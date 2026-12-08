// The teaser's picture. Product-grade elements in the DOM (windows, cards, tiles, a bill, an eval chart), and one draw(t)
// that sets every style from the time alone, so any frame can be rendered on its own.
//
// The story, one focal object at a time: one Harness window takes on code, operations and email; the code works and
// the other two come out wrong (the email in the sidebar). Niche AI subscriptions pile up around it, each with a monthly
// price, and the monthly total climbs past the budget. PenguinHarness lands in the middle and a download completes;
// the pile shrinks into uniform app tiles that file into one platform under the mark, and the platform becomes the
// dock. A Token bill: the same monthly total falls back below the budget line and turns from red to blue. One app
// leaves the dock and lands on the bill's frame, which becomes its eval card, where four versions, v1 to v4, rise one
// after another, each scoring higher. The rest fades, and the mark rises out of the dock to the end card.
//
// The pace is calm: each movement eases in and out without overshoot, and each focal state holds still for about
// 0.6 s before the next one moves. The layout keeps v8's rules. Everything but fills and light stays inside SAFE, also in motion and under the camera
// push. Tiles come in the sizes of SIZE only. The mark (#mark: the tile and the name) is one element that only moves
// and scales, so it looks the same when it lands, at the head of the platform, on the dock and on the end card.
window.TeaserScene = function (world, lockup, B, EN, LIGHT) {
  const W = 1920, SAFE = { l: 120, r: 1800, t: 90, b: 990 };
  const SIZE = { s: 64, m: 96, l: 144, xl: 208 };
  const L = (zh, en) => (EN ? en : zh);
  const clamp = (v) => Math.max(0, Math.min(1, v)), lerp = (a, b, u) => a + (b - a) * u;
  const inOut = (u) => u * u * u * (u * (u * 6 - 15) + 10);
  const out3 = (u) => 1 - (1 - u) ** 3;                              // arrivals: eased out, no overshoot
  const quint = (u) => 1 - (1 - u) ** 5;
  const at = (t, a, d, e = inOut) => e(clamp((t - a) / d));
  const mixc = (a, b, u) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], u)))})`;
  // the colours the scene sets itself, per theme; the rest are in index.html, where #film.light overrides the dark values.
  // Light: index.html's tokens, the text greys as they show on white (--t1 and --t3), the red, the blue for lines and for text
  const P = LIGHT
    ? { ink: [37, 41, 49], red: [214, 54, 59], blue: [47, 110, 246], fill: [0.1, 0.04, 0.12], muted: [108, 111, 116], lit: [13, 88, 236], glow: [47, 110, 246, 0.05, 0.08] }
    : { ink: [235, 238, 245], red: [255, 98, 98], blue: [92, 150, 255], fill: [0.13, 0.05, 0.18], muted: [150, 156, 170], lit: [138, 180, 255], glow: [47, 123, 255, 0.18, 0.12] };
  const INK = P.ink, RED = P.red, BLUE = P.blue;

  // ---------- when things happen ----------
  const FEED = 2, T = [0.25, 1.1, 1.25], TD = [1.0, 1.85, 1.85];   // the tasks start, and come back: code and operations in the feed, email in the sidebar
  const PUSH = 2.35, SUB = (i) => 2.45 + 0.18 * i;                  // the window steps back; each subscription lands
  const DIM = 4.72, SHOW = 4.68, HIT = B(8);                        // the pile dims; the mark fades in; it lands
  const DL = 4.95, DONE = DL + 0.52, LIFT = 6.1, FILE = 6.12, PARK = 7.3;   // the download runs, completes; the platform; the dock
  const BILL = 7.62, FALL = 7.82, SETTLE = 8.9;                      // the bill comes, its total falls and settles
  const GO = 9.45, START = GO + 0.75, M0 = GO + 0.05, M1 = M0 + 0.4; // the app leaves the dock for the bill's frame, which becomes its eval card
  const VERS = [9.8, 10.4, 11.0, 11.6], RISE = 0.7;                 // a version bar rises, v1 to v4, each scoring higher
  const OUT = 12.62, GROW = 12.72, LAND = 13.4;                     // the rest fades; the mark rises to the end card

  // ---------- the line icons (PenguinHarness's own set, src/glyphs.js) ----------
  const G = {
    penLine: 'M12 20h9M16.5 3.5a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z',
    bubbleLines: 'M8 10h8M8 14h5M21 12a9 9 0 1 1-4-7.5',
    layoutGrid: 'M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM15 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM15 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z',
    microphone: 'M9 11V6a3 3 0 016 0v5a3 3 0 01-6 0zM5 10v1a7 7 0 0014 0v-1M12 18v3m-3 0h6',
    image: 'M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM3 15l5-5 4 4 3-3 6 6',
    globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a13 13 0 0 1 0 18 13 13 0 0 1 0-18z',
    quote: 'M9.5 6.5C7 7.5 5.5 9.5 5.5 12.5v4h5v-5h-3c0-1.8.9-3.1 2.6-3.8zM19.5 6.5c-2.5 1-4 3-4 6v4h5v-5h-3c0-1.8.9-3.1 2.6-3.8z',
    barChart: 'M4 20V10m6 10V4m6 16v-7m4 7H2',
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    robot: 'M12 8V4H8M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM2 14h2M20 14h2M9 13h.01M15 13h.01M10 16.5s.8 1 2 1 2-1 2-1',
    checkCircle: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm-3.5-9.2 2.4 2.5 4.6-4.8',
    alertCircle: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v4m0 4h.01',
    check: 'M5 13l4 4L19 7',
    download: 'M12 4v11m0 0 4-4m-4 4-4-4M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3',
    coin: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-15v12m2.6-9.3c-.5-.8-1.5-1.2-2.6-1.2-1.5 0-2.7.8-2.7 2 0 2.7 5.4 1.3 5.4 4 0 1.2-1.2 2-2.7 2-1.2 0-2.2-.5-2.7-1.4',
    messagePlus: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM12 7v6M9 10h6',
    chip: 'M5 5h14v14H5zM9 9h6v6H9zM7.5 5V2.4M12 5V2.4M16.5 5V2.4M7.5 19v2.6M12 19v2.6M16.5 19v2.6M5 7.5H2.4M5 12H2.4M5 16.5H2.4M19 7.5h2.6M19 12h2.6M19 16.5h2.6',
    puzzle: 'M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z',
    trophy: 'M7 4h10v5a5 5 0 0 1-10 0V4zM7 5H4v1a3 3 0 0 0 3 3m10-4h3v1a3 3 0 0 1-3 3M12 14v4m-4 0h8',
    database: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
    chevronDown: 'M6 9l6 6 6-6',
    arrowUp: 'M12 19V5m-6 6 6-6 6 6',
    plus: 'M12 5v14M5 12h14',
    file: 'M6 3h8l4 4v14H6zM14 3v4h4',
    dashboard: 'M4 3h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM15 3h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM15 12h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zM4 16h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z',
    bookOpen: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
  };
  const ic = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24"><path d="${G[name]}"/></svg>`;
  const spinner = '<svg class="ic spin" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 1-9 9" /></svg>';
  const OCTO = `<svg viewBox="0 0 24 24" class="octo"><path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56C20.21 21.38 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/></svg>`;

  // ---------- the subscriptions: icon, name, monthly price; the tile's label on the platform ----------
  const CUR = L('¥', '$'), PER = L('/月', '/mo'), BUDGET = L(800, 120), AFTER = L(386, 62);
  const SUBS = [
    ['penLine', L('AI 写作', 'AI Writer'), L(99, 20), L('写作', 'Writer')],
    ['bubbleLines', L('AI 客服', 'AI Support'), L(149, 25), L('客服', 'Support')],
    ['layoutGrid', L('AI 表格', 'AI Sheets'), L(199, 30), L('表格', 'Sheets')],
    ['microphone', L('AI 会议纪要', 'AI Meeting Notes'), L(69, 10), L('纪要', 'Notes')],
    ['image', L('AI 设计', 'AI Design'), L(259, 40), L('设计', 'Design')],
    ['globe', L('AI 翻译', 'AI Translate'), L(89, 15), L('翻译', 'Translate')],
    ['quote', L('AI 营销文案', 'AI Ad Copy'), L(169, 25), L('文案', 'Ad copy')],
    ['barChart', L('AI 数据分析', 'AI Analytics'), L(299, 50), L('分析', 'Analytics')],
    ['users', L('AI 招聘', 'AI Recruiting'), L(129, 20), L('招聘', 'Hiring')],
  ];
  const TOTAL = SUBS.reduce((s, q) => s + q[2], 0);
  const money = (v) => CUR + Math.round(v).toLocaleString('en-US');
  // where each card comes to lie, around the window that stepped back: x, y, turn (degrees)
  const LIE = [[340, 236, -2.5], [1580, 252, 2], [454, 432, 1.8], [1468, 448, -1.6], [318, 624, 1.4], [1600, 642, -2.2], [444, 822, -1.8], [1478, 832, 2.4], [960, 890, -1]];
  // the apps on the platform and the dock: the Harness from the opening first, then the subscriptions; the one that evolves
  const APPS = [['robot', L('Harness', 'Harness')], ...SUBS.map((q) => [q[0], q[3]])];
  const ORDER = [0, 2, 3, 4, 5, 6, 7, 8, 1, 9];                    // app → slot: the analytics app sits second, nearest its eval card's header
  const EVOLVES = 8;                                                 // APPS index of the analytics app
  const SCORES = [62, 74, 85, 93];                                   // its eval score, version by version
  // the eval card, in its own coordinates: the slot of the app's tile in the header, the bars' baseline, the bars
  const EV = { x: 960, y: 480, w: 1120, h: 660, tile: [96, 88], base: 578, H: 360, bw: 148, bx: (k) => 176 + 256 * k };

  // ---------- build the elements ----------
  const TASKS = [
    { title: L('写一个登录接口', 'Write a login API'), ask: L('写一个登录接口，带测试', 'Write a login API, with tests'), ok: true },
    { title: L('做运营数据看板', 'Build an ops dashboard'), ask: L('做一份本周的运营数据看板', 'Build this week’s ops dashboard'), ok: false },
    { title: L('回复客户邮件', 'Reply to a customer'), ask: L('帮我回复这封客户邮件', 'Reply to this customer email for me'), ok: false },
  ];
  const code = [
    '<span class="k">export async function</span> <span class="f">login</span>(req: Request) {',
    '  <span class="k">const</span> { email, password } = <span class="k">await</span> req.json();',
    '  <span class="k">const</span> user = <span class="k">await</span> db.users.verify(email, password);',
    '  <span class="k">return</span> user ? session.create(user.id) : error(<span class="s">401</span>);',
    '}',
  ];
  // a card's header carries its status: running, then right (blue) or quietly wrong (red)
  const head = (icon, title, done, bad) => `<div class="ch">${ic(icon)}<span>${title}</span><span class="r st">
    <span class="run">${spinner}${L('运行中', 'Running')}</span>${done ? `<span class="okv ok">${ic('checkCircle')}${done}</span>` : `<span class="badv chip bad">${ic('alertCircle')}${bad}</span>`}</span></div>`;
  const cards = [
    `${head('file', 'auth.ts', L('测试通过 12/12', '12/12 tests passed'))}
     <div class="code">${code.map((l, i) => `<div class="ln"><i>${i + 1}</i>${l}</div>`).join('')}</div>`,
    `${head('dashboard', L('运营看板 · 本周', 'Ops dashboard · this week'), '', L('数据源未连接', 'No data source'))}
     <div class="kpis">${[L('活跃用户', 'Active users'), L('转化率', 'Conversion'), L('留存', 'Retention')].map((s) => `<div class="kpi"><span>${s}</span><b>—</b></div>`).join('')}</div>
     <div class="empty"><span>${L('暂无数据', 'No data')}</span></div>`,
  ];
  const NAV = [['messagePlus', L('新对话', 'New chat')], ['robot', L('智能体', 'Agents')], ['chip', L('模型库', 'Models')], ['puzzle', L('插件市场', 'Plugins')], ['barChart', L('成本中心', 'Cost Center')], ['trophy', L('评估中心', 'Evaluation Center')]];
  const tile = (name, cls = '') => `<div class="tile ${cls}">${ic(name)}</div>`;
  world.innerHTML = `
  <div id="win" class="win">
    <div class="side">
      <div class="dots"><i></i><i></i><i></i></div>
      <div class="ws">demo ${ic('chevronDown')}</div>
      <div class="nav">${NAV.map(([i, s]) => `<div>${ic(i)}<span>${s}</span></div>`).join('')}</div>
      <div class="sec">SESSION</div>
      ${TASKS.map((q, k) => `<div class="sess" style="top:${420 + 48 * k}px"><span class="sti">${spinner}${ic('checkCircle', 'ok')}${ic('alertCircle', 'bad')}</span><span>${q.title}</span></div>`).join('')}
      <div class="user"><b>D</b>demo</div>
    </div>
    <div class="main">
      <div class="hd">${TASKS.slice(0, FEED).map((q) => `<span class="ti">${q.title}</span>`).join('')}
        <span class="meta"><span>${ic('database')}18.2k</span><span>${ic('clock')}2.4s</span></span></div>
      <div class="feed"><div class="scroll">${TASKS.slice(0, FEED).map((q, k) => `<div class="blk" style="top:${18 + 272 * k}px">
        <div class="ask">${q.ask}</div><div class="card">${cards[k]}</div></div>`).join('')}</div></div>
      <div class="cmp"><span class="phd">${L('输入消息，Enter 发送', 'Message, Enter to send')}</span>
        <span class="tools">${ic('plus')}<span class="pill">${ic('bookOpen')}${L('技能', 'Skills')}</span></span><span class="send">${ic('arrowUp')}</span></div>
    </div>
  </div>
  ${SUBS.map((q) => `<div class="sub"><div class="sn">${q[1]}</div><div class="pr"><b>${money(q[2])}</b><i>${PER}</i></div></div>`).join('')}
  <div id="total"><div class="lb">${L('每月订阅', 'Subscriptions per month')}</div><div class="n"><span class="v"></span><span class="u">${PER}</span></div>
    <div class="bd">${L('预算', 'Budget')} ${money(BUDGET)}${PER}</div></div>
  <div id="dl"><div id="dlb"><div class="fill"></div><span class="lab a">${ic('download')}${L('下载', 'Download')}</span><span class="lab b">${ic('check')}${L('已下载', 'Downloaded')}</span></div>
    <div id="gh">${OCTO}<span>${L('开源 · GitHub', 'Open source · GitHub')}</span></div></div>
  <div id="plat"></div><div id="pdiv" class="hair"></div><div id="ddiv" class="hair v"></div>
  ${APPS.map(([i]) => tile(i, 'app')).join('')}
  ${APPS.map(([, s]) => `<div class="lbl">${s}</div>`).join('')}
  <div id="bill">
    <div class="bh"><span class="ib">${ic('coin')}</span>${L('Token 账单', 'Token bill')}</div><span class="pill">${L('本月', 'This month')}</span>
    <div class="bn"><span class="v"></span><span class="u">${PER}</span></div>
    <div class="dc">${ic('arrowUp')}<span></span></div>
    <svg class="chart" viewBox="0 0 1024 250"><defs>
      <linearGradient id="bs" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="250"><stop offset="0" stop-color="rgb(${RED})"/><stop id="bs1" stop-color="rgb(${RED})"/><stop id="bs2" stop-color="rgb(${BLUE})"/><stop offset="1" stop-color="rgb(${BLUE})"/></linearGradient>
      <linearGradient id="bf" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="250"><stop offset="0" stop-color="rgba(${RED},${P.fill[0]})"/><stop id="bf1" stop-color="rgba(${RED},${P.fill[1]})"/><stop id="bf2" stop-color="rgba(${BLUE},${P.fill[2]})"/><stop offset="1" stop-color="rgba(${BLUE},0)"/></linearGradient></defs>
      <path class="grid" d="M0 0H1024M0 250H1024"/><path id="bfill" fill="url(#bf)"/><path id="bline" fill="none" stroke="url(#bs)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path id="bbud" class="bud"/><text id="bbt" class="budt" text-anchor="end">${L('预算', 'Budget')} ${money(BUDGET)}</text><circle id="bdot" r="9"/></svg>
  </div>
  <div id="eval">
    <div class="eh"><div class="nm">${L('数据分析', 'Analytics')}</div><div class="mt">${L('评测得分', 'Eval score')}</div></div>
    <span class="pill">${ic('trophy')}${L('评估中心', 'Evaluation Center')}</span>
    <div class="base"></div>
    ${SCORES.map((_, k) => `<div class="bar" style="left:${EV.bx(k) - EV.bw / 2}px; width:${EV.bw}px"><div class="hi"></div></div>
      <div class="sc" style="left:${EV.bx(k) - 100}px"></div><div class="vl" style="left:${EV.bx(k) - 60}px; top:${EV.base + 24}px">v${k + 1}</div>`).join('')}
  </div>
  <div id="app"><div class="face f1">${ic('barChart')}</div></div>`;

  const $ = (s) => world.querySelector(s), $$ = (s) => [...world.querySelectorAll(s)];
  const E = {
    win: $('#win'), chrome: $$('.dots, .ws, .nav, .sec, .user, .hd, .cmp'), sess: $$('.sess'), titles: $$('.hd .ti'), asks: $$('.ask'), cards: $$('.card'),
    subs: $$('.sub'), total: $('#total'), totalV: $('#total .v'), totalN: $('#total .n'),
    dl: $('#dl'), fill: $('#dlb .fill'), labA: $('#dlb .a'), labB: $('#dlb .b'), gh: $('#gh'),
    plat: $('#plat'), pdiv: $('#pdiv'), ddiv: $('#ddiv'), tiles: $$('.tile.app'), lbls: $$('.lbl'),
    bill: $('#bill'), billV: $('#bill .v'), billN: $('#bill .bn'), dc: $('#bill .dc'), dcT: $('#bill .dc span'), billKids: $$('#bill .bh, #bill .pill, #bill .bn, #bill .chart'),
    bline: $('#bline'), bfill: $('#bfill'), bbud: $('#bbud'), bbt: $('#bbt'), bdot: $('#bdot'), bs: [$('#bs1'), $('#bs2'), $('#bf1'), $('#bf2')],
    eval: $('#eval'), evIn: $$('#eval .eh, #eval .pill, #eval .base'), bars: $$('#eval .bar'), his: $$('#eval .hi'), scs: $$('#eval .sc'), vls: $$('#eval .vl'), app: $('#app'),
    name: lockup.querySelector('#name'), sheen: lockup.querySelector('#sheen'),
  };
  const lines = $$('.code .ln');

  // ---------- the camera: a slow push in each shot, eased back under the next big movement, never over a still focal
  // state; the dock does not move. A shot: [starts, push peaks, back to 0] ----------
  const SHOTS = [[0, PUSH, PUSH + 0.6], [PUSH + 0.6, DIM, HIT], [HIT, PARK, PARK + 0.5], [PARK + 0.5, GO, GO + 0.6], [GO + 0.6, OUT, OUT + 0.5]];
  let push = 0;
  const camera = (t) => {
    const s = SHOTS.find(([a, , e]) => t >= a && t < e); if (!s) return 0;
    const [a, h, e] = s;
    return 0.015 * (inOut(clamp((t - a) / (h - a))) - inOut(clamp((t - h) / (e - h))));
  };
  // place an element by its middle; depth 1 moves with the camera, 0 stays, between is parallax
  const put = (el, x, y, { s = 1, r = 0, o = 1, blur = 0, depth = 1, rx = 0 } = {}) => {
    if (o <= 0.002) { if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden'; return; }
    const k = 1 + push * depth, X = 960 + (x - 960) * k, Y = 540 + (y - 540) * k;
    el.style.visibility = 'visible';
    el.style.transform = `translate(${X.toFixed(2)}px, ${Y.toFixed(2)}px) translate(-50%, -50%)${rx ? ` perspective(1800px) rotateX(${rx.toFixed(3)}deg)` : ''} rotate(${r.toFixed(3)}deg) scale(${(s * k).toFixed(4)})`;
    el.style.opacity = Math.min(1, o).toFixed(3);
    el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
  };
  const show = (el, o) => { el.style.opacity = clamp(o).toFixed(3); };

  // ---------- the mark: middle and tile size over time ----------
  const wide = () => lockup.offsetWidth || 1350, lockW = (T0) => wide() * T0 / SIZE.xl;
  const DOCK = { y: 930, T: SIZE.s, pad: 20, gap: 28, step: SIZE.s + 16, h: 104 };
  const dockAt = () => {
    const lw = lockW(DOCK.T), w = 2 * DOCK.pad + lw + 2 * DOCK.gap + 1 + 9 * DOCK.step + DOCK.T, x0 = (W - w) / 2;
    const div = x0 + DOCK.pad + lw + DOCK.gap;
    return { x0, w, mark: x0 + DOCK.pad + lw / 2, tile: x0 + DOCK.pad + DOCK.T / 2, div, slot: (i) => div + 1 + DOCK.gap + DOCK.T / 2 + i * DOCK.step };
  };
  const PLAT = { x: 960, y: 548, w: 1120, h: 616, head: 368, div: 474 };
  const platSlot = (i) => [960 + ((i % 5) - 2) * 192, i < 5 ? 568 : 728];
  const END = [960, EN ? 380 : 400, SIZE.xl];
  const pose = (t) => {
    const D = dockAt(), a = [960, 470, SIZE.xl], b = [960, PLAT.head, SIZE.l], d = [D.mark, DOCK.y, DOCK.T];
    const u = at(t, LIFT, 0.6), v = at(t, PARK + 0.06, 0.75), w = at(t, GROW, LAND - GROW);
    return a.map((_, i) => lerp(lerp(lerp(a[i], b[i], u), d[i], v), END[i], w));
  };

  // ---------- the bill: the month's cost, falling back below the budget ----------
  const CH = { w: 1024, h: 250, max: TOTAL * 1.22 };
  const cost = (x) => {                                              // x 0..1 across the month → the monthly rate
    const down = inOut(clamp((x - 0.2) / 0.42));
    return lerp(TOTAL, AFTER, down) + TOTAL * 0.014 * (Math.cos(x * 31) - 1) * (1 - 0.5 * down);   // starts at the opening's total, never above it
  };
  const cy = (v) => CH.h * (1 - v / CH.max);
  const budgetY = cy(BUDGET);
  E.bbud.setAttribute('d', `M0 ${budgetY.toFixed(1)}H${CH.w}`); E.bbt.setAttribute('x', CH.w - 4); E.bbt.setAttribute('y', (budgetY - 14).toFixed(1));
  E.bs.forEach((s, i) => s.setAttribute('offset', (budgetY / CH.h + (i % 2 ? 0.0005 : 0)).toFixed(4)));

  // ---------- the grain: one fixed noise tile, the same in every frame ----------
  const grain = document.getElementById('grain');
  if (grain) {
    const n = document.createElement('canvas'); n.width = n.height = 256; const g = n.getContext('2d'), img = g.createImageData(256, 256);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < img.data.length; i += 4) { const v = 255 * rnd(); img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    g.putImageData(img, 0, 0); grain.style.backgroundImage = `url(${n.toDataURL()})`;
  }
  const key = document.getElementById('key');

  const draw = (t) => {
    push = camera(t);
    const D = dockAt();

    // ---- the one Harness: arrives, takes three tasks, steps back, dims, and goes into a tile ----
    {
      const a = at(t, 0, 0.8, out3), back = at(t, PUSH, 0.85), dim = at(t, DIM, 0.4), gone = at(t, FILE, 0.3);
      const s = lerp(1, 0.66, back) * lerp(1, 0.94, dim) * lerp(1, 0.5, gone);   // it arrives at full size: its text layer is drawn at that size
      put(E.win, 960, 540 + 28 * (1 - a), { s, o: a * lerp(1, 0.9, back) * lerp(1, 0.9, dim) * (1 - gone), blur: 2.5 * back + 4 * dim, rx: 6 * (1 - a), depth: lerp(1, 0.5, back) });
      if (gone < 1) {
        // the focus pull: once the operations card comes back wrong, the rest of the window steps down a little, so it is the one thing to look at
        const FOCUS = 0.88, keep = [lerp(1, FOCUS, at(t, TD[1], 0.4)), 1, 1];
        E.chrome.forEach((el) => { el.style.opacity = keep[0].toFixed(3); });
        TASKS.forEach((q, k) => {
          const k0 = T[k], row = at(t, k0, 0.4, out3), state = t >= TD[k] ? (q.ok ? 'ok' : 'bad') : 'run', spin = `rotate(${(t * 360) % 360}deg)`;
          E.sess[k].style.opacity = (row * keep[k]).toFixed(3); E.sess[k].style.transform = `translateX(${(-14 * (1 - row)).toFixed(2)}px)`;
          E.sess[k].classList.toggle('on', k < FEED && t >= k0 && (k === FEED - 1 || t < T[k + 1]));
          E.sess[k].dataset.state = state; E.sess[k].querySelector('.spin').style.transform = spin;
          if (k >= FEED) return;                                         // the email runs in the sidebar only
          E.titles[k].style.opacity = (at(t, k0 - 0.1, 0.25) * (k === FEED - 1 ? 1 : 1 - at(t, T[k + 1] - 0.1, 0.25))).toFixed(3);
          const ask = at(t, k0 + 0.05, 0.45, out3), cd = at(t, k0 + 0.22, 0.55, out3);
          E.asks[k].style.opacity = (ask * keep[k]).toFixed(3); E.asks[k].style.transform = `translateY(${(12 * (1 - ask)).toFixed(2)}px)`;
          E.cards[k].style.opacity = (cd * keep[k]).toFixed(3); E.cards[k].style.transform = `translateY(${(18 * (1 - cd)).toFixed(2)}px)`;
          E.cards[k].dataset.state = state; E.cards[k].querySelector('.spin').style.transform = spin;
        });
        lines.forEach((l, j) => { l.style.opacity = at(t, T[0] + 0.35 + 0.05 * j, 0.2).toFixed(3); });
      }
    }

    // ---- the subscriptions: they land around it, each with its price; the total climbs past the budget ----
    const dim = at(t, DIM, 0.4);
    const lie = (i) => {                                             // where card i is, and how it looks, before it is filed
      const [x, y, r] = LIE[i], e = out3(clamp((t - SUB(i)) / 0.7)), o = at(t, SUB(i), 0.3);
      const pull = lerp(1, 0.94, dim);                               // it arrives at full size: its text layer is drawn at that size
      return { x: 960 + (x - 960) * pull, y: 540 + (y - 22 * (1 - e) - 540) * pull, r: r * lerp(1.4, 1, e), s: lerp(1, 0.94, dim), o: o * lerp(1, 0.88, dim), blur: 4 * (1 - o) + 6 * dim };
    };
    SUBS.forEach((q, i) => {
      if (t < SUB(i)) { put(E.subs[i], 0, 0, { o: 0 }); return; }
      const c = lie(i), filed = at(t, FILE + 0.02 * i, 0.25);
      put(E.subs[i], c.x, c.y, { s: c.s, r: c.r, o: c.o * (1 - filed), blur: c.blur });
    });
    {
      const o = at(t, SUB(0) - 0.1, 0.5) * (1 - at(t, DIM, 0.35));
      put(E.total, 960, 540, { o, depth: 1.15 });
      if (o > 0) {
        const v = SUBS.reduce((s, q, i) => s + q[2] * at(t, SUB(i) + 0.1, 0.35, quint), 0);
        E.totalV.textContent = money(v);
        E.totalN.style.color = mixc(INK, RED, clamp((v - BUDGET) / (0.08 * BUDGET)));
      }
    }

    // ---- the mark fades in and settles on the hit; the download runs and completes ----
    const M = pose(t);
    {
      const o = at(t, SHOW, HIT - SHOW), z = lerp(1.04, 1, o);
      const docked = at(t, PARK + 0.06, 0.75) * (1 - at(t, GROW, LAND - GROW)), depth = 1 - docked;
      const k = 1 + push * depth, s = (M[2] / SIZE.xl) * z * k, X = 960 + (M[0] - 960) * k, Y = 540 + (M[1] - 540) * k;
      lockup.style.opacity = o.toFixed(3);
      lockup.style.transform = `translate(${(X - (wide() * s) / 2).toFixed(2)}px, ${(Y - (SIZE.xl * s) / 2).toFixed(2)}px) scale(${s.toFixed(4)})`;
      // a soft halo while it arrives, once in the middle and once on the end card; one slow light pass, on the end card only
      const glow = o * (1 - at(t, HIT + 0.1, 1)) + at(t, GROW + 0.3, 0.4) * (1 - at(t, LAND + 0.1, 1));
      lockup.style.filter = `drop-shadow(0 0 ${(18 + 14 * glow).toFixed(1)}px rgba(${P.glow.slice(0, 3)},${(P.glow[3] + P.glow[4] * glow).toFixed(3)}))`;
      const pos = `${(130 - 160 * at(t, LAND + 0.05, 1.5)).toFixed(2)}% 0`;
      E.name.style.backgroundPosition = pos; E.sheen.style.backgroundPosition = pos;
    }
    {
      const a = at(t, DL, 0.45, out3), o = a * (1 - at(t, LIFT - 0.05, 0.3));
      put(E.dl, 960, 702 + 12 * (1 - a), { o });
      if (o > 0) {
        const p = at(t, DL + 0.12, DONE - DL - 0.12), d = at(t, DONE, 0.2);
        E.fill.style.width = `${(100 * p).toFixed(2)}%`;
        show(E.labA, 1 - d); show(E.labB, d);
      }
    }

    // ---- the platform under the mark, the tiles filed into it; then the dock ----
    const open = at(t, LIFT + 0.05, 0.6, out3), park = at(t, PARK, 0.8), fade = at(t, OUT, 0.45);
    {
      const lw = lockW(SIZE.xl);
      const seed = { x: 960, y: 470, w: lw + 120, h: 300 }, P = PLAT, Dk = { x: 960, y: DOCK.y, w: D.w, h: DOCK.h };
      const box = ['x', 'y', 'w', 'h'].reduce((b, k) => ({ ...b, [k]: lerp(lerp(seed[k], P[k], open), Dk[k], park) }), {});
      const depth = 1 - park;
      E.plat.style.width = `${box.w.toFixed(1)}px`; E.plat.style.height = `${box.h.toFixed(1)}px`; E.plat.style.borderRadius = `${lerp(40, 28, park).toFixed(1)}px`;
      put(E.plat, box.x, box.y, { o: open * (1 - fade), depth });
      put(E.pdiv, 960, PLAT.div, { o: open * (1 - at(t, PARK - 0.05, 0.22)) * 0.9 });
      put(E.ddiv, D.div, DOCK.y, { o: at(t, PARK + 0.45, 0.35) * (1 - at(t, OUT, 0.3)), depth: 0 });
    }
    APPS.forEach((q, i) => {
      const slot = ORDER[i], [px, py] = platSlot(slot), dx = D.slot(slot);
      let x, y, s, r = 0, o = 1, blur = 0, depth = 1;
      if (i === 0) {                                                 // the Harness from the opening becomes a tile where its window was
        const e = at(t, FILE, 0.6);
        x = lerp(960, px, e); y = lerp(540, py, e) - 18 * Math.sin(Math.PI * e); s = lerp(1.5, 1, e); o = at(t, FILE, 0.2);
      } else {
        const c = lie(i - 1), e = at(t, FILE + 0.02 * (i - 1), 0.6), rad = (c.r * Math.PI) / 180, ox = -88 * c.s;
        const cx = c.x + ox * Math.cos(rad), cyy = c.y + ox * Math.sin(rad);
        x = lerp(cx, px, e); y = lerp(cyy, py, e) - 20 * Math.sin(Math.PI * e); s = lerp((SIZE.s / SIZE.m) * c.s, 1, e); r = c.r * (1 - e);
        o = t < SUB(i - 1) ? 0 : lerp(c.o, 1, e); blur = c.blur * (1 - e);
      }
      const e2 = at(t, PARK + 0.015 * slot, 0.75);
      x = lerp(x, dx, e2); y = lerp(y, DOCK.y, e2); s = lerp(s, SIZE.s / SIZE.m, e2); depth = 1 - e2;
      o *= 1 - at(t, OUT, 0.4);                                      // at the end the dock fades and the mark rises out of it
      if (i === EVOLVES && t >= GO) o = 0;                          // it is out, heading its eval card
      put(E.tiles[i], x, y, { s, r, o, blur, depth });
      put(E.lbls[i], px, py + 74, { o: at(t, FILE + 0.25 + 0.012 * slot, 0.25) * (1 - at(t, PARK - 0.05, 0.22)) });
    });

    // ---- the bill: the monthly total falls back below the budget and turns blue; then its frame becomes the eval card ----
    {
      const a = at(t, BILL, 0.6, out3), m = at(t, M0, M1 - M0), o = t < M1 ? at(t, BILL, 0.6) : 0;
      E.bill.style.height = `${lerp(620, EV.h, m).toFixed(1)}px`;    // the frame grows to the eval card's box while its contents leave
      put(E.bill, 960, lerp(470 + 20 * (1 - a), EV.y, m), { o });
      if (o > 0) {
        const keep = 1 - at(t, M0, 0.28);
        E.billKids.forEach((el) => { el.style.opacity = keep.toFixed(3); });
        const h = at(t, FALL, SETTLE - FALL), x1 = Math.max(0.004, h) * CH.w, v = cost(h);
        let d = ''; for (let x = 0; x < x1; x += 6) d += `${x ? 'L' : 'M'}${x} ${cy(cost(x / CH.w)).toFixed(1)}`; d += `L${x1.toFixed(1)} ${cy(v).toFixed(1)}`;
        E.bline.setAttribute('d', d); E.bfill.setAttribute('d', `${d}L${x1.toFixed(1)} ${CH.h}L0 ${CH.h}Z`);
        E.bdot.setAttribute('cx', x1.toFixed(1)); E.bdot.setAttribute('cy', cy(v).toFixed(1));
        const blue = clamp((BUDGET - v) / (0.06 * BUDGET) + 0.5);
        E.bdot.style.fill = mixc(RED, BLUE, blue);
        E.billV.textContent = money(h <= 0 ? TOTAL : v); E.billN.style.color = mixc(RED, BLUE, blue);
        const dc = at(t, SETTLE - 0.25, 0.45, out3);
        E.dcT.textContent = L(`节省 ${Math.round(100 * (1 - AFTER / TOTAL))}%`, `${Math.round(100 * (1 - AFTER / TOTAL))}% saved`);
        E.dc.style.opacity = (dc * keep).toFixed(3); E.dc.style.transform = `translateY(${(8 * (1 - dc)).toFixed(2)}px)`;
      }
    }

    // ---- the eval card, in the bill's frame: the app leaves the dock and lands as its header; four versions rise, each scoring higher ----
    let focus = [960, 540];
    {
      const out = at(t, OUT, 0.4), cs = lerp(1, 0.97, out), cx = EV.x, cy = EV.y;
      E.eval.classList.toggle('bare', t < M1);                       // until then the bill's frame stands in for its own
      put(E.eval, cx, cy, { s: cs, o: t >= M0 ? 1 - out : 0 });
      if (t >= M0) {
        const ein = at(t, M0 + 0.15, 0.35);
        E.evIn.forEach((el) => { el.style.opacity = ein.toFixed(3); });
        SCORES.forEach((v, k) => {
          const e = out3(clamp((t - VERS[k]) / RISE)), h = (EV.H * v) / 100 * e, next = VERS[k + 1];
          const lit = at(t, VERS[k], 0.3) * (next ? 1 - at(t, next, 0.4) : 1);         // the newest bar is the blue one, lit as it rises
          E.bars[k].style.opacity = at(t, VERS[k], 0.15).toFixed(3);
          E.bars[k].style.top = `${(EV.base - h).toFixed(2)}px`; E.bars[k].style.height = `${h.toFixed(2)}px`;
          E.his[k].style.opacity = lit.toFixed(3);
          const n = k ? Math.round(lerp(SCORES[k - 1], v, e)) : v;                     // each score counts up from the one before
          if (E.scs[k].textContent !== String(n)) E.scs[k].textContent = n;
          E.scs[k].style.opacity = at(t, VERS[k], 0.25).toFixed(3); E.scs[k].style.top = `${(EV.base - h - 58).toFixed(2)}px`;
          E.scs[k].style.color = mixc(P.muted, INK, lit); E.vls[k].style.color = mixc(P.muted, P.lit, lit);
          E.vls[k].style.opacity = at(t, VERS[k], 0.25).toFixed(3);
        });
      }
      // the analytics app: off its dock slot in a low arc, growing from its dock size to the header's, into the header's tile slot
      if (t >= GO) {
        const fly = at(t, GO, START - GO), fx = D.slot(ORDER[EVOLVES]);
        const hx = cx + (EV.tile[0] - EV.w / 2) * cs, hy = cy + (EV.tile[1] - EV.h / 2) * cs, hs = SIZE.m * cs;
        const ax = lerp(fx, hx, fly), ay = lerp(DOCK.y, hy, fly) - 50 * Math.sin(Math.PI * fly), sz = lerp(SIZE.s, hs, fly);
        put(E.app, ax, ay, { s: sz / SIZE.xl, o: 1 - out, depth: fly });   // it leaves the dock, which does not move, for the card, which does
        // the light: with the app while it flies, then over the newest bar
        const bar = EV.x - EV.w / 2 + EV.bx(0) + 256 * (at(t, VERS[1], 0.7) + at(t, VERS[2], 0.7) + at(t, VERS[3], 0.7));
        const settle = at(t, START - 0.2, 0.6);
        focus = [lerp(ax, bar, settle), lerp(ay, 520, settle)];
      } else put(E.app, 0, 0, { o: 0 });
    }

    // ---- the key light follows the focal object; the end card ----
    {
      const evo = at(t, GO + 0.1, 0.8) * (1 - at(t, OUT, 0.5));         // the light goes with the app as it flies, then over the newest bar
      const kx = lerp(960, lerp(960, focus[0], 0.5), evo), ky = lerp(lerp(lerp(540, 470, at(t, DIM, 0.4)), 520, at(t, LIFT, 0.5)), lerp(540, focus[1], 0.5), evo);
      const swell = at(t, SHOW, HIT - SHOW) * (1 - at(t, HIT + 0.1, 1.2)), ko = 0.5 + 0.12 * at(t, DIM, 0.4) + 0.12 * swell + 0.08 * at(t, GROW, 0.6);
      const kyy = lerp(ky, END[1] + 20, at(t, GROW, LAND - GROW));
      key.style.transform = `translate(${(kx - 900).toFixed(1)}px, ${(kyy - 620).toFixed(1)}px)`;
      key.style.opacity = Math.min(1, ko).toFixed(3);
      const c1 = at(t, LAND - 0.15, 0.6, out3), c2 = at(t, LAND + 0.05, 0.6, out3);   // they rise in once the mark is clear of them
      const claim = document.getElementById('claim'), repo = document.getElementById('repo');
      claim.style.opacity = at(t, LAND - 0.15, 0.6).toFixed(3); claim.style.transform = `translateY(${(16 * (1 - c1)).toFixed(2)}px)`;
      repo.style.opacity = at(t, LAND + 0.05, 0.6).toFixed(3); repo.style.transform = `translateY(${(16 * (1 - c2)).toFixed(2)}px)`;
    }
  };

  const SUBT = SUBS.map((_, i) => SUB(i));
  return { draw, OCTO, FEED, T, TD, TASKS, PUSH, SUBT, DIM, HIT, DL, DONE, LIFT, FILE, PARK, BILL, FALL, SETTLE, GO, START, VERS, OUT, GROW, LAND, SAFE };
};
