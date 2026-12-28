# AXIOM · OPEN

[![GitHub repository](https://img.shields.io/github/repo-size/VIKNESHRAJD/AXIOM?label=repository)](https://github.com/VIKNESHRAJD/AXIOM)
[![Last commit](https://img.shields.io/github/last-commit/VIKNESHRAJD/AXIOM)](https://github.com/VIKNESHRAJD/AXIOM/commits/main/)

**Explore a concept, change one input, and explain the result.** AXIOM is a browser-based learning environment for computer science, data science and AI engineering. Students can trace code, inspect individual confidence intervals and train a small neural network without creating an account.

[Live site](https://vikneshrajd.github.io/AXIOM/) · [First experiment](docs/GUIDE.md) · [Contribute](CONTRIBUTING.md) · [Build notes](docs/RELEASE.md)

This source distribution is **5.2.0** (ORACLE candidate until reviewed and tagged). The hosted version can differ. Check the version in the header or browser title. The bare URL opens Home; direct hash links open individual workspaces.

![Three rotating course paths in the AXIOM learning universe](docs/screens/universe.png)

Open [Infinity](docs/INFINITY.md) to connect the existing curriculum, labs, research and career practice.

Open [Genome](docs/GENOME.md) for a personal skill map, diagnostic practice and a study sprint.

See the [Oracle guide](docs/ORACLE.md) for tutoring, debugging and mock exams.

## Try it in two minutes

Open **index.html** from the extracted archive. In Compiler, run the Python sum example with input 5. Drag the replay slider to the last frame. The running total should be 15. Change the input to 6, leave the expected output at 15, and explain the mismatch before updating the test.

| Explore | Try this | Inspect |
|---|---|---|
| Computer Science | Courses → Computer Science → Genesis, Forge or Apex | C++, algorithms, OS and networking. Use Orbit to compare FIFO with LRU. |
| Data Science | Quantum → Confidence intervals | Compare 40 simulated intervals against the mean, then open the numerical table. |
| AI Engineering | Helix → Forward → Backpropagate → Apply update | Track one weight, prediction and mean loss. |
| Programming | Compiler, Arena and Forge | Replay marked variables, solve challenges or query an in-memory SQL database. |
| Skill mapping | Genome | Evidence-linked domains, checkpoints, study sprints and project blueprints. |
| Connected learning | Infinity | Guided journeys, workspace constellation, searchable launchpad and local focus records. |
| Research | Academia | Plan experiments, compute uncertainty, compare matched ablations and record reproducibility evidence. |
| Practice | Singularity → Pulse | Pick a track, answer six questions and retry mistakes. Interviews use self-assessment. |

![Confidence intervals plotted with the coverage summary and controls](docs/screens/quantum.png)

![C++ Fibonacci example with a recorded variable frame](docs/screens/compiler.png)

## Run and develop

Use a modern browser with JavaScript, Canvas 2D, Web Workers and local storage for persistence. No build is required for the standalone file. On a shared machine use a separate profile. Open the extracted directory in Terminal for a consistent local origin.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost](http://127.0.0.1:8000/). The standard images and Compiler interpreters are embedded. Original photographs and Forge Python/SQL may require internet access. Skulpt and JSCPP implement subsets. Use trusted examples only. Progress is browser-local. See [privacy](SECURITY.md) and [limitations](docs/AUDIT.md).

For development use Python 3.10+ and Node 22 or 24. No npm install is needed for the core suite.

```sh
python3 scripts/build.py
python3 scripts/check.py
```

```mermaid
flowchart LR
    Source["src + embedded assets"] --> Build["Python assembler"]
    Build --> HTML["index.html"]
    HTML --> Router["Hash router"]
    Router --> Labs["Labs & courses"]
    Labs --> State["Local progress"]
    Labs --> Worker["Isolated runner"]
```

| Directory | Contents |
|---|---|
| src | Ordered classic JavaScript, HTML template and styles |
| assets | Embedded runtimes, images and attribution |
| tests and examples | Node checks, browser scenarios and Python/C++ exercises |
| scripts | Build, verification, inventory, packaging and optional labels |
| docs and .github | Guides, screenshots, forms and automation |

## Maintainers and educators

[Architecture](docs/ARCHITECTURE.md) · [Testing](docs/TESTING.md) · [Release guide](docs/DEPLOY.md) · [Workshop](docs/COMMUNITY.md) · [Roadmap](ROADMAP.md) · [Support](SUPPORT.md)

Maintained by [VIKNESHRAJD](https://github.com/VIKNESHRAJD). See [governance](GOVERNANCE.md) and [community standards](CODE_OF_CONDUCT.md). Cite the software using [CITATION.cff](CITATION.cff) and include the exact commit, module and experiment settings.

Original AXIOM work is provided under [MIT](LICENSE). Keep the [third-party notices](THIRD_PARTY_NOTICES.md), [asset credits](assets/CREDITS.md) and embedded notices. Review [dependency provenance](docs/DEPENDENCIES.md) before redistributing a modified build.

## Scholar study workspace

Open Scholar from Home, the menu or the laboratory footer. Choose a path and an estimated daily study budget, generate seven dates, then review suggested topics and record experiments in the project studio. Your local curriculum checkboxes are shared with the existing course pages. Export a Markdown worksheet for classroom use; private notes are deliberately omitted. See [Scholar guide](docs/SCHOLAR.md).

## Mentor and Architect

Open `#/mentor` for adaptive review and `#/architect` for request-flow experiments. See [the learning systems notes](docs/MENTOR-ARCHITECT.md).

## Tensor deep learning studio

Open `#/tensor` to inspect eight numerical experiments. See [the Tensor notes](docs/TENSOR.md) for formulas, assumptions and limits.

## Career placement workspace

Open `#/career` for role-specific practice, coding and SQL exercises, timed written mock interviews and portfolio review. See [Career notes](docs/CAREER.md).

LUCID standardizes card corners, spacing, keyboard focus and pointer feedback in light and dark appearances.

### ACADEMIA — scientific research workspace

Open Academia from Home, Menu or the main navigation. Eight modules cover protocol drafting, two-sided t-tests, probability and sampling, approximate sample-size planning, binary model evaluation, matched-seed ablation, literature notes and reproducibility records. User-entered evidence stays local; synthetic examples are clearly marked. See [Academia guide](docs/ACADEMIA.md).
