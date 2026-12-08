#!/bin/bash
# usage: tests/motion.sh <zh|en> [tests/motion.mjs options] — does text move smoothly while the camera moves?
# The stillness check (tests/jitter.sh) looks only at resting frames; this one measures the camera's entrances and
# pushes. See tests/motion.mjs and tests/motion.py; scripts/setup.sh installs the Python packages into .venv/.
set -e
cd "$(dirname "$0")/.."
. scripts/env.sh
exec node tests/motion.mjs "$@"
