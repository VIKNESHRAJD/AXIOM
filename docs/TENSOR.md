# Tensor deep-learning studio

All experiments are numerical teaching models computed locally in JavaScript. No neural-network weights, training datasets, production tokenizers or external inference services are shipped.

- **Tokenization:** frequent adjacent character-pair merges learned from the current sample. Spaces become a visible marker and merge occurrences are non-overlapping.
- **Attention:** two fixed two-dimensional projections of the illustrative vectors, Q=K=V, score dot product divided by sqrt(2), optional causal mask, temperature softmax and weighted output.
- **Convolution:** seven-by-seven binary image, three fixed three-by-three kernels, configurable stride and zero padding. Cross-correlation is used, not flipped-kernel mathematical convolution.
- **Recurrent network:** scalar tanh recurrence and chain-rule derivatives of the final hidden state. Gradients are analytic, not a trained RNN.
- **Embeddings:** nine manually assigned 2D coordinates and exact cosine similarity.
- **Optimization:** quadratic objective with anisotropic curvature, plain gradient descent or momentum, adjustable steps and learning rate.
- **Selective state space:** scalar recurrent memory with constant or input-dependent injection gate. This illustrates selection only, not Mamba-2's structured state-space layers, discretization or hardware-aware scan.
- **Decoding:** fixed logits, top-k truncation, temperature softmax and a reproducible seeded categorical sample. No LLM produces the tokens.

Parameter changes are included in the existing local progress backup. Input-image edits and selected inspection cells are session-only. No account or server is needed.
