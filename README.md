# AXIOM V2.3.1 · Prism

Use Launch 3D sorting lab on the home screen. Rotate with the visible arrow buttons, drag or keyboard. Select the 2D view button for the original plot. The purple laboratory panels use a mathematical 3D projection with per-item colours.

Drag the 3D view to orbit or use arrow keys. Shift-drag pans. Select a legend item to inspect a value. Use 2D view for the original diagrams and tables. Height shows magnitude in quantitative charts. Layout depth separates items in schematic diagrams. Regression depth represents signed residual.

Open index.html for the three learning paths. Press / or Command + K to find a lab, module or topic. The sound toggle enables interaction tones. The visual theme responds to the browser’s reduced motion preference. The trefoil is an embedded mathematical rendering. The Webb gallery needs internet or local assets. Run `bash download-images.sh` from the site folder to fetch the photographs for offline use.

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
cd "$HOME/Downloads/AXIOM-v2.3.1"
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

The default graph uses vertex indices 0 through 5 for A through F. Both programs print the distances 0, 3, 2, 8, 10 and 13. The full examples directory includes 37 programs in each language. Each is a teaching example with bounded inputs. The examples do not execute inside the browser.

## Checks

Optional tests use Node 20 or later. Run from the project root.

```bash
node tests/check.cjs
node tests/ui-test.cjs
```

The first checks lesson and assessment metadata, generated frames, sample outputs, seeded cases and graph results. The second uses a minimal simulated DOM to exercise route and control logic. These tests do not validate actual browser layout, persistent storage, audio hardware or external image downloads. The V2.1 release recorded outputs for the 74 unchanged example files, with C++17 using g++ and Python using Python 3. The saved output fixture represents the default datasets.

## Scope

The 37 studio lessons cover 34 DSA roadmap entries plus three companions. Six retain an alternate original lab through the Guide. AXIOM has 62 distinct labs overall and 186 assessment questions across 603 roadmap topics. Many other roadmap entries are still outlines. This release is a static local application and has no cloud account or automatic device sync.
