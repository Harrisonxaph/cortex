const initial = {version:1, values:[5,2,1], step:0, attempts:[], hints:0}
function restore(raw){
 const s=JSON.parse(raw)
 if(!s || s.version!==1 || !Array.isArray(s.values) || s.values.length!==3 ||
    !s.values.every(v=>Number.isInteger(v)&&Math.abs(v)<=6) ||
    !Number.isInteger(s.step)||s.step<0||s.step>8||
    !Array.isArray(s.attempts)||!s.attempts.every(a=>a&&typeof a.kind==='string'&&
      typeof a.value==='string'&&typeof a.ok==='boolean'&&Number.isFinite(a.time)&&Number.isInteger(a.hints))||
    typeof s.answer!=='string'||typeof s.repair!=='string'||!Number.isInteger(s.hints)||s.hints<0)throw Error()
 if(s.reviews!==undefined&&(!Array.isArray(s.reviews)||!s.reviews.every(r=>
   r&&Number.isInteger(r.index)&&s.attempts[r.index]?.ungraded&&[0,5,6,7].includes(r.level)&&
   typeof r.note==='string'&&Number.isFinite(r.time))))throw Error()
 for(const field of ['solutions','nudges']){
  const values=s[field]
  if(values!==undefined&&(!values||typeof values!=='object'||Array.isArray(values)||Object.values(values).some(v=>typeof v!==(field==='solutions'?'string':'boolean'))))throw Error()
 }
 if(s.source!==undefined&&typeof s.source!=='string')throw Error()
 if(s.lesson!==undefined&&(!Number.isInteger(s.lesson)||s.lesson<0||s.lesson>19))throw Error()
 if(s.evaluated!==undefined&&(!Array.isArray(s.evaluated)||!s.evaluated.every(id=>typeof id==='string')))throw Error()
 if(s.events!==undefined&&(!Array.isArray(s.events)||!s.events.every(e=>e&&typeof e.action==='string'&&Number.isInteger(e.id)&&Number.isFinite(e.time))))throw Error()
 if(s.design!==undefined&&(!s.design||typeof s.design!=='object'||!/^([0-8])$/.test(s.design.dataset)))throw Error()
 if(s.work!==undefined){
  if(!s.work||typeof s.work!=="object"||Array.isArray(s.work))throw Error()
  for(const [id,w] of Object.entries(s.work)){
   if(!/^[1-9][0-9]*$/.test(id)||!w||!Array.isArray(w.values)||!w.values.every(Number.isFinite)||!Number.isInteger(w.step)||typeof w.draft!=="string")throw Error()
  }
 }
 if(s.model){
  const pair=a=>Array.isArray(a)&&a.length===2&&a.every(v=>Number.isFinite(v)&&Math.abs(v)<=4)
  const rows=s.model.layers
  if(!pair(s.model.inputs)||!Array.isArray(rows)||rows.length<1||rows.length>4||!rows.every((row,i)=>Array.isArray(row)&&(row.length===2||i===rows.length-1&&row.length===1)&&row.every(n=>pair(n.weights)&&Array.isArray(n.enabled)&&n.enabled.length===2&&n.enabled.every(v=>typeof v==="boolean")&&Number.isFinite(n.bias)&&Math.abs(n.bias)<=4&&[0,1,2,3].includes(n.rule)&&typeof n.on==="boolean")))throw Error()
 }
 return s
}
let state=structuredClone(initial)
try{state=restore(localStorage.getItem('cortex'))}catch{}

let timer
const names=['Input','Weight','Bias']
function save(){
 lastReport.hidden=!state.report;lastReport.onclick=()=>exportReport(state.report)
 state.answer=answer.value
 state.repair=repair.value
 const passed=k=>state.attempts.some(a=>a.kind===k&&a.ok)
 const solved=key=>state.attempts.some(a=>a.ok&&a.kind.startsWith('Python test '+key+' '))
 levels.textContent='Python '+(passed('implementation')||state.attempts.some(a=>a.ok&&a.kind.startsWith('Python test '))?4:0)+' · Mathematics '+(solved('cost')||solved('paths')?4:passed('prediction')?3:0)+' · Neural engineering '+(passed('repair')||solved('learn')||solved('count')?4:0)+' · PyTorch '+(passed('Torch prediction')?3:0)
 activity.textContent='Lessons visited '+new Set(state.events?.filter(e=>e.action==='view').map(e=>e.id)).size+' / 20 · Demonstrations finished '+new Set(state.events?.filter(e=>e.action==='demo').map(e=>e.id)).size
 evidence.textContent=state.attempts.slice().reverse().map(a=>new Date(a.time).toLocaleString()+' · '+a.kind+' · '+(a.ok?'passed':a.ungraded?'ungraded':'retry')+' · '+a.hints+' hints so far\n'+a.value).join('\n')
 try{localStorage.setItem('cortex',JSON.stringify(state))}catch{log.textContent='Storage unavailable. Export this session.';return}
 log.textContent=state.attempts.length+' attempts saved on this device. Structure checks do not certify mastery.'
}
function draw(){
 const [x,w,b]=state.values, m=x*w,y=m+b,i=state.step
 controls.querySelectorAll('input').forEach((el,j)=>{
  el.value=state.values[j]
  el.nextSibling.textContent=el.value
 })
 net.innerHTML=`<path d="M50 70H310" stroke="#ae91ff" stroke-width="3"/>
 <g fill="#10192a" stroke="#63ede4" stroke-width="2"><circle cx="45" cy="70" r="32"/><circle cx="180" cy="70" r="40" stroke="#ffc15c"/><circle cx="315" cy="70" r="32"/></g>
 <g fill="currentColor" text-anchor="middle"><text x="45" y="76">${x}</text><text x="108" y="57">× ${w}</text><text x="180" y="76" fill="#ffc15c">${m}</text><text x="252" y="57">+ ${b}</text><text x="315" y="76">${y}</text>
 <text x="45" y="130">Input</text><text x="180" y="130">Product</text><text x="315" y="130">Output</text></g>`
 math.textContent=`${x} × ${w} = ${m} → ${m} + (${b}) = ${y}`
 graph.innerHTML=`<path stroke="#71819b" d="M0 75H320M160 0V150"/><path stroke="#ac94ff" stroke-width="3" d="M20 ${75+6*w-b} L300 ${75-6*w-b}"/><circle fill="#ffc15c" r="5" cx="${160+x*140/6}" cy="${75-y}"/>`
 slope.textContent=`Left to right, input runs from −6 to 6. Output runs from −75 to 75 upwards. The dot marks (${x}, ${y}). Each step right changes output by the weight (${w}), called slope. At zero input the height is the bias (${b}). Try zero weight, then move only the bias.`
 const frames=trace(state.values),frame=frames[i]
 const steps=frames.map(f=>f.why),lines=frame.lines
 net.querySelectorAll('text').forEach(el=>{
  if(el.textContent===frame.stage) el.setAttribute('text-decoration','underline')
 })
 cue.textContent='Tracing '+frame.stage+' · Diagram shows the complete calculation.'
 code.innerHTML=lines.map((l,j)=>j===frame.line?'<mark>'+l+'</mark>':l).join('\n')
 why.textContent=(i+1)+'/9 · '+steps[i]
 memory.textContent=`Before — ${frame.before}. Now — ${frame.after}. Printed — ${frame.printed??'nothing'}`
 historyList.innerHTML=steps.slice(0,i+1).map(s=>'<li>'+s+'</li>').join('')
 save()
}
function pause(){clearTimeout(timer);timer=null;play.textContent='Play'}
function move(i){pause();state.step=Math.max(0,Math.min(8,i));if(state.step===8)track('demo',0);draw()}
function run(){
 play.textContent='Pause'
 timer=setTimeout(()=>{move(state.step+1);if(state.step<8)run()},Number(speed.value))
}
play.onclick=()=>{if(timer)return pause();if(state.step===8)move(0);run()}
next.onclick=()=>move(state.step+1)
back.onclick=()=>move(state.step-1)
restart.onclick=()=>move(0)
reset.onclick=()=>{state.values=[5,2,1];move(0)}
inspect.onclick=()=>math.textContent+=' · Input × weight + bias. The violet line shows order only.'
names.forEach((name,j)=>{
 const label=document.createElement('label')
 label.innerHTML=name+'<input type=range min=-6 max=6><output></output>'
 label.querySelector('input').oninput=e=>{state.values[j]=Number(e.target.value);move(0)}
 controls.append(label)
})
function track(action,id){
 state.events??=[]
 if(!state.events.some(e=>e.action===action&&e.id===id)){
  state.events.push({action,id,time:Date.now()})
  save()
 }
}
function record(kind,value,ok,element,message){
 state.attempts.push({kind,value,ok,ungraded:message.includes("review"),time:Date.now(),hints:state.hints})
 element.textContent=ok?'Correct. '+message:message
 save()
}
check.onclick=()=>record('prediction',guess.value,guess.valueAsNumber===-5,feedback,'Multiply first for −8, then move 3 places towards positive numbers.')
testRepair.onclick=()=>{
 const {ok,message}=assess(repair.value,true)
 record('repair',repair.value,ok,result,message)
}
testCode.onclick=()=>{
 const {ok,message}=assess(answer.value)
 record('implementation',answer.value,ok,review,message)
}
hint.onclick=()=>{state.hints++;review.textContent=state.batteryHint?'Use output = input_value * weight + bias after the assignments.':'Store hours, rate and starting charge in that order.';state.batteryHint=true;save()}
answer.oninput=repair.oninput=save
download.onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(state)]))
 a.download='cortex.json';a.click()
}
upload.onchange=async()=>{
 try{
 const s=restore(await upload.files[0].text())
 localStorage.setItem('cortex',JSON.stringify(s));location.reload()
 }catch{log.textContent='Could not restore this file.'}
}
answer.value=state.answer||''
repair.value=state.repair??repair.value
draw()
if(navigator.serviceWorker)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>offline.textContent='Offline cache ready')
