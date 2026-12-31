/* ترتيب الصفحات بأرقامها: بنقرا الرقم من طبقة النص، ولو الصفحة ممسوحة بـ OCR محلي (tesseract.js، رخصة Apache-2.0).
   الملف الناتج بينسخ الصفحات الأصلية بـ pdf-lib، من غير تحويل لصور. */
window.BACOrder=(root,hooks)=>{
const {PDFDocument}=PDFLib,{tr,en}=hooks,T=(a,e)=>en()?e:a;
Object.assign(hooks.EN,{'ترتيب بالأرقام':'Order by page numbers','افتح PDF أو صور الصفحات':'Open PDF or page images','هات من تجهيز الصفحات':'Get from page setup','لغة الأرقام':'Digits','تلقائي (الاتنين)':'Auto (both)',
'اقرا بالـOCR حتى لو فيه نص':'Use OCR even if the page has text','اقرا الأرقام':'Read page numbers','وقّف':'Stop','رتّب حسب الأرقام':'Sort by numbers','حط صفحة بيضا مكان الناقص':'Blank page for each missing number',
'نزّل الملف المترتب':'Download ordered PDF','ابعت لتجهيز الصفحات':'Send to page setup','فرّغ':'Clear'});
document.head.insertAdjacentHTML('beforeend',`<style>#pod[open]{max-width:1100px!important}.po-r{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:8px 0}#po-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
.po-c{border:2px solid var(--line);padding:6px;text-align:center}.po-c.low{border-color:#d99a2b}.po-c.none,.po-c.dup{border-color:#d9534f}.po-c canvas{max-width:100%;height:auto;background:#fff;cursor:zoom-in}.po-c input{width:70px;text-align:center}.po-c small{display:block;min-height:1.6em}
#po-z{position:fixed;inset:0;z-index:60;background:#000d;display:flex;align-items:center;justify-content:center;padding:12px}#po-z[hidden]{display:none}#po-z canvas{max-width:100%;max-height:100%;background:#fff}</style>`);
root.id='pod';
root.innerHTML=`<h3>ترتيب بالأرقام</h3><div class="po-r"><label>افتح PDF أو صور الصفحات <input id="po-f" type="file" accept=".pdf,image/*" multiple></label><button type="button" id="po-take">هات من تجهيز الصفحات</button></div>
<div class="po-r"><label>لغة الأرقام <select id="po-l"><option value="auto">تلقائي (الاتنين)</option><option value="eng">123</option><option value="ara">١٢٣</option></select></label><label><input id="po-o" type="checkbox"> اقرا بالـOCR حتى لو فيه نص</label>
<button type="button" id="po-read">اقرا الأرقام</button><button type="button" id="po-stop">وقّف</button></div>
<p id="po-msg" role="status"></p><p id="po-rep"></p>
<div class="po-r"><button type="button" id="po-sort">رتّب حسب الأرقام</button><label><input id="po-bl" type="checkbox"> حط صفحة بيضا مكان الناقص</label><button type="button" id="po-save">نزّل الملف المترتب</button><button type="button" id="po-send">ابعت لتجهيز الصفحات</button><button type="button" id="po-clr">فرّغ</button></div>
<div id="po-g"></div><div id="po-z" hidden></div><p></p>`;
const $=id=>root.querySelector('#'+id),say=(a,e='')=>$('po-msg').textContent=a?T(a,e):'';
let srcs=[],pages=[],busy=false,stop=false,name='pages';
const cv=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}),tick=()=>new Promise(r=>setTimeout(r,20));

/* ---------- استخراج المرشحين من سطر ---------- */
const digits=s=>s.normalize('NFKC').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-0x660).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-0x6f0).replace(/[\u200e\u200f\u061c\u202a-\u202e\u2066-\u2069]/g,'').trim();
const DECO='[\\s\\-–—_•·.|~*\\[\\](){}«»:]*';
function parse(line){const s=digits(line);let m;
 if(m=s.match(new RegExp(`^${DECO}(\\d{1,4})${DECO}$`)))return[+m[1],5];
 if(m=s.match(/(?:صفحة|صفحه|ص\s*[.:]|\bpage\b|\bp\.)\s*[.:\-]?\s*(\d{1,4})(?!\d)/i)||s.match(/^(\d{1,4})\s*[.:\-]?\s*(?:صفحة|صفحه)$/))return[+m[1],6];
 if(m=s.match(new RegExp(`^${DECO}(\\d{1,4})\\s*(?:/|of|من)\\s*\\d{1,4}${DECO}$`,'i')))return[+m[1],5];
 if(m=s.match(/^(\d{1,4})\s+\D/)||s.match(/\D\s+(\d{1,4})$/))return[+m[1],1]; /* رقم في أول أو آخر ترويسة */
 return null}
function candidate(line,y,conf){const p=parse(line);if(!p||!p[0])return null;const margin=y<.13||y>.87;if(p[1]==1&&!margin)return null;
 return{n:p[0],y,score:p[1]+(margin?4:0)+(conf-60)/20,conf}}
async function textCands(page){
 const vp=page.getViewport({scale:1}),items=(await page.getTextContent()).items.filter(i=>i.str.trim()),lines=[];
 for(const i of items){const [x,y]=vp.convertToViewportPoint(i.transform[4],i.transform[5]),h=Math.hypot(i.transform[2],i.transform[3])||10;
  let l=lines.find(l=>Math.abs(l.y-y)<h*.5&&x-l.x1<h*3&&l.x0-(x+i.width)<h*3);if(!l)lines.push(l={y,x0:x,x1:x+i.width,parts:[]});l.parts.push(i.str);l.x0=Math.min(l.x0,x);l.x1=Math.max(l.x1,x+i.width)}
 return{chars:items.reduce((s,i)=>s+i.str.length,0),list:lines.map(l=>candidate(l.parts.join(' '),l.y/vp.height,95)).filter(Boolean)};
}
/* ---------- OCR ---------- */
const workers={};
async function worker(lang){
 if(workers[lang])return workers[lang];
 if(location.protocol=='file:')throw Error(T('قراءة الصفحات الممسوحة (OCR) بتشتغل من رابط الموقع أو التطبيق المثبت، مش من ملف مفتوح على الجهاز.','OCR needs the website or the installed app, not a local file.'));
 const at=p=>new URL('lib/ocr/'+p,location.href).href;

 if(!workers.lib){const before=window.Tesseract;await new Promise((ok,no)=>{const s=document.createElement('script');s.src=at('tesseract.min.js');s.onload=ok;s.onerror=()=>no(Error(T('ملفات OCR مش موجودة (lib/ocr).','OCR files are missing.')));document.head.append(s)});workers.lib=window.Tesseract;window.Tesseract=before}
 const w=await workers.lib.createWorker(lang,1,{workerPath:at('worker.min.js'),corePath:at('tesseract-core-simd-lstm.wasm.js'),langPath:at('').replace(/\/$/,''),workerBlobURL:false,cacheMethod:'none'});
 await w.setParameters({tessedit_pageseg_mode:'7'});return workers[lang]=w;
}
/* الرقم المنفرد بيفوت الـOCR لو ادّيناه الصفحة كلها، فبنقطّع الكلمات المنعزلة بنفسنا ونقرا كل واحدة لوحدها */
function blobs(canvas,y0,y1){
 const top=Math.round(canvas.height*y0),H=Math.round(canvas.height*y1)-top,side=Math.round(canvas.width*.03),W=canvas.width-2*side,d=canvas.getContext('2d').getImageData(side,top,W,H).data;
 const lum=new Uint8Array(W*H),hist=new Array(256).fill(0);for(let i=0;i<lum.length;i++){lum[i]=(3*d[4*i]+6*d[4*i+1]+d[4*i+2])/10;hist[lum[i]]++}
 let paper=255,seen=0;while(paper>0&&(seen+=hist[paper])<lum.length/2)paper--; /* لون الورق = الوسيط */
 const ink=i=>lum[i]<paper-60,rows=[];let start=-1;
 for(let y=0;y<=H;y++){let any=false;if(y<H){let n=0;for(let x=0;x<W&&n<2;x++)if(ink(y*W+x))n++;any=n>1}if(any&&start<0)start=y;if(!any&&start>=0){rows.push([start,y]);start=-1}}
 const out=[];for(const [a,b] of rows){const h=b-a;if(h<10||h>110)continue;const runs=[];
  for(let x=0;x<W;x++){let any=false;for(let y=a;y<b;y++)if(ink(y*W+x)){any=true;break}if(!any)continue;const l=runs.at(-1);if(l&&x-l[1]<h*1.2)l[1]=x+1;else runs.push([x,x+1])}
  for(const [l,r] of runs)if(r-l>2&&r-l<h*8)out.push({x:side+l,y:top+a,w:r-l,h})}
 /* الأبعد عن نص الصفحة الأول */
 return out.sort((p,q)=>Math.abs(q.y-canvas.height/2)-Math.abs(p.y-canvas.height/2)).slice(0,14);
}
/* الأرقام العربي المطبوعة (٠-٩): نموذج tesseract العربي ضعيف فيها، فبنقارن شكل كل رقم بقوالب مرسومة بكذا خط */
const N=24;
function glyphs(c){ /* بيفصل الأعمدة المحبّرة، ويرجّع كل شكل متظبط في مربع N×N */
 const x=c.getContext('2d',{willReadFrequently:true}),d=x.getImageData(0,0,c.width,c.height).data,ink=(i,j)=>d[4*(j*c.width+i)]+d[4*(j*c.width+i)+1]+d[4*(j*c.width+i)+2]<400,out=[];
 let start=-1;for(let i=0;i<=c.width;i++){let any=false;if(i<c.width)for(let j=0;j<c.height;j++)if(ink(i,j)){any=true;break}
  if(any&&start<0)start=i;if(!any&&start>=0){let top=c.height,bot=0;for(let a=start;a<i;a++)for(let j=0;j<c.height;j++)if(ink(a,j)){top=Math.min(top,j);bot=Math.max(bot,j+1)}
   const w=i-start,h=bot-top,k=N/Math.max(w,h),n=cv(N,N),g=n.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,N,N);g.drawImage(c,start,top,w,h,(N-w*k)/2,(N-h*k)/2,w*k,h*k);
   const px=g.getImageData(0,0,N,N).data,v=new Float32Array(N*N);let mean=0;for(let q=0;q<v.length;q++)mean+=v[q]=255-px[4*q];mean/=v.length;let norm=0;for(let q=0;q<v.length;q++){v[q]-=mean;norm+=v[q]*v[q]}norm=Math.sqrt(norm)||1;for(let q=0;q<v.length;q++)v[q]/=norm;
   /* دايرة من جوه فاضية (٥) ولا نقطة مليانة (٠) */
   let mid=0;for(let j=N/2-2;j<N/2+2;j++)for(let q=N/2-2;q<N/2+2;q++)mid+=px[4*(j*N+q)];
   out.push({v,w,h,hollow:mid/16>150});start=-1}}
 return out;
}
let templates;
async function digitTemplates(){
 if(templates)return templates;
 await Promise.allSettled([400,600].map(w=>document.fonts.load(`${w} 80px BAC`,'٠١٢٣٤٥٦٧٨٩')));
 const list=[];for(const font of['BAC','Arial','"Times New Roman"','"Traditional Arabic"','"Simplified Arabic"','Tahoma','serif','sans-serif'])for(const weight of[400,700]){const set=[];
  for(let n=0;n<10;n++){const c=cv(120,160),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,120,160);x.fillStyle='#000';x.font=`${weight} 80px ${font}`;x.textAlign='center';x.fillText(String.fromCharCode(0x660+n),60,100);const g=glyphs(c);if(g.length)set.push({...g.reduce((a,b)=>b.h*b.w>a.h*a.w?b:a),n})}
  const one=set.find(t=>t.n==1);if(one)list.push(...set.map(t=>({...t,rel:t.h/one.h})))}
 return templates=list;
}
async function arabicDigits(c){
 let g=glyphs(c);const H=Math.max(...g.map(a=>a.h));g=g.filter(a=>!(a.h<H*.25&&a.w>a.h*2)); /* شرطات الزينة */
 if(!g.length||g.length>4)return null;const list=await digitTemplates();let text='',worst=1;
 for(const a of g){let best=-1,n;for(const t of list){let dot=0;for(let q=0;q<N*N;q++)dot+=a.v[q]*t.v[q];
    const score=dot-.2*Math.abs(Math.log((a.w/a.h)/(t.w/t.h)))-(g.length>1?.15*Math.abs(a.h/H-Math.min(1,t.rel)):0);if(score>best){best=score;n=t.n}}
  if(n==0||n==5){const five=a.hollow&&a.w>a.h*.55;if(five){n=5;best=Math.max(best,.75)}else if(n==5)n=0}
  text+=n;worst=Math.min(worst,best)}
 return worst>=.68?{text,confidence:Math.round(worst*100)}:null;
}
async function ocrArea(canvas,y0,y1,langs){
 const found=[];for(const r of blobs(canvas,y0,y1)){const k=64/r.h,pad=28,c=cv(Math.round(r.w*k)+2*pad,64+2*pad),x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(canvas,r.x,r.y,r.w,r.h,pad,pad,c.width-2*pad,64);
  const y=(r.y+r.h/2)/canvas.height;
  if(langs.includes('eng')){if(stop)return found;const {data}=await(await worker('eng')).recognize(c),q=data.confidence>=45&&candidate(data.text,y,data.confidence);if(q)found.push({...q,script:'e'})}
  if(langs.includes('ara')&&(y<.14||y>.86)){const a=await arabicDigits(c),q=a&&candidate(a.text,y,a.confidence);if(q)found.push({...q,script:'a'})}}
 return found;
}
async function ocrCands(page){
 const v1=page.getViewport({scale:1}),vp=page.getViewport({scale:2000/Math.max(v1.width,v1.height)}),c=cv(Math.round(vp.width),Math.round(vp.height)),x=c.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);await page.render({canvas:c,canvasContext:x,viewport:vp}).promise;
 const l=$('po-l').value,langs=l=='auto'?['eng','ara']:[l];
 let list=[...await ocrArea(c,0,.14,langs),...await ocrArea(c,.86,1,langs)];
 if(!list.length)list=await ocrArea(c,0,1,langs);
 return list;
}
/* ---------- اختيار رقم لكل صفحة بمقارنة الصفحات ببعض ---------- */
function choose(){
 const best=p=>p.cands.reduce((a,c)=>!a||c.score>a.score?c:a,null),band=y=>y<.13?'top':y>.87?'bottom':'mid',count={};
 for(const p of pages){const b=best(p);if(b)count[band(b.y)]=(count[band(b.y)]||0)+1}
 const common=Object.keys(count).sort((a,b)=>count[b]-count[a])[0],seen=new Map();
 pages.forEach((p,i)=>p.cands.forEach(c=>(seen.get(c.n)||seen.set(c.n,new Set()).get(c.n)).add(i)));
 const firsts=pages.map(p=>best(p)?.n).filter(n=>n).sort((a,b)=>a-b),mid=firsts[firsts.length>>1]||0,far=pages.length*3+50;
 /* كتاب أرقامه عربي ولا إنجليزي؟ اللي اتقرا في صفحات أكتر */
 const uses=k=>pages.filter(p=>p.cands.some(c=>c.script==k)).length,main=uses('a')>uses('e')?'a':'e';
 const other=(n,i)=>[...seen.get(n)||[]].some(j=>j!=i);
 pages.forEach((p,i)=>{if(p.manual)return;const all=p.cands.map(c=>({...c,total:c.score+(band(c.y)==common?2:0)+(other(c.n-1,i)?1.5:0)+(other(c.n+1,i)?1.5:0)-(Math.abs(c.n-mid)>far?4:0)+(c.script==main?2.5:0)})).sort((a,b)=>b.total-a.total);
  const a=all[0],rival=all.find(c=>a&&c.n!=a.n);p.num=a&&a.total>=4?a.n:null;p.sure=!!a&&a.total>=8&&a.conf>=85&&(!rival||a.total-rival.total>=1.5)});
}
const numbers=()=>pages.map(p=>p.num).filter(n=>n!=null);
function missing(){const have=new Set(numbers()),out=[];if(!have.size)return out;const lo=Math.min(...have),hi=Math.max(...have);
 /* لو الفجوة ضخمة يبقى غالباً رقم مقروء غلط */
 if(hi-lo>pages.length*10+200)return null;for(let n=lo;n<=hi;n++)if(!have.has(n))out.push(n);return out}
const ranges=a=>{const r=[];for(const n of a){const l=r.at(-1);if(l&&l[1]==n-1)l[1]=n;else r.push([n,n])}return r.map(([x,y])=>x==y?x:`${x}-${y}`).join(T('، ',', '))};
function report(){
 const read=pages.some(p=>p.cands||p.manual),dup=[...new Set(numbers().filter((n,i,a)=>a.indexOf(n)!=i))].sort((a,b)=>a-b),miss=missing(),none=pages.filter(p=>p.num==null).length,low=pages.filter(p=>p.num!=null&&!p.sure&&!p.manual).length;
 $('po-rep').textContent=!pages.length?'':!read?T(`${pages.length} صفحة.`,`${pages.length} pages.`):[T(`${pages.length} صفحة`,`${pages.length} pages`),
  miss===null?T('فيه رقم بعيد جداً عن الباقي: راجع الأرقام','One number is far from the rest: check the numbers'):miss.length?T('ناقص: ','Missing: ')+ranges(miss):T('مفيش أرقام ناقصة','No missing numbers'),
  dup.length?T('مكرر: ','Duplicated: ')+ranges(dup):T('مفيش تكرار','No duplicates'),none?T(`${none} من غير رقم (أحمر)`,`${none} without a number (red)`):'',low?T(`${low} محتاجة مراجعة (برتقالي)`,`${low} to check (orange)`):''].filter(Boolean).join(' · ');
 pages.forEach(p=>{if(!p.card)return;p.card.className='po-c'+(!read?'':p.num==null?' none':dup.includes(p.num)?' dup':!p.sure&&!p.manual?' low':'')});
}
/* ---------- العرض ---------- */
async function draw(p,size){const pg=await srcs[p.s].view.getPage(p.i+1),v=pg.getViewport({scale:1}),vp=pg.getViewport({scale:size/Math.max(v.width,v.height)}),c=cv(Math.round(vp.width),Math.round(vp.height));await pg.render({canvas:c,canvasContext:c.getContext('2d'),viewport:vp}).promise;return c}
let watch;
function grid(){const g=$('po-g');g.textContent='';watch?.disconnect();watch=new IntersectionObserver(es=>es.forEach(async e=>{if(!e.isIntersecting)return;watch.unobserve(e.target);const p=e.target.page;p.thumb??=await draw(p,220);e.target.replaceChildren(p.thumb)}),{rootMargin:'300px'});
 pages.forEach((p,k)=>{const d=document.createElement('div');p.card=d;const box=document.createElement('div');box.page=p;box.style.minHeight='160px';if(p.thumb)box.append(p.thumb);else watch.observe(box);
  box.onclick=async()=>{const z=$('po-z');z.replaceChildren(await draw(p,1800));z.hidden=false};
  const inp=Object.assign(document.createElement('input'),{type:'number',min:1,value:p.num??'',placeholder:'—'});inp.setAttribute('aria-label',T('رقم الصفحة','Page number'));
  inp.onchange=()=>{p.num=inp.value===''?null:Math.max(1,Math.floor(+inp.value));p.manual=true;report()};
  const info=document.createElement('small');info.textContent=`${T('مكانها','Position')} ${k+1}`;
  const bar=document.createElement('div');for(const [t,label,fn] of[['▶','قدّم',()=>swap(k,k-1)],['◀','أخّر',()=>swap(k,k+1)],['✕','احذف',()=>{pages.splice(k,1);grid()}]]){const b=Object.assign(document.createElement('button'),{type:'button',textContent:t,title:label,onclick:()=>{if(!busy)fn()}});bar.append(b)}
  d.append(box,info,inp,bar);g.append(d)});report()}
function swap(a,b){if(pages[b]){[pages[a],pages[b]]=[pages[b],pages[a]];grid()}}
$('po-z').onclick=()=>$('po-z').hidden=true;
/* ---------- العمليات ---------- */
async function guard(fn){if(busy)return;busy=true;stop=false;const lock=[...root.querySelectorAll('button,input,select')].filter(e=>e.id!='po-stop');lock.forEach(e=>e.disabled=true);
 try{await fn()}catch(e){$('po-msg').textContent=T('حصلت مشكلة: ','Error: ')+e.message}busy=false;lock.forEach(e=>e.disabled=false)}
async function add(bytes){const lib=await PDFDocument.load(bytes),view=await pdfjsLib.getDocument({data:bytes.slice(),isEvalSupported:false}).promise,s=srcs.push({lib,view,bytes})-1;
 for(let i=0;i<view.numPages;i++)pages.push({s,i,num:null,cands:null,manual:false,sure:false})}
$('po-f').onchange=e=>{const list=[...e.target.files].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));e.target.value='';guard(async()=>{const bad=[];for(const f of list){say('جاري فتح '+f.name,'Opening '+f.name);
 try{await add(f.type.startsWith('image/')?await hooks.imgPdf(f):new Uint8Array(await f.arrayBuffer()));if(list.indexOf(f)==0&&pages.length)name=f.name.replace(/\.\w+$/,'')}catch(_){bad.push(f.name)}}
 grid();if(bad.length)say('ماقدرتش أفتح (ممكن عليه باسورد): '+bad.join('، '),'Could not open (password?): '+bad.join(', '));else say('')})};
$('po-take').onclick=()=>guard(async()=>{if(!hooks.hasMain())return say('تجهيز الصفحات فاضي.','Page setup is empty.');say('لحظة...','Working...');const r=await hooks.takeMain();await add(r.data);name=r.name||name;grid();say('')});
$('po-read').onclick=()=>guard(async()=>{if(!pages.length)return say('ضيف ملف الأول.','Add a file first.');let k=0;
 for(const p of pages){if(stop)break;say(`بقرا الصفحة ${++k} من ${pages.length}...`,`Reading page ${k} of ${pages.length}...`);await tick();if(p.manual)continue;
  const pg=await srcs[p.s].view.getPage(p.i+1),t=await textCands(pg);
  p.cands=$('po-o').checked?await ocrCands(pg):t.list.length||t.chars>40?t.list:await ocrCands(pg)}
 for(const p of pages)p.cands??=[];choose();grid();say(stop?'وقفت. اللي ما اتقراش من غير رقم.':'خلص. راجع الأرقام، وبعدين دوس «رتّب».',stop?'Stopped.':'Done. Check the numbers, then sort.')});
$('po-stop').onclick=()=>stop=true;
/* الصفحة اللي من غير رقم بتفضل ورا الصفحة اللي كانت قبلها */
$('po-sort').onclick=()=>{if(busy)return;if(!numbers().length)return say('مفيش أرقام لسه: اقرا الأرقام أو اكتبها.','No numbers yet: read or type them.');
 const groups=[],head=[];for(const p of pages){if(p.num!=null)groups.push([p]);else(groups.at(-1)||head).push(p)}
 pages=[...head,...groups.sort((a,b)=>a[0].num-b[0].num).flat()];grid();say('اترتبت.','Sorted.')};
async function build(){
 const out=await PDFDocument.create(),copied=[];
 for(const [s,src] of srcs.entries()){const idx=pages.filter(p=>p.s==s).map(p=>p.i);const got=idx.length?await out.copyPages(src.lib,idx):[];copied[s]=new Map(idx.map((i,k)=>[i,got[k]]))}
 const gaps=$('po-bl').checked?missing()||[]:[];let g=0;
 const blank=()=>{const last=out.getPages().at(-1),first=last||copied[pages[0].s].get(pages[0].i),size=first.getSize(),pg=out.addPage([size.width,size.height]);pg.setRotation(first.getRotation())};
 for(const p of pages){if(p.num!=null)while(g<gaps.length&&gaps[g]<p.num){blank();g++}out.addPage(copied[p.s].get(p.i))}
 return out.save();
}
const sorted=()=>{const n=numbers();return n.every((v,i)=>!i||n[i-1]<=v)};
const ready=()=>{if(!pages.length){say('ضيف ملف الأول.','Add a file first.');return false}if($('po-bl').checked&&!sorted()){say('علشان تحط صفحات بيضا، رتّب الأول.','Sort first to insert blank pages.');return false}return true};
$('po-save').onclick=()=>guard(async()=>{if(!ready())return;say('بيجهز الملف...','Preparing...');hooks.save(await build(),name+'-ordered.pdf');say('')});
$('po-send').onclick=()=>guard(async()=>{if(!ready())return;say('بيجهز الملف...','Preparing...');await hooks.send(await build());say('اتضافت نسخة مترتبة في تجهيز الصفحات.','Ordered copy added to page setup.')});
$('po-clr').onclick=()=>{if(busy)return;srcs.forEach(s=>s.view.loadingTask.destroy());srcs=[];pages=[];name='pages';grid();say('')};
(window.BACState||={}).order={
 get:()=>pages.length?{name,files:srcs.map(s=>s.bytes),pages:pages.map(({s,i,num,cands,manual,sure})=>({s,i,num,cands,manual,sure}))}:null,
 set:async d=>{srcs=[];pages=[];for(const b of d.files)await add(b);name=d.name;pages=d.pages;grid()}};
return{show:tr};
};
