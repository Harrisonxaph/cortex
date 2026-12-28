# Neural Network Spec

Use row batches X [batch,in], weights W [out,in], bias [out]. Z = X Wᵀ + b. Apply activation elementwise. Inspect inputs, weights, bias, sum, activation, target and defined loss, gradient, old/new parameters, formula, code and runtime. Separate forward and reverse playback.

The builder bounds hidden depth at three and uses width two. Disabled connections contribute zero. Disabled units return zero and propagate zero. A unit may show its hypothetical sum while disabled. The inspector differentiates half the sum of squared outputs with zero targets. Training in 020 instead uses mean full squared or mean absolute error on one scalar output per example. The factors for the derivative are 2 times the residual and its sign respectively. The scalar framework clears gradients before each backward pass. PyTorch accumulates by default. Rebuild the graph after every update.
