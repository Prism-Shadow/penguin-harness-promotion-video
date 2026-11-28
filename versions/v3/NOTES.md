# v3 — 未来感与英文版 / the futuristic stage and the English cut

- 日期 Date: 2026-11-27
- 时长 Length: 3:26（zh），3:44（en）
- 语言 Languages: 中文、English
- 配音 Voices: DeepSeek TTS `tide`（中文，男声 / male），`stella`（English，女声 / female）
- 音乐 Music: huashu-motion 合成配乐 `cinematic`，96 BPM / synthesized score
- Tag: `archive-v3`（指向导入提交 / points at the import commit）

## 改动

- 所有画面元素对齐到同一套网格。
- 新增一条故事线：每个人都有自己专属的 Harness OS，既能完成复杂任务，也能激发创造力和想象力。
- 更宏大的未来感美术：深色舞台、光晕、镜头运动、更大的字号、电影感配乐。
- 新增纯英文版：女声 `stella`，去掉 50 元 Token 那一句。

English: Everything aligned on one grid; a story thread on each user's personalised Harness OS; a grander futuristic look (dark stage, glow, camera moves, bigger type, cinematic score); a pure-English cut with the female voice `stella` and no 50-yuan bonus line.

## 保留情况 / What is preserved

仓库里的文件在 tag 下的 `versions/v3/` 中 / repository files are under `versions/v3/` at the tag.

| 文件 / File | 说明 / Notes |
|---|---|
| Release `archive-v3`: `penguinharness-promo-{zh,en}-v3.mp4`, `-v3-720p.mp4`, `-v3.srt` | 交付的成片与字幕 / the delivered films and subtitles |
| `narration-zh.json`, `narration-en.json` | v3 旁白 / narration |
| `film-index.html` | v3 的场景源文件（中英共用，语言由 `lang.js` 切换），开始第四轮修改时备份 / the composition (one file for both languages), backed up when round 4 began |
| `audio/{zh,en}/clips/*.wav` | v3 用到的配音片段，开始第四轮修改时存档 / the voice clips v3 used, set aside when round 4 began |
| `penguinharness-promo-{zh,en}-v3.srt` | 同 Release 中的字幕 / the subtitles, as released |

未保留 / Not preserved: v3 当时的工具脚本。之后只有 `tools/build_audio.py` 里的停顿常量变过；v3 用的是 `LEAD, GAP_SOFT, GAP, GAP_ACT, TAIL = 0.5, 0.38, 0.45, 1.0, 4.5`（由 v3 字幕反推，把这组常量填回去后，生成的中英字幕与 v3 逐字节一致）。The tools of the time. Since then only the pause constants in `tools/build_audio.py` have changed; v3 used `LEAD, GAP_SOFT, GAP, GAP_ACT, TAIL = 0.5, 0.38, 0.45, 1.0, 4.5` (read back from the v3 subtitles: with these values the tool writes both v3 subtitle files byte for byte).

重新渲染 v3 / To re-render v3: 在导入提交上，把本目录的 `film-index.html` 拷到 `film/index.html`，两份旁白拷到仓库根目录，`audio/{zh,en}/clips/` 换成本目录的片段，把上面的常量填进 `tools/build_audio.py`，然后运行 `tools/render.sh`。这样渲染出的画面与 v3 成片一致（逐帧抽查 PSNR 43–46 dB，与 H.264 编码损失同一量级）。At the import commit, copy `film-index.html` to `film/index.html`, the two narration files to the root and the clips into `audio/{zh,en}/clips/`, put the constants above into `tools/build_audio.py`, and run `tools/render.sh`; stills rendered that way match the v3 films (PSNR 43–46 dB, the level of H.264 coding loss).

---

制作 Credits: 场景用 [huashu-motion](https://github.com/alchaincyf/huashu-motion) 渲染，配乐与音效由它合成；字体 MiSans（小米）与 Inter；配音 DeepSeek TTS。Rendered with huashu-motion, which also synthesized the score and effects; set in MiSans (Xiaomi) and Inter; voices by DeepSeek TTS.
