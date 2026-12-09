# How the film is put together

English | <a href="architecture.zh.md">简体中文</a>

The film is code. `src/index.html` is one [huashu-motion](https://github.com/alchaincyf/huashu-motion) composition
(HTML, CSS and GSAP) that headless Chrome renders frame by frame. The voice is one TTS clip per narration line, and
the picture is timed to the voice, never the other way round. One source makes both language cuts.

## Source files

```
src/index.html            the composition: every scene, both languages, the timing anchors
src/glyphs.js             PenguinHarness line icons (path data)
src/narration-zh.json     the narration lines: "sub" = subtitle text ("|" forces a subtitle break),
src/narration-en.json     "tts" = what the voice reads, "act" = the act the line belongs to,
                          "hold" = extra seconds of pause after the line (optional);
                          the same words for reading, with the teasers' and the on-screen ones: docs/script.md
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
scripts/om sound build/zh                  # build/zh/assets/sound.wav, the score played
scripts/om render build/zh                 # build/zh/out/*.mp4, picture and score, no voice
scripts/finalize.sh zh                     # voice over the ducked score, -16 LUFS, then the two MP4s
```

A picture-only change needs only the last four steps; `build_audio.py` is needed again when a clip or the
narration's timing changes, and once in every fresh clone.

`finalize.sh` brings the score and the effects in 15 dB down and ducks them further while a line is spoken, so each
line stands about 28 dB above them (median per line, LUFS; at least about 20 dB), then levels the mix to -16 LUFS.

`build_audio.py --draft` lays the picture out before the voice exists: it estimates every line's length from its text
and writes only `build/<lang>/timeline.js`, marked `"draft": true`, with no voice and no subtitles file. Use it to block
out new or rewritten lines, then build again without it once the clips are recorded, and check the timing on the real
voice before rendering.

The result is `dist/penguinharness-promo-<lang>.mp4` (1080p, H.264 + AAC), `-<lang>-720p.mp4` and `.srt`. Everything in
`build/` and `dist/` can be deleted; the scripts make it again.

Two switches build a variant of the cut from the same source (`scripts/variant.sh`): `THEME=dark` the dark theme and
`MUSIC=B|C` one of the two other candidate scores. With either set, `make-lang.sh`, `build.sh`, `render.sh` and
`finalize.sh` work in `build/<lang>-dark/` (or `-music-B`, and so on) and write
`dist/penguinharness-promo-<lang>-dark.mp4`; the variant shares its language's voice and timeline. A candidate score
needs no picture of its own:

```sh
THEME=dark scripts/render.sh zh                         # dist/penguinharness-promo-zh-dark.mp4 and -720p
MUSIC=B scripts/build.sh zh                             # build/zh-music-B/assets/sound.wav
MUSIC=B scripts/finalize.sh zh build/zh/out/<render>.mp4   # the cut's picture with score B: dist/penguinharness-promo-zh-music-B.mp4
```

## The teaser

`make teaser` renders the 15-second teaser into `dist/penguinharness-teaser-<lang>.mp4` (`scripts/teaser.sh`). It is a
composition of its own and shares only the logo, the fonts and the tools with the film:

```
src/teaser/scene.js       the picture: product-grade elements in the DOM, every style a function of time
src/teaser/index.html     their styles in both themes, the mark, the end card and the sound effects, on a grid of 24 beats at 96 BPM
src/teaser/music/         the scores: A.abc, the teaser's; v8.abc, the orchestral one it had until v9; B.abc and C.abc, the other candidates
src/teaser/narration.json the five voice lines per language and when each one starts
assets/voice/teaser/      its recordings
```

It is told in pictures built from the product itself. One Harness window, after the real chat page, takes on code,
operations and email: the code works, the dashboard comes back quietly wrong and the email fails in the sidebar, and the
rest of the window steps down a little so the failed card is the one thing to look at. Niche AI subscriptions
land around it, each with its monthly price, and the monthly total climbs past the budget. PenguinHarness fades in and
settles in the middle on the score's hit, and a download completes beside an open-source cue. The subscriptions shrink
into uniform app tiles that file into one platform under the mark, and the platform becomes the dock. A Token bill: the
same monthly total falls back below the budget line and turns from red to blue. One app leaves the dock and lands as the
header of its eval card from the Evaluation Center, which forms inside the bill's frame: four version bars, v1 to v4, rise
one after another, each scoring higher (62, 74, 85, 93), and the newest is lit blue. The card and the dock fade, and the
mark rises out of the dock to the end card.

The pace is calm: every movement eases in and out without overshoot, few move at once, and each focal state (the failed
card, the total, the mark, the download, the platform, the bill, the chart, the end card) holds still for about 0.6 s
before the next movement. The look is the main film's light theme: a warm off-white room under a faint blue key light
that follows the focal object, a fixed grain, white windows with hairline edges and soft layered shadows, and near-black
text whose greys keep WCAG AA contrast or better. A slow 1.5 % camera push in each shot eases back under the next big
movement (the dock does not move), and one slow light pass crosses the name on the end card. What steps back dims only
gently, to about 90 %, and blurs, so the picture stays bright. Blue is the one accent and red marks only failure and an
over-budget total. `THEME=dark` renders the same scene in its dark theme: a graphite room with one soft key light in the
brand blue. The dark values are index.html's base styles; the light ones are a `#film.light` block after them that
takes the main film's light tokens (the room, the text greys, the hairlines, the shadows, the blue and the red), and
scene.js holds a palette per theme, so neither the two themes nor the two films can drift apart.
Everything but fills and light stays inside x 120–1800 and y 90–990, also in motion and under the push. Tiles come in
four sizes only: 64, 96, 144 and 208 px. The mark, the tile and the name, is one element (`#mark`) that only moves and
scales, so it looks the same when it lands, at the head of the platform, on the dock and on the end card. Cards and
text that move or scale slowly sit on their own compositor layer (`will-change: transform`), so they glide instead of
snapping to whole pixels. The mark is the exception: it scales from the dock to the end card, and a layer drawn at one
size would blur.

The score is `src/teaser/music/A.abc`: light piano and plucks at 100 BPM in D major, without drones or risers. It is a
bed under the voice: while a line plays only soft chords, the bass and a light pulse sound, and the tune comes in only
where nobody speaks, as a pickup into the hit and on the end card after the last word. The build puts it into
index.html's score block; `MUSIC=v8`, `B` or `C` puts that score there instead. A, B and C mark the hit and
the end card (`!mark:hit!`, `!mark:land!`), so om fits their tempo to land their downbeats there, and the sound effects
take the key and the tempo from whichever score plays (its `K:` and `Q:`), so the pitched ones stay in its chords. A theme
or a score other than the default adds a tag to the build and the film: `THEME=dark MUSIC=v8 scripts/teaser.sh zh` makes
`dist/penguinharness-teaser-zh-dark-music-v8.mp4`.

The build renders the score and the effects as two stems (`window.STEM = 'music'` plays the score alone, `--music off`
the effects alone) and mixes them under the voice itself. While a line plays, from just before its first word to just
after its last and across gaps under 0.45 s, the music drops another 11 dB with 1–4 kHz carved out, and the effects 9 dB,
each within 50 ms and steady to the line's end; so every line stands about 25 dB or more above the music (LUFS over the
line). Where nobody speaks the music still stays well under the voice's level, and the hit, the dings and the chime sit
below it in support. Then the mix is levelled to -16 LUFS, so the voice carries the loudness.

For stills, `scripts/teaser.sh --build zh`, then `FILM=build/teaser-zh scripts/stills.sh <tag> 0,2.5,5`.

## Editing the scenes

- `src/index.html` is the only place scenes are edited. `scripts/make-lang.sh` copies it into `build/<lang>/` with a
  `lang.js` that sets `window.LANG`. Inside `index.html`, every on-screen string is written as `L(zh, en)`, and `CMAP`
  maps each Chinese timing anchor to the English phrase that lands at the same moment. The English cut leaves out the
  50-yuan Token line (`#note`).
- Every scene is a `<section class="scene">`, one per beat, in film order: `#scPelican` the ghost year and the pelican,
  drawn and then riding, `#scWave` the wave of reworked Harnesses, `#scApps` every piece of software becoming agent
  software, `#scQs` the three question cards over a desktop of busy agents, `#scHero` the reveal, `#scSec1` the title
  card of 01, `#scOne` one Harness getting the operations and the email wrong, `#scUnify` a dozen Harnesses fighting
  over the machine and running up the bill, then one Harness OS to manage them, `#scSched` what the OS schedules
  (model Token and Agent memory), `#scShare` apps sharing resources and knowledge, `#scSec2` the title card of 02,
  `#scRSI` dozens of evolution algorithms in the spirit of LlamaFactory, `#scWish` wish-style tuning and DeepSeek
  versions rising past a GPT line, `#scFlow` apps joined into a workflow that evolves as a swarm, `#scSec3` the title card of 03,
  `#scPersonal` everyone's own OS and wish-style programming, `#scBuild` mini apps installed one after another while
  a hut grows into a skyscraper, `#scMarket` the app market, `#scAnswers` the three cards turning to their answers,
  `#scStars` the GitHub stars, `#scSite` the download page, `#scEnd` the end card. `shot()` puts a `scene:<name>` timeline label on each, which names it in the
  studio (`scripts/om studio build/zh`); the studio edits `build/zh/index.html`, so carry its changes back to
  `src/index.html` before `scripts/make-lang.sh` copies over them.
- `window.SHOTS` lists every shot as `{name, start, end, move}` once the page has loaded, for review tools: stills at the
  middle and at the rest of each shot, the stillness check's passages (`tests/jitter-<lang>.txt`), and the camera move
  (`move`, from when the shot starts to appear to the end of the push) that the motion check measures.
- Two shots are never on screen together. At its cut a shot fades out to the bare stage in `OUT` (0.3 s,
  with a slight push and blur), and the next starts to appear only then (`gone`), fading in over `IN` (0.45 s); the
  cut stays where it was, so the rest before it, the voice and the subtitles are unchanged. The pelican's way out is
  its wipe. `tests/cuts.sh` (part of `make test`) steps through every frame and fails if one shows two scenes.
- The picture comes first, then what the voice names. Every part of a shot is on screen, at full strength, from its
  cut, and the camera's entrance is its arrival; nothing is darkened to make a point. As the narration reaches a part,
  `lit(el, t)` marks it and `unlit(el, t)` takes the mark away when the narration moves on, so one part carries it at a
  time; `pass(el, t)` marks a part for a moment, for a run of parts named together (the dozen Harnesses, the
  algorithms, the workflow's columns, the mini apps). The mark is two numbers the timeline moves between 0 and 1 and the
  stylesheet reads: `--hlo`, on a surface (a window, card, tile, module or cover), draws a blue edge and a soft blue
  glow dropped a little below it, as if the part were lifted, and on a pane a faint blue wash; `--hl`, which inherits,
  turns the part's label, readout or line to the accent and passes the mark to a child surface where the part is a
  wrapper (an app's tile, a market cover, a question card's face). The mark only colours: it neither moves nor
  scales text, and every one is in place before its shot's resting stretch. Things still arrive on their cue only
  where the arriving is the content: the pelican drawn, the forks spreading, the question cards landing, the mark
  landing, the algorithm modules clicking in, the version bars rising, the mini apps and the buildings going up, the
  star count, and inside a shot the Harness OS window the dozen Harnesses fly into and the app a wish assembles. Where
  the motion is the point, the picture is whole and what grows is a state: in s05 the queue floods, the load runs into
  the red and the work in progress stalls; in s06 a dozen unlike Harnesses, scattered at odd angles, fight over one
  shared compute bar while the wasted Token and the monthly bill climb. The s01 pelican rides once drawn (its crank,
  legs, spokes, a bob in the saddle and a little drift, all from the time in `OM.clock`) on into the wipe; the shot has
  no rest, so the stillness check never meets the ride, and the motion check leaves the moving parts out, as it does
  anything the page moves apart from the camera. The s02 forks each have their own make, size, icon, name and muted
  accent, like the s06 dozen, but stand upright in rows with a fine line back to DeepSeek Harness. Where the film sets
  a number against an earlier one (the s09 token cost, about a third of before, the s12 time per task), a bar chart from `cmpHTML` sits beside
  the readout, whole from the cut: a grey before bar and a blue after bar from one axis at 0, both full, each under
  its label and value. Over the readout's count `cmpShrink` shrinks the after bar to its true length while its value
  follows the readout, so the bar and the number move together.
- Two themes come from this one page, light (the cut: `data-theme="light"` on `<html>`) and dark (`window.THEME =
  'dark'`, from `THEME=dark`). Lines, faint fills and greys are drawn in `--ink`, the theme's text colour as an r,g,b
  triplet, and shadows in `--shade` scaled by `--shk`; the light theme redefines these and the palette, and one block
  at the end of the stylesheet covers the rules with colours of their own (window and tile fills, the personal OS and
  desktops, the send buttons). Colours given as SVG attributes in the script use `INK` and `HI`, and the key light has
  30 % of its strength on the light stage. A terminal (`.keep-dark`) keeps the dark palette inside the light theme. Text
  in the light theme keeps at least 4.5:1 against white; `--t3` is the faintest.
- The score is written for the film, in ABC, in the `om-score` block before the script; huashu-motion plays it (`om
  sound`). Bright piano in D major at 102 BPM, in the teaser's key and on its instruments (piano melody and
  chords, plucked arpeggios, glockenspiel, bass, the pop kit's kick, clap and crash, a shaker), with its tune. It is
  one performance, so the beat runs on through every cut: its `!mark:name!`s land on the picture (the start, the
  reveal and the end card from `OM.music`'s `marks`, `tune` (the 02 title card) and `market` from their scene labels)
  and om bends the tempo between two marks to fit, by at most 3 % in either cut (`om sound` prints each stretch). The
  section-03 title card has no mark of its own: no tempo fits both cuts within 3 % with one there, so the breakdown
  simply starts on the bar after it. The English cut is longer in the middle: score lines that start `%en: ` carry its
  four extra bars, kept by `make-lang.sh` in the English copy and comments in the Chinese one (`%zh: ` would do the
  same for Chinese-only bars). `OM.music` gives om the score's tempo and key,
  so the effects with a pitch (the chime on the reveal and the end card) sit in D; the effects use the clean kit, as in
  the teaser. `window.MUSIC` (`MUSIC=B|C`) plays one of the two other candidates from `SCORES` instead, synthesized from
  the timeline (`make-lang.sh` takes the written score out of those copies): B the synth-pop pulse (118 BPM, C major),
  C the acoustic style with marimba and glockenspiel leads (108 BPM, G major). A synthesized score starts each scene's
  bar on its cut, so its beat bends at the cuts, by as much as 0.12–0.15 s.
- The three questions are cards (`qcard`, from `QS`: icon, question, the answer's heading and the answer). They land
  one by one in s03 with the words; at s05, s10 and s13 the matching card grows from its place in the row into that
  section's title card (`title()`), and a section label (`.sec`, top left at 120, 84) names the section on every shot
  of it, inside each shot's push so it fades with the shot. In s17 the cards return side by side and turn over (a
  rotateY of `.flip`, which holds a front and a back face) to their answers as each clause is spoken. The words on
  screen are listed in [script.md](script.md).
- Chinese ？ and ！ on screen and in the subtitles go through `fw()`. MiSans, like other GB-style Chinese fonts, draws
  them in the left half of their full-width box, so at the end of a line they read as a narrow Latin ? or !; `.fwq`
  moves the mark to the middle of its box without changing its advance.
- The s10 algorithm rack names what the tuning plugins do in plain words (prompt tuning, scoring, benchmark design,
  skill evolution and so on) rather than the acronyms of published methods, which PenguinHarness does not ship.
- What evolves on screen is the apps, each a Harness with its own version number. The OS is where they run, share and
  get scheduled; it has no version of its own.
- Timing is anchored to the voice: `S('s07')` is when line s07 starts, `F('s09', 0.45)` a share of the way through
  it, `C('统一管理所有')` when the subtitle cue holding that phrase starts. A re-recorded line moves its picture
  with it in both languages.
- The background is still: a warm off-white (graphite in the dark theme), one blue key light per scene (`#<scene>-key`) and a fixed tile of grain drawn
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
  a line that needs a longer rest after it carries `"hold"` in its narration file (s03: 0.3 s in both languages, so the
  last question card settles before the cut; zh s11: 0.4 s, so DeepSeek v4, which rises past the GPT line on 超过 GPT,
  settles before the shot's still last second; en s19: 1.0 s, so the English close fills as many bars of the score as
  the Chinese one, which has the longer s19).
