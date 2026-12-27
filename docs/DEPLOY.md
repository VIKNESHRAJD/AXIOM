# Install, review and release from macOS

The archive targets the public main branch observed at c1697b7. Use a separate worktree to keep your original checkout and untracked examples intact. Do not run legacy install.sh. No credentials belong in this project. You need Git, Node 22 or 24, Python 3.10+ and GitHub CLI for the optional publishing steps. With Homebrew, install any missing tools with brew install node@22 python@3.12 gh and add the keg to your shell PATH if prompted. Authenticate using gh auth login, then gh auth status.

## 1. Check the downloads

Place the ZIP, HTML and SHA256SUMS.txt together in a new directory named AXIOM-OPEN under Downloads. Do not replace a previous COMPILER HTML download. The checksums detect accidental changes when the checksum list is trusted.

```bash
(
set -eu
cd "$HOME/Downloads/AXIOM-OPEN"
shasum -a 256 -c SHA256SUMS.txt
repo="$HOME/DataScience/AXIOM"
git -C "$repo" status --short --branch
git -C "$repo" remote -v
git -C "$repo" fetch origin --tags
git -C "$repo" log -1 --oneline origin/main
test "$(git -C "$repo" rev-parse origin/main)" = c1697b7aaadfd6c34ac40fb1da9d3f694f19f1ae || {
  echo "Remote moved. Compare the newer changes before importing."
  exit 1
}
target="$HOME/DataScience/AXIOM-OPEN-review"
test ! -e "$target"
tmp="$(mktemp -d)"
unzip -q AXIOM-V4.3.0-OPEN.zip -d "$tmp"
src="$tmp/AXIOM-V4.3.0-OPEN"
cmp AXIOM-V4.3.0.html "$src/index.html"
git -C "$repo" worktree add -b release/open-430 "$target" origin/main
cd "$target"
rsync -a --exclude='.git/' "$src/" ./
python3 scripts/check.py
git status --short
git diff --stat
open index.html
)
```

The copy overlays a newly created, clean worktree only. If the guard stops, keep the downloaded source separate, inspect git log and compare changes manually. Never force a reset. Confirm the origin is VIKNESHRAJD/AXIOM before publishing. Review the [audit](AUDIT.md), notices, source and screenshots. Confirm rights and resolve provenance questions. Run [browser tests](TESTING.md). Check repository Settings → Pages uses GitHub Actions before replacing the workflow.

## 2. Stage and inspect

```bash
(
set -eu
cd "$HOME/DataScience/AXIOM-OPEN-review"
test "$(git branch --show-current)" = release/open-430
git add -- .github .editorconfig .gitattributes .gitignore assets src scripts tests examples docs \
 index.html README.md CHANGELOG.md LICENSE THIRD_PARTY_NOTICES.md CONTRIBUTING.md \
 CODE_OF_CONDUCT.md SECURITY.md SUPPORT.md GOVERNANCE.md ROADMAP.md CITATION.cff download-images.sh
git diff --cached --stat
git diff --cached --name-only
git diff --cached -- .github LICENSE SECURITY.md
)
```

Use git restore --staged -- path/to/file to unstage any unintended file without deleting it. Do not proceed if secrets, progress exports, unrelated changes or unverified licensing remain.

## 3. Commit, push the branch and request review

```bash
(
set -eu
cd "$HOME/DataScience/AXIOM-OPEN-review"
test "$(git branch --show-current)" = release/open-430
python3 scripts/check.py
git commit -m "AXIOM V4.3.0 OPEN — reproducible build, community guides and regression checks"
git push -u origin release/open-430
gh pr create --base main --head release/open-430 --title "AXIOM V4.3.0 — OPEN" --body-file docs/RELEASE.md
gh pr checks release/open-430 --watch
)
```

Review the PR on GitHub and squash merge only after checks and rights review. Use squash merge so the rollback below can revert a single commit. If workflow changes are rejected, resolve account permissions through GitHub. Do not embed a token in a URL. Only after the issue forms are merged, optionally run bash scripts/labels.sh to create missing labels. This does not create issues.

## 4. Verify deployment before tagging

```bash
(
set -eu
cd "$HOME/DataScience/AXIOM-OPEN-review"
git fetch origin --tags
sha="$(gh pr view release/open-430 --json mergeCommit --jq '.mergeCommit.oid')"
test -n "$sha"
test "$sha" = "$(git rev-parse origin/main)"
git switch --detach "$sha"
run="$(gh run list --workflow static.yml --commit "$sha" --limit 1 --json databaseId --jq '.[0].databaseId')"
test -n "$run"
gh run watch "$run" --exit-status
live="$(mktemp)"
curl -fsSL "https://vikneshrajd.github.io/AXIOM/?build=$sha" -o "$live"
cmp index.html "$live"
echo "Deployed bytes match $sha"
)
```

If no run has appeared, wait for Actions and retry. A CDN may serve a stale page. Check the URL, commit and deployed artifact rather than force-pushing.

## 5. Create the distinct tag and publish the reviewed build

```bash
(
set -eu
cd "$HOME/DataScience/AXIOM-OPEN-review"
git fetch origin --tags
test "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)"
test -z "$(git status --porcelain)"
tag='v4.3.0+open'
if git rev-parse --verify --quiet "refs/tags/$tag"; then echo "Tag exists. Stop."; exit 1; fi
python3 scripts/check.py
python3 scripts/package.py
(cd dist && shasum -a 256 -c SHA256SUMS.txt)
git tag -a "$tag" -m "AXIOM V4.3.0 — OPEN"
git push origin "refs/tags/$tag"
gh release create "$tag" --verify-tag --title "AXIOM V4.3.0 — OPEN" --notes-file docs/RELEASE.md \
 dist/AXIOM-V4.3.0-OPEN.zip dist/AXIOM-V4.3.0.html dist/SHA256SUMS.txt
gh release view "$tag"
)
```

The repository archive can differ from this candidate if review changes files. Use the checksums generated from the actual tagged commit. Keep previous releases and tags. If the remote push succeeds but publishing fails, check gh release view and retry only the missing publication step.

## 6. Roll back the squash commit without rewriting history

```bash
(
set -eu
cd "$HOME/DataScience/AXIOM-OPEN-review"
git fetch origin
sha="$(gh pr view release/open-430 --json mergeCommit --jq '.mergeCommit.oid')"
test -n "$sha"
git show --stat "$sha"
git switch -c rollback/open-430 origin/main
git revert --no-edit "$sha"
git diff origin/main --stat
git push -u origin rollback/open-430
gh pr create --base main --head rollback/open-430 --title "Revert OPEN build" --body "Review restoration of the previous site and Pages workflow."
)
```

If there are conflicts, pause for review or use git revert --abort. If the PR used a merge commit instead, inspect parent order and use GitHub's Revert PR action. Verify the new deployment against the rollback commit. Preserve published artifacts and document the regression.
