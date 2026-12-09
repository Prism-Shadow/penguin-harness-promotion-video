# 更新记录

<a href="CHANGELOG.md">English</a> | 简体中文

每一版一条，最新的在前。标题链接到成片下载页，「说明」是这一版的完整记录。

## [v10](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v10) — 三个问题

2026-12-09 · 中文 2:10.3、English 2:20.0 · [说明](docs/releases/v10.zh.md)

- 正片按新的定稿旁白重做，20 句、一句一个镜头，用三个问题来讲：这么多 Agent 怎么管理、怎么调优、怎么定制？s03 落下三张问题卡片；到 s05、s10 和 s13，对应的卡片长成这一段的标题卡，并作为小标签留在角落；s17 里三张卡片翻开，露出答案（更省钱 / 调优更轻松 / 想象力无限）。v9 的三条原则、订阅和笔记本都已删去；画面上的说法都很平实，s10 的算法架写的是调优插件做的事，s09 的 Token 成本降到约三分之一，不写具体倍数。
- 中文问号看起来是全角的了：MiSans 把 ？ 画在字框左半边，现在把它移到字框中间（`fw()`）。
- s11 换了新旁白（仅需不到 2 美元，进化后的 DeepSeek 超过 GPT）；画面上 DeepSeek v1 到 v4 依次升高，越过一条灰色的 GPT 参考线，只比高度，不印分数。03 里的“小应用”在旁白和画面上都改称“迷你应用”。
- 中文 s04 的名字读得干净了：tts 把“PenguinHarness”写成不带空格，配音就不再在末尾的 /s/ 之后多出一个短促的除阻音（“PenguinHarnessed”）。
- 配乐和音效在人声下方再压低 5 dB：每句人声现在比它们高约 28 dB（中位数；原先中文 23 dB、英文 24 dB），混音仍统一到 -16 LUFS。
- 文字有变的每一句都重新录音；段与段之间的停顿缩短；配乐 A 按新的时间轴重新对齐，仍是一次演奏，102 BPM；静止检查的段落按新镜头重写。
- 影片、预告片和画面上的文字收在新增的 [docs/script.zh.md](docs/script.zh.md) 及其英文版里。另有三支约 15 秒的预告片，一个问题一支，开头直接提出问题。
- 给 PenguinHarness README 用的 10 MB 以内版本单独发布为 [v10-readme](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v10-readme)，由新增的 `make readme-cut` 生成；GitHub 只在视频不超过这个大小时才能在 README 里直接播放。

## [v9](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v9) — 新的故事，新的画面

2026-12-07 · 中文 2:34.1、English 2:43.9 · [说明](docs/releases/v9.zh.md)

- 正片按新的定稿旁白重做，一句一个镜头：一套 Harness 不够用、订阅太贵，PenguinHarness 开源；为什么要做 Harness 的操作系统；个人 OS 的时代、许愿式调优与群体自进化；三条经典 OS 原则；应用市场、GitHub 与下载地址。三代演进一幕删去。画面换成浅色：暖调的浅灰背景、一束很淡的冷色主光和细颗粒，白色的产品窗口，深色文字，蓝色是唯一的强调色，停住的画面逐帧不变。
- 每个镜头先给出满亮度的整幅画面，不再压暗还没讲到的部分；旁白讲到哪里，就用蓝色描边、柔和的蓝光和强调色标出哪里；只有出现本身就是内容的地方才随旁白出现。镜头进场和推进时文字平滑移动，`make test` 新增一项检查来量它。
- 镜头之间不再叠化：上一个镜头淡出到背景，下一个才淡入，`make test` 逐帧检查没有一帧同时出现两个镜头。一套 Harness 被越压越多的任务压垮；十几个散装 Harness 各不相同、散乱地抢同一份算力；三条原则各有一个标题。
- 开场的鹈鹕画完后骑起车来：曲柄转动，脚踩着踏板，辐条转动，身子随踩踏起伏，一直骑到被光带扫走。DeepSeek Harness 的 16 个改造版各按自己的方式改过，窗口样式、大小、图标、名字和强调色各不相同，端正地排成三行，各有一条细线连回 DeepSeek Harness。
- 两处前后对比的读数（Token 成本、完成一项任务的用时）旁各加一张条形图：灰色是之前，蓝色是之后，从 0 起按真实比例；切入时两根条一样长，读数往下数时蓝色的条随之缩短，标的就是读数本身的数字。
- 配乐换成为这部片子写定的明亮钢琴曲：D 大调、约 100 BPM，和预告片同一套乐器、同一句旋律；整首一次连续演奏，节拍跨过每个切点都不断开。深色主题和另外两种候选配乐仍可从同一份源文件构建（`THEME=dark`、`MUSIC=B|C`）。
- 预告片按新文案另行重做，见单独的 PR「feat: the teaser, rebuilt for v9」。

## [v8](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v8) — 预告片重新排版

2026-12-05 · 中文 2:38.1、English 2:39.8（正片同 v7）· [说明](docs/releases/v8.zh.md)

- 只改 15 秒预告片的排版：画面元素全程留在安全区里，尺寸只用一套，PenguinHarness 从落在画面正中、成为平台的头部、收进底栏到片尾，都是同一个标识（logo 加白色名字）。正片与 v7 相同。

## [v7](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v7) — 一套框架，装下无数个 Harness 应用

2026-12-05 · 中文 2:38.1、English 2:39.8 · [说明](docs/releases/v7.zh.md)

- 三代演进画在一条上升的线上，无数个 Harness 应用装进一套框架；进化一幕从你的个人 OS 讲起，应用从茅草小屋长成摩天大厦，再组成工作流、群体自进化，最后通过 PenguinHarness 用上任意一种 RSI 算法。
- 另附一支 15 秒预告片：开发、市场、客服三个部门的 Agent 应用各自为政、消息互不相通，PenguinHarness 落下后把它们统一到一个平台；接着成本曲线下降、能力曲线上升，最后收成 logo。

## [v6](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v6) — 持续自进化的 Harness OS

2026-12-03 · 中文 2:35.9、English 2:37.6 · [说明](docs/releases/v6.zh.md)

- 全片围绕持续自进化的 Harness OS，收到两分半：OS 调度让 Token 账单不爆炸，群体自进化让 Agent 办事越来越高效，一次进化仅需不到 2 美元。

## [v5](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v5) — 三分钟版

2026-11-28 · 中文 3:09、English 3:04 · [说明](docs/releases/v5.zh.md)

- 恢复 v4 精简掉的内容，重录读音不准的中文句子，幕间停顿加长。

## [v4](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v4) — 两分钟精简版

2026-11-28 · 中文 2:07、English 2:05 · [说明](docs/releases/v4.zh.md)

- 两个版本压缩到两分钟左右，英文按母语重写，新增分支工作流镜头。

## [v3](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/archive-v3) — 未来感与英文版

2026-11-27 · 中文 3:26、English 3:44 · [说明](docs/releases/v3.zh.md)

- 新增英文版，画面改为深色的未来感舞台，所有元素对齐到同一套网格。

## [v2](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/archive-v2) — 鹈鹕开场与完整叙事

2026-11-27 · 中文 3:07 · [说明](docs/releases/v2.zh.md)

- 开场换成鹈鹕骑自行车的动画，新增共享记忆与 Trace、一个接口连接多种 RSI 算法两段内容。

## [v1](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/archive-v1) — 第一版

2026-11-26 · 中文 2:21 · [说明](docs/releases/v1.zh.md)

- 按 Owner 的五幕两分钟脚本完成第一版。
