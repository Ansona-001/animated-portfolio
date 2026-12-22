#!/usr/bin/env bash
# Build the site and publish it to the Contabo VPS. Run from the project root (Git Bash): bash deploy/deploy.sh
# Needs ssh access to the server as a user that can write /var/www/portfolio-ansonaa. Uses tar over ssh, because
# Git Bash has no rsync; the server does the atomic-ish swap with rsync so stale files are removed.
set -euo pipefail

HOST="${DEPLOY_HOST:-185.182.185.48}"
USER_NAME="${DEPLOY_USER:-ubuntu}"
SITE_DIR=/var/www/portfolio-ansonaa

npm ci
npm run build
test -s dist/index.html

tar -C dist -cf - . | ssh "$USER_NAME@$HOST" "
  set -euo pipefail
  stage=\$(mktemp -d)
  trap 'rm -rf \"\$stage\"' EXIT
  tar -xf - -C \"\$stage\"
  test -s \"\$stage/index.html\"
  rsync -a --delete --chmod=D755,F644 \"\$stage/\" $SITE_DIR/
"
echo "Deployed to https://portfolio.ansonaa.com"
