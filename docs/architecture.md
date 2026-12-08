# How the film is put together

The film is code. `src/index.html` is one [huashu-motion](https://github.com/alchaincyf/huashu-motion) composition
(HTML, CSS and GSAP) that headless Chrome renders frame by frame. The voice is one TTS clip per narration line, and
the picture is timed to the voice, never the other way round. One source makes both language cuts.

## Source files

```
src/index.html            the composition: every scene, both languages, the timing anchors
src/glyphs.js             PenguinHarness line icons (path data)
src/narration-zh.json     the narration lines: "sub" = subtitle text ("|" forces a subtitle break),
src/narration-en.json     "tts" = what the voice reads, "act" = the act the line belongs to,
                          "hold" = extra seconds of pause after the line (optional)
assets/brand|icons|market logo, workbench icons, plugin-market covers
assets/voice/<lang>/      one WAV per narration line, the take the film uses (source material: TTS is not repeatable)
third_party/huashu-motion the om CLI and runtime, a submodule pinned to v0.6.1
```

## From source to film

`make setup` restores what the repository does not carry (`scripts/setup.sh`): GSAP and the om runtime into
`build/vendor/`, Inter and MiSans into `build/fonts/`, every file checked against `scripts/assets.sha256`, and numpy and
OpenCV for the motion check into `.venv/`. It stops with a message if anything is missing. Chrome, Chromium, Edge and
Playwright's Chromium are found automatically; otherwise set `OM_CHROME` to the executable.

`make render` runs these steps for each language; run them one by one when you only need part of it. `make build` stops
before the picture.

```sh
python3 scripts/build_audio.py --lang zh   # build/audio/zh/voice.wav, build/zh/timeline.js, dist/penguinharness-promo-zh.srt
scripts/make-lang.sh zh                    # build/zh/: index.html, lang.js, links back to src/ and assets/
scripts/om sound build/zh                  # build/zh/assets/sound.wav, the synthesized score
scripts/om render build/zh                 # build/zh/out/*.mp4, picture and score, no voice
scripts/finalize.sh zh                     # voice over the ducked score, -16 LUFS, then the two MP4s
```

A picture-only change needs only the last four steps; `build_audio.py` is needed again when a clip or the
narration's timing changes, and once in every fresh clone.

`build_audio.py --draft` lays the picture out before the voice exists: it estimates every line's length from its text
and writes only `build/<lang>/timeline.js`, marked `"draft": true`, with no voice and no subtitles file. Use it to block
out new or rewritten lines, then build again without it once the clips are recorded, and check the timing on the real
voice before rendering.

The result is `dist/penguinharness-promo-<lang>.mp4` (1080p, H.264 + AAC), `-<lang>-720p.mp4` and `.srt`. Everything in
`build/` and `dist/` can be deleted; the scripts make it again.

Two switches build a variant of the cut from the same source, for comparison (`scripts/variant.sh`): `THEME=light`
the light theme and `MUSIC=A|B|C` one of three candidate scores. With either set, `make-lang.sh`, `build.sh`,
`render.sh` and `finalize.sh` work in `build/<lang>-light/` (or `-music-A`, and so on) and write
`dist/penguinharness-promo-<lang>-light.mp4`; the variant shares its language's voice and timeline. A candidate score
needs no picture of its own:

```sh
THEME=light scripts/render.sh zh                        # dist/penguinharness-promo-zh-light.mp4 and -720p
MUSIC=A scripts/build.sh zh                             # build/zh-music-A/assets/sound.wav
MUSIC=A scripts/finalize.sh zh build/zh/out/<render>.mp4   # the dark picture with score A: dist/penguinharness-promo-zh-music-A.mp4
```

## The teaser

`make teaser` renders the 15-second teaser into `dist/penguinharness-teaser-<lang>.mp4` (`scripts/teaser.sh`). It is a
composition of its own and shares only the logo, the fonts and the tools with the film:

```
src/teaser/scene.js       the picture: one scene on a canvas, every frame a function of time
src/teaser/index.html     the end card, the score and the sound effects, on a grid of 24 beats at 96 BPM
src/teaser/narration.json the five voice lines per language and when each one starts
assets/voice/teaser/      its recordings
```

The only text before the end card is the name PenguinHarness. Three departments sit in their own cards, each with a person
at the top, its data and its own apps, and their messages bounce off the walls while more and more apps pile up.
PenguinHarness lands in the middle: the walls come down, it rises to head one platform, everything is sorted onto it by
kind, and a message arrives. The platform becomes the dock at the bottom. A coin rolls down and leaves a falling gold curve,
what it all costs. One app leaves the dock, climbs and gets better twice, and leaves a rising blue curve. Then everything
gathers into the penguin tile, and the mark settles on the end card.

The layout keeps to a few rules. Everything but the two curve fills stays inside x 120–1800 and y 90–990, also in motion.
Sizes come from one scale: 64, 96, 144 and 208 px. The mark, the tile and the name, is one element (`#mark`) that only
moves and scales, so it looks the same when it lands, at the head of the platform, on the dock and on the end card.

For stills, `scripts/teaser.sh --build zh`, then `FILM=build/teaser-zh scripts/stills.sh <tag> 0,2.5,5`.

## Editing the scenes

- `src/index.html` is the only place scenes are edited. `scripts/make-lang.sh` copies it into `build/<lang>/` with a
  `lang.js` that sets `window.LANG`. Inside `index.html`, every on-screen string is written as `L(zh, en)`, and `CMAP`
  maps each Chinese timing anchor to the English phrase that lands at the same moment. The English cut leaves out the
  50-yuan Token line (`#note`).
- Every scene is a `<section class="scene">`, one per beat, in film order: `#scPelican` the ghost year and the pelican,
  `#scOne` one Harness taking on more and getting the operations and the email wrong, `#scSubs` the pile of AI
  subscriptions, `#scWave` the wave of reworked Harnesses, `#scHero` the reveal, `#scAsk` the question, `#scApps` Harness
  apps, `#scUnify` many Harnesses fighting over the machine and one OS to build and evolve them, `#scSched` what the OS
  schedules (model Token and Agent Memory), `#scShare` apps sharing resources and knowledge, `#scPersonal` everyone's
  own OS and wish-style programming, `#scRSI` wish-style tuning, from a straw hut to a skyscraper, `#scFlow` apps
  joined into a workflow that evolves as a swarm, `#scCore` the three principles, `#scArch` files and the separation
  of storage and compute, `#scCli` the CLI against a pile of tool definitions, `#scLoop` the RSI loop and its
  algorithms, `#scMarket` the app market, `#scLocal` the local Harness OS, `#scStars` the GitHub stars, `#scSite` the
  download page, `#scEnd` the end card. `shot()` puts a `scene:<name>` timeline label on each, which names it in the
  studio (`scripts/om studio build/zh`); the studio edits `build/zh/index.html`, so carry its changes back to
  `src/index.html` before `scripts/make-lang.sh` copies over them.
- `window.SHOTS` lists every shot as `{name, start, end, move}` once the page has loaded, for review tools: stills at the
  middle and at the rest of each shot, the stillness check's passages (`tests/jitter-<lang>.txt`), and the camera move
  (`move`, from when the shot starts to appear to the end of the push) that the motion check measures.
- Two shots are never on screen together. At its cut a shot fades out to the graphite background in `OUT` (0.3 s,
  with a slight push and blur), and the next starts to appear only then (`gone`), fading in over `IN` (0.45 s); the
  cut stays where it was, so the rest before it, the voice and the subtitles are unchanged. The pelican's way out is
  its wipe. `tests/cuts.sh` (part of `make test`) steps through every frame and fails if one shows two scenes.
- The picture comes first, then what the voice names. Every part of a shot is on screen, at full strength, from its
  cut, and the camera's entrance is its arrival; nothing is darkened to make a point. As the narration reaches a part,
  `lit(el, t)` marks it and `unlit(el, t)` takes the mark away when the narration moves on, so one part carries it at a
  time; `pass(el, t)` marks a part for a moment, for a run of parts named together (the dozen Harnesses, the
  algorithms, the workflow's columns, the files). The mark is two numbers the timeline moves between 0 and 1 and the
  stylesheet reads: `--hlo`, on a surface (a window, card, tile, module or cover), draws a blue edge and a soft blue
  glow dropped a little below it, as if the part were lifted, and on a pane a faint blue wash; `--hl`, which inherits,
  turns the part's label, readout or line to the accent and passes the mark to a child surface where the part is a
  wrapper (an app's tile, a market cover, the laptop's screen glow). The mark only colours: it neither moves nor
  scales text, and every one is in place before its shot's resting stretch. Things still arrive on their cue only
  where the arriving is the content: the pelican drawn, the subscriptions piling up, the forks spreading, the mark
  landing, the hut growing into a tower, the star count, and inside a shot the Harness OS window the dozen Harnesses
  fly into and the app a wish assembles. Where the motion is the point, the picture is whole and what grows is a
  state: in s02 the queue floods, the load runs into the red and the work in progress stalls; in s09 a dozen unlike
  Harnesses, scattered at odd angles, fight over one shared compute bar.
- Two themes come from this one page, dark (the cut) and light (`window.THEME = 'light'`, which sets
  `data-theme="light"` on `<html>`). Lines, faint fills and greys are drawn in `--ink`, the theme's text colour as an
  r,g,b triplet, and shadows in `--shade` scaled by `--shk`; the light theme redefines these and the palette, and one
  block at the end of the stylesheet covers the rules with colours of their own (window and tile fills, the laptop, the
  desktops, the send buttons). Colours given as SVG attributes in the script use `INK` and `HI`, and the key light has
  30 % of its strength on the light stage. A terminal (`.keep-dark`) keeps the dark palette inside the light theme. Text
  in the light theme keeps at least 4.5:1 against white; `--t3` is the faintest.
- The score is synthesized by huashu-motion from the timeline (`OM.music`, near the end of the file): cinematic, 96 BPM,
  opening up with the reveal. `window.MUSIC` picks one of three brighter candidates from `SCORES` instead, all major,
  between 104 and 118 BPM and without the riser into the reveal: A the mallet style with piano, pluck and harp leads
  (104 BPM, D major), B the synth-pop pulse (118 BPM, C major), C the acoustic style with marimba and glockenspiel
  leads (108 BPM, G major). The synthesizer starts each scene's bar on its cut, so the beat bends at the cuts, by as
  much as 0.12–0.15 s whatever the tempo.
- s18–s20 each carry a title (`.kick`, top left at 220, 84, 40 px) naming the principle in the line's own words,
  numbered as on the s17 cards.
- What evolves on screen is the apps, each a Harness with its own version number. The OS is where they run, share and
  get scheduled; it has no version of its own.
- Timing is anchored to the voice: `S('s07')` is when line s07 starts, `F('s09', 0.45)` a share of the way through
  it, `C('统一所有')` when the subtitle cue holding that phrase starts. A re-recorded line moves its picture
  with it in both languages.
- The background is still: graphite (off-white in the light theme), one blue key light per scene (`#<scene>-key`) and a fixed tile of grain drawn
  once, so a resting shot is pixel-identical from frame to frame. Whatever changes with time (typing, counters,
  meters, moving dots and the subtitles) is drawn in `OM.clock(...)` near the end of the file, which touches the page
  only when a value actually changes. `tests/jitter.sh` still sets `window.FREEZE_BG` and `window.NO_TWINKLE`; the film no longer
  reads them.
- Every shot pushes in slowly and settles at least `REST` (1.2 s) before its cut, and every movement in it lands by
  then, so the last stretch of each shot holds still.
- The camera is two wrappers in every scene, `#<scene>-cam` (the entrance: scale 0.965 → 1, y 18 → 0) and
  `#<scene>-push` (the slow push). Both are composited layers (`will-change: transform`): their text is drawn once and
  the compositor scales it, so it glides instead of snapping onto the pixel grid at every new scale, and the entrance's
  y is not rounded to whole pixels. The push runs from 1/1.03 up to scale 1, so the resting picture is the layer's own
  bitmap and never one scaled up. `tests/motion.sh` measures it (part of `make test`): it captures every frame of
  each shot's camera move losslessly, tracks the text from frame to frame (OpenCV, in `.venv/` from `make setup`) and
  fails when it strays from a smooth path by more than 0.1 px locally or 0.4 px for the whole frame.
- Layout sits on one grid: 120 px outer margins, 12 columns of 118 px with 24 px gutters, headline lines at 84 and
  124, the content floor at 880 and the subtitle line at 966 (`scripts/guides.sh` draws it over stills).
- The GitHub address and the download address are composition variables: `scripts/om vars src`,
  `scripts/om set siteUrl="…" src`.
- The "Made with huashu-motion" signature stays off (`data-om-signature="off"` on `<html>`).
- Pauses between lines are constants at the top of `scripts/build_audio.py` (`LEAD`, `GAP`, `GAP_SOFT`, `GAP_ACT`, `TAIL`);
  a line that needs a longer rest after it carries `"hold"` in its narration file (zh s03: 0.5 s, so the settled
  email card holds about as long as in English).
