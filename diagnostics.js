// Each repair selects a bounded calculation. No source execution.
const faults=[
 ['Weight','A doubled sensor should read 10 for input 5.','y = 5 * weight',['1','2','3'],i=>5*(i+1),10,'Divide the target by the input.','A weight scales the reading.'],
 ['Bias','A robot starts three metres ahead at time zero.','y = 0 * 2 + bias',['0','1','3'],i=>[0,1,3][i],3,'What survives at zero input?','Bias sets the intercept.'],
 ['Arithmetic','Input 5 should produce 11.','y = expression',['5 * (2 + 1)','5 * 2 + 1','5 + 2 + 1'],i=>[5*(2+1),5*2+1,5+2+1][i],11,'The bonus is paid once.','Parentheses change evaluation order.'],
 ['Dimensions','Two inputs must produce one scalar.','output = x @ w',['w = [4]','w = [4, 0, 1]','w = [4, -1]'],i=>i===2?2*4-3:'shape mismatch',5,'x is a tensor containing [2, 3]. Convert the chosen list to a tensor.','The inner dimensions must agree.'],
 ['Activation','A signed temperature of −2 must survive.','y = activation(-2)',['ReLU','Linear','Sigmoid'],i=>functions[[1,0,2][i]].fn(-2),-2,'Which rule keeps both signs unchanged?','Output constraints must match the target.'],
 ['Divergence','Get loss below 3 in one rover update.','w = 1 - rate * (-32)',['0.3','0.25','0.1'],i=>proposal(proposal(1,[.3,.25,.1][i]).next,0).loss,2.56,'Watch for a step past the target.','A large step can increase loss.'],
 ['Slow learning','Reach weight 5 in one rover step.','w = 1 + rate * 32',['0.001','0.125','0.01'],i=>1+[.001,.125,.01][i]*32,5,'Divide the needed change by 32.','A tiny step may make little progress.'],
 ['Overfitting','Validation losses rise after epoch two. Restore the lowest.','score = [0.4, 0.1, 0.6][index]',['2','0','1'],i=>[.6,.4,.1][i],.1,'Indices start at zero.','Choose the validation minimum even when training loss keeps falling.'],
 ['Underfitting','Fit y = x² at −1, 0 and 1. Compare sum of squared errors.','sum((predict(x) - x**2)**2 for x in [-1, 0, 1])',['x','x²','1'],i=>[-1,0,1].reduce((s,x)=>s+([x,x*x,1][i]-x*x)**2,0),0,'A straight line cannot make this bend.','Capacity determines the available functions.'],
 ['Dead ReLU','Restore a positive response of 1.','y = max(0, -2 + bias)',['0','2','3'],i=>Math.max(0,-2+[0,2,3][i]),1,'Zero has zero chosen ReLU slope here.','Always-negative sums block gradient flow through ReLU.'],
 ['Vanishing','Preserve a unit gradient through ten identical slopes.','gradient = slope ** 10',['0.1','1','0.5'],i=>[.1,1,.5][i]**10,1,'Multiply ten fractions.','Repeated small slopes shrink signals.'],
 ['Exploding','Keep the same unit gradient after ten layers.','gradient = slope ** 10',['10','2','1'],i=>[10,2,1][i]**10,1,'Compare the growth factors.','Repeated large multipliers amplify even modest errors.'],
 ['Missing reset','Two batches each contribute 6. Keep only the new gradient.','loss.backward()',['Keep old 6','opt.zero_grad() before backward','Clear after backward'],i=>[6+6,0+6,0][i],6,'Clear old work before the new calculation.','Leaf gradients accumulate until reset.'],
 ['Evaluation mode','Disable dropout for validation. Inspect model.training.','model.training',['model.train()','torch.no_grad() alone from train mode','model.eval()'],i=>i!==2,false,'Gradient tracking and layer behaviour differ.','Evaluation mode turns dropout off.'],
 ['Wrong loss','One positive observation has probability 0.5. Compute negative log likelihood.','loss = criterion(p)',['p ** 2','-math.log(p)','abs(1 - p)'],i=>[.25,-Math.log(.5),.5][i],Math.LN2,'The natural logarithm is the inverse of exp.','Cross-entropy for one true class is minus the log of its probability. Lower true-class probability costs more.'],
 ['Contamination','Test IDs are 3 and 4. Count shared training IDs.','len(set(train) & set(test))',['[1, 3]','[3, 4]','[1, 2]'],i=>[[1,3],[3,4],[1,2]][i].filter(x=>x>=3).length,0,'The & operator intersects two sets of unique IDs.','Split before fitting transformations. Repeated examples can inflate test scores.']
]
function diagnostics(){
 studio.innerHTML=`<h1>017 · Failure laboratory</h1>
 <p>Trace the symptom to a calculation. Choose a repair and rerun the check. These are small JavaScript simulations of Python operations. The snippets show the affected expression.</p>
 <label>Case<select id="fault"></select></label><article>
 <h2 id="symptom"></h2><pre id="snippet"></pre><aside id="observed"></aside>
 <label>Try<select id="candidate"></select></label>
 <button id="diagnose">Verify repair</button> <button id="clue">Hint</button><p id="statusText" aria-live="polite"></p>
 <p>Explain the first incorrect operation in your own words. Write a second test with different numbers before leaving this case.</p>
 <textarea id="reasoning" aria-label="Diagnosis and transfer test" rows="6"></textarea></article>`
 faults.forEach(([name],i)=>$('fault').add(new Option((i+1)+' · '+name,i)))
 function load(){
  const [name,problem,code,choices,run,expected,hint,reason]=faults[$('fault').selectedIndex]
  $('symptom').textContent=problem
  $('snippet').textContent=code
  $('observed').textContent='Expected '+expected+' · Initial result '+run(0)
  $('candidate').replaceChildren()
  choices.forEach((text,i)=>$('candidate').add(new Option(text,i)))
  $('statusText').textContent=''
  $('reasoning').value=state.notes?.[name]||''
  $('reasoning').oninput=e=>{state.notes={...state.notes,[name]:e.target.value};save()}
  $('clue').onclick=()=>{state.hints++;save();$('statusText').textContent=hint}
  $('diagnose').onclick=()=>{
   const i=$('candidate').selectedIndex
   const result=run(i)
   const ok=result===expected||typeof result==='number'&&Math.abs(result-expected)<1e-9
   record('Diagnosis '+name,choices[i],ok,$('statusText'),'Result '+result+'. '+(ok?reason:hint))
  }
 }
 $('fault').onchange=load
 load()
}
lessons.push({title:'017 · Failure laboratory',open:diagnostics})
