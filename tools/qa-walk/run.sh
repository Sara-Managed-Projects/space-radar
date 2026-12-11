#!/usr/bin/env bash
# QA walk (11 Dec 2026, never merged): every URL of urls.txt in this shard, through tools/cdp.mjs, one at a time.
set -uo pipefail
W="$1"; H="$2"; SHARD="$3"; OF="$4"; MOB="${5:-}"
mkdir -p out
i=0
while read -r url; do
  [ -z "$url" ] && continue
  if [ $((i % OF)) -eq "$SHARD" ]; then
    slug=$(echo "$url" | sed -E 's#https://##; s#[/?=&.]+#_#g; s#_+$##')
    dir="out/${slug}-${W}"
    mkdir -p "$dir"
    timeout 90 node tools/cdp.mjs "$url" tools/qa-walk/probe.js --width="$W" --height="$H" $MOB --block=celestrak.org --shot-dir="$dir" > "$dir/result.json" 2> "$dir/stderr.txt" || echo "{\"url\":\"$url\",\"failed\":true}" > "$dir/result.json"
    echo "$(date +%T) $url $(wc -c < "$dir/result.json")"
  fi
  i=$((i + 1))
done < tools/qa-walk/urls.txt
