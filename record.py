"""Offline authoring only. Execute trusted examples checked into this repository."""
import contextlib
import io
import json
from pathlib import Path
import platform
from scalar import Value

records = []
def describe(value):
    import types
    if isinstance(value,types.ModuleType):
        return value.__name__+" (module)"
    if isinstance(value,type):
        return value.__name__+" (class)"
    if isinstance(value,Value):
        return dict(data=value.data,grad=value.grad,links=len(value.parents))
    return str(value)[:350]

def lesson(title,runtime,story,preparation,examples,challenge,hint,solution):
    runs=[]
    for label,rows in examples:
        scope={}
        output=io.StringIO()
        frames=[]
        with contextlib.redirect_stdout(output):
            for code,why in rows:
                exec(code,scope)
                memory={k:describe(v) for k,v in scope.items() if not k.startswith('_')}
                frames.append(dict(code=code,why=why,memory=memory,output=output.getvalue()))
        runs.append(dict(label=label,frames=frames))
    records.append(dict(title=title,runtime=runtime,story=story,preparation=preparation,
                        runs=runs,challenge=challenge,hint=hint,solution=solution))

def graph(a,b):
    return [
        ('from scalar import Value','Load just the Value class from scalar.py. The class is a recipe for making objects.'),
        (f'a = Value({a})','Build one object. It holds a number, a gradient starting at zero and links to earlier objects.'),
        (f'b = Value({b})','Make a second, independent object. Even equal numbers can have different roles.'),
        ('c = a.multiply(b)','A method is a function belonging to an object. The dot calls multiply with a as self and b as other. Store both parents and their local slopes.'),
        ('d = c.add(a)','Add a again. Each addition link carries slope 1. The graph now has two paths to a.'),
        ('d.backward()','Clear old gradients, seed d with one and walk backwards. Multiply by each stored slope and add to the parent.'),
        ('print(a.grad, b.grad)','The comma separates the two values to display. Compare with b + 1 and a.')]
lesson('009 · Automatic differentiation','Python '+platform.python_version(),
       'Imagine keeping receipts for each calculation. Each receipt lists its inputs and the local slopes needed to work backwards. For a = 2 and b = 3, c = 6 and d = 8. The two paths to a contribute 3 + 1 = 4.',
       [
        ['Objects and self','A class groups data and actions. Calling Value(2) creates an object. Python supplies that object as self to the setup method __init__. The double underscores mark a name Python recognises. self.data = data stores the argument on that object.'],
        ['Links and tuples','Parentheses with commas group fixed items into a tuple. () is empty. Each pair holds a parent and a slope. The default parents=() means a fresh input has no earlier operation.'],
        ['Ordering shared inputs','A set remembers visited objects once. The inner function visit calls itself on parents first, then append puts the result at the end of a list. This dependency order is called topological order. Skipping seen nodes avoids propagating twice.'],
        ['Reverse and reset','reversed reads that list from the end. The two loop names unpack one pair. += means add to the current value. Resetting first makes repeated calls here independent. This choice varies across libraries.'],
        ['Read scalar.py',Path('scalar.py').read_text()]],
       [('2 and 3',graph(2,3)),('Negative b',graph(2,-2)),('Zero a',graph(0,4))],
       'Build y = x × x for x = 4 with one Value reused twice. Predict x.grad. Repair an engine that replaces the gradient instead of adding.',
       'Both links return to the same object. Each contributes four.',
       'x = Value(4)\ny = x.multiply(x)\ny.backward()\nprint(x.grad)\n# 8.0. Use += for both contributions.')
import numpy as np
def numpy_net(x):
    return [
        ('import numpy as np','Load NumPy under the shorter name np. It applies arithmetic to whole arrays.'),
        (f'x = np.array({x}, dtype=float)','Convert rows of measurements to a rectangular array of floating-point values. dtype names the type.'),
        ('w = np.array([[1., -0.5], [-0.5, 1.]])','One row of weights per hidden unit. A trailing decimal point makes a float.'),
        ('bias = np.array([0., 1.])','One offset per unit. This one-dimensional array has shape (2,).'),
        ('z = x @ w.T + bias','T exchanges rows and columns. @ pairs every input row with every weight row. Broadcasting adds the same two offsets to every output row.'),
        ('hidden = np.maximum(z, 0)','Replace each negative entry with zero, keeping the shape.'),
        ('output = hidden @ np.array([1., 2.])','Combine each pair of hidden values into one prediction using weights 1 and 2.'),
        ('print(x.shape, hidden.shape, output)','Compare input and hidden dimensions and print the prediction for each example.')]
lesson('010 · NumPy networks','NumPy '+np.__version__,
       'Process two rover readings together. For [2, 1], the first unit gives 2 − 0.5 = 1.5 and the second gives −1 + 1 + 1 = 1. The output is 1.5 + 2 × 1 = 3.5.',
       [['Loops first','For one row use first = max(0, 2 * 1 + 1 * -0.5), then second = max(0, 2 * -0.5 + 1 + 1). max keeps the larger argument. Repeat for every row. NumPy moves this loop into compiled operations. Setup can outweigh savings for tiny inputs.'],
        ['Shape and storage','A matrix is a rectangle of numbers. Its shape lists rows then columns. A vector has just one axis. @ requires matching inner lengths. * multiplies corresponding entries. NumPy stores uniform numeric data compactly but does not track derivatives by default.']],
       [('Two rows',numpy_net([[2,1],[0,2]])),('One row',numpy_net([[1,0]])),('Three rows',numpy_net([[2,1],[0,2],[1,3]]))],
       'Write a hidden layer for three pairs of football statistics. Repair x * w when you need every row paired with every detector.',
       'Transpose the weights to put input positions on the inner axis.',
       'hidden = np.maximum(x @ w.T + bias, 0)\n# Three rows, two columns.')
for x in [[[2,1],[0,2]],[[1,0]]]:
    expected=[max(0,a-b/2)+2*max(0,b-a/2+1) for a,b in x]
    scope={}
    for code,_ in numpy_net(x)[:-1]:
        exec(code,scope)
    np.testing.assert_allclose(scope['output'],expected)
Path('recordings.js').write_text('const recordings = '+json.dumps(records,ensure_ascii=False)+'\n')
