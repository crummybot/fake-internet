#!/bin/bash
# Fake Internet — build & deploy to gh-pages
set -e

cd "$(dirname "$0")/.."

echo "Building all sites..."
npm run build
node scripts/normalize-dist.js

echo "Deploying to gh-pages (git subtree push)..."
git subtree push --prefix dist origin gh-pages

echo ""
echo "Deployed. Visit https://crummybot.github.io/fake-internet/"
echo "(Allow ~1 minute for GitHub Pages to update)"
