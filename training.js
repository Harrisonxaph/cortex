function proposal(w,rate){
 const prediction=2*w
 const error=prediction-10
 const loss=error*error
 const gradient=2*error*2
 const change=-rate*gradient
 const next=w+change
 return {prediction,error,loss,gradient,change,next}
}
function chamber(){
 studio.innerHTML=`<h1>006 · Learning chamber</h1>
 <p>A rover should travel 10 metres in 2 seconds. Guess its speed. Start with weight 1 and fixed bias 0. The prediction is 2 × 1 = 2. It falls short by 8, so the squared loss is 64. Move the weight until you reach 10 before trying automatic updates.</p>
 <main><article><small>TRAINING · ONE SAMPLE · LIVE JAVASCRIPT</small>
 <label>Starting weight<input type="range" min="-5" max="10" step="0.5" value="1" id="startWeight"><output id="startValue">1</output></label>
 <label>Learning rate<select id="rate"><option value="0.001">0.001 · slow</option><option selected value="0.1">0.1 · steady</option><option value="0.2">0.2 · oscillates</option><option value="0.25">0.25 · repeats</option><option value="0.3">0.3 · diverges</option></select></label>
 <svg id="curve" viewBox="0 0 360 160" role="img" aria-label="Loss by update, exact values in history"></svg>
 <p id="axes"></p><aside id="current" aria-live="polite"></aside>
 <button id="operation">One operation</button> <button id="forwardPass">Forward</button> <button id="backwardPass">Backward</button> <button id="update">Update</button>
 <p id="stage"></p>
 <button id="once">Full step</button> <button id="ten">10 steps</button> <button id="fast">100 steps</button> <button id="resetRun">Restart</button>
 <button id="checkpoint">Save checkpoint</button> <button id="restoreRun" disabled>Restore</button>
 <details><summary>Training history</summary><pre id="runs"></pre></details>
 </article><section><h2>How does a mistake change a weight?</h2>
 <p>Use a supplied rule for now. The gradient tells us how loss responds to a small increase in the weight. Multiply twice the error by the input. At the start, 2 × (−8) × 2 = −32. The next lesson explains the slope behind this rule.</p>
 <p>Subtract a fraction of that gradient. With learning rate 0.1 the change is +3.2. New weight 4.2 predicts 8.4 and gives loss 2.56. Larger steps can overshoot and even increase loss.</p>
 <pre id="trainingCode"></pre>
 <p>Set weight and rate before repeating. range(10) counts ten turns from 0 to 9. The colon and indentation put every following instruction inside the loop. Without repetition only one correction happens.</p>
 <ol id="steps"></ol>
 <p id="preview"></p>
 <h2>Experiment</h2><p>Restart at 1 and compare rates 0.1 and 0.3 over ten updates. Repair a growing loss by changing the rate and restarting. For this example the distance from the solution is multiplied by 1 − 8 × rate each step. A factor below −1 flips direction and grows in size.</p>
 <p>Now write a loop for a rocket travelling 12 metres in 3 seconds. Use rate 0.05 and initial weight 1.</p><textarea id="rocket" aria-label="Rocket loop" rows="7"></textarea>
 <details><summary>Check your first update</summary>3 − 12 = −9. Gradient 2 × (−9) × 3 = −54. Subtracting 0.05 × (−54) gives weight 3.7.</details></section></main>`
 let history=[1],phase=0,checkpoint
 const number=n=>String(+n.toPrecision(7))
 function show(){
  const w=history.at(-1),r=+$('rate').value
  const {prediction,error,loss,gradient,change,next}=proposal(w,r)
  const after=proposal(next,r)
  const lines=['prediction = 2 * weight','error = prediction - 10','loss = error ** 2','gradient = 2 * error * 2','delta = -rate * gradient','weight = weight + delta']
  const steps=[
   'Multiply input and current weight → '+number(prediction),
   'Subtract target 10 → '+number(error),
   'Square the difference to measure this prediction → '+number(loss),
   'Find the gradient for this squared loss → '+number(gradient),
   'Reverse direction and scale by the rate → '+number(change),
   'Store the proposed weight for the next pass → '+number(next)
  ]
  $('trainingCode').innerHTML='weight = '+history[0]+'\nrate = '+r+'\nfor turn in range(10):\n'+lines.map((s,i)=>'    '+(phase===i?'<mark>'+s+'</mark>':s)).join('\n')
  $('steps').innerHTML=steps.map(s=>'<li>'+s+'</li>').join('')
  $('stage').textContent='Next operation '+(phase+1)+' of 6 · '+steps[phase]
  $('current').textContent='Updates '+(history.length-1)+' · '+(history.length>1?'Previous weight '+number(history.at(-2))+' → ':'')+'Weight '+number(w)+' · Prediction '+number(prediction)+' · Target 10 · Error '+number(error)+' · Loss '+number(loss)
  $('preview').textContent='Proposed prediction '+number(after.prediction)+' · Proposed loss '+number(after.loss)
  const losses=history.map(v=>proposal(v,r).loss)
  const top=Math.max(1,...losses)
  const xy=i=>(10+340*i/Math.max(1,history.length-1))+','+(148-136*losses[i]/top)
  $('curve').innerHTML=`<path d="M10 10V148H350" stroke="#9aaac2" fill="none"/><polyline stroke="#64e3dc" stroke-width="3" fill="none" points="${losses.map((_,i)=>xy(i)).join(' ')}"/><circle cx="${xy(history.length-1).split(',')[0]}" cy="${xy(history.length-1).split(',')[1]}" r="5" fill="#ffcb76"/>`
  $('axes').textContent='Updates 0–'+(history.length-1)+' horizontally · Loss 0–'+number(top)+' vertically. Scale adjusts to this run.'
  $('runs').textContent=history.map((v,i)=>i+' · weight '+v+' · loss '+losses[i]).join('\n')
 }
 function train(count){
  phase=0
  while(count--){
   const next=proposal(history.at(-1),+$('rate').value).next
   if(history.length>=501||Math.abs(next)>1e9){
    show();$('stage').textContent='Run stopped at the 500-step or weight magnitude limit. Restart to continue.';return
   }
   history.push(next)
  }
  show()
 }
 function reset(){history=[+$('startWeight').value];$('startValue').textContent=history[0];phase=0;show()}
 $('startWeight').oninput=reset
 $('rate').onchange=reset
 $('resetRun').onclick=reset
 $('operation').onclick=()=>{if(phase===5)return train(1);phase++;show()}
 $('forwardPass').onclick=()=>{phase=3;show()}
 $('backwardPass').onclick=()=>{phase=4;show()}
 $('update').onclick=$('once').onclick=()=>train(1)
 $('ten').onclick=()=>train(10)
 $('fast').onclick=()=>train(100)
 $('checkpoint').onclick=()=>{checkpoint={history:history.slice(),phase,rate:$('rate').value};$('restoreRun').disabled=false}
 $('restoreRun').onclick=()=>{
  history=checkpoint.history.slice();phase=checkpoint.phase
  $('rate').value=checkpoint.rate;$('startWeight').value=history[0];$('startValue').textContent=history[0];show()
 }
 $('rocket').value=state.rocket||''
 $('rocket').oninput=e=>{state.rocket=e.target.value;save()}
 show()
}
lessons.push({title:'006 · Learning chamber',open:chamber})
