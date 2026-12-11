#!/usr/bin/env bash
# MarsVale listing shots (never merged): one render at a time, each capped.
set -uo pipefail
W="$1"; H="$2"; DPR="$3"; MOB="${4:-}"
mkdir -p out
for job in "live|https://marsvale.spaceradar.ai/" "film|https://marsvale.spaceradar.ai/?render=1"; do
  name=${job%%|*}; url=${job#*|}
  [ -n "$MOB" ] && [ "$name" = film ] && continue
  dir="out/${name}-${W}"; mkdir -p "$dir"
  timeout 2700 node tools/cdp.mjs "$url" "tools/mv-shots/${name}.js" --width="$W" --height="$H" --dpr="$DPR" $MOB --shot-dir="$dir" > "$dir/result.json" 2> "$dir/stderr.txt" || echo "{\"failed\":true}" >> "$dir/result.json"
  echo "$(date +%T) $name $W $(ls "$dir" | wc -l) files"
done
