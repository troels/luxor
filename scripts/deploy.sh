#!/usr/bin/env bash
set -euo pipefail

REMOTE_URL="$(git remote get-url origin)"

rm -rf dist/.git
git -C dist init -b gh-pages
git -C dist add -A
git -C dist commit -m "Deploy static bundle to GitHub Pages"
git -C dist push -f "$REMOTE_URL" gh-pages
rm -rf dist/.git
