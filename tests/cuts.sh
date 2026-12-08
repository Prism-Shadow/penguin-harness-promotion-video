#!/bin/bash
# usage: tests/cuts.sh <zh|en> [tests/cuts.mjs options] — is any frame showing two shots at once? See tests/cuts.mjs.
set -e
cd "$(dirname "$0")/.."
. scripts/env.sh
exec node tests/cuts.mjs "$@"
