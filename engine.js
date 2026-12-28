// Only the integer expressions taught in lesson one. Never evaluate source as JS.
function expression(source, env) {
  if (source.length > 200) throw Error('Try a shorter expression.')
  const tokens = source.match(/[a-zA-Z_]\w*|\d+|[^ \t]/g) || []
  let pos = 0
  function atom() {
    const token = tokens[pos++]
    if (token === '(') {
      const value = sum()
      if (tokens[pos++] !== ')') throw Error('Close the parentheses.')
      return value
    }
    if (token === '-') return -atom()
    if (/^(0|[1-9]\d{0,4})$/.test(token)) return Number(token)
    if (Object.hasOwn(env, token)) return env[token]
    throw Error('Use a whole number or a name already assigned.')
  }
  function product() {
    let value = atom()
    while (tokens[pos] === '*') {
      pos++
      value *= atom()
    }
    return value
  }
  function sum() {
    let value = product()
    while (tokens[pos] === '+') {
      pos++
      value += product()
    }
    return value
  }
  const result = sum()
  if (pos !== tokens.length || !Number.isSafeInteger(result)) throw Error('Check your operators and number sizes.')
  return result
}

function assess(source, repairOnly=false) {
  const lines = source.split('\n').filter(line=>line.trim())
  let index = 0
  try {
    function assignment(name, env) {
      const match = lines[index]?.match(/^([a-z_]\w*)[ \t]*=(.*)$/)
      if (match?.[1] !== name) throw Error('Start with '+name+' and use = to store a value.')
      return expression(match[2], env)
    }
    if (repairOnly) {
      for (const goals of [0,1,3,10]) {
        if (assignment('output',{goals}) !== goals*3+2)
          throw Error('Try '+goals+' goals. Add the starting bonus only once.')
      }
    } else {
      const env = {}
      for (const [name,value] of Object.entries({input_value:6,weight:4,bias:7})) {
        if (assignment(name,env) !== value) throw Error('Check the number for '+name+'.')
        env[name] = value
        index++
      }
      for (const [input_value,weight,bias] of [[6,4,7],[0,3,2],[2,-3,1],[5,2,0]]) {
        if (assignment('output',{input_value,weight,bias}) !== input_value*weight+bias)
          throw Error('Use the three names so changing a value still works. Multiply before adding.')
      }
      index++
      if (!/^print\s*\(\s*output\s*\)\s*$/.test(lines[index]||'')) throw Error('Pass output to print using parentheses.')
    }
    if (lines.length !== index+1) throw Error('Remove extra instructions.')
    return {ok:true,message:repairOnly?'Four examples passed, including zero goals.':'The battery reaches 31. Three changed inputs also passed.'}
  } catch(error) {
    return {ok:false,message:'Instruction '+(index+1)+' — '+error.message}
  }
}

function trace([x,w,b]){
 const m=x*w,y=m+b
 const lines=[`input_value = ${x}`,`weight = ${w}`,`bias = ${b}`,'','output = input_value * weight + bias','','print(output)']
 const steps=[
 'Choose the name input_value. No value is stored until assignment.',
 '= binds the name on the left to the number on the right.',
 'Store the multiplier. Zero removes the input’s effect.',
 'Store the starting offset. Zero removes the head start.',
 'Read the right side first. * means multiplication and goes before +.',
 `${x} × ${w} gives ${m}. This temporary value has no new name.`,
 `+ adds the bias. The temporary result is now ${y}.`,
 'Store that result in output. Assignment itself displays nothing.',
 'Parentheses pass output to print. Without this call the stored value stays silent.'
 ]
 const snapshot=n=>['input_value','weight','bias','output'].map((k,j)=>n>=[1,2,3,7][j]?k+' = '+[x,w,b,y][j]+' (int)':'').filter(Boolean).join(', ')||'empty'

 return steps.map((why,i)=>({
   lines,why,line:[0,0,1,2,4,4,4,4,6][i],
   before:snapshot(i-1),after:snapshot(i),
   printed:i===8?y:null,
   stage:['Input','Input','Weight','Bias','Product','Product','Output','Output','Output'][i]
 }))
}
