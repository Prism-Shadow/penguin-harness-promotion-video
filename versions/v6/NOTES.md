# v6 — 持续自进化的 Harness OS / the self-evolving Harness OS

- 日期 Date: 2026-12-03
- 时长 Length: 2:35.9（zh），2:37.6（en）
- 语言 Languages: 中文、English
- 配音 Voices: DeepSeek TTS `tide`（中文，男声 / male），`stella`（English，女声 / female）
- 音乐 Music: huashu-motion 合成配乐 `cinematic`，96 BPM / synthesized score
- Tag: `v6`（渲染这一版的源文件所在的提交 / the commit whose source rendered this version）

## 改动

全片围绕持续自进化的 Harness OS，长度从 v5 的三分钟收到两分半，节奏沿用 v5。主线上落三点，旁白和画面都讲清楚：

1. **OS 调度让 Token 账单不爆炸。** 调度器之后新增账单曲线：散装 Harness 的曲线冲出画面，Harness OS 统一调度的曲线一直压在预算线以下。
2. **群体自进化让 Agent 办事越来越高效。** 一个 Harness OS 连起 N 个应用和 N 种 RSI 算法，接上 Agent 协作干活的画面，任务完成得越来越快。
3. **进化很省钱，一次仅需不到 2 美元。** 新增镜头：自进化闭环中间落下「仅需不到 $2」，周围应用的版本同时往上涨。

其他改动：

- 开场的提问改为「为什么要做 Harness 的操作系统？」。
- 讲的是 OS 里面的 Harness 在进化：许愿式调优一句改为「里面的每个 Harness 都能在闭环里越用越强」，画面上只有应用带版本号。
- 「任何电脑都能直接安装」从旁白移到片尾画面；Benchmark、Skill 随写随用等细节从旁白里去掉。保留口语化过渡、传统 OS 的对比、存算分离和 LlamaFactory。
- 架构一幕的三张卡片随旁白逐张展开，不再先空着等。
- 「模型Token」连读，两词之间没有停顿。
- 全片的连线改为逐笔画出，圆点在线画完之后才出发；星群的结尾不再有桌面挡在字幕后面。
- 混音一步每次运行结果一致（`tools/finalize.sh`）。

「不到 2 美元」的依据：公开的 [GDPEVO Essential 实验](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/landing/content/blog/gdpevo-self-evolution.zh.md)里，一个 Agent 在一组任务上完成一次自进化训练，平均花费 0.65 到 0.93 美元。

English: Two and a half minutes on the self-evolving Harness OS, at v5's pace. Three points land in narration and picture: OS scheduling keeps the token bill flat (a new bill chart after the scheduler), swarm self-evolution makes agents get more done, and one evolution costs under two dollars (the number lands inside the evolution loop). The opening question is now "So why build an operating system for Harnesses?", and what evolves on screen is the Harnesses inside the OS: only apps carry version numbers. "Installs on any computer" moved from the narration to the end card, the three architecture cards open one by one as their lines are spoken, 模型Token is read without a break, and the final mix is now deterministic. Behind "under two dollars": in the published GDPEVO Essential run, evolving one agent on one set of tasks cost $0.65 to $0.93 on average.

## 旁白 / Narration

### 中文（`tide`）

| 幕 Act | id | 状态 Status | 旁白 Line | v5 |
|---|---|---|---|---|
| 1 | s01 | 保留 kept | 快 2027 年了，总不能还在拿 AI 画“鹈鹕骑车”吧？ | = |
| 1 | s02 | 保留 kept | 回看 Harness 的演进：第一代 Harness，帮我们生成代码仓库； | = |
| 1 | s03 | 保留 kept | 第二代以 DeepSeek Harness 为代表，人人都能定制专属 Harness； | = |
| 1 | s04 | 保留 kept | 而今天，我们正式开源第三代 Super Harness—— PenguinHarness ：一个持续自进化的 Harness OS 底座。 | = |
| 2 | s05 | 改写 rewritten | 为什么要做 Harness 的操作系统？ | 为什么第三代一定得是“操作系统”？ |
| 2 | s06 | 改写 rewritten | 在传统方式下，十几个散装 Harness 各自为战， 抢占算力、瞬间烧光你的模型 Token。 | 在传统方式下，当你同时跑十几个散装 Harness 时， 它们各自为战，抢占算力、瞬间烧光你的模型 Token。 |
| 2 | s07 | 保留 kept | 而在 PenguinHarness 里，我们把整套 Harness 浓缩成了基础 SDK—— 每一个应用本身就是一个独立的 Harness， 能从茅草小屋一步步进化成摩天大厦； | = |
| 2 | s08 | 保留 kept | 更关键的是底层 OS 的调度。 | = |
| 2 | s09 | 重录 re-recorded | 传统 OS 调度的是 CPU 和内存， 而 Harness OS 调度的是系统资源加模型 Token。 | = |
| 2 | s10 | 改写 rewritten | 所有应用共享同一份预算，由 OS 统一调度， Token 账单再也不会爆炸。 | 在给定的资源和 Token 限额下，所有 Harness 共享同一套运行架构， 不抢资源、不爆额度， 还能把多个应用自由组合，实现更高级的自动化工作流。 |
| 2 | s10b | 改写 rewritten | 更进一步，应用之间共享记忆和 Trace， 一个应用攒下的经验，其他应用直接复用。 | 更进一步，应用之间共享记忆和 Trace： 一个应用攒下的经验，其他应用直接复用， 成本更低，进化效果更好。 |
| 3 | s11 | 保留 kept | 传统软件写完是静态的，而好的智能系统必然是活的。 | = |
| 3 | s12 | 保留 kept | Super Harness 让每个人都能成为蒂姆·库克： 用“许愿式编程”把任何 idea 变成应用， 搭出属于自己的个人 OS； | = |
| 3 | s13 | 改写 rewritten | 再来一句“许愿式调优”， 里面的每个 Harness 都能在闭环里越用越强。 | 还带来了“许愿式调优”—— 只需一句话就能启动自进化流程， 让应用在闭环里越用越强。 |
| 3 | s13b | 改写 rewritten | 同一个 Harness OS，连起 N 个应用和 N 种 RSI 算法： 群体自进化，让 Agent 办事越来越高效。 | 同一个 Harness OS 还能适配不同的 RSI 算法： 一套接口，连起 N 个应用和 N 种算法， 实现群体 Harness 自进化。 |
| 3 | s13d | 新增 new | 而且进化也很省钱， 一次仅需不到 2 美元。 | — |
| 4 | s14 | 保留 kept | 反直觉的是，这套系统的底层架构极其精简， 处处延续着经典 OS 的哲学： | = |
| 4 | s15 | 改写 rewritten | 其一是像 Unix 一样以文件为中心， App 和上下文全是有 Git 历史的文件， 天然存算分离； | 其一是以文件为中心，就像 Unix 的“一切皆文件”， 无论是 App 还是上下文， 全是有 Git 历史的文件，天然存算分离； |
| 4 | s16 | 改写 rewritten | 其二是以 CLI 作为唯一系统调用接口； | 其二是以 CLI 作为唯一系统调用接口， 用 Skill 加 CLI 替代传统方案里无数冗余的 Tool 定义； |
| 4 | s17 | 改写 rewritten | 其三是类 RSI 的自进化架构，延续类似 LlamaFactory 的思路， 由 Teacher Agent 自动优化其他 Agents。 | 其三是类 RSI 的自进化架构，延续类似 LlamaFactory 的思路， 把自进化算法与 Benchmark 集成到统一框架， 由 Teacher Agent 自动优化其他 Agents。 |
| 5 | s18 | 改写 rewritten | 就像 iOS 有 App Store， 做好的应用也能一键上架官方应用市场。 | 就像 iOS 有 App Store，我们也提供了官方应用市场， 做好的应用可以一键上架分享。 |
| 5 | s18b | 保留 kept | 从一个只会干活的工具， 到一套把想象力变成现实的个人 OS。 | = |
| 5 | s19 | 改写 rewritten | 现在，我们把这套 Super Harness 开源到了 GitHub。 | 现在，我们把这套 Super Harness 开源到了 GitHub， 任何电脑都能直接安装这套微型的 Harness OS。 |
| 5 | s19b | 保留 kept | 这是首个开源的自进化 Harness OS， 已收获 3000 多个 Star。 | = |
| 5 | s20 | 保留 kept | 欢迎访问 penguin.ooo 下载体验， 首页底部加群还能领取 50 元 Token 额度。 | = |
| 5 | s21 | 保留 kept | 开始构建你专属的 Super Harness 吧。 | = |
| 3 | s12b | 删去 removed | — | 每个人的 Harness OS 都可以不一样： 它既能扛下复杂的长任务， 也能点燃创造力，让想象力自由生长。 |

### English (`stella`)

| 幕 Act | id | 状态 Status | 旁白 Line | v5 |
|---|---|---|---|---|
| 1 | s01 | 保留 kept | It's almost 2027. Are we really still asking AI to draw a pelican riding a bicycle? | = |
| 1 | s02 | 保留 kept | Look at how far Harnesses have come. The first generation built you a code repository. | = |
| 1 | s03 | 保留 kept | The second, led by DeepSeek Harness, let anyone build their own Harness. | = |
| 1 | s04 | 保留 kept | Today, we're open-sourcing the third generation, a Super Harness: PenguinHarness. It's a Harness OS that keeps evolving on its own. | = |
| 2 | s05 | 改写 rewritten | So why build an operating system for Harnesses? | So why does generation three have to be an operating system? |
| 2 | s06 | 改写 rewritten | The old way, a dozen standalone Harnesses fight over compute and burn through your model tokens in seconds. | The old way, you run a dozen standalone Harnesses side by side. They fight over compute and burn through your tokens in seconds. |
| 2 | s07 | 保留 kept | PenguinHarness boils the whole Harness down to a core SDK. Every app is a full Harness on its own. It can start as a shed and grow into a skyscraper. | = |
| 2 | s08 | 保留 kept | But the real story is the scheduler underneath. | = |
| 2 | s09 | 保留 kept | A classic OS schedules CPU and memory. A Harness OS schedules system resources and model tokens. | = |
| 2 | s10 | 改写 rewritten | The OS schedules every app on one shared budget, so your token bill never blows up. | Within your budget, every Harness shares one runtime. No fights, no blown budgets. And apps wire together into bigger automated workflows. |
| 2 | s10b | 改写 rewritten | Better yet, apps share memory and Traces. What one app learns, every app can use. | Better yet, apps share memory and Traces. What one app learns, every app can use, so costs drop and self-evolution works better. |
| 3 | s11 | 保留 kept | Traditional software is frozen the day it ships. Good AI systems have to be alive. | = |
| 3 | s12 | 保留 kept | With Super Harness, anyone can become the Tim Cook of their own OS: Vibe Coding turns any idea into an app. | = |
| 3 | s13 | 改写 rewritten | Then Vibe Finetuning: one sentence, and every Harness in it starts evolving. | Then Vibe Finetuning: one sentence, and your apps start evolving. |
| 3 | s13b | 改写 rewritten | One Harness OS links N apps to N RSI algorithms, so your agents evolve as a swarm and get more done. | One interface links N apps to N RSI algorithms, so your Harnesses evolve together. |
| 3 | s13d | 新增 new | And it's cheap. An agent evolves for under two dollars. | — |
| 4 | s14 | 保留 kept | And here's the surprising part: under the hood, it's radically simple, and it follows classic OS design all the way down. | = |
| 4 | s15 | 改写 rewritten | One: just like Unix, everything is a file. Apps and their context live in Git, which keeps storage and compute cleanly apart. | One: everything is a file. Just like Unix, apps and context are plain files with Git history, which keeps storage and compute cleanly apart. |
| 4 | s16 | 改写 rewritten | Two: the CLI is the one system call. | Two: the CLI is the one system call. Skills plus the CLI replace the pile of tool schemas other stacks need. |
| 4 | s17 | 改写 rewritten | Three: RSI-style self-evolution. In the spirit of LlamaFactory, a teacher agent tunes the others automatically. | Three: RSI-style self-evolution. In the spirit of LlamaFactory, it brings self-evolution algorithms and benchmarks into one framework, where a teacher agent tunes your other agents automatically. |
| 5 | s18 | 改写 rewritten | And just like iOS has the App Store, there's an official app market: publish in one click. | And just like iOS has the App Store, there's an official app market. Publish what you build in one click and share it with anyone. |
| 5 | s18b | 保留 kept | From a tool that does one job to an OS of your own that turns imagination into reality. | = |
| 5 | s19 | 改写 rewritten | And starting today, this Super Harness is open source on GitHub. | And starting today, this Super Harness is open source on GitHub. It's a lightweight Harness OS that installs on any computer. |
| 5 | s19b | 保留 kept | It's the first open-source, self-evolving Harness OS, already past 3,000 stars. | = |
| 5 | s20 | 保留 kept | Get it at penguin.ooo. | = |
| 5 | s21 | 保留 kept | Start building your own Super Harness. | = |
| 3 | s12b | 删去 removed | — | Your Harness OS is yours alone: it handles complex work, sparks creativity, and lets imagination run wild. |

---

制作 Credits: 场景用 [huashu-motion](https://github.com/alchaincyf/huashu-motion) 渲染，配乐与音效由它合成；字体 MiSans（小米）与 Inter；配音 DeepSeek TTS。Rendered with huashu-motion, which also synthesized the score and effects; set in MiSans (Xiaomi) and Inter; voices by DeepSeek TTS.
