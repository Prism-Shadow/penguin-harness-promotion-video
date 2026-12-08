# Contributing

English | <a href="CONTRIBUTING.zh.md">简体中文</a>

The repository is worked on like any other code base: the source is in git, the finished films are release assets.
Set up a clone with the quick start in [README.md](README.md). [docs/architecture.md](docs/architecture.md) explains how
the film is put together and where to edit what.

## A revision round

One round of the owner's change requests is one branch, one PR and one version.

1. **Branch** from the latest `main`: `git switch -c round/vN-<topic>`.
2. **Edit the source**: the scenes and narration in `src/`, the voice clips in `assets/voice/`. Commit as you go.
   Re-recording a line: [docs/revision-round.md](docs/revision-round.md#re-record-a-line).
3. **Render** both languages from the branch: `make render`.
4. **Check** them: `make test`, then look at stills of the changed shots
   ([what the checks say](docs/revision-round.md#check-the-films)).
5. **Write it down**: `docs/releases/vN.md` on the pattern of the earlier ones (date, length per language, voices and
   the round's changes, in English, with a link to the Chinese notes near the top), which becomes the release notes,
   and its Chinese twin `docs/releases/vN.zh.md`; then a short entry at the top of `CHANGELOG.md` and of
   `CHANGELOG.zh.md`.
6. **Open the PR** (`gh pr create --base main`), English title and body, with before/after stills of the changed shots
   (drag them into the PR description; stills never go into git) and the lengths of both cuts.
7. **Merge, tag and release**: squash-merge, tag the merge commit `vN`, and publish the films in `dist/` as the assets
   of that release ([step by step](docs/revision-round.md#publish)).

## Language

English is the working language of the repository: documents, code comments, script messages, test names, commit
messages and PRs. Each document has a Chinese twin beside it, `<name>.zh.md` next to `<name>.md`, with the same
sections in the same order; change both in the same PR. The Chinese content of the film is the exception and stays
Chinese: the Chinese narration (`src/narration-zh.json`), its voice clips and subtitles, and the on-screen Chinese
strings in the scenes.

## What never goes in

API keys or tokens, hostnames, user names and home paths of the machines you render on (the scripts use relative
paths and environment variables), font files whose licence forbids redistribution (MiSans), other people's videos,
music or reference frames, renders and review stills. [THIRD_PARTY.md](THIRD_PARTY.md) lists the third-party material
the film uses and why each piece is or is not in the repository.
