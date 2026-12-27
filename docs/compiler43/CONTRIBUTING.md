# Contributing to Code Studio

Open index.html at #/nexus/compiler. Use a disposable browser profile for tests. The page is self-contained. No API keys or package install are needed for Studio.

1. Branch from main. Keep work scoped to one reproducible issue. Include browser version, input, expected result and actual result. Never include credentials or private code.
2. Edit the source functions directly in index.html. watch43 transforms marked lines, nxForge owns editor and run history, nxWorker handles execution, and parse43 separates the trace from program output. Preserve the sandbox and timeouts. Avoid reformatting embedded runtime strings.
3. From the project root run node tests/compiler43.cjs with Node 20 or newer. For the full archive run all tests with the shell loop in README.
4. To exercise the browser, open Studio in a fresh tab and run the reviewed tests/compiler-browser.js in its developer console. Expect eight runs and “All runs passed”. Also try stopping a program, changing a watchpoint and narrowing the window.
5. Include test results and screenshots for interface changes in your pull request. Keep library notices intact. Report potential security issues privately to the repository owner.
