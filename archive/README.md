# Sources of earlier versions

English | <a href="README.zh.md">简体中文</a>

v1–v4 were made before this repository existed. Only part of the source of v1–v3 survived: this folder keeps those compositions, narration, timelines and voice clips unchanged, and no commit history has been invented for them. v4's complete source is at its tag; only its narration snapshots are here. The films are in [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases).

| Version | Tag | Source |
|---|---|---|
| [v1](../docs/releases/v1.md) | `archive-v1` | partly preserved |
| [v2](../docs/releases/v2.md) | `archive-v2` | picture re-renderable, voice lost |
| [v3](../docs/releases/v3.md) | `archive-v3` | re-renderable (see its notes) |
| [v4](../docs/releases/v4.md) | `v4` | complete |
| [v5](../docs/releases/v5.md) | `v5` | complete |
| [v6](../docs/releases/v6.md) | `v6` | complete |

- `vN`: the tagged commit is the version's complete source and re-renders it. v4 is the import commit and v5 the one after it; from v6 on, the tag goes on the round's merge commit, whose files are identical to those of the commit that was rendered.
- `archive-vN`: the tag points at the import commit. Only part of that version's source survives, all of it in this folder (`versions/vN/` at the tag).

The tags up to v6 hold the old folder layout: scenes in `film/`, narration in `narration-*.json` at the root, voice clips in `audio/`, scripts in `tools/` and the notes in `versions/`. To re-render v4, v5 or v6, check out its tag and follow the README there.
