# Contribute a reproducible improvement

Pick one learner action and describe the result you expect. Check the issue tracker first. For a new simulation propose the teaching objective, mathematical model, keyboard alternative and offline behavior before implementing. For a correction, a worked counterexample is enough to start.

1. Fork the public repository and create a branch from main. Open index.html in a clean browser profile.
2. Make changes under src, docs or tests. Read the [architecture](docs/ARCHITECTURE.md). Never paste compiled output into a source fragment.
3. Add a failing example or regression check first. Run python3 scripts/build.py and python3 scripts/check.py from the root. Include regenerated index.html. Report skipped platforms honestly.
4. Test keyboard access, motion preferences, offline behavior and a narrow viewport. Document any changes to stored data. Preserve copyright and cite sources for borrowed material.
5. Open a small PR with actual results and sanitized evidence. The maintainer reviews correctness, maintainability and accessibility. Contributors retain ownership and submit under the license applicable to the changed files.

## Starter tasks with acceptance criteria

- Add a worked 99% interval example to the [guide](docs/GUIDE.md). Include a seed, a standard error calculation and the difference between nominal and simulated coverage.
- Extend the compiler examples with a bounded running maximum. Provide equivalent Python and C++ examples and watchpoint tests for repeated values.
- Add a plain-text table for one Matrix attention row. Check that keyboard users can reach it and that weights sum to one within rounding tolerance.
- Verify the source and digest for one packaged dependency against its upstream release. Document the exact revision and notices without silently updating the runtime.

These are suggested tasks. No public issues or contributor activity have been created on anyone’s behalf.
