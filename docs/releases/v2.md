# v2 — 鹈鹕开场与完整叙事 / pelican opener and the full story

- 日期 Date: 2026-11-26 – 2026-11-27
- 时长 Length: 3:07（zh）
- 语言 Language: 中文 / Chinese only
- 配音 Voice: DeepSeek TTS `tide`，自然语速 / natural speed
- 音乐 Music: huashu-motion 合成配乐 `pulse`，108 BPM / synthesized score
- Tag: `archive-v2`（指向导入提交 / points at the import commit）

## 改动

- 开场换成动画：鹈鹕骑自行车。
- 句与句之间留出能听见的停顿；旁白回到自然语速。
- 消除画面抖动。
- 蒂姆·库克一句改为「让每个人都能当一回蒂姆·库克，搭出属于自己的个人 OS」。
- 新增两段内容：应用之间共享记忆与 Trace；一个接口连接 n 个应用 × n 个 RSI 算法，实现 Harness 的集体自进化。
- 片尾加入 GitHub 3000+ Star 与「首个开源的自进化 Harness OS」。

English: Animated pelican-on-a-bicycle opener, audible pauses between sentences, jitter removed, the Tim Cook line corrected, new scenes on shared memory and Traces and on one interface for n apps × n RSI algorithms, and an end card with 3000+ GitHub stars and "the first open-source self-evolving Harness OS".

## 保留情况 / What is preserved

仓库里的文件在 tag 下的 `versions/v2/` 中 / repository files are under `versions/v2/` at the tag.

| 文件 / File | 说明 / Notes |
|---|---|
| Release `archive-v2`: `penguinharness-promo-zh-v2.mp4`, `-zh-v2-720p.mp4`, `-zh-v2.srt` | 交付的成片与字幕 / the delivered films and subtitles |
| `narration-zh.json` | v2 旁白 / narration |
| `film-index.html` | v2 的场景源文件，开始第三轮修改时备份 / the composition, backed up when round 3 began |
| `timeline-zh.js` | v2 的配音时间轴（`tools/build_audio.py` 生成，与 v2 字幕逐条一致）/ the voice timeline, cue for cue the same as the v2 subtitles |
| `penguinharness-promo-zh-v2.srt` | 同 Release 中的字幕 / the subtitles, as released |

未保留 / Not preserved: v2 的配音片段（第三轮起重新录制）和当时的工具脚本。成片里的混音是 v2 声音的唯一留存。The voice clips (re-recorded from round 3 on) and the tools of the time; the mix inside the released film is the only copy of v2's sound.

`film-index.html` 与 `timeline-zh.js` 放在一起（加上仓库的 `film/glyphs.js`、`film/assets/` 和 `tools/setup.sh` 恢复的文件）可以渲染出 v2 的画面：抽查的帧与 v2 成片一致（PSNR 47–52 dB）。`film-index.html` and `timeline-zh.js` together, with the repository's `film/glyphs.js`, `film/assets/` and the files `tools/setup.sh` restores, render v2's picture: the sampled frames match the v2 film (PSNR 47–52 dB).

---

制作 Credits: 场景用 [huashu-motion](https://github.com/alchaincyf/huashu-motion) 渲染，配乐与音效由它合成；字体 MiSans（小米）与 Inter；配音 DeepSeek TTS。Rendered with huashu-motion, which also synthesized the score and effects; set in MiSans (Xiaomi) and Inter; voices by DeepSeek TTS.
