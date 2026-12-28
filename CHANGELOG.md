# AXIOM V5.2.0 — ORACLE (candidate)

Adds local study recommendations, visual examples, compiler exercises, exams and error review, cases, research notes and interview rehearsal. See the Oracle guide for local model setup.

# AXIOM V5.1.0 — GENOME (candidate)

Personal skill mapping: 24 domains spanning every existing chapter, interactive 2D/3D graph, 72 original checkpoints with bounded review history, deterministic study sprints, six portfolio blueprints and an evidence ledger. Existing INFINITY, ACADEMIA and learning records remain intact; self-reported activities are not verified mastery.

# AXIOM V5.0.0 — INFINITY (candidate)

Unified learning workspace: actual progress summaries, rotatable eight-node workspace constellation, six cross-discipline guided journeys, searchable destination launchpad, pins and explicit local focus sessions. Existing ACADEMIA, LUCID, offline runtime and legacy progress are retained. No mastery or hiring prediction is inferred from checklists or time.

# AXIOM V4.9.0 — ACADEMIA (candidate)

Added an offline research workspace with eight modules, numerical inference, model evaluation, paired ablation with Holm adjustment, manual literature matrix, protocol and reproducibility records. Added research export/import and integrated progress backup. Preserved LUCID and the Home route.

# AXIOM V4.8.1 — LUCID (candidate)

Rounded glass surfaces, aligned cards, grouped navigation, reorganized Home workspace shortcuts, compact Mission Control sections, rounded Atlas nodes and press/hover/focus feedback. Home remains the default route. No curriculum or simulation changes.

# AXIOM V4.8.0 — CAREER (candidate)

Default startup opens Home instead of the Compiler. Explicit links still open their requested workspaces.

Added three role-specific preparation paths, evidence dashboard, five-test Arena shortcuts, SQL fixtures, timed written interviews with self-assessment rubrics and a portfolio checklist. No automated hiring or ATS score.

# AXIOM V4.7.0 — TENSOR (candidate)

Added eight offline deep-learning experiments: pair merges, attention, convolution, RNN gradients, cosine similarity, optimization, input-selective state space and decoding. No pretrained models or services shipped.

# AXIOM V4.5.0 — MENTOR / ARCHITECT (candidate)

Merged adaptive revision, spaced review, topic accuracy and lesson recommendations with an interactive capacity, cache, failure and queue simulator. Local-only evidence and deterministic model; no production benchmarking.

# AXIOM V4.4.0 — SCHOLAR (candidate)

Introduce a local seven-day study planner for all three learning paths, shared curriculum review checkboxes, six practical projects with criteria, notes, and a downloadable worksheet that omits private notes. Existing simulations and runtimes are unchanged.

# AXIOM V4.3.3 — EVIDENCE (candidate)

Add curriculum and quiz contract checks, keyboard route focus and current navigation semantics, a standalone size budget, byte-level archive verification, and browser timing reports. Preserve existing content, runtimes and progress.

# AXIOM V4.3.2 — SENTINEL (candidate)

Replace the legacy Lodash module in JSCPP with the identified 4.18.1 upstream distribution. Restrict offline runtimes to no external network sources; guard worker messages, source size, and teardown. Add compatibility and security regression checks. See [provenance](docs/PROVENANCE.md) and [security limits](SECURITY.md).

# AXIOM V4.3.1 — OPEN Maintenance (candidate)

Added visible Webb image attribution, upstream runtime provenance and a clean-commit release packager. No curriculum, interpreter, progress key or simulation changes. See [maintenance review](docs/PROVENANCE.md) for remaining runtime security and licensing work.

# AXIOM V4.3.0 — OPEN (4.3.0+open)

Added reproducible source assembly, guarded storage reads, keyboard focus and announcements, a numerical confidence-interval table, community guides and release automation. Preserves the prior COMPILER build and Pulse correction. See [release notes](docs/RELEASE.md).

# AXIOM V4.3.0 · COMPILER

Open index.html or #/nexus/compiler. Choose Python or C++, then run Sum, Factorial or Fibonacci. Use small nonnegative integers. Edit input and expected output, then run with Ctrl/Command + Enter. Blank expected output skips comparison. The last eight runs are kept in memory until you leave Studio.

## Variable replay

Place # @watch i total (Python) or // @watch i total (C++) on its own line inside a loop after both variables are initialized. Replay shows scalar snapshots after execution. C++ requires cout and endl in scope. Watchpoints print extra lines with the reserved prefix @@AX43. Keep normal output on separate lines. Output and time limits also apply to trace data.

Studio uses bundled Skulpt and JSCPP interpreters. They implement language subsets. Native compilers, arbitrary imports, raw memory inspection and live breakpoints are outside this release. Run only trusted examples. Forge remains available separately.

## Contributing

See docs/compiler43/CONTRIBUTING.md and the bundled runtime notices in that directory. Run the included Node tests from the extracted archive with

    for t in tests/*.cjs; do node "$t" || exit 1; done

The installer updates the website and documentation, adds the compiler tests and notices, and backs up the previous site. The archive includes the prior test suite.

# AXIOM V4.2.1 · Pulse correction

Open Singularity → Pulse. All three answers are now shuffled separately from the prompt. Scoring and review use the correct answer. Earlier Pulse results are unreliable and retained separately in browser storage. Other progress is unchanged. Supports stock V4.1.0 and V4.2.0.

# AXIOM V4.2.0 · HELIX

Quantum now plots intervals using computed standard error. Helix adds animated forward signals and backward gradients to the logic gate trainer. Gold dots scale with absolute mean gradient. The surface samples 225 combinations around the inspected parameter pair with other weights fixed. Choose a point to inspect it. Install over stock V4.0.0 or V4.1.0.

# AXIOM V4.1.0 · PULSE

Select Pulse in Singularity. Each track offers six scored questions with shuffled answers. Missed items stay in the local review queue until corrected. Five recent completed rounds are saved per track. Incomplete rounds retain answered items but no score. Install over V4.0.0.

# AXIOM V4.0.0 · SINGULARITY

Open index.html or #/nexus/singularity. Drag the curriculum sphere or use the path and module menus. Trace small integer pseudocode programs (500 instructions maximum). Compare adjacent-swap insertion and bubble sorts by comparisons. Build a network with three new presets using Neuron. Dashboard reads course progress, preferred track and latest self-rated interview result from this browser. Interview answers are not saved. Installer requires V3.9.0.

# AXIOM V3.9.0 · ORBIT

Open Orbit for four interactive systems simulations. Compare two fixed network paths, step through an accumulator program, replay FIFO and LRU page references, and compare round robin with FCFS. These simplified models omit network queues, pipelining and context switch overhead. Installer expects V3.8.0.

# AXIOM V3.8.0 · MATRIX

Explore a 6×6 binary input with 3×3 CNN filters, compare RNN, LSTM and GRU scalar recurrences on shared inputs and inspect single-head self-attention with editable vectors. These are forward-pass experiments using illustrative parameters. No model downloads. Reset lab restores all MATRIX inputs. Installer expects V3.7.0.

## Earlier release notes

# AXIOM V3.7.0 · QUANTUM

Select a projection by clicking the PCA graph. The 70 samples use a seeded Gaussian generator. Normal interval probability uses composite Simpson integration. Confidence intervals simulate normal means with known population SD, with dynamic horizontal scaling. Use the Width readout to compare precision. The installer requires V3.6.0.

## Historical notes

# AXIOM V3.6.0 · NEURON

Open the root for a rotating 3D network. Choose XOR, AND or OR. Adjust 1–3 hidden layers with 1–8 tanh units each. Changing architecture or gate resets training. Step through Forward, Backpropagate and Apply update or train for 500 epochs at a time. Select the example and connection to inspect. Scores use all four training rows and are not validation accuracy. Session weights reset on exit. Includes multilingual Arena and Webb images. Installer accepts V3.4.0 or V3.5.0.

## Older release notes

# AXIOM V3.5.0 · Multilingual Arena and Webb gallery

Open index.html. Arena defaults to Python, with separate drafts and best scores per challenge and language. Python uses Skulpt, a Python 3 subset. C++ uses JSCPP with arrays, loops and standard input. It does not support the full C++ standard library. Both interpreters and the standard Webb photographs are embedded for offline use. Forge Python still uses Pyodide online. Use trusted code only.

C++ starters read n followed by n values, ASCII codes for strings, or a length and values per row for nested arrays. Minimum coins also reads a target. Print one JSON value. JavaScript and Python return a value from solve(input). Select Courses to see the Webb gallery. Click any photo for the ESA source. Image credits appear in Settings. Interpreter licenses are embedded in index.html.

The installer updates index.html, README.md and CHANGELOG.md from V3.4.0 and keeps a sibling backup.

## Historical notes

# AXIOM V3.4.0 · ARENA

12 JavaScript exercises, five local checks each, saved drafts, hints and optional 15-minute practice sessions. The timer spans questions. Quiz bank links to the previous assessment system. Run only trusted code. Finite sample checks do not prove correctness. Installer expects V3.3.0.

## Earlier notes

# AXIOM V3.3.0 · CORTEX

Daily revision opens at the root. Choose a track and a 5, 10 or 15 question goal. Each unique question counts once per local calendar day. Arena attempts count too. The streak includes yesterday until today ends. Review intervals are 1/3/7/14/30 days. Misses restart the sequence. Lesson bookmarks and passed labs influence new question order. Data stays in this browser. Installer requires V3.2.0.

## Historical notes

# AXIOM V3.2.0 · Sandbox

The root opens Model comparison. Choose Rings, XOR or Clusters and press Train. Add points to either view, export CSV or transfer to Observatory. This is a synthetic dataset lab. Results are illustrative. Edits are temporary. The installer expects V3.1.0.

## Previous notes

# AXIOM V3.1.0 · Observatory and Synapse

Open the root page for the sample data or import local CSV/JSON. Pick X and Y and a separate 0/1 column, then choose Train classifier. Data is held in memory until reload. The model fits binary logistic regression by full-batch gradient descent. Accuracy is illustrative, with an ordered holdout. For large datasets playback can slow down because each frame recomputes the trace. The installer expects the V3.0.0 files and updates only the website, README and changelog.

## Earlier release notes

# Changelog

## V3.0.0 · NEXUS

- Combined PRISM, NEXUS, CHRONOS, FORGE, KERNEL and VECTOR in a single release.
- Added a responsive laboratory, a focus view, seven new exercises and a common replay engine with trace navigation, step data and breakpoints.
- Added the editable Forge runner and lab-to-code transfer. JavaScript ran in browser tests. Python, SQL and C++ integrations require external runtime validation.
- Preserved the original course home at #/home, legacy routes, quizzes and the axiom-v1 progress key.

## V2.3.1 · PRISM repair

- New versioned homepage with direct sorting and regression launch buttons.
- Visible rotation buttons, keyboard isolation and reliable fallback diagrams.
- Improved network, gate, disk, complexity and interval visuals.

## V2.3.0 · PRISM

Interactive projected 3D views, camera controls, coloured legends and selectable objects across the lab workspace.

## V2.2.0 · Rose

- Deep pink glass theme, new home page, interactive trefoil, gallery and global search.
- OS Studio groups ten labs including seven new simulations with editable workloads where applicable, replay controls and side-by-side results.
- New Bayes and gradient descent experiments. Six Arena modes include an OS assessment.
- Expanded automated simulation checks and retained the existing progress format.

## V2.1.0 · Algorithm Intelligence

- Added 31 lessons and upgraded six existing DSA labs to a shared interactive studio. Original lab variants remain available.
- Added custom inputs, timeline, playback speeds, study notes, bookmarks, comparison of five sorts and 74 downloadable Python and C++ examples.
- Added 93 questions and a ten-question DSA practice mode. Preserved the curriculum IDs and existing storage key.
- Added repeatable numerical checks and a simulated DOM test. Updated the installer to retain local Git data and back up affected files before replacing them.

## V2.0.0 — The Computational Universe
- Added 14 interactive Computer Science labs across Genesis, Forge and Apex; 22 labs in total.
- Expanded assessment bank to 66 questions (54 Core, 6 Data, 6 AI).
- Added searchable Playground with discipline and level filters and subject-scoped curriculum links.
- Fixed mobile Atlas overflow and expanded backup validation for new assessment lengths.
- Preserved v1 storage key, topic IDs, original labs, sound, image references and Atlas.
- Added a source-backup installer for the existing local repository.

# Changelog

## V1.3.0 — Atlas Edition
- Combined V1.1–V1.3 upgrades: editorial split-screen home, sourced Webb observations with quality controls and download script, pointer-responsive imagery, motion preference support, refined audio and volume.
- Interactive 105-node Knowledge Atlas with curated learning-order links, search, zoom, filter and direct chapter navigation.
- Lesson workspace with bookmarks, notes, section shortcuts, resume and previous/next navigation.
- Assessment Arena: 24 questions, four modes, review explanations, local score tracking.
- Retained the 603 topics and eight original simulations; backup import supports old and new schemas.
- Image downloads, real-origin storage and audio playback still require device verification.
