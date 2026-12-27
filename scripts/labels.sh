#!/bin/bash
# Optional maintainer action. Existing labels are preserved.
set -eu
repo=VIKNESHRAJD/AXIOM
existing="$(gh label list --repo "$repo" --limit 500 --json name --jq '.[].name')"
while IFS='|' read -r name color purpose; do
  if ! printf '%s\n' "$existing" | grep -Fqx "$name"; then
    gh label create "$name" --color "$color" --description "$purpose" --repo "$repo"
  fi
done <<'LABELS'
good first issue|7057ff|Small task with a reproducer and acceptance check
help wanted|008672|Maintainer invites outside help
bug|d73a4a|Incorrect behavior
enhancement|a2eeef|New learning capability
documentation|0075ca|Guides, examples or explanations
accessibility|6029ab|Keyboard, assistive technology or contrast
performance|e99695|Reproducible latency or resource concerns
testing|1352ad|Coverage and regression checks
educational-content|26b87b|Lesson accuracy and pedagogy
mathematics|0e8a16|Numerical methods and formulas
user-interface|df75cf|Visual layout and interaction
compatibility|f9d0c4|Browser or device specific behavior
LABELS
