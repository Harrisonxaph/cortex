function layer(size,width,rule){
 return Array.from({length:size},(_,j)=>({
  weights:Array.from({length:width},(_,k)=>j===k?1:-0.5),
  enabled:Array(width).fill(true),bias:0,rule,on:true
 }))
}
function fresh(){
 return {inputs:[2,1],layers:[layer(2,2,1),layer(1,2,0)]}
}
function forward(model,x=model.inputs){
 return model.layers.map(row=>{
  const nodes=row.map(n=>{
   if(x.length!==n.weights.length)throw Error('Match one weight to each input.')
   const products=x.map((v,k)=>n.enabled[k]?v*n.weights[k]:0)
   const sum=products.reduce((a,b)=>a+b,n.bias)
   return {x,products,sum,y:n.on?functions[n.rule].fn(sum):0}
  })
  x=nodes.map(n=>n.y)
  return nodes
 })
}
function builder(){
 studio.innerHTML=`<h1>004 · Brain builder</h1>
 <p>Two rover sensors report 2 and 1. A detector multiplies each reading by its own weight, then adds a bias. The first detector starts at 2 × 1 + 1 × (−0.5) + 0 = 1.5. ReLU keeps 1.5. A layer runs several detectors on the same readings. A hidden layer feeds another layer instead of reporting the final answer.</p>
 <main><article><small>NETWORK · LIVE JAVASCRIPT</small>
 <div id="viewport" tabindex="0" role="region" aria-label="Scrollable network" style="overflow:auto"><svg id="map" viewBox="0 0 400 220" aria-label="Network, with equivalent controls below"></svg></div>
 <button id="magnify">Zoom in</button> <button id="resetCamera">Reset camera</button>
 <div><label>Direction<select id="direction"><option value="forward">Forward · outputs</option><option value="reverse">Backward · gradients</option></select></label>
 <button id="passStart">First unit</button> <button id="passNext">Next unit</button> <button id="passPlay">Play pass</button></div>
 <aside id="passInfo" aria-live="polite"></aside>
 <p>Read left to right. Violet width grows with absolute weight. Dashed grey means off. Lines show structure, including zero contributions. Tap a circle or connection, or choose a unit and its incoming weight below. Backward mode displays gradients of the zero-target loss with respect to each weighted sum. Sensors always show their inputs.</p>
 <div id="sensors"></div>
 <button id="deeper">Add hidden layer</button> <button id="shallower">Remove hidden layer</button> <button id="outputs">Toggle 1 / 2 outputs</button> <button id="clearModel">Reset model</button>
 <p id="report" aria-live="polite"></p></article>
 <section><label>Inspect<select id="unit"></select></label>
 <label>Connection<select id="edge"><option value="0">First input</option><option value="1">Second input</option></select></label><p id="contribution" role="status"></p>
 <div id="parameters"></div><aside id="details"></aside><pre id="neuronCode"></pre>
 <details><summary>Lesson 008 · Change the parameters</summary>
 <p>Set every output target to zero. The loss adds half of each output squared. A gradient measures sensitivity to one parameter. Subtract 0.01 times each gradient and compare the new result. A step can increase loss.</p>
 <button id="adjust">Apply one update</button> <button id="undoStep" disabled>Restore before update</button>
 <pre id="updates" aria-live="polite"></pre></details></section></main>
 <section><h2>Python workshop · layers</h2><pre>def detector(x, w):
    return x[0] * w[0] + x[1] * w[1]

weights = [[1, -0.5], [-0.5, 1]]
readings = [2, 1]
for row in weights:
    print(detector(readings, row))</pre>
 <p>1. Define a function with two parameters, the readings and one row of weights. The comma separates them.</p>
 <p>2. Return the sum of paired products. Here we leave out bias and activation to see the raw scores.</p>
 <p>3. Put two lists inside one outer list. Each inner list describes one detector. weights[1][0] selects the second detector’s first weight, −0.5.</p>
 <p>4. Store both sensor values. Changing these affects every detector in the first layer.</p>
 <p>5. The loop takes one whole row at a time. First row [1, −0.5] gives 1.5, second row [−0.5, 1] gives 0.</p>
 <p>6. The inner call computes each score before print displays it. One reusable function keeps the rule consistent.</p>
 <details><summary>Why add a bend?</summary>Two straight rules, first 2x + 1 then 3 times the result plus 4, combine into 6x + 7. In general a(wx + b) + c = (aw)x + (ab + c). The letters a and w are multipliers, b and c are offsets. This remains a straight rule with an offset, called affine. A ReLU between the two can change the slope. Try switching both hidden units to Linear.</details>
 <h2>Repair and transfer</h2><p>Disable the first hidden detector. Why did output 1 fall to zero in the starting model? Restore the detector and confirm 1.5. Then write a detector for a goalkeeper with two saves and one miss. Give saves weight 3 and misses −2.</p>
 <textarea id="keeper" aria-label="Goalkeeper detector" rows="5"></textarea>
 <details><summary>Check after writing</summary>Call detector([2, 1], [3, -2]). Expect 2 × 3 + 1 × (−2) = 4. A disabled unit contributes zero regardless of its incoming weights.</details></section>`
 let model=state.model||fresh(),l=0,j=0
 const select=$('unit')
 let timer,previous,zoom=1
 const reverseMode=()=>$('direction').value==='reverse'
 function pausePass(){
  clearTimeout(timer)
  timer=null
  $('passPlay').textContent='Play pass'
 }
 stopLesson=pausePass
 function choose(index){
  select.selectedIndex=index
  ;[l,j]=select.value.split(',').map(Number)
  configure()
 }
 function start(){choose(reverseMode()?select.length-1:0)}
 function advance(){
  const index=select.selectedIndex+(reverseMode()?-1:1)
  if(index<0||index>=select.length){pausePass();return}
  choose(index)
  if(timer)timer=setTimeout(advance,1800)
 }
 $('direction').onchange=$('passStart').onclick=()=>{pausePass();start()}
 $('passNext').onclick=()=>{pausePass();advance()}
 $('passPlay').onclick=()=>{
  if(timer)return pausePass()
  start()
  $('passPlay').textContent='Pause pass'
  timer=setTimeout(advance,1800)
 }
 $('magnify').onclick=()=>{
  zoom=Math.min(3,zoom+.5)
  $('map').style.width=100*zoom+'%'
  $('magnify').disabled=zoom===3
 }
 $('resetCamera').onclick=()=>{
  zoom=1
  $('map').style.width='100%'
  $('viewport').scrollTo(0,0)
  $('magnify').disabled=false
 }
 $('edge').onchange=drawModel
 function slider(root,name,obj,key){
  const label=document.createElement('label')
  label.innerHTML=name+'<input type="range" min="-4" max="4" step="any"><output></output>'
  const input=label.querySelector('input')
  input.value=obj[key]
  input.nextSibling.textContent=obj[key]
  input.oninput=()=>{obj[key]=+input.value;if(root.id==="sensors")model.inputs[key]=obj[key];input.nextSibling.textContent=input.value;drawModel()}
  root.append(label)
 }
 function toggle(root,name,obj,key){
  const label=document.createElement('label')
  const input=document.createElement('input')
  input.type='checkbox';input.checked=obj[key]
  input.onchange=()=>{obj[key]=input.checked;drawModel()}
  label.append(input,name);root.append(label)
 }
 function configure(){
  const root=$('parameters'),n=model.layers[l][j]
  root.replaceChildren()
  toggle(root,'Unit active',n,'on')
  n.weights.forEach((w,k)=>{
   slider(root,'Weight '+(k+1),n.weights,k)
   toggle(root,'Connection '+(k+1)+' active',n.enabled,k)
  })
  slider(root,'Bias',n,'bias')
  const rules=document.createElement('select')
  rules.setAttribute('aria-label','Activation')
  functions.forEach((f,i)=>rules.add(new Option(f.name,i)))
  rules.value=n.rule
  rules.onchange=()=>{n.rule=+rules.value;drawModel()}
  root.append(rules)
  drawModel()
 }
 function drawModel(){
  const rows=forward(model)
  const all=backward(model,rows.at(-1).map(()=>0))
  const cols=[model.inputs,...rows.map((row,i)=>row.map((d,k)=>reverseMode()?all[i][k].bias:d.y))]
  const X=i=>40+i*320/rows.length
  const Y=(i,k)=>cols[i].length===1?110:55+110*k
  let edges='',nodes=''
  cols.forEach((col,i)=>col.forEach((v,k)=>{
   const n=i?model.layers[i-1][k]:null
   n?.weights.forEach((w,h)=>{
    const active=n.on&&n.enabled[h]&&(i===1||model.layers[i-2][h].on)
    edges+=`<line data-edge="${i-1},${k},${h}" x1="${X(i-1)}" y1="${Y(i-1,h)}" x2="${X(i)}" y2="${Y(i,k)}" stroke="${active?'#ab8afc':'#798397'}" stroke-width="${active?1+Math.abs(w):2}" stroke-dasharray="${active?'none':'5 6'}"/>`
   })
   nodes+=`<g data-unit="${i-1},${k}" transform="translate(${X(i)} ${Y(i,k)})"><circle r="32" fill="#10192a" stroke="${l===i-1&&j===k?'#ffc15c':'#63ede4'}" stroke-width="3"/><text fill="currentColor" text-anchor="middle" y="5" style="font-size:14px">${n&&!n.on?'off':+v.toPrecision(3)}</text></g>`
  }))
  $('map').innerHTML=edges+nodes
  const n=model.layers[l][j],d=rows[l][j]
  const terms=d.x.map((v,k)=>fmt(v)+' × '+(n.enabled[k]?n.weights[k]:'0 (off)')+' = '+fmt(d.products[k]))
  $('details').textContent=terms.join(' · ')+' · With bias '+n.bias+' the sum is '+fmt(d.sum)+'. '+(n.on?functions[n.rule].name:'Disabled')+' → '+fmt(d.y)
  $('neuronCode').textContent='import math\ninputs = ['+d.x.map(fmt)+']\nw = ['+n.weights.map((v,k)=>n.enabled[k]?v:0)+']\nx = inputs[0]*w[0] + inputs[1]*w[1] + '+n.bias+'\noutput = '+(n.on?functions[n.rule].formula:'0')
  $('report').textContent='Layer outputs (rounded) — '+rows.map(row=>row.map(d=>fmt(d.y)).join(', ')).join(' → ')
  const gradients=all[l][j]
  const h=+$('edge').value
  $('contribution').textContent='Input '+(h+1)+' · weight '+n.weights[h]+' · '+(n.enabled[h]&&n.on?'product '+fmt(d.products[h]):'off · zero contribution')
  $('passInfo').textContent='Layer '+(l+1)+' · Unit '+(j+1)+' · '+(reverseMode()?'Gradient of sum '+fmt(gradients.bias)+' · incoming weight gradients '+gradients.weights.map(fmt).join(', '):'Sum '+fmt(d.sum)+' · output '+fmt(d.y))+(n.on?'':' · off')
  $('passNext').disabled=select.selectedIndex===(reverseMode()?0:select.length-1)
  $("details").textContent+=" · Optional lesson 008 preview. For zero targets and half the sum of squared errors, weight gradients are "+gradients.weights.map(fmt).join(", ")+" and bias gradient is "+fmt(gradients.bias)+". ReLU uses zero slope at zero."
  state.model=model;save()
 }
 function rebuild(){
  pausePass()
  previous=null
  $('undoStep').disabled=true
  $('updates').textContent=''
  l=j=0
  select.replaceChildren()
  model.layers.forEach((row,i)=>row.forEach((n,k)=>select.add(new Option('Layer '+(i+1)+' · Unit '+(k+1),i+','+k))))
  $('sensors').replaceChildren()
  model.inputs.forEach((v,i)=>slider($('sensors'),'Sensor '+(i+1),model.inputs,i))
  $('deeper').disabled=model.layers.length>=4
  $('shallower').disabled=model.layers.length===1
  configure()
 }
 select.onchange=()=>{pausePass();[l,j]=select.value.split(',').map(Number);configure()}
 $('map').onclick=e=>{
  const edge=e.target.dataset.edge
  if(edge){
   const [a,b,c]=edge.split(',')
   $('edge').value=c
   select.value=a+','+b
   select.onchange()
   return
  }
  const key=e.target.closest('g')?.dataset.unit
  if(key&&!key.startsWith('-')){select.value=key;select.onchange()}
 }
 $('deeper').onclick=()=>{model.layers.splice(-1,0,layer(2,2,1));rebuild()}
 $('shallower').onclick=()=>{model.layers.splice(-2,1);rebuild()}
 $('outputs').onclick=()=>{
  const out=model.layers.at(-1)
  if(out.length===1)out.push(layer(2,2,0)[1])
  else out.pop()
  rebuild()
 }
 const loss=()=>forward(model).at(-1).reduce((sum,n)=>sum+n.y*n.y/2,0)
 $('adjust').onclick=()=>{
  pausePass()
  const before=loss(),g=backward(model,model.layers.at(-1).map(()=>0))
  const candidate=structuredClone(model)
  const changes=[]
  candidate.layers.forEach((row,i)=>row.forEach((unit,k)=>{
   const delta=g[i][k]
   const old=[...unit.weights,unit.bias]
   unit.weights=unit.weights.map((v,index)=>v-.01*delta.weights[index])
   unit.bias-=.01*delta.bias
   changes.push([old,[...unit.weights,unit.bias]])
  }))
  if(changes.some(([,values])=>values.some(v=>!Number.isFinite(v)||Math.abs(v)>4))){
   $('updates').textContent='Step exceeds the builder range ±4. Reduce the initial weights.'
   return
  }
  previous=model
  model=candidate
  $('undoStep').disabled=false
  $('updates').textContent='Loss '+fmt(before)+' → '+fmt(loss())+'\nWeights then bias\n'+changes.map(([a,b],index)=>select.options[index].text+' '+a.map(fmt).join(', ')+' → '+b.map(fmt).join(', ')).join('\n')
  configure()
 }
 $('undoStep').onclick=()=>{model=previous;rebuild()}
 $('clearModel').onclick=()=>{model=fresh();rebuild()}
 $('keeper').value=state.keeper||''
 $('keeper').oninput=e=>{state.keeper=e.target.value;save()}
 rebuild()
}
lessons.push({title:'004 · Brain builder',open:builder})

// Half squared error summed over outputs. Inactive units propagate zero.
function backward(model,target){
 const tape=forward(model)
 if(target.length!==tape.at(-1).length)throw Error('Match target width.')
 let incoming=tape.at(-1).map((node,j)=>node.y-target[j])
 const grads=[]
 for(let i=model.layers.length-1;i>=0;i--){
  const previous=tape[i][0].x.map(()=>0)
  grads[i]=model.layers[i].map((n,j)=>{
   const {x,y,sum}=tape[i][j]
   const slope=[1,Number(sum>0),y*(1-y),1-y*y][n.rule]
   const bias=n.on?incoming[j]*slope:0
   const weights=x.map((v,k)=>{
    if(!n.enabled[k])return 0
    previous[k]+=bias*n.weights[k]
    return bias*v
   })
   return {bias,weights}
  })
  incoming=previous
 }
 return grads
}
