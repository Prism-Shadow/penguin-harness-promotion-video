# v1 — 第一版 / first cut

- 日期 Date: 2026-11-26
- 时长 Length: 2:21（zh）
- 语言 Language: 中文 / Chinese only
- 配音 Voice: DeepSeek TTS `tide`（男声），1.1 倍速 / male voice at 1.1×
- 音乐 Music: huashu-motion 合成配乐 `pulse`，108 BPM / synthesized score
- Tag: `archive-v1`（指向导入提交，不是渲染 v1 的提交 / points at the import commit, not at the commit that rendered v1）

## 改动

- 按 Owner 的五幕两分钟脚本（`versions/v1/script.md`）完成第一版：三代 Harness 演进、为什么需要 OS、许愿式调优、架构三栏、应用市场与片尾号召。
- 画面使用真实的产品视觉：Frost 主题配色、App Center 图标、插件市场封面、产品图标与文案。

English: First cut from the owner's five-act, two-minute script, built on the product's real visuals; DeepSeek TTS voice `tide` at 1.1×.

## 保留情况 / What is preserved

仓库里的文件在 tag 下的 `versions/v1/` 中 / repository files are under `versions/v1/` at the tag.

| 文件 / File | 说明 / Notes |
|---|---|
| Release `archive-v1`: `penguinharness-promo-zh-v1.mp4` | 交付的成片（1080p）。v1 没有 720p 版，也没有单独的字幕文件（字幕烧在画面里）。The delivered film; no 720p copy and no sidecar subtitles were made (subtitles are drawn into the picture). |
| `script.md` | Owner 的原始脚本 / the owner's original script |
| `narration-zh.json` | v1 旁白：`sub` 是字幕，`tts` 是朗读文本 / narration: `sub` subtitle text, `tts` what the voice read |
| `film-index.html` | v1 的场景源文件 `film/index.html`，开始第二轮修改时备份 / the composition, backed up when round 2 began |

未保留 / Not preserved: v1 的配音片段、`timeline.js`（由配音生成）与当时的工具脚本。没有 timeline，`film-index.html` 无法单独重新渲染。The voice clips, the generated `timeline.js` and the tools of the time; without the timeline the composition cannot be re-rendered on its own.

---

制作 Credits: 场景用 [huashu-motion](https://github.com/alchaincyf/huashu-motion) 渲染，配乐与音效由它合成；字体 MiSans（小米）与 Inter；配音 DeepSeek TTS。Rendered with huashu-motion, which also synthesized the score and effects; set in MiSans (Xiaomi) and Inter; voices by DeepSeek TTS.
