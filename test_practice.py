from practice import assess,run
import json

for name,body in {
    'fuel':'(hours, rate, start):\n    return hours*rate+start',
    'clip':'(command):\n    return max(0,command)',
    'team':'(counts,weights):\n    total=0\n    for i in range(len(counts)):\n        total+=counts[i]*weights[i]\n    return total',
    'cost':'(a,b):\n    return (a**2+b**2)/2',
    'paths':'(a,b):\n    return b+1',
    'learn':'(weight, rate):\n    return weight - rate * 4 * (2*weight-10)',
    'count':'(inputs, hidden, outputs):\n    return (inputs+1)*hidden+(hidden+1)*outputs'
}.items():
    source='def '+name+body
    result=json.loads(assess(source,name))
    assert result['passed'],result
    broken=source.split(':')[0]+':\n    return 0'
    assert not json.loads(assess(broken,name))['passed']
for source in ['import js','open(3)','print((1).__class__)','for x in range(10000):\n    print(x)','import os']:
    assert json.loads(run(source))['error']
print('Seven exercise solutions and wrong answers, five restrictions passed')
for source in ['x = [1] * 1000000','x=1\nfor i in range(20):\n    x = (x+1)**3']:
    assert json.loads(run(source))['error']
assert json.loads(run('import math\nprint(math.exp(0))'))['output']=='1.0'
