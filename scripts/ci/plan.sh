#!/usr/bin/env bash
# Decides what this run is about, once, so every later job works on the same commit.
# sha  = the newest commit on main. Never an older one, so a slow run can't put an old version back.
# go   = false when the live site already shows that commit
# code = false when only data files changed since the live commit (the Safari and Firefox checks are skipped then)
set -euo pipefail
sha=$(git rev-parse HEAD); live=$(curl -fsS --max-time 30 "${SITE}build.json?t=$RANDOM" 2>/dev/null | sed -n 's/.*"commit":"\([0-9a-f]\{40\}\)".*/\1/p' || true)
go=true; code=true
if [ -n "$live" ] && git cat-file -e "$live^{commit}" 2>/dev/null; then
  [ "$live" = "$sha" ] && go=false
  git diff --quiet "$live" "$sha" -- . ':!data' ':!docs' && code=false
fi
[ "${FORCE:-}" = "true" ] && { go=true; code=true; }
echo "sha=$sha" >> "$GITHUB_OUTPUT"; echo "go=$go" >> "$GITHUB_OUTPUT"; echo "code=$code" >> "$GITHUB_OUTPUT"
echo "::notice title=Plan::live ${live:0:7} → main ${sha:0:7} | deploy: $go | code changed: $code"
