# v6 — 聚焦持续自进化的 Harness OS / focused on the self-evolving Harness OS

- 日期 Date: 2026-11-29
- 时长 Length: （渲染后填写 / filled in after the render）
- 语言 Languages: 中文、English
- 配音 Voices: DeepSeek TTS `tide`（中文，男声 / male），`stella`（English，女声 / female）
- 音乐 Music: huashu-motion 合成配乐 `cinematic`，96 BPM / synthesized score
- Tag: `v6`（渲染这一版的源文件所在的提交 / the commit whose source rendered this version）

> 草稿：旁白先行，供审阅；画面与检查结果在渲染后补全。
> Draft: the narration comes first for review; the picture and the check results are added after the render.

## 旁白 / Narration

主线：一个持续自进化的 Harness OS，上面的每个应用和 OS 自己都在越用越强。每一幕都落在这条主线上：

The spine: a Harness OS that keeps evolving, where every app and the OS itself get stronger with use. Each act lands on it:

| 幕 Act | 讲什么 What it says | 怎么落在主线上 How it serves the thesis |
|---|---|---|
| 1 | 鹈鹕开场，三代 Harness，PenguinHarness 登场 | 三代的分界是「谁让它变强」：一次生成就定型 → 靠人手调 → 自己进化；登场后立刻点明主线（s04b） |
| 2 | 为什么自进化需要 OS | 散装 Harness 抢资源、经验不相通，谁都长不大；OS 给每个应用一套会进化的 Harness、为进化调度算力与模型Token、让经验在应用间流动 |
| 3 | 进化引擎 | 许愿式编程造出应用 → 许愿式调优让它一轮比一轮强 → N 个应用 × N 种 RSI 算法群体进化 → OS 自己也在进化（s13c） |
| 4 | 极简架构 | 三条经典 OS 原则各自服务于进化：文件 + Git 让每一步进化可追溯，Skill + CLI 让进化出的能力随写随用，类 RSI 框架就是进化本身 |
| 5 | 能力越来越强，释放想象力 | 个人 Harness OS 越进化能做的越多 → 进化好的应用上架分享 → 满屏的个人 OS → 开源、Star、下载、号召 |

「模型Token」在中文朗读文本里不再有空格（s06、s09），字幕在两词之间用不换行空格。

"模型Token" has no space in the Chinese text the voice reads (s06, s09); the subtitles join the two words with a no-break space.

#### 中文（`tide`）

| 幕 Act | id | 状态 Status | 旁白 Line | v5 |
|---|---|---|---|---|
| 1 | s01 | 保留 kept | 快 2027 年了，总不能还在拿 AI 画“鹈鹕骑车”吧？ | = |
| 1 | s02 | 保留 kept | 回看 Harness 的演进：第一代 Harness，帮我们生成代码仓库； | = |
| 1 | s03 | 保留 kept | 第二代以 DeepSeek Harness 为代表，人人都能定制专属 Harness； | = |
| 1 | s04 | 保留 kept | 而今天，我们正式开源第三代 Super Harness—— PenguinHarness ：一个持续自进化的 Harness OS 底座。 | = |
| 1 | s04b | 新增 new | 在它上面，每一个应用，连同 OS 自己， 都在持续进化，越用越强。 | — |
| 2 | s05 | 改写 rewritten | 为什么持续自进化，一定得是一个“操作系统”？ | 为什么第三代一定得是“操作系统”？ |
| 2 | s06 | 改写 rewritten | 在传统方式下，十几个散装 Harness 各自为战， 抢占算力、瞬间烧光你的模型 Token， 经验也互不相通，谁都长不大。 | 在传统方式下，当你同时跑十几个散装 Harness 时， 它们各自为战，抢占算力、瞬间烧光你的模型 Token。 |
| 2 | s07 | 保留 kept | 而在 PenguinHarness 里，我们把整套 Harness 浓缩成了基础 SDK—— 每一个应用本身就是一个独立的 Harness， 能从茅草小屋一步步进化成摩天大厦； | = |
| 2 | s08 | 改写 rewritten | 进化离不开算力和 Token，所以更关键的是底层 OS 的调度。 | 更关键的是底层 OS 的调度。 |
| 2 | s09 | 重录 re-recorded | 传统 OS 调度的是 CPU 和内存， 而 Harness OS 调度的是系统资源加模型 Token。 | 传统 OS 调度的是 CPU 和内存， 而 Harness OS 调度的是系统资源加模型 Token。 |
| 2 | s10 | 改写 rewritten | 在同一份资源和 Token 预算下， 所有应用不抢资源、不爆额度， 还能自由组合，叠加成更强的自动化工作流。 | 在给定的资源和 Token 限额下，所有 Harness 共享同一套运行架构， 不抢资源、不爆额度， 还能把多个应用自由组合，实现更高级的自动化工作流。 |
| 2 | s10b | 保留 kept | 更进一步，应用之间共享记忆和 Trace： 一个应用攒下的经验，其他应用直接复用， 成本更低，进化效果更好。 | = |
| 3 | s11 | 保留 kept | 传统软件写完是静态的，而好的智能系统必然是活的。 | = |
| 3 | s12 | 保留 kept | Super Harness 让每个人都能成为蒂姆·库克： 用“许愿式编程”把任何 idea 变成应用， 搭出属于自己的个人 OS； | = |
| 3 | s13 | 改写 rewritten | 再来一句“许愿式调优”，自进化闭环就转了起来： 评估、改进、复测，应用一轮比一轮强。 | 还带来了“许愿式调优”—— 只需一句话就能启动自进化流程， 让应用在闭环里越用越强。 |
| 3 | s13b | 保留 kept | 同一个 Harness OS 还能适配不同的 RSI 算法： 一套接口，连起 N 个应用和 N 种算法， 实现群体 Harness 自进化。 | = |
| 3 | s13c | 新增 new | 就连 OS 自己也在进化： 每一次运行攒下的经验，都会沉淀成新的 Skill。 | — |
| 4 | s14 | 改写 rewritten | 反直觉的是，这套会自我进化的系统，底层架构极其精简， 处处延续着经典 OS 的哲学： | 反直觉的是，这套系统的底层架构极其精简， 处处延续着经典 OS 的哲学： |
| 4 | s15 | 改写 rewritten | 其一是以文件为中心，就像 Unix 的“一切皆文件”， App 和上下文全是有 Git 历史的文件， 天然存算分离，每一步进化都能追溯； | 其一是以文件为中心，就像 Unix 的“一切皆文件”， 无论是 App 还是上下文， 全是有 Git 历史的文件，天然存算分离； |
| 4 | s16 | 改写 rewritten | 其二是以 CLI 作为唯一系统调用接口， 用 Skill 加 CLI 替代冗余的 Tool 定义， 新进化出的能力随写随用； | 其二是以 CLI 作为唯一系统调用接口， 用 Skill 加 CLI 替代传统方案里无数冗余的 Tool 定义； |
| 4 | s17 | 保留 kept | 其三是类 RSI 的自进化架构，延续类似 LlamaFactory 的思路， 把自进化算法与 Benchmark 集成到统一框架， 由 Teacher Agent 自动优化其他 Agents。 | = |
| 5 | s18a | 新增 new | 每个人的 Harness OS 都不一样，而且进化得越久，能做的就越多： 既能扛下复杂的长任务， 也能把天马行空的创意变成现实。 | — |
| 5 | s18 | 改写 rewritten | 就像 iOS 有 App Store，我们也提供了官方应用市场， 进化好的应用一键就能上架分享。 | 就像 iOS 有 App Store，我们也提供了官方应用市场， 做好的应用可以一键上架分享。 |
| 5 | s18b | 改写 rewritten | 从一个只会干活的工具， 到一套越用越强、尽情释放想象力的个人 OS。 | 从一个只会干活的工具， 到一套把想象力变成现实的个人 OS。 |
| 5 | s19 | 保留 kept | 现在，我们把这套 Super Harness 开源到了 GitHub， 任何电脑都能直接安装这套微型的 Harness OS。 | = |
| 5 | s19b | 保留 kept | 这是首个开源的自进化 Harness OS， 已收获 3000 多个 Star。 | = |
| 5 | s20 | 保留 kept | 欢迎访问 penguin.ooo 下载体验， 首页底部加群还能领取 50 元 Token 额度。 | = |
| 5 | s21 | 保留 kept | 开始构建你专属的 Super Harness 吧。 | = |
| 3 | s12b | 删去 removed | — | 每个人的 Harness OS 都可以不一样： 它既能扛下复杂的长任务， 也能点燃创造力，让想象力自由生长。 |

#### English (`stella`)

| 幕 Act | id | 状态 Status | 旁白 Line | v5 |
|---|---|---|---|---|
| 1 | s01 | 保留 kept | It's almost 2027. Are we really still asking AI to draw a pelican riding a bicycle? | = |
| 1 | s02 | 保留 kept | Look at how far Harnesses have come. The first generation built you a code repository. | = |
| 1 | s03 | 保留 kept | The second, led by DeepSeek Harness, let anyone build their own Harness. | = |
| 1 | s04 | 保留 kept | Today, we're open-sourcing the third generation, a Super Harness: PenguinHarness. It's a Harness OS that keeps evolving on its own. | = |
| 1 | s04b | 新增 new | Every app on it, and the OS itself, gets stronger every time it runs. | — |
| 2 | s05 | 改写 rewritten | So why does self-evolution need an operating system? | So why does generation three have to be an operating system? |
| 2 | s06 | 改写 rewritten | The old way, a dozen standalone Harnesses run side by side. They fight over compute and burn through your model tokens, and they never share what they learn. None of them grows. | The old way, you run a dozen standalone Harnesses side by side. They fight over compute and burn through your tokens in seconds. |
| 2 | s07 | 保留 kept | PenguinHarness boils the whole Harness down to a core SDK. Every app is a full Harness on its own. It can start as a shed and grow into a skyscraper. | = |
| 2 | s08 | 改写 rewritten | Evolution runs on compute and tokens, so the real story is the scheduler underneath. | But the real story is the scheduler underneath. |
| 2 | s09 | 保留 kept | A classic OS schedules CPU and memory. A Harness OS schedules system resources and model tokens. | = |
| 2 | s10 | 改写 rewritten | On one shared budget, no app fights another or blows the cap. And apps snap together into stronger automated workflows. | Within your budget, every Harness shares one runtime. No fights, no blown budgets. And apps wire together into bigger automated workflows. |
| 2 | s10b | 保留 kept | Better yet, apps share memory and Traces. What one app learns, every app can use, so costs drop and self-evolution works better. | = |
| 3 | s11 | 保留 kept | Traditional software is frozen the day it ships. Good AI systems have to be alive. | = |
| 3 | s12 | 保留 kept | With Super Harness, anyone can become the Tim Cook of their own OS: Vibe Coding turns any idea into an app. | = |
| 3 | s13 | 改写 rewritten | Then Vibe Finetuning: one sentence starts the self-evolution loop. Evaluate, improve, retest, and every round comes out stronger. | Then Vibe Finetuning: one sentence, and your apps start evolving. |
| 3 | s13b | 保留 kept | One interface links N apps to N RSI algorithms, so your Harnesses evolve together. | = |
| 3 | s13c | 新增 new | Even the OS evolves. What it learns on every run becomes a new Skill. | — |
| 4 | s14 | 改写 rewritten | And here's the surprising part: this self-evolving system is radically simple under the hood, and it follows classic OS design all the way down. | And here's the surprising part: under the hood, it's radically simple, and it follows classic OS design all the way down. |
| 4 | s15 | 改写 rewritten | One: everything is a file. Just like Unix, apps and context are plain files with Git history, so storage stays apart from compute, and every step it evolves is on the record. | One: everything is a file. Just like Unix, apps and context are plain files with Git history, which keeps storage and compute cleanly apart. |
| 4 | s16 | 改写 rewritten | Two: the CLI is the one system call. Skills plus the CLI replace the pile of tool schemas, so a newly evolved ability works the moment it's a Skill. | Two: the CLI is the one system call. Skills plus the CLI replace the pile of tool schemas other stacks need. |
| 4 | s17 | 保留 kept | Three: RSI-style self-evolution. In the spirit of LlamaFactory, it brings self-evolution algorithms and benchmarks into one framework, where a teacher agent tunes your other agents automatically. | = |
| 5 | s18a | 新增 new | Everyone's Harness OS is different, and the longer it evolves, the more it can do, from long, complex jobs to your wildest ideas. | — |
| 5 | s18 | 保留 kept | And just like iOS has the App Store, there's an official app market. Publish what you build in one click and share it with anyone. | = |
| 5 | s18b | 改写 rewritten | From a tool that does one job to an OS of your own that keeps getting stronger and sets your imagination free. | From a tool that does one job to an OS of your own that turns imagination into reality. |
| 5 | s19 | 保留 kept | And starting today, this Super Harness is open source on GitHub. It's a lightweight Harness OS that installs on any computer. | = |
| 5 | s19b | 保留 kept | It's the first open-source, self-evolving Harness OS, already past 3,000 stars. | = |
| 5 | s20 | 保留 kept | Get it at penguin.ooo. | = |
| 5 | s21 | 保留 kept | Start building your own Super Harness. | = |
| 3 | s12b | 删去 removed | — | Your Harness OS is yours alone: it handles complex work, sparks creativity, and lets imagination run wild. |
