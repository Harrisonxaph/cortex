const datasets=[
 ['Multiplication','2a',a=>2*a],
 ['Linear sensors','a + 2b',(a,b)=>a+2*b],
 ['Curve','a squared',a=>a*a],
 ['XOR regions','1 if signs differ',(a,b)=>Number((a>0)!==(b>0))],
 ['Points','1 if a + b exceeds zero',(a,b)=>Number(a+b>0)],
 ['Circles','1 inside radius 0.65',(a,b)=>Number(a*a+b*b<.65**2)],
 ['Robot sensors','1 for high temperature and vibration',(a,b)=>Number(a>.1&&b>0)],
 ['Football','fictional shot quality 0.5 + 0.2a − 0.3b',(a,b)=>.5+.2*a-.3*b],
 ['Telemetry','simulated acceleration a − b squared',(a,b)=>a-b*b]
]
function experiment(config,includeTest=false){
 const {dataset,width,rule,method,rate,epochs,loss}=config
 if(!Number.isInteger(width)||width<1||width>8||!Number.isInteger(epochs)||epochs<1||epochs>300)throw Error('Outside mobile limits')
 let seed=42
 const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2147483648-1}
 const rows=Array.from({length:96},(_,id)=>{
  const x=[random(),random()]
  return {id,x,y:datasets[dataset][2](...x)}
 })
 const train=rows.slice(0,64),valid=rows.slice(64,80)
 const model={inputs:[0,0],layers:[layer(width,2,rule),layer(1,width,0)]}
 const params=[]
 model.layers.forEach((row,l)=>row.forEach((n,j)=>{
  for(let k=0;k<n.weights.length;k++){
   n.weights[k]=random()
   params.push({w:n.weights[k],m:0,v:0,l,j,k})
  }
  params.push({w:0,m:0,v:0,l,j,k:-1})
 }))
 const initial=structuredClone(model.layers)
 function score(data,gradients){
  let total=0
  for(const {x,y} of data){
   model.inputs=x
   const output=forward(model).at(-1)[0].y
   const diff=output-y
   total+=loss==='MSE'?diff*diff:Math.abs(diff)
   if(gradients){
    const g=backward(model,[y])
    const scale=loss==='MSE'?2:diff===0?0:1/Math.abs(diff)
    params.forEach(({l,j,k},i)=>{
     const unit=g[l][j]
     gradients[i]+=scale*(k<0?unit.bias:unit.weights[k])/data.length
    })
   }
  }
  return total/data.length
 }
 const history=[]
 for(let t=1;t<=epochs;t++){
  const gradients=params.map(()=>0)
  const training=score(train,gradients)
  history.push([training,score(valid)])
  params.forEach((p,i)=>{
   Object.assign(p,update(method,p,gradients[i],rate,t))
   if(!Number.isFinite(p.w)||Math.abs(p.w)>1e5)throw Error('Diverged. Lower the rate.')
   const n=model.layers[p.l][p.j]
   if(p.k<0)n.bias=p.w
   else n.weights[p.k]=p.w
  })
 }
 history.push([score(train),score(valid)])
 return {version:1,config,seed:42,split:[64,16,16],initial,layers:model.layers,history,
  test:includeTest?score(rows.slice(80)):null,rows:includeTest?rows:rows.slice(0,80)}
}
