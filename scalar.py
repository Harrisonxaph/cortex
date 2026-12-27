"""Small scalar graph for teaching reverse differentiation."""
class Value:
    def __init__(self, data, parents=()):
        self.data = data
        self.parents = parents
        self.grad = 0.0

    def add(self, other):
        return Value(self.data + other.data, ((self, 1), (other, 1)))

    def multiply(self, other):
        links = ((self, other.data), (other, self.data))
        return Value(self.data * other.data, links)

    def order(self):
        seen = set()
        ordered = []

        def visit(node):
            if node in seen:
                return
            seen.add(node)
            for parent, slope in node.parents:
                visit(parent)
            ordered.append(node)

        visit(self)
        return ordered

    def backward(self):
        ordered = self.order()
        for node in ordered:
            node.grad = 0.0
        self.grad = 1.0
        for node in reversed(ordered):
            for parent, slope in node.parents:
                parent.grad += node.grad * slope

    def __add__(self, other):
        return self.add(as_value(other))

    __radd__ = __add__

    def __mul__(self, other):
        return self.multiply(as_value(other))

    __rmul__ = __mul__

    def __neg__(self):
        return self * -1

    def __sub__(self, other):
        return self + (-as_value(other))

    def __truediv__(self, other):
        other = as_value(other)
        inverse = Value(1 / other.data, ((other, -1 / other.data**2),))
        return self * inverse

    def tanh(self):
        import math
        result = math.tanh(self.data)
        return Value(result, ((self, 1 - result * result),))

    def __repr__(self):
        return f'Value({self.data:.6g})'


def as_value(number):
    return number if isinstance(number, Value) else Value(number)
