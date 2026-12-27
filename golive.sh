#!/bin/bash
# Run once, when the DNS of rajashyamala.org points to GitHub Pages.
# Removes noindex from the pages, adds CNAME, pushes. Nothing else.
set -e
cd "$(dirname "$0")"
find . -name '*.html' ! -name 404.html ! -path './.git/*' -exec sed -i 's#<meta name="robots" content="noindex[^"]*">##' {} +
echo rajashyamala.org > CNAME
git add -A
git commit -m "Go live at rajashyamala.org"
git push
