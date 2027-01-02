#!/usr/bin/env bash
# Installs one browser for the checks. GitHub's package mirror sometimes stalls for minutes, so each try gets a limit and there are three.
# This only retries the download. The checks themselves are never retried.
for i in 1 2 3; do timeout 200 npx playwright-core install --with-deps "$1" && exit 0; echo "::warning title=Browser download::try $i stalled or failed"; sudo pkill apt-get 2>/dev/null; sudo dpkg --configure -a 2>/dev/null; sleep 5; done; echo "::error title=Browser download::GitHub could not download $1. Not an app problem. Run it again."; exit 1
