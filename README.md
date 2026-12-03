# PenguinHarness 宣传片 / PenguinHarness promotional film

[PenguinHarness](https://github.com/Prism-Shadow/penguin-harness) 宣传片的源码仓库。影片是用代码写成的：仓库里放源码和文档，**成片在 [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases) 中下载**，每一版一个 Release。各版改了什么见 [CHANGELOG.md](CHANGELOG.md)。

The source of the PenguinHarness promotional film. The film is code: this repository holds its source and documents,
and **the finished films are in [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases)**,
one per version. What changed in each is in [CHANGELOG.md](CHANGELOG.md).

## 目录 / Folders

| 目录 Folder | 内容 | What it holds |
|---|---|---|
| `src/` | 场景（`index.html`）和中英两份旁白脚本 | the composition (`index.html`) and the narration script of each language |
| `assets/` | 图标、插件市场封面、配音片段 | logo and icons, plugin-market covers, voice clips |
| `scripts/` | 准备环境、构建、渲染、配音、发布 | setup, build, render, voice recording, release |
| `tests/` | 成片检查 | the checks a finished film has to pass |
| `docs/` | [影片的构成](docs/architecture.md)、[一轮修改怎么做](docs/revision-round.md)、[各版说明](docs/releases/) | [how the film is put together](docs/architecture.md), [a revision round in detail](docs/revision-round.md), [the notes of each version](docs/releases/) |
| `archive/` | v1–v4 留存的旧源文件 | [what survives](archive/README.md) of the sources of v1–v4 |
| `third_party/` | huashu-motion 子模块（渲染引擎） | the huashu-motion submodule, which renders the film |
| `build/`、`dist/` | 生成的文件和成片，不入库 | generated files and the finished films, not in git |

## 快速开始 / Quick start

从全新克隆渲染出成片，需要 Node 22+、FFmpeg、Python 3、Make 和 Chrome / Chromium：

To render the films from a fresh clone you need Node 22+, FFmpeg, Python 3, Make and Chrome or Chromium:

```sh
git clone --recurse-submodules https://github.com/Prism-Shadow/penguin-harness-promotion-video.git
cd penguin-harness-promotion-video
git clone --filter=blob:none https://github.com/Prism-Shadow/penguin-harness.git ../penguin-harness   # for the MiSans fonts
make setup PENGUIN_HARNESS_DIR=../penguin-harness
make render        # both languages, into dist/; LANGS=zh renders one
```

MiSans 字体的许可不允许单独再分发，所以仓库不带字体文件，由 `make setup` 从 PenguinHarness 仓库读取。渲染用的是仓库里的配音片段，不需要任何 Key。`make` 列出全部命令，修改影片的流程见 [CONTRIBUTING.md](CONTRIBUTING.md)。

MiSans may not be redistributed on its own, so the repository does not carry the font files and `make setup` reads them
from a PenguinHarness clone. Rendering uses the committed voice clips and needs no key. `make` lists every command;
how to change the film is in [CONTRIBUTING.md](CONTRIBUTING.md).

## 许可 / Licence

Apache-2.0 for this repository's own files ([LICENSE](LICENSE)). Third-party material and why each piece is or is
not included: [THIRD_PARTY.md](THIRD_PARTY.md). 第三方素材及其许可见 THIRD_PARTY.md。
