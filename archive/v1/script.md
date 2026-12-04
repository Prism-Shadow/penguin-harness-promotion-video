二、2 分钟视频脚本（以“传统概念 ➔ Harness OS”对比推进）

【0:00 - 0:22】第一幕：破题钩子——三代 Harness 的演进
画面 / 视觉建议：
0:00 屏幕出现经典的“AI 画鹈鹕骑车”简笔画，随后画面推开，拉出三代演进时间轴：
0:06 Gen 1：生成一个静态代码工程 ➔ Gen 2 (如 DeepSeek Harness)：定制单个专属 Harness ➔ Gen 3 (PenguinHarness)：无数个 Harness 节点汇聚成桌面操作系统。
旁白 / 口播：
快 2027 年了，总不能还在拿 AI 画“鹈鹕骑车”吧？ 回看 Harness 的演进：第一代，帮我们生成一个项目工程；到了以 DeepSeek Harness 为代表的第二代，每个人都能定制一个专属的 Harness； 而今天，我们正式开源第三代 Super Harness——PenguinHarness：一个持续自进化的 Harness OS 底座。

【0:22 - 0:58】第二幕：为什么需要 OS？——从调度 CPU 到调度 Token
画面 / 视觉建议：
0:22 【传统方式痛点】 画面左侧出现七八个散装的 Agent 窗口同时狂刷，弹出红色的 429 Rate Limit、Token 额度耗尽、CPU 100% 冲突 警报。
0:32 【现在的方式：Harness OS】 画面切换到清爽的 PenguinHarness 桌面。底层浮现 OS 内核调度面板：一条清晰的预算条统筹分配本地算力与模型 Token，上方多个应用级 Harness 有序排队、协同接力，丝滑完成跨应用任务。
旁白 / 口播：
为什么第三代一定得是“操作系统”？ 在传统方式下，当你同时跑十几个散装 Harness 时，它们各自为战，不仅环境混乱，还会互相抢占算力、瞬间烧光你的模型 Token。 而在 PenguinHarness 里，我们把整套 Harness 浓缩成了基础 SDK——每一个应用本身就是一个独立的 Harness，能从茅草小屋一步步进化成摩天大厦； 更关键的是底层 OS 的调度。传统 OS 调度的是 CPU 和内存，而 Harness OS 调度的是系统资源加模型 Token。在给定的资源和 Token 限额下，所有 Harness 共享同一套运行架构，不抢资源、不爆额度，还能把多个应用自由组合，实现更高级的自动化工作流。

【0:58 - 1:16】第三幕：从静态软件到“许愿式调优”
画面 / 视觉建议：
0:58 对比画面：左边是传统开发手工一行行改 Prompt 和代码；右边在 PenguinHarness 输入一句话，应用自动进入评测与优化闭环，能力评分曲线稳步拉升。
旁白 / 口播：
传统软件写完是静态的，而好的智能系统必然是活的。Super Harness 不仅能像蒂姆·库克一样“许愿式编程”，把任何 idea 变成应用；还带来了“许愿式调优”——只需一句话就能启动自进化流程，让应用在闭环里越用越强。

【1:16 - 1:42】第四幕：架构揭秘——用经典 OS 哲学做极简设计
画面 / 视觉建议：
1:16 屏幕三栏做“经典概念 ➔ Super Harness 实现”对照点亮：
Unix 一切皆文件 ➔ File + Git 历史（App 与上下文全在文件里，存算分离）
系统调用 / Shell ➔ Skill + CLI 唯一接口（划掉繁琐的 Tool Schema）
手工调参 ➔ 类 RSI 统一进化框架（类 LlamaFactory 思路，Teacher 自动调优 Student）
旁白 / 口播：
反直觉的是，这套系统的底层架构极其精简，处处延续着经典 OS 的哲学： 其一是以文件为中心，就像 Unix 的“一切皆文件”，无论是 App 还是上下文，全是有 Git 历史的文件，天然存算分离； 其二是以 CLI 作为唯一系统调用接口，用 Skill 加 CLI 替代传统方案里无数冗余的 Tool 定义，干净利落地连接任意内外部系统； 其三是类 RSI 的自进化架构，延续类似 LlamaFactory 的思路，把自进化算法与 Benchmark 集成到统一框架，由 Teacher Agent 自动优化其他 Agents。

【1:42 - 2:00】第五幕：App Store 生态与开源号召（CTA）
画面 / 视觉建议：
1:42 展示内置的官方应用市场，一键上架与安装应用。
1:50 终版定格画面（End Card）：
公式：Super Harness = OS + Agent + 自进化
GitHub：https://github.com/Prism-Shadow/penguin-harness
下载地址：https://penguin.ooo/ （首页底部加群领 50 元 Token）
旁白 / 口播：
就像 iOS 有 App Store，我们也提供了官方应用市场，做好的应用可以一键上架分享。 现在，我们将 Super Harness = OS + Agent + 自进化 的完整方案开源到了 GitHub，任何电脑都能直接安装这套微型的 Harness OS。 欢迎访问 penguin.ooo 下载体验，首页底部加群还能领取 50 元 Token 额度。一起来构建你的 Harness OS 吧！
