import json
import subprocess
from itertools import product

def evaluate(script):
    source = open('engine.js').read() + '\nconsole.log(JSON.stringify('+script+'))'
    return json.loads(subprocess.check_output(['node'],input=source,text=True))

cases=list(product([-6,0,5],[-6,0,2],[-6,0,1]))
for values,frames in zip(cases,evaluate(f'{json.dumps(cases)}.map(trace)'),strict=True):
    x,w,b=values
    env={}
    printed=[]
    for i,frame in enumerate(frames):
        assert frame['before']==(frames[i-1]['after'] if i else 'empty')
        if i in [1,2,3,7,8]:
            exec(frame['lines'][frame['line']],{'print':printed.append},env)
        assert frame['after']==(', '.join(f'{k} = {v} (int)' for k,v in env.items()) or 'empty')
        assert frame['printed']==(printed[0] if printed else None)
    assert printed==[x*w+b]
program='input_value=6\nweight=4\nbias=7\noutput=bias+(weight*input_value)\nprint(output)'
assert evaluate(f'assess({json.dumps(program)})')['ok']
for bad in [program.replace('bias+','bias*'),program.replace('bias+(weight*input_value)','31'),program+'\nprint(output)']:
    assert not evaluate(f'assess({json.dumps(bad)})')['ok']
assert evaluate("assess('output=2+3*goals',true)")['ok']
assert not evaluate("assess('output=goals*(3+2)',true)")['ok']
print('27 Python traces and assessment checks passed')
def lesson_result(call):
    return evaluate('(()=>{'+open('lessons.js').read()+'\nreturn '+call+'})()')
for values,trace in zip(cases,lesson_result(f'{json.dumps(cases)}.map(([x,w,b])=>weighted([x,3,w,-1,b]))'),strict=True):
    out=[]
    exec('\n'.join(trace['lines']),{'print':out.append})
    assert out==[trace['frames'][-1]['printed']]==[values[0]*values[1]-3+values[2]]
print('27 weighted sums passed')
for t in range(4):
    for sample in lesson_result(f'[-6,-2,0,3,6].map(x=>activation([x,{t}]))'):
        out=[]
        exec('\n'.join(sample['lines']),{'print':out.append})
        assert abs(out[0]-float(sample['frames'][-1]['printed']))<=0.000005
print('20 activation traces passed at display precision')
import numpy as np
net=open('network.js').read()
results=lesson_result('(()=>{'+net+'''
const model=fresh()
model.layers[1]=layer(2,2,0)
return [-2,0,1,3].map(v=>forward(model,[v,1]).at(-1).map(n=>n.y))
})()''')
W=np.array([[1,-0.5],[-0.5,1]])
X=np.array([[-2,1],[0,1],[1,1],[3,1]])
np.testing.assert_allclose(results,np.maximum(X@W.T,0)@W.T,rtol=1e-7,atol=1e-9)
print('NumPy multilayer reference passed')
for example in lesson_result('[[3,1,2,4],[0,0,0,0],[6,1,0,2]].map(errors)'):
    out=[]
    exec('\n'.join(example['lines']),{'print':out.append})
    assert out==[float(example['frames'][-1]['printed'])]
training=open('training.js').read()
def experiment(call):
    return lesson_result('(()=>{'+training+'\nreturn '+call+'})()')
initial=experiment('proposal(1,.1)')
assert initial==dict(prediction=2,error=-8,loss=64,gradient=-32,change=3.2,next=4.2)
for rate,w in zip([.001,.1,.2,.25,.3],experiment('[.001,.1,.2,.25,.3].map(r=>Array.from({length:10}).reduce(w=>proposal(w,r).next,1))')):
    assert abs(w-(5-4*(1-8*rate)**10))<1e-8
for case in lesson_result('[-5,0,2].flatMap(x=>sizes.map((_,i)=>slope([x,i])))'):
    scope={}
    exec('\n'.join(case['lines'][:-1]),scope)
    assert abs(scope['estimate']-scope['exact']-scope['dx'])<1e-9
    assert scope['exact']==float(case['frames'][-1]['printed'])
for case in lesson_result('[[2,3],[0,1],[4,6]].map(reverse)'):
    scope={}
    exec('\n'.join(case['lines'][:-1]),scope)
    assert (scope['grad_a'],scope['grad_b'])==(1+scope['b'],scope['a'])
grads=lesson_result('(()=>{'+net+'''
const m=fresh()
m.layers[0].forEach(n=>n.rule=3)
return backward(m,[1])
})()''')
def objective(W):
    return 0.5*(np.tanh(W@np.array([2.,1.]))@np.array([1.,-.5])-1)**2
for i,j in product(range(2),repeat=2):
    h=np.zeros_like(W)
    h[i,j]=1e-5
    assert abs((objective(W+h)-objective(W-h))/2e-5-grads[0][i]['weights'][j])<1e-5
from scalar import Value
x=Value(4)
y=x.multiply(x)
z=y.add(y)
for _ in range(2):
    z.backward()
    assert x.grad==16 and len(z.order())==3
