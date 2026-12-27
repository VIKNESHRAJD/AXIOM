# Safety and privacy

Only the latest reviewed build is targeted for fixes. No response time is guaranteed. For a suspected vulnerability, use GitHub’s private “Report a vulnerability” option if enabled. Otherwise use a private contact published by the maintainer or ask for a private channel without technical details. Never post private evidence publicly. Include the release, affected component and impact with a minimal benign example. The maintainer confirms scope privately, prepares a regression check, patches, then coordinates disclosure.

## Local data and trust boundaries

AXIOM uses localStorage. axiom-v1 includes curriculum marks, notes, assessments, preferences and other activity. axiom40 holds the learning path, practice state, interview summaries and debugger draft. Other scripts on the same origin may access these keys. GitHub Pages projects under one host can share an origin. Avoid confidential content. Studio history is session memory. Progress exports are personal and may omit separate workspace records. Keep them outside Git.

Use browser developer tools to remove only axiom-v1 and axiom40 from Local Storage after making any needed backups, then reload. Clearing site data can also affect other applications. File URLs and private sessions may have different persistence rules. There is no account recovery.

The default build does not add telemetry. The host may log requests. Original-quality imagery may contact ESA/Webb. Forge Python and SQL load code from jsDelivr. External reading opens third-party websites. See [notices](THIRD_PARTY_NOTICES.md). Never run untrusted source or paste credentials. Worker, iframe, output and time limits reduce disruption but do not guarantee containment. Review dependencies and permission changes before merging. Do not execute PR content with deployment credentials.

## SENTINEL runtime boundaries

JavaScript, C++ and embedded Python use an opaque-origin sandboxed iframe and a blob worker with no external script or connection sources. Forge Python and SQL require their specific versioned CDN paths. Execution input/output limits and timeout handling are defense-in-depth: user code can still consume resources, and browser isolation is not a guarantee against malicious code. The learner assessment runs locally and must not be used as a tamper-resistant exam. A full dependency and transitive license audit remains open.
