# A revision round in detail

English | <a href="revision-round.zh.md">简体中文</a>

The steps of a round are in [CONTRIBUTING.md](../CONTRIBUTING.md). This page has the commands behind three of them.

## Re-record a line

The voice is DeepSeek TTS through the TokenDance gateway: `tide` for Chinese, `stella` for English. The key is read
from the environment variable `TOKENDANCE_API_KEY` and nothing writes it anywhere; never put it in a file in this
repository, in a commit message or in a PR.

```sh
export TOKENDANCE_API_KEY=…                       # in your shell only
python3 scripts/tts.py src/narration-zh.json assets/voice/zh --voice tide --only s05 --force
python3 scripts/takes.py src/narration-en.json assets/voice/en s05 --takes 3 --voice stella   # keeps the clearest take
python3 tests/asr.py assets/voice/en/s05.wav       # hear it back as text
python3 tests/joins.py assets/voice/zh/s09.wav 模型 Token   # is there a pause between two words? (needs faster-whisper)
```

Commit the kept clip in `assets/voice/<lang>/`; the other takes land in its `takes/` folder, which is not committed.
A line's `"from"` in the narration names the takes folder its clip was taken from (`null` = recorded for this
version). When a round reuses recordings from several earlier takes folders, `python3 scripts/assemble.py <lang>`
rebuilds the clips from them and lists the lines still to record; it changes nothing if a named take is missing.

Subtitle breaks inside a line are estimated from the text and snapped to the pauses in the clip. Where that misses, a
line's `"cuts"` gives the second at which each later cue begins; drop or re-measure it when the line is re-recorded.

## Check the films

`make test` runs the stillness checks, the cut checks, the motion checks and the delivery checks on the films in
`dist/`. They print measurements to read: a resting passage must say `distinct=1/…` (one distinct frame), no frame may
show two shots, every camera move must be within the motion limits, and the English cut must report no Chinese. The
same checks one by one, and the tools for looking at a render:

```sh
tests/jitter.sh zh 30; tests/jitter.sh en 30   # resting passages (tests/jitter-<lang>.txt) must say distinct=1/…
ONLY=market tests/jitter.sh en 30             # re-check named passages only
tests/cuts.sh zh; tests/cuts.sh en             # no frame shows two shots; lists every cut and its blank frames
tests/motion.sh zh; tests/motion.sh en         # text moving smoothly while the camera enters and pushes (needs .venv/ from make setup)
tests/motion.sh zh --only rsi-loop --keep build/review/motion-frames   # one shot, keeping the frames it measured
node tests/overflow.mjs zh; node tests/overflow.mjs en   # text and icons that leave their panel (run `. scripts/env.sh` first)
tests/final-checks.sh                          # delivery checks on both cuts: en-check, wording, loudness, peaks, onsets, lag
tests/en-check.sh                              # no Chinese and no Token-bonus line in the English cut
tests/sync.sh build/audio/zh/voice.wav 49.9 122.8   # voice onset against subtitle cue starts
python3 tests/offset.py dist/penguinharness-promo-zh.mp4 build/audio/zh/voice.wav 49.9   # final mix vs voice track, in ms

FILM=build/zh scripts/guides.sh zh-guides 2.5,18.5,42   # stills with the layout grid drawn over them
FILM=build/zh scripts/stills.sh zh-check 12,30.5   # stills straight from a language folder (default build/en)
scripts/sheet.sh dist/penguinharness-promo-zh.mp4 build/review/sheet-zh 2.5 6 320   # contact sheets of a render
scripts/review-shots.sh r5 zh "41.5 88" 60     # frames of changed shots from the render
scripts/strip.sh dist/penguinharness-promo-zh.mp4 88 2 10 build/review/strip.png   # a strip of frames from 88 s, 2 s at 10 fps
```

Everything these write goes to `build/review/`, which is not committed.

## Compare a variant

The dark theme and the two other candidate scores (`docs/architecture.md`, "From source to film") are rendered beside
the cut, never over it: their folders and files carry the variant's name.

```sh
THEME=dark scripts/render.sh zh                           # the dark cut: dist/penguinharness-promo-zh-dark.mp4
FILM=build/zh-dark scripts/stills.sh zh-dark 6,45,56      # stills of the dark theme
MUSIC=B scripts/build.sh zh && MUSIC=B scripts/finalize.sh zh build/zh/out/<render>.mp4   # score B over the cut's picture
```

`make test` checks the cut (light, with the written score). Look at a variant by eye before showing it. The defaults are
in `scripts/variant.sh` and `src/index.html` (`LIGHT`, and the `OM.music` call for the written score).

## Publish

1. Before merging, make sure the branch is up to date with `main` and that the renders you will publish came from its
   head commit; re-render if anything changed after them.
2. Squash-merge. Check that the merge commit has the same tree as the commit you rendered: `git diff <rendered commit>
   <merge commit>` prints nothing.
3. Tag the merge commit and publish the release. `make release` gives the films in `dist/` their release names and
   prints the `gh release create` command, which uploads them with `docs/releases/vN.md` as the release notes; run it with
   a short title filled in. The notes are the English `vN.md`; the line at their top links to the Chinese twin
   `docs/releases/vN.zh.md` on `main`, so the release page stays bilingual through that link, and `make release` stops
   if either file is missing.

```sh
git switch main && git pull
git tag vN && git push origin vN
make release VERSION=vN
```

Release assets are named `penguinharness-promo-<lang>-vN.mp4`, `penguinharness-promo-<lang>-vN-720p.mp4` and
`penguinharness-promo-<lang>-vN.srt`. A contact sheet of the cut may be added as `contact-sheet-<lang>-vN.png`.
Every `vN` tag points at the commit that renders that version; tags are never moved. `archive-v1` to `archive-v3`
are the exception, described in [archive/README.md](../archive/README.md).

### README cuts

GitHub plays a video inline in a README only from a `user-attachments` URL, which it gives a file dragged into a
comment, and it refuses a file over 10 MB there. `make readme-cut` re-encodes each film in `dist/` to about 9.5 MB
(720p, two-pass H.264, AAC 64 kbps) as `dist/penguinharness-promo-<lang>-readme.mp4`. To cut a published version,
download its full-resolution asset and name it: `make readme-cut LANGS=en FILM=<path>/penguinharness-promo-en-vN.mp4`.
A published release cannot take new assets, so the cuts of a released `vN` go to a release of their own, `vN-readme`,
tagged on the same commit, as `penguinharness-promo-<lang>-vN-readme.mp4`.
