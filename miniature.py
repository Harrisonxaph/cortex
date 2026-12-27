"""Educational CPU scalar network. Rebuild the graph after each update."""
from random import Random
from scalar import Value


class Neuron:
    def __init__(self, width, rng):
        self.weights = [Value(rng.uniform(-1, 1)) for _ in range(width)]
        self.bias = Value(0.0)

    def parameters(self):
        return self.weights + [self.bias]

    def forward(self, inputs):
        if len(inputs) != len(self.weights):
            raise ValueError('Expected one input per weight')
        total = self.bias
        for w, x in zip(self.weights, inputs):
            total = total + w * x
        return total


class Layer:
    def __init__(self, width, size, rng, hidden):
        self.units = [Neuron(width, rng) for _ in range(size)]
        self.hidden = hidden

    def forward(self, inputs):
        sums = [unit.forward(inputs) for unit in self.units]
        return [s.tanh() for s in sums] if self.hidden else sums

    def parameters(self):
        return [p for unit in self.units for p in unit.parameters()]


class Network:
    def __init__(self, sizes, seed=11):
        if len(sizes) < 2 or min(sizes) < 1:
            raise ValueError('Supply positive input and output widths')
        rng = Random(seed)
        self.layers = []
        for i in range(1, len(sizes)):
            hidden = i < len(sizes) - 1
            self.layers.append(Layer(sizes[i-1], sizes[i], rng, hidden))

    def forward(self, inputs):
        for layer in self.layers:
            inputs = layer.forward(inputs)
        return inputs

    def parameters(self):
        return [p for layer in self.layers for p in layer.parameters()]

    def step(self, rate):
        for p in self.parameters():
            p.data -= rate * p.grad
            p.grad = 0.0

    def __repr__(self):
        return f'Network({len(self.parameters())} parameters)'


def squared_error(predicted, target):
    difference = predicted - target
    return difference * difference


def mse(outputs, targets):
    if not outputs or len(outputs) != len(targets):
        raise ValueError('Supply matching nonempty lists')
    return sum(squared_error(p, y) for p, y in zip(outputs, targets)) / len(outputs)
