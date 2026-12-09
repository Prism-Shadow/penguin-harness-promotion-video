# 影片是怎么构成的

<a href="architecture.md">English</a> | 简体中文

影片是用代码写成的。`src/index.html` 是一个 [huashu-motion](https://github.com/alchaincyf/huashu-motion) 场景（HTML、CSS 和 GSAP），由无头 Chrome 逐帧渲染。配音是每句旁白一个 TTS 片段，画面按配音定时，从不反过来。一份源文件做出两个语言版本。

## 源文件

```
src/index.html            场景：所有镜头、两种语言、定时锚点
src/glyphs.js             PenguinHarness 线条图标（路径数据）
src/narration-zh.json     旁白："sub" 是字幕文字（"|" 强制断开字幕），
src/narration-en.json     "tts" 是配音朗读的文字，"act" 是这句所属的幕，
                          "hold" 是这句之后额外停顿的秒数（可选）；
                          供阅读的同一份文字，连同预告片和画面上的文字：docs/script.zh.md
assets/brand|icons|market logo、工作台图标、插件市场封面
assets/voice/<lang>/      每句旁白一个 WAV，即影片所用的那一条录音（属于源素材：TTS 无法重复生成同样的结果）
third_party/huashu-motion om 命令行工具和运行时，子模块，固定在 v0.6.1
```

## 从源文件到成片

`make setup` 恢复仓库不带的文件（`scripts/setup.sh`）：GSAP 和 om 运行时放进 `build/vendor/`，Inter 和 MiSans 放进 `build/fonts/`，每个文件都按 `scripts/assets.sha256` 校验；运动检查所需的 numpy 和 OpenCV 装进 `.venv/`。缺了任何东西，它都会停下并给出提示。Chrome、Chromium、Edge 和 Playwright 的 Chromium 会被自动找到；否则把 `OM_CHROME` 设为可执行文件的路径。

`make render` 对每种语言运行下面这些步骤；只需要其中一部分时，可以逐条运行。`make build` 在画面之前停下。

```sh
python3 scripts/build_audio.py --lang zh   # build/audio/zh/voice.wav、build/zh/timeline.js、dist/penguinharness-promo-zh.srt
scripts/make-lang.sh zh                    # build/zh/：index.html、lang.js，以及指回 src/ 和 assets/ 的链接
scripts/om sound build/zh                  # build/zh/assets/sound.wav，演奏出的配乐
scripts/om render build/zh                 # build/zh/out/*.mp4，画面和配乐，没有人声
scripts/finalize.sh zh                     # 人声叠在避让过的配乐上，-16 LUFS，然后输出两个 MP4
```

只改画面时只需要后四步；片段或旁白的时间变了，以及每个全新的克隆里第一次，需要再运行 `build_audio.py`。

`finalize.sh` 把配乐和音效压低 15 dB 再叠进来，说话时进一步避让，所以每句人声比它们高约 28 dB（逐句的中位数，按 LUFS 计；最少约 20 dB），然后把混音统一到 -16 LUFS。

`build_audio.py --draft` 在还没有配音时先排出画面：它按文字估算每句的长度，只写出 `build/<lang>/timeline.js`，标记为 `"draft": true`，没有人声，也没有字幕文件。用它给新写或改写的句子排出大致的画面，录好片段后去掉这个参数再构建一次，并在渲染之前按真实的配音检查时间。

结果是 `dist/penguinharness-promo-<lang>.mp4`（1080p，H.264 + AAC）、`-<lang>-720p.mp4` 和 `.srt`。`build/` 和 `dist/` 里的一切都可以删掉，脚本会重新生成。

两个开关可以从同一份源文件构建正式版本的变体（`scripts/variant.sh`）：`THEME=dark` 是深色主题，`MUSIC=B|C` 是另外两种候选配乐之一。设置了任何一个，`make-lang.sh`、`build.sh`、`render.sh` 和 `finalize.sh` 就在 `build/<lang>-dark/`（或 `-music-B` 等）里工作，并写出 `dist/penguinharness-promo-<lang>-dark.mp4`；变体与它的语言共用人声和时间轴。候选配乐不需要单独的画面：

```sh
THEME=dark scripts/render.sh zh                         # dist/penguinharness-promo-zh-dark.mp4 和 -720p
MUSIC=B scripts/build.sh zh                             # build/zh-music-B/assets/sound.wav
MUSIC=B scripts/finalize.sh zh build/zh/out/<render>.mp4   # 正式版本的画面配上配乐 B：dist/penguinharness-promo-zh-music-B.mp4
```

## 预告片

`make teaser` 把三支预告片渲染到 `dist/penguinharness-teaser-<teaser>-<lang>.mp4`（`scripts/teaser.sh`）：`manage`、`tune` 和 `customise`，各讲一个问题。`TEASER=tune scripts/teaser.sh zh` 只做其中一支。两种语言里每支都是 15 秒（450 帧）。它们是独立的场景，与正片只共用 logo、字体和工具：

```
src/teaser/index.html     舞台：两种主题的颜色 token，共用的部件（窗口、卡片、方块、标签、问题卡、许愿栏），
                          片尾，以及配乐和音效
src/teaser/scene.js       共用的工具，由旁白时间推出的剪切点，主光、镜头和片尾
src/teaser/manage.js      第 1 支，怎么管理；tune.js：第 2 支，怎么调优；customise.js：第 3 支，怎么定制
src/teaser/music/A.abc    配乐
src/teaser/narration.json 每种语言的旁白（每支的问句和答句、名字），每句开始的时间，
                          以及各分句的起点（marks，按整句的比例）
assets/voice/teaser/      它们的录音，一句一个
```

每支预告片分三拍，每次剪切都跟着人声：问题、回答和片尾。没有开场钩子：片子直接从它的问题开场。问题是一个镜头，结束在画面下三分之一处的一张卡片上，问题只有四个字（怎么管理？、怎么调优？、怎么定制？）。回答是一个用产品本身搭成的镜头。名字在片尾念出：标识在配乐的重拍上落在正中再升起，口号（首个开源的自进化 Harness OS）和仓库地址在它下面出现。

- **管理。** 一群 Agent 在画面里越堆越多，每个都是自己的样式，带自己的仪表（算力、Token、月账单），彼此交叠，下面的计数快速上涨。回答：一个带空位的 Harness OS 窗口；Agent 飞进来各就各位，共享资源与记忆的卡片被标出，统一运行的每月 Token 成本降到各自运行的三分之一左右。
- **调优。** 一个 Agent 交回的周报数字有误，评测得分低于目标。回答：在许愿栏里写下愿望（周报要简洁，数字一个都不能错），这个 Agent 的评测卡片里版本柱一根根升起，得分一次比一次高，旁边是不到 2 美元的调优成本。
- **定制。** 问题问的是“自己的 Agent 应用”：PenguinHarness 是一个现成的 Harness，在它上面搭建，而不是从空白开始。Harness OS 上一个日常应用的桌面，留着一个空位。回答：写下愿望，一个迷你应用自己拼装出来并完整停留片刻，它是一个 Agent 应用（标题栏里有 Agent 标签，图块上有蓝色 Agent 徽标），然后收进那个空位；迷你应用不断涌来，每一个都带 Agent 徽标，直到挤出这一页，最后一行被窗口边缘截断，页码圆点一个个增加，一页页滑过，每一页都同样满。

节奏平稳：每个动作都缓入缓出、不回弹，同时动的东西很少，每个焦点状态在下一个动作之前都会停住。画面风格是正片的浅色主题：暖调米白的房间，一束很淡的蓝色主光滑向每个镜头的焦点，带细描边和柔和层叠阴影的白色窗口，近黑色的文字，其中的灰色对比度保持在 WCAG AA 或以上。每个镜头以 1.2% 的缓慢推进开场，然后静止。焦点物体用蓝色描边标出，而不是压暗其余部分；只有问题卡下面退后的部分会轻微压暗（到约 92%）并加模糊。蓝色是唯一的强调色，红色只标出错误。`THEME=dark` 用深色主题渲染同样的场景：index.html 的基础 token 是深色的，其后的一个 `#film.light` 块取用正片的浅色 token。除填充和光以外，一切都留在 x 120–1800、y 90–990 之内，运动中和推进下也一样。方块只有四种尺寸：64、96、144 和 208 px。同一时刻只显示一个镜头（其余为 `display: none`），所以镜头之间不会互相透出。中文用 MiSans；它的全角问号把窄的西文字形画在字身左侧，所以问题卡把它居中在字身里（`.fq`），与中文排版一致。

配乐是 `src/teaser/music/A.abc`：D 大调、100 BPM 的轻快钢琴与拨弦，没有持续低音铺底和上升音效。它是人声下的铺底：一句旁白播放时只有轻柔的和弦、贝斯和轻拍，旋律只在没人说话的地方进来，作为进入重拍的弱起，以及最后一个词之后的片尾。构建时把它放进 index.html 的配乐块；`MUSIC=<name>` 则放入 `src/teaser/music/` 里的另一份配乐。配乐标出开头、重拍和片尾（`!mark:start!`、`!mark:hit!`、`!mark:land!`），om 据此调整速度，让这些强拍落在每支画面给出的位置；音效从配乐取调性和速度（它的 `K:` 和 `Q:`），所以有音高的音效留在它的和弦里。非默认的主题或配乐会给构建和成片加一个标签：`THEME=dark TEASER=manage scripts/teaser.sh zh` 生成 `dist/penguinharness-teaser-manage-zh-dark.mp4`。

构建把配乐和音效渲染成两条分轨（`window.STEM = 'music'` 只播放配乐，`--music off` 只播放音效），再自己把它们混在人声下面。一句旁白播放时，从它第一个词之前一点到最后一个词之后一点，以及跨过不足 0.45 秒的间隙，音乐再降 11 dB 并挖掉 1–4 kHz，音效降 9 dB，各自在 50 毫秒内完成，并一直保持到这句结束；念名字时配乐的重拍落在上面，音乐再多降 6 dB。所以每句旁白都比音乐高约 34 dB 或更多（按这句的 LUFS 计）。没人说话的地方，音乐仍然远低于人声的电平，重拍和钟声在它下面起衬托作用。然后整个混音拉到 -16 LUFS，让人声承担响度。

人声节奏轻快：构建把每句旁白都比录音快 15 % 播放（`TEMPO`，默认 1.15）。TTS 没有语速设置，所以每段裁好的录音用 Rubber Band 做时间伸缩，保留音高和共振峰。句与句之间衔接紧凑（问题和回答之间约 0.25 秒，英文 0.2 秒），省下的时间都给了片尾，它停留约 5 秒；配乐进重拍前的铺垫相应改为 13 拍。

旁白用 `scripts/tts.py src/teaser/narration.json assets/voice/teaser --voice tide --only <ids>` 录制（英文用 `stella`），再用 `tests/asr.py` 检查；`scripts/takes.py` 多录几条，留下识别结果最接近脚本的那一条。中文的名字一句写成 `这就是，Penguin Harness。` 交给语音：没有这个逗号，tide 会在 /s/ 后面带出一个短元音（听起来像 “Harnessed”）。英文第 3 支的问题是两段录音拼起来的，中间隔 0.3 秒（`Want an agent app of your own?`，然后 `How do you build it?`，放慢到 0.85 倍以接上前半句）：整句一起念时，stella 在 “agent app” 之后会把 “build it” 念成 “build I.T.”。重新录制 `en-customise-q` 时也要这样拼接。每句的 `at` 和 `marks` 按它加速后的录音来定，构建按裁掉静音并加速后的录音给画面定时。要截静帧，先运行 `TEASER=manage scripts/teaser.sh --build zh`，再运行 `FILM=build/teaser-manage-zh scripts/stills.sh <tag> 2,7,12`。

## 修改场景

- `src/index.html` 是唯一编辑场景的地方。`scripts/make-lang.sh` 把它复制到 `build/<lang>/`，并附上设置 `window.LANG` 的 `lang.js`。在 `index.html` 里，每一处画面文字都写成 `L(zh, en)`，`CMAP` 把每个中文定时锚点映射到在同一时刻出现的英文短语。英文版去掉 50 元 Token 那一句（`#note`）。
- 每个场景是一个 `<section class="scene">`，一拍一个，按影片顺序排列：`#scPelican` 幽灵年份和鹈鹕，先画出来再骑起来，`#scWave` 改造 Harness 的浪潮，`#scApps` 每一个软件都成为 Agent 软件，`#scQs` 忙碌的 Agent 桌面前的三张问题卡片，`#scHero` 揭晓，`#scSec1` 01 的标题卡，`#scOne` 一个 Harness 把运营和邮件做错，`#scUnify` 十几个 Harness 争抢机器、账单上涨，再由一套 Harness OS 统一管理，`#scSched` OS 调度的东西（模型 Token 和 Agent 记忆），`#scShare` 应用共享资源和知识，`#scSec2` 02 的标题卡，`#scRSI` 延续 LlamaFactory 思路的几十种进化算法，`#scWish` 许愿式调优和逐版升过 GPT 参考线的 DeepSeek，`#scFlow` 应用连成一条群体自进化的工作流，`#scSec3` 03 的标题卡，`#scPersonal` 每个人自己的 OS 和许愿式编程，`#scBuild` 迷你应用一个个装上、茅草小屋长成摩天大厦，`#scMarket` 应用市场，`#scAnswers` 三张卡片翻到答案，`#scStars` GitHub Star，`#scSite` 下载页，`#scEnd` 片尾。`shot()` 给每个场景加一个 `scene:<name>` 时间轴标签，studio（`scripts/om studio build/zh`）用它给场景命名；studio 编辑的是 `build/zh/index.html`，所以要在 `scripts/make-lang.sh` 覆盖它之前，把改动搬回 `src/index.html`。
- 页面加载后，`window.SHOTS` 以 `{name, start, end, move}` 列出每个镜头，供审阅工具使用：每个镜头中间和停住段的静帧，静止检查的段落（`tests/jitter-<lang>.txt`），以及运动检查所测的镜头运动（`move`，从镜头开始出现到推进结束）。
- 两个镜头从不同时出现在画面上。在切点，镜头在 `OUT`（0.3 秒，带轻微的推进和模糊）内淡出到空舞台，下一个镜头这时（`gone`）才开始出现，在 `IN`（0.45 秒）内淡入；切点的位置不变，所以它之前的停住段、人声和字幕都不变。鹈鹕的退场是它的光带扫走。`tests/cuts.sh`（`make test` 的一部分）逐帧走过，只要有一帧出现两个场景就报错。
- 先有画面，再标出旁白讲到的部分。镜头的每一部分从切点起就以满亮度在画面上，镜头的进场就是它的出现；没有任何东西被压暗来强调重点。旁白讲到某一部分时，`lit(el, t)` 标出它，旁白转到别处时 `unlit(el, t)` 移走标记，所以同一时刻只有一部分带着标记；`pass(el, t)` 短暂地标出一部分，用于一起讲到的一串部分（十几个 Harness、各种算法、工作流的各列、迷你应用）。标记是时间轴在 0 和 1 之间移动、样式表读取的两个数：`--hlo` 用在表面上（窗口、卡片、方块、模块或封面），画出一圈蓝色描边和略向下的柔和蓝光，像这部分被托起，用在面板上则是一层很淡的蓝色；`--hl` 会继承，它把这部分的标签、读数或连线变成强调色，并在这部分只是一层包装时（应用的方块、市场封面、问题卡片的正面）把标记传给里面的表面。标记只改变颜色：它既不移动也不缩放文字，而且每个标记都在它所在镜头的停住段之前就位。只有出现本身就是内容的地方，东西才随旁白出现：鹈鹕被画出来、改造版散开、问题卡片落下、标识落下、算法模块插上、版本条升起、迷你应用和楼房建起来、Star 数，以及镜头内部十几个 Harness 飞进的那扇 Harness OS 窗口和一句愿望装好的应用。运动本身就是重点的地方，画面是完整的，增长的是一种状态：s05 里队列被淹没，负载冲进红色，正在处理的工作停滞；s06 里十几个各不相同的 Harness 以不同角度散落，争抢同一条共用的算力条，浪费的 Token 和每月账单一路上涨。s01 的鹈鹕画完就骑起来（曲柄、腿、辐条、车座上的起伏和轻微的前移，全部由 `OM.clock` 里的时间驱动），一直骑进光带扫走；这个镜头没有停住段，所以静止检查碰不到这段骑行，运动检查也把运动的部件排除在外，就像它排除页面在镜头运动之外移动的任何东西一样。s02 的改造版各有自己的样式、大小、图标、名字和低饱和的强调色，与 s06 的那十几个一样，但端正地排成几行，各有一条细线连回 DeepSeek Harness。影片把一个数字与早先的数字对比的地方（s09 的 Token 成本，约为之前的三分之一；s12 完成一项任务的用时），读数旁有一张由 `cmpHTML` 生成的条形图，从切点起就完整在画面上：灰色的之前条和蓝色的之后条从同一条 0 坐标轴出发，都是满的，各自在标签和数值下方。读数往下数的过程中，`cmpShrink` 把之后条缩到它的真实长度，数值跟着读数走，所以条和数字一起变化。
- 这一个页面做出两种主题：浅色（正式版本：`<html>` 上的 `data-theme="light"`）和深色（`window.THEME = 'dark'`，来自 `THEME=dark`）。线条、淡的填充和灰色用 `--ink` 绘制，它是主题的文字颜色，写成 r,g,b 三元组；阴影用 `--shade`，按 `--shk` 缩放；浅色主题重新定义这些变量和配色，样式表末尾的一个块覆盖那些自带颜色的规则（窗口和方块的填充、个人 OS 与桌面、发送按钮）。脚本里以 SVG 属性给出的颜色使用 `INK` 和 `HI`，主光在浅色舞台上只有 30% 的强度。终端（`.keep-dark`）在浅色主题里保留深色配色。浅色主题里的文字对白色的对比度至少 4.5:1；`--t3` 是最淡的一档。
- 配乐是为这部影片用 ABC 写定的，放在脚本之前的 `om-score` 块里；由 huashu-motion 演奏（`om sound`）。D 大调、102 BPM 的明亮钢琴曲，与预告片同一个调、同一套乐器（钢琴的旋律与和弦、拨弦琶音、钟琴、贝斯、流行鼓组的底鼓、拍手和镲，加一把沙锤），用的是它的旋律。整首是一次演奏，所以节拍跨过每个切点都不断开：它的 `!mark:name!` 落在画面上（开场、揭晓和片尾来自 `OM.music` 的 `marks`，`tune`（02 的标题卡）和 `market` 来自它们的场景标签），om 在两个标记之间弯曲速度来对齐，两个版本里都最多 3%（`om sound` 打印每一段的拉伸）。03 的标题卡没有自己的标记：在那里加一个标记，找不到能让两个版本都不超过 3% 的速度，所以间奏段只是从它之后的那一小节开始。英文版中段更长：以 `%en: ` 开头的配乐行带着它多出的四个小节，`make-lang.sh` 在英文副本里保留这些行，在中文副本里把它们变成注释（`%zh: ` 同理，用于只属于中文版的小节）。`OM.music` 把配乐的速度和调性告诉 om，所以有音高的音效（揭晓和片尾的钟声）落在 D 调上；音效用干净的音色组，与预告片一样。`window.MUSIC`（`MUSIC=B|C`）改为播放 `SCORES` 里另外两种候选之一，按时间轴合成（`make-lang.sh` 从这些副本里去掉写定的配乐）：B 是合成器流行律动（118 BPM，C 大调），C 是以马林巴和钟琴领奏的原声风格（108 BPM，G 大调）。合成的配乐让每个场景的小节从它的切点开始，所以节拍在切点处会弯曲，最多 0.12–0.15 秒。
- 三个问题是三张卡片（`qcard`，来自 `QS`：图标、问题、答案的标题和答案）。它们在 s03 随旁白一张张落下；到 s05、s10 和 s13，对应的那张从行中的位置长成这一段的标题卡（`title()`），段落标签（`.sec`，左上角 120, 84）在这一段的每个镜头上标出段落，它放在每个镜头的推进层里，随镜头一起淡出。s17 里三张卡片并排回来，随每个分句翻面（`.flip` 绕 Y 轴旋转，它有正反两面）露出答案。画面上的文字列在 [script.zh.md](script.zh.md) 里。
- 画面和字幕里的中文 ？ 和 ！ 都经过 `fw()`。MiSans 与其他 GB 风格的中文字体一样，把它们画在全角字框的左半边，所以在行尾看起来像窄的西文 ? 或 !；`.fwq` 把标点移到字框中间，字宽不变。
- s10 的算法架用平实的说法写出调优插件做的事（提示词优化、评测打分、基准设计、技能进化等），而不是已发表方法的缩写——那些方法 PenguinHarness 并没有内置。
- 画面上进化的是应用，每个应用是一个 Harness，有自己的版本号。OS 是它们运行、共享和被调度的地方；它自己没有版本。
- 时间锚定在人声上：`S('s07')` 是 s07 这句开始的时刻，`F('s09', 0.45)` 是这句进行到某个比例的时刻，`C('统一管理所有')` 是包含这个短语的那条字幕开始的时刻。重录一句，它的画面会在两种语言里跟着它移动。
- 背景是静止的：暖调米白（深色主题里是石墨灰），每个场景一束蓝色主光（`#<scene>-key`），以及一块只绘制一次的固定颗粒图块，所以停住的镜头逐帧像素一致。随时间变化的东西（打字、计数器、仪表、移动的圆点和字幕）在文件末尾附近的 `OM.clock(...)` 里绘制，它只在数值真正变化时才改动页面。`tests/jitter.sh` 仍然设置 `window.FREEZE_BG` 和 `window.NO_TWINKLE`；影片已经不再读取它们。
- 每个镜头都缓慢推进，并在切点之前至少 `REST`（1.2 秒）停住，镜头里的每个动作也在那之前落定，所以每个镜头的最后一段是静止的。
- 镜头运动是每个场景里的两层包装：`#<scene>-cam`（进场：缩放 0.965 → 1，y 18 → 0）和 `#<scene>-push`（缓慢推进）。两层都是合成层（`will-change: transform`）：它们的文字只绘制一次，由合成器缩放，所以平滑滑动，而不是在每个新的比例上对齐到像素网格；进场的 y 也不取整到整像素。推进从 1/1.03 推到缩放 1，所以停住的画面就是这一层自己的位图，从不是放大过的。`tests/motion.sh` 测量它（`make test` 的一部分）：它无损截取每个镜头运动的每一帧，逐帧跟踪文字（OpenCV，在 `make setup` 建好的 `.venv/` 里），偏离平滑路径局部超过 0.1 px 或整帧超过 0.4 px 就报错。
- 版式在同一套网格上：外边距 120 px，12 列、每列 118 px、栏间距 24 px，标题行在 84 和 124，内容底线在 880，字幕线在 966（`scripts/guides.sh` 把它画在静帧上）。
- GitHub 地址和下载地址是场景变量：`scripts/om vars src`、`scripts/om set siteUrl="…" src`。
- "Made with huashu-motion" 署名保持关闭（`<html>` 上的 `data-om-signature="off"`）。
- 句与句之间的停顿是 `scripts/build_audio.py` 开头的常量（`LEAD`、`GAP`、`GAP_SOFT`、`GAP_ACT`、`TAIL`）；需要在之后停得更久的句子，在它的旁白文件里写 `"hold"`（两种语言的 s03：0.3 秒，让最后一张问题卡片在切点前落定；中文 s11：0.4 秒，让在“超过 GPT”时越过参考线的 DeepSeek v4 在镜头最后静止的一秒之前落定；英文 s19：1.0 秒，让英文版的收尾与中文版占同样多的配乐小节，中文的 s19 更长）。
