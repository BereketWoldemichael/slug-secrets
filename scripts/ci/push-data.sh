#!/usr/bin/env bash
# Saves files a robot made and pushes them, even when another robot pushed a moment earlier.
# Our new copy of those files wins, everything else comes from main. That's the fix for the merge conflict that failed the live sync on December 30, 2026.
# usage: scripts/ci/push-data.sh "message" path [path...]
set -euo pipefail
main() { # in a function, so git changing this file halfway can't confuse bash
msg=$1; shift
git config user.name "slug-secrets-bot"; git config user.email "actions@users.noreply.github.com"
keep=$(mktemp -d); list=() # only the files this run changed, so it can't bring back an old copy of someone else's
while IFS= read -r p; do if [ -f "$p" ]; then mkdir -p "$keep/$(dirname "$p")"; cp "$p" "$keep/$p"; list+=("$p"); fi; done < <({ git diff --name-only HEAD -- "$@"; git ls-files --others --exclude-standard -- "$@"; } | sort -u)
[ ${#list[@]} -gt 0 ] || { echo "nothing to save"; exit 0; }
for try in 1 2 3 4 5; do
  git fetch -q origin main; git checkout -q -f -B robot-save origin/main
  for p in "${list[@]}"; do mkdir -p "$(dirname "$p")"; cp "$keep/$p" "$p"; done
  git add -- "${list[@]}"; git diff --cached --quiet && { echo "no change"; exit 0; }
  git commit -qm "$msg"
  git push -q origin HEAD:main && { echo "saved: $msg"; exit 0; }
  echo "someone pushed first, trying again ($try)"; sleep $((try * 3))
done
echo "::error::could not save after five tries"; exit 1
}
main "$@"
