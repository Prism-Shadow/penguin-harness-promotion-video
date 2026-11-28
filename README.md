# PenguinHarness 宣传片 / PenguinHarness promotional film

[PenguinHarness](https://github.com/Prism-Shadow/penguin-harness) 宣传片的全部源文件：场景、旁白、配音片段和渲染工具。成片在 [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases) 中下载，每一版一个 Release；各版改了什么见 [versions/](versions/README.md)。

The complete source of the PenguinHarness promotional film: scenes, narration, voice clips and the tools that render
them. The films are in [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases), one per
version; what changed in each is in [versions/](versions/README.md).

## 中文

影片本身是代码：`film/index.html` 是一个 [huashu-motion](https://github.com/alchaincyf/huashu-motion) 合成（HTML + GSAP），由无头 Chrome 逐帧渲染。中英两版共用同一份场景，配音按 `narration-zh.json` / `narration-en.json` 逐句生成（DeepSeek TTS），画面跟着配音走。配乐由 huashu-motion 按时间轴合成。

从全新克隆重新渲染（需要 Node 22+、FFmpeg、Python 3 和 Chrome / Chromium）：

```sh
git clone --recurse-submodules https://github.com/Prism-Shadow/penguin-harness-promotion-video.git
cd penguin-harness-promotion-video
git clone --filter=blob:none https://github.com/Prism-Shadow/penguin-harness.git ../penguin-harness   # 只为取 MiSans 字体
PENGUIN_HARNESS_DIR=../penguin-harness tools/setup.sh
tools/render.sh zh en      # 输出到 out/
```

MiSans 字体的许可不允许单独再分发，所以仓库不带字体文件，由 `tools/setup.sh` 从 PenguinHarness 仓库读取。重新配音需要在环境变量 `TOKENDANCE_API_KEY` 中提供 Key，切勿写进仓库。每一轮修改的流程、目录说明和检查工具见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## English

The film is code: `film/index.html` is one huashu-motion composition (HTML + GSAP) that headless Chrome renders frame
by frame. Both languages share one set of scenes; the voice is generated line by line from `narration-zh.json` and
`narration-en.json` (DeepSeek TTS), and the picture follows the voice. The score is synthesized by huashu-motion from
the timeline.

To re-render from a fresh clone, run the commands above (Node 22+, FFmpeg, Python 3 and Chrome or Chromium needed).
MiSans may not be redistributed, so this repository does not carry the font files: `tools/setup.sh` reads them from a
PenguinHarness clone. Re-recording a line needs a key in the environment variable `TOKENDANCE_API_KEY`, never in the
repository. How a revision round works, the layout and the checks are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence / 许可

Apache-2.0 for this repository's own files ([LICENSE](LICENSE)). Third-party material and why each piece is or is
not included: [THIRD_PARTY.md](THIRD_PARTY.md). 第三方素材及其许可见 THIRD_PARTY.md。
