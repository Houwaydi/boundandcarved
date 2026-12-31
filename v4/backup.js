/* نسخة احتياطية (localStorage + IndexedDB). في النسخة المحمولة بتتحفظ لوحدها في portable/data */
(async()=>{
const portable=location.hostname=='localhost'&&location.port=='8377';
const wait=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function enc(v){
 if(v instanceof Blob)return{$t:'Blob',m:v.type,d:b64(new Uint8Array(await v.arrayBuffer()))};
 if(v instanceof ArrayBuffer)return{$t:'ArrayBuffer',d:b64(new Uint8Array(v))};
 if(ArrayBuffer.isView(v))return{$t:v.constructor.name,d:b64(new Uint8Array(v.buffer,v.byteOffset,v.byteLength))};
 if(v instanceof Date)return{$t:'Date',d:v.getTime()};
 if(Array.isArray(v))return Promise.all(v.map(enc));
 if(v&&typeof v=='object'){const o={};for(const k in v)o[k]=await enc(v[k]);return o}
 return v}
function dec(v){
 if(Array.isArray(v))return v.map(dec);
 if(!v||typeof v!='object')return v;
 if(v.$t=='Date')return new Date(v.d);
 if(v.$t){const u=un(v.d);return v.$t=='Blob'?new Blob([u],{type:v.m}):v.$t=='ArrayBuffer'?u.buffer:new globalThis[v.$t](u.buffer)}
 const o={};for(const k in v)o[k]=dec(v[k]);return o}
async function dump(){
 const ls={...localStorage};delete ls['bac-stamp'];const dbs=[];
 const names=(await indexedDB.databases()).map(d=>d.name).filter(n=>/^bac/i.test(n)).sort();
 for(const name of names){const db=await wait(indexedDB.open(name)),stores=[];
  for(const s of db.objectStoreNames){const st=db.transaction(s).objectStore(s),[keys,vals]=await Promise.all([wait(st.getAllKeys()),wait(st.getAll())]);
   stores.push({name:s,keyPath:st.keyPath,auto:st.autoIncrement,keys,vals:await enc(vals)})}
  dbs.push({name,version:db.version,stores});db.close()}
 return{app:'BoundAndCarved',ls,dbs}}
async function restore(d){
 if(d.app!='BoundAndCarved')throw new Error('الملف مش نسخة احتياطية');
 for(const x of d.dbs){const o=indexedDB.open(x.name);
  o.onupgradeneeded=()=>{for(const s of x.stores)o.result.createObjectStore(s.name,{keyPath:s.keyPath,autoIncrement:s.auto})};
  let db=await wait(o);
  if(db.version<x.version){db.close();db=await wait(indexedDB.open(x.name,x.version))}
  for(const s of x.stores){if(!db.objectStoreNames.contains(s.name))continue;
   const t=db.transaction(s.name,'readwrite'),st=t.objectStore(s.name),vals=dec(s.vals);st.clear();
   vals.forEach((v,i)=>s.keyPath?st.put(v):st.put(v,s.keys[i]));
   await new Promise((ok,no)=>{t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)})}
  db.close()}
 localStorage.clear();for(const k in d.ls)localStorage.setItem(k,d.ls[k])}

const bar=document.createElement('div');bar.style.cssText='position:fixed;left:6px;bottom:2px;z-index:99;display:flex;gap:6px;font-size:12px';
const btn=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='font-size:12px;padding:2px 8px';b.onclick=f;bar.append(b);return b};
btn('نسخة احتياطية',async()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(await dump())],{type:'application/json'}));a.download='BoundAndCarved-backup.json';a.click()});
const inp=document.createElement('input');inp.type='file';inp.accept='.json';
let busy=false;
inp.onchange=async()=>{if(!inp.files[0]||!confirm('الاسترجاع هيستبدل المحفوظ هنا. تكمّل؟'))return;busy=true;
 try{await restore(JSON.parse(await inp.files[0].text()));localStorage.removeItem('bac-stamp');if(portable)await push();location.reload()}catch(e){busy=false;alert(e.message)}};
btn('استرجاع',()=>inp.click());document.body.append(bar);
/* دوسة على الشعار: خاتمة حفظ */
{const css=document.createElement('style');css.textContent=`#rail>svg{cursor:pointer}#bac-keep{border:2px solid #c9a24b;background:#1b2342;color:#f3ead6;font-family:Amiri,serif;text-align:center;padding:24px 20px;width:min(420px,88vw)}#bac-keep::backdrop{background:#0b0f1fcc}#bac-keep h2{color:#e6c675;font-size:34px;margin:0 0 12px;direction:ltr;animation:bacink 1.1s ease-out}#bac-keep p{margin:2px 0;line-height:1.9;color:#cdbd93}#bac-keep button{font:inherit;font-size:17px;margin:14px 4px 0;padding:6px 16px;background:none;color:#f3ead6;border:1px solid #c9a24b;cursor:pointer}@keyframes bacink{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}@media(prefers-reduced-motion:reduce){#bac-keep h2{animation:none}}`;document.head.append(css);
 const open=()=>{const d=document.createElement('dialog');d.id='bac-keep';d.dir='rtl';d.innerHTML='<h2>BoundAndCarved</h2>';
  for(const[t,f]of[['احفظ نسخة',()=>bar.children[0].click()],['استرجع نسخة',()=>inp.click()],['ارجع للشغل',()=>{}]]){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{d.close();f()};d.append(b)}
  d.onclose=()=>d.remove();document.body.append(d);d.showModal()};
 addEventListener('click',e=>{if(e.target.closest('#rail>svg'))open()})}
let last='';
async function push(){const d=await dump(),s=JSON.stringify(d);if(s==last)return;const stamp=String(Date.now());
 const r=await fetch('/__data',{method:'POST',body:JSON.stringify({...d,stamp})});if(!r.ok)throw new Error('save');last=s;localStorage.setItem('bac-stamp',stamp)}
if(!portable)return;
const mark=document.createElement('span');bar.append(mark);
try{const d=await(await fetch('/__data')).json();
 if(d.stamp&&d.stamp!=localStorage.getItem('bac-stamp')){await restore(d);localStorage.setItem('bac-stamp',d.stamp);location.reload();return}
}catch(e){mark.textContent='⚠ ملف الحفظ ما اتقراش، الحفظ في الفولدر واقف';return}
const tick=async()=>{if(!busy){busy=true;try{await push();mark.textContent='محفوظ في الفولدر'}catch{mark.textContent='⚠ الحفظ في الفولدر فشل'}busy=false}setTimeout(tick,5000)};
tick();
})();
