# 第三方素材

<a href="THIRD_PARTY.md">English</a> | 简体中文

本仓库自有的文件采用 Apache License 2.0（`LICENSE`）。影片还用到下面这些素材，它们各自保留自己的条款。不能在这里再分发的素材不入库：由 `scripts/setup.sh` 在渲染时获取，并按 `scripts/assets.sha256` 校验。

| 素材 | 用途 | 许可 | 是否在本仓库中 |
|---|---|---|---|
| [huashu-motion](https://github.com/alchaincyf/huashu-motion) v0.6.1，提交 `f4f38bfe295a3f768753857be9236cc3277c7dad` | 渲染场景、配乐和截取静帧的 `om` 命令行工具；影片运行所依赖的 `OM` 运行时 | MIT | 否。它是 `third_party/huashu-motion` 处的 git 子模块；`scripts/setup.sh` 把它的运行时（`runtime/om.js`）复制到 `build/vendor/` |
| GSAP 3.14.2 | 动画时间轴 | GSAP Standard "no charge" License（文件旁的 `GSAP-LICENSE.html`） | 否。由 `scripts/setup.sh` 从子模块（`templates/blank/vendor/`）复制 |
| Inter（可变字体 WOFF） | PenguinHarness 字标和拉丁文展示字体 | SIL Open Font License 1.1，© 2016 The Inter Project Authors | 否。由 `scripts/setup.sh` 从子模块复制（`fonts/Inter-var.woff`，许可在 `fonts/OFL.txt`） |
| MiSans 4.009 Regular 与 Medium，切分为 `unicode-range` 分片 | 全部中文和大部分拉丁文文字，与 PenguinHarness 的 Frost 主题一致 | MiSans 字体知识产权许可协议（小米公司） | **否。** 协议不允许单独分发字体文件，所以 `scripts/setup.sh` 从提交 `1249e00d93fe1639675916d954e60e4466f31a34` 处的 PenguinHarness 克隆中读取（`packages/ui/src/fonts/misans/`，许可在 `packages/ui/src/fonts/LICENSES/misans.txt`），并把字体家族改名为 "PH MiSans"，这样本机安装的 MiSans 无法顶替它。协议允许分发用 MiSans 制作的宣传物料，渲染出的成片正属于此类。 |
| PenguinHarness logo、工作台图标、插件市场封面 | `assets/brand/`、`assets/icons/`、`assets/market/` | Apache-2.0，来自 [Prism-Shadow/penguin-harness](https://github.com/Prism-Shadow/penguin-harness) | 是，未经修改的副本（来源见下） |
| PenguinHarness 线条图标、主题配色、界面文字 | `src/glyphs.js` 和 `src/index.html` 里的场景 | Apache-2.0，来自 Prism-Shadow/penguin-harness | 是 |

PenguinHarness 副本的来源，导入时都与 Prism-Shadow/penguin-harness 的 `origin/main` 完全一致：

| 本仓库 | PenguinHarness |
|---|---|
| `assets/brand/penguin-logo.svg` | `packages/landing/public/penguin-logo.svg` |
| `assets/icons/{benchmark,images,slides,support}.svg` | `plugins/{agent-evaluation,multimodal-tools,use-bento-slides,penguin-support}/workbenches/*/ui/icon.svg` |
| `assets/market/<plugin>.webp` | `packages/server/src/plugin/market-covers/<plugin>/cover-640.webp` |
| `src/glyphs.js` | 路径数据取自 `packages/ui/src/components/icons/icons.ts` |
| `src/index.html` 里的 Frost 配色、应用中心图块、提示词、工作台文字 | `packages/ui/src/themes/modern/tokens.css`、`packages/landing/src/components/application-diagrams.{tsx,css}`、`packages/landing/src/sections/self-improve.tsx`、`packages/landing/src/lib/strings.ts`、`packages/web/src/lib/strings.ts` |

## 声音

- **配乐和音效**由 huashu-motion 的声音引擎按影片自己的时间轴合成（`src/index.html` 里的 `OM.music({ style: 'cinematic', … })` 和 `OM.sfx(…)`）：没有使用 huashu-motion 音乐库里的任何曲目，也没有使用采样包。`scripts/env.sh` 设置 `OM_SAMPLES=off`，这样渲染机器上装的采样包不会改变配乐。
- **配音**：`assets/voice/<lang>/`（以及 `archive/v3/audio/`）里的片段是为这部影片用 DeepSeek TTS 经 TokenDance 网关生成的，音色为 `tide`（中文）和 `stella`（英文）；由 `scripts/tts.py` 录制。

## 未使用

`src/index.html` 只在 "PH MiSans" 之后把 "Noto Sans SC" 写作 CSS 后备字体；不附带也不加载任何 Noto 字体文件。"Made with huashu-motion" 署名已关闭（`<html>` 上的 `data-om-signature="off"`），这是 huashu-motion 提供的选项。
