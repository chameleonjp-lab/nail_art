#!/usr/bin/env bash
# Run the source tests from any directory. Build node-only tests under the
# checkout so the native canvas package can be resolved from node_modules.
set -euo pipefail
cd "$(dirname "$0")/.."
build=$(mktemp -d ./.test-XXXXXXXX)
trap 'rm -rf -- "$build"' EXIT
esbuild=$(node -p "require.resolve('esbuild/bin/esbuild')")
"$esbuild" tests/{all,adversarial,optics,drill,models,tool-detail}.mjs --platform=node --format=esm --bundle --external:@napi-rs/canvas --outdir="$build" --out-extension:.js=.mjs
for file in tests/{designs,works,care,media,service,technique,verify,transfer,structure,clearance,aftercare,pose-check}.mjs "$build"/{adversarial,drill,models,optics,tool-detail,all}.mjs; do
  echo "$file"
  if [[ "$file" == "$build/all.mjs" && "${1:-}" == "--report" ]]; then
    node --max-old-space-size=256 "$file" --report
  else
    node --max-old-space-size=256 "$file"
  fi
done
echo "Passed 18 suites"
