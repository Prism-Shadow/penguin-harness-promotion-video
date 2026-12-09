# Changelog

English | <a href="CHANGELOG.zh.md">简体中文</a>

One entry per version, newest first. The heading links to the films; the notes are the full record of that version.

## [v10](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v10) — three questions

2026-12-09 · Chinese 2:10.3, English 2:20.0 · [notes](docs/releases/v10.md)

- The main film is rebuilt on the new final narration, 20 lines and one shot each, as three questions: how do you manage, tune and customise all your agents? Three question cards land in s03; at s05, s10 and s13 the matching card grows into the section's title card and stays as a small label in the corner; in s17 the cards turn over to their answers (更省钱 / 调优更轻松 / 想象力无限). v9's principles, subscriptions and laptop are gone; the words on screen are plain, the s10 algorithm rack names what the tuning plugins do, and the s09 Token cost falls to about a third with no multiplier printed.
- Chinese question marks read as full-width: MiSans draws ？ in the left half of its box, so the mark is now moved to the middle (`fw()`).
- s11 has new words (an evolved DeepSeek outperforms GPT for under two dollars); its chart shows DeepSeek v1 to v4 rising past a grey GPT reference line, by height only, with no scores printed. The 小应用 of 03 are 迷你应用 (mini apps) in words and on screen.
- The Chinese s04 says the name cleanly: its tts writes "PenguinHarness" without the space, which stops the voice adding a short release after the final /s/ ("PenguinHarnessed").
- The music and the effects sit 5 dB lower under the voice: each line now stands about 28 dB above them (median; it was 23 dB in Chinese and 24 dB in English), and the mix is still levelled to -16 LUFS.
- New recordings for every line whose words changed; shorter pauses between sections; score A re-fitted to the new timeline as one performance at 102 BPM; the stillness passages rewritten for the new shots.
- The words of the films, the teasers and the screen are in a new [docs/script.md](docs/script.md) and its Chinese twin. Three teasers of about 15 seconds, one per question, open straight on their questions.
- Cuts under 10 MB for the PenguinHarness README, where GitHub plays a video inline only up to that size, are in a release of their own, [v10-readme](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v10-readme), made with the new `make readme-cut`.

## [v9](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v9) — a new story, a new look

2026-12-07 · Chinese 2:34.1, English 2:43.9 · [notes](docs/releases/v9.md)

- The main film is rebuilt on the new final narration, one shot per line: one Harness isn't enough and subscriptions cost too much, so PenguinHarness goes open source; why Harnesses need an operating system; the personal OS, Vibe Finetuning and swarm evolution; three classic-OS principles; the app market, GitHub and the address. The three generations are gone. The new look is light: a warm off-white stage under one faint cool key light and a fine grain, white product windows and dark text, blue as the only accent, and resting frames that hold still.
- Every shot shows its whole picture first, at full strength, and marks each part as the narration reaches it with a blue edge, a soft blue glow and the accent colour, instead of darkening the rest; things arrive on their cue only where the arriving is the content. Text now moves smoothly while the camera enters and pushes in, and `make test` has a new check that measures it.
- Shots no longer dissolve into each other: one fades out to the background before the next fades in, and `make test` checks every frame for two shots at once. One Harness buckles under a flood of tasks; a dozen unlike Harnesses lie scattered, fighting over one machine's compute; each of the three principles carries a title.
- The opening pelican rides once it is drawn: the crank turns, its feet push the pedals, the spokes spin and it bobs in the saddle until the wipe takes it. The sixteen forks of DeepSeek Harness are each reworked their own way, in their own make, size, icon, name and accent, standing upright in rows with a fine line back to it.
- The two before-and-after readouts, the token cost and the time per task, each gain a bar chart beside them: grey for before and blue for after, true to scale from zero; both bars start full and the blue one shrinks as the readout counts down, labelled with the readout's own figures.
- The score is new, written for the film: bright piano in D major at about 100 BPM, on the teaser's instruments and with its tune, played as one performance, so the beat carries on through every cut. The dark theme and the two other candidate scores still build from the same source (`THEME=dark`, `MUSIC=B|C`).
- The teaser is rebuilt for the new lines in its own pull request, "feat: the teaser, rebuilt for v9".

## [v8](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v8) — the teaser, laid out again

2026-12-05 · Chinese 2:38.1, English 2:39.8 (main film as in v7) · [notes](docs/releases/v8.md)

- Only the 15-second teaser's layout changes: everything stays inside a safe area, sizes come from one scale, and PenguinHarness is one mark, the logo and the name in white, from its landing at the centre to the head of the platform, the dock and the end card. The main film is the same as v7.

## [v7](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v7) — countless Harness apps, one framework

2026-12-05 · Chinese 2:38.1, English 2:39.8 · [notes](docs/releases/v7.md)

- The three generations stand on a climbing line and countless Harness apps settle into one framework; the evolution act opens on your own personal OS, an app grows from a shed into a skyscraper, the apps combine into workflows and evolve as a swarm, and PenguinHarness connects every app to any RSI algorithm.
- Also a 15-second teaser: three departments whose agent apps cannot talk to each other until PenguinHarness puts them on one platform; then a falling cost curve, a rising growth curve and the logo.

## [v6](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v6) — the self-evolving Harness OS

2026-12-03 · Chinese 2:35.9, English 2:37.6 · [notes](docs/releases/v6.md)

- Two and a half minutes on the self-evolving Harness OS: scheduling keeps the token bill flat, swarm self-evolution makes agents get more done, and one evolution costs under two dollars.

## [v5](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v5) — the three-minute cut

2026-11-28 · Chinese 3:09, English 3:04 · [notes](docs/releases/v5.md)

- Brings back what v4 condensed away, re-records mispronounced Chinese lines and lengthens the pauses between acts.

## [v4](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/v4) — the two-minute cut

2026-11-28 · Chinese 2:07, English 2:05 · [notes](docs/releases/v4.md)

- Both cuts condensed to about two minutes, a native English rewrite and a branching-workflow shot.

## [v3](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/archive-v3) — the futuristic stage and the English cut

2026-11-27 · Chinese 3:26, English 3:44 · [notes](docs/releases/v3.md)

- The first English cut, a dark futuristic stage, and everything aligned on one grid.

## [v2](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/archive-v2) — pelican opener and the full story

2026-11-27 · Chinese 3:07 · [notes](docs/releases/v2.md)

- An animated pelican-on-a-bicycle opener, and scenes on shared memory and Traces and on one interface for many RSI algorithms.

## [v1](https://github.com/Prism-Shadow/penguin-harness-promotion-video/releases/tag/archive-v1) — first cut

2026-11-26 · Chinese 2:21 · [notes](docs/releases/v1.md)

- The first cut, from the owner's five-act, two-minute script.
