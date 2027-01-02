#!/usr/bin/env bash
# Runs every test with the clock set ahead, so a test that will break in March breaks today instead. Needs faketime (apt install faketime, brew install libfaketime).
# The robots test is left out: it uses real files, whose times don't travel.
cd "$(dirname "$0")/../.."; bad=0
for d in ${DATES:-2027-01-18T21 2027-02-20T10 2027-03-24T12 2027-06-15T09}; do echo "## $d"; faketime "${d/T/ }:00:00" node --test --test-reporter=spec --test-skip-pattern="two robots" tests/*.test.mjs > /tmp/dates.log 2>&1 || { bad=1; grep -E '^✖' /tmp/dates.log | sort -u; }; done; exit $bad
