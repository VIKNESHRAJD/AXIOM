# Third-party notices

[MIT](LICENSE) covers original AXIOM code and original documentation only. It does not change the terms of dependencies, images, referenced materials or trademarks. Keep this file, the runtime notices, credits and embedded notices with redistributions.

| Component | Delivery | Terms and action |
|---|---|---|
| [JSCPP](https://github.com/felixhao28/JSCPP) | Embedded JavaScript interpreter in Studio, Arena and Forge | Felix Hao, MIT. Retain [full notice](docs/compiler43/JSCPP.txt). |
| [Skulpt](https://github.com/skulpt/skulpt) + packaged modules | Embedded in Studio and Arena | [Supplied license and provenance](docs/compiler43/Skulpt.txt) including Python, PyPy references and Unicode terms. Preserve upstream embedded comments. |
| [Pyodide 0.27.7](https://github.com/pyodide/pyodide/tree/0.27.7) | Optional Forge Python download via jsDelivr | MPL-2.0 project with separately licensed packages including CPython. No Pyodide binary shipped here. Review individual package licenses before vendoring. |
| [sql.js 1.13.0](https://github.com/sql-js/sql.js) | Optional Forge SQL over jsDelivr | MIT wrapper and SQLite. Keep its notice if vendoring. |
| ESA/Webb photographs | Three embedded JPEGs with optional higher quality sources | [Individual credits](assets/CREDITS.md) and [policy](https://esawebb.org/copyright/). CC BY 4.0 subject to individual exceptions. Standard images are scaled or cropped in the UI. No endorsement. |
| Fonts, graphics and sound | System fonts, inline SVG paths, canvas, procedural Web Audio and trefoil WebP | No external font package identified. Trefoil matches the local rendering workflow. Verify provenance of legacy paths and artwork before independent relicensing. |
| External reading | Links including [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) | Linked material remains with its authors. No rights in linked books are granted. |
| Build and test tools | Python, Node, Playwright, ESLint, Actions | Tooling is separate from app runtime. Browser binaries and CI actions are not in the archive. |

## Release diligence

These are inherited distribution files. The Git history reviewed did not establish exact upstream commits for both interpreters or all transitive notices. Hashes identify bytes, not legal clearance. Before public release compare the JSCPP bundle and Skulpt standard library to exact upstream sources, check bundled module licenses, verify the right to license historic code, examples and artwork, update notices, and record any unresolved item in the release review. Do not assume a project-level license covers all transitive works. Retain credit links in Settings.

For an update, record upstream URL, revision and digest, review distribution terms, replace only the appropriate embedded input, update the notice in src/navigation.js, regenerate the inventory and HTML, then rerun offline and compiler checks.

## Maintenance review

See [runtime provenance and security findings](docs/PROVENANCE.md). The downstream JSCPP bundle now contains Lodash 4.18.1; retain its [license](docs/compiler43/Lodash.txt). The original upstream JSCPP distribution matched the V4.3.1 embedded blob; SENTINEL replaces its Lodash module only. The Skulpt runtime includes a build commit; the combined runtime and standard-library bundle has not yet been independently rebuilt. The review is not a statement of full third-party clearance.
