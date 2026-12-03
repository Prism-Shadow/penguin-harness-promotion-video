# v5 — 三分钟版 / the three-minute cut

- 日期 Date: 2026-11-28
- 时长 Length: 3:09.5（zh），3:03.8（en）
- 语言 Languages: 中文、English
- 配音 Voices: DeepSeek TTS `tide`（中文，男声 / male），`stella`（English，女声 / female）
- 音乐 Music: huashu-motion 合成配乐 `cinematic`，96 BPM / synthesized score
- Tag: `v5`（渲染这一版的源文件所在的提交 / the commit whose source rendered this version）

## 改动

- 扩展到三分钟左右，恢复 v4 精简掉的内容：句与句之间的口语化过渡；传统 OS 与 Harness OS 调度的对比（CPU 和内存 vs 系统资源加模型 Token）；LlamaFactory 思路与 Benchmark 集成到统一框架那一句；以文件为中心带来的存算分离；应用「从茅草小屋进化成摩天大厦」；「任何电脑都能直接安装」。
- 第四轮的措辞决定全部保留：不说「受想象力限制」、「成为蒂姆·库克」、公式只画不念、结尾「开始构建你专属的 Super Harness 吧」，英文版继续用 Vibe Coding / Vibe Finetuning。
- 重录了读音不准的中文句子。
- 幕与幕之间的停顿加长，片尾画面停留更久。

English: A three-minute cut that brings back what v4 condensed away: the conversational transitions, the traditional-OS vs Harness-OS scheduling comparison, the LlamaFactory and Benchmark line, storage kept apart from compute, the shed-to-skyscraper beat and "installs on any computer". All round-4 wording decisions stay; Chinese lines with wrong pronunciation were re-recorded; longer pauses between acts and a longer hold on the end card.

## 保留情况 / What is preserved

全部保留：tag `v5` 所在提交的源文件（场景、旁白、配音片段、工具）就是渲染这一版的源文件。从全新克隆重新渲染，时长、字幕、配音轨和配乐与交付版逐字节相同，画面差异在 H.264 编码噪声以内（每一帧 PSNR ≥ 45 dB）；混音一步每次运行都有极小的差异，比节目电平低 30 dB 以上。

Everything: the source at the `v5` tag (composition, narration, voice clips, tools) is the source this version was rendered from. A re-render from a fresh clone gives the same length and byte-identical subtitles, voice track and score, and a picture within H.264 coding noise (PSNR ≥ 45 dB on every frame); the final mixing step varies slightly from run to run, more than 30 dB below the programme level.

| 文件 / File | 说明 / Notes |
|---|---|
| Release `v5`: `penguinharness-promo-{zh,en}-v5.mp4`, `-v5-720p.mp4`, `-v5.srt` | 交付的成片与字幕 / the delivered films and subtitles |

---

制作 Credits: 场景用 [huashu-motion](https://github.com/alchaincyf/huashu-motion) 渲染，配乐与音效由它合成；字体 MiSans（小米）与 Inter；配音 DeepSeek TTS。Rendered with huashu-motion, which also synthesized the score and effects; set in MiSans (Xiaomi) and Inter; voices by DeepSeek TTS.
