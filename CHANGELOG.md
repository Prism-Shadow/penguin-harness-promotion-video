# 更新记录 / Changelog

每一版一条，最新的在前。标题链接到成片下载页，「说明」是这一版的完整记录。
One entry per version, newest first. The heading links to the films; the notes are the full record of that version.

## [v9](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v9) — 新的故事，新的画面 / a new story, a new look

2026-12-07 · 中文 2:34.1、English 2:43.9 · [说明 / notes](docs/releases/v9.md)

- 正片按新的定稿旁白重做，一句一个镜头：一套 Harness 不够用、订阅太贵，PenguinHarness 开源；为什么要做 Harness 的操作系统；个人 OS 的时代、许愿式调优与群体自进化；三条经典 OS 原则；应用市场、GitHub 与下载地址。三代演进一幕删去。画面换成浅色：暖调的浅灰背景、一束很淡的冷色主光和细颗粒，白色的产品窗口，深色文字，蓝色是唯一的强调色，停住的画面逐帧不变。
- The main film is rebuilt on the new final narration, one shot per line: one Harness isn't enough and subscriptions cost too much, so PenguinHarness goes open source; why Harnesses need an operating system; the personal OS, Vibe Finetuning and swarm evolution; three classic-OS principles; the app market, GitHub and the address. The three generations are gone. The new look is light: a warm off-white stage under one faint cool key light and a fine grain, white product windows and dark text, blue as the only accent, and resting frames that hold still.
- 每个镜头先给出满亮度的整幅画面，不再压暗还没讲到的部分；旁白讲到哪里，就用蓝色描边、柔和的蓝光和强调色标出哪里；只有出现本身就是内容的地方才随旁白出现。镜头进场和推进时文字平滑移动，`make test` 新增一项检查来量它。
- Every shot shows its whole picture first, at full strength, and marks each part as the narration reaches it with a blue edge, a soft blue glow and the accent colour, instead of darkening the rest; things arrive on their cue only where the arriving is the content. Text now moves smoothly while the camera enters and pushes in, and `make test` has a new check that measures it.
- 镜头之间不再叠化：上一个镜头淡出到背景，下一个才淡入，`make test` 逐帧检查没有一帧同时出现两个镜头。一套 Harness 被越压越多的任务压垮；十几个散装 Harness 各不相同、散乱地抢同一份算力；三条原则各有一个标题。
- Shots no longer dissolve into each other: one fades out to the background before the next fades in, and `make test` checks every frame for two shots at once. One Harness buckles under a flood of tasks; a dozen unlike Harnesses lie scattered, fighting over one machine's compute; each of the three principles carries a title.
- 开场的鹈鹕画完后骑起车来：曲柄转动，脚踩着踏板，辐条转动，身子随踩踏起伏，一直骑到被光带扫走。DeepSeek Harness 的 16 个改造版各按自己的方式改过，窗口样式、大小、图标、名字和强调色各不相同，端正地排成三行，各有一条细线连回 DeepSeek Harness。
- The opening pelican rides once it is drawn: the crank turns, its feet push the pedals, the spokes spin and it bobs in the saddle until the wipe takes it. The sixteen forks of DeepSeek Harness are each reworked their own way, in their own make, size, icon, name and accent, standing upright in rows with a fine line back to it.
- 两处前后对比的读数（Token 成本、完成一项任务的用时）旁各加一张条形图：灰色是之前，蓝色是之后，从 0 起按真实比例；切入时两根条一样长，读数往下数时蓝色的条随之缩短，标的就是读数本身的数字。
- The two before-and-after readouts, the token cost and the time per task, each gain a bar chart beside them: grey for before and blue for after, true to scale from zero; both bars start full and the blue one shrinks as the readout counts down, labelled with the readout's own figures.
- 配乐换成为这部片子写定的明亮钢琴曲：D 大调、约 100 BPM，和预告片同一套乐器、同一句旋律；整首一次连续演奏，节拍跨过每个切点都不断开。深色主题和另外两种候选配乐仍可从同一份源文件构建（`THEME=dark`、`MUSIC=B|C`）。
- The score is new, written for the film: bright piano in D major at about 100 BPM, on the teaser's instruments and with its tune, played as one performance, so the beat carries on through every cut. The dark theme and the two other candidate scores still build from the same source (`THEME=dark`, `MUSIC=B|C`).
- 预告片按新文案另行重做，见单独的 PR「feat: the teaser, rebuilt for v9」。
- The teaser is rebuilt for the new lines in its own pull request, "feat: the teaser, rebuilt for v9".

## [v8](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v8) — 预告片重新排版 / the teaser, laid out again

2026-12-05 · 中文 2:38.1、English 2:39.8（正片同 v7 / main film as in v7）· [说明 / notes](docs/releases/v8.md)

- 只改 15 秒预告片的排版：画面元素全程留在安全区里，尺寸只用一套，PenguinHarness 从落在画面正中、成为平台的头部、收进底栏到片尾，都是同一个标识（logo 加白色名字）。正片与 v7 相同。
- Only the 15-second teaser's layout changes: everything stays inside a safe area, sizes come from one scale, and PenguinHarness is one mark, the logo and the name in white, from its landing at the centre to the head of the platform, the dock and the end card. The main film is the same as v7.

## [v7](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v7) — 一套框架，装下无数个 Harness 应用 / countless Harness apps, one framework

2026-12-05 · 中文 2:38.1、English 2:39.8 · [说明 / notes](docs/releases/v7.md)

- 三代演进画在一条上升的线上，无数个 Harness 应用装进一套框架；进化一幕从你的个人 OS 讲起，应用从茅草小屋长成摩天大厦，再组成工作流、群体自进化，最后通过 PenguinHarness 用上任意一种 RSI 算法。
- The three generations stand on a climbing line and countless Harness apps settle into one framework; the evolution act opens on your own personal OS, an app grows from a shed into a skyscraper, the apps combine into workflows and evolve as a swarm, and PenguinHarness connects every app to any RSI algorithm.
- 另附一支 15 秒预告片：开发、市场、客服三个部门的 Agent 应用各自为政、消息互不相通，PenguinHarness 落下后把它们统一到一个平台；接着成本曲线下降、能力曲线上升，最后收成 logo。
- Also a 15-second teaser: three departments whose agent apps cannot talk to each other until PenguinHarness puts them on one platform; then a falling cost curve, a rising growth curve and the logo.

## [v6](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v6) — 持续自进化的 Harness OS / the self-evolving Harness OS

2026-12-03 · 中文 2:35.9、English 2:37.6 · [说明 / notes](docs/releases/v6.md)

- 全片围绕持续自进化的 Harness OS，收到两分半：OS 调度让 Token 账单不爆炸，群体自进化让 Agent 办事越来越高效，一次进化仅需不到 2 美元。
- Two and a half minutes on the self-evolving Harness OS: scheduling keeps the token bill flat, swarm self-evolution makes agents get more done, and one evolution costs under two dollars.

## [v5](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v5) — 三分钟版 / the three-minute cut

2026-11-28 · 中文 3:09、English 3:04 · [说明 / notes](docs/releases/v5.md)

- 恢复 v4 精简掉的内容，重录读音不准的中文句子，幕间停顿加长。
- Brings back what v4 condensed away, re-records mispronounced Chinese lines and lengthens the pauses between acts.

## [v4](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v4) — 两分钟精简版 / the two-minute cut

2026-11-28 · 中文 2:07、English 2:05 · [说明 / notes](docs/releases/v4.md)

- 两个版本压缩到两分钟左右，英文按母语重写，新增分支工作流镜头。
- Both cuts condensed to about two minutes, a native English rewrite and a branching-workflow shot.

## [v3](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/archive-v3) — 未来感与英文版 / the futuristic stage and the English cut

2026-11-27 · 中文 3:26、English 3:44 · [说明 / notes](docs/releases/v3.md)

- 新增英文版，画面改为深色的未来感舞台，所有元素对齐到同一套网格。
- The first English cut, a dark futuristic stage, and everything aligned on one grid.

## [v2](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/archive-v2) — 鹈鹕开场与完整叙事 / pelican opener and the full story

2026-11-27 · 中文 3:07 · [说明 / notes](docs/releases/v2.md)

- 开场换成鹈鹕骑自行车的动画，新增共享记忆与 Trace、一个接口连接多种 RSI 算法两段内容。
- An animated pelican-on-a-bicycle opener, and scenes on shared memory and Traces and on one interface for many RSI algorithms.

## [v1](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/archive-v1) — 第一版 / first cut

2026-11-26 · 中文 2:21 · [说明 / notes](docs/releases/v1.md)

- 按 Owner 的五幕两分钟脚本完成第一版。
- The first cut, from the owner's five-act, two-minute script.
