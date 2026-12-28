function workshop(lesson){
 studio.innerHTML=`<h1></h1><small></small><p></p><div id="prep"></div>
 <main><article><label>Experiment<select id="example"></select></label>
 <pre id="program"></pre>
 <button id="prev">Back</button> <button id="advance">Next</button> <button id="auto">Play</button> <button id="rewind">Restart</button>
 <select id="delay" aria-label="Seconds per step"><option value="3000">3 s</option><option value="1500">1.5 s</option><option value="750">0.75 s</option></select>
 <aside id="explain" aria-live="polite"></aside><details id="inside"><summary>Inspect recorded lines and updates</summary><pre id="blockCode"></pre><label>Event<input type="range" id="blockRange" min="0"></label><button id="blockBack">Earlier line</button> <button id="blockNext">Next line</button><p id="blockNote" role="status"></p><pre id="blockValues"></pre></details></article>
 <section><small>VARIABLES AFTER THIS STEP</small><div id="variables"></div>
 <details><summary>Previous variables</summary><pre id="previous"></pre></details>
 <h3>Printed output</h3><pre id="printed"></pre><details><summary>History</summary><ol id="past"></ol></details></section></main>
 <section><h2>Independent workshop</h2><p id="task"></p>
 <textarea id="work" rows="7" aria-label="Draft Python"></textarea>
 <p>Local notebook · compare by hand or run in your own Python environment.</p>
 <button id="saveDraft">Record attempt</button><button id="help">Hint</button> <button id="solution">Reveal example</button><pre id="response"></pre></section>`
 studio.querySelector('h1').textContent=lesson.title
 studio.querySelector('small').textContent='RECORDED · '+lesson.runtime
 studio.querySelector('p').textContent=lesson.story
 for(const [title,text] of lesson.preparation){
  const d=document.createElement('details')
  d.innerHTML='<summary></summary><pre></pre>'
  d.firstChild.textContent=title;d.lastChild.textContent=text;$('prep').append(d)
 }
 const id=menu.value
 if(id==="11"){
  const quiz=document.createElement("section")
  quiz.innerHTML='<h2>Predict the new gradient</h2><p>Start x at 4 with an empty gradient. Backpropagate x squared twice on fresh graphs without clearing x.grad. What is the accumulated value?</p><input type="number" aria-label="Gradient" id="torchGuess"> <button id="torchCheck">Check gradient</button><p id="torchFeedback" aria-live="polite"></p>'
  studio.append(quiz)
  $("torchCheck").onclick=()=>record("Torch prediction",$("torchGuess").value,$("torchGuess").valueAsNumber===16,$("torchFeedback"),"Each pass contributes 2 × 4. Add both contributions.")
 }
 const old=state.work?.[id]
 lesson.runs.forEach((run,i)=>$('example').add(new Option(run.label,i)))
 $('example').selectedIndex=lesson.runs[old?.values[0]]?old.values[0]:0
 $('task').textContent=lesson.challenge
 $('work').value=old?.draft||''
 let step=old?.step||0,timer
 function persist(){
  state.work??={}
  state.work[id]={values:[$('example').selectedIndex],step,draft:$('work').value}
  save()
 }
 function stop(){clearTimeout(timer);timer=null;$('auto').textContent='Play'}
 stopLesson=stop
 function render(){
  const frames=lesson.runs[$('example').selectedIndex].frames
  step=Math.max(0,Math.min(step,frames.length-1))
  const frame=frames[step]
  blockViewer(frame)
  $('program').replaceChildren()
  $('past').replaceChildren()
  frames.forEach((f,i)=>{
   const el=document.createElement(i===step?'mark':'span')
   el.textContent=f.code+'\n';$('program').append(el)
   if(i<=step){const item=document.createElement('li');item.textContent=f.why;$('past').append(item)}
  })
  $('explain').textContent=(step+1)+'/'+frames.length+' · '+frame.why
  $('printed').textContent=frame.output||'Nothing printed yet'
  $('previous').textContent=JSON.stringify(frames[step-1]?.memory||{},null,2)
  $('variables').replaceChildren()
  for(const [key,v] of Object.entries(frame.memory)){
   const box=document.createElement('pre')
   box.textContent=key+' = '+(typeof v==='string'?v:'Value('+v.data+') · '+v.links+' links · gradient '+v.grad)
   if(typeof v==='object'){
    const bar=document.createElement('meter')
    bar.min=-10;bar.max=10;bar.value=v.grad;bar.setAttribute('aria-label',key+' gradient from −10 to 10')
    box.append(document.createElement('br'),bar)
   }
   $('variables').append(box)
  }
  persist()
  if(step===frames.length-1){track('demo',Number(id));stop()}
 }
 $('prev').onclick=()=>{stop();step--;render()}
 $('advance').onclick=()=>{stop();step++;render()}
 $('example').onchange=$('rewind').onclick=()=>{stop();step=0;render()}
 function tick(){timer=setTimeout(()=>{step++;render();if(timer)tick()},+$('delay').value)}
 $('auto').onclick=()=>{if(timer)return stop();$('auto').textContent='Pause';tick()}
 $('work').oninput=persist
 $('help').onclick=()=>{state.hints++;$('response').textContent=lesson.hint;save()}
 $('solution').onclick=()=>{state.hints++;$('response').textContent=lesson.solution;save()}
 $('saveDraft').onclick=()=>record(lesson.title+' ungraded',$('work').value,false,$('response'),'Draft recorded for review.')
 render()
}
for(const lesson of recordings)lessons.push({title:lesson.title,open:()=>workshop(lesson)})
