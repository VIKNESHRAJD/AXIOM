# INFINITY review and deployment

Start from the V4.9.0 ACADEMIA source. At the time this release was prepared, `release/academia-490` held V4.9.0 and `main` held V4.8.1; if ACADEMIA has since merged, use its unchanged source. Do not force push, reset work or rewrite previous release history.

```bash
(
set -e
cd "$HOME/DataScience/AXIOM-431-review"
test -z "$(git status --porcelain)"
git fetch origin
git switch -c release/infinity-500 origin/release/academia-490
grep -q '^version: "4.9.0"$' CITATION.cff
patch="$HOME/Downloads/AXIOM-v5.0.0-infinity.patch"
test -f "$patch"
git apply --check --index "$patch"
git apply --index "$patch"
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
python3 scripts/build.py
python3 scripts/check.py
git add index.html
git diff --cached --check
)
```

If the review branch already exists, switch to it. If the version is already 5.0.0, do not reapply; build and test. If the patch check fails, stop and inspect the actual source version.

Review the changes, commit, package and push the branch:

```bash
git commit -m "V5.0.0 INFINITY - Connected learning workspace"
python3 scripts/package.py
python3 scripts/verify_release.py
git push -u origin release/infinity-500
```

Open a pull request into main. If ACADEMIA has not merged, the PR includes both releases. Review the diff before merging. Wait for all CI browser checks, then verify Pages with its version displayed. Tag v5.0.0 after merge and verification. Preserve existing release tags and third-party notices.
