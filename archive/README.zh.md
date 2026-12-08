# 旧版源文件

<a href="README.md">English</a> | 简体中文

v1–v4 是在建仓库之前做的。v1–v3 只留下了一部分源文件，这里原样放着当时的场景、旁白、时间轴和配音片段，没有补造任何提交历史；v4 的完整源文件在它的 tag 处，这里只有旁白快照。成片在 [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases) 中。

| 版本 | Tag | 源文件 |
|---|---|---|
| [v1](../docs/releases/v1.zh.md) | `archive-v1` | 部分保留 |
| [v2](../docs/releases/v2.zh.md) | `archive-v2` | 画面可重建，配音未保留 |
| [v3](../docs/releases/v3.zh.md) | `archive-v3` | 可重建（见说明） |
| [v4](../docs/releases/v4.zh.md) | `v4` | 完整 |
| [v5](../docs/releases/v5.zh.md) | `v5` | 完整 |
| [v6](../docs/releases/v6.zh.md) | `v6` | 完整 |

- `vN`：tag 指向的提交就是这一版的完整源文件，可以重新渲染出这一版。v4 是导入提交，v5 是它的下一个提交；从 v6 起，tag 打在这一轮 PR 的合并提交上，它的文件与渲染这一版的提交完全相同。
- `archive-vN`：tag 指向导入提交，这一版只有部分源文件留存，都在这个目录里（在 tag 处是 `versions/vN/`）。

v6 及更早的 tag 处是旧的目录结构：场景在 `film/`，旁白是根目录的 `narration-*.json`，配音在 `audio/`，脚本在 `tools/`，各版说明在 `versions/`。要重新渲染 v4–v6，切到它的 tag，按那里的 README 操作。
