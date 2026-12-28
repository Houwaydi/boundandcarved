const C='bac-v3-2.0';
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','../v2/icon.png','../v2/tesseract.min.js','../v2/worker.min.js','../v2/tesseract-core-simd-lstm.wasm.js','../v2/ara.traineddata.gz','../v2/eng.traineddata.gz'])));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bac-v3-')&&x!=C).map(x=>caches.delete(x)))));
self.onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
