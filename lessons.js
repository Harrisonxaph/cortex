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

const functions=[
 {name:'Linear',formula:'x',fn:x=>x,why:'Pass the number through unchanged. This is the identity function.'},
 {name:'ReLU',formula:'max(0, x)',fn:x=>Math.max(0,x),why:'Keep positive values and replace any negative value with zero.'},
 {name:'Sigmoid',formula:'1 / (1 + math.exp(-x))',fn:x=>1/(1+Math.exp(-x)),why:'math.exp raises a constant near 2.718 to the given power. Negate x, exponentiate, add one and divide one by that sum. At zero this gives 1 / 2. The result lies between zero and one.'},
 {name:'Tanh',formula:'math.tanh(x)',fn:Math.tanh,why:'math.tanh squeezes signed inputs between −1 and 1. It divides the difference of exp(x) and exp(−x) by their sum. At zero both are 1 so the result is zero.'}
]
const fmt=n=>String(+n.toFixed(5))
function activation([x,type]){
 const {name,fn,formula,why}=functions[type]
 const lines=[],frames=[]
 let memory=''
 function add(line,why,after=memory,printed=''){
  frames.push({line,why,before:memory,after,printed})
  memory=after
 }
 if(type>1){
  lines.push('import math')
  add(0,'Import makes Python’s maths toolbox available. The dot selects a function inside it.','math (module)')
 }
 const start=lines.length
 lines.push('def activate(x):')
 add(start,'def names a reusable function. x is its local input name, called a parameter. The colon begins its indented body. Defining it does not run it.', 'activate (function)')
 if(type===1) lines.push('    if x > 0:','        return x','    return 0')
 else lines.push('    return '+formula)
 const call=lines.length
 lines.push('output = activate('+x+')','print(output)')
 add(call,'The parentheses supply '+x+' as the argument. Python waits for the function to finish before storing output.',memory+', x = '+x+' (int)')
 if(type===1)add(start+1,'The > comparison asks whether x is greater than zero. It gives '+(x>0?'True, so run the deeper line.':'False, so skip the deeper line.'))
 const y=fmt(fn(x))
 add(type===1?start+(x>0?2:3):start+1,why+' return sends '+y+' to the caller and ends the function. Without a return on this path Python would send None.',memory+', returning '+y)
 add(call,'The local x leaves scope. Store the returned number. A float represents a number that can have a fractional part.','activate (function), output = '+y+(type>1?' (float)':' (int)'))
 add(call+1,'Print the stored result. This display rounds to five decimal places.',memory,y)
 return {lines,frames}
}
lessons.push({
 title:'003 · Activation laboratory',
 story:'A robot can push forwards or stay still. A command of −2 should produce 0 push, while 3 should produce 3. This rule is called ReLU. An activation transforms a neuron’s sum. A bend lets a network change its slope across inputs. Try each rule at zero and then at −2.',
 names:['Input','Rule'],min:[-6,0],values:[-2,1],choices:{1:functions.map(f=>f.name)},build:activation,
 diagram([x,t]){
  const y=v=>75-functions[t].fn(v)*11
  const points=Array.from({length:121},(_,i)=>(30+i*2.5)+','+y(i/10-6))
  return `<path stroke="#9faec4" d="M20 75H340M180 0V150"/><polyline fill="none" stroke="#66eee4" stroke-width="3" points="${points.join(' ')}"/><circle cx="${180+25*x}" cy="${y(x)}" r="6" fill="#ffcb76"/>`
 },
 reading:([x,t])=>functions[t].name+' · input '+x+' → output '+fmt(functions[t].fn(x))+' · Horizontal input and vertical output both span −6 to 6. '+functions[t].why,
 repair:'A controller uses if x < 0 followed by return x, otherwise returning 0. It passes −2 and blocks 3. Replace the comparison symbol to pass only positive inputs.',
 fix:s=>s.trim()==='>',reason:'Place the larger side of > beside x. Check −2, 0 and 3.',
 challenge:'A game clips negative energy to zero. Define energy(x) with def, if and two returns. Use four spaces per indentation level.',
 hint:'Return x inside the positive branch. Put return 0 one level further left.',
 check:s=>/^def energy\(x\):\n    if x *> *0:\n        return x\n    return 0$/.test(s.trimEnd())?'':'Check the function name, colon and indentation. Use x > 0 and return the original positive input.'
})
