# QA record · OPEN

Tests were run on a Linux build host using Node 24 and Qt WebEngine from Slicer 5.12.4. The graphical harness loaded the local generated HTML with the browser scenario appended in a disposable copy. Browser runs used the embedded Chromium engine, not branded Chrome. Some cases used a clean initial state with seeded progress, others used the harness profile. No learner data was used.

| Actual exercise | Observed result |
|---|---|
| Startup and hash navigation across three tracks, Progress, Singularity, Quantum, bad route, Helix and Compiler | Passed at 390, 820 and 1440 CSS px wide, height 950. No document-width overflow on checked routes. |
| Stored topic toggles, valid legacy fixture and malformed JSON reload | Checkbox writes persisted. A stored note and completion flag survived startup. Invalid JSON remained unchanged after reload with a warning. |
| Pulse bank | All three paths passed. For six prompts per track the browser tried two distractors then the correct text. Three distinct choices, no question as option, correct highlight, running score, retry and empty queue checked. The shuffle is exercised, not statistically certified. |
| Quantum and HELIX | Default 37/40, resample 39/40, 100 intervals then reset to 40. All tested plotted coordinates finite. Table had 40 rows and three misses. Forward, backward, update and surface controls exercised. |
| Compiler | Sum 15, factorial 720 and Fibonacci 21 in both runtimes. Input 4 returned 3 against expected 99 in each. Restore brought back input 8. Eight runs passed. |
| Core suite | See [captured output](results.txt) for individual test names and numerical checks. |

## Reproduce

Run python3 scripts/check.py from the root. This compares the generated HTML, checks the inventory, checks local Markdown file links, parses structural HTML invariants, runs Node syntax checks and executes tests/*.cjs. The HTML guard is targeted, not a W3C certification. Model checks include gradients, seeded statistics, sorting, operating systems and attention. DOM stubs do not prove rendering.

For real engines use a new environment. On macOS with Python 3.12 installed:

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install playwright==1.51.0
python -m playwright install chromium firefox webkit
for engine in chromium firefox webkit; do python tests/browser.py "$engine" || exit 1; done
```

The runner serves loopback, disables network after startup, checks local state and calls the browser scenarios. Close any unrelated local server if diagnosing origin-specific failures. Run these destructive fixtures only in a disposable profile. CI uses the same browser runner. Screenshots in this project were taken from the running application, not external illustrations.

**Pending**: Playwright-managed Chromium, Firefox, WebKit, the explicit offline-network toggle in that runner, hosted workflows, ESLint CI, physical devices, assistive technologies and a full WCAG audit. The local host lacked Playwright browser binaries. File-based execution of embedded features succeeded. No claim of formal WCAG compliance or production uptime is made.

## Manual accessibility checks

Tab to Skip to workspace, activate it and reach the first lab control without a mouse. Check that focus remains visible on glass panels, text still wraps at 200% zoom, and the display tolerates 320 CSS pixels. With VoiceOver or NVDA confirm a route announcement, answer explanation, the interval table header relationships and coverage words. Select reduced motion and check initial map motion. Record failures using the accessibility form. Check color contrast against the actual composited background.

## EVIDENCE 4.3.3

Run `python3 scripts/check.py` to validate curriculum IDs, chapter group structure, quiz option uniqueness and answer indices, in addition to model-specific numerical tests. This is a structural and reference-case review, not an expert review of every lesson.

After committing, run `python3 scripts/package.py` and `python3 scripts/verify_release.py`. The latter validates checksums, archive membership, file modes, exact bytes from HEAD and the 18 MiB standalone HTML budget; it produces dist/EVIDENCE.json. Browser CI records startup and scenario elapsed time in separate JSON artifacts by engine and viewport. Measurements depend on the runner, hardware and cache; do not interpret them as a performance improvement without a controlled comparison.

The new browser case checks skip-to-main, route announcements, heading focus transfer, active navigation and focus-mode accessibility states. The full WCAG, screen-reader and individual lesson accuracy audits remain outstanding.

## SCHOLAR 4.4.0

The pure planner tests exercise all three paths and four study budgets, date rollover, repeat-generation stability, unique topic allocation, project self-checks, backup normalization and worksheet privacy. The browser suite checks study plan generation, shared checkbox progress, experiment-note persistence and reopening Scholar at each tested viewport.

## MENTOR / ARCHITECT 4.5.0

`node tests/mentor-architect.cjs` checks all 18 review items, due scheduling, repeat prevention, 240 topology configurations, conservation, failures, and queue growth/drain. The existing browser matrix now visits both routes and tests saved answers, failure settings and clock controls.

## TENSOR 4.7.0

`node tests/tensor.cjs` checks token round trips, attention normalization and masking, convolution output shapes, finite-difference recurrent gradients, cosine symmetry, loss behaviour, state recurrence and seeded decoding. Browser tests visit all eight tabs and check persistence and viewport width.

## CAREER 4.8.0

`node tests/career.cjs` checks role/language evidence, local state validation and all three SQL reference results using Python SQLite. The browser suite checks resume of mock drafts, direct Arena launch and prefilled Forge SQL without requiring network.

Home startup: bare URL, empty hash, explicit Home and Compiler links are checked; the active Home navigation and accessibility announcement use the same route resolver.

## ACADEMIA 4.9.0

The research unit tests check reference numerical results, deterministic samples, classification ties and edge cases, matched-seed inputs, correction for multiple comparisons, and normalized storage. The browser suite opens all eight research modules, checks computed output, rejects invalid input, records results, and confirms persistence and viewport width. Real study assumptions and externally reported papers require human review.

## INFINITY 5.0.0

`node tests/infinity.cjs` checks destination uniqueness, journey routes, projected map geometry, limits and session accounting. The browser suite checks navigation, pinning, a journey checkbox, 3D rotation and focus session persistence.

## GENOME 5.1.0

`node tests/genome.cjs` checks chapter coverage, question contracts, prerequisite acyclicity, evidence counts, review schedules, guarded state normalization, sprint budgets and projection limits. Browser tests cover the skill map, diagnostics, planning, project notes and preservation of the existing Infinity record.
