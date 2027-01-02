#!/bin/zsh
set -e
cd -- "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null || ! node -e 'const [major,minor]=process.versions.node.split(".").map(Number);process.exit(Number(major<24 || major===24 && minor<10))'; then
  echo "Install Node.js 24.10 or later to open Teamroom."
  exit 1
fi
if [[ ! -d node_modules/jose || ! -d node_modules/typescript ]]; then
  npm ci --ignore-scripts --no-audit
fi
node scripts/build.mjs
exec node service.mjs --open
