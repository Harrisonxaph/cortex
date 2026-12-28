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
