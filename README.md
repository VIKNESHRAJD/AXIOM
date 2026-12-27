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

# AXIOM V3.0.0 · NEXUS

One release based on PRISM commit 93aaf2f. Open index.html to start. The root opens the integrated workspace. Existing #/home and lesson links still work. Use Courses for your previous home page, progress and three learning paths. The selector beside the title switches experiments. Focus mode hides secondary controls. The workspace has a fixed dark theme. Course pages retain their theme switch.

## A first experiment

1. Open Vector and choose Gradient descent. Move the rate to 0.85, then press Restart. The height and colour represent loss. The yellow marker tracks the current position. Drag to rotate, Shift-drag to pan or switch to a 2D overhead view. The point and path are overlaid so they stay visible behind hills.
2. Select Trace and tick a breakpoint. Play, step back and inspect the step data. Adjusting inputs recalculates the trace at the current step. Restart to return to step zero.
3. Select Controls → Open calculation in Forge. Run the generated JavaScript with the current inputs. It computes the same step and compares it with the saved output. Try a different input. Return with the button above the editor. Code edits do not alter the simulation.
4. In Chronos, compare Bubble and Selection on 1 2 3 4. A step is a logical action, not elapsed CPU time. The shorter trace holds its final state. In Kernel, compare the schedulers on bursts 6 2 at quantum 2, then try Packet transmission and CPU cache.
5. In Vector, try a singular matrix or compare the histogram of means at sample sizes 1 and 64 using the same seed. The histogram uses nearest 0.05 bins, with half-width end bins.

## Execution and limitations

JavaScript works locally. Python uses Pyodide 0.27.7 and SQL uses sql.js 1.13.0 from jsDelivr. Educational C++ uses the JSCPP interpreter from its project site. Those three require internet and were not verified end to end here. They may be blocked by browser or network policies. Use Save source to keep a program before leaving Forge. Only run trusted code. Each run uses a new sandboxed frame and worker with a 45-second setup limit and a four-second execution limit. Output is capped. There is no hard memory quota. No login or paid backend is required.

Seven new experiments have replay, operation breakpoints, numerical readouts and quizzes. The Trace tab follows instrumented operations and is not a debugger for arbitrary user code. Existing PRISM lessons retain their original controls. The longer topic catalogue remains a development plan.

## Verification

From the extracted release directory run `node tests/nexus.cjs`, `node tests/check.cjs` and `node tests/ui-test.cjs`. For the browser smoke test use a disposable local copy. Run `python3 tests/browser-check.py` and open the generated file. The browser console records PASS or FAIL for each experiment, Forge results and the loop timeout. Never deploy the test copy.

## Updating the Mac project

Start on the clean main branch. Check `git status --short`, `git fetch origin` and `git merge --ff-only origin/main`. Run the installer below. It updates only index.html, README.md and CHANGELOG.md and checks for the expected NEXUS base. The zip includes the test suite separately. The installer leaves existing examples/ and tests/ untouched. Review `git diff --stat` before staging those three files. If you want to undo the installation before committing, copy the same three files back from the backup directory printed by the installer. Use a revert commit for an already published change. Keep the existing Pages workflow and never force push.

## PRISM features retained

Choose Prism in the workspace to open 3D sorting. Rotate with the visible arrow buttons, drag or keyboard. Select the 2D view button for the original plot. The purple laboratory panels use a mathematical 3D projection with per-item colours.

Drag the 3D view to orbit or use arrow keys. Shift-drag pans. Select a legend item to inspect a value. Use 2D view for the original diagrams and tables. Height shows magnitude in quantitative charts. Layout depth separates items in schematic diagrams. Regression depth represents signed residual.

Select Courses to open the three learning paths. Press / or Command + K to find a lab, module or topic. The sound toggle enables interaction tones. The visual theme responds to the browser’s reduced motion preference. The trefoil is an embedded mathematical rendering. The Webb gallery needs internet or local assets. Run `bash download-images.sh` from the site folder to fetch the photographs for offline use.

## Try the new labs

- In OS Studio open CPU policy comparison. Set arrival times to 0 1 and bursts to 6 2. Run from start and compare FCFS with SRTF. Check why the second process waits five ticks with FCFS and zero with SRTF. Response time counts only the wait until the first dispatch. Wait counts all time spent ready.
- In Page replacement replay, enter 1 2 3 4 1 2 5 1 2 3 4 5. Run FIFO with three frames and then four. Faults rise from nine to ten, an example of Belady’s anomaly.
- Search for Bayes. Keep detection and false positive rates fixed, then increase the base rate from 1% to 10%. Explain why the fraction of correct alerts rises.
- Search for Gradient descent. Start at zero. Compare rates 0.25, 0.5 and 1 over ten updates. Look for convergence in one step and oscillation.
- Assessment Arena includes a 30-question operating systems practice set. Notes, saved lessons and quizzes stay in your local browser.

## Design and study references

- [Lusion](https://lusion.co/) inspired the interactive sculpture and visual hierarchy.
- [VisuAlgo](https://visualgo.net/en) informed playback and practice.
- [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) provides further reading on scheduling, concurrency and memory.
- [W3C interaction motion](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) and [contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) informed the interface.
- [MDN backdrop filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter) describes the glass effect.

## Install on your Mac

Export a JSON backup in Mission Control before upgrading. The installer backs up source files in a sibling directory, including local edits to any release files it replaces. It leaves unrelated files, photographs, Git history, remotes and the existing download script alone. It does not commit or publish changes. Check local edits in GitHub Desktop before and after installation.

Extract the ZIP in Downloads and run

```bash
cd "$HOME/Downloads/AXIOM-v3.5.0"
bash install.sh "$HOME/DataScience/AXIOM"
cd "$HOME/DataScience/AXIOM"
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [AXIOM](http://localhost:8000/). Reuse your previous browser, hostname and port for saved progress. If a server is already running, reload it. For a fresh copy, run the Python command from the extracted release folder. The HTML also opens directly in a modern browser. Local file storage varies across browsers. The update keeps the axiom-v1 storage key and reads the existing backup formats. Browser data is separate from the installer’s source backup.

## First experiments

1. Open DSA Studio. Select Dijkstra’s algorithm and play the trace. At A, a direct trip to B costs 4. The path through C costs 2 + 1. Open Inputs and set the A–B cost to 1. Repeat and check which path wins.
2. Choose Merge sort, open Inputs and try 1 2 3 4 5 6. Expand the comparison below the steps. Replay quicksort with the same values. Change the order and compare again. Writes count assignments to the main array only.
3. In the Guide, read the time and space bounds. They describe the named algorithms, excluding the history kept for playback. The examples use small inputs, some simplified structures and a fixed six-vertex graph. Select Code to save a runnable Python 3 or C++17 file with the original example. Changing the trace inputs leaves the source sample unchanged.
4. Use Play, Previous, Next, the timeline or the speed menu. With focus outside controls, Space plays or pauses and the arrow keys step. Use the focus button to enlarge the plot. On narrow screens use the DSA Studio dropdown for the lesson index.
5. Check saves the lesson quiz outcome. The Reviewed box records a roadmap topic separately. The three companion lessons share the nearest related roadmap checkbox. Arena offers a random ten-question DSA session alongside the five subject and mixed assessments.

## Run examples locally

```bash
python3 examples/dijkstra.py
c++ -std=c++17 examples/dijkstra.cpp -o /tmp/axiom-dijkstra
/tmp/axiom-dijkstra
```

The default graph uses vertex indices 0 through 5 for A through F. Both programs print the distances 0, 3, 2, 8, 10 and 13. The full examples directory includes 37 programs in each language. Each is a teaching example with bounded inputs. These standalone files are separate from Forge. Full C++17 examples may exceed the teaching interpreter’s capabilities.

## Checks

Optional tests use Node 20 or later. Run from the project root.

```bash
node tests/check.cjs
node tests/ui-test.cjs
```

The first checks lesson and assessment metadata, generated frames, sample outputs, seeded cases and graph results. The second uses a minimal simulated DOM to exercise route and control logic. These tests do not validate actual browser layout, persistent storage, audio hardware or external image downloads. The V2.1 release recorded outputs for the 74 unchanged example files, with C++17 using g++ and Python using Python 3. The saved output fixture represents the default datasets.

## Scope

The 37 studio lessons cover 34 DSA roadmap entries plus three companions. Six retain an alternate original lab through the Guide. The original PRISM catalogue has 62 labs and 186 assessment questions across 603 roadmap topics. Many other roadmap entries are still outlines. This release is a static local application and has no cloud account or automatic device sync.
