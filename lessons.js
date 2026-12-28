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

function errors([p,q,t,u]){
 const a=p-t,b=q-u,m=(a*a+b*b)/2
 const lines=[
  'first = '+p+' - '+t,'second = '+q+' - '+u,
  'distance = abs(first)','square_a = first ** 2','square_b = second ** 2',
  'mean = (square_a + square_b) / 2','print(mean)'
 ]
 const frames=[]
 let after=''
 const step=(why,name,value,printed='')=>{
  const before=after
  if(name)after+=(after?', ':'')+name+' = '+value+(name==='mean'?' (float)':' (int)')
  frames.push({line:frames.length,why,before,after,printed})
 }
 step('Subtract the observed value from the prediction. Positive means too high, negative too low.','first',a)
 step('Keep the second miss separate. Adding signed misses could hide errors of opposite signs.','second',b)
 step('abs drops the sign. This measures distance without direction. Removing this comparison will not change the mean square.','distance',Math.abs(a))
 step('** raises to a power. Squaring means multiplying the number by itself. '+a+' × ('+a+') = '+a*a+'.','square_a',a*a)
 step('Square the second difference too. Doubling a miss quadruples its squared cost.','square_b',b*b)
 step('Parentheses add both costs before / divides by the count. Division gives a float. Without parentheses only the second cost would be halved.','mean',m)
 step('Print the mean squared error. A smaller value means closer predictions on these two examples.','',null,m.toFixed(1))
 return {lines,frames}
}
lessons.push({
 title:'005 · Prediction errors',names:['Forecast A','Forecast B','Actual A','Actual B'],values:[3,1,2,4],min:[0,0,0,0],
 story:'You predict 3 and 1 goals. Teams score 2 and 4. How far off were you? The errors are 1 and −3. Absolute distances are 1 and 3. Squaring gives 1 and 9, averaging gives (1 + 9) / 2 = 5. A loss is a score we try to reduce. For categories such as win or lose, we can instead penalise assigning a low probability to the real result. A confident wrong prediction then costs more.',
 build:errors,
 diagram([p,q,t,u],f){
  return [p-t,q-u].map((v,i)=>`<text fill="currentColor" x="8" y="${42+i*72}">${i?'B':'A'}</text><rect x="36" y="${20+i*72}" height="28" width="${8*v*v}" fill="${f.line===3+i?'#ffcb76':'#a98bff'}"/><text fill="currentColor" x="${40+8*v*v}" y="${42+i*72}">${v*v}</text>`).join('')
 },
 reading:([p,q,t,u])=>'Bar lengths show squared errors. Mean absolute error = '+(Math.abs(p-t)+Math.abs(q-u))/2+' · Mean squared error = '+((p-t)**2+(q-u)**2)/2,
 repair:'The expression 1 + 9 / 2 gives 5.5. Rewrite it with parentheses to average the two costs.',
 fix:s=>s.replace(/ /g,'')==='(1+9)/2',reason:'Group the two numbers before division.',
 challenge:'Two landing errors are stored in a and b. Write one line assigning the mean of their squares to loss. Use ** 2.',
 hint:'Put the addition inside parentheses, then divide by two.',
 check:s=>s.replace(/ /g,'')==='loss=(a**2+b**2)/2'?'':'Square each error separately and check the order of operations.'
})

function calculation(rows){
 let memory=''
 const lines=rows.map(r=>r[0])
 const frames=rows.map(([code,value,why],line)=>{
  const before=memory
  const printed=code.startsWith('print(')
  if(!printed)memory+=(memory?', ':'')+code.split(' = ')[0]+' = '+fmt(value)+' ('+(Number.isInteger(value)&&!code.includes('/')&&!(code.startsWith('dy ')&&rows[2][1]!==1)?'int':'float')+')'
  return {line,why,before,after:memory,printed:printed?fmt(value):''}
 })
 return {lines,frames}
}
const sizes=[1,0.5,0.1,0.01,0.001]
function slope([x,index]){
 const h=sizes[index],y=x*x,change=(x+h)**2-y
 return calculation([
  ['x = '+x,x,'Choose a horizontal position. Negative positions lie left of zero.'],
  ['y = x ** 2',y,'Square x to get the height at this point.'],
  ['dx = '+h,h,'Choose a small positive step. dx is a name for the change in x. Zero would cause division by zero.'],
  ['dy = (x + dx) ** 2 - y',change,'Calculate the new height, then subtract the original height. This is the rise.'],
  ['estimate = dy / dx',change/h,'Divide rise by horizontal change to find the slope between two points.'],
  ['exact = 2 * x',2*x,'Expand the square. The change is 2 × x × dx + dx². Divide by dx to get 2 × x + dx. As dx approaches zero, the slope approaches 2 × x. This limit is the derivative.'],
  ['print(exact)',2*x,'Print the exact local slope. A tangent is the straight line through the point with this slope.']
 ])
}
lessons.push({
 title:'007 · Gradient explorer',names:['Position x','Step dx'],min:[-6,0],values:[2,0],choices:{1:sizes.map(String)},build:slope,
 story:'A test track has height y = x². How steep is it at 2? Move from 2 to 3. Height rises from 4 to 9. Divide the rise 5 by the run 1 to get an average slope of 5. Try shorter steps before reading the exact rule. When height depends on several inputs, vary only one and hold the others fixed to measure a partial derivative.',
 diagram([x,index]){
  const h=sizes[index],point=(u,v)=>(180+22*u)+','+(128-2.4*v)
  const points=Array.from({length:141},(_,i)=>point(i/10-7,(i/10-7)**2))
  const line=m=>[-7,7].map(u=>point(u,x*x+m*(u-x))).join(' ')
  return `<path stroke="#9caac5" d="M10 128H350M180 0V150"/><g fill="none" stroke-width="2"><polyline stroke="#66eee4" points="${points.join(' ')}"/><polyline stroke="#ffc56b" points="${line(2*x)}"/><polyline stroke="#c19aff" stroke-dasharray="5 4" points="${line(2*x+h)}"/></g>`+[x,x+h].map(u=>`<circle fill="white" cx="${180+22*u}" cy="${128-2.4*u*u}" r="4"/>`).join('')
 },
 reading:([x,i])=>'Position ('+x+', '+x*x+') · dx '+sizes[i]+' · dy '+fmt((x+sizes[i])**2-x*x)+' · Dashed estimate '+fmt(2*x+sizes[i])+' · Solid tangent slope '+2*x+'. In the rover loss the squared quantity is the error. Its slope is twice the error. Changing weight by one changes error by two, so multiply that slope by two.',
 repair:'At x = 2, a learner divides dx by dy. Enter the corrected division for rise over run.',
 fix:s=>s.replace(/ /g,'')==='dy/dx',reason:'The vertical change belongs on top.',
 challenge:'A robot pays cost = speed². Write an assignment for the exact slope using speed and store it in slope.',
 hint:'Double the input, without squaring it.',check:s=>/^slope=(2\*speed|speed\*2)$/.test(s.replace(/ /g,''))?'':'Use slope on the left and multiply speed by two.'
})

function reverse([a,b]){
 return calculation([
  ['a = '+a,a,'Store the number of packs. Treat both inputs as continuous for this calculation.'],
  ['b = '+b,b,'Store the value per pack. Hold it fixed when studying a.'],
  ['c = a * b',a*b,'The product depends on both inputs. Its local slope for a is b and its slope for b is a.'],
  ['d = c + a',a*b+a,'Add the bonus. There are two routes from a to d. Now walk backwards.'],
  ['grad_d = 1',1,'A one-unit change in d gives a one-unit change in itself. Start the reverse pass with 1.'],
  ['grad_c = grad_d * 1',1,'Adding c passes its change through unchanged. Multiply the incoming slope by this local slope of 1.'],
  ['grad_a = grad_d * 1',1,'First count the direct path through the bonus. This is only part of the answer.'],
  ['grad_b = grad_c * a',a,'A change in b is multiplied by a on its way to c. Multiply along the path.'],
  ['grad_a = grad_a + grad_c * b',1+b,'Add the product path to the direct contribution. Overwriting would lose the bonus.'],
  ['print(grad_a)',1+b,'The printed value measures the effect of a on d, holding b fixed.']
 ])
}
lessons.push({
 title:'008 · Backpropagation',names:['Packs a','Points b'],values:[2,3],min:[0,0],build:reverse,
 story:'Two supply packs earn three points each plus a bonus of one per pack. The total is 2 × 3 + 2 = 8. One more pack gives 4 more points. Trace the two routes that explain why. The chain rule multiplies slopes along a route. Add the results where routes meet. Backpropagation applies that rule from result to inputs.',
 diagram([a,b],f){
  const back=f.line>=4
  const labels=back?['a '+(f.line>=8?1+b:f.line>=6?'1*':'?'),'b '+(f.line>=7?a:'?'),'c '+(f.line>=5?1:'?'),'d 1']:['a '+a,'b '+b,'c '+a*b,'d '+(a*b+a)]
  return '<path d="M50 35L180 104H310L50 35M50 110L180 104" fill="none" stroke="#ae91ff" stroke-width="3"/>'+[[50,35],[50,110],[180,104],[310,104]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="32" fill="#10192a" stroke="${back?'#ffc56b':'#64e3dc'}"/><text fill="currentColor" x="${x}" y="${y+6}" text-anchor="middle">${labels[i]}</text>`).join('')
 },
 reading:([a,b],f)=>f.line<4?'Forward values · a × b = '+a*b+' · c + a = '+(a*b+a):'Reverse slopes from d to c, b and a. ? means pending, * means partial. '+f.why,
 repair:'A teammate calculates only grad_c * b for a. At a = 2 and b = 3 what is the corrected gradient?',
 fix:s=>s.trim()==='4',reason:'The missing direct path contributes 1.',
 challenge:'A game doubles the bonus so d = c + 2 * a. Write grad_a using grad_c and b. Assume grad_d is one.',
 hint:'Replace the direct slope 1 with 2.',check:s=>s.replace(/ /g,'')==='grad_a=2+grad_c*b'?'':'Place the direct contribution first, then add the product path.'
})
