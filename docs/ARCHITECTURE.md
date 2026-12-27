# Developer guide and architecture decisions

## 1. Assembly

```mermaid
flowchart LR
  A[page.html] --> D[build.py]
  B[style.css and ordered JS] --> D
  C[Asset bytes] --> D
  D --> E[Single standalone file]
```

The classic scripts share a lexical scope. src/order.txt is the dependency order. The assembler substitutes templates, inserts exactly one application script and encodes local assets as base64. This preserves file URL use and avoids a runtime module-fetch requirement. Edit sources, regenerate, and commit both inputs and output. Module boundaries are extraction boundaries, not independent packages. Whitespace changes at boundaries matter.

## 2. Application workflow

```mermaid
flowchart LR
  URL[Fragment] --> R[Clean previous screen]
  R --> T{Route}
  T --> C[Curriculum]
  T --> N[Nexus lab]
  T --> F[Recovery link]
  N --> H[Register cleanup]
```

routes.js dispatches hash changes. navigation.js builds the experiment selector. New labs need an entry, a route handler and teardown for every timer, observer and event listener. Give controls labels and provide a nonvisual interpretation.

## 3. Data flow

```mermaid
flowchart LR
  Input[Controls] --> Model[Computation]
  Model --> Metrics[Numbers and text]
  Model --> Draw[Canvas]
  Code[Editor] --> Sandbox[Sandboxed iframe]
  Sandbox --> Worker[Worker]
  Worker --> Log[Console and replay]
```

engine.js supplies simulation routines. compiler.js prepares source and standard input. worker.js loads selected runtimes and returns output or errors. Watch comments insert prints, so they are for simple scalar exercises. They can alter the output stream. Never expose tokens to a worker.

## 4. Progress

```mermaid
flowchart TD
  Load[Read storage] --> V{Valid root and known sections?}
  V -->|yes| M[Merge saved fields with defaults]
  V -->|no| W[Warn and block overwrite of that record]
  M --> E[Edit topic or practice]
  E --> K{Record}
  K --> A[axiom-v1]
  K --> B[axiom40]
```

start.js merges defaults and known sections without changing topic IDs. singularity.js keeps older Pulse data separate. Validation is structural and partial. Future migrations should read old fixtures, preserve unknown keys and write a new key only after validating a round trip. Never wipe all origin data.

## 5. Assessment invariant

```mermaid
flowchart LR
  Bank[Question record] --> S[Shuffle indexes 2 3 4]
  S --> Choice[Choose by answer identity]
  Choice --> Test{Index 2?}
  Test -->|yes| Remove[Remove from review]
  Test -->|no| Add[Keep for retry]
  Remove --> Score[Record completed score]
  Add --> Score
```

The invariant in singularity.js is [topic, prompt, correct, distractor, distractor, explanation]. Display letters are never answer keys. V4.2.1 separated invalid earlier history. Browser tests match visible text against independent expected answers.

## 6. Neural learning

```mermaid
flowchart LR
  X[Four logic rows] --> A[Affine + tanh]
  A --> P[Sigmoid]
  P --> L[Cross entropy]
  L --> G[Backpropagate]
  G --> U[Average gradients and update]
  U --> A
```

neuron.js computes the output residual p − y. A hidden derivative multiplies the weighted downstream residual by 1 − a². Each update subtracts learning rate times mean gradient. Numerical checks use central differences. The 15 × 15 loss slice temporarily changes two weights, restores them in a finally block and holds the others constant. This is not a global optimum search.

## 7. Verification and distribution

```mermaid
flowchart LR
  PR[Pull request] --> CI[Build and Node checks]
  PR --> Engines[Browser matrix]
  CI --> Review[Human review]
  Engines --> Review
  Review --> Main[Main]
  Main --> Gate[Run core checks again]
  Gate --> Pages[Pages artifact]
  Tag[Tag push] --> Zip[Source and HTML checksums]
```

Set required checks in repository settings if desired. Workflows alone do not enforce branch protection. The Pages workflow repeats the core suite. It does not wait on the separate browser matrix after a direct push.

## 8. Contribution workflow

```mermaid
flowchart LR
  Case[Example problem] --> Check[Reproduce]
  Check --> Test[Add regression]
  Test --> Change[Patch source]
  Change --> Review[Review evidence]
  Review -->|revise| Test
  Review -->|approved| Merge[Merge]
```

## Mathematical and algorithm notes

Quantum uses a seeded normal draw for sample means, with known σ. At n = 25 and σ = 2, SE = σ/√n = 0.4. A two-sided 95% interval uses the critical value 1.959963985. Width is 2 × 1.959963985 × 0.4 ≈ 1.568. Coverage counts unrounded endpoints. For seed 42, 37 of 40 cover the mean. The confidence level describes repeated sampling. Normal probability uses composite Simpson quadrature. PCA centers two-dimensional points and rotates to the major covariance axis.

Matrix uses scaled dot products and masks future keys before softmax. Orbit routing adds per-link delays and compares two fixed paths. Its scheduling assumes all arrivals at zero with no switching cost. Bubble and insertion replay count comparisons rather than wall time. Read the adjacent model tests before changing a numerical convention.
