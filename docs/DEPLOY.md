# SCHOLAR review and deployment

Apply this patch on the existing V4.3.3 review branch while PR #5 is open. It adds a second commit to the same PR rather than deploying to main.

```bash
(
set -e
cd "$HOME/DataScience/AXIOM-431-review"
git switch release/open-431
git fetch origin
git merge --ff-only origin/release/open-431
test -z "$(git status --porcelain)"
patch="$HOME/Downloads/AXIOM-v4.5.0-mentor-architect.patch"
test -f "$patch"
git apply --check --index "$patch"
git apply --index "$patch"
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
python3 scripts/build.py
python3 scripts/check.py
git add index.html
git diff --cached --check
git diff --cached --stat
)
```

Review the changed files, then commit and push to the existing branch. CI runs on the same PR.

```bash
git commit -m "V4.5.0 MENTOR ARCHITECT - Adaptive learning and system design"
git push origin release/open-431
```

After the complete browser matrix passes and the maintainer approves, merge via GitHub. Verify GitHub Pages against the merged commit. Package from a clean committed tree using `python3 scripts/package.py`, then verify `(cd dist && shasum -a 256 -c SHA256SUMS.txt)`. Tag the reviewed version v4.5.0 only after verification. Preserve v4.3.0+open and prior history.
