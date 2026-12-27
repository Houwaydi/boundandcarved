const C='bac-v2-3.1.0';
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon.png','tesseract.min.js','worker.min.js','tesseract-core-simd-lstm.wasm.js','ara.traineddata.gz','eng.traineddata.gz'])));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bac-v2-')&&x!=C).map(x=>caches.delete(x)))));
self.onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
