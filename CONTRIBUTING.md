# Working on the film

The film is code. `film/index.html` is one [huashu-motion](https://github.com/alchaincyf/huashu-motion) composition
(HTML, CSS and GSAP) that headless Chrome renders frame by frame. The voice is one TTS clip per narration line, and
the picture is timed to the voice, never the other way round. One source makes both language cuts.

## Layout

```
film/index.html           the composition: every scene, both languages, the timing anchors
film/glyphs.js            PenguinHarness line icons (path data)
film/assets/              logo, workbench icons, plugin-market covers (fonts are restored by tools/setup.sh)
narration-zh.json         the narration lines: "sub" = subtitle text ("|" forces a subtitle break),
narration-en.json         "tts" = what the voice reads, "act" = the act the line belongs to
audio/<lang>/clips/       one WAV per narration line, the take the film uses (source material: TTS is not repeatable)
tools/                    setup, rendering, TTS and checks (see below)
third_party/huashu-motion the om CLI and runtime, a submodule pinned to v0.6.1
versions/                 per-version notes, and what survives of the versions made before this repository
```

Not in git (`.gitignore`): `film-zh/` and `film-en/` (built per language), `film/vendor/` and `film/assets/fonts/`
(restored by `tools/setup.sh`), the built audio (`audio/<lang>/{proc,tmp,takes}/`, `voice.wav`, `mix.wav`),
`out/` (renders) and `review/` (stills). Renders are published as release assets, never committed.

## Render from a fresh clone

Needs Node 22 or newer, FFmpeg with ffprobe, Python 3, git, and Chrome or Chromium (Google Chrome, Chromium, Edge or
Playwright's Chromium are found automatically; otherwise set `OM_CHROME` to the executable).

```sh
git clone --recurse-submodules https://github.com/Prism-Shadow/penguin-harness-promotion-video.git
cd penguin-harness-promotion-video

# MiSans may not be redistributed here, so setup reads it from a PenguinHarness clone (once per machine)
git clone --filter=blob:none https://github.com/Prism-Shadow/penguin-harness.git ../penguin-harness
PENGUIN_HARNESS_DIR=../penguin-harness tools/setup.sh

tools/render.sh zh en        # or just one language
```

The result is `out/penguinharness-promo-<lang>.mp4` (1080p, H.264 + AAC), `-<lang>-720p.mp4` and `.srt`.
`tools/setup.sh` stops with a message if anything is missing and checks every restored file against
`tools/assets.sha256`. `tools/render.sh` needs no TTS key: it uses the committed clips.

What `tools/render.sh` runs, step by step, when you only need part of it:

```sh
python3 tools/build_audio.py --lang zh   # audio/zh/voice.wav, film-zh/timeline.js, out/penguinharness-promo-zh.srt
tools/make-lang.sh zh                    # film-zh/: index.html, lang.js, links back to film/
tools/om sound film-zh                   # film-zh/assets/sound.wav, the synthesized score
tools/om render film-zh                  # film-zh/out/*.mp4, picture and score, no voice
tools/finalize.sh zh                     # voice over the ducked score, -16 LUFS, then the two MP4s
```

A picture-only change needs only the last four steps; `build_audio.py` is needed again when a clip or the
narration's timing changes, and once in every fresh clone.

## Editing the film

- `film/` is the only place scenes are edited. `tools/make-lang.sh` copies `index.html` into `film-<lang>/` with a
  `lang.js` that sets `window.LANG`. Inside `index.html`, `L(zh, en)` picks a string, `DICT` turns every Chinese text
  node into its English string in the English cut, and `CMAP` maps each Chinese timing anchor to the English phrase
  that lands at the same moment. The English cut hides the 50-yuan Token line (`#note`).
- Every scene is a `<section class="scene">`, one per beat, in film order: `#scA` pelican, `#scB` three generations,
  `#scHero` (the apps whose versions climb, the loop around the mark), `#scC` why self-evolution needs an OS, `#scD`
  scattered Harnesses, `#scE` App Center + SDK + one app as a Harness, `#scF` scheduler + the token bill, `#scK`
  shared memory and Trace, `#scG` wish-style programming and tuning, `#scL` one RSI interface for n apps × n
  algorithms, `#scW` the swarm at work, `#scM` what one evolution costs, `#scO` the OS evolving itself, `#scH` the
  three columns, `#scP` personal Harness OS desktops, `#scI` app market, `#scQ` the galaxy of personal desktops,
  `#scJ` end card. Timeline labels `scene:<id>` name them in the studio
  (`tools/om studio film-zh`); the studio edits `film-zh/index.html`, so carry its changes back to `film/index.html`
  before `tools/make-lang.sh` copies over them.
- The film's spine is the OS evolving while you watch: `#osBadge`, above every scene, flies out of the hero mark and
  shows the OS's version from then until the galaxy. `rounds(t)` in the clock section counts its steps from time
  alone (faster as the film goes on, with a burst while `#scO` plays), and `#scO` shows the same count large.
- Timing is anchored to the voice: `S('s07')` is when line s07 starts, `F('s09', 0.45)` a share of the way through
  it, `C('浓缩成了基础 SDK')` when the subtitle cue holding that phrase starts. A re-recorded line moves its picture
  with it in both languages.
- `#space` is the moving background behind every dark scene (aurora, three depths of stars, particles), drawn from
  time in `OM.clock(...)` at the end of the file, like typing text, logs, counters and the subtitles. It rises with the
  film: the stars drift faster and the light widens and brightens from the first frame to the last.
  `window.FREEZE_BG` and `window.NO_TWINKLE` (set by `tools/jitter.sh`) freeze it so the stillness check sees content only.
- Layout sits on one grid: 120 px outer margins, 12 columns of 118 px with 24 px gutters, headline lines at 84 and
  124, the content floor at 880 and the subtitle line at 966 (`tools/guides.sh` draws it over stills).
- End-card values are composition variables: `tools/om vars film`, `tools/om set siteNote="…" film`.
- The "Made with huashu-motion" signature stays off (`data-om-signature="off"` on `<html>`).
- Pauses between lines are constants at the top of `tools/build_audio.py` (`LEAD`, `GAP`, `GAP_SOFT`, `GAP_ACT`, `TAIL`).
  A line's `"hold"` in the narration adds that many seconds after it, for a picture that needs to land.

## Changing the narration

The voice is DeepSeek TTS through the TokenDance gateway: `tide` for Chinese, `stella` for English. The key is read
from the environment variable `TOKENDANCE_API_KEY` and nothing writes it anywhere; never put it in a file in this
repository, in a commit message or in a PR.

```sh
export TOKENDANCE_API_KEY=…                       # in your shell only
python3 tools/tts.py narration-zh.json audio/zh/clips --voice tide --only s05 --force
python3 tools/takes.py narration-en.json audio/en/clips s05 --takes 3 --voice stella   # keeps the clearest take
python3 tools/asr.py audio/en/clips/s05.wav       # hear it back as text
python3 tools/joins.py audio/zh/clips/s09.wav 模型 Token   # is there a pause between two words? (needs faster-whisper)
```

Commit the kept clip in `audio/<lang>/clips/`; the other takes land in `audio/<lang>/takes/`, which is not committed.
A line's `"from"` in the narration names the takes folder its clip was taken from (`null` = recorded for this
version). When a round reuses recordings from several earlier takes folders, `python3 tools/assemble.py <lang>`
rebuilds `clips/` from them and lists the lines still to record; it leaves `clips/` alone if a named take is missing.

## Checks

```sh
tools/jitter.sh zh 30; tools/jitter.sh en 30   # resting passages (tools/jitter-<lang>.txt) must say distinct=1/30
tools/en-check.sh                              # no Chinese and no Token-bonus line in the English cut
FILM=film-zh tools/guides.sh zh-guides 2.5,18.5,42   # stills with the layout grid drawn over them
FILM=film-en tools/stills.sh en-check 12,30.5   # stills straight from a language folder (default film-zh)
tools/sheet.sh out/penguinharness-promo-zh.mp4 review/sheet-zh 2.5 6 320   # contact sheets of a render
tools/review-shots.sh r5 zh "41.5 88" 60       # frames of changed shots from the render
tools/sync.sh audio/zh/voice.wav 49.9 122.8    # voice onset against subtitle cue starts
python3 tools/offset.py out/penguinharness-promo-zh.mp4 audio/zh/voice.wav 49.9   # final mix vs voice track, in ms
tools/strip.sh out/penguinharness-promo-zh.mp4 88 2 10 review/strip.png   # a strip of frames from 88 s, 2 s at 10 fps
tools/final-checks.sh                          # delivery checks on both cuts: en-check, wording, loudness, peaks, onsets, lag
ONLY=market-grid tools/jitter.sh en 30         # re-check named passages only
```

Everything these write goes to `review/`, which is not committed.

## A revision round

One round of the owner's change requests is one PR and one version.

1. Branch from the latest `main`: `git switch -c round/vN-<topic>`.
2. Edit the source: `film/`, the narration, re-recorded clips, tools. Commit as you go.
3. Render both languages from the branch with `tools/render.sh`, run the checks, and look at the stills.
4. Write `versions/vN/NOTES.md` on the pattern of the earlier ones: date, length per language, voices, and the
   round's changes as a short changelog in Chinese with an English summary line. It becomes the release notes.
5. Open the PR (`gh pr create --base main`), English title and body, with before/after stills of the changed shots
   (drag them into the PR description; stills never go into git) and the lengths of both cuts.
6. Before merging, make sure the branch is up to date with `main` and that the renders you will publish came from
   its head commit; re-render if anything changed after them.
7. Squash-merge. Check that the merge commit has the same tree as the commit you rendered
   (`git diff <rendered commit> <merge commit>` prints nothing), then tag it and publish the release:

```sh
git switch main && git pull
tools/stage-release.sh vN          # links out/ under the release names, prints the command below
git tag vN && git push origin vN
gh release create vN --verify-tag --title "vN — <short title>" --notes-file versions/vN/NOTES.md out/release/vN/*
```

Release assets are named `penguinharness-promo-<lang>-vN.mp4`, `penguinharness-promo-<lang>-vN-720p.mp4` and
`penguinharness-promo-<lang>-vN.srt`. A contact sheet of the cut may be added as `contact-sheet-<lang>-vN.png`.
Every `vN` tag points at the commit that renders that version; tags are never moved. `archive-v1` to `archive-v3`
are the exception, described in `versions/README.md`.

## What never goes in

API keys or tokens, hostnames, user names and home paths of the machines you render on (the tools use relative
paths and environment variables), font files whose licence forbids redistribution (MiSans), other people's videos,
music or reference frames, renders and review stills. `THIRD_PARTY.md` lists the third-party material the film
uses and why each piece is or is not in the repository.
