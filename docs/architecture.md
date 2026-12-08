# How the film is put together

The film is code. `src/index.html` is one [huashu-motion](https://github.com/alchaincyf/huashu-motion) composition
(HTML, CSS and GSAP) that headless Chrome renders frame by frame. The voice is one TTS clip per narration line, and
the picture is timed to the voice, never the other way round. One source makes both language cuts.

## Source files

```
src/index.html            the composition: every scene, both languages, the timing anchors
src/glyphs.js             PenguinHarness line icons (path data)
src/narration-zh.json     the narration lines: "sub" = subtitle text ("|" forces a subtitle break),
src/narration-en.json     "tts" = what the voice reads, "act" = the act the line belongs to
assets/brand|icons|market logo, workbench icons, plugin-market covers
assets/voice/<lang>/      one WAV per narration line, the take the film uses (source material: TTS is not repeatable)
third_party/huashu-motion the om CLI and runtime, a submodule pinned to v0.6.1
```

## From source to film

`make setup` restores what the repository does not carry (`scripts/setup.sh`): GSAP and the om runtime into
`build/vendor/`, Inter and MiSans into `build/fonts/`, every file checked against `scripts/assets.sha256`. It stops with
a message if anything is missing. Chrome, Chromium, Edge and Playwright's Chromium are found automatically; otherwise
set `OM_CHROME` to the executable.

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

The result is `dist/penguinharness-promo-<lang>.mp4` (1080p, H.264 + AAC), `-<lang>-720p.mp4` and `.srt`. Everything in
`build/` and `dist/` can be deleted; the scripts make it again.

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
  `lang.js` that sets `window.LANG`. Inside `index.html`, `L(zh, en)` picks a string, `DICT` turns every Chinese text
  node into its English string in the English cut, and `CMAP` maps each Chinese timing anchor to the English phrase
  that lands at the same moment. The English cut hides the 50-yuan Token line (`#note`).
- Every scene is a `<section class="scene">`, one per beat, in film order: `#scA` pelican, `#scB` three generations,
  `#scHero` the reveal, `#scC` why an OS for Harnesses, `#scD` scattered Harnesses, `#scE` Harness apps settling into one
  framework, one of them opened up, `#scF` scheduler + the token bill, `#scK` shared memory and Trace, `#scG` the personal
  OS, wish-style programming and tuning, `#scW` apps joining into a workflow and evolving as a swarm, `#scL` apps
  reaching every RSI algorithm through PenguinHarness, `#scH` the three columns, `#scI` app market, `#scQ` the galaxy of
  personal desktops, `#scJ` end card. Timeline labels `scene:<id>` name them in the studio
  (`scripts/om studio build/zh`); the studio edits `build/zh/index.html`, so carry its changes back to `src/index.html`
  before `scripts/make-lang.sh` copies over them.
- What evolves on screen is the apps, each a Harness with its own version number. The OS is where they run, share and
  get scheduled; it has no version of its own.
- Timing is anchored to the voice: `S('s07')` is when line s07 starts, `F('s09', 0.45)` a share of the way through
  it, `C('我们把无数个')` when the subtitle cue holding that phrase starts. A re-recorded line moves its picture
  with it in both languages.
- `#space` is the moving background behind every dark scene (aurora, three depths of stars, particles), drawn from
  time in `OM.clock(...)` at the end of the file, like typing text, logs, counters and the subtitles.
  `window.FREEZE_BG` and `window.NO_TWINKLE` (set by `tests/jitter.sh`) freeze it so the stillness check sees content only.
- Layout sits on one grid: 120 px outer margins, 12 columns of 118 px with 24 px gutters, headline lines at 84 and
  124, the content floor at 880 and the subtitle line at 966 (`scripts/guides.sh` draws it over stills).
- End-card values are composition variables: `scripts/om vars src`, `scripts/om set siteNote="…" src`.
- The "Made with huashu-motion" signature stays off (`data-om-signature="off"` on `<html>`).
- Pauses between lines are constants at the top of `scripts/build_audio.py` (`LEAD`, `GAP`, `GAP_SOFT`, `GAP_ACT`, `TAIL`).
