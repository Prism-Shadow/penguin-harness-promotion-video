# The film's commands, each one a script that can also be run on its own. Both languages unless LANGS names one.
#
#   make setup PENGUIN_HARNESS_DIR=<clone>   check the tools, restore the fonts and libraries (once per clone)
#   make build                               voice, subtitles, timing and score, into build/<lang>/
#   make render                              build, then the finished films, into dist/
#   make teaser                              the three teasers in src/teaser/, into dist/
#   make test                                the film checks on a finished render (stillness at rest, one shot at a
#                                            time, smooth camera moves, wording, loudness, sync); read what they print
#   make release VERSION=vN                  name the finished films for the release and print the publish command
#   make readme-cut [FILM=<film.mp4>]        each finished film re-encoded under 10 MB for a README, into dist/;
#                                            FILM names the film to cut instead (with one language in LANGS)
#
# e.g. make render LANGS=en
LANGS ?= en zh

.PHONY: help setup build render teaser test release readme-cut
help:
	@sed -n 's/^#   //p' Makefile

setup:
	scripts/setup.sh

build:
	scripts/build.sh $(LANGS)

render:
	scripts/render.sh $(LANGS)

teaser:
	scripts/teaser.sh $(LANGS)

test:
	set -e; for l in $(LANGS); do tests/jitter.sh $$l 30; tests/cuts.sh $$l; tests/motion.sh $$l; done
	tests/final-checks.sh

release:
	scripts/stage-release.sh $(VERSION) $(if $(VERSION),$(LANGS))

readme-cut:
	set -e; for l in $(LANGS); do scripts/readme-cut.sh $$l $(FILM); done
