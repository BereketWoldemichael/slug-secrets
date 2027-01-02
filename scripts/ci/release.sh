#!/usr/bin/env bash
# The only way new code gets to main: npm run release
# 1. Every check on this computer. 2. Every check on GitHub, on a branch the site never uses. 3. Only then main moves, to that same commit. 4. Wait for the live site to show it.
set -euo pipefail
cd "$(dirname "$0")/../.."
git fetch -q origin; git merge-base --is-ancestor origin/main HEAD || { echo "main has newer commits. Merge origin/main first."; exit 1; }
[ "${SKIP_PREFLIGHT:-}" = "$(git rev-parse HEAD)" ] || npm run --silent preflight
sha=$(git rev-parse HEAD); git push -q -f origin "$sha:refs/heads/candidate"
find_run() { for _ in $(seq 40); do id=$(gh run list --workflow "$1" --commit "$sha" --limit 1 --json databaseId --jq '.[0].databaseId // empty' 2>/dev/null || true); [ -n "$id" ] && { echo "$id"; return; }; sleep 3; done; echo "GitHub never started $1" >&2; exit 1; }
id=$(find_run release-check.yml); echo "Release check $id"; gh run watch "$id" --exit-status --interval 15 > /dev/null || { gh run view "$id" --log-failed | grep '##\[error\]' | head; echo "Not released. main and the site are untouched."; exit 1; }
RELEASE_SHA=$sha git push -q origin "$sha:main"
id=$(find_run deploy.yml); echo "Deploy $id"; gh run watch "$id" --exit-status --interval 15 > /dev/null; gh run view "$id" --json conclusion,headSha --jq '"\(.conclusion) \(.headSha)"'
echo "Released $sha. Now open build.json on the live site yourself."
