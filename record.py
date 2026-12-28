"""Offline authoring only. Execute trusted examples checked into this repository."""
import contextlib
import io
import json
from pathlib import Path
import platform
from scalar import Value

records = []
def describe(value):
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
Path('recordings.js').write_text('const recordings = '+json.dumps(records,ensure_ascii=False)+'\n')
