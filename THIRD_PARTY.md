# Third-party material

English | <a href="THIRD_PARTY.zh.md">简体中文</a>

This repository's own files are under the Apache License 2.0 (`LICENSE`). The film also uses the material below,
which keeps its own terms. What may not be redistributed here is not committed: `scripts/setup.sh` fetches it at
render time and checks it against `scripts/assets.sha256`.

| Material | Used for | Licence | In this repository? |
|---|---|---|---|
| [huashu-motion](https://github.com/alchaincyf/huashu-motion) v0.6.1, commit `f4f38bfe295a3f768753857be9236cc3277c7dad` | the `om` CLI that renders the composition, scores it and takes stills; the `OM` runtime the film runs on | MIT | No. A git submodule at `third_party/huashu-motion`; `scripts/setup.sh` copies its runtime (`runtime/om.js`) into `build/vendor/` |
| GSAP 3.14.2 | animation timeline | GSAP Standard "no charge" License (`GSAP-LICENSE.html` beside the file) | No. Copied from the submodule (`templates/blank/vendor/`) by `scripts/setup.sh` |
| Inter (variable WOFF) | the PenguinHarness wordmark and Latin display type | SIL Open Font License 1.1, © 2016 The Inter Project Authors | No. Copied from the submodule (`fonts/Inter-var.woff`, licence in `fonts/OFL.txt`) by `scripts/setup.sh` |
| MiSans 4.009 Regular and Medium, cut into `unicode-range` slices | all Chinese and most Latin text, as in PenguinHarness's Frost theme | MiSans Font Intellectual Property License Agreement (Xiaomi Inc.) | **No.** The agreement does not allow distributing the font files on their own, so `scripts/setup.sh` reads them from a PenguinHarness clone at commit `1249e00d93fe1639675916d954e60e4466f31a34` (`packages/ui/src/fonts/misans/`, licence in `packages/ui/src/fonts/LICENSES/misans.txt`) and renames the family to "PH MiSans" so an installed MiSans cannot stand in. The agreement allows distributing promotional material made with MiSans, which is what the rendered films are. |
| PenguinHarness logo, workbench icons, plugin-market covers | `assets/brand/`, `assets/icons/`, `assets/market/` | Apache-2.0, from [Prism-Shadow/penguin-harness](https://github.com/Prism-Shadow/penguin-harness) | Yes, unchanged copies (sources below) |
| PenguinHarness line icons, theme colours, interface texts | `src/glyphs.js` and the scenes in `src/index.html` | Apache-2.0, from Prism-Shadow/penguin-harness | Yes |

Sources of the PenguinHarness copies, all identical to `origin/main` of Prism-Shadow/penguin-harness when imported:

| Here | PenguinHarness |
|---|---|
| `assets/brand/penguin-logo.svg` | `packages/landing/public/penguin-logo.svg` |
| `assets/icons/{benchmark,images,slides,support}.svg` | `plugins/{agent-evaluation,multimodal-tools,use-bento-slides,penguin-support}/workbenches/*/ui/icon.svg` |
| `assets/market/<plugin>.webp` | `packages/server/src/plugin/market-covers/<plugin>/cover-640.webp` |
| `src/glyphs.js` | path data from `packages/ui/src/components/icons/icons.ts` |
| Frost colours, App Center tiles, prompts, workbench texts in `src/index.html` | `packages/ui/src/themes/modern/tokens.css`, `packages/landing/src/components/application-diagrams.{tsx,css}`, `packages/landing/src/sections/self-improve.tsx`, `packages/landing/src/lib/strings.ts`, `packages/web/src/lib/strings.ts` |

## Sound

- **Music and effects** are synthesized by huashu-motion's sound engine from the film's own timeline
  (`OM.music({ style: 'cinematic', … })` and `OM.sfx(…)` in `src/index.html`): no track from huashu-motion's music
  library and no sample pack was used. `scripts/env.sh` sets `OM_SAMPLES=off` so that a sample pack installed on a
  render machine cannot change the score.
- **Voice**: the clips in `assets/voice/<lang>/` (and `archive/v3/audio/`) were generated for this film with DeepSeek
  TTS through the TokenDance gateway, voices `tide` (Chinese) and `stella` (English); `scripts/tts.py` records them.

## Not used

`src/index.html` names "Noto Sans SC" only as a CSS fallback after "PH MiSans"; no Noto file is shipped or loaded.
The "Made with huashu-motion" signature is switched off (`data-om-signature="off"` on `<html>`), an option
huashu-motion provides.
