#!/usr/bin/env bash
# Checks the links between the site's own pages, including their #anchors. Links to other sites aren't checked.
#
# Usage: ./check-links.sh [site]
#   site: the already built site to check. By default, it is built with the jekyll image (see CLAUDE.md).
set -euo pipefail
cd "$(dirname "$0")"

if [ $# -gt 0 ]; then
    site=$(realpath "$1")
else
    site=$(mktemp -d)
    trap 'rm -rf "$site"' EXIT
    docker run --rm --user "$(id -u):$(id -g)" -v "$PWD:/jekyll:ro" -v "$site:/site" jekyll \
        jekyll build --quiet --disable-disk-cache --destination /site
fi

# The feed and the sitemap contain absolute URLs
docker run --rm -v "$site:/site:ro" lycheeverse/lychee:0.24.2 \
    --offline --include-fragments --no-progress \
    --root-dir /site --fallback-extensions html --index-files index.html \
    --remap 'https://sprinters.sh/ file:///site/' \
    '/site/**/*.html' /site/feed.xml /site/sitemap.xml
