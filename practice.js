const shell=$('practice')
shell.innerHTML=`<summary>Python workshop · Run your own code</summary>
<p>Optional local Python 3.12 via Pyodide. Run downloads about 14 MB from this site on first use. Code stays in this browser. Use small numeric programs, lists, loops, comparisons, functions and import math for exp, tanh, log, sqrt, sin and cos. Stay within 3,000 characters, 40 turns per range and 200 trace events. NumPy, PyTorch, files and external packages are unavailable here.</p>
<p>Start with a name on the left of = and a value on the right. Try changing the multiplier. Use print to show the result. Each trace pauses before the highlighted line. Return events show the value leaving a function.</p>
<details><summary>Function refresher</summary><pre>def double(x):
    return x * 2

print(double(3))</pre>def names a reusable rule. The input name in parentheses is a parameter. The colon starts the body. Four spaces put return inside that body. It hands back the result. The inner call passes 3 and returns 6. The outer call displays 6. The challenges test what you return, so printing alone cannot pass.</details>
<label>Practice<select id="exercise"><option value="">Free writing</option></select></label>
<p id="brief"></p><button id="nudge" hidden>Hint</button><p id="nudgeText"></p>
<button id="copyLesson">Copy example</button> <button id="emptyEditor">Blank editor</button>
<textarea id="source" rows="9" autocapitalize="off" autocomplete="off" spellcheck="false" aria-label="Local Python source" maxlength="3000"></textarea>
<button id="execute">Run Python</button> <button id="halt" disabled>Cancel</button>
<p id="runtimeState" role="status"></p><pre id="consoleText"></pre>
<div id="traceView" hidden><pre id="traceCode"></pre>
<button id="older">Back</button> <button id="newer">Next</button> <button id="playTrace">Play</button> <button id="startTrace">Restart</button>
<select id="traceSpeed" aria-label="Trace speed"><option value="2500">2.5 s</option><option value="1000">1 s</option><option value="500">0.5 s</option></select>
<aside id="traceState" aria-live="polite"></aside><pre id="traceMemory"></pre><details><summary>Execution history</summary><pre id="tracePast"></pre></details></div>`
const tasks={
 fuel:['Fuel reserve','fuel(hours, rate, start) adds starting fuel to the signed hourly change.','Multiply hours by rate first.'],
 team:['Weighted score','team(counts, weights) sums matching products for equally long lists.','Start at zero. For each index add counts[i] * weights[i].'],
 clip:['Robot motor','clip(command) returns zero for reverse commands and keeps positive speeds.','Compare command with zero. Return a value on both paths.'],
 cost:['Landing loss','cost(a, b) returns the average of two squared errors.','Group the two squares before dividing by two.'],
 learn:['Rover update','learn(weight, rate) takes one step for input 2 and target 10 using squared error.','Compute error = 2 * weight - 10. The gradient is 4 * error.'],
 paths:['Two paths','paths(a, b) returns the derivative of a * b + a with respect to a.','Add the direct slope to the product path.'],
 count:['Network size','count(inputs, hidden, outputs) returns the number of weights and biases in a one-hidden-layer network.','Count one bias in every hidden and output unit.']
}
for(const [key,[title]] of Object.entries(tasks))$('exercise').add(new Option(title,key))
const editor=$('source')
editor.value=state.source??$('code').textContent
let job,deadline,playback,events=[],cursor=0,program=''
function stopTrace(){
 clearTimeout(playback)
 $('playTrace').textContent='Play'
 playback=null
}
function terminate(discard=true){
 stopTrace()
 clearTimeout(deadline)
 if(discard){job?.terminate();job=null}
 $('execute').disabled=false
 $('halt').disabled=true
}
function showEvent(){
 const frame=events[cursor]
 const prev=events[cursor-1]
 $('traceCode').replaceChildren()
 program.split('\n').forEach((line,i)=>{
  const row=document.createElement(i+1===frame.line?'mark':'span')
  row.textContent=line+'\n'
  $('traceCode').append(row)
 })
 const vars=f=>f?Object.entries(f.variables).map(([name,value])=>name+' = '+value).join('\n')||'No names stored':'No earlier step'
 $('traceState').textContent=(cursor+1)+' / '+events.length+' · '+frame.scope+' · '+(frame.event==='line'?'Before line '+frame.line:'Returning '+frame.result)
 $('traceMemory').textContent='Previous frame\n'+vars(prev)+'\n\nCurrent frame\n'+vars(frame)+'\n\nPrinted so far\n'+(frame.printed||'Nothing yet')
 $('tracePast').textContent=events.slice(0,cursor+1).map(f=>f.scope+' · '+f.event+' '+f.line).join('\n')
 if(cursor===events.length-1)stopTrace()
}
function seek(n){stopTrace();cursor=Math.max(0,Math.min(events.length-1,n));showEvent()}
$('older').onclick=()=>seek(cursor-1)
$('newer').onclick=()=>seek(cursor+1)
$('startTrace').onclick=()=>seek(0)
function schedule(){
 playback=setTimeout(()=>{cursor++;showEvent();if(playback)schedule()},+$('traceSpeed').value)
}
$('playTrace').onclick=()=>{
 if(playback)return stopTrace()
 if(cursor===events.length-1)seek(0)
 if(events.length<2)return
 $('playTrace').textContent='Pause'
 schedule()
}
editor.oninput=()=>{
 terminate(!$("halt").disabled)
 $('traceView').hidden=true
 $('runtimeState').textContent='Edited. Run to refresh the trace.'
 $('consoleText').textContent=''
 if($('exercise').value){
  state.solutions??={}
  state.solutions[$('exercise').value]=editor.value
 }else state.source=editor.value
 save()
}
$('copyLesson').onclick=()=>{
 const example=menu.value==='0'?$('code'):$('listing')
 if(!example){$('runtimeState').textContent='Copy is available for lessons 001–003, 005, 007 and 008. Enter a numeric program below.';return}
 editor.value=example.textContent
 editor.oninput()
}
$('emptyEditor').onclick=()=>{editor.value='';editor.oninput();editor.focus()}
$('halt').onclick=()=>{terminate();$('runtimeState').textContent='Cancelled.'}
$('execute').onclick=()=>{
 terminate(false)
 program=editor.value
 $('traceView').hidden=true
 $('consoleText').textContent=''
 $('runtimeState').textContent='Starting Python locally…'
 $('execute').disabled=true
 $('halt').disabled=false
 job??=new Worker('python-worker.js')
 deadline=setTimeout(()=>{terminate();$('runtimeState').textContent='Stopped after 30 seconds. Check your connection or shorten the program.'},30000)
 job.onerror=()=>{terminate();$('runtimeState').textContent='Runtime unavailable. Connect once to load Python.'}
 job.onmessage=({data})=>{
  terminate(false)
  events=data.frames
  $('runtimeState').textContent=data.error||'Python finished · '+events.length+' events'
  $('consoleText').textContent=data.output||'No printed output.'
  if(data.feedback){
   const task=$('exercise').value
   record('Python test '+task+(state.nudges?.[task]?' assisted':' no recorded hint'),program,data.passed,$('runtimeState'),(data.error||'')+' '+data.feedback)
  }
  if(events.length){$('traceView').hidden=false;seek(0)}
 }
 job.postMessage({source:program,task:$('exercise').value})
}

$('exercise').onchange=()=>{
 const key=$('exercise').value
 editor.value=key?(state.solutions?.[key]||''):(state.source??$('code').textContent)
 $('brief').textContent=key?'Write a function from scratch. '+tasks[key][1]:''
 $('nudge').hidden=!key
 $('nudgeText').textContent=''
 $('copyLesson').hidden=!!key
 editor.oninput()
}
$('nudge').onclick=()=>{
 const key=$('exercise').value
 state.nudges??={}
 state.nudges[key]=true
 state.hints++
 $('nudgeText').textContent=tasks[key][2]
 save()
}

shell.ontoggle=()=>{if(!shell.open)terminate()}
