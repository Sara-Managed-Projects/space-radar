#!/usr/bin/env bash
#
# Push site/ to a bucket and invalidate the app files.
#
#   ./scripts/deploy.sh --bucket my-space-radar --distribution E1ABCDEF23456
#
# Options:
#   --bucket NAME         required. The bucket provision.sh made.
#   --region REGION       default eu-north-1.
#   --distribution ID     required unless --assets-only, --dry-run or --no-edge-cache: the edge keeps
#                         the app until this script's invalidation (see --no-edge-cache).
#   --profile NAME        an AWS CLI profile. Default: whatever your environment already uses.
#   --assets-only         skip the app files; push textures, data, models, images, the
#                         share pictures (og/) and the sounds (audio/) only.
#   --app-only            skip the big assets; push HTML, CSS, JS, the vendored libraries (vendor/,
#                         since 2026-10-07: they are code, stripped and stamped with the app),
#                         the trip pages (t/), the Lab's simulators (lab/), the one-model viewer (model/), robots.txt
#                         and the pages scripts/build_seo.py builds (o/, sitemap.xml (the index), sitemap-pages.xml, 404.html,
#                         object-pages.json, build.json (the commit this deploy is:
#                         scripts/build_info.py), and what scripts/seo_pages.py adds: starlink/, satellites/,
#                         iss/, planets-tonight/, events/, about/, sources/, accuracy/, teachers/, share/,
#                         sitemap-images.xml)
#                         only. The usual case.
#   --strip-only          upload js/, css/ and vendor/ without their comments and indentation and
#                         nothing more (scripts/minify_site.py's first pass: every deploy from
#                         2026-10-06 to 2026-10-09). By default the ES modules then go through a
#                         real minifier, esbuild at a pinned version and hash
#                         (scripts/get_esbuild.py), with a source map beside each; this is the
#                         way back if that pass is ever in doubt, or the binary cannot be fetched.
#   --no-minify           upload js/ and css/ as they are written: the way back from both passes.
#   (SR_STRIP_SHADERS=0 in the environment)  keep the comments and indentation of shader text, which both
#                         passes now strip by default (release 1.7.4, internal #531): the way back from that alone.
#   --no-precompress      upload the code and the bundled data uncompressed and let CloudFront
#                         compress per request, as every deploy before 2026-10-09 did. By default
#                         they are stored at Brotli 11 with `Content-Encoding: br`, and a gzip 9
#                         copy goes under _gz/ (scripts/precompress.mjs; internal #514).
#   --no-edge-cache       upload the app files with plain `Cache-Control: no-cache`, as every deploy
#                         before 2026-10-09 did: CloudFront then asks S3 again on every request.
#                         By default they carry `s-maxage` (see THE EDGE KEEPS THE APP below), and
#                         a deploy of the app without --distribution is refused, because nothing
#                         would tell the edge that its year-long copy is old.
#   --dry-run             print what would be uploaded and change nothing.
#
# Environment:
#   MODELS_BUCKET=NAME    where the models catalog goes after a deploy of the app (default space-radar-models-lifehub,
#                         region MODELS_REGION, default eu-north-1; skipped when the bucket is not there). Empty: off.
#   INDEXNOW=1            after the app is uploaded, tell the IndexNow engines (Bing, Yandex and
#                         others) which pages changed: scripts/indexnow.py. Off unless set; a failure
#                         is a warning and never fails the deploy. The key file is always uploaded.
#
# WHY THIS IS A SCRIPT AND NOT ONE `aws s3 sync`
# There is no build step, so nothing here is content-hashed. The app files must revalidate on
# every load or a deploy is invisible; the textures and libraries must not, or every visit
# re-downloads six megabytes. One sync cannot say both, so there are several, each with its own
# Cache-Control. The data files sit between: they keep their names but change with a PR (a new
# deep-sky row, a fresh exoplanet table), so they get an hour and are invalidated on every push --
# a returning visitor held the old dso.json for a month before that was true (2026-09-09).
#
# `immutable` is deliberately NOT used. It promises a URL's bytes will never change, and
# `2k_earth_daymap.webp` keeps its name when the file behind it changes. A browser that believed
# that promise would hold a stale texture for a month with no way to be told otherwise. Change a
# texture and you must invalidate it by hand -- the script says so at the end.
#
# THE 4K TIER (2026-09-28) lives under textures/4k/ with names of its own, fetched only by laptops and
# desktops after the first frame (registry/textures.yaml). A new file under a new name needs no
# invalidation -- nothing was cached under it -- so adding a tier or a month is a plain deploy.
# Replacing a file under the SAME name is the case above: invalidate /textures/* by hand.
#
# THE EDGE KEEPS THE APP BETWEEN DEPLOYS (internal #513, 2026-10-09). The app files were stored with
# `Cache-Control: no-cache`, which a browser needs (a deploy must be seen on the next load) and which
# made CloudFront ask S3 again on EVERY request: MEASURED on the live site on 2026-10-08, 116 of a
# first visit's 132 files answered `x-cache: RefreshHit`, 211 ms to the first byte against 44 ms
# for the 16 the edge answered by itself. They are now stored with
#     Cache-Control: public, max-age=0, must-revalidate, s-maxage=31536000
#   - a BROWSER reads max-age=0, must-revalidate: stale at once, so it revalidates on every load,
#     exactly as with no-cache. HTML and sw.js included; nothing changes for a visitor.
#   - CLOUDFRONT reads s-maxage (a shared cache prefers it to max-age; the managed CachingOptimized
#     policy allows up to a year) and answers from the edge until told otherwise.
#   - NOT `no-cache, s-maxage=...`, which is what was first proposed: CloudFront documents what it
#     does with max-age and s-maxage together, and documents `no-cache` as "cache for the minimum
#     TTL" with no word on s-maxage beside it. The pair above is the documented one.
#   - "Told otherwise" is this script's own invalidation, which already names every one of these
#     paths. So the invalidation is now what makes a deploy visible, not a courtesy: the script
#     waits for it to complete and then asks the edge for index.html and js/main.js and compares
#     their ETags with what it uploaded; and it refuses to deploy the app with no --distribution.

set -euo pipefail

BUCKET=""
REGION="eu-north-1"
DISTRIBUTION=""
PROFILE=""
WHAT="all"
DRY_RUN=0
MINIFY=1
REAL=(--esbuild auto)
PRECOMPRESS=1
EDGE_CACHE=1

die() { echo "error: $*" >&2; exit 1; }
usage() { sed -n '2,/^# WHY THIS IS A SCRIPT/p' "$0" | sed -e '$d' -e 's/^# \{0,1\}//'; exit "${1:-0}"; }

while [ $# -gt 0 ]; do
  case "$1" in
    --bucket)       BUCKET="${2:?--bucket needs a value}"; shift 2 ;;
    --region)       REGION="${2:?--region needs a value}"; shift 2 ;;
    --distribution) DISTRIBUTION="${2:?--distribution needs a value}"; shift 2 ;;
    --profile)      PROFILE="${2:?--profile needs a value}"; shift 2 ;;
    --assets-only)  WHAT="assets"; shift ;;
    --app-only)     WHAT="app"; shift ;;
    --no-minify)    MINIFY=0; shift ;;
    --strip-only)   REAL=(); shift ;;
    --no-precompress) PRECOMPRESS=0; shift ;;
    --no-edge-cache) EDGE_CACHE=0; shift ;;
    --dry-run)      DRY_RUN=1; shift ;;
    -h|--help)      usage 0 ;;
    *)              die "unknown option: $1 (try --help)" ;;
  esac
done

[ -n "$BUCKET" ] || die "--bucket is required (try --help)"
command -v aws >/dev/null || die "the aws CLI is not installed"
[ -n "$PROFILE" ] && export AWS_PROFILE="$PROFILE"

# What the app files are stored with (THE EDGE KEEPS THE APP, above).
REVALIDATE="public, max-age=0, must-revalidate, s-maxage=31536000"
[ "$EDGE_CACHE" = "1" ] || REVALIDATE="no-cache"
if [ "$EDGE_CACHE" = "1" ] && [ "$WHAT" != "assets" ] && [ "$DRY_RUN" != "1" ] && [ -z "$DISTRIBUTION" ]; then
  die "the app files are stored with s-maxage=31536000, so the edge keeps them until an invalidation: pass --distribution ID, or --no-edge-cache to store them as plain no-cache"
fi

SITE="$(cd "$(dirname "$0")/.." && pwd)/site"
[ -d "$SITE" ] || die "no site/ directory next to this script"

SYNC=(aws s3 sync --region "$REGION")
[ "$DRY_RUN" = "1" ] && SYNC+=(--dryrun)

# EVERY directory under site/ must be listed below, or the deploy is silently partial. That is not
# hypothetical: `site/models/` was added for the NASA spacecraft and this script did not know about
# it, so the first deploy after that shipped an app whose models 403'd. The app degraded correctly
# and nobody would have noticed for a while, which is exactly what makes it worth a check.
KNOWN="textures data vendor js css models images t og audio fonts lab model long-light welcome"
MISSING=""
for d in "$SITE"/*/; do
  name=$(basename "$d")
  case " $KNOWN " in *" $name "*) ;; *) MISSING="$MISSING $name" ;; esac
done
if [ -n "$MISSING" ]; then
  echo "error: site/ has directories this script does not deploy:$MISSING" >&2
  echo "       add them to KNOWN and to the sync block below, or the site ships incomplete." >&2
  exit 1
fi

echo "==> $SITE  ->  s3://$BUCKET  ($REGION)"
[ "$DRY_RUN" = "1" ] && echo "    (dry run)"

HERE="$(dirname "$0")"
BUILT="$(mktemp -d)"
trap 'rm -rf "$BUILT"' EXIT

# STORED COMPRESSED (internal #514, 2026-10-09). CloudFront compresses per request at about Brotli 5,
# sent both halves of three.js to a Brotli browser as gzip, and does not compress an octet-stream at
# all (stars.bin and every model went out whole: MEASURED on the live site). So the code, the models and the bundled data are
# compressed here, once, at Brotli 11, and stored with `Content-Encoding: br`: CloudFront sends an
# object that already has an encoding exactly as it is stored. WHICH files is one rule,
# scripts/precompress.mjs `precompressed()`; the filters below follow it and
# tests/test_precompress.mjs holds them to it.
#   - A gzip 9 copy of each goes under _gz/<same path>. It is what a client WITHOUT Brotli is sent
#     once the distribution runs scripts/edge/encoding-fallback.js (the hosting stack attaches it).
#     Until then such a client gets the Brotli bytes; every browser that can run the app (module
#     scripts, WebGL2) accepts Brotli, so that is curl and old robots asking for a script.
#   - HTML, robots.txt, the sitemap, the manifest and sw.js are NOT stored compressed: a crawler or
#     an unfurler reads those, and CloudFront still negotiates them per request.
#   - `Vary: Accept-Encoding` cannot be set on an S3 object; the hosting stack's response headers
#     policy adds it.
#   - A dry run compresses at quality 1: the same files and the same plan in a second, not minutes.
ENC=()
GZ=()
if [ "$PRECOMPRESS" = "1" ]; then
  command -v node >/dev/null || die "node is not installed; scripts/precompress.mjs needs it (--no-precompress uploads uncompressed)"
  ENC=(--content-encoding br)
  GZ=(--content-encoding gzip)
  QUALITY=(); [ "$DRY_RUN" = "1" ] && QUALITY=(--quality 1 --no-cache)
fi
# precompress DIRS... : the Brotli copies into $BUILT/br, the gzip copies into $BUILT/gz.
precompress() {
  local from="$1" dirs="$2"; shift 2
  node "$HERE/precompress.mjs" --from "$from" --dirs "$dirs" --out "$BUILT/br" --gzip "$BUILT/gz" \
    ${QUALITY[@]+"${QUALITY[@]}"} "$@" \
    || die "scripts/precompress.mjs failed; nothing more was uploaded (--no-precompress deploys uncompressed)"
}

# Long-lived, but not immutable -- see the header. A month, and invalidate on the rare change.
LONG="public, max-age=2592000"
# The bundled data: an hour, then a revalidation (a 304 unless a PR changed the file), and the
# invalidation below expires the edge copy the moment it is pushed.
DATA="public, max-age=3600"

if [ "$WHAT" != "app" ]; then
  echo "==> textures, data"
  "${SYNC[@]}" "$SITE/textures" "s3://$BUCKET/textures" --cache-control "$LONG" --delete --exclude "*.webp"
  # WebP by its own type: the CLI guesses a Content-Type from the extension, and a guess that comes
  # back binary/octet-stream is served as a download to anything that asks what the bytes are. The
  # --delete above does not touch these, because excluded files are never deleted by a sync.
  "${SYNC[@]}" "$SITE/textures" "s3://$BUCKET/textures" --cache-control "$LONG" --delete \
    --exclude "*" --include "*.webp" --content-type "image/webp"
  # data/v1/ is the harvester's (spec 0003 amendment 1): it is never in site/, and --delete would
  # otherwise remove every snapshot on each deploy. The filter keeps it out of the upload too.
  if [ "$PRECOMPRESS" = "1" ]; then
    # Two syncs to one prefix, and each one's --delete is scoped by its own filter (a sync never
    # deletes what its filter excludes): the pictures as they are, the catalogues compressed. The
    # `--exclude "v1/*"` is LAST in the second, because a later filter wins and `*.json` would
    # otherwise put the harvester's snapshots back in reach of --delete.
    # `aws s3 sync` compares size and time and cannot see Content-Encoding, so a Brotli copy the same
    # size as the raw object already stored (18 star tiles) would be skipped: precompress.mjs gives
    # such a copy a fresh time, which is why this sync stays by size and time.
    precompress "$SITE" data
    "${SYNC[@]}" "$SITE/data"     "s3://$BUCKET/data"     --cache-control "$DATA" --delete --exclude "v1/*" \
      --exclude "*.bin" --exclude "*.json" --exclude "*.csv" --exclude "*.txt"
    "${SYNC[@]}" "$BUILT/br/data" "s3://$BUCKET/data"     --cache-control "$DATA" --delete "${ENC[@]}" \
      --exclude "*" --include "*.bin" --include "*.json" --include "*.csv" --include "*.txt" --exclude "v1/*"
    "${SYNC[@]}" "$BUILT/gz/data" "s3://$BUCKET/_gz/data" --cache-control "$DATA" --delete "${GZ[@]}"
  else
  "${SYNC[@]}" "$SITE/data"     "s3://$BUCKET/data"     --cache-control "$DATA" --delete --exclude "v1/*"
  fi
  # vendor/ is NOT here any more: it is uploaded with the app below (internal #415, 2026-10-07).
  # The spacecraft models. Content type matters: CloudFront will not compress an octet-stream, and
  # a .glb served as one is a few hundred KB that could have been fewer.
  # Since 2026-10-09 they are stored at Brotli 11 like the data (MEASURED that day: CloudFront does
  # not in fact compress model/gltf-binary; the 70 models were 8.83 MB on the wire and are 5.32 MB).
  MODELS="$SITE/models"
  if [ "$PRECOMPRESS" = "1" ]; then
    precompress "$SITE" models
    MODELS="$BUILT/br/models"
    "${SYNC[@]}" "$BUILT/gz/models" "s3://$BUCKET/_gz/models" --cache-control "$LONG" \
      --content-type "model/gltf-binary" --delete "${GZ[@]}"
  fi
  "${SYNC[@]}" "$MODELS"   "s3://$BUCKET/models"   --cache-control "$LONG" \
    --content-type "model/gltf-binary" --delete ${ENC[@]+"${ENC[@]}"}
  # The photographs on the cards. Same bargain as the models: somebody else's work, shipped with
  # its credit, so it is deployed as a directory and never silently half-pushed.
  "${SYNC[@]}" "$SITE/images"   "s3://$BUCKET/images"   --cache-control "$LONG" --delete
  # The pictures a chat unfurler shows for a shared trip page (spec 0032, scripts/gen_trip_pages.py):
  # og/default.png today, one per trip when spec 0033 renders them. Long-lived like the images,
  # and for the same reason not invalidated by this script -- see the note at the end.
  "${SYNC[@]}" "$SITE/og"       "s3://$BUCKET/og"       --cache-control "$LONG" --delete
  # The music and sounds (spec 0035, 2026-09-23): fetched only after a visitor turns sound on, and
  # long-lived like the models, because a bed is up to 600 kB that a returning visitor should not
  # download twice. Each type by its own sync: the CLI guesses from the extension, `.opus` is not
  # in every mimetypes table, and a bed served as binary/octet-stream is a bed some proxies will
  # not cache. The --delete on each is scoped by its filter, so the two never delete each other.
  if [ -d "$SITE/audio" ]; then
    "${SYNC[@]}" "$SITE/audio" "s3://$BUCKET/audio" --cache-control "$LONG" --delete \
      --exclude "*" --include "*.opus" --content-type "audio/ogg"
    "${SYNC[@]}" "$SITE/audio" "s3://$BUCKET/audio" --cache-control "$LONG" --delete \
      --exclude "*" --include "*.m4a" --content-type "audio/mp4"
    # The narration's captions (spec 0069): the sentence timings beside each clip. A clip keeps its
    # file name when scripts/narrate.py renders it again, and since internal #327 the app asks for
    # it as `<stop>.opus?v=<hash>` (site/js/data/narration.js `versions`, from the clip's own hash),
    # so a re-rendered clip is a new address and needs no invalidation. CloudFront must forward the
    # query string in the cache key for /audio/* (or ignore it and serve the object: either way the
    # BROWSER's year-long cache is keyed on the full URL, which is the cache this is about).
    "${SYNC[@]}" "$SITE/audio" "s3://$BUCKET/audio" --cache-control "$LONG" --delete \
      --exclude "*" --include "*.vtt" --content-type "text/vtt; charset=utf-8"
  fi
  # The three faces (spec 0045): WOFF2 subsets and the OFL text that has to travel with them.
  # Long-lived like the models; a face changes only when scripts/build-fonts.py is re-run, and its
  # file name does not change then, so invalidate /fonts/* by hand after a rebuild. By type, as the
  # audio: `.woff2` is missing from older mimetypes tables, and a font served as octet-stream is
  # refused by a browser that checks.
  "${SYNC[@]}" "$SITE/fonts" "s3://$BUCKET/fonts" --cache-control "$LONG" --delete \
    --exclude "*" --include "*.woff2" --content-type "font/woff2"
  "${SYNC[@]}" "$SITE/fonts" "s3://$BUCKET/fonts" --cache-control "$LONG" --delete \
    --exclude "*" --include "*.txt" --content-type "text/plain; charset=utf-8"
fi

if [ "$WHAT" != "assets" ]; then
  echo "==> the app"
  # CSS FIRST, AND THE ORDER IS THE POINT. Between the two syncs there is a window in which a
  # visitor can load one half of a release, and the two halves are not equally safe: old JS with
  # new CSS is a stylesheet with a few unused rules in it, while new JS with old CSS is markup
  # nothing styles -- which is exactly what a phone was served once, and the trip rows came back
  # as centred grey bullets with their three lines run together. Uploading js first guaranteed
  # the wrong half of that window. Do not swap these back.
  #
  # WHAT IS UPLOADED IS NOT WHAT IS WRITTEN (internal #405, 2026-10-06). The source is the project's
  # documentation and nearly half of its bytes are comments; a visitor downloads the same
  # statements without them. scripts/minify_site.py writes that copy of js/ and css/ into the temp
  # folder -- nothing renamed, nothing joined, a file it cannot vouch for shipped as written -- and
  # `node --check` reads every module of it before anything is uploaded. The service worker below
  # is stamped with the hashes of THIS copy (stamp_sw.py --overlay), because these are the bytes a
  # browser will be sent. --no-minify uploads the source instead.
  #
  # THE SECOND PASS (internal #515, 2026-10-09): `--esbuild auto` then minifies the ES modules, one
  # file in and one out, no bundling and no property renaming, with a source map beside each
  # (minify_site.py's docstring has the rules). A minifier is a program that rewrites the app, so
  # the tree it wrote is CHECKED before a byte is uploaded: scripts/check_built_tree.mjs compares
  # every module's imports and exports with the source's, holds the boot graph to its byte budget
  # and runs the node tests that compute (ephemerides, SGP4, the parsers, the routes...) against
  # the built tree. A dry run skips the tests, not the comparison. --strip-only is the way back.
  command -v node >/dev/null || die "node is not installed; scripts/build_seo.py and scripts/minify_site.py need it"
  # THE "FROM THE BLOG" LISTS, AND THE CARD'S PICTURES AND NEWS (registry/blog-feed.json -> site/js/data/media.js). The
  # deploy refreshes the journal's feed, but never writes it into the checkout: the refreshed feed and the media.js made
  # from it go into $BUILT/feed, the SEO build reads the feed from there (SR_BLOG_FEED), and the media.js is put into the
  # minified tree below. A deploy, dry or not, leaves every tracked file as it found it (a deploy that rewrote media.js
  # made the next one refuse with "deploy worktree not clean"). A dry run does not even fetch: it keeps the committed
  # snapshot. --no-minify uploads the source tree as it is, so it keeps the committed media.js too.
  FEED_DIR="$BUILT/feed"
  if [ "$DRY_RUN" = "1" ]; then
    echo "    (dry run: the blog snapshot is not refreshed; registry/blog-feed.json stays as committed)"
  elif [ "$MINIFY" != "1" ]; then
    echo "    (--no-minify: the blog snapshot is not refreshed; the committed one is used)"
  else
    python3 "$HERE/refresh_blog_feed.py" --if-online --out-dir "$FEED_DIR" || true   # offline: keeps the committed snapshot
    if [ -f "$FEED_DIR/blog-feed.json" ]; then export SR_BLOG_FEED="$FEED_DIR/blog-feed.json"; fi
  fi
  APP="$SITE"
  OVERLAY=()
  if [ "$MINIFY" = "1" ]; then
    python3 "$HERE/minify_site.py" --site "$SITE" --out "$BUILT/min" --node node ${REAL[@]+"${REAL[@]}"} \
      || die "scripts/minify_site.py produced a file node refuses, or could not run the minifier; nothing was uploaded (--strip-only skips the minifier, --no-minify deploys the source)"
    if [ -f "$FEED_DIR/media.js" ]; then
      python3 "$HERE/refresh_blog_feed.py" --out-dir "$FEED_DIR" --place "$BUILT/min" || die "scripts/refresh_blog_feed.py could not place the refreshed media.js"
    fi
    if [ ${#REAL[@]} -gt 0 ]; then
      TESTS=(--tests); [ "$DRY_RUN" = "1" ] && TESTS=()
      node "$HERE/check_built_tree.mjs" --built "$BUILT/min" ${TESTS[@]+"${TESTS[@]}"} \
        || die "the minified tree is not the app (scripts/check_built_tree.mjs); nothing was uploaded (--strip-only deploys without the minifier)"
    fi
    APP="$BUILT/min"
    OVERLAY=(--overlay "$BUILT/min")
  fi
  # The source maps are sent from the UNcompressed tree, as JSON, beside the files they describe.
  # Always, and with --delete: a deploy without the second pass removes the maps of the last one,
  # because a map that describes other code is worse than none.
  MAPS="$APP"
  # The Brotli copy of whichever tree that was (the note at the top). --strict: js/, css/ and
  # vendor/ are uploaded from the compressed copy only, so a file type the rule does not know stops
  # the deploy instead of going missing. The worker's stamp below still hashes the UNcompressed
  # files (--overlay "$BUILT/min"): a browser decodes before the worker sees the bytes.
  if [ "$PRECOMPRESS" = "1" ]; then
    precompress "$APP" css,js,vendor --strict
    APP="$BUILT/br"
  fi
  # INDEXNOW (opt-in, growth task): the sitemap that is live NOW, read before anything is uploaded, is
  # what the new one is compared with after the upload. Only when INDEXNOW=1; a failure here is a
  # warning and never stops the deploy (scripts/indexnow.py says why).
  if [ "${INDEXNOW:-}" = "1" ] && [ "$DRY_RUN" != "1" ]; then
    # The pages are sitemap-pages.xml since 2026-11-12 (sitemap.xml is the index of every site's sitemaps); until the
    # first deploy that ships it, the live list of pages is the old sitemap.xml.
    LIVE_HOST="$(python3 "$HERE/indexnow.py" host)"
    { python3 "$HERE/indexnow.py" fetch "$LIVE_HOST/sitemap-pages.xml" "$BUILT/live-sitemap.xml" 2>/dev/null; [ -s "$BUILT/live-sitemap.xml" ] || python3 "$HERE/indexnow.py" fetch "$LIVE_HOST/sitemap.xml" "$BUILT/live-sitemap.xml"; } \
      || echo "warning: could not read the live sitemap; IndexNow will send nothing" >&2
  fi
  "${SYNC[@]}" "$APP/css" "s3://$BUCKET/css" \
    --cache-control "$REVALIDATE" --content-type "text/css; charset=utf-8" --delete ${ENC[@]+"${ENC[@]}"}
  # --exclude '*.md': the module contract documents the modules for whoever edits them. It is not code
  # and has no business being served as JavaScript.
  "${SYNC[@]}" "$APP/js"  "s3://$BUCKET/js" \
    --cache-control "$REVALIDATE" --content-type "text/javascript; charset=utf-8" \
    --exclude "*.md" --exclude "*.map" --delete ${ENC[@]+"${ENC[@]}"}
  "${SYNC[@]}" "$MAPS/js"  "s3://$BUCKET/js" \
    --cache-control "$REVALIDATE" --content-type "application/json; charset=utf-8" \
    --exclude "*" --include "*.map" --delete
  # THE VENDORED LIBRARIES GO UP WITH THE APP, FROM THE SAME COPY (internal #415, 2026-10-07).
  # vendor/astronomy.js is 412 kB as its author ships it and 177 kB without its documentation (the
  # licence header stays: minify_site.py keeps any comment that names a licence or a copyright).
  # The first boot diet left vendor/ in the assets block above, and so could not strip it: the
  # worker's stamp hashes vendor/ on every deploy, and an --app-only deploy would have stamped
  # stripped files the bucket did not hold -- a worker that refuses to install. So the rule is now
  # the one js/ follows: what is stamped is $APP, and $APP is what is uploaded, in the same block.
  # Still a month's cache (the names carry the library's release, the bytes change only when a
  # library is replaced), and /vendor/* is invalidated below with the app so the edge never holds
  # a copy the stamp does not describe; the worker fetches with `cache: 'no-cache'` at install, so
  # a browser's month-old copy is revalidated, not trusted.
  # The Basis transcoder's WebAssembly (vendor/basis/, spec 0056 task 1) is not JavaScript: it is
  # left out of this sync, so that --delete here does not remove it, and sent on its own below.
  "${SYNC[@]}" "$MAPS/vendor" "s3://$BUCKET/vendor" \
    --cache-control "$REVALIDATE" --content-type "application/json; charset=utf-8" \
    --exclude "*" --include "*.map" --delete
  "${SYNC[@]}" "$APP/vendor" "s3://$BUCKET/vendor" \
    --exclude "*.wasm" --exclude "*.md" --exclude "*.map" \
    --cache-control "$LONG" --content-type "text/javascript; charset=utf-8" --delete ${ENC[@]+"${ENC[@]}"}
  "${SYNC[@]}" "$APP/vendor" "s3://$BUCKET/vendor" \
    --exclude "*" --include "*.wasm" \
    --cache-control "$LONG" --content-type "application/wasm" ${ENC[@]+"${ENC[@]}"}
  # The gzip copies, for a client without Brotli (the note at the top). Same types, same lifetimes.
  if [ "$PRECOMPRESS" = "1" ]; then
    "${SYNC[@]}" "$BUILT/gz/css" "s3://$BUCKET/_gz/css" \
      --cache-control "$REVALIDATE" --content-type "text/css; charset=utf-8" --delete "${GZ[@]}"
    "${SYNC[@]}" "$BUILT/gz/js"  "s3://$BUCKET/_gz/js" \
      --cache-control "$REVALIDATE" --content-type "text/javascript; charset=utf-8" --delete "${GZ[@]}"
    "${SYNC[@]}" "$BUILT/gz/vendor" "s3://$BUCKET/_gz/vendor" --exclude "*.wasm" \
      --cache-control "$LONG" --content-type "text/javascript; charset=utf-8" --delete "${GZ[@]}"
    "${SYNC[@]}" "$BUILT/gz/vendor" "s3://$BUCKET/_gz/vendor" --exclude "*" --include "*.wasm" \
      --cache-control "$LONG" --content-type "application/wasm" "${GZ[@]}"
  fi
  # One static page per trip (spec 0032): the share URL a crawler reads, which sends a browser on
  # to `/#trip=<id>`. HTML, no-cache, like index.html: a page that says the wrong thing about a
  # trip for a cache lifetime is a share that lies. --delete, because a trip that left the
  # registry must not keep a page that opens the app on nothing.
  # THE ONE-MODEL VIEWER (site/model/, docs/EMBEDDING.md "One 3D model"): a page, its script and the index
  # scripts/models_catalog.py writes. models.spaceradar.ai frames it on every model page. Revalidated like the app and
  # --delete; it imports the vendored three.js uploaded above, so it needs no copy of its own.
  "${SYNC[@]}" "$SITE/model" "s3://$BUCKET/model" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.html" --content-type "text/html; charset=utf-8" --delete
  "${SYNC[@]}" "$SITE/model" "s3://$BUCKET/model" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.js" --content-type "text/javascript; charset=utf-8"
  "${SYNC[@]}" "$SITE/model" "s3://$BUCKET/model" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.json" --content-type "application/json; charset=utf-8"
  # THE LONG LIGHT (site/long-light/): one noindex page, its style and its script. Revalidated; its style and script are its own.
  "${SYNC[@]}" "$SITE/long-light" "s3://$BUCKET/long-light" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.html" --content-type "text/html; charset=utf-8" --delete
  "${SYNC[@]}" "$SITE/long-light" "s3://$BUCKET/long-light" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.js" --content-type "text/javascript; charset=utf-8"
  "${SYNC[@]}" "$SITE/long-light" "s3://$BUCKET/long-light" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.css" --content-type "text/css; charset=utf-8"
  # THE LANDING PAGE (site/welcome/, internal #663): noindex, not linked. Its pictures are not in git: they are in the
  # bucket under welcome-media/<hash>/ (scripts/welcome_media.py), which no step here syncs or deletes. If one is missing
  # the page is not sent, loudly, and the rest of the deploy goes on.
  if [ -f "$SITE/welcome/media.json" ] && python3 "$HERE/welcome_media.py" check --bucket "$BUCKET" --region "$REGION"; then
    "${SYNC[@]}" "$SITE/welcome" "s3://$BUCKET/welcome" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.html" --exclude "sky/*" --content-type "text/html; charset=utf-8" --delete
    "${SYNC[@]}" "$SITE/welcome" "s3://$BUCKET/welcome" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.js" --exclude "sky/*" --content-type "text/javascript; charset=utf-8"
    "${SYNC[@]}" "$SITE/welcome" "s3://$BUCKET/welcome" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.css" --exclude "sky/*" --content-type "text/css; charset=utf-8"
  else
    echo "!!! SKIPPED: welcome/ was NOT uploaded: its pictures are not all in the bucket (see the line above). Everything else goes on." >&2
  fi
  # THE SECOND ONE (welcome/sky/): its own list, its own check. Neither page waits for the other's pictures, and neither sync
  # touches the other's files (the lines above leave sky/ out, --delete included).
  if [ -f "$SITE/welcome/sky/media.json" ]; then
    if python3 "$HERE/welcome_media.py" check --list "$SITE/welcome/sky/media.json" --bucket "$BUCKET" --region "$REGION"; then
      "${SYNC[@]}" "$SITE/welcome/sky" "s3://$BUCKET/welcome/sky" --cache-control "$REVALIDATE" \
        --exclude "*" --include "*.html" --content-type "text/html; charset=utf-8" --delete
      "${SYNC[@]}" "$SITE/welcome/sky" "s3://$BUCKET/welcome/sky" --cache-control "$REVALIDATE" \
        --exclude "*" --include "*.js" --content-type "text/javascript; charset=utf-8"
      "${SYNC[@]}" "$SITE/welcome/sky" "s3://$BUCKET/welcome/sky" --cache-control "$REVALIDATE" \
        --exclude "*" --include "*.css" --content-type "text/css; charset=utf-8"
    else
      echo "!!! SKIPPED: welcome/sky/ was NOT uploaded: its pictures are not all in the bucket (see the line above). Everything else goes on." >&2
    fi
  fi
  # END OF THE LANDING PAGE
  # The pages a search engine reads that are not kept in git (spec 0061 task 9): one per notable
  # object, the sitemap and the 404 page, built here from the records and the card's own words
  # (scripts/build_seo.py; it needs Node, as the card's words are JavaScript). o/ is synced like
  # t/: HTML, no-cache, and --delete, so an object that left the registry loses its page.
  # The press page is built FIRST: the sitemap names it only when it is in the tree (internal #398).
  python3 "$HERE/build_press.py" --out "$BUILT" || die "scripts/build_press.py failed"
  # GROWTH PAGES (scripts/seo_pages.py, scripts/seo_share.py). The saved copy's index gives the pages' dated
  # counts and sources' last-read days; it is fetched from the live site, best effort and never fatal (the
  # pages fall back to registry/seo-facts.yaml, with its own date). The share pictures need Pillow,
  # fontTools and brotli here; without them the pages keep their old pictures and the build says so.
  SNAP=()
  if [ "$DRY_RUN" != "1" ] && command -v curl >/dev/null; then
    if curl -fsS --max-time 15 "${SNAPSHOT_INDEX_URL:-https://www.spaceradar.ai/data/v1/index.json}" -o "$BUILT/snapshot-index.json" 2>/dev/null; then
      SNAP=(--snapshot-index "$BUILT/snapshot-index.json")
    else
      echo "    (the saved copy's index could not be read: the pages use registry/seo-facts.yaml's counts and say its date)"
    fi
  fi
  # b200-f6-learn: begin (print) -- the deploy's build also writes the paper models' PDFs into print/ (scripts/seo_print.py).
  # Not in a dry run: thirty-four sheets are minutes of resampling, and the tests that dry-run this script would pay them.
  [ "$DRY_RUN" = "1" ] || [ "${SR_NO_PRINT:-}" = "1" ] || export SR_PRINT=1   # SR_NO_PRINT=1 skips the sheets (tests/test_deploy_dryrun_clean.py)
  # b200-f6-learn: end
  python3 "$HERE/build_seo.py" --out "$BUILT" ${SNAP[@]+"${SNAP[@]}"} || die "scripts/build_seo.py failed"
  python3 "$HERE/check_seo.py" --out "$BUILT" || die "scripts/check_seo.py refused the built pages"
  # One static page per trip (spec 0032): the share URL a crawler reads, which sends a browser on to `/#trip=<id>`. HTML,
  # revalidated like index.html: a page that says the wrong thing about a trip for a cache lifetime is a share that lies.
  # --delete, because a trip that left the registry must not keep a page that opens the app on nothing. Uploaded from the
  # BUILD since the pages in other languages (scripts/seo_i18n.py): build_seo.py copies site/t/ there with each page's
  # hreflang, which only the build knows.
  "${SYNC[@]}" "$BUILT/t"   "s3://$BUCKET/t" \
    --cache-control "$REVALIDATE" --content-type "text/html; charset=utf-8" --delete
  # THE OTHER LANGUAGES (scripts/seo_i18n.py, docs/TRANSLATING.md "The pages a search engine reads"): /<code>/ holds
  # every page whose own text that language's catalog covers whole, the app shell (/<code>/index.html) among them, and
  # nothing else: their pictures, styles and scripts are the root's. HTML only, revalidated like the English pages and
  # --delete; a language with no page this time is synced from an empty folder, so its old pages leave the site with it.
  mkdir -p "$BUILT/.no-language"
  for code in es fr de pt ru uk zh hi he ar; do
    from="$BUILT/$code"; [ -d "$from" ] || from="$BUILT/.no-language"
    "${SYNC[@]}" "$from" "s3://$BUCKET/$code" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.html" --content-type "text/html; charset=utf-8" --delete
  done
  # THE LAB (site/lab/, docs/ADD_A_SIMULATOR.md): small stand-alone simulator pages, each ONE HTML file with no
  # library and no network request, and the list scripts/gen_lab_index.py writes from them. Uploaded from the
  # BUILD, not site/lab/: scripts/seo_lab.py (run by build_seo.py) copies each one with its canonical, Open Graph
  # and LearningResource tags, and check_seo.py has just held them. HTML, revalidated like t/ and --delete, so a
  # simulator that leaves the repository leaves the site. NOTHING in it is loaded by the app, the worker does not
  # hold it (a navigation passes), and _template/ is the contributor's starter: it is never built, so never uploaded.
  "${SYNC[@]}" "$BUILT/lab" "s3://$BUCKET/lab" \
    --cache-control "$REVALIDATE" --content-type "text/html; charset=utf-8" --delete
  # The embed gallery (scripts/seo_embed.py, run by build_seo.py): HTML, revalidated, like the press page.
  # Its generator script is NOT stored compressed, unlike js/: it is not one of precompress.mjs's
  # folders, so there is no copy under _gz/ and the edge function would have nowhere to send a client
  # without Brotli. A few kB that CloudFront compresses per request, as it does the HTML.
  "${SYNC[@]}" "$BUILT/embed" "s3://$BUCKET/embed" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.html" --content-type "text/html; charset=utf-8" --delete
  "${SYNC[@]}" "$BUILT/embed" "s3://$BUCKET/embed" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.js" --content-type "text/javascript; charset=utf-8" --delete
  "${SYNC[@]}" "$BUILT/o"  "s3://$BUCKET/o" \
    --cache-control "$REVALIDATE" --content-type "text/html; charset=utf-8" --delete
  # The pages scripts/seo_pages.py builds, one directory each (starlink/, satellites/, iss/, events/, about/, ...;
  # the list is $BUILT/pages-dirs.txt, so a new page is built and shipped by the same change), and share/, one
  # picture per page (scripts/seo_share.py): PNG, long-lived is wrong for a page that can change, so revalidated
  # like the HTML (and kept by the edge like it: every directory in the list is invalidated below). None of
  # these is stored compressed, by the rule at the top: a crawler or an unfurler reads them. HTML at /<dir>/index.html because the origin serves no index documents (scripts/build_seo.py).
  while IFS= read -r dir; do
    [ -n "$dir" ] || continue
    # b200-f6-learn: begin (print) -- print/ holds PDFs beside its page: synced by its own block below
    [ "$dir" = "print" ] && continue
    # b200-f6-learn: end
    # b200-f9-reach: begin -- assets/ and creators/ hold JSON and pictures beside their pages: synced by their own block below
    case "$dir" in assets|creators) continue ;; esac
    # b200-f9-reach: end
    if [ "$dir" = "share" ]; then
      "${SYNC[@]}" "$BUILT/share" "s3://$BUCKET/share" --cache-control "$REVALIDATE" \
        --exclude "*" --include "*.png" --content-type "image/png" --delete
    else
      # events/ also holds the calendar files (scripts/seo_calendar.py, internal #105): sent below as text/calendar, kept out of this sync
      # (and so out of its --delete) by the exclude.
      "${SYNC[@]}" "$BUILT/$dir" "s3://$BUCKET/$dir" --cache-control "$REVALIDATE" \
        --exclude "*.ics" --content-type "text/html; charset=utf-8" --delete
    fi
  done < "$BUILT/pages-dirs.txt"
  # The calendar files of the sky events: one per event page and the feeds a calendar subscribes to. Revalidated like the pages (a
  # subscribing calendar asks again once a day), --delete so an event that leaves the registry leaves the calendar.
  if [ -d "$BUILT/events" ]; then
    "${SYNC[@]}" "$BUILT/events" "s3://$BUCKET/events" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.ics" --content-type "text/calendar; charset=utf-8" --delete
  fi
  # b200-f6-learn: begin (print) -- /print/ (forge #161): its page as HTML and the paper models as PDF, revalidated
  # like the pages (a sheet is remade at every deploy from the maps), --delete so a map that leaves leaves its sheet.
  # Invalidated with the rest of pages-dirs.txt below. A PDF is fetched only when a visitor clicks it.
  if [ -d "$BUILT/print" ]; then
    "${SYNC[@]}" "$BUILT/print" "s3://$BUCKET/print" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.html" --content-type "text/html; charset=utf-8" --delete
    "${SYNC[@]}" "$BUILT/print" "s3://$BUCKET/print" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.pdf" --content-type "application/pdf" --delete
  fi
  # b200-f6-learn: end
  # b200-f9-reach: begin -- /assets/ (forge #165): its page and pack.json, the list a script reads; /creators/ (forge #166): its
  # page and the sample stills. Revalidated like the pages, --delete, invalidated with the rest of pages-dirs.txt below.
  # The models and maps the pack lists are NOT here: they are served from models/ and textures/, where the app loads them.
  for dir in assets creators; do
    [ -d "$BUILT/$dir" ] || continue
    "${SYNC[@]}" "$BUILT/$dir" "s3://$BUCKET/$dir" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.html" --content-type "text/html; charset=utf-8" --delete
    "${SYNC[@]}" "$BUILT/$dir" "s3://$BUCKET/$dir" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.json" --content-type "application/json; charset=utf-8" --delete
    "${SYNC[@]}" "$BUILT/$dir" "s3://$BUCKET/$dir" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.webp" --content-type "image/webp" --delete
  done
  # b200-f9-reach: end
  # THE SOUNDS' INDEXES (2.0.1): audio/cards/<lang>/index.json, the list of heard card clips that
  # ui/wikicard.js reads before it plays one, and audio/moments/<id>/index.json. The audio block above
  # syncs the clips by type and never sent these, so 2.0.0 went live without them (uploaded by hand on
  # 2026-11-08). They are not clips: a new clip is a new line in its index under the same name, so they
  # are stored like the app, here in its block, and each is invalidated by name below. --delete is
  # scoped by the filter, so this sync and the clips' syncs never delete each other's files.
  if [ -d "$SITE/audio" ]; then
    "${SYNC[@]}" "$SITE/audio" "s3://$BUCKET/audio" --cache-control "$REVALIDATE" \
      --exclude "*" --include "*.json" --content-type "application/json; charset=utf-8" --delete
  fi
  # The press page (public #293, scripts/build_press.py): the page, the README's screenshots and
  # the mark as SVG, built beside the object pages and not kept under site/. HTML no-cache like
  # the other pages; the pictures and the SVGs each by their own type, as the textures are.
  "${SYNC[@]}" "$BUILT/press" "s3://$BUCKET/press" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.html" --content-type "text/html; charset=utf-8" --delete
  "${SYNC[@]}" "$BUILT/press" "s3://$BUCKET/press" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.webp" --content-type "image/webp" --delete
  # The social preview is a PNG (assets/social-preview.png, the kit's one non-WebP picture). No sync here named *.png until
  # 2026-11 (internal #474), so every press page pointed at a file that was never uploaded and answered 404.
  "${SYNC[@]}" "$BUILT/press" "s3://$BUCKET/press" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.png" --content-type "image/png" --delete
  "${SYNC[@]}" "$BUILT/press" "s3://$BUCKET/press" --cache-control "$REVALIDATE" \
    --exclude "*" --include "*.svg" --content-type "image/svg+xml" --delete
  # The root files, each with its own type: the CLI guesses from the extension, and a sitemap
  # served as binary/octet-stream is one a crawler may refuse. No-cache like index.html, so a new
  # page is in the sitemap the moment it is deployed. 404.html is what CloudFront answers for a
  # missing path once its error response names it (the maintainer's setting, in the SEO pull request).
  # object-pages.json is the share sheet's map from a record to its page (ui/sharesheet.js). llms.txt and
  # llms-full.txt are what a language model reads (scripts/seo_llms.py), plain text like robots.txt.
  # THE SERVICE WORKER, LAST, AND THE ORDER IS THE POINT (site/sw.js, scripts/stamp_sw.py). The
  # copy uploaded is stamped with this build: the SHA-256 of every file of the app as it is in
  # site/ right now. A browser that reads the new sw.js downloads exactly those files and refuses
  # the install if one does not match, so sw.js goes up after everything it names. No-cache, like
  # index.html: a worker a browser cannot re-read is a release nobody can be moved off. The
  # manifest is no-cache too (a name or an icon list that changed must not wait a month).
  # index.html is uploaded from the build (build_seo.py gives it its hreflang), so the stamp hashes that copy: it goes into the
  # overlay the stamp reads, or is the overlay's one file when nothing was minified.
  if [ ${#OVERLAY[@]} -gt 0 ]; then cp "$BUILT/index.html" "$BUILT/min/index.html"; else mkdir -p "$BUILT/shell" && cp "$BUILT/index.html" "$BUILT/shell/index.html" && OVERLAY=(--overlay "$BUILT/shell"); fi
  python3 "$HERE/stamp_sw.py" --site "$SITE" ${OVERLAY[@]+"${OVERLAY[@]}"} --out "$BUILT/sw.js" || die "scripts/stamp_sw.py failed"
  # WHAT THIS DEPLOY IS (public #291, scripts/build_info.py): build.json at the root says the commit,
  # its time, the time of this build and the worker's stamp just made. It is given nothing about
  # the hosting and holds nothing about it. The datasets' ages are not copied into it: they are at
  # data/v1/index.json already. Stored like the HTML (a browser revalidates, the edge keeps it until
  # the invalidation below, which names it); uploaded just before sw.js, so it never names a build
  # whose files are not up yet. A dry run prints it. An --assets-only deploy leaves the last one:
  # the commit it names is the app's.
  python3 "$HERE/build_info.py" --site "$SITE" ${OVERLAY[@]+"${OVERLAY[@]}"} --sw "$BUILT/sw.js" --out "$BUILT/build.json" || die "scripts/build_info.py failed"
  if [ "$DRY_RUN" = "1" ]; then echo "  build.json would say:"; sed 's/^/    /' "$BUILT/build.json"; fi
  # The IndexNow key file (scripts/indexnow.py): <key>.txt at the root holding the key. The key is
  # public by design and the file is always uploaded; it is how Bing and the others check that we own
  # the site. Asking them to look at changed pages is a separate, opt-in step below.
  KEYFILE="$(python3 "$HERE/indexnow.py" key).txt"
  # The language sitemaps (one per language that has a page this time, $BUILT/lang-dirs.txt); a language that has none any
  # more loses its old one, as its pages left with the empty sync above.
  LANGMAPS=()
  for code in es fr de pt ru uk zh hi he ar; do
    if [ -f "$BUILT/sitemap-pages-$code.xml" ]; then
      LANGMAPS+=("$BUILT/sitemap-pages-$code.xml:application/xml; charset=utf-8")
    elif [ "$DRY_RUN" != "1" ]; then
      aws s3 rm "s3://$BUCKET/sitemap-pages-$code.xml" --region "$REGION" >/dev/null 2>&1 || true
    fi
  done
  for f in "$BUILT/index.html:text/html; charset=utf-8" "$BUILT/404.html:text/html; charset=utf-8" \
           "$BUILT/robots.txt:text/plain; charset=utf-8" "$BUILT/sitemap.xml:application/xml; charset=utf-8" \
           "$BUILT/sitemap-pages.xml:application/xml; charset=utf-8" \
           ${LANGMAPS[@]+"${LANGMAPS[@]}"} \
           "$BUILT/sitemap-images.xml:application/xml; charset=utf-8" \
           "$BUILT/llms.txt:text/plain; charset=utf-8" "$BUILT/llms-full.txt:text/plain; charset=utf-8" \
           "$BUILT/object-pages.json:application/json; charset=utf-8" \
           "$BUILT/$KEYFILE:text/plain; charset=utf-8" \
           "$SITE/manifest.webmanifest:application/manifest+json; charset=utf-8" \
           "$SITE/favicon.ico:image/x-icon" \
           "$BUILT/build.json:application/json; charset=utf-8" \
           "$BUILT/sw.js:text/javascript; charset=utf-8"; do
    path="${f%%:*}"; type="${f#*:}"; name="$(basename "$path")"
    [ -f "$path" ] || die "$name is missing"
    if [ "$DRY_RUN" = "1" ]; then
      echo "  would upload $name ($type)"
    else
      aws s3 cp "$path" "s3://$BUCKET/$name" --region "$REGION" \
        --cache-control "$REVALIDATE" --content-type "$type"
    fi
  done
fi

if [ -n "$DISTRIBUTION" ] && [ "$DRY_RUN" != "1" ]; then
  PATHS=("/" "/index.html" "/js/*" "/css/*" "/vendor/*" "/t/*" "/model/*" "/long-light/*" "/welcome/*" "/lab/*" "/o/*" "/press/*" "/embed/*" "/robots.txt" "/sitemap.xml" "/sitemap-pages.xml" "/sitemap-images.xml" "/llms.txt" "/llms-full.txt" "/404.html" "/object-pages.json" "/manifest.webmanifest" "/favicon.ico" "/build.json" "/sw.js")
  # Every language's folder and sitemap, whether it has pages this time or lost them (scripts/seo_i18n.py).
  for code in es fr de pt ru uk zh hi he ar; do PATHS+=("/$code/*" "/sitemap-pages-$code.xml"); done
  # The gzip copies keep their names too.
  [ "$PRECOMPRESS" = "1" ] && PATHS+=("/_gz/*")
  # The pages seo_pages.py built, each by its directory, and the pictures (share/) with them: all of
  # them are stored for the edge to keep, so each is named here. The IndexNow key file too.
  if [ -f "${BUILT:-/nonexistent}/pages-dirs.txt" ]; then
    while IFS= read -r dir; do [ -n "$dir" ] && PATHS+=("/$dir/*"); done < "$BUILT/pages-dirs.txt"
  fi
  [ -n "${KEYFILE:-}" ] && PATHS+=("/$KEYFILE")
  # The sounds' indexes, by name (not "/audio/*": the clips are long-lived and keep their edge copies).
  if [ -d "$SITE/audio" ]; then
    while IFS= read -r f; do PATHS+=("/audio/${f#"$SITE/audio/"}"); done < <(find "$SITE/audio" -name "*.json" | sort)
  fi
  if [ "$WHAT" != "app" ]; then
    # The data files were just pushed and keep their names: expire the edge copies now.
    PATHS+=("/data/*")
    echo "==> invalidating the app and the data (textures and models keep their cache)"
  else
    echo "==> invalidating the app (assets keep their cache)"
  fi
  # CloudFront allows 15 wildcard paths in progress at once, and the list above is longer than that
  # once the growth pages are in it (a deploy on 2026-10-09 was answered TooManyInvalidationsInProgress).
  # So the whole list is kept above as the record of what must be refreshed, and when it holds more
  # than 14 wildcards one path stands for all of them: "/*" counts as a single wildcard.
  SEND=("${PATHS[@]}")
  WILD=0; for p in "${PATHS[@]}"; do case "$p" in *\**) WILD=$((WILD + 1)) ;; esac; done
  [ "$WILD" -gt 14 ] && SEND=("/*")
  INVALIDATION=$(aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION" \
    --paths "${SEND[@]}" \
    --output text --query 'Invalidation.Id')
  echo "    $INVALIDATION"
  if [ "$EDGE_CACHE" = "1" ] && [ "$WHAT" != "assets" ]; then
    # The edge holds the last build for a year unless this invalidation lands, so it is waited for
    # and then CHECKED: the page and the entry module, asked of the edge, must carry the ETag of
    # the bytes just uploaded (S3's ETag for these is the MD5 of the object; CloudFront passes it
    # on, weak when it compressed the body itself). Asked for as a browser asks, with Brotli, so
    # the answer is the object at this path and not its gzip copy under _gz/.
    echo "==> waiting for the invalidation to complete"
    aws cloudfront wait invalidation-completed --distribution-id "$DISTRIBUTION" --id "$INVALIDATION"
    DOMAIN=$(aws cloudfront get-distribution --id "$DISTRIBUTION" --query 'Distribution.DomainName' --output text)
    edge_check() {
      local path="$1" file="$2" want got
      want=$(python3 -c 'import hashlib,sys; print(hashlib.md5(open(sys.argv[1],"rb").read()).hexdigest())' "$file")
      got=$(curl -sI --max-time 30 -H 'Accept-Encoding: br' "https://$DOMAIN/$path" | tr -d '\r' | awk 'tolower($1)=="etag:"{print $2}' | sed -e 's/^W\///' -e 's/"//g')
      [ "$want" = "$got" ] || die "the edge answers $path with ETag '$got', and the file just uploaded is '$want': the old build is still being served. Run the invalidation again: aws cloudfront create-invalidation --distribution-id $DISTRIBUTION --paths '/*'"
      echo "    the edge serves the new $path"
    }
    edge_check index.html "$BUILT/index.html"
    edge_check js/main.js "$APP/js/main.js"
  fi
  if [ "$WHAT" != "app" ]; then
    echo "    NOTE: textures, models, images, og and audio were uploaded but NOT invalidated --"
    echo "    their names are not content-hashed, so nothing expires them early. If you changed one, run:"
    echo "      aws cloudfront create-invalidation --distribution-id $DISTRIBUTION \\"
    echo "        --paths '/textures/*' '/models/*' '/images/*' '/og/*' '/audio/*'"
  fi
fi

# THE MODELS CATALOG (models.spaceradar.ai, built in the internal repository's models/). After a deploy of the app
# that got this far, the catalog of the models this project made (scripts/models_catalog.py: registry/models.yaml,
# the .glb files, git's dates) goes to the models site's bucket as data/models-catalog.json, and that put rebuilds
# every page of the site there. So a new model row reaches models.spaceradar.ai on the next deploy of this site with no
# page work (stored max-age=0: the renderer reads it, nobody else). Only when the bucket exists and this profile may see it (head-bucket); a failure is a warning and never
# fails the deploy, which has already succeeded. MODELS_BUCKET= (empty) turns it off.
MODELS_BUCKET="${MODELS_BUCKET-space-radar-models-lifehub}"
MODELS_REGION="${MODELS_REGION:-eu-north-1}"
if [ "$WHAT" != "assets" ] && [ -n "$MODELS_BUCKET" ]; then
  if [ "$DRY_RUN" = "1" ]; then
    python3 "$HERE/models_catalog.py" --out "$BUILT/models-catalog.json" >/dev/null \
      && echo "  would upload models-catalog.json to s3://$MODELS_BUCKET/data/ (if the bucket exists)" \
      || echo "warning: scripts/models_catalog.py failed; the models site would not be told" >&2
  elif aws s3api head-bucket --bucket "$MODELS_BUCKET" --region "$MODELS_REGION" >/dev/null 2>&1; then
    echo "==> the models catalog -> s3://$MODELS_BUCKET/data/models-catalog.json"
    if python3 "$HERE/models_catalog.py" --out "$BUILT/models-catalog.json"; then
      aws s3 cp "$BUILT/models-catalog.json" "s3://$MODELS_BUCKET/data/models-catalog.json" --region "$MODELS_REGION" \
        --content-type "application/json; charset=utf-8" --cache-control "max-age=0" \
        || echo "warning: could not upload the models catalog; models.spaceradar.ai keeps the last one" >&2
    else
      echo "warning: scripts/models_catalog.py failed; models.spaceradar.ai keeps the last catalog" >&2
    fi
  else
    echo "    (no models bucket $MODELS_BUCKET reachable with this profile: the models catalog was not sent)"
  fi
fi

# INDEXNOW=1 ./scripts/deploy.sh ...  asks Bing, Yandex and the other IndexNow engines to look at the pages
# whose lastmod changed (or that are new) since the sitemap that was live before this deploy. Off by
# default. It runs last, after everything is uploaded AND after the invalidation below has completed
# (the edge keeps the pages between deploys now, and an engine that came at once would be handed the
# old one), and whatever happens it never fails the deploy.
if [ "$WHAT" != "assets" ] && [ "${INDEXNOW:-}" = "1" ]; then
  if [ "$DRY_RUN" = "1" ]; then
    echo "  would ping IndexNow for the pages that changed (INDEXNOW=1)"
  else
    echo "==> IndexNow: the pages that changed"
    python3 "$HERE/indexnow.py" ping "$BUILT/live-sitemap.xml" "$BUILT/sitemap-pages.xml" \
      || echo "warning: the IndexNow ping failed; the deploy is not affected" >&2
  fi
fi

echo "==> done"
if [ -n "$DISTRIBUTION" ]; then
  DOMAIN=$(aws cloudfront get-distribution --id "$DISTRIBUTION" \
    --query 'Distribution.DomainName' --output text 2>/dev/null || true)
  [ -n "$DOMAIN" ] && echo "    https://$DOMAIN"
else
  echo "    No --distribution given, so nothing was invalidated."
  echo "    The bucket is private by design: it is readable only through CloudFront."
fi
