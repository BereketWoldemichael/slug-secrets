#!/usr/bin/env bash
# The same checks GitHub runs, on this machine. Run it before every push: npm run preflight
# It uses a clean copy of what's committed, so files you forgot to add are caught here and not in an email.
# Put Node 24 first on the PATH (see .nvmrc). Set CHROME_PATH if Google Chrome isn't installed.
set -euo pipefail
cd "$(dirname "$0")/../.."
here=$PWD; want=$(cat .nvmrc); got=$(node -p 'process.versions.node.split(".")[0]')
[ "$want" = "$got" ] || { echo "GitHub uses Node $want, this is Node $got"; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Commit first: GitHub only sees what's committed"; git status --short; exit 1; }
d=$(mktemp -d); trap 'kill ${srv:-} 2>/dev/null || true; rm -rf "$d"' EXIT
git clone -q --shared . "$d/repo"; cd "$d/repo"; git checkout -q "$(git -C "$here" rev-parse HEAD)"
npm ci --silent; npm test; npm run validate; npm run build
node scripts/serve-build.mjs _site 4199 & srv=$!; sleep 1
SITE=http://127.0.0.1:4199/slug-secrets/ EXPECT_SHA=$(git rev-parse HEAD) node scripts/live-check.mjs
ONLY=Chrome SITE=http://127.0.0.1:4199/slug-secrets/ node scripts/browser-check.mjs # the same taps GitHub makes in Safari and Firefox
echo "Preflight passed for $(git rev-parse --short HEAD)"
