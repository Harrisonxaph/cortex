"""Offline authoring only. Execute trusted examples checked into this repository."""
from capture import execute
import contextlib
import io
import json
from pathlib import Path
import platform
from scalar import Value

records = []
def describe(value):
    import types
    if "torch" in globals() and isinstance(value,(torch.utils.data.DataLoader,torch.utils.data.Dataset)):
        return type(value).__name__+" length "+str(len(value))
    if isinstance(value,types.FunctionType):
        return value.__name__+" (function)"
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
                events=execute(code,scope,describe)
                memory={k:describe(v) for k,v in scope.items() if not k.startswith('_')}
                frames.append(dict(code=code,why=why,memory=memory,output=output.getvalue(),events=events))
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
import torch
runtime='PyTorch '+torch.__version__+' CPU'
torch.manual_seed(42)
def tensors(row):
    return [
        ('import torch','Load PyTorch. This recording uses the CPU.'),
        ('bias = torch.tensor(1.)','Wrap one floating number. A scalar has zero axes, so its shape is empty.'),
        (f'v = torch.tensor({row}, dtype=torch.float32)','Build a vector. float32 uses 32 bits per number before bookkeeping.'),
        ('x = v.reshape(2, 2)','Arrange the same four numbers as two rows of two. Storage may be shared.'),
        ('first = x[0, 1]','Read row zero, column one. The comma separates axis indices.'),
        ('shifted = x + bias','Broadcast the scalar over every cell. No need to write four separate additions.'),
        ('scores = x @ torch.tensor([2., 1.])','Each row becomes twice its first entry plus its second. Two columns match two weights.'),
        ('print(bias.shape, v.shape, x.shape, x.dtype, scores)','Read the three shapes and type, then check the two scores.')]
lesson('011 · Tensor playground',runtime,
       'Arrange four sensor values on a two-by-two grid. A tensor is a container with numbered directions called axes. For row [2, 1], weights [2, 1] give 2 × 2 + 1 × 1 = 5.',
       [['Plain Python','row = [2, 1] stores a list. score = row[0] * 2 + row[1] reads the first item twice in value and adds the next. The tensor version repeats this operation over all rows.'],
        ['CPU and GPU','A CPU handles general instructions. A GPU runs many similar calculations together. Copying tensors costs time and memory. Tiny examples often benefit little. Keep operands on the same device.'],
        ['Rank and dtype','Rank here means number of axes. A matrix has rank two in this sense. A shape counts positions along each axis. dtype chooses how numbers are represented, affecting precision and storage.']],
       [('Sensors',tensors([2,1,0,3])),('Reversed',tensors([3,0,1,2])),('Signed',tensors([-1,1,2,-3]))],
       'Repair reshape(3, 2) for four numbers. Create a row matrix with four columns and read its final value.',
       'Multiply dimensions to get the element count. Positions start at zero.',
       'grid = v.reshape(1, 4)\nlast = grid[0, 3]')
assert torch.tensor([2.,1.,0.,3.]).reshape(2,2).tolist()==[[2.,1.],[0.,3.]]
def autograd(x):
    return [
        ('import torch','Load tensor operations and automatic differentiation.'),
        (f'x = torch.tensor({x}., requires_grad=True)','True is a Boolean switch. Track operations on this floating-point input.'),
        ('loss = x * x','The graph records both uses of x.'),
        ('loss.backward()','Send a starting slope of one backwards. Both multiplication paths contribute x.'),
        ('first = x.grad.clone()','Read the gradient and copy it with clone so later additions do not alter this snapshot.'),
        ('(x * x).backward()','Build a new graph and repeat. PyTorch adds the new contribution to the stored gradient.'),
        ('second = x.grad.clone()','Save the accumulated result before clearing it.'),
        ('x.grad = None','Remove the stored gradient before the next independent update. None means no gradient is stored.'),
        ('frozen = x.detach()','Detach this result from the graph. It can still share storage with x.'),
        ('with torch.no_grad():\n    estimate = x * x','with temporarily switches off recording for the indented calculation. It does not change the original input flag.'),
        ('print(first, second, x.grad, estimate.requires_grad)','Check the single and doubled gradients, then verify reset and disabled tracking.')]
lesson('012 · PyTorch autograd',runtime,
       'Imagine counting a goal twice because the scoreboard was never cleared. At x = 3, the slope of x squared is 3 + 3 = 6. A second backward pass adds another 6 to give 12.',
       [['By hand first','Use slope = 2 * x. A running total begins at zero. total += slope adds a contribution. Unlike our scalar engine, PyTorch leaves previous leaf gradients in place.'],
        ['When to accumulate','Adding contributions intentionally lets several small batches contribute to one update. Scale losses to match the desired average. For ordinary separate updates, clear gradients each time.']],
       [('Positive',autograd(3)),('Negative',autograd(-2)),('Zero',autograd(0))],
       'Write a fresh calculation for x = 5. Diagnose a gradient of 20 when you expected 10.',
       'Clear the old contribution before rebuilding the expression.',
       'x.grad = None\nloss = x * x\nloss.backward()\nprint(x.grad)')
for v in [3,-2,0]:
    scope={}
    for code,_ in autograd(v)[:-1]:
        exec(code,scope)
    assert scope['first']==2*v and scope['second']==4*v
    assert scope['x'].grad is None and not scope['estimate'].requires_grad
definition="""class Rover(nn.Module):
    def __init__(self):
        super().__init__()
        self.layers = nn.Sequential(nn.Linear(1, 1), nn.ReLU())

    def forward(self, x):
        return self.layers(x)"""
def module(x):
    return [
        ('import torch','Import the tensor library.'),
        ('from torch import nn','Bring its neural network components into scope.'),
        (definition,'Define a new class. Read the three setup notes above before constructing it.'),
        ('model = Rover()','Create one instance. The registered linear layer starts with random parameters. We set known values next.'),
        ('with torch.no_grad():\n    model.layers[0].weight.fill_(2.)\n    model.layers[0].bias.fill_(1.)','Select the first layer by index. Fill its weight and bias without recording this setup. A trailing underscore signals an in-place change.'),
        (f'x = torch.tensor([[{x}.]])','Use one example with one feature. The two pairs of brackets give shape (1, 1).'),
        ('output = model(x)','Calling the instance invokes forward through the module machinery. The linear result passes through ReLU.'),
        ('print(output.item(), list(model.parameters()))','item extracts a single Python number. list gathers registered parameter tensors for inspection.')]
lesson('013 · PyTorch model builder',runtime,
       'Build a detector for positive readings. Its rule is max(0, 2 × x + 1). At 5 it gives 11, at −2 it gives 0. Count two adjustable numbers, one weight and one bias.',
       [['1 · Inheritance','class Rover(nn.Module) creates a specialised kind of Module. It inherits ways to find parameters and manage training mode. The colon opens the class body.'],
        ['2 · Setup','def __init__(self) runs when creating a Rover. self is the new object. super() lets it call the inherited setup. Run super().__init__() before assigning layers so Module can register them.'],
        ['3 · Composition','self.layers stores a Sequential object. It calls its components in order. Linear(1, 1) maps one feature to one output. ReLU clips negative results. def forward(self, x) takes a tensor and return self.layers(x) sends back the result.']],
       [('Positive',module(5)),('Negative',module(-2)),('Zero',module(0))],
       'Design a Sequential network mapping two features to three hidden units and one output. Fix any mismatch between the hidden width and final input width.',
       'Use ReLU between the linear layers. Count each bias.',
       'model = nn.Sequential(nn.Linear(2, 3), nn.ReLU(), nn.Linear(3, 1))\n# 6 + 3 + 3 + 1 = 13')
for x in [5,-2,0]:
    scope={}
    for code,_ in module(x)[:-1]:
        exec(code,scope)
    assert scope['output'].item()==max(0,2*x+1)
    assert sum(p.numel() for p in scope['model'].parameters())==2
loop="""model.train()
for epoch in range(epochs):
    for inputs, targets in loader:
        opt.zero_grad()
        predictions = model(inputs)
        loss = (predictions - targets).square().mean()
        loss.backward()
        opt.step()
        history.append(loss.item())"""
def pipeline(epochs,batch):
    return [
        ('import torch\nfrom torch.utils.data import TensorDataset, DataLoader','Import PyTorch and two data helpers. A Dataset supplies examples by index. A DataLoader groups examples into batches.'),
        ('x = torch.tensor([[1.], [2.], [3.], [4.]])\ndata = TensorDataset(x, 2 * x)','Pair each input with twice its value. These four examples are the only training rows.'),
        (f'loader = DataLoader(data, batch_size={batch}, shuffle=False)','Read in fixed order so runs are comparable. One pass through all batches is one epoch.'),
        ('model = torch.nn.Linear(1, 1, bias=False)\nwith torch.no_grad():\n    model.weight.fill_(1.)','Create one weight without a bias. Set it to 1 before training.'),
        ('opt = torch.optim.SGD(model.parameters(), lr=0.05)','Give the optimiser the model parameters. lr sets the learning rate.'),
        (f'epochs = {epochs}\nhistory = []','Store the number of passes. Start an empty list for the batch losses.'),
        (loop,'Run the loop. Expand the loop notes for each instruction. history records each loss before the corresponding update.'),
        ('checkpoint = model.weight.detach().clone()','Save an independent copy of the only parameter. This optimiser has no momentum state. Larger runs also save optimiser state and progress.'),
        ('model.eval()\nwith torch.no_grad():\n    validation = (model(torch.tensor([[5.]])) - 10).square().item()','Switch to evaluation behaviour and disable graph recording separately. Use held-out input 5 without updating weights.'),
        ('with torch.no_grad():\n    model.weight.zero_()\n    model.weight.copy_(checkpoint)','Simulate losing the weight and restore it from the checkpoint.'),
        ('print(len(history), model.training, validation)','Check batch count, training flag and validation loss. The separate test value 6 stays unused.')]
lesson('014 · Training pipeline',runtime,
       'Learn a doubling machine. For the first pair of inputs 1 and 2, predictions are 1 and 2, targets 2 and 4. Mean squared error is (1 + 4) / 2 = 2.5. The gradient is −5, so the first weight becomes 1.25.',
       [['Loop lines 1–3','train() enables training behaviour. range(epochs) repeats complete passes. The inner for unpacks each batch into inputs and targets. Indentation keeps all updates inside that loop.'],
        ['Loop lines 4–6','zero_grad removes previous gradients. Calling the model predicts the batch. Subtract, square each difference and take the arithmetic mean. Without averaging, gradient size changes with batch size.'],
        ['Loop lines 7–9','backward computes gradients. step changes parameters. append stores one Python number extracted by item. Leaving out step would record errors without learning.'],
        ['Hold out data','Use validation to compare choices. Leave test rows untouched until the design is fixed. eval changes layers such as dropout. It does not by itself disable gradients.']],
       [('One epoch',pipeline(1,2)),('Three epochs',pipeline(3,2)),('Full batch',pipeline(3,4))],
       'Write the inner training loop for an engine speed predictor. Diagnose unchanged weights despite nonzero gradients.',
       'Check the instruction immediately after backward.',
       loop)
for epochs,batch in [(1,2),(3,2),(3,4)]:
    scope={}
    for code,_ in pipeline(epochs,batch)[:-1]:
        exec(code,scope)
    assert len(scope['history'])==epochs*4//batch
    assert torch.equal(scope['model'].weight,scope['checkpoint'])
    assert not scope['model'].training and scope['validation']<25
general_loop="""for epoch in range(100):
    model.train()
    opt.zero_grad()
    loss = (model(x) - y).square().mean()
    loss.backward()
    opt.step()
    model.eval()
    with torch.no_grad():
        score = (model(valid) - valid.square()).square().mean().item()
    if score < best:
        best = score
        stop = epoch + 1
        checkpoint = deepcopy(model.state_dict())"""
def general(n,width,drop,decay):
    return [
        ('import torch\nfrom copy import deepcopy\nfrom torch import nn','Import neural layers and a copying tool that keeps the best model separate from later changes.'),
        ('torch.manual_seed(11)\nx = torch.linspace(-1, 1, '+str(n)+').reshape(-1, 1)','Fix the random sequence. Space training inputs evenly. The −1 in reshape asks for the row count to be inferred.'),
        ('y = x.square() + 0.15 * torch.randn_like(x)','Add simulated measurement noise. randn_like produces a matching array of standard normal draws.'),
        ('valid = torch.tensor([[-.83], [-.37], [.13], [.57], [.89]])','Keep these five clean readings separate for choosing a checkpoint. Reserve −0.71 and 0.43 for a future test.'),
        (f'model = nn.Sequential(nn.Linear(1, {width}), nn.ReLU(), nn.Dropout({drop}), nn.Linear({width}, 1))','Width determines how many hidden responses are available. Dropout randomly zeros a fraction while training and rescales survivors. It switches off for evaluation.'),
        (f'opt = torch.optim.AdamW(model.parameters(), lr=0.03, weight_decay={decay})','Set weight decay. A positive value shrinks parameters during each step.'),
        ('best = float("inf")','Quotation marks surround text. Convert infinity to a number so the first finite score beats it.'),
        (general_loop,'Track validation after each update. Expand the notes to see why the best epoch may come before the last.'),
        ('final_score = score\nmodel.load_state_dict(checkpoint)','Remember the last score and restore the best validation parameters. This simulates choosing an earlier stopping point retrospectively.'),
        ('with torch.no_grad():\n    train = (model(x) - y).square().mean().item()\nprint(stop, train, best, final_score)','Measure training error without dropout. Print the selected epoch, training loss, selected validation loss and last validation loss.')]
lesson('016 · Generalisation laboratory',runtime,
       'Fit noisy altitude measurements to a curved path. At 0.5 the clean height is 0.25. A sensor might report 0.4. Copying that noise exactly can hurt a later prediction. Compare models on the same validation positions.',
       [['Diagnose the gap','High error on both sets suggests underfitting. Falling training error while validation worsens suggests overfitting. Noise differs between these training and validation targets, so a gap alone is inconclusive.'],
        ['Loop guide','Repeat 100 times. Enable training, clear old gradients, average squared errors, differentiate and update. Switch to evaluation and turn recording off before measuring validation. if checks for a smaller score. Save it, convert zero-based epoch to a count and copy the model state.'],
        ['Controlled comparison','Change one setting relative to Wide. Changing sample count also changes the generated noise and initial random sequence. Repeat with more seeds before drawing conclusions. A real early stopping rule can halt after several unimproved epochs.']],
       [(name,general(*args)) for name,args in [('Wide',(7,16,0.,0.)),('Narrow',(7,1,0.,0.)),('Dropout',(7,16,.2,0.)),('Decay',(7,16,0.,.1)),('More data',(31,16,0.,0.))]],
       'Write the validation block for a sensor model. Fix fluctuating dropout predictions and keep test rows out of model selection.',
       'Disable dropout and turn off gradient tracking separately.',
       'model.eval()\nwith torch.no_grad():\n    score = (model(valid) - valid.square()).square().mean()')
for run in records[-1]['runs']:
    epoch,train,best,last=map(float,run['frames'][-1]['output'].split())
    assert 1<=epoch<=100 and 0<=best<=last
def architecture(width,depth,residual,norm):
    return [
        ('import torch\nfrom torch import nn','Load the tensor and layer tools.'),
        ('torch.manual_seed(12)\nx = torch.tensor([[2., 1.]])','Use the same seed and one pair of readings for each design.'),
        (f'width = {width}\ndepth = {depth}','Set units per hidden layer and number of hidden layers.'),
        ('layers = [nn.Linear(2, width), nn.ReLU()]','Start a list with an input transformation followed by a bend.'),
        ('for i in range(depth - 1):\n    layers.extend([nn.Linear(width, width), nn.ReLU()])','For each additional hidden layer, extend adds both objects to the list in order.'),
        ('layers.append(nn.Linear(width, 2))\nmodel = nn.Sequential(*layers)','Return to two features. Here * unpacks the list into separate arguments.'),
        ('raw = model(x)','Compute the learned branch. These are initial responses before training.'),
        ('result = raw'+(' + x' if residual else ''),'Add the original input for a residual route.' if residual else 'Keep only the transformed signal.'),
        ('output = '+('nn.LayerNorm(2, elementwise_affine=False)(result)' if norm else 'result'),'Centre the pair and divide by the square root of variance plus a small constant. No learned scale or offset here.' if norm else 'Keep the scale unchanged.'),
        ('count = sum(p.numel() for p in model.parameters())','numel counts numbers in each tensor. The expression inside sum produces one count at a time.'),
        ('products = 4 * width + (depth - 1) * width ** 2\nprint(count, products, output)','Count dense weight products for one example. Exclude bias additions, activation, skip and normalisation operations.')]
lesson('018 · Architecture laboratory',runtime,
       'A navigation system reads two sensors and returns two corrections. With one hidden layer of three units, count 2 × 3 + 3 = 9 numbers entering it and 3 × 2 + 2 = 8 leaving it. That makes 17 trainable numbers and 12 dense multiplications.',
       [['Width and depth','A wider layer computes more features side by side. Another layer transforms those features again. A width-to-width transformation adds width squared weights and one bias per unit.'],
        ['Residual route','For input [2, 1] and correction [1, −1], add matching entries to get [3, 0]. Shapes must match here. A skip supplies a direct gradient route.'],
        ['Normalisation','For [3, 1] subtract mean 2 and divide by approximately 1 to get about [1, −1]. LayerNorm operates across features of each example. It does not guarantee improved accuracy.']],
       [(name,architecture(*args)) for name,args in [('Base',(3,1,False,False)),('Wide',(6,1,False,False)),('Deep',(3,3,False,False)),('Skip',(3,1,True,False)),('Normalise',(3,1,True,True))]],
       'Count a width-four, depth-two model. Repair a skip that tries to add a four-entry hidden vector directly to two inputs.',
       'Project back to two entries before adding.',
       '12 + 20 + 10 = 42 parameters. Use output = model(x) + x after projection.')
for run in records[-1]['runs']:
    mem=run['frames'][-1]['memory']
    assert int(mem['count'])==int(mem['products'])+int(mem['width'])*int(mem['depth'])+2
def miniature(width,rate):
    return [
        ('from miniature import Network, mse','Import our own small framework. No PyTorch or NumPy is required for this model.'),
        (f'model = Network([2, {width}, 1])','Create two inputs, a hidden tanh layer and one linear output. A fixed seed makes starting weights reproducible.'),
        ('inputs = [2, -1]\ntargets = [1]','One pair of telemetry readings has one desired output. This only demonstrates fitting one example.'),
        ('before = model.forward(inputs)','Pass the list through every layer in turn.'),
        ('loss = mse(before, targets)','Subtract the target, square the difference and average. The result still holds graph links.'),
        ('loss.backward()','Walk the graph in reverse and accumulate all contributions.'),
        ('gradients = [p.grad for p in model.parameters()]','The expression inside brackets visits each parameter and collects one gradient per item.'),
        (f'model.step({rate})','Subtract rate times gradient from each parameter. Discard the old graph for the next prediction.'),
        ('after = mse(model.forward(inputs), targets)','Run the new weights and measure again.'),
        ('print(len(gradients), loss.data, after.data)','Compare parameter count and before/after errors. Large steps can overshoot.')]
lesson('019 · Framework workshop','Local Python scalar engine',
       'Build a miniature laboratory framework. Two inputs, three hidden units and one output require 3 × (2 + 1) + 1 × (3 + 1) = 13 parameters. This educational engine uses scalar objects and recursive graph traversal. It lacks production tensor kernels, accelerators and protection against stale graphs.',
       [['Operators first','Python translates a + b into a call to a.__add__(b) for these objects. This is operator overloading. __mul__ handles multiplication. __radd__ lets a number on the left use the object’s addition. as_value wraps constants to give them graph nodes.'],
        ['Follow the source','zip pairs inputs with weights. Each Neuron returns one sum. Each Layer gathers several sums and optionally applies tanh. Network chains layers. A comprehension with two for clauses gathers parameters in layer order. The -= operation subtracts and stores.'],
        ['Local derivatives','Negation multiplies by −1. Division uses an inverse with slope −1 divided by the squared denominator. Avoid zero. The tanh slope is one minus the square of its output.'],
        ['scalar.py',Path('scalar.py').read_text()],['miniature.py',Path('miniature.py').read_text()]],
       [('Three units',miniature(3,.05)),('Two units',miniature(2,.05)),('Large update',miniature(3,2.))],
       'From a blank file, implement one neuron and a gradient update. Then train a 2 → 2 → 1 network. Diagnose a missing bias parameter by counting gradients.',
       'Every neuron contributes one bias in addition to all incoming weights.',
       'Expect 2 × 3 + 3 = 9 gradients. Include self.bias in parameters().')
assert records[-1]['runs'][0]['frames'][-1]['output'].startswith('13 ')
Path('recordings.js').write_text('const recordings = '+json.dumps(records,ensure_ascii=False)+'\n')
