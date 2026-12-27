# Repository audit · 27 December 2026

## Scope and evidence

The public [repository](https://github.com/VIKNESHRAJD/AXIOM) reports main as default. The GitHub connector returned 19 commits from Atlas through [COMPILER](https://github.com/VIKNESHRAJD/AXIOM/commit/c1697b7aaadfd6c34ac40fb1da9d3f694f19f1ae). The requested baseline was [Pulse hotfix](https://github.com/VIKNESHRAJD/AXIOM/commit/b2b69b19980c9e158f317d10ae3f8b45c4038130) and its local standalone source (16,315,642 bytes). The subsequent COMPILER commit touched eight paths including documentation, runtime notices and two tests. Both v4.2.1 and v4.3.0 README refs resolved. The latest README starts with V4.3.0 COMPILER. The local COMPILER build supplied the source for this package. It has not been byte-compared against a full fresh remote checkout. The installer instructions therefore require a branch and diff review.

Root LICENSE returned 404 at inspection. The existing static workflow published the repository root on main. A fresh cache-busted Pages request returned HTTP 200 with Code Studio and watchpoint text. An earlier fetch returned historic PRISM content, which is why release verification must compare the deployed bytes. No successful remote run of the proposed workflows or release publication is implied. Tags, releases and actual deployment are distinct. A full release enumeration, external usage, institutional approval, issue response metrics, branch protection and outside contributor counts were not established.

## Findings and priorities

| Priority | Evidence or risk | Action in OPEN | Still required |
|---|---|---|---|
| P0 | V4.3.0 already identifies COMPILER | Keep all features, use 4.3.0+open build metadata and a distinct ref | Never replace v4.3.0. Use a new numeric release if a downstream registry cannot distinguish metadata. |
| P0 | No root permission grant found. Inherited runtime provenance incomplete | Scoped MIT text, source notices, asset ledger and SHA-256 inventory | Confirm ownership, historic contributions and transitive runtime notices before public distribution |
| P0 | Malformed JSON could be replaced by startup defaults | Block automatic writes after failed parse or invalid known section shapes | Validate all nested import fields and test additional corrupt fixtures |
| P0 | Previous Pulse UI confused prompt and correct choice | Retain V4.2.1 mapping and exercise rendered choices against independent expected answers | Expand examples and explicitly track missed-item retry coverage |
| P1 | One large inline file hid binaries in source diffs | Separate ordered JS, HTML, CSS and six binary inputs. Rebuild standalone without downloads | Some inherited modules are still dense. Review source diffs before generated output |
| P1 | Raw repository uploaded to Pages | Dedicated static staging directory and deploy-only write permissions | Verify Actions source and actual CI on a fork or PR |
| P1 | Canvas, motion and controls present barriers | Skip action, focus outline, live route names, reduced motion, wrapping and interval table | Screen reader review, contrast measurement, canvas alternatives and physical touch tests |
| P1 | Previous browser scripts required manual launch | Cross-engine runner, scripted tests and release verification | Hosted engine matrix and failure triage pending |
| P1 | Standard offline images dominate the file | Preserve lazy intent and avoid external default requests | Measure parsing and memory on low-end hardware. Embedded base64 still loads with HTML |
| P2 | Release notes crowded the landing README | Replace with scenario-based README, real captures, release guide, starter tasks and governance | Gather consented evidence of learning gains and usability |
| P2 | Third-party changes can be silent | Hash inventory and Actions monitoring | Review CDN references and embedded dependencies manually on every release |

## Architecture and project history

Atlas and ROSE supplied the web course shell. PRISM, NEXUS, Observatory, Sandbox, Cortex and Arena added simulations and practice. Polyglot, Neuron, Quantum, Matrix and Orbit introduced language, statistical and systems tools. Singularity joined dashboards, visual navigation and interviews. Pulse added scored review, then HELIX and the Pulse correction fixed visualization and grading. COMPILER added watchpoints. Existing tests include Node DOM stubs, numerical model checks and browser scripts. The ZIP carries the complete local suite, which should not be inferred from the files tracked by one remote commit.

The new bundle is still substantial. Avoid interpreting the smaller reviewable source files as a smaller production payload. There is no load-time benchmark or independent accessibility certification. See [actual QA](TESTING.md), [technical decisions](ARCHITECTURE.md), [inventory](DEPENDENCIES.md) and [privacy](../SECURITY.md).

## License decision

MIT allows redistribution with notice and is easy to include in a classroom HTML download. Apache 2.0 adds an explicit patent grant and additional notice/change conditions. GPLv3 requires corresponding source and reciprocal terms for covered distributed derivatives. MPL 2.0 applies reciprocity at a file boundary, which is less straightforward for this inline bundle. MIT is the proposed grant for owned code and docs only. No license can cure missing ownership evidence. The supplied runtime texts, Unicode clauses, separately licensed images and third-party references remain separate. This is engineering due diligence, not legal clearance.

Sources: [MIT](https://opensource.org/license/mit), [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0), [GPLv3](https://opensource.org/license/gpl-3-0), [MPL FAQ](https://www.mozilla.org/en-US/MPL/2.0/FAQ/), [ESA/Webb terms](https://esawebb.org/copyright/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [SemVer](https://semver.org/).
