importScripts('runtime/pyodide.js')
async function prepare(){
  const py=await loadPyodide({indexURL:new URL('./runtime/',location.href).href})
  const harness=await (await fetch('practice.py')).text()
  py.runPython(harness)
  return py
}
let ready
onmessage=async({data})=>{
 try{
  ready??=prepare()
  const py=await ready
  py.globals.set('learner_source',data.source)
  py.globals.set('exercise',data.task)
  postMessage(JSON.parse(py.runPython('assess(learner_source,exercise)')))
 }catch(e){postMessage({error:'Python could not start. '+e.message,frames:[]})}
}
