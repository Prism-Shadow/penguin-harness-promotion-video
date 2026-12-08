# 参与修改

<a href="CONTRIBUTING.md">English</a> | 简体中文

这个仓库和其他代码仓库一样维护：源文件在 git 里，成片是 Release 的附件。按 [README.zh.md](README.zh.md) 的快速开始准备好克隆；[docs/architecture.zh.md](docs/architecture.zh.md) 讲影片是怎么构成的、要改什么去哪里改。

## 一轮修改

Owner 的一轮修改意见对应一个分支、一个 PR 和一个版本。

1. **开分支**：从最新的 `main` 开出，`git switch -c round/vN-<topic>`。
2. **改源文件**：场景和旁白在 `src/`，配音片段在 `assets/voice/`。边改边提交。重录一句旁白见 [docs/revision-round.zh.md](docs/revision-round.zh.md#重录一句旁白)。
3. **渲染**：在分支上渲染两种语言，`make render`。
4. **检查**：`make test`，再看改动镜头的静帧（[检查输出的含义](docs/revision-round.zh.md#检查成片)）。
5. **写下来**：仿照前几版写 `docs/releases/vN.md`（日期、各语言的时长、配音，以及这一轮的改动，用英文写，开头附一行指向中文说明的链接），它就是 Release 的说明；再写它的中文版 `docs/releases/vN.zh.md`；然后在 `CHANGELOG.md` 和 `CHANGELOG.zh.md` 的最前面各加一条简短的记录。
6. **开 PR**（`gh pr create --base main`），标题和正文用英文，附上改动镜头的前后对比静帧（拖进 PR 描述里；静帧从不进 git）和两个版本的时长。
7. **合并、打 tag、发布**：squash 合并，在合并提交上打 tag `vN`，把 `dist/` 里的成片作为这个 Release 的附件发布（[具体步骤](docs/revision-round.zh.md#发布)）。

## 语言

英文是这个仓库的工作语言：文档、代码注释、脚本输出、测试名、提交信息和 PR 都用英文。每份文档旁边有一份中文版，`<name>.md` 旁边放 `<name>.zh.md`，章节相同、顺序一致；两份在同一个 PR 里一起改。影片的中文内容是例外，仍然用中文：中文旁白（`src/narration-zh.json`）、它的配音片段和字幕，以及场景里的中文画面文字。

## 什么不能入库

API Key 或 Token，渲染所用机器的主机名、用户名和家目录路径（脚本只用相对路径和环境变量），许可不允许再分发的字体文件（MiSans），别人的视频、音乐或参考帧，渲染出的成片和审阅用的静帧。[THIRD_PARTY.zh.md](THIRD_PARTY.zh.md) 列出影片用到的第三方素材，以及每一项为什么收录或不收录。
