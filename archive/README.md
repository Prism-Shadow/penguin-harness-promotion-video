# 旧版源文件 / Sources of earlier versions

v1–v4 是在建仓库之前做的。v1–v3 只留下了一部分源文件，这里原样放着当时的场景、旁白、时间轴和配音片段，没有补造任何提交历史；v4 的完整源文件在它的 tag 处，这里只有旁白快照。成片在 [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases) 中。

v1–v4 were made before this repository existed. Only part of the source of v1–v3 survived: this folder keeps those compositions, narration, timelines and voice clips unchanged, and no commit history has been invented for them. v4's complete source is at its tag; only its narration snapshots are here. The films are in [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases).

| 版本 Version | Tag | 源文件 Source |
|---|---|---|
| [v1](../docs/releases/v1.md) | `archive-v1` | 部分保留 / partly preserved |
| [v2](../docs/releases/v2.md) | `archive-v2` | 画面可重建，配音未保留 / picture re-renderable, voice lost |
| [v3](../docs/releases/v3.md) | `archive-v3` | 可重建（见说明）/ re-renderable (see its notes) |
| [v4](../docs/releases/v4.md) | `v4` | 完整 / complete |
| [v5](../docs/releases/v5.md) | `v5` | 完整 / complete |
| [v6](../docs/releases/v6.md) | `v6` | 完整 / complete |

- `vN`：tag 指向的提交就是这一版的完整源文件，可以重新渲染出这一版。v4 是导入提交，v5 是它的下一个提交；从 v6 起，tag 打在这一轮 PR 的合并提交上，它的文件与渲染这一版的提交完全相同。
- `archive-vN`：tag 指向导入提交，这一版只有部分源文件留存，都在这个目录里（在 tag 处是 `versions/vN/`）。

- `vN`: the tagged commit is the version's complete source and re-renders it. v4 is the import commit and v5 the one after it; from v6 on, the tag goes on the round's merge commit, whose files are identical to those of the commit that was rendered.
- `archive-vN`: the tag points at the import commit. Only part of that version's source survives, all of it in this folder (`versions/vN/` at the tag).

v6 及更早的 tag 处是旧的目录结构：场景在 `film/`，旁白是根目录的 `narration-*.json`，配音在 `audio/`，脚本在 `tools/`，各版说明在 `versions/`。要重新渲染 v4–v6，切到它的 tag，按那里的 README 操作。

The tags up to v6 hold the old folder layout: scenes in `film/`, narration in `narration-*.json` at the root, voice clips in `audio/`, scripts in `tools/` and the notes in `versions/`. To re-render v4, v5 or v6, check out its tag and follow the README there.
