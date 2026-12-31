/* أوفلاين: الشبكة أولا، والكاش لو مفيش */
const C='sinora-13-n',F=['./','index.html',...['ui.css','lock.js','core.js','audio.js','video.js','encode.js','timeline.js','ui.js'].map(n=>'app/'+n),...['alexandria-arabic-700','alexandria-latin-700','almarai-arabic-400','almarai-latin-400'].map(n=>'fonts/'+n+'-normal.woff2')];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
self.onfetch=e=>{if(e.request.method=='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))};
