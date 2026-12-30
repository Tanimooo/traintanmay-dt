#!/usr/bin/env bash
# scripts/render.sh m01 [m02 ...]  : voice, build, both layout gates, then MP4 into out/
set -euo pipefail; cd "$(dirname "$0")/.."
HS=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
[ -x "$HS" ] && export PRODUCER_HEADLESS_SHELL_PATH="$HS"
mkdir -p out
for id in "$@"; do
  node scripts/build.mjs "$id"
  node scripts/gate.mjs "$id" --no-shots --dense --final
  node scripts/playcheck.mjs "$id" --final
  npx hyperframes check "runs/final/$id" --no-contrast --json > "runs/final/$id/check.json" 2>"runs/final/$id/check.log" || { echo "$id: hyperframes check failed"; exit 1; }
  npx hyperframes render "runs/final/$id" -o "runs/final/$id/raw.mp4" -f 30 -w "${WORKERS:-4}" -q standard --crf 24 --keyframe-interval 10 2>&1 | grep -E "rendered in|static-dedup|rror" || true
  ffmpeg -y -v error -i "runs/final/$id/raw.mp4" -c:v copy -video_track_timescale 30000 -c:a aac -b:a 80k -ar 48000 -ac 2 -movflags +faststart "out/$id.mp4" && rm "runs/final/$id/raw.mp4"
  cp "runs/final/$id/captions.srt" "out/$id.srt"
  node scripts/verify.mjs "$id"
  node scripts/glitch.mjs "$id" --final --mp4
done
