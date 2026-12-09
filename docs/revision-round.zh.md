# 一轮修改的细节

<a href="revision-round.md">English</a> | 简体中文

一轮修改的步骤见 [CONTRIBUTING.zh.md](../CONTRIBUTING.zh.md)。这一页给出其中三步背后的命令。

## 重录一句旁白

配音是经 TokenDance 网关调用的 DeepSeek TTS：中文用 `tide`，英文用 `stella`。Key 从环境变量 `TOKENDANCE_API_KEY` 读取，任何步骤都不会把它写到别处；不要把它放进本仓库的任何文件、提交信息或 PR 里。

```sh
export TOKENDANCE_API_KEY=…                       # 只在你自己的 shell 里
python3 scripts/tts.py src/narration-zh.json assets/voice/zh --voice tide --only s05 --force
python3 scripts/takes.py src/narration-en.json assets/voice/en s05 --takes 3 --voice stella   # 保留最清楚的一条
python3 tests/asr.py assets/voice/en/s05.wav       # 转成文字回听
python3 tests/joins.py assets/voice/zh/s09.wav 模型 Token   # 两个词之间有没有停顿？（需要 faster-whisper）
```

把保留的片段提交到 `assets/voice/<lang>/`；其余的录音落在它的 `takes/` 目录里，这个目录不入库。旁白里一句的 `"from"` 写明它的片段取自哪个 takes 目录（`null` 表示为这一版新录）。一轮修改沿用多个早先 takes 目录里的录音时，`python3 scripts/assemble.py <lang>` 从这些目录重建片段，并列出还需要录的句子；如果某条指定的录音不存在，它什么也不改。

一句之内的字幕断点先按文字估算，再对齐到片段里的停顿。估不准的地方，可以在这一句里写 `"cuts"`，给出后面每一条字幕开始的秒数；重录这一句时把它删掉或重新量。

## 检查成片

`make test` 对 `dist/` 里的成片运行静止检查、切点检查、运动检查和交付检查。它们打印出要看的测量值：停住的一段必须是 `distinct=1/…`（只有一种画面），没有一帧同时出现两个镜头，每一次镜头运动都在运动限值之内，英文版不能有中文。同样的检查可以逐项运行，下面还有查看渲染结果的工具：

```sh
tests/jitter.sh zh 30; tests/jitter.sh en 30   # 停住的各段（tests/jitter-<lang>.txt）必须是 distinct=1/…
ONLY=market tests/jitter.sh en 30             # 只重新检查指定的段落
tests/cuts.sh zh; tests/cuts.sh en             # 没有一帧同时出现两个镜头；列出每个切点和其间的空帧
tests/motion.sh zh; tests/motion.sh en         # 镜头进场和推进时文字平滑移动（需要 make setup 建好的 .venv/）
tests/motion.sh zh --only rsi-loop --keep build/review/motion-frames   # 只测一个镜头，并保留测量用的帧
node tests/overflow.mjs zh; node tests/overflow.mjs en   # 跑出面板的文字和图标（先运行 `. scripts/env.sh`）
tests/final-checks.sh                          # 两个版本的交付检查：en-check、措辞、响度、峰值、起音、延迟
tests/en-check.sh                              # 英文版里没有中文，也没有 Token 额度那一句
tests/sync.sh build/audio/zh/voice.wav 49.9 122.8   # 人声起音与字幕起点对比
python3 tests/offset.py dist/penguinharness-promo-zh.mp4 build/audio/zh/voice.wav 49.9   # 最终混音与人声轨的偏移，单位毫秒

FILM=build/zh scripts/guides.sh zh-guides 2.5,18.5,42   # 叠加版式网格的静帧
FILM=build/zh scripts/stills.sh zh-check 12,30.5   # 直接从语言目录截取静帧（默认 build/en）
scripts/sheet.sh dist/penguinharness-promo-zh.mp4 build/review/sheet-zh 2.5 6 320   # 成片的联系表
scripts/review-shots.sh r5 zh "41.5 88" 60     # 从成片截取改动镜头的帧
scripts/strip.sh dist/penguinharness-promo-zh.mp4 88 2 10 build/review/strip.png   # 从 88 秒起 2 秒、每秒 10 帧的一条帧序列
```

这些工具写出的文件都在 `build/review/`，这个目录不入库。

## 比较变体

深色主题和另外两种候选配乐（见 `docs/architecture.zh.md` 的「从源文件到成片」）渲染在正式版本旁边，从不覆盖它：它们的目录和文件名都带着变体的名字。

```sh
THEME=dark scripts/render.sh zh                           # 深色版本：dist/penguinharness-promo-zh-dark.mp4
FILM=build/zh-dark scripts/stills.sh zh-dark 6,45,56      # 深色主题的静帧
MUSIC=B scripts/build.sh zh && MUSIC=B scripts/finalize.sh zh build/zh/out/<render>.mp4   # 正式版本的画面配上配乐 B
```

`make test` 检查的是正式版本（浅色、写定的配乐）。变体在拿出去之前要先用眼睛看一遍。默认值在 `scripts/variant.sh` 和 `src/index.html` 里（`LIGHT`，以及写定配乐的 `OM.music` 调用）。

## 发布

1. 合并之前，确认分支已经跟上 `main`，要发布的成片是从它的最新提交渲染出来的；之后如果有任何改动，就重新渲染。
2. squash 合并。确认合并提交与你渲染所用的提交是同一棵树：`git diff <rendered commit> <merge commit>` 没有任何输出。
3. 在合并提交上打 tag 并发布 Release。`make release` 给 `dist/` 里的成片起好 Release 用的文件名，并打印 `gh release create` 命令，这条命令上传成片，以 `docs/releases/vN.md` 作为 Release 说明；填上简短的标题后运行它。Release 说明是英文的 `vN.md`，它开头的一行链接到 `main` 上的中文版 `docs/releases/vN.zh.md`，Release 页面借这个链接保持双语；两个文件缺了任何一个，`make release` 都会停下。

```sh
git switch main && git pull
git tag vN && git push origin vN
make release VERSION=vN
```

Release 附件命名为 `penguinharness-promo-<lang>-vN.mp4`、`penguinharness-promo-<lang>-vN-720p.mp4` 和 `penguinharness-promo-<lang>-vN.srt`。还可以附上正式版本的联系表，命名为 `contact-sheet-<lang>-vN.png`。每个 `vN` tag 都指向渲染出这一版的提交；tag 从不移动。`archive-v1` 到 `archive-v3` 是例外，见 [archive/README.zh.md](../archive/README.zh.md)。

### README 版本

GitHub 只有在视频来自 `user-attachments` 链接时才会在 README 里直接播放；把文件拖进评论框就能得到这种链接，但超过 10 MB 的文件会被拒绝。`make readme-cut` 把 `dist/` 里的每部成片重新编码到约 9.5 MB（720p、两遍 H.264、AAC 64 kbps），输出为 `dist/penguinharness-promo-<lang>-readme.mp4`。要给已发布的版本做 README 版本，先下载它的全分辨率附件，再指明它：`make readme-cut LANGS=en FILM=<path>/penguinharness-promo-en-vN.mp4`。已发布的 Release 不能再添加附件，所以已发布 `vN` 的 README 版本单独发布为 `vN-readme`，tag 打在同一个提交上，文件名为 `penguinharness-promo-<lang>-vN-readme.mp4`。
