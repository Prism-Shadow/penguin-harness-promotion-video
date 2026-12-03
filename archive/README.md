# 旧版源文件 / Sources of earlier versions

v1–v4 是在建仓库之前做的，git tag 里没有它们各自的完整源文件。这里原样放着当时留下来的场景、旁白、时间轴和配音片段，没有补造任何提交历史。成片在 [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases) 中。

v1–v4 were made before this repository existed, so no git tag holds the source of each as it was. This folder keeps what survived (compositions, narration, timelines, voice clips) unchanged; no commit history has been invented for it. The films are in [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases).

| 版本 Version | Tag | 源文件 Source |
|---|---|---|
| [v1](../docs/releases/v1.md) | `archive-v1` | 部分保留 / partly preserved |
| [v2](../docs/releases/v2.md) | `archive-v2` | 画面可重建，配音未保留 / picture re-renderable, voice lost |
| [v3](../docs/releases/v3.md) | `archive-v3` | 可重建（见说明）/ re-renderable (see its notes) |
| [v4](../docs/releases/v4.md) | `v4` | 完整 / complete |
| [v5](../docs/releases/v5.md) | `v5` | 完整 / complete |

- `vN`：tag 指向的提交就是这一版的完整源文件，可以重新渲染出这一版。v4 是导入提交，v5 是它的下一个提交；从 v6 起，tag 打在渲染这一版的那个提交上。
- `archive-vN`：tag 指向导入提交，这一版只有部分源文件留存，都在这个目录里（在 tag 处是 `versions/vN/`）。

- `vN`: the tagged commit is the version's complete source and re-renders it. v4 is the import commit and v5 the one after it; from v6 on, the tag goes on the commit that rendered the version.
- `archive-vN`: the tag points at the import commit. Only part of that version's source survives, all of it in this folder (`versions/vN/` at the tag).
