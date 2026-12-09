# 文案

<a href="script.md">English</a> | 简体中文

v10 成片实际使用的文字：主片与三支预告片的中文旁白，以及画面上的文字。英文旁白见 [script.md](script.md)。以旁白文件为准：主片是 `src/narration-zh.json`，预告片是 `src/teaser/narration.json`；本页是供阅读的副本，改动时两处一起改。

## 主片

二十句旁白，一句一个镜头，分五段。配音为 DeepSeek TTS `tide`。

### 开场（s01–s04）

| id | 旁白 |
|---|---|
| s01 | 快 2027 年了，总不能还在拿 AI 画“鹈鹕骑车”吧？ |
| s02 | DeepSeek Harness 掀起了“人人都能改造 Harness”的浪潮，每一个软件，都将成为 Agent 软件。 |
| s03 | 可当 AI 接管的事务越来越多，三个问题随之而来：怎么管理？怎么调优？怎么定制？ |
| s04 | 今天，我们正式开源 PenguinHarness，一个持续自进化的 Harness OS。 |

### 01 怎么管理（s05–s09）

| id | 旁白 |
|---|---|
| s05 | Agent 越来越多，该怎么管理？写代码的做不好运营，做运营的又回不好邮件。 |
| s06 | 散装 Harness 各自为战，抢占算力、浪费 Token，每个月还多出一大笔账单。 |
| s07 | 因此，我们用一套 Harness OS，统一管理所有 Agent 应用。 |
| s08 | 传统 OS 调度的是 CPU 和内存，而 Harness OS 调度的是模型 Token 和 Agent 记忆。 |
| s09 | 应用之间共享资源和知识，成倍节省 Token 成本，还能复用宝贵的业务经验。 |

### 02 怎么调优（s10–s12）

| id | 旁白 |
|---|---|
| s10 | 效果不够好，该怎么调优？PenguinHarness 延续 LlamaFactory 的思路，把几十种进化算法做成开箱即用。 |
| s11 | 开启“许愿式调优”的时代：说出你的目标，仅需不到 2 美元，就能让进化后的 DeepSeek 超过 GPT。 |
| s12 | 更神奇的是，OS 里的 Agent 还能组成工作流，实现群体自进化。 |

### 03 怎么定制（s13–s16）

| id | 旁白 |
|---|---|
| s13 | 想要自己的 Agent 应用，该怎么定制？PenguinHarness 带所有人进入个人 OS 的时代。 |
| s14 | 在这里，每个人都能成为蒂姆·库克，用“许愿式编程”把任何 idea 变成迷你应用。 |
| s15 | 一个个迷你应用装上去，打造你专属的个人 OS，从茅草小屋变成摩天大厦。 |
| s16 | 就像 iOS 有 App Store，做好的迷你应用都能一键上架官方应用市场。 |

### 收尾（s17–s20）

| id | 旁白 |
|---|---|
| s17 | 统一管理，让 Agent 应用更省钱；自我进化，让调优变得很容易；应用定制，让想象力不再有界限。 |
| s18 | PenguinHarness 现已开源到 GitHub，Star 数量超过了 3000 个。 |
| s19 | 欢迎访问 penguin.ooo 下载体验，首页底部加群还能领取 50 元 Token 额度。 |
| s20 | 开始构建你专属的 Harness OS 吧。 |

字幕即上表文字；配音按旁白文件的 `"tts"` 朗读，数字与英文名改写成便于朗读的形式（如“二零二七”“Penguin Harness”“penguin 点 O O O”）。s04 的名字在 tts 里写成不带空格的“PenguinHarness”，因为带空格时，配音会在逗号停顿前的 /s/ 之后多出一个短促的除阻音。

## 画面文字

| 位置 | 中文版 | 英文版 |
|---|---|---|
| s03 问题卡片，s05 / s10 / s13 标题卡 | 怎么管理？ / 怎么调优？ / 怎么定制？ | How do you manage it? / How do you tune it? / How do you make it your own? |
| 段落标签，s05–s16 | 01 怎么管理？ / 02 怎么调优？ / 03 怎么定制？ | 01 Manage / 02 Tune / 03 Customise |
| s11 许愿框与图表 | 许愿式调优：目标：合同到期提醒一条不漏；DeepSeek v1–v4 的柱子、一条灰色的 GPT 参考线、< $2；不印分数 | Vibe Finetuning: Goal: never miss a contract renewal；图表相同 |
| s17 答案卡片 | 统一管理 更省钱 / 自我进化 调优更轻松 / 应用定制 想象力无限 | Unified management: Cheaper / Self-evolution: Easy tuning / Custom apps: Limitless imagination |

## 预告片

三支预告片，一个问题一支，开头直接提出问题，结尾报出名字。配音为 `tide`。

| 预告片 | 问题 | 回答 | 结尾 |
|---|---|---|---|
| T1 管理 | Agent 越来越多，怎么管理？ | 一套 Harness OS 统一管理，共享资源与记忆，更省钱。 | 这就是 PenguinHarness。 |
| T2 调优 | Agent 效果不好，怎么调优？ | 说出想要的效果，它就自我进化，不到 2 美元，越用越强。 | 这就是 PenguinHarness。 |
| T3 定制 | 想要自己的 Agent 应用，怎么定制？ | 许愿式编程，做出专属迷你应用，想象力不再有界限。 | 这就是 PenguinHarness。 |

T3 画面上的回答文字为“想象力无限”，旁白不变。
