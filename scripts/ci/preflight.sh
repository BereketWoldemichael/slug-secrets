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
S=http://127.0.0.1:4199/slug-secrets/; ONLY=Chrome SITE=$S node scripts/browser-check.mjs
# Safari's engine and Firefox, the same taps GitHub makes. How to get them: scripts/webdriver-page.mjs
if [ -n "${LOCAL_WEBKIT:-}" ]; then for n in iPhone iPad Mac; do ONLY=$n SITE=$S node scripts/browser-check.mjs; done; else echo "WARNING: Safari's engine was not checked here. Set LOCAL_WEBKIT."; fi
if [ -n "${LOCAL_FIREFOX:-}" ]; then ONLY=Firefox SITE=$S node scripts/browser-check.mjs; else echo "WARNING: Firefox was not checked here. Set LOCAL_FIREFOX."; fi
echo "Preflight passed for $(git rev-parse --short HEAD)"
