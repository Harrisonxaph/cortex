const methods=['Manual','GD','SGD','Momentum','RMSProp','Adam','AdamW']
function update(method,state,g,lr,t,decay=.01){
 let {w,m,v}=state
 let direction=g
 if(method==='Momentum')direction=m=.9*m+g
 if(method==='RMSProp'){
  v=.99*v+.01*g*g
  direction=g/(Math.sqrt(v)+1e-8)
 }
 if(method==='Adam'||method==='AdamW'){
  m=.9*m+.1*g
  v=.999*v+.001*g*g
  direction=(m/(1-.9**t))/(Math.sqrt(v/(1-.999**t))+1e-8)
  if(method==='AdamW')w*=1-lr*decay
 }
 return {w:w-lr*direction,m,v}
}
function race(method,start,rate,count,seed,manual){
 let state={w:start,m:0,v:0}
 const history=[start]
 const begin=performance.now()
 for(let t=1;t<=count;t++){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  const g=(method==='SGD'?(seed<2147483648?2:8):5)*(state.w-2)
  state=method==='Manual'?{...state,w:manual}:update(method,state,g,rate,t)
  history.push(state.w)
 }
 const elapsed=performance.now()-begin
 return {...state,history,elapsed}
}
function arena(){
 studio.innerHTML=`<h1>015 · Optimiser arena</h1>
 <p>Fit y = 2x to inputs 1 and 2 with zero bias. Keep 3 for validation and 4 for testing. At weight 1 the training loss is 2.5. The full gradient is 5 × (weight − 2), so a rate of 0.1 gives a first GD step to 1.5.</p>
 <article><small>LIVE JAVASCRIPT · SAME START AND DATA</small>
 <label>Start<input id="origin" type="range" min="-2" max="4" value="1"></label>
 <label>Manual weight<input id="manual" type="range" min="-2" max="4" value="1" step=".1"></label>
 <label>Steps<input type="range" min="0" max="100" value="10" id="count"></label>
 <label>Rate<select id="lr"><option>0.1</option><option>0.01</option><option>0.2</option></select></label>
 <label>SGD seed<select id="seed"><option>42</option><option>9</option></select></label>
 <p id="settings"></p>
 <div id="table" style="overflow:auto" tabindex="0"></div>
 <label>Inspect<select id="method"></select></label>
 <svg id="trajectory" viewBox="0 0 360 150" aria-label="Weight by iteration"></svg>
 <p id="stats"></p></article>
 <section><h2>Explore the loss surface</h2>
 <p>Try a bias as well. This separate two-parameter model predicts wx + b. The line is a slice at your selected bias. The grid below shows integer weights and biases from −2 to 4, with brighter cells for smaller losses.</p>
 <label>Weight<input type="range" id="sliceW" min="-2" max="4" step=".1" value="1"></label>
 <label>Bias<input type="range" id="sliceB" min="-2" max="4" step=".1" value="0"></label>
 <svg id="surface" viewBox="0 0 360 160" aria-label="Weight slice and grid"></svg><p id="slice"></p></section>
 <section><h2>Read the updates</h2>
 <pre>error = weight - 2
gradient = 5 * error
weight = weight - rate * gradient</pre>
 <p>Subtract the ideal weight. Multiply by the average of twice the squared inputs, (2 + 8) / 2 = 5. Subtract a fraction of that slope. GD uses both examples. Stochastic gradient descent (SGD) here samples one row per step. Seed fixes the sample sequence.</p>
 <p>Momentum keeps 90% of the previous direction and adds the new gradient. RMSProp keeps 99% of the old squared average and adds 1% of the new square. Divide the gradient by its square root plus a tiny safety offset.</p>
 <p>Adam keeps moving averages of gradients and squares, retaining 90% and 99.9%. It corrects the initial zero bias by dividing each average by one minus its retention raised to the step count. AdamW also shrinks weights separately by rate × 0.01. A shared learning rate can favour one method. No universal winner follows from this example.</p>
 <p>Try 0.2 with GD. Diagnose why a perfect first step here need not work on another dataset. Write the GD rule for one sample x = 3.</p>
 <textarea aria-label="Your update"></textarea><details><summary>Check</summary>The multiplier becomes 2 × 3² = 18. Use weight = weight - rate * 18 * (weight - 2). At 0.2 this overshoots.</details></section>`
 methods.forEach(m=>$('method').add(new Option(m,m)))
 $('method').value='GD'
 function draw(){
  const start=+$('origin').value,r=+$('lr').value,n=+$('count').value
  $('settings').textContent='Start '+start+' · '+n+' updates · CPU browser time in ms is noisy at this scale. Manual jumps once then holds.'
  const results=methods.map(m=>race(m,start,r,n,+$('seed').value,+$('manual').value))
  $('table').innerHTML='<table cellpadding="6"><tr><th>Rule</th><th>Weight</th><th>Train</th><th>Validation</th><th>|Gradient|</th><th>ms</th></tr>'+results.map(({w,elapsed},i)=>'<tr><th>'+methods[i]+'</th>'+[w,2.5*(w-2)**2,9*(w-2)**2,5*Math.abs(w-2),elapsed].map(x=>'<td>'+fmt(x)+'</td>').join('')+'</tr>').join('')+'</table>'
  const {history,m,v}=results[$('method').selectedIndex]
  const low=Math.min(...history,0),high=Math.max(...history,2)
  const y=w=>140-130*(w-low)/(high-low)
  $('trajectory').innerHTML=`<path stroke="#ffc56b" d="M0 ${y(2)}H360"/><polyline fill="none" stroke="#63ede4" stroke-width="3" points="${history.map((w,i)=>[i*350/(n||1),y(w)].join(',')).join(' ')}"/>`
  $('stats').textContent='Weight '+fmt(low)+' to '+fmt(high)+' vertically over '+n+' steps. Horizontal target 2. Direction state '+fmt(m)+' · square average '+fmt(v)
  const W=+$('sliceW').value,B=+$('sliceB').value
  const loss=(w,b)=>((w+b-2)**2+(2*w+b-4)**2)/2
  let grid=''
  for(let b=-2;b<=4;b++)for(let w=-2;w<=4;w++)grid+=`<rect x="${225+18*(w+2)}" y="${12+18*(4-b)}" width="17" height="17" fill="#63ede4" opacity="${.1+.9/(1+loss(w,b))}"/>`
  $('surface').innerHTML=grid+`<polyline fill="none" stroke="#ae91ff" stroke-width="3" points="${Array.from({length:61},(_,i)=>[3*i+10,145-2*loss(i/10-2,B)].join(',')).join(' ')}"/><circle cx="${10+30*(W+2)}" cy="${145-2*loss(W,B)}" r="5" fill="#ffc56b"/><circle cx="${233+18*(W+2)}" cy="${20+18*(4-B)}" r="6" stroke="white" fill="none"/>`
  $('slice').textContent='Weight increases rightwards, bias upwards on grid. Weight '+W+' · bias '+B+' · loss '+fmt(loss(W,B))
 }
 studio.querySelectorAll('input,select').forEach(el=>el.oninput=draw)
 draw()
}
lessons.push({title:'015 · Optimiser arena',open:arena})
