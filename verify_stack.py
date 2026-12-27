"""Read-only local branch and numerical checks for the release candidate."""
import subprocess
from pathlib import Path
import json
from replay import verify

def git(*args):
    return subprocess.check_output(['git', *args],text=True).strip()

parent='main'
branches=git('branch','--list','cortex/m*','--format=%(refname:short)').splitlines()
assert len(branches)==20
for i,branch in enumerate(branches,1):
    assert branch.startswith(f'cortex/m{i:02}-')
    git('merge-base','--is-ancestor',parent,branch)
    git('diff','--check',parent,branch)
    files=git('ls-tree','--name-only',branch).splitlines()
    assert {'index.html','lab.js','sw.js','AGENTS.md','RESUME.md','STACK.md'}<=set(files)
    print(branch,git('rev-parse','--short',branch),parent)
    parent=branch

source='\n'.join(Path(name+'.js').read_text() for name in ['lessons','network','arena','experiment'])
source+="""
for(let dataset=0;dataset<9;dataset++){
 const config={dataset,width:3,rule:dataset%4,rate:0.01,epochs:5,
   method:['GD','Momentum','Adam','AdamW'][dataset%4],loss:dataset%2?'MAE':'MSE'}
 const a=experiment(config,false),b=experiment(config,true)
 if(a.test!==null||a.rows.length!==80||JSON.stringify(a.history)!==JSON.stringify(b.history))throw Error('Isolation failure')
 console.log(JSON.stringify(b))
}
"""
for line in subprocess.check_output(['node'],input=source,text=True).splitlines():
    verify(json.loads(line))
verify(json.loads(Path('evidence/example-report.json').read_text()))
