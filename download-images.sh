#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p assets
fetch() {
  local file="$1" url="$2"
  if [[ -s "$file" ]]; then printf 'Already present: %s\n' "$file"; return; fi
  curl --fail --location --retry 2 --connect-timeout 20 --output "$file.part" "$url"
  if ! file "$file.part" | grep -qi 'JPEG image'; then rm -f "$file.part"; echo "Not a JPEG: $url" >&2; return 1; fi
  mv "$file.part" "$file"
}
base=https://cdn.esawebb.org/archives/images
fetch assets/cliffs.jpg "$base/publicationjpg/weic2205a.jpg"
fetch assets/pillars.jpg "$base/publicationjpg/weic2216b.jpg"
fetch assets/deep.jpg "$base/publicationjpg/weic2209a.jpg"
if [[ "${1:-}" != '--standard' ]]; then
  fetch assets/cliffs-original.jpg "$base/large/weic2205a.jpg"
  fetch assets/pillars-original.jpg "$base/large/weic2216b.jpg"
fi
printf '\nDone. Open AXIOM and choose Settings → Photography quality → Original resolution.\n'
