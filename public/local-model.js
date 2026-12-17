// Load only after a visitor chooses the displayed download. Keep inference off the UI thread.
let pipe;
self.onmessage=async ({data})=>{
  try{
    if(data.init){
      const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.6/dist/transformers.min.js');
      env.allowLocalModels=false;
      env.backends.onnx.wasm.numThreads=1;
      pipe=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{
        device:'wasm',dtype:'q8',
        progress_callback:e=>{
          if(e.status==='progress'&&e.file.endsWith('.onnx'))postMessage({progress:Math.round(e.progress)});
        }
      });
      postMessage({ready:true});
    }else{
      const result=await pipe(data.messages,{max_new_tokens:175,do_sample:false,return_full_text:false});
      const out=result[0].generated_text;
      postMessage({text:typeof out==='string'?out:out.at(-1).content});
    }
  }catch{postMessage({error:true})}
};
