# v4 — 两分钟精简版 / the two-minute cut

- 日期 Date: 2026-11-28
- 时长 Length: 2:07（zh），2:05（en）
- 语言 Languages: 中文、English
- 配音 Voices: DeepSeek TTS `tide`（中文，男声 / male），`stella`（English，女声 / female）
- 音乐 Music: huashu-motion 合成配乐 `cinematic`，96 BPM / synthesized score
- Tag: `v4`（导入提交：仓库根目录就是 v4 的完整源文件 / the import commit, whose tree is v4's complete source）

## 改动

- 措辞修正：不再说「受想象力限制」；第一代改为「生成一个代码工程」；「成为蒂姆·库克」；片尾公式只画出来、不念出来；结尾一句改为「开始构建你专属的 Super Harness 吧」。
- 新增分支工作流的镜头。
- 背景改为持续运动，去掉地平线。
- 英文版按英语母语重写，使用 Vibe Coding / Vibe Finetuning 的说法。
- 两个版本都压缩到两分钟左右。

English: Wording fixes (no "limited by imagination", Gen 1 generates a code repository, "become Tim Cook", the formula drawn but not spoken, the closing line "start building your own Super Harness"); a branching-workflow shot; a moving background without the horizon line; a native English rewrite using Vibe Coding and Vibe Finetuning; both cuts condensed to about two minutes.

## 保留情况 / What is preserved

仓库里的文件在 tag 下的 `versions/v4/` 中 / repository files are under `versions/v4/` at the tag.

全部保留。v4 的成片是在建仓库之前渲染的；导入提交里仓库根目录的源文件（场景、旁白、配音片段、工具）就是渲染 v4 的那一份。从全新克隆重新渲染，结果与交付成片一致：时长相同，字幕和配音轨逐字节相同，画面差异在 H.264 编码噪声以内（比对的每一帧 PSNR ≥ 44 dB）。

Everything. The v4 films were rendered before this repository existed; the source at the root of the import commit (composition, narration, voice clips, tools) is the source they were rendered from. A re-render from a fresh clone matches the delivered films: the same length, byte-identical subtitles and voice track, and a picture within H.264 coding noise (PSNR ≥ 44 dB on every frame compared).

| 文件 / File | 说明 / Notes |
|---|---|
| Release `v4`: `penguinharness-promo-{zh,en}-v4.mp4`, `-v4-720p.mp4`, `-v4.srt` | 交付的成片与字幕 / the delivered films and subtitles |
| `narration-zh.json`, `narration-en.json` | 与根目录的旁白相同 / the same as the narration at the root |
| `penguinharness-promo-{zh,en}-v4.srt` | 同 Release 中的字幕 / the subtitles, as released |

---

制作 Credits: 场景用 [huashu-motion](https://github.com/alchaincyf/huashu-motion) 渲染，配乐与音效由它合成；字体 MiSans（小米）与 Inter；配音 DeepSeek TTS。Rendered with huashu-motion, which also synthesized the score and effects; set in MiSans (Xiaomi) and Inter; voices by DeepSeek TTS.
