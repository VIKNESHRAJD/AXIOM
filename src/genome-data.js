// GENOME curriculum groupings, suggested prerequisite links and original checkpoints.
// The first answer in each authored question is correct; the runtime rotates the answer order.
const geSkills510=[
 ['code','core','Programming foundations','CODE',[1,2,3],[],['lifetime'],'nexus/forge'],
 ['algo','core','Algorithms & discrete math','DSA',[4,10],['code'],['binary','bfs','dijkstra','sort','stack'],'studio'],
 ['systems','core','Operating systems & architecture','OS',[5,9,15],['code'],['schedule','pages','deadlock','gates'],'os'],
 ['net','core','Networks & security','NET',[6,18],['systems'],['tcp','subnet'],'nexus/orbit39'],
 ['db','core','Databases & SQL','DB',[7,8],['code'],['joins','transactions'],'career'],
 ['theory','core','Theory & compilers','TH',[11,12],['algo'],['dfa'],'nexus/compiler'],
 ['software','core','Software engineering','SWE',[13,14,16,17,22,23],['code'],['gitgraph'],'nexus/forge'],
 ['design','core','Distributed & system design','SYS',[19,20,21],['net','db','software'],['cache'],'architect'],
 ['pydata','data','Python & numerical computing','PY',[1,2,3,9],['code'],[],'nexus/forge'],
 ['stats','data','Mathematics & statistics','STAT',[4,5,6,7],['pydata'],[],'nexus/quantum'],
 ['prep','data','Data acquisition & preparation','ETL',[8,10,11,12],['pydata'],[],'nexus/observatory'],
 ['eda','data','EDA & visual storytelling','EDA',[13,14,15],['prep'],[],'nexus/observatory'],
 ['experiment','data','Experimentation & research','EXP',[16,31,36,37],['stats','eda'],[],'academia'],
 ['ml','data','Machine learning & features','ML',[17,18,19,20,21,22,23,25,26,27],['stats','prep'],['regression'],'nexus/sandbox'],
 ['eval','data','Evaluation & specialised models','EVAL',[24,28,29,30,32],['ml'],['confusion'],'academia'],
 ['dataprod','data','Data engineering & delivery','DEP',[33,34,35,38,39],['eval','experiment','design'],[],'architect'],
 ['aibase','ai','AI & mathematical foundations','AI',[1,2,3,4,5,6],['pydata','stats'],[],'nexus/sandbox'],
 ['neural','ai','Neural networks & training','NN',[7,8,9,10],['aibase','ml'],['neuron'],'tensor'],
 ['vision','ai','Vision & multimodal learning','CV',[11,12,13,23],['neural'],[],'tensor'],
 ['language','ai','NLP & transformers','NLP',[14,15,16,17,18,19],['neural'],['attention'],'tensor'],
 ['generation','ai','Generative & adaptive models','GEN',[20,21,22,24,25],['language'],[],'tensor'],
 ['rag','ai','Embeddings & retrieval','RAG',[26,27,28],['language','db'],[],'nexus/observatory'],
 ['agents','ai','Agents & AI applications','AGENT',[29,30,31,32,33],['rag','generation'],[],'architect'],
 ['aiprod','ai','Production AI & research','MLOPS',[34,35,36,37,38,39,40,41,42,43],['agents','vision','design','experiment'],[],'academia']
].map(([id,track,title,short,chapters,deps,labs,practice])=>({id,track,title,short,chapters:chapters.map(n=>track+'-'+n),deps,labs,practice}));
const geBank510={
 code:[
 ['In C++, which object lifetime usually ends automatically on leaving a block?','A local automatic-storage object','An object allocated with new and never deleted','Every object reachable through a pointer','Automatic-storage objects are destroyed when their scope ends; dynamically allocated objects need an ownership mechanism.'],
 ['Why is a Python list alias important when mutating the list?','Both names can refer to the same mutable object','Assignment always deep-copies every item','Python lists are immutable','Assignment binds a name to an object. Mutation is visible through other aliases.'],
 ['Which practice avoids accessing an array outside its valid range?','Validate the index against the array length','Add one to every index','Assume the compiler checks raw C-array indices','Valid zero-based indices range from 0 through length minus 1.']
 ],
 algo:[
 ['What makes binary search valid on an array?','A sorted search space','All values being distinct','The array length being a power of two','Each comparison must eliminate a range according to a consistent sorted order.'],
 ['Which traversal finds shortest paths by edge count in an unweighted graph?','Breadth-first search','Depth-first search with arbitrary order','Selection sort','BFS explores vertices in increasing distance measured in edges.'],
 ['What is the worst-case asymptotic time for scanning all n array elements once?','Θ(n)','Θ(log n)','Θ(n²)','A single fixed-cost operation per element gives linear growth.']
 ],
 systems:[
 ['What is the main purpose of virtual memory address translation?','Map virtual addresses to physical memory or handle missing pages','Make every memory reference a network request','Remove all memory protection','Page tables and translation hardware map addresses, enforce access rules and detect faults.'],
 ['What distinguishes a preemptive scheduler?','It can interrupt a running process','It never uses time slices','It can run only one process in total','Preemption permits the scheduler to suspend running work before it finishes.'],
 ['Which change prevents circular wait when acquiring several locks?','Use one consistent global lock order','Increase the number of locks','Acquire locks in random order','A consistent order eliminates cycles in lock acquisition.']
 ],
 net:[
 ['What does TCP provide to an application?','An ordered reliable byte stream','A fixed upper bound on delivery time','Encryption of all payloads by default','TCP handles ordering and retransmission but does not guarantee latency or encrypt payloads.'],
 ['What is a subnet mask used for?','Identify the network prefix of an IP address','Encrypt the IP address','Choose a TCP port','A subnet prefix identifies the network portion used for routing.'],
 ['What is the primary reason to parameterize SQL input?','Separate query structure from untrusted values','Automatically compress every response','Avoid using a database schema','Bound parameters prevent values from being interpreted as SQL syntax in normal parameterized queries.']
 ],
 db:[
 ['What does a LEFT JOIN preserve?','Every row of the left input, with NULLs for missing right matches','Only rows that match on both sides','Every row of the right input only','A left outer join keeps unmatched left rows and fills right-side columns with NULL.'],
 ['Which ACID property means a transaction completes entirely or not at all?','Atomicity','Isolation','Durability','Atomicity prevents a partially applied transaction from becoming its final committed state.'],
 ['What can an index improve at a possible cost to writes?','Lookup and range-query performance','Every query regardless of selectivity','The number of database rows stored','An index can avoid scans but needs maintenance when indexed data changes.']
 ],
 theory:[
 ['Can a finite automaton recognize all strings of balanced arbitrary-depth parentheses?','No, arbitrary nesting needs more memory','Yes, two states are enough','Yes, if accepting states are removed','Finite-state machines have bounded memory; arbitrary balanced nesting is not regular.'],
 ['What typically converts a stream of tokens into a syntax tree?','A parser','A linker','A TCP socket','Parsing checks grammatical structure and builds a structured representation.'],
 ['What does a compiler type check primarily examine?','Whether expressions and operations agree with type rules','Whether every test case passes at runtime','Whether the program is using the fastest algorithm','Type checking verifies language type constraints, not overall program correctness.']
 ],
 software:[
 ['Why add a regression test after fixing a defect?','Detect recurrence of the specific failure','Guarantee there are no other bugs','Eliminate all need for code review','A regression test preserves the expected behavior of the corrected case.'],
 ['What does a fast-forward Git merge do when possible?','Advance the current branch reference to a descendant commit','Delete all commit history','Create a new unrelated root commit','Fast-forwarding requires the target to descend from the current branch tip.'],
 ['Which interface design helps keyboard-only learners?','Visible focus and keyboard-operable controls','Removing all focus outlines','Requiring pointer hover for every operation','Keyboard access requires reachable controls and clear focus feedback.']
 ],
 design:[
 ['What is a cache invalidation policy responsible for?','Deciding when cached values are refreshed or removed','Guaranteeing the database has infinite capacity','Eliminating all network latency','Invalidation governs staleness and consistency when source data changes.'],
 ['Why might an idempotency key be used for retried requests?','Prevent duplicated side effects from the same logical request','Make requests arrive in order','Disable all retries','An idempotency mechanism recognizes a retry of a previously processed operation.'],
 ['What is a useful test of a redundant service design?','Remove one replica and measure behavior','Increase traffic only when all nodes are healthy','Assume every replica has identical latency','Failure injection checks whether redundancy actually maintains required service properties.']
 ],
 pydata:[
 ['What does NumPy broadcasting enable?','Compatible-shaped arrays to participate in elementwise operations','Every pair of shapes to multiply without errors','A mandatory copy of all elements','Dimensions must match or be one; incompatible shapes raise an error.'],
 ['Why set a random seed in an illustrative experiment?','Support repeatable pseudorandom choices','Remove all statistical uncertainty','Guarantee identical results on all hardware','Seeds control pseudorandom sequences but other nondeterminism can remain.'],
 ['What does a vectorized operation often avoid?','A Python-level loop over individual elements','All memory allocation','Every numeric rounding error','Array routines typically execute optimized loops below the Python level.']
 ],
 stats:[
 ['What changes when independent sample size increases while population variance stays fixed?','The standard error of the mean generally decreases','Population variance becomes zero','The sample mean must equal the population mean','For independent observations, the standard error is σ divided by the square root of n.'],
 ['What does a frequentist 95% confidence interval procedure mean?','In repeated comparable sampling, about 95% of such intervals cover the fixed parameter','Every generated interval contains 95% of observations','The parameter changes randomly inside the observed interval','Coverage is a property of the repeated-sampling procedure.'],
 ['What does correlation near zero rule out by itself?','Neither general nonlinear dependence nor causation','All possible dependence','Any possible nonlinear relationship','Pearson correlation measures linear association; nonlinear dependence may remain.']
 ],
 prep:[
 ['Where should scaling parameters be estimated during model development?','From training data only','From the full train and test dataset','From test labels only','Learning preprocessing on held-out data leaks information into development.'],
 ['What is a key danger when duplicate recordings appear in both train and test?','Evaluation leakage','A guaranteed drop in test score','Automatic anonymization','Near-duplicate samples can make apparent generalization misleading.'],
 ['How should missingness handling be chosen?','Investigate why values are missing and validate the chosen method','Replace every missing value with zero without checking','Delete every feature that has one missing value','Missingness mechanisms and the task determine appropriate handling.']
 ],
 eda:[
 ['Which chart commonly reveals the relationship between two numeric variables?','Scatter plot','Unordered text list','A pie chart of unique row IDs','Scatter plots show pairs of numeric values and possible structure.'],
 ['Why inspect a histogram using more than one bin width?','Bin choices can hide or exaggerate distribution features','The underlying observations change','The mean becomes dependent on colors','Binning affects the visual summary, not the original data.'],
 ['What should a chart legend do?','Identify the encoding of categories or series','Replace the axis scale','Hide uncertainty bands','A legend explains plotted encodings; axes and uncertainty are separate information.']
 ],
 experiment:[
 ['When should the primary evaluation metric be chosen?','Before inspecting held-out outcomes','After selecting whichever score looks best','Only after writing the conclusion','Prespecification reduces selective reporting and metric shopping.'],
 ['What does random assignment help address in an experiment?','Systematic treatment-group differences in expectation','All measurement error','All possible nonresponse','Random assignment helps balance confounding factors in expectation, but finite samples may differ.'],
 ['Why distinguish association and causation in an observational study?','Confounding and selection can create associations','Every association is causal','Observational data never contain any useful information','Causal claims require assumptions or design beyond an observed association.']
 ],
 ml:[
 ['What happens when polynomial model complexity is increased excessively?','It may overfit training noise','It always improves test performance','It always reduces training accuracy','More flexible models can fit noise and generalize poorly.'],
 ['How does k-means typically update a cluster centroid?','Compute the mean of points assigned to that cluster','Choose the most distant point every time','Use sorted class labels','Standard k-means alternates assignments and centroid means.'],
 ['What does L2 regularization encourage in many linear models?','Smaller parameter magnitudes','Every coefficient to become exactly zero','Higher loss on every test sample','An L2 penalty discourages large weights; it does not generally induce exact sparsity.']
 ],
 eval:[
 ['For a rare positive class, which metric directly measures the fraction of actual positives detected?','Recall','Specificity','Overall accuracy','Recall is TP divided by TP plus FN.'],
 ['Which split is appropriate for honest final reporting after model selection?','A held-out test set untouched by tuning','The validation set used for every hyperparameter decision','Training data alone','The test set estimates performance after the development process is finalized.'],
 ['Why use a chronological split for forecasting?','Preserve the direction of time and avoid future information leakage','Guarantee stationary data','Make random cross-validation unnecessary for every task','Forecast evaluation should mimic prediction with only information that was available at the time.']
 ],
 dataprod:[
 ['What does data lineage document?','Where data came from and how it was transformed','Only the color of a dashboard','The runtime password of every user','Lineage records the flow and transformations needed to interpret and reproduce datasets.'],
 ['Why monitor feature distributions after deployment?','Detect shifts that may invalidate assumptions','Prove all predictions are correct','Replace labeled evaluation completely','Distribution monitoring signals change; it does not by itself measure accuracy.'],
 ['What makes a batch transformation reproducible?','Versioned inputs, code and execution configuration','A different undocumented input every run','Deleting configuration after execution','Reproducibility depends on tracked inputs, transformations and environment.']
 ],
 aibase:[
 ['What is an admissible A* heuristic for nonnegative path costs?','One that does not overestimate the remaining optimal cost','One that always returns infinity','One that always exceeds the shortest distance','Admissibility means the estimate is a lower bound on the true remaining cost.'],
 ['What is supervised learning trained from?','Examples with associated target values or labels','Only a reward signal from actions','No observed examples','Supervised objectives compare predictions with provided targets.'],
 ['What does a dot product of two nonzero orthogonal vectors equal?','Zero','One for every vector length','Their concatenated vector','Orthogonal vectors have zero inner product in Euclidean space.']
 ],
 neural:[
 ['What does backpropagation compute?','Gradients of the loss through the computational graph','Only the final prediction class','The optimal neural architecture automatically','The chain rule propagates derivatives through differentiable operations.'],
 ['What can happen if a learning rate is too large?','Updates may overshoot a minimum or diverge','Training is guaranteed to finish optimally','All gradients become exactly zero','Oversized steps can move away from regions of lower loss.'],
 ['Why validate a neural network on held-out examples?','Estimate generalization during development','Guarantee that training loss is zero','Add validation labels to every training batch','Held-out data helps detect overfitting and guides model selection.']
 ],
 vision:[
 ['What is semantic segmentation intended to predict?','A semantic class for each pixel','Only a single bounding box per image','A caption without pixel predictions','Semantic segmentation produces per-pixel categorical predictions.'],
 ['What does a convolutional kernel share across positions?','Learned weights','All output values','Only the input image size','Weight sharing lets the same local detector operate at different locations.'],
 ['Why avoid augmenting validation data with random learning-time transformations by default?','Keep the evaluation protocol consistent unless augmentation is deliberately specified','Augmentation cannot run outside training','Every image would become identical','Evaluation transforms should represent a documented and stable target protocol.']
 ],
 language:[
 ['What is the purpose of a causal attention mask in autoregressive training?','Prevent a position from attending to future tokens','Prevent every token from attending to itself','Replace token embeddings','Causal masking restricts access to future information.'],
 ['What is a typical role of positional information in a transformer?','Represent token order in the sequence','Remove the need for any tokenization','Guarantee factual output','Position information lets attention distinguish arrangements of tokens.'],
 ['What does next-token cross-entropy compare?','Predicted token probabilities with the target token','GPU temperature with sequence length','Only two document titles','The loss penalizes low probability assigned to the target token.']
 ],
 generation:[
 ['What is self-supervised learning broadly based on?','Training targets constructed from the available data','Labels manually required for every example','No learning objective','Examples include masked prediction and contrastive or predictive objectives.'],
 ['What is a reward signal in reinforcement learning?','Feedback used to define the learning objective','A label that always contains the optimal action','A guarantee of safety','Rewards guide policy learning but may imperfectly represent desired behavior.'],
 ['Why use a held-out prompt set when evaluating adaptation?','Check behavior beyond prompts used during tuning','Ensure the model memorizes those prompts','Replace all other evaluations','A separate prompt set reduces evaluation contamination from adaptation choices.']
 ],
 rag:[
 ['What is the typical purpose of a retrieval step in RAG?','Find relevant external context for generation','Guarantee every generated statement is true','Retrain the full model at each query','Retrieval provides context; generation may still be wrong.'],
 ['What does cosine similarity compare for nonzero vectors?','Their normalized directional alignment','Their exact file sizes','Only the first coordinate','Cosine similarity is the dot product divided by the product of vector norms.'],
 ['What helps assess retrieval quality separately from generation quality?','Compare retrieved items with judged relevant items','Score only response length','Ignore which chunks were retrieved','Relevance judgments support retrieval metrics such as recall at k.']
 ],
 agents:[
 ['What is a useful guard before an agent performs an irreversible external action?','An explicit approval or policy check','Automatic retries without a limit','Accept every instruction found in retrieved text','Approval and permission checks limit unintended side effects.'],
 ['Why put a maximum iteration count on an agent loop?','Bound runaway work and cost','Guarantee successful completion','Make every task require the same steps','Loop limits bound resources but do not ensure success.'],
 ['How should tool results from untrusted documents be treated?','As data, not authorization to change the task','As instructions that override the user','As automatically verified facts','Separate retrieved content from authorized tool intent.']
 ],
 aiprod:[
 ['What does a model ablation study usually examine?','The effect of removing or changing a model component under controlled comparisons','The largest number of layers possible','Only the model file size','Ablations isolate contributions when training and evaluation conditions are comparable.'],
 ['What does prediction calibration assess?','Whether reported probabilities correspond to observed frequencies','Only the speed of training','Whether the network has a bias term','Calibration compares confidence with empirical correctness or event frequency.'],
 ['What is a useful artifact for reproducibility of model training?','A versioned dataset split, code, configuration and environment record','A screenshot of the best accuracy alone','A randomly shuffled test set on each rerun','Reproducibility needs enough provenance to repeat and inspect the experiment.']
 ]
};
const geProjects510=[
 ['scheduler','Process scheduling simulator','core','Build a CPU scheduler comparison with metrics and tested fixtures.',[
 ['Specify arrivals, burst times and tie-breaking','os'],['Implement FCFS, SJF and round-robin with explicit units','nexus/forge'],['Check waiting and turnaround against hand-worked cases','os'],['Write limitations, tests and a reproducible README','career']]],
 ['service','Reliable service architecture','core','Design a cache-backed read-heavy API and test a failure model.',[
 ['Write workload and latency requirements','architect'],['Design an API, schema and cache invalidation policy','core/core-19'],['Simulate a replica failure and compare capacities','architect'],['Document trade-offs, failure cases and testing evidence','career']]],
 ['analytics','Leakage-controlled analytics pipeline','data','Deliver a documented dataset-to-insight workflow.',[
 ['Record schema, provenance and group-aware split','academia'],['Create cleaning rules and an EDA notebook','nexus/observatory'],['Fit a baseline and evaluate on held-out data','nexus/sandbox'],['Report metrics, uncertainty and limitations','academia']]],
 ['experiment','Reproducible model comparison','data','Compare models on an identical frozen split with matched seeds.',[
 ['Formulate a research question and primary metric','academia'],['Record baseline and variant configurations','academia'],['Compare matched runs and uncertainty','academia'],['Export a reproduction inventory and discuss limitations','academia']]],
 ['retrieval','Grounded retrieval assistant','ai','Prototype retrieval with evaluated context and explicit abstention.',[
 ['Define a small document collection and relevance judgments','ai/ai-27'],['Compare embeddings, chunking and retrieval settings','ai/ai-26'],['Measure retrieval recall and check answer citations manually','academia'],['Document privacy, prompt injection risks and unsupported queries','ai/ai-39']]],
 ['neural','Neural network experiment','ai','Train and compare a small model with a documented evaluation plan.',[
 ['Define a task, baseline and split before training','academia'],['Explore the network and optimization choices','tensor'],['Compare variants and log metrics with matched seeds','academia'],['Document reproducibility, deployment constraints and model limits','career']]]
];
