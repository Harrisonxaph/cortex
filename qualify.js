function qualify(){
 studio.innerHTML=`<h1>020 · Engineering qualification</h1>
 <p>Build a two-feature predictor. Choose a synthetic task, describe the inputs and target, then design one hidden layer and a linear output. The fixed seed 42 creates 64 training rows, 16 validation rows and 16 reserved test rows. Inputs a and b range from −1 to 1. Binary tasks use regression scores with a decision threshold of 0.5. Loss is measured on the raw scores.</p>
 <main><article><small>EXPERIMENT · LOCAL JAVASCRIPT WORKER</small>
 <form id="design">
 <label>Dataset<select id="dataset"></select></label><aside id="spec"></aside>
 <label>Features and expected output<textarea id="features" required></textarea></label>
 <label>Hidden units<select id="width"></select></label>
 <label>Activation<select id="rule"></select></label>
 <label>Loss<select id="objective"><option>MSE</option><option>MAE</option></select></label>
 <label>Optimiser<select id="algorithm"><option>Adam</option><option>GD</option><option>Momentum</option><option>AdamW</option></select></label>
 <label>Rate<select id="rate"><option>0.03</option><option>0.01</option><option>0.1</option></select></label>
 <label>Epochs<select id="epochs"><option>100</option><option>20</option><option>300</option></select></label>
 <label>Parameter count<input id="params" type="number" required min="1"></label>
 <details><summary>Count hint</summary>For each hidden unit count two weights and one bias. Then add one outgoing weight per unit and one final bias.</details>
 <button>Train and validate</button></form>
 <button id="cancel" disabled>Cancel</button>
 <p id="runStatus" aria-live="polite"></p>
 <svg id="learning" viewBox="0 0 360 160" aria-label="Training and validation loss curves"></svg>
 <aside id="scores">Train to compare the two curves.</aside></article>
 <section><h2>Repair the training loop</h2>
 <p>The model keeps its starting weight even with a nonzero gradient. A reset has been placed between backward and step. Move the reset by writing the three calls in the right order.</p>
 <textarea id="bug" aria-label="Repair the update" rows="4">loss.backward()
opt.zero_grad()
opt.step()</textarea>
 <button id="fixBug">Test repair</button><p id="bugResult"></p>
 <h2>Defend your design</h2>
 <p>Explain the activation, loss and rate. Discuss the validation gap and one limitation. Compare how Python, NumPy and PyTorch would calculate a hidden sum.</p>
 <textarea id="decisions" aria-label="Engineering explanation" rows="8"></textarea>
 <details><summary>Three implementations</summary><pre>z = a * w[0] + b * w[1] + bias
z = np.dot(x, w) + bias
z = torch.dot(x, w) + bias</pre>Use ordinary numbers first. The second line uses arrays. The third requires tensors and supports gradients when tracking is enabled. The optional replay.py compares predictions on all exported rows.</details>
 <p>Freeze your choice before using the test split. This reveals the test result and locks this task locally. Treat later attempts on the same data as practice. Explanations require human review.</p>
 <button id="finalise" disabled>Evaluate held-out data</button>
 <button id="exportRun" disabled>Export report</button></section></main>`
 const form=$('design')
 datasets.forEach(([name],i)=>$('dataset').add(new Option(name,i)))
 functions.forEach(({name},i)=>$('rule').add(new Option(name,i)))
 for(let i=1;i<=8;i++)$('width').add(new Option(i,i))
 $('width').value='4';$('rule').value='3'
 let worker,report,verified=false
 const fields=[...form.querySelectorAll('input,select,textarea'),$('decisions'),$('bug')]
 for(const field of fields)if(typeof state.design?.[field.id]==='string')field.value=state.design[field.id]
 function storeDesign(){
  state.design=Object.fromEntries(fields.map(el=>[el.id,el.value]))
  save()
 }
 function stop(){
  worker?.terminate();worker=null;$('cancel').disabled=true
 }
 stopLesson=stop
 function reset(){
  stop();report=null;$('exportRun').disabled=true;$('finalise').disabled=true
  $('learning').replaceChildren()
  $('scores').textContent='Train to compare the two curves.'
  $('spec').textContent='Target · '+datasets[+$('dataset').value][1]
  $('runStatus').textContent=state.evaluated?.includes($('dataset').value)?'Previously tested · practice only':''
  storeDesign()
 }
 form.oninput=reset
 $('decisions').oninput=storeDesign
 $('bug').oninput=()=>{verified=false;$('bugResult').textContent='';storeDesign()}
 $('fixBug').onclick=()=>{
  verified=$('bug').value.trim().split('\n').map(s=>s.trim()).join('|')==='opt.zero_grad()|loss.backward()|opt.step()'
  record('Update repair',$('bug').value,verified,$('bugResult'),verified?'The new gradient now reaches step.':'Clear the previous gradient before calculating a new one.')
 }
 function run(test){
  stop()
  const config={dataset:+$('dataset').value,width:+$('width').value,rule:+$('rule').value,loss:$('objective').value,method:$('algorithm').value,rate:+$('rate').value,epochs:+$('epochs').value}
  if(+$('params').value!==4*config.width+1){$('runStatus').textContent='Recount the incoming and outgoing weights and both layers of biases.';return}
  if(test&&(!verified||!$('decisions').value.trim())){$('runStatus').textContent='Complete the repair and your explanation first.';return}
  $('runStatus').textContent='Running locally…'
  $('cancel').disabled=false
  worker=new Worker('worker.js')
  worker.onerror=()=>{stop();$('runStatus').textContent='Worker failed. Check offline cache and reload.'}
  worker.onmessage=({data})=>{
   stop()
   if(data.error){$('runStatus').textContent=data.error;return}
   report=data
   const top=Math.max(...data.history.flat(),1e-10)
   $('learning').innerHTML=[0,1].map(k=>`<polyline stroke="${k?'#ffc56b':'#63ede4'}" stroke-dasharray="${k?'6 4':'none'}" stroke-width="2" fill="none" points="${data.history.map((pair,i)=>[8+i*344/config.epochs,150-140*pair[k]/top].join(',')).join(' ')}"/>`).join('')
   const [train,valid]=data.history.at(-1)
   $('scores').textContent='Epochs 0–'+config.epochs+' · Loss 0–'+fmt(top)+' · Solid training '+fmt(train)+' · Dashed validation '+fmt(valid)+(test?' · Test '+fmt(data.test):'')
   $('runStatus').textContent=test?'Final report ready.':'Training complete.'
   $('finalise').disabled=test||!!state.evaluated?.includes($('dataset').value)
   $('exportRun').disabled=!test
   if(test){
    state.evaluated=[...(state.evaluated||[]),$('dataset').value]
    state.report={...report,design:state.design}
    save()
   }
  }
  worker.postMessage({config,test})
 }
 form.onsubmit=e=>{e.preventDefault();run(false)}
 $('cancel').onclick=()=>{stop();$('runStatus').textContent='Cancelled.'}
 $('finalise').onclick=()=>run(true)
 $('exportRun').onclick=()=>exportReport(state.report)
 reset()
}
function exportReport(report){
 const a=document.createElement('a')
 a.download='cortex-experiment.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}))
 a.click()
}
lessons.push({title:'020 · Qualification',open:qualify})
