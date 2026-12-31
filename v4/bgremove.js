/* تفريغ الخلفية: نموذج u2netp (رخصة Apache-2.0) بيشتغل محلي بـ onnxruntime-web (MIT). مفيش رفع لأي سيرفر.
   كل صورة ليها: قناع تلقائي (بحجم شغل أقصاه 1600) + طبقة تعديل بالفرشة. التصدير بمقاس الصورة الأصلي. */
window.BACBg=(root,hooks)=>{
const {tr,en}=hooks,T=(a,e)=>en()?e:a,WORK=1600,SIDE=320;
Object.assign(hooks.EN,{'تفريغ الخلفية':'Background removal','ضيف صور (ممكن كذا صورة)':'Add images (several allowed)','طريقة التفريغ':'Method',
'ذكي: أشخاص ومنتجات':'Smart: people and products','لون الخلفية: شعارات وتوقيعات':'Background colour: logos and signatures','سماحية اللون':'Colour tolerance','شيل اللون من جوه كمان':'Also remove it inside shapes',
'فرّغ الصورة دي':'Cut out this image','فرّغ كل الصور':'Cut out all images','تعديل بالفرشة':'Brush','امسح':'Erase','رجّع':'Restore','حجم الفرشة':'Brush size','تراجع':'Undo','شيل تعديل الفرشة':'Reset brush',
'ضبط الحواف (على كل الصور)':'Edges (all images)','ضيّق / وسّع':'Shrink / grow','نعومة':'Feather','حدّة':'Hardness','الخلفية الجديدة':'New background','شفافة':'Transparent','لون':'Colour',
'نزّل الصورة دي PNG':'Download this PNG','نزّل الكل zip':'Download all (zip)','ابعت الكل لتجهيز الصفحات':'Send all to page setup','امسح الصورة دي':'Remove this image','امسح كل الصور':'Remove all images'});
document.head.insertAdjacentHTML('beforeend',`<style>#bgd[open]{max-width:1100px!important}.bg-r{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:8px 0}.bg-th{display:flex;gap:6px;overflow-x:auto}.bg-th button{padding:2px;border:2px solid transparent;background:none;min-width:70px}.bg-th button.on{border-color:var(--thread)}.bg-th img{height:56px;display:block;margin:auto}
#bg-v{display:block;max-width:100%;max-height:65vh;margin:auto;touch-action:none;cursor:crosshair;background:repeating-conic-gradient(#bbb 0 25%,#eee 0 50%) 0 0/20px 20px}</style>`);
root.id='bgd';
root.innerHTML=`<h3>تفريغ الخلفية</h3><div class="bg-r"><label>ضيف صور (ممكن كذا صورة) <input id="bg-f" type="file" accept="image/*" multiple></label></div>
<div class="bg-th" id="bg-th"></div>
<div class="bg-r"><label>طريقة التفريغ <select id="bg-m"><option value="ai">ذكي: أشخاص ومنتجات</option><option value="col">لون الخلفية: شعارات وتوقيعات</option></select></label>
<label class="bg-c" hidden>سماحية اللون <input id="bg-tol" type="range" min="5" max="150" value="40"></label><label class="bg-c" hidden><input id="bg-in" type="checkbox"> شيل اللون من جوه كمان</label></div>
<div class="bg-r"><button type="button" id="bg-one">فرّغ الصورة دي</button><button type="button" id="bg-all">فرّغ كل الصور</button></div>
<p id="bg-msg" role="status"></p><canvas id="bg-v" hidden></canvas>
<div class="bg-r"><label>تعديل بالفرشة <select id="bg-b"><option value="0">امسح</option><option value="255">رجّع</option></select></label><label>حجم الفرشة <input id="bg-s" type="range" min="4" max="150" value="30"></label><button type="button" id="bg-u">تراجع</button><button type="button" id="bg-rs">شيل تعديل الفرشة</button></div>
<div class="bg-r"><b>ضبط الحواف (على كل الصور)</b><label>ضيّق / وسّع <input id="bg-sh" type="range" min="-10" max="10" value="0"></label><label>نعومة <input id="bg-fe" type="range" min="0" max="10" value="1"></label><label>حدّة <input id="bg-ha" type="range" min="0" max="100" value="20"></label></div>
<div class="bg-r"><label>الخلفية الجديدة <select id="bg-k"><option value="">شفافة</option><option value="c">لون</option></select></label><input id="bg-col" type="color" value="#ffffff" hidden></div>
<div class="bg-r"><button type="button" id="bg-dl">نزّل الصورة دي PNG</button><button type="button" id="bg-zip">نزّل الكل zip</button><button type="button" id="bg-send">ابعت الكل لتجهيز الصفحات</button><button type="button" id="bg-del">امسح الصورة دي</button><button type="button" id="bg-clr">امسح كل الصور</button></div><p></p>`;
const $=id=>root.querySelector('#'+id),view=$('bg-v'),say=(a,e='')=>$('bg-msg').textContent=a?T(a,e):'';
let items=[],cur=-1,busy=false,session;
const cv=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});

const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(Error(src))};document.head.append(s)});
async function model(){
 if(session)return session;
 if(location.protocol=='file:')throw Error(T('التفريغ الذكي بيشتغل من رابط الموقع أو التطبيق المثبت، مش من ملف مفتوح على الجهاز. طريقة «لون الخلفية» شغالة هنا.','Smart cut-out needs the website or the installed app, not a local file. The colour method works here.'));
 if(!window.ort)await script('lib/ai/ort.wasm.min.js');
 ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('lib/ai/',location.href).href;
 const r=await fetch('lib/ai/u2netp.onnx');if(!r.ok)throw Error(T('ملف النموذج مش موجود (lib/ai/u2netp.onnx).','Model file is missing.'));
 return session=await ort.InferenceSession.create(new Uint8Array(await r.arrayBuffer()),{executionProviders:['wasm']});
}
async function aiMask(it){
 const s=await model(),c=cv(SIDE,SIDE),x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,SIDE,SIDE);x.drawImage(it.small,0,0,SIDE,SIDE);
 const d=x.getImageData(0,0,SIDE,SIDE).data,N=SIDE*SIDE,f=new Float32Array(3*N),mean=[.485,.456,.406],std=[.229,.224,.225];
 let max=1;for(let i=0;i<d.length;i+=4)max=Math.max(max,d[i],d[i+1],d[i+2]);
 for(let i=0;i<N;i++)for(let k=0;k<3;k++)f[k*N+i]=(d[4*i+k]/max-mean[k])/std[k];
 const out=(await s.run({[s.inputNames[0]]:new ort.Tensor('float32',f,[1,3,SIDE,SIDE])}))[s.outputNames[0]].data;
 let lo=Infinity,hi=-Infinity;for(let i=0;i<N;i++){lo=Math.min(lo,out[i]);hi=Math.max(hi,out[i])}
 const im=x.createImageData(SIDE,SIDE);for(let i=0;i<N;i++){const v=255*(out[i]-lo)/(hi-lo||1);im.data.set([v,v,v,255],4*i)}x.putImageData(im,0,0);
 const big=cv(it.w,it.h),bx=big.getContext('2d',{willReadFrequently:true});bx.imageSmoothingQuality='high';bx.drawImage(c,0,0,it.w,it.h);
 const bd=bx.getImageData(0,0,it.w,it.h).data,m=new Uint8ClampedArray(it.w*it.h);for(let i=0;i<m.length;i++)m[i]=bd[4*i];return m;
}
/* لون الخلفية: بناخده من حرف الصورة، ونشيل المتصل بالأطراف بس (إلا لو طلب من جوه كمان) */
function colorMask(it){
 const {w,h}=it,d=it.small.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,edge=[];
 for(let x=0;x<w;x++)edge.push(x,(h-1)*w+x);for(let y=0;y<h;y++)edge.push(y*w,y*w+w-1);
 const bg=[0,1,2].map(k=>{const a=edge.map(i=>d[4*i+k]).sort((p,q)=>p-q);return a[a.length>>1]}),tol=+$('bg-tol').value;
 const near=i=>d[4*i+3]<8||Math.hypot(d[4*i]-bg[0],d[4*i+1]-bg[1],d[4*i+2]-bg[2])<=tol;
 const m=new Uint8ClampedArray(w*h).fill(255);
 if($('bg-in').checked){for(let i=0;i<m.length;i++)if(near(i))m[i]=0;return m}
 const q=new Int32Array(w*h);let head=0,tail=0;const push=i=>{if(m[i]&&near(i)){m[i]=0;q[tail++]=i}};
 edge.forEach(push);
 while(head<tail){const i=q[head++],x=i%w;if(x)push(i-1);if(x<w-1)push(i+1);if(i>=w)push(i-w);if(i<w*(h-1))push(i+w)}
 return m;
}
/* فلتر منفصل (أفقي ثم رأسي) */
function pass(src,w,h,r,fn){let a=src;for(const [n,lines,step,row] of[[w,h,1,w],[h,w,w,1]]){const out=new Uint8ClampedArray(a.length),buf=[];for(let l=0;l<lines;l++){const base=l*row;for(let i=0;i<n;i++){buf.length=0;for(let j=Math.max(0,i-r);j<=Math.min(n-1,i+r);j++)buf.push(a[base+j*step]);out[base+i*step]=fn(buf)}}a=out}return a}
const fMin=b=>{let m=255;for(const v of b)if(v<m)m=v;return m},fMax=b=>{let m=0;for(const v of b)if(v>m)m=v;return m},fAvg=b=>{let s=0;for(const v of b)s+=v;return s/b.length};
function refine(it){
 if(!it.auto){it.edged=null;return}
 const sh=+$('bg-sh').value,fe=+$('bg-fe').value,k=1+(+$('bg-ha').value)/12;
 let m=Uint8ClampedArray.from(it.auto,v=>(v-128)*k+128);
 if(sh)m=pass(m,it.w,it.h,Math.abs(sh),sh<0?fMin:fMax);
 if(fe)m=pass(m,it.w,it.h,fe,fAvg);
 it.edged=m;
}
/* القناع النهائي كصورة: الشفافية = القناع، وتعديل الفرشة فوقه */
function maskCanvas(it){
 const c=cv(it.w,it.h),x=c.getContext('2d'),im=x.createImageData(it.w,it.h),p=it.paint.getContext('2d',{willReadFrequently:true}).getImageData(0,0,it.w,it.h).data;
 for(let i=0;i<it.w*it.h;i++){const a=it.edged?it.edged[i]:255,o=p[4*i+3]/255;im.data[4*i+3]=a*(1-o)+p[4*i]*o}
 x.putImageData(im,0,0);return c;
}
function compose(img,w,h,mask){
 const c=cv(w,h),x=c.getContext('2d');x.drawImage(img,0,0,w,h);x.globalCompositeOperation='destination-in';x.imageSmoothingQuality='high';x.drawImage(mask,0,0,w,h);
 if($('bg-k').value){x.globalCompositeOperation='destination-over';x.fillStyle=$('bg-col').value;x.fillRect(0,0,w,h)}
 return c;
}
function paintView(){const it=items[cur];view.hidden=!it;if(!it)return;view.width=it.w;view.height=it.h;view.getContext('2d').drawImage(compose(it.small,it.w,it.h,maskCanvas(it)),0,0)}
function thumbs(){const box=$('bg-th');box.textContent='';items.forEach((it,i)=>{const b=document.createElement('button');b.type='button';b.className=i==cur?'on':'';const img=new Image();img.src=it.thumb;b.append(img,document.createTextNode(it.auto?'✓':String(i+1)));b.title=it.name;b.onclick=()=>{if(!busy){cur=i;thumbs();paintView()}};box.append(b)})}
async function guard(fn){if(busy)return;busy=true;const lock=root.querySelectorAll('button,input,select');lock.forEach(e=>e.disabled=true);try{await fn()}catch(e){$('bg-msg').textContent=T('حصلت مشكلة: ','Error: ')+e.message}busy=false;lock.forEach(e=>e.disabled=false);thumbs()}
const tick=()=>new Promise(r=>setTimeout(r,30));

async function addFiles(list){for(const f of list){say('جاري فتح الصورة...','Opening...');await tick();
 try{const bmp=await createImageBitmap(f,{imageOrientation:'from-image'}),k=Math.min(1,WORK/Math.max(bmp.width,bmp.height)),w=Math.max(1,Math.round(bmp.width*k)),h=Math.max(1,Math.round(bmp.height*k));
  const small=cv(w,h);small.getContext('2d',{willReadFrequently:true}).drawImage(bmp,0,0,w,h);
  const th=cv(Math.max(1,Math.round(90*w/h)),90);th.getContext('2d').drawImage(small,0,0,th.width,th.height);
  items.push({name:f.name.replace(/\.\w+$/,''),file:f,w,h,small,thumb:th.toDataURL(),paint:cv(w,h),undo:[],auto:null,edged:null});bmp.close();cur=items.length-1;say('')}
 catch(e){say('ماقدرتش أفتح '+f.name,'Could not open '+f.name)}}
 thumbs();paintView()}
async function cut(list){let n=0;for(const it of list){say(`بفرّغ ${++n} من ${list.length}...`,`Cutting ${n} of ${list.length}...`);await tick();it.auto=$('bg-m').value=='ai'?await aiMask(it):colorMask(it);refine(it);cur=items.indexOf(it);paintView();thumbs()}say('خلص. راجع الحواف وعدّل بالفرشة لو محتاج.','Done. Check the edges and brush if needed.')}
const has=()=>items[cur]||(say('ضيف صورة الأول.','Add an image first.'),null);
async function full(it){const bmp=await createImageBitmap(it.file,{imageOrientation:'from-image'}),c=compose(bmp,bmp.width,bmp.height,maskCanvas(it));bmp.close();
 const blob=await new Promise(ok=>c.toBlob(ok,'image/png'));if(!blob)throw Error(T('الصورة أكبر من قدرة المتصفح.','Image is too large for this browser.'));return new Uint8Array(await blob.arrayBuffer())}
const unique=()=>{const seen={};return items.map(it=>{const n=seen[it.name]=(seen[it.name]||0)+1;return it.name+(n>1?'-'+n:'')+'-cut.png'})};

$('bg-f').onchange=e=>{const l=[...e.target.files];e.target.value='';guard(()=>addFiles(l))};
$('bg-m').onchange=()=>root.querySelectorAll('.bg-c').forEach(e=>e.hidden=$('bg-m').value!='col');
$('bg-one').onclick=()=>guard(async()=>{const it=has();if(it)await cut([it])});
$('bg-all').onclick=()=>guard(async()=>{if(has())await cut(items)});
for(const id of['bg-sh','bg-fe','bg-ha'])$(id).onchange=()=>guard(async()=>{say('...','...');await tick();items.forEach(refine);paintView();say('')});
$('bg-k').onchange=()=>{$('bg-col').hidden=!$('bg-k').value;paintView()};$('bg-col').oninput=paintView;
$('bg-u').onclick=()=>{const it=items[cur];if(it?.undo.length){it.paint.getContext('2d').putImageData(it.undo.pop(),0,0);paintView()}};
$('bg-rs').onclick=()=>{const it=items[cur];if(it){it.undo=[];it.paint.getContext('2d').clearRect(0,0,it.w,it.h);paintView()}};
let last=null,frame=0;
const at=e=>{const r=view.getBoundingClientRect(),k=view.width/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k,k]};
function stroke(e){const it=items[cur],[x,y,k]=at(e),c=it.paint.getContext('2d'),v=$('bg-b').value;
 c.strokeStyle=`rgb(${v},${v},${v})`;c.lineCap=c.lineJoin='round';c.lineWidth=$('bg-s').value*k;c.beginPath();c.moveTo(...(last||[x,y]));c.lineTo(x+.01,y);c.stroke();last=[x,y];
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;paintView()})}
view.onpointerdown=e=>{const it=items[cur];if(!it||busy)return;it.undo.push(it.paint.getContext('2d').getImageData(0,0,it.w,it.h));if(it.undo.length>10)it.undo.shift();view.setPointerCapture(e.pointerId);last=null;stroke(e)};
view.onpointermove=e=>{if(view.hasPointerCapture(e.pointerId))stroke(e)};
$('bg-dl').onclick=()=>guard(async()=>{const it=has();if(it)hooks.save(await full(it),it.name+'-cut.png','image/png')});
$('bg-zip').onclick=()=>guard(async()=>{if(!has())return;const z=new JSZip(),names=unique();for(const [i,it] of items.entries()){say(`بجهّز ${i+1} من ${items.length}...`,`Preparing ${i+1} of ${items.length}...`);await tick();z.file(names[i],await full(it))}hooks.save(await z.generateAsync({type:'uint8array'}),'cutouts.zip','application/zip');say('')});
$('bg-send').onclick=()=>guard(async()=>{if(!has())return;const files=[];for(const [i,it] of items.entries())files.push(new File([await full(it)],unique()[i],{type:'image/png'}));await hooks.send(files);say('اتضافت في تجهيز الصفحات. الشفافية بتطلع أبيض على الورق.','Added to page setup. Transparent areas print as paper white.')});
$('bg-del').onclick=()=>{if(busy||!items[cur])return;items.splice(cur,1);cur=Math.min(cur,items.length-1);thumbs();paintView()};
$('bg-clr').onclick=()=>{if(busy)return;items=[];cur=-1;thumbs();paintView();say('')};
(window.BACState||={}).bg={
 get:async()=>items.length?{cur,items:await Promise.all(items.map(async it=>({file:it.file,auto:it.auto&&new Uint8Array(it.auto),paint:await new Promise(ok=>it.paint.toBlob(ok,'image/png'))})))}:null,
 set:async d=>{items=[];cur=-1;for(const s of d.items){const n=items.length;await addFiles([s.file]);if(items.length==n)throw Error(s.file.name);const it=items[n],bmp=await createImageBitmap(s.paint);it.paint.getContext('2d').drawImage(bmp,0,0);bmp.close();it.auto=s.auto&&new Uint8ClampedArray(s.auto);refine(it)}
  cur=d.cur;$('bg-m').onchange();$('bg-col').hidden=!$('bg-k').value;thumbs();paintView()}};
return{show:tr};
};
