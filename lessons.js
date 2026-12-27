const lessons=[]
function weighted([a,b,c,d,bias]){
 const inputs=[a,b], weights=[c,d]
 const lines=[
  'inputs = ['+inputs.join(', ')+']',
  'weights = ['+weights.join(', ')+']',
  'total = 0',
  'for i in range(len(inputs)):',
  '    product = inputs[i] * weights[i]',
  '    total = total + product',
  'output = total + '+bias,
  'print(output)'
 ]
 const frames=[]
 let total=0
 let memory=''
 function push(line,why,change='',selected=-1,printed=''){
  const before=memory
  if(change)memory=change
  frames.push({line,why,before,after:memory,selected,total,printed})
 }
 const lists='inputs (list) = ['+inputs+']'
 const both=lists+', weights (list) = ['+weights+']'
 push(0,'Square brackets collect two counts into one ordered list. The comma separates them. inputs[0] reads the first count.',lists)
 push(1,'Match positions. weights[1] is the second reward. A minus sign makes a penalty.',both)
 push(2,'Start a running score called an accumulator. Without this line the first addition would read an unknown name.',both+', total (int) = 0')
 let previous=''
 for(let i=0;i<inputs.length;i++){
  const status=()=>both+', i (int) = '+i+', total (int) = '+total
  const product=inputs[i]*weights[i]
  push(3,'Iteration '+(i+1)+'. len counts two items. range(2) gives 0 then 1, stopping before 2. The colon starts the repeated block.',status()+previous,i)
  previous=', product (int) = '+product
  push(4,'Four spaces put this line inside the loop. Read position '+i+' in both lists. '+inputs[i]+' × '+weights[i]+' = '+product+'. Mixing positions changes the score.',status()+previous,i)
  const old=total
  total+=product
  push(5,'Read the old total first. '+old+' + ('+product+') = '+total+'. Replace total with the result. Resetting inside the loop would lose earlier scores.',status()+previous,i)
 }
 const final=memory+', output (int) = '+(total+bias)
 push(6,'Returning to the left margin ends the loop. Add the bias once. Inside the loop it could be counted twice if added to total each time.',final)
 push(7,'Display the score. Removing print leaves the stored result available.',final,-1,total+bias)
 return {lines,frames}
}
lessons.push({
 title:'002 · Multiple inputs',
 story:'A space game awards 4 points per rescue and takes away 1 per collision. With 2 rescues and 3 collisions, pair the counts with their rewards. 2 × 4 + 3 × (−1) = 8 − 3 = 5. This sum of matching products is a dot product. Add a starting bonus (bias) once afterwards.',
 names:['Rescues','Collisions','Reward','Penalty','Bonus'],values:[2,3,4,-1,0],build:weighted,
 diagram([a,b,c,d,bias],f){
  const rows=[a,b].map((v,i)=>{
   const y=38+70*i
   const weight=[c,d][i]
   return `<path d="M155 ${y} L248 74" stroke="#ae91ff" stroke-width="2"/><text x="5" y="${y}" fill="${f.selected===i?'#ffcb76':'currentColor'}">${f.selected===i?'›':' '}[${i}] ${v}×${weight}</text>`
  })
  return rows.join('')+`<circle cx="278" cy="74" r="36" fill="#10192a" stroke="#ffcb76"/><text x="278" y="80" fill="currentColor" text-anchor="middle">${f.line<2?'?':f.total}</text>`
 },
 challenge:'A football game scores 3 per goal and 1 per assist. Write the two Python lists for 4 goals and 2 assists, then the loop from scratch. Use inputs, weights, i, product and total. Finish with print(total).',
 hint:'Start total at zero before the loop. Indent both repeated lines.',
 check(source){
  const lines=source.trimEnd().split('\n').filter(s=>s.trim())
  const expected=weighted([4,2,3,1,0]).lines.slice(0,6).concat('print(total)')
  const compact=s=>s.replace(/ *([=,*+()[\]]) */g,'$1').trimEnd()
  const bad=expected.findIndex((line,i)=>!lines[i]||compact(line)!==compact(lines[i]))
  return bad===-1&&lines.length===7?'':'Review instruction '+(bad===-1?8:bad+1)+'. Match the example’s names, order and four-space indentation.'
 },
 repair:'The robot pairs inputs = [2, 3] with weights = [4]. The second lookup fails because weights[1] is missing. Enter a corrected comma-separated weight list for a reward of 4 and penalty of 1.',
 fix:s=>/^4\s*,\s*-1$/.test(s.trim()),
 reason:'Each count needs one matching weight. Check the lengths before multiplying.'
})
