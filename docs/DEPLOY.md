# ACADEMIA review and deployment

V4.9.0 is based on V4.8.1 LUCID. Use a fresh review branch from the merged V4.8.1 main branch. Do not force push or rewrite previous release history.

```bash
(
set -e
cd "$HOME/DataScience/AXIOM-431-review"
test -z "$(git status --porcelain)"
git fetch origin
git switch -c release/academia-490 origin/main
grep -q '^version: "4.8.1"$' CITATION.cff
patch="$HOME/Downloads/AXIOM-v4.9.0-academia.patch"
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

If the branch already exists, switch to it instead. If CITATION.cff already reports version 4.9.0 and the ACADEMIA source exists, do not apply the patch again; verify the build and tests.

Review the changed files, then commit and push to the new branch.

```bash
git commit -m "V4.9.0 ACADEMIA - Scientific research workspace"
python3 scripts/package.py
python3 scripts/verify_release.py
git push -u origin release/academia-490
```

Open a pull request into main. After the full browser matrix passes and the maintainer approves, merge via GitHub. Verify GitHub Pages against the merged commit. Package from a clean committed tree, then check the artifact checksums. Tag the reviewed version v4.9.0 only after verification. Preserve earlier tags and history.
