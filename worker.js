importScripts('lessons.js','network.js','arena.js','experiment.js')
onmessage=({data})=>{
 try{postMessage(experiment(data.config,data.test))}
 catch(error){postMessage({error:error.message})}
}
