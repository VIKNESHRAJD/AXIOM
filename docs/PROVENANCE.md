# Embedded runtime provenance

Review dated 2026-12-28. Local input bytes are unchanged from OPEN 4.3.0. Hashes are evidence of identity, not legal clearance or proof of security.

## JSCPP

- Distribution: https://github.com/felixhao28/JSCPP/blob/76e3534f04abf9c2547aa73ddca275e8935bed38/dist/JSCPP.es5.min.js
- Git blob SHA-1: `ddb004d4c15696bf98660e5a416e2781ba947666`. Matches the local embedded bundle (Git object identity calculated locally).
- SHA-256: `e73047b962bd8fa92faf493873b38990b63df876e67dc0a7dfc7c0fc046e7fdd`.
- The local JSCPP notice matches the upstream master LICENSE blob `cd93ea0a106f6f0be659cf050fd832db5a3d919a`.
- A Lodash version marker in the bundle identifies 4.17.20. Its upstream notice is preserved in [Lodash.txt](compiler43/Lodash.txt) and in the standalone HTML. Advisory https://github.com/advisories/GHSA-35jh-r3h4-6jhm affects that version's template function. This establishes a vulnerable dependency version, not exploitability in AXIOM. Review whether that feature is reachable, rebuild the interpreter with supported, patched dependencies and retest all C++ workflows before declaring the risk resolved. Other bundled dependencies remain to be enumerated.

## Skulpt

- The embedded runtime declares build commit `2c08b3e8973b28d572cc3ad5d4fd87358b7843a7` and build timestamp 2026-03-05T16:39:57.111Z. The commit exists at https://github.com/skulpt/skulpt/commit/2c08b3e8973b28d572cc3ad5d4fd87358b7843a7.
- Original local build inputs: skulpt.min.js SHA-256 `94473ccc404ba8a2726af92c2ac2b3781f38317258df5b832f567c7a94405366`; skulpt-stdlib.js SHA-256 `b676fff6cbe0f9859ca4af3e0fc0fde5972c218e5e326f4ab7af2ea12e558352`. Combined with a newline, semicolon, newline between inputs. The combined digest is listed in [embedded inventory](DEPENDENCIES.md).
- The cited commit LICENSE identifies Skulpt's MIT grant and CPython/PyPy-derived portions. Retained [notice](compiler43/Skulpt.txt) also includes Unicode terms from the supplied newer notice. Preserve existing inline copyright comments.
- Status: upstream revision identified from a build marker; byte-identical upstream distributions and complete transitive notices are not independently verified.

## Imagery

The three ESA/Webb source pages show the per-image credits. The ESA/Webb usage policy requires visible, readable credit; the home cards now show the full credit alongside each image with source and license links. See [asset credits](../assets/CREDITS.md). The original local art.webp matches the embedded trefoil digest; a local procedural renderer was present in the production workspace, but the exact rendered pixels were not independently regenerated.

## Remaining work

Review historic code ownership, all transitive licenses, current advisories, and the reachable interpreter boundaries. GitHub Dependabot is configured for Actions only; it does not audit these vendored bundles. Do not claim full license or security clearance, or replace a supported runtime purely by editing its version string. This candidate preserves the existing runtime behavior pending that review.
