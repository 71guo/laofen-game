importScripts('engine.js');self.onmessage=e=>{try{self.postMessage(CatPuzzle.make(e.data.seed,e.data.n))}catch(err){self.postMessage({error:true})}};

