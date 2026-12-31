/* حماية الملفات الموحدة لكل الأقسام (AES-256-GCM + PBKDF2). البرنامج بيولّد المفتاح وما بيعرضوش، وبينزل في ملف تكست.
   أي قسم جديد: await BACLock.save(بيانات,'الاسم.امتداد')  و  await BACLock.open(ملف) → Uint8Array أو null */
(()=>{
const MAGIC='PIXENC1\n',ITER=600000,enc=new TextEncoder(),dec=new TextDecoder();
const T=(a,e)=>document.documentElement.lang=='en'?e:a;
const el=(t,p={},to)=>{const x=Object.assign(document.createElement(t),p);to&&to.append(x);return x};
const locked=b=>dec.decode(b.subarray(0,8))==MAGIC;
const derive=async(pw,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITER,hash:'SHA-256'},await crypto.subtle.importKey('raw',enc.encode(pw.normalize('NFC')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
/* 64 رمز، فكل بايت بيدي 6 بت بالتساوي: 43 رمز = 258 بت */
const genKey=()=>Array.from(crypto.getRandomValues(new Uint8Array(43)),n=>'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'[n&63]).join('');
async function encrypt(data,pw){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),head=new Uint8Array([...enc.encode(MAGIC),...salt,...iv]);
 return new Blob([head,await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:head},await derive(pw,salt),data)])}
const decrypt=async(b,pw)=>new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(24,36),additionalData:b.subarray(0,36)},await derive(pw,b.subarray(8,24)),b.subarray(36)));
function down(blob,name){const a=el('a',{href:URL.createObjectURL(blob),download:name}),was=window.bacAsIs;window.bacAsIs=1;document.body.append(a);a.click();a.remove();window.bacAsIs=was;setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
function box(title,build){return new Promise(res=>{const d=el('dialog',{className:'bacl',dir:document.documentElement.lang=='en'?'ltr':'rtl'},document.body);
 const done=v=>{d.close();d.remove();res(v)};el('h4',{textContent:title},d);
 const btn=(t,f,cls)=>el('button',{type:'button',textContent:t,onclick:f,className:cls||''},d),note=t=>el('p',{textContent:t},d);
 build(d,btn,note,done);btn(T('إلغاء','Cancel'),()=>done(null));
 d.oncancel=e=>{e.preventDefault();done(null)};d.onkeydown=e=>e.stopPropagation();d.showModal()})}
el('style',{textContent:'dialog.bacl{width:min(380px,92vw);background:#232529;color:#ededea;border:1px solid #c9a24b;border-radius:14px;padding:18px;font:14px/1.7 Almarai,system-ui}dialog.bacl::backdrop{background:#000a}.bacl h4{margin:0 0 8px;font-size:16px}.bacl p{margin:8px 0}.bacl button{display:block;width:100%;margin:8px 0 0;padding:10px;font:inherit;color:inherit;background:#34363c;border:1px solid #55585f;border-radius:8px;cursor:pointer}.bacl button.go{background:#e6c675;color:#121830;font-weight:700}.bacl button:disabled{opacity:.4;cursor:default}.bacl input{box-sizing:border-box;width:100%;padding:8px;margin-top:8px}'},document.head);
async function save(data,name){if(!(data instanceof Blob))data=new Blob([data]);
 return !!await box(T('حفظ ملف المشروع','Save project file'),(d,btn,note,done)=>{const key=genKey();let file;
  note(T('الحماية: البرنامج بيولّد مفتاح عشوائي. نزّل المفتاح الأول، وبعده الملف.','Protection: the app creates a random key. Download the key first, then the file.'));
  btn(T('١. نزّل ملف المفتاح 🔑','1. Download the key file 🔑'),()=>{down(new Blob(['BoundAndCarved key — '+name+'\nBAC-KEY: '+key+'\n\nلو الملف ده ضاع، المشروع مش هيتفتح أبدا.\nIf this file is lost, the project cannot be opened.\n'],{type:'text/plain'}),name+'-KEY.txt');file.disabled=false},'go');
  file=btn(T('٢. نزّل المشروع المحمي 🔒','2. Download the protected project 🔒'),async()=>{file.disabled=true;try{down(await encrypt(await data.arrayBuffer(),key),name);done(true)}catch{note(T('الملف ما اتحفظش.','Could not save the file.'))}},'go');file.disabled=true;
  note(T('⚠ لو ملف المفتاح ضاع مفيش طريقة ترجّع المشروع. وما تبعتش الاتنين في نفس المكان.','⚠ If the key file is lost there is no recovery. Do not send both the same way.'));
  btn(T('حفظ من غير حماية','Save without protection'),()=>{down(data,name);done(true)})})}
async function open(f){const b=new Uint8Array(await f.arrayBuffer());if(!locked(b))return b;
 return box(T('المشروع ده محمي 🔒','This project is protected 🔒'),(d,btn,note,done)=>{let msg,busy;
  const tryKey=async k=>{if(busy||!k)return;busy=1;msg.textContent=T('بفتح…','Opening…');try{done(await decrypt(b,k))}catch{msg.textContent=T('المفتاح غلط، أو الملف متغيّر.','Wrong key, or the file was altered.')}busy=0};
  const pick=el('input',{type:'file',accept:'.txt',onchange:async()=>{const s=pick.files[0]&&await pick.files[0].text();pick.value='';if(s!=null)tryKey(s.match(/BAC-KEY:\s*(\S+)/)?.[1]||s.trim())}});
  btn(T('اختار ملف المفتاح 🔑','Choose the key file 🔑'),()=>pick.click(),'go');msg=note('');
  const more=el('details',{},d);el('summary',{textContent:T('ملف قديم بباسورد كتبته بنفسك','Older file with a typed password')},more);
  const i=el('input',{type:'password',placeholder:T('الباسورد ثم Enter','Password, then Enter'),onkeydown:e=>{if(e.key=='Enter')tryKey(i.value)}},more)})}
window.BACLock={save,open};
})();
