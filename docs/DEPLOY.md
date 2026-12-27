# Review, packaging and deployment from macOS

The V4.3.1 maintenance candidate targets the published OPEN 4.3.0 source. Preserve the previous release and tag. Use Git, Node 22, Python 3.10+ and optionally GitHub CLI. This procedure uses an isolated worktree instead of replacing your original AXIOM checkout or its untracked examples and tests.

## 1. Apply the reviewed maintenance patch

Save the maintenance patch in Downloads. If the worktree or branch already exists, stop and inspect it rather than overwriting it.

```bash
(
set -eu
repo="$HOME/DataScience/AXIOM"
target="$HOME/DataScience/AXIOM-431-review"
patch="$HOME/Downloads/AXIOM-v4.3.1-maintenance.patch"
test -f "$patch"
git -C "$repo" remote -v
git -C "$repo" fetch origin --tags
test ! -e "$target"
git -C "$repo" worktree add -b release/open-431 "$target" origin/main
cd "$target"
git apply --check "$patch"
git apply "$patch"
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
python3 scripts/build.py
python3 scripts/check.py
git status --short
git diff --stat
open index.html
)
```

Review and run the [browser scenarios](TESTING.md). Verify the origin before pushing. Confirm open [provenance and security questions](PROVENANCE.md) before publication. The old local checkout does not need to be merged or reset.

## 2. Commit and open a pull request

From the review worktree, inspect the exact changed files. Stage only intended patch files and regenerated HTML. Do not include credentials, downloads, unrelated exports or local backups. Use GitHub Desktop or these commands after reviewing status.

```bash
cd "$HOME/DataScience/AXIOM-431-review"
git diff --check
git add -- .github/workflows/ci.yml CHANGELOG.md CITATION.cff README.md THIRD_PARTY_NOTICES.md assets/CREDITS.md docs/DEPLOY.md docs/RELEASE.md docs/PROVENANCE.md docs/compiler43/Lodash.txt scripts/check.py scripts/package.py src/curriculum-ui.js src/lessons.js src/navigation.js src/open.js src/page.html src/style.css tests/open-browser.js tests/package_policy.py index.html
git diff --cached --stat
git commit -m "V4.3.1 OPEN - attribution, provenance and release packaging"
git push -u origin release/open-431
gh pr create --base main --head release/open-431 --title "AXIOM V4.3.1 OPEN Maintenance" --body-file docs/RELEASE.md
```

CI should run on the PR. Review its reports and unresolved issues before merging. Do not claim an independent runtime security audit.

## 3. Verify deployment and create release assets

After review and merge, fetch the merged main into a separate clean checkout. Confirm Pages has deployed that exact commit. Verify its index.html against the live page. Then package the committed tree.

```bash
python3 scripts/check.py
python3 scripts/package.py
(cd dist && shasum -a 256 -c SHA256SUMS.txt)
```

Tag v4.3.1 only after approval, checks and deployment verification. Publish the actual tag-generated artifacts. Do not retag or delete v4.3.0+open. The source archive intentionally excludes optional original-resolution images and unrelated legacy assets; the embedded images still work offline.

## 4. Rollback

If a merged change causes a regression, open a revert PR for that change, verify CI and Pages, and retain previous release assets. Do not force-push or reset the old checkout. Back up learning progress before changing site origin or file path.
