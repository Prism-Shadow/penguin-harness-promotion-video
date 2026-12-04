# Contributing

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
5. **Write it down**: `docs/releases/vN.md` on the pattern of the earlier ones (date, length per language, voices, and
   the round's changes in Chinese with an English summary line), which becomes the release notes, and a short entry at
   the top of `CHANGELOG.md`.
6. **Open the PR** (`gh pr create --base main`), English title and body, with before/after stills of the changed shots
   (drag them into the PR description; stills never go into git) and the lengths of both cuts.
7. **Merge, tag and release**: squash-merge, tag the merge commit `vN`, and publish the films in `dist/` as the assets
   of that release ([step by step](docs/revision-round.md#publish)).

## What never goes in

API keys or tokens, hostnames, user names and home paths of the machines you render on (the scripts use relative
paths and environment variables), font files whose licence forbids redistribution (MiSans), other people's videos,
music or reference frames, renders and review stills. [THIRD_PARTY.md](THIRD_PARTY.md) lists the third-party material
the film uses and why each piece is or is not in the repository.
