#!/bin/zsh
set -e
cd -- "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null; then
  echo "Install Node.js 24.10 or later to use Teamroom."
  exit 1
fi
node scripts/build.mjs
exec node server.mjs --open
