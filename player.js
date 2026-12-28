lessons.sort((a,b)=>a.title.localeCompare(b.title))
const menu=document.querySelector('#menu')
const first=document.querySelector('#first')
const studio=document.querySelector('#studio')
const $=id=>document.getElementById(id)
let stopLesson=()=>{}
function openLesson(){
 pause()
 stopLesson()
 stopLesson=()=>{}
 const id=Number(menu.value)
 document.title=menu.selectedOptions[0].textContent+' · Cortex'

 state.lesson=id
 track('view',id)
 save()
 localStorage.setItem('lesson',String(id))
 first.hidden=id!==0
 studio.hidden=!id
 if(!id)return
 const lesson=lessons[id-1]
 if(lesson.open)return lesson.open()
 const saved=state.work?.[id]||{}
 const values=lesson.values.map((v,j)=>Number.isInteger(saved.values?.[j])&&saved.values[j]>=(lesson.min?.[j]??(j<2?0:-6))&&saved.values[j]<=(lesson.choices?.[j]?.length-1||6)?saved.values[j]:v)
 let step=Number.isInteger(saved.step)?saved.step:0
 let clock
 studio.innerHTML=`<h1>${lesson.title}</h1><p>${lesson.story}</p>
 <main><article><small>LIVE BROWSER CALCULATION</small>
 <svg id="picture" viewBox="0 0 360 150" aria-hidden="true"></svg>
 <aside id="reading"></aside><div id="sliders"></div>
 <button id="defaults">Reset values</button></article>
 <section><small>PYTHON · SIMULATED STEPS</small><pre id="listing"></pre>
 <button id="prev">Back</button> <button id="advance">Next</button> <button id="auto">Play</button> <button id="rewind">Restart</button>
 <select id="delay" aria-label="Seconds per step"><option value="3000">3 s</option><option value="1500">1.5 s</option><option value="750">0.75 s</option></select>
 <p aria-live="polite" id="explain"></p><aside id="snapshot"></aside>
 <details><summary>Execution history</summary><ol id="past"></ol></details></section></main>
 <section><h2>Find the fault</h2><p>${lesson.repair}</p>
 <input id="fix" aria-label="Repair"><button id="tryFix">Test repair</button><p id="diagnosis"></p>
 <h2>Apply it yourself</h2><p>${lesson.challenge}</p>
 <textarea id="draft" aria-label="Your program" rows="8" spellcheck="false"></textarea>
 <button id="tryDraft">Compare with lesson pattern</button> <button id="help">Hint</button>
 <p id="response" aria-live="polite"></p></section>`
 $('draft').value=saved.draft||''
 function persist(){
  state.work??={}
  state.work[id]={values,step,draft:$('draft').value}
  save()
 }
 function stop(){clearTimeout(clock);clock=null;$('auto').textContent='Play'}
 stopLesson=stop
 function render(){
  const {frames,lines}=lesson.build(values)
  step=Math.min(frames.length-1,Math.max(0,step))
  const f=frames[step]
  $('picture').innerHTML=lesson.diagram(values,f)
  $('reading').textContent=lesson.reading?.(values,f)??('Running total before bonus — '+(f.line<2?'unknown':f.total)+(f.selected>=0?' · active index '+f.selected:''))
  $('listing').innerHTML=lines.map((l,i)=>i===f.line?'<mark>'+l+'</mark>':l).join('\n')
  $('explain').textContent=(step+1)+'/'+frames.length+' · '+f.why
  $('snapshot').textContent='Before — '+(f.before||'empty')+'. Now — '+f.after+'. Printed — '+(f.printed===''?'nothing':f.printed)
  $('past').innerHTML=frames.slice(0,step+1).map(t=>'<li>'+t.why+'</li>').join('')
  persist()
  if(step===frames.length-1){track('demo',id);stop()}
 }
 lesson.names.forEach((n,j)=>{
  const label=document.createElement('label')
  label.innerHTML=n+'<input type="range" min="'+(lesson.min?.[j]??(j<2?0:-6))+'" max="6" value="'+values[j]+'"><output>'+values[j]+'</output>'
  if(lesson.choices?.[j]){
   label.innerHTML=n+'<select></select><output hidden></output>'
   const select=label.querySelector('select')
   lesson.choices[j].forEach((name,i)=>select.add(new Option(name,i)))
   select.value=values[j]
  }
  label.oninput=e=>{stop();values[j]=+e.target.value;e.target.nextSibling.textContent=values[j];step=0;render()}
  $('sliders').append(label)
 })
 $('defaults').onclick=()=>{state.work[id].values=lesson.values.slice();state.work[id].step=0;openLesson()}
 $('draft').oninput=persist
 $('prev').onclick=()=>{stop();step--;render()}
 $('advance').onclick=()=>{stop();step++;render()}
 $('rewind').onclick=()=>{stop();step=0;render()}
 function tick(){
  clock=setTimeout(()=>{step++;render();if(clock)tick()},+$('delay').value)
 }
 $('auto').onclick=()=>{
  if(clock)return stop()
  if(step===lesson.build(values).frames.length-1){step=0;render()}
  $('auto').textContent='Pause';tick()
 }
 $('tryFix').onclick=()=>record(lesson.title+' repair',$('fix').value,lesson.fix($('fix').value),$('diagnosis'),lesson.reason)
 $('tryDraft').onclick=()=>{
  const error=lesson.check($('draft').value)
  record(lesson.title+' pattern',$('draft').value,!error,$('response'),error||'The structure matches. This comparison does not run Python.')
 }
 $('help').onclick=()=>{state.hints++;$('response').textContent=lesson.hint;persist()}
 render()
}
lessons.forEach((lesson,i)=>menu.add(new Option(lesson.title,i+1)))
menu.value=String(state.lesson??localStorage.getItem('lesson')??0)
if(menu.selectedIndex<0)menu.value='0'
menu.onchange=openLesson
openLesson()
