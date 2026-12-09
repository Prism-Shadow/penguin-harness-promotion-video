# PenguinHarness 宣传片

<a href="README.md">English</a> | 简体中文

[PenguinHarness](https://github.com/Prism-Shadow/penguin-harness) 宣传片的源码仓库。影片是用代码写成的：仓库里放源码和文档，**成片在 [Releases](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases) 中下载**，每一版一个 Release。各版改了什么见 [CHANGELOG.zh.md](CHANGELOG.zh.md)。

## 目录

| 目录 | 内容 |
|---|---|
| `src/` | 场景（`index.html`）和中英两份旁白脚本 |
| `assets/` | 图标、插件市场封面、配音片段 |
| `scripts/` | 准备环境、构建、渲染、配音、发布 |
| `tests/` | 成片检查 |
| `docs/` | [文案](docs/script.zh.md)、[影片的构成](docs/architecture.zh.md)、[一轮修改怎么做](docs/revision-round.zh.md)、[各版说明](docs/releases/) |
| `archive/` | v1–v4 [留存的旧源文件](archive/README.zh.md) |
| `third_party/` | huashu-motion 子模块（渲染引擎） |
| `build/`、`dist/` | 生成的文件和成片，不入库 |

## 快速开始

从全新克隆渲染出成片，需要 Node 22+、FFmpeg、Python 3、Make 和 Chrome / Chromium：

```sh
git clone --recurse-submodules https://github.com/Prism-Shadow/penguin-harness-promotion-video.git
cd penguin-harness-promotion-video
git clone --filter=blob:none https://github.com/Prism-Shadow/penguin-harness.git ../penguin-harness   # 用于读取 MiSans 字体
make setup PENGUIN_HARNESS_DIR=../penguin-harness
make render        # 两种语言，输出到 dist/；LANGS=en 只渲染一种
```

MiSans 字体的许可不允许单独再分发，所以仓库不带字体文件，由 `make setup` 从 PenguinHarness 仓库读取。渲染用的是仓库里的配音片段，不需要任何 Key。`make` 列出全部命令，修改影片的流程见 [CONTRIBUTING.zh.md](CONTRIBUTING.zh.md)。

## 许可

本仓库自有的文件采用 Apache-2.0 许可（[LICENSE](LICENSE)）。第三方素材及其许可，以及每一项为什么收录或不收录，见 [THIRD_PARTY.zh.md](THIRD_PARTY.zh.md)。
