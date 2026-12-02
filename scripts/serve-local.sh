#!/usr/bin/env bash
#
# Run the map on your own machine.
#
#   scripts/serve-local.sh               # site/ as written, at http://127.0.0.1:8190/
#   scripts/serve-local.sh --built       # the stripped js/ and css/ a deploy uploads (scripts/minify_site.py --tree)
#   scripts/serve-local.sh --port 8080
#
# There is no build step: site/ is the app. --built writes the tree the live site serves into .local-build/
# (ignored by git) and serves that instead, which is what to look at when a change only breaks after minifying.
#
# The search pages (o/, the question pages, the other languages) are built at deploy time and are not served
# here; `python3 scripts/build_seo.py --out DIR` writes them to a folder of their own.
#
# Uploading the site is not done from this repository: the project's deploy script lives in its internal repo
# (forge #345). A fork that hosts its own copy can upload site/, or the --built tree, to any static host.

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT=8190
BUILT=0
while [ $# -gt 0 ]; do
  case "$1" in
    --port)    PORT="${2:?--port needs a value}"; shift 2 ;;
    --built)   BUILT=1; shift ;;
    -h|--help) sed -n '2,16p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *)         echo "error: unknown option: $1 (try --help)" >&2; exit 2 ;;
  esac
done

DIR="$ROOT/site"
if [ "$BUILT" = "1" ]; then
  command -v node >/dev/null || { echo "error: --built needs node (scripts/minify_site.py checks every file with it)" >&2; exit 1; }
  DIR="$ROOT/.local-build"
  rm -rf "$DIR"
  python3 "$ROOT/scripts/minify_site.py" --site "$ROOT/site" --out "$DIR" --tree --node node --quiet
fi

echo "==> http://127.0.0.1:$PORT/  ($DIR)"
exec python3 "$ROOT/tools/serve.py" "$DIR" "$PORT"
