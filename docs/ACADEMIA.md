# ACADEMIA (V4.9.0)

The research workspace is intended for learning and drafting reproducible experiments. Open the Academia route from Home, Menu, the main navigation or the search field. It works offline and uses ordinary browser storage. No model training, paper retrieval, external verification, preregistration service or cloud synchronization is performed.

| Module | Working tools |
|---|---|
| Protocol | Research question, hypothesis, method, outcome, ethics and limitations |
| Hypothesis testing | Two-sided Welch, paired and one-sample t-tests, estimated difference, standard error, degrees of freedom, p-value, individual confidence interval and descriptive standardized difference |
| Math | Normal density and shaded interval probability; seeded sample means of an exponential population |
| Experimental design | Approximate normal-theory sample size for balanced independent groups, attrition adjustment, split guidance and leakage checklist |
| Model evaluation | Binary probability predictions, confusion matrix, accuracy, sensitivity, specificity, precision, F1, balanced accuracy, ROC-AUC, average precision and Brier score |
| Ablation | Matched seed-level scores, paired differences and individual intervals, Holm-adjusted p-values |
| Literature | Manual citation, method, dataset, metrics, limitations and research-gap records |
| Reproducibility | Manifest, checklist, manual run notes, saved computational summaries, export/import |

## Assumptions and formats

- Hypothesis tests require independent units (or truly matched differences for a paired test), reasonable distribution assumptions and estimated variability. Zero estimated variance cannot support ordinary t-inference. Small sample results need careful interpretation. A p-value does not measure the probability of the null being true. Failure to reject does not establish equivalence. Samples are capped at 2,000 observations each.
- The sample-size formula is a normal approximation for equal groups and standardized effect magnitude. It is not an exact power calculation and does not model clustered or repeated-measures designs.
- Evaluation accepts a plain header `label,score`, then up to 5,000 rows of binary labels and probabilities in [0,1]. Thresholds use score ≥ cutoff. Undefined denominators produce N/A. ROC uses tied score groups; average precision uses recall increments rather than trapezoidal PR-AUC. Select thresholds on validation, not test. Do not interpret calibration from Brier alone.
- Ablation accepts `variant,seed,metric`, followed by up to 5,000 rows, 2–30 variants and 2–500 matched seed labels. Every variant must have the exact reference seed set, with no duplicate seed within a variant. Report common splits, matched budgets and run protocol independently. Holm adjustment covers the planned comparisons, including non-testable comparisons conservatively. CIs are individual, not simultaneous. Scores are bounded to [0,1]; direction is descriptive, not an automatic proof of relative benefit.
- Synthetic example data in the inference, evaluation and ablation tools are educational examples, not measured results. ACADEMIA does not invent or retrieve citations. Verify all literature records and compare evaluation protocols.
- Research entries are stored in the existing AXIOM local state. Standard progress backups include research fields. The separate research JSON explicitly includes current raw inputs and notes, protocol, literature and run log. Each saved result contains computed summary and current manifest, not a complete historical copy of raw observations. Preserve external data, code and environment separately. Importing research replaces only research fields. Local storage is not an encrypted vault; avoid sensitive data and back up before clearing storage.

## Checks

`node tests/academia.cjs` checks numerical reference cases, ties, invalid inputs, deterministic replay, matched seed guards, Holm correction and state normalization. Browser scenarios visit the research modules, exercise controls and verify persistence. Full CI runs the existing regression suite as well. These tests do not establish expert peer review, scientific correctness for every design, or certification.
