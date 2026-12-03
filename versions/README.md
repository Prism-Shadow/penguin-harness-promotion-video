# Versions / 版本

每一版成片都是一个 GitHub Release；本目录记录每一版改了什么、保留了哪些源文件。
Every cut is a GitHub Release; this folder records what changed in each one and which of its sources survive.

| 版本 Version | 日期 Date | 时长 Length | 语言 Languages | Tag | 源文件 Source |
|---|---|---|---|---|---|
| [v1](v1/NOTES.md) | 2026-11-26 | 2:21 | zh | `archive-v1` | 部分保留 / partly preserved |
| [v2](v2/NOTES.md) | 2026-11-27 | 3:07 | zh | `archive-v2` | 画面可重建，配音未保留 / picture re-renderable, voice lost |
| [v3](v3/NOTES.md) | 2026-11-27 | 3:26 zh, 3:44 en | zh, en | `archive-v3` | 可重建（见说明）/ re-renderable (see its notes) |
| [v4](v4/NOTES.md) | 2026-11-28 | 2:07 zh, 2:05 en | zh, en | `v4` | 完整 / complete |
| [v5](v5/NOTES.md) | 2026-11-28 | 3:09 zh, 3:04 en | zh, en | `v5` | 完整 / complete |
| [v6](v6/NOTES.md) | 2026-12-03 | 3:13 zh, 3:17 en | zh, en | `v6` | 完整 / complete |

v1–v4 都是在建仓库之前做的。v4 的完整工程留了下来，就是导入提交里仓库根目录的源文件。v1–v3 只留下了成片、旁白快照、开始下一轮修改前备份的场景文件，v3 还留下了配音片段；这些文件原样放在 `versions/vN/` 中，没有补造任何提交历史。

- `vN`：tag 指向的提交就是这一版的完整源文件，可以重新渲染出这一版。
- `archive-vN`：tag 指向导入提交，这一版只有部分源文件留存，留存的都在 `versions/vN/`。

v5 也是在建仓库之前渲染的，它的完整工程作为导入之后的下一个提交进入仓库，`v5` tag 打在这个提交上。从 v6 起，每一轮修改走一个 PR，在 PR 的提交上渲染，`vN` tag 打在渲染这一版的那个提交上，`versions/vN/NOTES.md` 只记这一轮的改动。流程见 [CONTRIBUTING.md](../CONTRIBUTING.md)。

v1–v4 were made before this repository existed. v4's whole project survived and is the source at the root of the import commit. Of v1–v3 only the film, a snapshot of the narration and the composition as backed up before the next round began were kept, and for v3 also the voice clips; those files sit in `versions/vN/` as they were, and no commit history has been invented for them.

- `vN`: the tagged commit is the version's complete source and re-renders it.
- `archive-vN`: the tag points at the import commit; only part of that version's source survives, all of it in `versions/vN/`.

v5 was also rendered before the repository existed; its whole project came in as the commit after the import, and `v5` is tagged there. From v6 on, each round is one PR rendered from its own commits, the `vN` tag goes on the commit that rendered it, and `versions/vN/NOTES.md` holds only that round's changes. See [CONTRIBUTING.md](../CONTRIBUTING.md).
