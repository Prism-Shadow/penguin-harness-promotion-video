# Sourced by the tools (bash): the repository root, the om CLI and a browser. Anything already set in the
# environment wins, so OM, OM_CHROME and OM_SAMPLES can be pointed elsewhere for one command.
ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
HM="$ROOT/third_party/huashu-motion"
export OM=${OM:-$ROOT/scripts/om}
# The score is synthesized by huashu-motion from the timeline. An installed sample pack (om samples build) would
# play some instruments from recordings and change it; every cut so far was made without one.
export OM_SAMPLES=${OM_SAMPLES:-off}
if [ -z "${OM_CHROME:-}" ]; then
  # the browsers om looks for (Chrome, Chromium, Edge, Brave in their usual places), then Playwright's Chromium
  OM_CHROME=$(node --input-type=module -e 'const m = await import(process.argv[1]); console.log(m.findChrome() || "")' "$HM/cli/lib/browser.js" 2>/dev/null || true)
  if [ -z "$OM_CHROME" ]; then
    OM_CHROME=$(ls -d "${PLAYWRIGHT_BROWSERS_PATH:-$HOME/.cache/ms-playwright}"/chromium-*/chrome-linux*/chrome 2>/dev/null | sort -V | tail -1 || true)
  fi
  if [ -n "$OM_CHROME" ]; then export OM_CHROME; fi
fi
