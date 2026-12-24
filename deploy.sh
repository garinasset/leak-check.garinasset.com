#!/bin/bash

set -e

hostname

APP_NAME="${APP_NAME:-$(basename "$(cd "$(dirname "$0")" && pwd)")}"
if [[ ! "$APP_NAME" =~ ^[a-zA-Z0-9][a-zA-Z0-9._-]*$ ]]; then
  echo "Invalid application name: $APP_NAME" >&2
  exit 1
fi

# 加载 nvm
export NVM_DIR="$HOME/.nvm"
if [ ! -s "$NVM_DIR/nvm.sh" ]; then
  echo "NVM is not installed: $NVM_DIR/nvm.sh" >&2
  exit 1
fi
. "$NVM_DIR/nvm.sh"

APP_DIR="/home/deploy/$APP_NAME"

cd "$APP_DIR"
nvm use

echo "==> Node: $(node -v)"
echo "==> npm: $(npm -v)"
echo "==> Node path: $(command -v node)"
echo "==> npm path: $(command -v npm)"

if [ -n "${NEXT_DEPLOYMENT_ID:-}" ]; then
  echo "NEXT_DEPLOYMENT_ID must be unset so the Build ID can use Git SHA" >&2
  exit 1
fi
export GIT_HASH
GIT_HASH="$(git rev-parse --verify HEAD)"
echo "==> Git SHA: $GIT_HASH"

echo "==> Install dependencies"
npm ci

echo "==> Build"
npm run build
if [ "$(cat .next/BUILD_ID)" != "$GIT_HASH" ]; then
  echo "Next.js Build ID does not match Git SHA" >&2
  exit 1
fi

echo "==> Start or reload PM2"
pm2 startOrReload ecosystem.config.js --only "$APP_NAME" --update-env
pm2 save

echo "==> Deployment completed"