#!/usr/bin/env bash
# Build command for Cloudflare Pages: bash scripts/cf_build.sh  (output directory: dist)
# Pulls the latest docs, images, blueprints, notices and live demo from Sived80/vedetta (read-only),
# then builds the static site. SITE_URL comes from the Pages environment variables.
set -euo pipefail

SRC_REPO="https://github.com/Sived80/vedetta.git"
SITE_URL="${SITE_URL:-https://vedetta-site.pages.dev}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

git clone --depth 1 --branch main "$SRC_REPO" "$WORK/vedetta"
git clone --depth 1 --branch gh-pages "$SRC_REPO" "$WORK/demo" || echo "gh-pages not found: keeping the bundled demo"

DEMO_ARG=()
if [ -f "$WORK/demo/index.html" ]; then DEMO_ARG=(--demo-file "$WORK/demo/index.html"); fi
python3 scripts/sync_docs.py --from-dir "$WORK/vedetta" "${DEMO_ARG[@]}"

SITE_URL="$SITE_URL" BASE_PATH=/ npm run build

# robots.txt and llms.txt carry absolute links: point them at this site.
sed -i "s#https://sived80.github.io/vedetta/#${SITE_URL%/}/#g" dist/robots.txt dist/llms.txt
echo "Built from Sived80/vedetta@$(git -C "$WORK/vedetta" rev-parse --short HEAD) for $SITE_URL"
