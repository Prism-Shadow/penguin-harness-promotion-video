# The script

English | <a href="script.zh.md">简体中文</a>

The words of the films as they ship in v10: the English narration of the main film and the three teasers, and the
words on screen. The Chinese narration is in [script.zh.md](script.zh.md). The source of truth is the narration files,
`src/narration-en.json` for the main film and `src/teaser/narration.json` for the teasers; this page is their copy for
reading, so change both together.

## Main film

Twenty lines, one shot each, in five sections. The voice is DeepSeek TTS `stella`.

### Opening (s01–s04)

| id | Line |
|---|---|
| s01 | It's almost 2027. Are we really still asking AI to draw a pelican riding a bicycle? |
| s02 | DeepSeek Harness set off a wave: anyone can rework a Harness. Every piece of software is about to become agent software. |
| s03 | But as AI takes on more and more of your work, three questions follow: How do you manage it? How do you tune it? How do you make it your own? |
| s04 | Today, we're open-sourcing PenguinHarness, a Harness OS that keeps evolving on its own. |

### 01 Manage (s05–s09)

| id | Line |
|---|---|
| s05 | Agents keep multiplying. How do you manage them? The one that writes code can't run operations, and the one that runs operations can't answer your email. |
| s06 | Standalone Harnesses fend for themselves: they fight over compute, waste tokens, and add a hefty bill every month. |
| s07 | So we use one Harness OS to manage every agent app. |
| s08 | A classic OS schedules CPU and memory. A Harness OS schedules model tokens and agent memory. |
| s09 | Apps share resources and knowledge: token costs drop several-fold, and hard-won business experience carries over. |

### 02 Tune (s10–s12)

| id | Line |
|---|---|
| s10 | Not good enough yet? How do you tune it? In the spirit of LlamaFactory, PenguinHarness makes dozens of evolution algorithms work out of the box. |
| s11 | This opens the age of Vibe Finetuning: name your goal, and for under two dollars, an evolved DeepSeek outperforms GPT. |
| s12 | Better still, agents in the OS combine into workflows and evolve together as a swarm. |

### 03 Customise (s13–s16)

| id | Line |
|---|---|
| s13 | Want an agent app of your own? How do you build it? PenguinHarness takes everyone into the age of the personal OS. |
| s14 | Here, anyone can become the Tim Cook of their own OS: Vibe Coding turns any idea into a mini app. |
| s15 | Add one mini app after another, and build a personal OS that's all yours, from a shed to a skyscraper. |
| s16 | And just like iOS has the App Store, your apps go to the official app market in one click. |

### Close (s17–s20)

| id | Line |
|---|---|
| s17 | Unified management makes agent apps cheaper. Self-evolution makes tuning easy. Custom apps make imagination limitless. |
| s18 | PenguinHarness is now open source on GitHub, with more than 3,000 stars. |
| s19 | Get it at penguin.ooo. |
| s20 | Start building your own Harness OS. |

The voice reads s19 from the spelling "Gettit at penguin dot O O O." (`"tts"` in the narration file), so that "it" is
not read as the letters I-T; the subtitle is the line above. The English cut has no 50-yuan Token offer.

## On screen

| Where | Chinese cut | English cut |
|---|---|---|
| s03 question cards, s05 / s10 / s13 title cards | 怎么管理？ / 怎么调优？ / 怎么定制？ | How do you manage it? / How do you tune it? / How do you make it your own? |
| Section label, s05–s16 | 01 怎么管理？ / 02 怎么调优？ / 03 怎么定制？ | 01 Manage / 02 Tune / 03 Customise |
| s11 wish bar and chart | 许愿式调优: 目标：合同到期提醒一条不漏; bars DeepSeek v1–v4, a grey GPT reference line, < $2; no scores printed | Vibe Finetuning: Goal: never miss a contract renewal; the same chart |
| s17 answer cards | 统一管理 更省钱 / 自我进化 调优更轻松 / 应用定制 想象力无限 | Unified management: Cheaper / Self-evolution: Easy tuning / Custom apps: Limitless imagination |

## Teasers

Three teasers, one per question, each opening straight on its question and closing on the name. The voice is `stella`.

| Teaser | Question | Answer | Close |
|---|---|---|---|
| T1 Manage | More and more agents. How do you manage them? | One Harness OS runs them all, sharing resources and memory, for less. | This is PenguinHarness. |
| T2 Tune | Agent not good enough? How do you tune it? | Say what you want, and it evolves on its own: under two dollars, better every run. | This is PenguinHarness. |
| T3 Customise | Want an agent app of your own? How do you build it? | Vibe Coding makes your own mini apps: imagination without limits. | This is PenguinHarness. |
