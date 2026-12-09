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

## The teasers

`make teaser` renders the three teasers into `dist/penguinharness-teaser-<teaser>-<lang>.mp4` (`scripts/teaser.sh`):
`manage`, `tune` and `customise`, one question each. `TEASER=tune scripts/teaser.sh zh` makes one. Each is 15 s
(450 frames) in both languages. They are a composition of their own and share only the logo, the fonts and the tools
with the film:

```
src/teaser/index.html     the stage: the colour tokens of both themes, the shared parts (windows, cards, tiles, pills,
                          the question card, the wish bar), the end card, and the score and the sound effects
src/teaser/scene.js       the shared tools, the cuts from the lines' timing, the key light, the camera and the end card
src/teaser/manage.js      teaser 1, how to manage;  tune.js: teaser 2, how to tune;  customise.js: teaser 3, how to make it your own
src/teaser/music/A.abc    the score
src/teaser/narration.json the lines per language (each teaser's question and answer, the name), when each starts,
                          and where its clauses begin (marks, as fractions of the line)
assets/voice/teaser/      their recordings, one per line
```

Each teaser is three beats, and every cut follows the voice: the question, the answer and the end card. There is
no hook: the film opens straight on its problem and question. The question is one shot that ends on a card in the
lower third with the question in four characters (怎么管理？, 怎么调优？, 怎么定制？). The answer is one shot built
from the product. The name is said over the end card: the mark lands in the middle on the score's hit and rises, and
the claim (the first open-source, self-evolving Harness OS) and the repository's address come in under it.

- **Manage.** A crowd of agents piles up across the frame, each its own make with its own meter (compute, Token, a
  monthly bill), overlapping, while the count under them climbs fast. The answer: one Harness OS window with empty
  places; the agents fly in and take them, the card of shared resources and memory is marked, and the monthly Token
  cost of running them in one OS falls to about a third of running them apart.
- **Tune.** An agent's weekly report comes back with wrong numbers and an eval score under its target. The answer: the
  wish ("keep it short, and get every number right") is typed into a wish bar, and the agent's eval card fills with
  version bars, each scoring higher, beside a tuning cost under $2.
- **Customise.** The question asks for an agent app of your own: PenguinHarness is a ready Harness to build on, not a
  blank start. A desktop of everyday apps on your Harness OS, with one empty place. The answer: a wish is typed, a mini
  app assembles itself and holds whole, an Agent app (an Agent pill in its title bar, the blue Agent badge on its tile),
  then folds into the empty place; mini apps keep coming, every one with the Agent badge, until they overflow the page,
  the last row cut off by the window's edge, page dots are added, and the pages slide past, every one as full.

The pace is calm: every movement eases in and out without overshoot, few move at once, and each focal state holds still
before the next movement. The look is the main film's light theme: a warm off-white room under a faint blue key light
that glides to each shot's focus, white windows with hairline edges and soft layered shadows, and near-black text whose
greys keep WCAG AA contrast or better. Each shot opens with a slow 1.2 % camera push and then rests. A focal object is
marked by a blue edge, not by dimming the rest; only what steps back under a question card dims, gently (to about
92 %), and blurs. Blue is the one accent and red marks only what is wrong. `THEME=dark` renders the same scenes in the
dark theme: index.html's base tokens are the dark ones, and a `#film.light` block after them takes the main film's
light tokens. Everything but fills and light stays inside x 120–1800 and y 90–990, also in motion and under the push.
Tiles come in four sizes only: 64, 96, 144 and 208 px. One shot shows at a time (`display: none` for the others), so no
shot shows through another. Chinese text is MiSans; its full-width question mark draws the narrow Latin glyph at the
left of its em, so the question card centres it in its em (`.fq`), as Chinese type sets it.

The score is `src/teaser/music/A.abc`: light piano and plucks at 100 BPM in D major, without drones or risers. It is a
bed under the voice: while a line plays only soft chords, the bass and a light pulse sound, and the tune comes in only
where nobody speaks, as a pickup into the hit and on the end card after the last word. The build puts it into
index.html's score block; `MUSIC=<name>` puts another score from `src/teaser/music/` there instead. The score marks the
start, the hit and the end card (`!mark:start!`, `!mark:hit!`, `!mark:land!`), so om fits its tempo to land those
downbeats where each teaser's picture puts them, and the sound effects take the key and the tempo from it (its `K:` and
`Q:`), so the pitched ones stay in its chords. A theme or a score other than the default adds a tag to the build and the
film: `THEME=dark TEASER=manage scripts/teaser.sh zh` makes `dist/penguinharness-teaser-manage-zh-dark.mp4`.

The build renders the score and the effects as two stems (`window.STEM = 'music'` plays the score alone, `--music off`
the effects alone) and mixes them under the voice itself. Both stems come in 20 dB down, everywhere, in the gaps and on
the end card too. While a line plays, from just before its first word to just
after its last and across gaps under 0.45 s, the music drops another 11 dB with 1–4 kHz carved out, and the effects 9 dB,
each within 50 ms and steady to the line's end; under the name, which the score's hit lands on, the music drops 6 dB more.
So every line stands about 34 dB or more above the music (LUFS over the line). Where nobody speaks the music still
stays well under the voice's level, and the hit and the chime sit below it in support. Then the mix is levelled to
-16 LUFS, so the voice carries the loudness.

The voice is brisk: the build plays every line 15 % faster than it was recorded (`TEMPO`, 1.15 by default). The TTS has
no speed setting, so each trimmed clip is time-stretched with Rubber Band, its pitch and formants kept. The lines follow
each other closely (about 0.25 s between the question and the answer, 0.2 s in English), and the time this saves goes
to the end card, which holds about 5 s; the score's run-up to the hit is 13 beats to match.

The lines are recorded with `scripts/tts.py src/teaser/narration.json assets/voice/teaser --voice tide --only <ids>`
(`stella` for English) and checked with `tests/asr.py`; `scripts/takes.py` records more takes and keeps the one the
recogniser hears closest to the script. The Chinese name line is spelled `这就是，Penguin Harness。` for the voice:
without the comma, tide ends the name with a short vowel after the /s/ ("Harnessed"). The English T3 question is
two takes joined with 0.3 s between them (`Want an agent app of your own?`, then `How do you build it?`, slowed to
0.85 to match the first): read as one line, stella says "build I.T." after "agent app". A new recording of
`en-customise-q` is joined the same way. Each line's `at` and `marks` are set from its recording at that tempo, and the
build times the picture from the trimmed, stretched clips. For stills,
`TEASER=manage scripts/teaser.sh --build zh`, then `FILM=build/teaser-manage-zh scripts/stills.sh <tag> 2,7,12`.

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
