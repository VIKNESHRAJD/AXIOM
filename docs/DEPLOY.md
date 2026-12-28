# GENOME review and deployment

GENOME starts from V5.0.0 INFINITY. At preparation time `release/infinity-500` held this source while `main` was V4.8.1. Do not force push or rewrite history.

```bash
(
set -e
cd "$HOME/DataScience/AXIOM-431-review"
test -z "$(git status --porcelain --untracked-files=no)"
git fetch origin
git switch -c release/genome-510 origin/release/infinity-500
grep -q '^version: "5.0.0"$' CITATION.cff
patch="$HOME/Downloads/AXIOM-v5.1.0-genome.patch"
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

If the branch already exists, switch to it rather than re-creating it. If version 5.1.0 is already installed, skip patch application and verify. If the patch check fails, stop instead of forcing it.

Review and commit the source changes, then package and push:

```bash
git commit -m "V5.1.0 GENOME - Evidence-linked personal learning"
python3 scripts/package.py
python3 scripts/verify_release.py
git push -u origin release/genome-510
```

Open a pull request into main. If earlier release branches have not merged, the diff includes those releases too. Review all changes, wait for browser CI, approve and merge, then verify the deployed version at GitHub Pages. Tag v5.1.0 only after verification. Maintain the existing third-party notices and tags.
