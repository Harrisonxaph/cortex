// Human review stays separate from provisional automatic checks.
const panel=document.createElement('details')
panel.innerHTML=`<summary>Reviewer workshop · Assess independent work</summary>
<p>Use this with a teacher or peer. Ask the learner to explain the rule, change one assumption and rerun a fresh example. Record what you observed. A quiz score or a copied answer cannot demonstrate independent coding.</p>
<label>Evidence<select id="submission"></select></label><pre id="sampleWork"></pre>
<label>Assessment<select id="judgement">
<option value="0">Needs more evidence</option>
<option value="5">5 · Diagnosis</option>
<option value="6">6 · Independent implementation</option>
<option value="7">7 · Transfer</option>
</select></label>
<p id="rubric"></p>
<label>Fresh example, observed result and reasoning<textarea rows="4" id="observedWork"></textarea></label>
<label><input type="checkbox" id="witness">I observed the learner do this without hints or an example answer.</label>
<button id="fileReview">Save reviewer note</button><p id="reviewResult" role="status"></p>
<p>These are local observations. Reviewer identity is unverified. Notes do not change the automatic scores.</p>
<pre id="reviewLog"></pre>`
$('activity').after(panel)
function showRubric(){
 $('rubric').textContent={
 0:'Identify the first unclear step. Give a smaller practice problem before retrying.',
 5:'Ask the learner to isolate a fault, predict the symptom and show a passing test after the repair.',
 6:'Observe a blank start. Check correctness on at least two fresh inputs and ask why each line is needed.',
 7:'Change the context and representation. Ask the learner to adapt a previously demonstrated skill, justify the changes and check a boundary case.'
 }[$('judgement').value]
}
function showSubmission(){
 const attempt=state.attempts[$('submission').value]
 $('sampleWork').textContent=attempt?.value||'Save a written submission using Add learning evidence first.'
 $('fileReview').disabled=!attempt
 $('observedWork').value=''
 $('witness').checked=false
 $('reviewResult').textContent=''
}
function populate(){
 $('submission').replaceChildren()
 state.attempts.forEach((a,index)=>{
  if(!a.ungraded||!categories.some(c=>a.kind.startsWith(c+' · '))||a.kind.includes('Multiple choice'))return
  $('submission').add(new Option((index+1)+' · '+a.kind,index))
 })
 $('reviewLog').textContent=(state.reviews||[]).map(r=>'Attempt '+(r.index+1)+' · '+(r.level?'Observed level '+r.level:'Needs evidence')+' · '+new Date(r.time).toLocaleDateString()+'\n'+r.note).join('\n\n')
 showSubmission()
}
$('submission').onchange=showSubmission
$('judgement').onchange=showRubric
panel.ontoggle=()=>{if(panel.open)populate()}
$('fileReview').onclick=()=>{
 const note=$('observedWork').value.trim(),level=+$('judgement').value,index=+$('submission').value
 if(!note||level>0&&!$('witness').checked){
  $('reviewResult').textContent='Add a review note. For an unobserved task select Needs more evidence.'
  return
 }
 state.reviews??=[]
 state.reviews.push({index,level,note,time:Date.now()})
 save()
 populate()
 $('reviewResult').textContent='Reviewer observation saved.'
}
showRubric()
