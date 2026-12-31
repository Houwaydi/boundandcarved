/* «احفظ مشروع» والنسخة الاحتياطية: شغل كل الأدوات. بيتحمّل قبل المحررات علشان يرجّع التخزين قبل ما تقراه. */
(()=>{
const KEEP=new Map(),SKIP=['file','tf','of','rs','pn',
 /* الأدوات دي بتحفظ حالتها بنفسها (BACState)، فما نعيدش فتح ملفاتها علشان ما تتكررش */
 'sti','sto2','bg-f','po-f','pe-file','pe-img','eimage_add','etext_open','enotes_in'];
window.BACState||={}; /* كل أداة بتسجل هنا get و set */
const J=(s,d)=>{try{return JSON.parse(s)??d}catch{return d}};
/* القوايم المشتركة بتتدمج ومفيش حاجة موجودة بتتمسح */
const merge=(k,v)=>{const a=J(localStorage.getItem(k)),b=J(v);if(!Array.isArray(a)||!Array.isArray(b))return v;
 const key=x=>x?.id??JSON.stringify(x),have=new Set(a.map(key));return JSON.stringify(a.concat(b.filter(x=>!have.has(key(x)))))};
const putLs=ls=>{for(const [k,v] of Object.entries(ls||{}))try{localStorage.setItem(k,k=='bac-notes'||k=='bac-printers'?merge(k,v):v)}catch{}};
let pending=sessionStorage.getItem('bac-open');sessionStorage.removeItem('bac-open');
pending=J(pending);if(pending)putLs(pending.ls);
window.bacProject=A=>{const $=id=>document.getElementById(id);
addEventListener('change',e=>{const t=e.target;if(t.type!='file'||!t.id||SKIP.includes(t.id)||!t.files.length)return;
 KEEP.set(t.id,t.id=='kf'?[...(KEEP.get('kf')||[]),...t.files]:[...t.files])},true);
const lsAll=()=>Object.fromEntries(Object.keys(localStorage).filter(k=>/^bac-(?!notes-damaged)/.test(k)).map(k=>[k,localStorage.getItem(k)]));
const lib=()=>new Promise((ok,no)=>{const r=indexedDB.open('bac-lib',1);r.onupgradeneeded=()=>r.result.createObjectStore('books',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function books(add){const d=await lib();try{return await new Promise((ok,no)=>{const t=d.transaction('books',add?'readwrite':'readonly'),s=t.objectStore('books'),r=s.getAll();
 if(add)r.onsuccess=()=>{const have=new Set(r.result.map(b=>b.id));for(const b of add)if(!have.has(b.id))s.put(b)};
 t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}}
const allFields=()=>[...document.querySelectorAll('input[id]:not([type=file]):not([type=password]),select[id],textarea[id]')].filter(e=>!SKIP.includes(e.id));
const setFields=l=>{for(const [id,v,c] of l){const e=$(id);if(e){e.value=v;e.checked=c}}};
async function toolStates(){const o={};for(const [k,t] of Object.entries(BACState)){const s=await t.get();if(s)o[k]=s}return o}
async function snap(){
 dispatchEvent(new Event('pagehide')); /* المحررات بتكتب آخر تعديل */
 const sp={};for(const [k,w] of Object.entries(A.spaces))sp[k]={pages:w.pages,base:w.base,files:w.srcs.map(x=>x.bytes)};
 return{pages:A.held||A.pages,files:A.srcs.map(x=>x.bytes),set:A.fields().map(e=>[e.id,e.value,e.checked]),
 x:{base:A.base,sp,all:allFields().map(e=>[e.id,e.value,e.checked]),inputs:[...KEEP],ls:lsAll(),books:await books(),tools:await toolStates(),im:{all:A.imAll,own:[...A.imOwn]}}}}
async function restore(p,k){
 A.pages=[];A.srcs=[];for(const b of p.files)await A.addPdf(b);A.pages=p.pages;const x=p.x;
 if(x){A.base=x.base;for(const [n,s] of Object.entries(x.sp)){const w=A.spaces[n];if(!w)continue;Object.assign(w,A.space());for(const b of s.files)await A.addPdf(b,w);w.pages=s.pages;w.base=s.base;A.count4(n)}
  setFields(x.all);
  for(const [id,files] of x.inputs){const e=$(id);if(!e||SKIP.includes(id))continue;const t=new DataTransfer();files.forEach(f=>t.items.add(f));e.files=t.files;KEEP.delete(id);e.dispatchEvent(new Event('change',{bubbles:true}));await 0}
  A.imAll=x.im.all;A.imOwn.clear();for(const [i,v] of x.im.own)A.imOwn.set(i,v);setFields(x.all)}
 setFields(p.set);A.draw();$('cust').hidden=$('size').value!='c';$('pn').value=k;
 const bad=[];for(const [n,s] of Object.entries(x?.tools||{}))try{await BACState[n].set(s)}catch(e){console.error(n,e);bad.push(n)}return bad}
/* مشروع فيه تخزين: نعمل تحميل من جديد علشان كل أداة تقرا القديم المحفوظ */
window.bacOpenProject=async(p,k)=>{if(!p.x){await restore(p,k);return}
 await books(p.x.books);sessionStorage.setItem('bac-open',JSON.stringify({k,ls:p.x.ls}));location.reload()};
/* النسخة الاحتياطية: أي ملف جوه البيانات بيتحط لوحده في الـzip */
function pack(z,o){let n=0;const walk=v=>{if(v instanceof Blob||v instanceof Uint8Array||v instanceof ArrayBuffer){const path='b/'+(n++),b=v instanceof Blob;z.file(path,v);return{'§':path,t:b?v.type:v instanceof Uint8Array?'u':'a',n:v.name,blob:b}}
 if(Array.isArray(v))return v.map(walk);if(v&&typeof v=='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,walk(x)]));return v};return walk(o)}
async function unpack(z,v){if(v&&v['§']){const f=z.file(v['§']);if(!v.blob){const u=await f.async('uint8array');return v.t=='a'?u.buffer:u}const u=await f.async('arraybuffer');return v.n!=null?new File([u],v.n,{type:v.t}):new Blob([u],{type:v.t})}
 if(Array.isArray(v))return Promise.all(v.map(x=>unpack(z,x)));if(v&&typeof v=='object'){const o={};for(const [k,x] of Object.entries(v))o[k]=await unpack(z,x);return o}return v}
let oldRestore;
/* ملف .carved: المشروع الحالي بس، من غير المكتبة والمفكرة وورّاق والطابعات */
const PERSONAL=/^bac-(mirqam|warraq|notes|printers)/;
async function exportOne(){const z=new JSZip(),p=await snap();p.x.books=[];p.x.ls=Object.fromEntries(Object.entries(p.x.ls).filter(([k])=>!PERSONAL.test(k)));
 const name=($('pn').value.trim()||'project').replace(/[\\/:*?"<>|]/g,'-');z.file('project.json',JSON.stringify(pack(z,{carved:1,name,p})));await BACLock.save(await z.generateAsync({type:'uint8array'}),name+'.carved')}
async function importOne(f){const raw=await BACLock.open(f);if(!raw)return;const z=await JSZip.loadAsync(raw),d=await unpack(z,JSON.parse(await z.file('project.json').async('string')));
 if(d.carved!=1)throw Error('not a .carved project');let k=String(d.name);const have=await A.keys();while(have.includes(k))k+=' (مستورد)';
 const x=d.p.x;x.books=[];x.ls=Object.fromEntries(Object.entries(x.ls||{}).filter(([n])=>/^bac-/.test(n)&&!PERSONAL.test(n)&&localStorage.getItem(n)==null));
 await A.tx('readwrite',o=>o.put(d.p,k));A.list();await bacOpenProject(d.p,k)}
async function backup(){const z=new JSZip(),projects=[];for(const k of await A.keys())projects.push({k,p:await A.tx('readonly',o=>o.get(k))});
 z.file('backup2.json',JSON.stringify(pack(z,{projects,ls:lsAll(),books:await books()})));await A.zipSave(z,'BoundAndCarved-backup.zip')}
async function restoreZip(){const f=$('rs').files[0];if(!f)return alert('اختار ملف النسخة.');const z=await JSZip.loadAsync(f),m=z.file('backup2.json');if(!m)return oldRestore();
 const d=await unpack(z,JSON.parse(await m.async('string'))),have=await A.keys();for(const {k,p} of d.projects)await A.tx('readwrite',o=>o.put(p,have.includes(k)?k+' (مستعاد)':k));
 await books(d.books);putLs(Object.fromEntries(Object.entries(d.ls).filter(([k])=>localStorage.getItem(k)==null||k=='bac-notes'||k=='bac-printers')));
 alert('المشاريع رجعت. اقفل البرنامج وافتحه علشان المكتبة والمفكرة يظهروا.')}
{
 $('ps').onclick=async()=>{const k=$('pn').value.trim();if(!k)return $('pn').focus();try{const s=await snap();await A.tx('readwrite',o=>o.put(s,k));A.list()}catch(e){console.error(e);$('pl').textContent='ماقدرتش أحفظ: المساحة ممكن تكون خلصت.'}};
 const find=a=>[...document.querySelectorAll('button')].find(b=>b.textContent==a||b.textContent==A.EN[a]);
 {const en=document.documentElement.lang=='en',fail=e=>{console.error(e);alert((en?'Failed: ':'حصلت مشكلة: ')+e.message)},row=document.createElement('p');
  const add=(t,f)=>row.append(Object.assign(document.createElement('button'),{type:'button',textContent:t,onclick:f}),' ');
  add(en?'💾 Export .carved file':'💾 تصدير ملف .carved',()=>exportOne().catch(fail));
  add(en?'📂 Import .carved file':'📂 استيراد ملف .carved',()=>{const i=Object.assign(document.createElement('input'),{type:'file',accept:'.carved',onchange:()=>i.files[0]&&importOne(i.files[0]).catch(fail)});i.click()});
  $('pl').before(row)}
 const b=find('نسخة احتياطية لكل المشاريع'),r=find('استعد النسخة');
 if(b)b.onclick=()=>backup().catch(e=>alert('حصلت مشكلة: '+e.message));
 if(r){const o=r.onclick;oldRestore=o;r.onclick=()=>restoreZip().catch(e=>alert('حصلت مشكلة: '+e.message))}
 if(pending)setTimeout(async()=>{try{const p=await A.tx('readonly',o=>o.get(pending.k));const bad=await restore(p,pending.k);alert(bad.length?(document.documentElement.dir=='ltr'?'Project opened, but these tools did not restore: ':'المشروع اتفتح، بس الأدوات دي ما رجعتش: ')+bad.join(', '):'المشروع اتفتح.')}catch(e){console.error(e);alert('حصلت مشكلة: '+e.message)}},300)}
};
})();
