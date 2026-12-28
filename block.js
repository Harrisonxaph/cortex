function blockViewer(frame){
 const panel=$('inside')
 const events=frame.events
 panel.hidden=!events?.length
 if(panel.hidden)return
 const lines=frame.code.split('\n')
 const range=$('blockRange')
 range.max=events.length-1
 range.value=0
 function draw(){
  const index=+range.value
  const [line,changes,note]=events[index]
  const prior=Object.assign({},...events.slice(0,index).map(e=>e[1]))
  const current={...prior,...changes}
  $('blockCode').replaceChildren()
  lines.forEach((text,i)=>{
   const row=document.createElement(line===i+1?'mark':'span')
   row.textContent=text+'\n'
   $('blockCode').append(row)
  })
  $('blockNote').textContent=(index+1)+' / '+events.length+' · '+(line?'Before line '+line:'End')+' · '+(note||events.find(e=>e[0]===line)?.[2]||frame.why)
  $('blockValues').textContent=Object.entries(current).map(([key,value])=>{
   const before=key in changes&&key in prior?prior[key]+' → ':''
   return key+' = '+before+value
  }).join('\n')||'No tracked quantities yet.'
 }
 $('blockBack').onclick=()=>{range.stepDown();draw()}
 $('blockNext').onclick=()=>{range.stepUp();draw()}
 range.oninput=draw
 draw()
}
