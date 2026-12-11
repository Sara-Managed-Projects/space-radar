#!/bin/bash
# Run one Blender job headless, politely: one at a time, niced, with a .busy file so the worktree clean-up leaves it alone.
#   tools/blender/run.sh tools/blender/selftest.py /tmp/out.glb
# Blender: $BLENDER, else ~/.local/bin/blender, else `blender` on PATH. Heavy bakes belong on a GitHub runner.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(cd "$HERE/../.." && pwd)"
B="${BLENDER:-$HOME/.local/bin/blender}"; [ -x "$B" ] || B="$(command -v blender || true)"
[ -n "$B" ] || { echo "no blender found (set BLENDER)" >&2; exit 2; }
job="$1"; shift
LOCK="${TMPDIR:-/tmp}/space-radar-blender.lock"
if ! mkdir "$LOCK" 2>/dev/null; then echo "another blender job is running ($LOCK)" >&2; exit 3; fi
touch "$ROOT/.busy"; trap 'rmdir "$LOCK"; rm -f "$ROOT/.busy"' EXIT
nice -n 10 "$B" --background --factory-startup --python-exit-code 1 --python "$job" -- "$@"
