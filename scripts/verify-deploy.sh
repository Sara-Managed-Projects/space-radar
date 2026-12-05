#!/usr/bin/env bash
# Compare every file under site/ with what the live site serves, byte for byte.
#
#   scripts/verify-deploy.sh                      # https://www.spaceradar.ai, every file
#   scripts/verify-deploy.sh --base=URL           # another host (staging, the CloudFront name)
#   scripts/verify-deploy.sh --skip-large         # leave out files over 1 MB (the star and galaxy bins)
#   scripts/verify-deploy.sh js/main.js css/ui.css   # just these paths
#   scripts/verify-deploy.sh --source             # the site was deployed with `deploy.sh --no-minify`
#   scripts/verify-deploy.sh --strip-only         # the site was deployed with `deploy.sh --strip-only`
#   scripts/verify-deploy.sh --any-encoding       # the site was deployed with `deploy.sh --no-precompress`
#   scripts/verify-deploy.sh --expect=HEAD        # fail unless the site says it is built from this commit
#                                                 # (a full sha, a short one, or any name git resolves)
#
# js/, css/ and vendor/ are compared with what deploy.sh uploads, which since 2026-10-06 (internal
# #405) is scripts/minify_site.py's copy without comments, and since 2026-10-09 (internal #515) that
# copy with its ES modules through the pinned esbuild: the same script builds that copy here, in a
# temp folder, with the same flags, and those folders are checked against it.
#
# THE LAB AND THE WORKER ARE BUILT TOO (public #1214; the 1.3.0 fix). deploy.sh uploads lab/ from
# the BUILD (scripts/seo_lab.py puts a canonical, Open Graph and JSON-LD in each simulator's head)
# and uploads sw.js stamped with the hashes of the app (scripts/stamp_sw.py). Neither equals the
# file in site/, so comparing them with site/ reported about 77 pages and the worker as "differs"
# on every clean deploy. They are built here, in the temp folder, the way deploy.sh builds them,
# and compared with that. lab/_template/ is the contributor's starter: deploy.sh never builds or
# uploads it, so it is not asked for. tests/test_verify_deploy.mjs holds this.
#
# WHAT IS COMPARED IS THE DECODED BODY (internal #514, 2026-10-09). The code and the bundled data are
# stored at Brotli 11, so the bytes on the wire are not the file; scripts/fetch_hash.mjs asks with
# `Accept-Encoding: br, gzip`, decodes, and hashes what a browser would be handed. Three more checks
# come with that: every file scripts/precompress.mjs says is stored compressed must ARRIVE as `br`
# (or the deploy silently fell back to the edge's quality 5); index.html asked for with
# `Accept-Encoding: identity` must come back plain and equal (a crawler's view); and one script
# asked for with gzip only says whether the gzip fallback is installed (information, not a failure).
#
# WHICH COMMIT (public #291). The site says what it is built from in /build.json (scripts/build_info.py,
# written by deploy.sh). This script reads it and prints the commit, always; with --expect it fails
# when the site names another commit, or none. Without --expect a site with no build.json (one
# deployed before 2026-10-12, a local server) is a line of information, because the bytes are what
# this script compares.
#
# WHY. deploy.sh uploads and invalidates, and says "done" -- which is what it did, not what a visitor
# gets. Every deploy since 2026-09-16 was followed by this check by hand; it caught nothing wrong in
# the files deploy.sh invalidates, and it is the only way to see a .glb or texture that changed
# contents under the same name and is still stale at the edge (deploy.sh leaves /models/* and
# /textures/* to a manual invalidation; /audio/* too, since spec 0035). Exit 1 on any mismatch.
set -euo pipefail
cd "$(dirname "$0")/.."

BASE="https://www.spaceradar.ai"
SKIP_LARGE=0
SOURCE=0
ANY_ENCODING=0
EXPECT=""
REAL=(--esbuild auto)
PATHS=()
for a in "$@"; do
  case "$a" in
    --base=*) BASE="${a#--base=}" ;;
    --skip-large) SKIP_LARGE=1 ;;
    --source) SOURCE=1 ;;
    --strip-only) REAL=() ;;
    --any-encoding) ANY_ENCODING=1 ;;
    --expect=*) EXPECT="${a#--expect=}" ;;
    -h|--help) sed -n '2,45p' "$0"; exit 0 ;;
    *) PATHS+=("$a") ;;
  esac
done

hash() { if command -v shasum >/dev/null; then shasum -a 256 | cut -d' ' -f1; else sha256sum | cut -d' ' -f1; fi; }

if [ ${#PATHS[@]} -eq 0 ]; then
  while IFS= read -r f; do PATHS+=("${f#site/}"); done < <(find site -type f ! -name '.DS_Store' | sort)
fi

command -v node >/dev/null || { echo "error: node is not installed (scripts/fetch_hash.mjs decodes Brotli; this curl may not)" >&2; exit 1; }
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
MIN=""
if [ "$SOURCE" = 0 ]; then
  MIN="$WORK"
  python3 scripts/minify_site.py --out "$MIN/min" --quiet ${REAL[@]+"${REAL[@]}"}
fi

# What deploy.sh uploads that is not site/'s file as it stands: the Lab from the build (seo_lab.py and seo_lab_paths.py, with the
# host build_seo.py defaults to, as deploy.sh runs it) and the worker stamped over the same js/ and css/ that
# are compared above (no overlay with --source: that deploy stamps site/ as written).
# Those builders are the search pages' and live in the project's internal repo since forge #345: SR_PAGES names its
# pages/ folder. Without it the Lab's pages cannot be rebuilt here, so they are left out of the comparison (counted below).
NOLAB=0
if [ -n "${SR_PAGES:-}" ]; then
  SPACE_RADAR_REPO="$PWD" python3 - "$WORK/built" "$SR_PAGES/scripts" <<'PY'
import sys
from pathlib import Path
sys.path.insert(0, sys.argv[2])
import build_seo, seo_lab, seo_lab_paths
seo_lab.build(Path(sys.argv[1]), build_seo.DEFAULT_HOST)
seo_lab_paths.build(Path(sys.argv[1]), build_seo.DEFAULT_HOST)  # forge #566: the path boxes, and lab/paths/
PY
else
  NOLAB=1
  echo "verify-deploy: SR_PAGES is not set (the internal repo's pages/): the Lab's pages are not compared"
fi
OVERLAY=(); [ -n "$MIN" ] && OVERLAY=(--overlay "$MIN/min")
python3 scripts/stamp_sw.py --site site ${OVERLAY[@]+"${OVERLAY[@]}"} --out "$WORK/sw.js" >/dev/null

# Every path at once, six at a time; a cache-busting query would test the origin, not what visitors
# get, so the path itself is asked for.
printf '%s\n' "${PATHS[@]}" | node scripts/fetch_hash.mjs --base="$BASE" > "$WORK/got.tsv"
printf '%s\n' "${PATHS[@]}" | SR_RULE="file://$PWD/scripts/precompress.mjs" node --input-type=module -e '
  import { readFileSync } from "node:fs";
  const { precompressed } = await import(process.env.SR_RULE);
  for (const p of readFileSync(0, "utf8").split("\n").filter(Boolean)) console.log(precompressed(p) ? "br" : "-");
' > "$WORK/want.txt"

ok=0; bad=0; skipped=0; notdeployed=0; pages=0; sounds=0; br=0
while IFS=$'\t' read -r got encoding status p <&3 && IFS= read -r want_encoding <&4; do
  local_file="site/$p"
  [ -f "$local_file" ] || { echo "MISSING LOCALLY  $p"; bad=$((bad + 1)); continue; }
  case "$p" in lab/_template/*) notdeployed=$((notdeployed + 1)); continue ;; esac
  case "$p" in lab/*) [ "$NOLAB" = 1 ] && { skipped=$((skipped + 1)); continue; } ;; esac
  if [ "$SKIP_LARGE" = 1 ] && [ "$(wc -c < "$local_file")" -gt 1048576 ]; then skipped=$((skipped + 1)); continue; fi
  served_file="$local_file"
  case "$p" in
    js/*.js|css/*.css|vendor/*.js) [ -n "$MIN" ] && [ -f "$MIN/min/$p" ] && served_file="$MIN/min/$p" ;;
    lab/*) [ -f "$WORK/built/$p" ] && served_file="$WORK/built/$p" ;;
    sw.js) served_file="$WORK/sw.js" ;;
  esac
  want=$(hash < "$served_file")
  if [ "$want" != "$got" ]; then
    echo "DIFFERS  $p  (status $status)"; bad=$((bad + 1))
  elif [ "$want_encoding" = "br" ] && [ "$encoding" != "br" ] && [ "$ANY_ENCODING" = 0 ]; then
    echo "NOT BROTLI  $p  (arrived as ${encoding}; deploy.sh stores it at Brotli 11)"; bad=$((bad + 1))
  else
    ok=$((ok + 1))
    [ "$encoding" = "br" ] && br=$((br + 1))
    # The trip pages (spec 0032) are counted on their own: they are the share URLs, and a deploy
    # that shipped the app without them is a deploy whose links unfurl to nothing.
    case "$p" in t/*.html) pages=$((pages + 1)) ;; esac
    # The sounds (spec 0035) likewise: long-cached and never invalidated by deploy.sh, so a bed
    # replaced under the same name is exactly the stale file this script exists to catch.
    case "$p" in audio/*) sounds=$((sounds + 1)) ;; esac
  fi
done 3< "$WORK/got.tsv" 4< "$WORK/want.txt"

# A crawler's view: the page, asked for with no encoding, is the page.
plain=$(printf 'index.html\n' | node scripts/fetch_hash.mjs --base="$BASE" --accept=identity)
if [ "$(printf '%s' "$plain" | cut -f1)" != "$(hash < site/index.html)" ] || [ "$(printf '%s' "$plain" | cut -f2)" != "-" ]; then
  echo "NOT PLAIN  index.html asked for with Accept-Encoding: identity ($(printf '%s' "$plain" | cut -f1-3 | tr '\t' ' '))"; bad=$((bad + 1))
fi
# The gzip fallback (scripts/edge/encoding-fallback.js): installed or not, said plainly.
fallback=$(printf 'js/main.js\n' | node scripts/fetch_hash.mjs --base="$BASE" --accept=gzip | cut -f2)
case "$fallback" in gzip) note="a client without Brotli is sent gzip" ;; br) note="a client without Brotli is sent Brotli all the same: the gzip fallback is not installed" ;; *) note="a client without Brotli is sent js/main.js as '$fallback'" ;; esac

# Which commit the site says it is (the note at the top). The commit is printed only after
# scripts/freshness.py has read it as forty hex characters: it is text from the network.
curl -fsS --max-time 30 "$BASE/build.json" -o "$WORK/build.json" 2>/dev/null || rm -f "$WORK/build.json"
live=$(python3 scripts/freshness.py --commit-of "$WORK/build.json")
if [ -n "$live" ]; then
  echo "verify-deploy: the site says it is built from $live"
else
  echo "verify-deploy: the site has no readable build.json, so it does not say which commit it is"
fi
if [ -n "$EXPECT" ]; then
  want=$(git rev-parse --verify --quiet "$EXPECT^{commit}" 2>/dev/null || printf '%s' "$EXPECT")
  case "$live" in
    "") echo "WRONG COMMIT  --expect=$EXPECT, and the site names none"; bad=$((bad + 1)) ;;
    "$want"*) ;;
    *) echo "WRONG COMMIT  the site is built from $live, not $want (--expect=$EXPECT)"; bad=$((bad + 1)) ;;
  esac
fi

echo "verify-deploy: $ok match ($br of them stored as Brotli, $pages trip pages and $sounds sound files among them), $bad differ, $skipped skipped (over 1 MB, or the Lab without SR_PAGES), $notdeployed not deployed (the Lab's starter) -- $BASE"
echo "verify-deploy: $note"
[ "$bad" = 0 ]
