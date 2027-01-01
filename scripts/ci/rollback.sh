#!/usr/bin/env bash
# Makes one new commit whose files match an older version. Live data, docs and workflows stay as they are. Nothing is pushed here.
# usage: scripts/ci/rollback.sh last-good
set -euo pipefail
V=${1:?which version?}; git rev-parse -q --verify "$V^{commit}" >/dev/null || V="origin/$V"; to=$(git rev-parse --verify "$V^{commit}")
git cat-file -e "$to:scripts/build.mjs" 2>/dev/null || { echo "::error::$V is from before January 1, 2027 and can't go through today's checks. Pick a newer one."; exit 1; }
git config user.name "slug-secrets-bot"; git config user.email "actions@users.noreply.github.com"
comm -23 <(git ls-files | grep -vE '^(data|docs|\.github)/' | sort) <(git ls-tree -r --name-only "$to" | sort) | xargs -r -d '\n' git rm -q --
git checkout "$to" -- . ':!data' ':!docs' ':!.github'
git diff --cached --quiet && echo "Main already matches $V" || git commit -qm "Roll back to $V (${to:0:7})"
git diff --quiet "$to" HEAD -- . ':!data' ':!docs' ':!.github' && echo "Files match $V (${to:0:7})"
