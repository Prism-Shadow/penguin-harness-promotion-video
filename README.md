# PenguinHarness promotional film

English | <a href="README.zh.md">简体中文</a>

The source of the [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness) promotional film. The film is code:
this repository holds its source and documents, and **the finished films are in
[Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases)**, one per version. What changed in
each is in [CHANGELOG.md](CHANGELOG.md).

## Folders

| Folder | What it holds |
|---|---|
| `src/` | the composition (`index.html`) and the narration script of each language |
| `assets/` | logo and icons, plugin-market covers, voice clips |
| `scripts/` | setup, build, render, voice recording, release |
| `tests/` | the checks a finished film has to pass |
| `docs/` | [the script](docs/script.md), [how the film is put together](docs/architecture.md), [a revision round in detail](docs/revision-round.md), [the notes of each version](docs/releases/) |
| `archive/` | [what survives](archive/README.md) of the sources of v1–v4 |
| `third_party/` | the huashu-motion submodule, which renders the film |
| `build/`, `dist/` | generated files and the finished films, not in git |

## Quick start

To render the films from a fresh clone you need Node 22+, FFmpeg, Python 3, Make and Chrome or Chromium:

```sh
git clone --recurse-submodules https://github.com/Prism-Shadow/penguin-harness-promotion-video.git
cd penguin-harness-promotion-video
git clone --filter=blob:none https://github.com/Prism-Shadow/penguin-harness.git ../penguin-harness   # for the MiSans fonts
make setup PENGUIN_HARNESS_DIR=../penguin-harness
make render        # both languages, into dist/; LANGS=en renders one
```

MiSans may not be redistributed on its own, so the repository does not carry the font files and `make setup` reads them
from a PenguinHarness clone. Rendering uses the committed voice clips and needs no key. `make` lists every command;
how to change the film is in [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

Apache-2.0 for this repository's own files ([LICENSE](LICENSE)). Third-party material and why each piece is or is
not included: [THIRD_PARTY.md](THIRD_PARTY.md).
