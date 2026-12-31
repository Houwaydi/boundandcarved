/* المطبوعات: مطويات (9أ)، صور وكروت (9ب)، بوستر وبانر (9ج).
   كل الملفات بتتحط في PDF الناتج زي ما هي (embedPage): من غير إعادة ضغط. */
window.BACPrint=kind=>(root,hooks)=>{
const {PDFDocument,StandardFonts,rgb,degrees,pushGraphicsState:q,popGraphicsState:Q,rectangle:re,clip,endPath}=PDFLib,
 {tr,en,EN}=hooks,T=(a,e)=>en()?e:a,MM=72/25.4;
/* كل نص ثابت مكتوب «عربي|English» */
const L=s=>{const [a,e]=s.split('|');if(e)EN[a]=e;return a};
const opt=list=>list.map(([v,t])=>`<option value="${v}">${L(t)}</option>`).join('');
const sel=(id,t,list)=>`<label>${L(t)} <select id="${id}">${opt(list)}</select></label>`;
const num=(id,t,v,min=0,max=10000,step=1)=>`<label>${L(t)} <input id="${id}" type="number" value="${v}" min="${min}" max="${max}" step="${step}"></label>`;
const chk=(id,t,on)=>`<label><input id="${id}" type="checkbox"${on?' checked':''}> <span>${L(t)}</span></label>`;
const file=(id,t)=>`<label>${L(t)} <input id="${id}" type="file" accept=".pdf,image/*" multiple></label>`;
const row=s=>`<div class="pr-r">${s}</div>`;
if(!document.getElementById('pr-css'))document.head.insertAdjacentHTML('beforeend',`<style id="pr-css">.pr[open]{max-width:1100px!important}.pr-r{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:10px 0}.pr input[type=number]{width:84px}.pr-v{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start}.pr-v canvas{max-width:min(420px,100%);height:auto;background:#fff;border:1px solid var(--line)}.pr-h{color:var(--mut);display:block}</style>`);
const PAPER=[['210,297','A4|A4'],['297,420','A3|A3'],['148,210','A5|A5'],['216,279','Letter|Letter'],['330,480','33 × 48 سم|33 × 48 cm'],['c','مخصص|Custom']];
const paper=(id,t,list=PAPER)=>sel(id,t,list)+`<span id="${id}c" hidden>${num(id+'w','عرض مم|Width mm',210,20,5000)} ${num(id+'h','طول مم|Height mm',297,20,5000)}</span>`;

let body,title;
if(kind=='fold'){title=L('مطويات: فلاير وبروشور|Folded leaflets');body=
 row(sel('type','نوع الطي|Fold',[['tri','Tri (خطاب، 6 وشوش)|Tri fold (6 panels)'],['bi','Bi (نصين، 4 وشوش)|Bi fold (4)'],['z','Z (زجزاج، 6 وشوش)|Z fold (6)'],['gate','Gate (بوابة، 6 وشوش)|Gate fold (6)'],['roll','Roll (ملفوف، 8 وشوش)|Roll fold (8)'],['flat','من غير طي (فلاير)|No fold (flyer)']])+
  paper('pp','الورق|Paper')+sel('or','الاتجاه|Orientation',[['l','عرضي|Landscape'],['p','طولي|Portrait']])+sel('dir','الكتاب بيتفتح|Reading',[['rtl','عربي (من اليمين)|Right to left'],['ltr','إنجليزي (من الشمال)|Left to right']]))+
 row(sel('src','الملفات|Files',[['panel','كل صفحة = وش واحد بالترتيب|Each page is one panel, in order'],['side','صفحتين جاهزين: برّه وجوّه|Two ready sides: outside, inside']])+sel('fit','الملاءمة|Fit',[['in','الصورة كاملة|Whole image'],['fill','املا الوش (بيقص)|Fill (crops)']])+num('mar','هامش داخل كل وش مم|Margin in panel mm',0,0,50)+chk('mk','علامات الطي|Fold marks',true))+
 row(file('f','ضيف PDF أو صور|Add PDF or images'))+`<small class="pr-h" id="pr-help"></small>`}
else if(kind=='cards'){title=L('صور وكروت على الورقة|Photos and cards on a sheet');body=
 row(sel('type','المقاس|Size',[['40,60','صورة 4×6 سم|Photo 4×6 cm'],['30,40','صورة 3×4 سم|3×4 cm'],['25,30','صورة 2.5×3 سم|2.5×3 cm'],['50,70','صورة 5×7 سم|5×7 cm'],['89,127','9×13 سم|9×13 cm'],['127,178','13×18 سم|13×18 cm'],['35,45','باسبور 35×45 مم|Passport 35×45 mm'],['51,51','صورة 2×2 بوصة|2×2 inch'],['101.6,152.4','صورة 4×6 بوصة|4×6 inch'],['85,55','كارت 85×55|Card 85×55'],['90,50','كارت 90×50|Card 90×50'],['105,148','A6|A6'],['c','مخصص|Custom']])+
  `<span id="typec" hidden>${num('cw','عرض مم|Width mm',50,5,1000,.1)} ${num('ch','طول مم|Height mm',50,5,1000,.1)}</span>`+paper('pp','الورق|Paper',[['210,297','A4|A4'],['297,420','A3|A3'],['102,152','10×15 سم|10×15 cm'],['330,480','33 × 48 سم|33 × 48 cm'],['c','مخصص|Custom']]))+
 row(num('n','عدد النسخ من كل صورة (0 = املا ورقة)|Copies of each (0 = fill a sheet)',0,0,1000)+num('mar','هامش الورقة مم|Sheet margin mm',5,0,50)+num('gap','المسافة بينهم مم|Gap mm',3,0,50)+chk('mk','خطوط القص|Cut marks',true))+
 row(sel('fit','الملاءمة|Fit',[['fill','املا المقاس (بيقص)|Fill (crops)'],['in','الصورة كاملة|Whole image']])+`<label>${L('مكان القص أفقي|Crop left / right')} <input id="px" type="range" min="0" max="100" value="50"></label><label>${L('رأسي|Up / down')} <input id="py" type="range" min="0" max="100" value="50"></label>`+num('zm','تقريب %|Zoom %',100,100,400,5))+
 row(`<label>${L('الكتابة تحت الصور (Enter لسطر جديد، وسطر فاضي يفصل كلام صورة عن التانية)|Captions (Enter = new line, empty line = next photo)')} <textarea data-id="cap" rows="3" dir="auto"></textarea></label>`+sel('cf','الخط|Font',[['Cairo','Cairo'],['Amiri','Amiri'],['Tajawal','Tajawal'],['Lalezar','Lalezar'],['Aref Ruqaa','رقعة|Ruqaa']])+num('cs','حجم الخط مم|Text mm',3.5,1,20,.5)+sel('cp','مكان الكتابة|Position',[['under','شريط تحت الصورة|Strip below'],['on','فوق الصورة من تحت|On the photo']])+chk('ad','أرقام عربي ١٢٣|Arabic digits',true))+
 row(num('fw','سمك البرواز مم|Frame mm',0,0,8,.25)+`<label>${L('لون البرواز|Frame colour')} <input data-id="fc" type="color" value="#ffffff"></label><label>${L('كلمة المكتبة على كل صورة|Shop mark')} <input data-id="wm" dir="auto"></label><label>${L('أو لوجو|Or logo')} <input data-id="lg" type="file" accept="image/*"></label>`+num('wo','وضوح العلامة %|Mark opacity',35,5,100,5))+
 row(num('br','الإضاءة %|Brightness',100,60,150,2)+num('ct','التباين %|Contrast',100,60,150,2)+num('sa','تشبع اللون %|Saturation',100,0,150,2)+num('sh','حِدّة خفيفة 0-10|Sharpen',0,0,10,1)+chk('au','ظبط إضاءة تلقائي|Auto levels',false))+
 `<div data-id="gd" style="display:flex;gap:12px;align-items:center;margin:8px 0"></div>`+
 row(file('f','الوش (PDF أو صور)|Front (PDF or images)')+file('b','الضهر (اختياري)|Back (optional)'))+`<small class="pr-h">${L('مقاسات صور الأوراق الرسمية بتختلف من جهة لجهة: اتأكد من المطلوب قبل الطبع.|Official photo rules differ: check the required size first.')}</small>`}
else{title=L('بوستر وبانر|Poster and banner');body=
 row(sel('type','المقاس النهائي|Final size',[['594,841','A1|A1'],['420,594','A2|A2'],['841,1189','A0|A0'],['500,700','50×70 سم|50×70 cm'],['850,2000','رول أب 85×200|Roll-up 85×200'],['1000,2000','رول أب 100×200|Roll-up 100×200'],['2000,1000','بانر 200×100|Banner 200×100'],['c','مخصص|Custom']])+
  `<span id="typec" hidden>${num('cw','عرض مم|Width mm',1000,50,5000)} ${num('ch','طول مم|Height mm',500,50,5000)}</span>`+sel('fit','الملاءمة|Fit',[['in','الصورة كاملة|Whole image'],['fill','املا المقاس (بيقص)|Fill (crops)']]))+
 row(paper('pp','ورق التقسيم|Tile paper',[['210,297','A4|A4'],['297,420','A3|A3'],['216,279','Letter|Letter'],['c','مخصص|Custom']])+num('mar','هامش الطابعة مم|Printer margin mm',7,0,30)+num('gap','التراكب للزق مم|Glue overlap mm',10,0,50)+chk('mk','علامات القص ورقم القطعة|Cut marks and tile labels',true))+
 row(file('f','ملف التصميم (أول صفحة)|Design file (first page)'))}

root.classList.add('pr');
root.innerHTML=`<h3>${title}</h3>${body}<p data-id="msg" role="status"></p>${row(`<button type="button" data-id="save">${L(kind=='poster'?'نزّل ورق التقسيم|Download tiles':'نزّل PDF|Download PDF')}</button>${kind=='poster'?`<button type="button" data-id="full">${L('نزّل ملف واحد بالمقاس الكامل (للمطبعة)|Download full-size PDF (print shop)')}</button>`:''}<button type="button" data-id="clr">${L('فرّغ|Clear')}</button>`)}<div class="pr-v"></div><p></p>`;
/* معرّفات جوه كل أداة لوحدها علشان ما تتخانقش مع باقي الصفحة */
root.querySelectorAll('[id]').forEach(e=>{e.dataset.id=e.id;e.removeAttribute('id')});
const $=id=>root.querySelector(`[data-id="${id}"]`),v=id=>$(id).value,n=id=>{const e=$(id),x=Number(e.value);return Math.min(+e.max,Math.max(+e.min,isFinite(x)?x:0))},on=id=>$(id).checked,
 say=(a,e)=>$('msg').textContent=a?T(a,e):'';
const size=(id,w,h)=>v(id)=='c'?[n(w),n(h)]:v(id).split(',').map(Number);
let front=[],back=[],kept={f:[],b:[]};

async function read(list){const out=[];
 for(const f of [...list].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}))){
  try{const bytes=f.type.startsWith('image/')?await hooks.imgPdf(f):new Uint8Array(await f.arrayBuffer());const d=await PDFDocument.load(bytes);out.push(...d.getPages())}
  catch(_){throw Error(T('ماقدرتش أفتح '+f.name+' (ممكن عليه باسورد).','Could not open '+f.name+' (password?).'))}}
 return out}
/* بيدخّل الصفحة في الملف الناتج مرة واحدة ويرجّع مقاسها زي ما بتتعرض */
async function embed(out,cache,pg){if(!pg)return null;let s=cache.get(pg);if(s!==undefined)return s;
 const c=pg.getCropBox(),r=((pg.getRotation().angle%360)+360)%360;
 if(pg.node.Contents()){const [e]=await out.embedPages([pg],[{left:c.x,bottom:c.y,right:c.x+c.width,top:c.y+c.height}]);s={e,r,w:r%180?c.height:c.width,h:r%180?c.width:c.height}}
 else s=null; /* صفحة فاضية */
 cache.set(pg,s);return s}
/* box و cut بالنقط، وأصلهم تحت على الشمال */
function place(p,s,[x,y,w,h],mode,pos=[.5,.5,1],cut=[x,y,w,h]){if(!s)return;
 const k=(mode=='fill'?Math.max:Math.min)(w/s.w,h/s.h)*pos[2],dw=s.w*k,dh=s.h*k,X=x+(w-dw)*pos[0],Y=y+(h-dh)*(1-pos[1]),
  [ox,oy]={0:[X,Y],90:[X,Y+dh],180:[X+dw,Y+dh],270:[X+dw,Y]}[s.r];
 p.pushOperators(q(),re(...cut),clip(),endPath());
 p.drawPage(s.e,{x:ox,y:oy,width:s.e.width*k,height:s.e.height*k,rotate:degrees(-s.r)});
 p.pushOperators(Q())}
const gray=rgb(.45,.45,.45),line=(p,x1,y1,x2,y2,dash)=>p.drawLine({start:{x:x1,y:y1},end:{x:x2,y:y2},thickness:.4,color:gray,...(dash?{dashArray:[3,3]}:{})});

/* ---------- 9أ المطويات ---------- */
/* الترتيب هنا للكتاب الإنجليزي: وش برّه ووش جوّه من الشمال لليمين. العربي مراية منه. */
const FOLDS={flat:{out:[1],in:[2],w:W=>[W]},bi:{out:[4,1],in:[2,3],w:W=>[W/2,W/2]},
 tri:{out:[2,6,1],in:[3,4,5],w:W=>{const a=(W+2)/3;return[a-2,a,a]}},z:{out:[5,4,1],in:[2,3,6],w:W=>[W/3,W/3,W/3]},
 gate:{out:[2,6,1],in:[3,4,5],w:W=>{const c=(W+2)/2,f=c/2-1;return[f,c,f]}},roll:{out:[3,2,8,1],in:[4,5,6,7],w:W=>{const a=(W+6)/4;return[a-4,a-2,a,a]}}};
function layout(){let [a,b]=size('pp','ppw','pph');const [W,H]=v('or')=='l'?[Math.max(a,b),Math.min(a,b)]:[Math.min(a,b),Math.max(a,b)];
 const F=FOLDS[v('type')],rtl=v('dir')=='rtl',wo=F.w(W),sides=[[F.out,wo],[F.in,[...wo].reverse()]].map(([ids,ws])=>rtl?{ids:[...ids].reverse(),ws:[...ws].reverse()}:{ids,ws});
 return{W,H,sides}}
async function fold(){const {W,H,sides}=layout(),out=await PDFDocument.create(),cache=new Map(),font=await out.embedFont(StandardFonts.Helvetica),m=n('mar');
 for(const [i,s] of sides.entries()){const p=out.addPage([W*MM,H*MM]);
  if(v('src')=='side')place(p,await embed(out,cache,front[i]),[0,0,W*MM,H*MM],v('fit'));
  else{let x=0;for(let k=0;k<s.ids.length;k++){const w=s.ws[k],id=s.ids[k];
    if(front.length)place(p,await embed(out,cache,front[id-1]),[(x+m)*MM,m*MM,Math.max(1,w-2*m)*MM,Math.max(1,H-2*m)*MM],v('fit'),undefined,v('fit')=='fill'?[x*MM,m*MM,w*MM,Math.max(1,H-2*m)*MM]:undefined);
    else p.drawText(String(id),{x:(x+w/2)*MM-10,y:H/2*MM-10,size:40,font,color:gray}); /* نموذج مرقّم للتجربة */
    x+=w}}
  if(on('mk')){let x=0;for(const w of s.ws.slice(0,-1)){x+=w;line(p,x*MM,0,x*MM,4*MM);line(p,x*MM,(H-4)*MM,x*MM,H*MM)}}}
 const need=v('src')=='side'?2:Math.max(...sides.flatMap(s=>s.ids));
 const widths=sides[0].ws.map(w=>+w.toFixed(1)).join(' | ');
 $('pr-help').textContent=T(`عرض الوشوش من برّه (شمال ← يمين): ${widths} مم. أرقام الوشوش من برّه: ${sides[0].ids.join(' | ')}، ومن جوّه: ${sides[1].ids.join(' | ')}. في الطباعة على الوشين اختار القلب على ${W>H?'الحافة القصيرة (Short edge)':'الحافة الطويلة (Long edge)'}. أول صورة في المعاينة هي وش الورقة اللي برّه، والتانية اللي جوّه. من غير ملفات بيطلع نموذج مرقّم: اطبعه واطويه الأول.`,
  `Outside widths (left to right): ${widths} mm. Panels outside: ${sides[0].ids.join(' | ')}, inside: ${sides[1].ids.join(' | ')}. Duplex: flip on ${W>H?'short':'long'} edge. The first preview is the outside, the second the inside. With no files you get a numbered dummy: print and fold it first.`);
 const info=!front.length?['نموذج مرقّم.','Numbered dummy.']:front.length<need?[`محتاج ${need} صفحة، وعندك ${front.length}. الباقي فاضي.`,`${need} pages needed, ${front.length} added.`]:front.length>need?[`أول ${need} صفحة بس هي المستخدمة.`,`Only the first ${need} pages are used.`]:['',''];
 return{out,info}}

/* إضافات الصور: تحسين من غير تقليل دقة (PNG بنفس البكسلات)، كتابة وبرواز وعلامة */
const full_=x=>full=x;let logo=null,full=false;const small=new Map();
const load=f=>createImageBitmap(f);
async function enhance(f){const br=n('br'),ct=n('ct'),sa=n('sa'),sh=n('sh'),au=on('au');
 if(!f.type.startsWith('image/')||(br==100&&ct==100&&sa==100&&!sh&&!au))return null;
 const key=[f.name,f.size,f.lastModified,br,ct,sa,sh,au].join();if(!full&&small.has(key))return small.get(key);
 const b=await load(f),k=full?1:Math.min(1,900/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const x=c.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.filter=`brightness(${br}%) contrast(${ct}%) saturate(${sa}%)`;x.drawImage(b,0,0,c.width,c.height);b.close();
 if(au||sh){const im=x.getImageData(0,0,c.width,c.height),d=im.data,W=c.width*4;
  if(au){const h=new Array(256).fill(0);for(let i=0;i<d.length;i+=4)h[(d[i]*3+d[i+1]*6+d[i+2])/10|0]++;
   const at=q=>{let t=0,i=0;while(i<255&&(t+=h[i])<q*d.length/4)i++;return i},lo=Math.min(at(.005),60),hi=Math.max(at(.995),190),k=255/(hi-lo);
   for(let i=0;i<d.length;i+=4)for(let j=0;j<3;j++)d[i+j]=(d[i+j]-lo)*k}
  if(sh){const o=d.slice(),a=sh/25;for(let i=W;i<d.length-W;i+=4)for(let j=0;j<3;j++){const q=i+j;d[q]=o[q]+a*(4*o[q]-o[q-4]-o[q+4]-o[q-W]-o[q+W])}}
  x.putImageData(im,0,0)}
 const png=await new Promise(r=>c.toBlob(r,'image/png'));const r=new File([png],f.name,{type:'image/png'});if(!full){if(small.size>20)small.clear();small.set(key,r)}return r}
/* طبقة شفافة 600dpi تقريبا: برواز + كتابة + علامة */
async function overlay(out,cw,ch,strip,text){const k=24,c=document.createElement('canvas');c.width=Math.round(cw*k);c.height=Math.round((ch+strip)*k);
 const x=c.getContext('2d'),W=c.width,H=ch*k,fw=n('fw')*k,fs=n('cs')*k,font=`${fs}px "${v('cf')}"`,wm=$('wm').value.trim();
 if(fw){x.strokeStyle=v('fc');x.lineWidth=fw;x.strokeRect(fw/2,fw/2,W-fw,H-fw)}
 if(on('ad'))text=text.replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
 await document.fonts.load(font,text+wm||'ا');x.textAlign='center';x.textBaseline='middle';x.font=font;
 if(text){const t=text.split('\n'),lh=fs*1.2,y0=strip?H+strip*k/2-(t.length-1)*lh/2:H-fw-fs-(t.length-1)*lh;t.forEach((s,i)=>{const y=y0+i*lh;if(!strip){x.lineWidth=fs/6;x.strokeStyle='#fff';x.strokeText(s,W/2,y,W*.94)}x.fillStyle='#000';x.fillText(s,W/2,y,W*.94)})}
 x.globalAlpha=n('wo')/100;
 if(logo){const lw=W*.22,lh=lw*logo.height/logo.width;x.drawImage(logo,fw+k,H-fw-k-lh,lw,lh)}
 else if(wm){x.textAlign='left';x.font=`${W*.07}px "${v('cf')}"`;x.lineWidth=W*.008;x.strokeStyle='#000';x.strokeText(wm,fw+k,H-fw-W*.06);x.fillStyle='#fff';x.fillText(wm,fw+k,H-fw-W*.06)}
 return out.embedPng(c.toDataURL('image/png'))}
/* الرسمة بالمم بنفس نسبة المقاس علشان ما تتمطش. القيم: [ارتفاع الراس، النص] */
function guide(){const g=$('gd');if(!g)return;const t=v('type'),
 G={'35,45':[34,'ICAO: من الدقن لأعلى الراس 32–36 مم (بريطانيا بتطلب 29–34). خلفية فاتحة سادة.'],'51,51':[30,'أمريكا 2×2: الراس 25–35 مم، وخلفية بيضا أو أوف وايت.'],'40,60':[36,'4×6 سم: مفيش قاعدة واحدة. ده تقسيم مقترح: الراس والكتاف وأول الصدر.'],'30,40':[27,'3×4 سم: تقسيم مقترح، الوش واخد أغلب الصورة.'],'25,30':[21,'2.5×3 سم: تقسيم مقترح لمقاس صغير.']}[t];
 if(!G){g.innerHTML='';return}
 const [W,H]=t.split(',').map(Number),[h,tip]=G,c=W/2,top=H*.08,chin=top+h,r=h*.36,f=x=>x.toFixed(1),
 head=`M${f(c)} ${f(top)}C${f(c+r*1.3)} ${f(top)} ${f(c+r*1.15)} ${f(top+h*.72)} ${f(c)} ${f(chin)}C${f(c-r*1.15)} ${f(top+h*.72)} ${f(c-r*1.3)} ${f(top)} ${f(c)} ${f(top)}Z`,
 side=d=>`M${f(c+d*r*.55)} ${f(chin-h*.08)}L${f(c+d*r*.6)} ${f(chin+h*.1)}Q${f(c+d*W*.44)} ${f(chin+h*.18)} ${f(c+d*W*.47)} ${H}`;
 g.innerHTML=`<svg viewBox="0 0 ${W} ${H}" height="170" width="${f(170*W/H)}" role="img" aria-label="تقسيم الصورة" fill="none" stroke="currentColor" stroke-width="${f(H/110)}" style="flex:none"><rect width="${W}" height="${H}"/><path d="${head} ${side(1)} ${side(-1)}"/><path d="M0 ${f(top)}H${W}M0 ${f(chin)}H${W}" stroke="#e8a33d" stroke-dasharray="2 1.5"/></svg><p>${tip}<br>الخطين البرتقالي: أعلى الراس والدقن. اتأكد من شرط الجهة المطلوبة.</p>`}
/* ---------- 9ب صور وكروت ---------- */
async function cards(){if(!front.length)return null;
 const [cw,ch]=size('type','cw','ch'),[pw,ph]=size('pp','ppw','pph'),m=n('mar'),g=n('gap'),marks=on('mk');
 const caps=$('cap').value.replace(/\r/g,'').split(/\n[ \t]*\n/).map(t=>t.trim()),strip=caps.some(Boolean)&&v('cp')=='under'?n('cs')*(.5+1.2*Math.max(...caps.map(t=>t.split('\n').length))):0,deco=caps.some(Boolean)||n('fw')||logo||$('wm').value.trim();
 let pages=front;const better=[];let any=false;for(const f of kept.f){const e=await enhance(f);any||=!!e;better.push(e||f)}if(any)pages=await read(better);
 const grid=(W,H,w,h)=>({W,H,w,h,c:Math.max(0,Math.floor((W-2*m+g+.01)/(w+g))),r:Math.max(0,Math.floor((H-2*m+g+.01)/(h+g)))});
 /* بنجرّب الورقة بالطول والعرض والقطعة ملفوفة، وناخد الأكتر */
 let best;for(const [W,H] of [[pw,ph],[ph,pw]])for(const [w,h,turned] of [[cw,ch+strip,false],[ch+strip,cw,true]]){const t={...grid(W,H,w,h),turned};if(!best||t.c*t.r>best.c*best.r)best=t}
 const {W,H,w,h,c,r,turned}=best,per=c*r;if(!per)throw Error(T('المقاس أكبر من الورقة. قلل الهامش أو كبّر الورق.','The item does not fit on the sheet.'));
 const copies=n('n'),items=copies?front.flatMap((_,i)=>Array(copies).fill(i)):front.length==1?Array(per).fill(0):front.flatMap((_,i)=>Array(Math.max(1,Math.floor(per/front.length))).fill(i));
 if(items.length>5000)throw Error(T('عدد كبير قوي. قلل النسخ.','Too many copies.'));
 const out=await PDFDocument.create(),cache=new Map(),ov=new Map(),pos=[v('px')/100,v('py')/100,n('zm')/100],
  x0=(W-c*w-(c-1)*g)/2,y0=(H-r*h-(r-1)*g)/2;
 const sheet=async(chunk,isBack)=>{const p=out.addPage([W*MM,H*MM]);
  for(const [k,i] of chunk.entries()){const col=isBack?c-1-k%c:k%c,row=Math.floor(k/c),x=x0+col*(w+g),y=H-y0-row*(h+g)-h;
   let s=await embed(out,cache,isBack?(back[i]||back[0]):pages[i]);
   /* لو القطعة اتلفّت على الورقة، التصميم بيتلف معاها (والضهر بالعكس علشان يطلع مظبوط) */
   if(s&&turned){const d=isBack?270:90;s={...s,r:(s.r+d)%360,w:s.h,h:s.w}}
   const z=isBack?0:strip;place(p,s,turned?[(x+z)*MM,y*MM,(w-z)*MM,h*MM]:[x*MM,(y+z)*MM,w*MM,(h-z)*MM],v('fit'),pos);
   if(deco&&!isBack){const t=caps.length==1?caps[0]:caps[i]||'';if(!ov.has(t))ov.set(t,await overlay(out,cw,ch,strip,t));const im=ov.get(t);p.drawImage(im,turned?{x:x*MM,y:(y+h)*MM,width:h*MM,height:w*MM,rotate:degrees(-90)}:{x:x*MM,y:y*MM,width:w*MM,height:h*MM})}}
  if(marks&&!isBack){const xs=new Set,ys=new Set;for(let i=0;i<c;i++)xs.add(x0+i*(w+g)).add(x0+i*(w+g)+w);for(let j=0;j<r;j++)ys.add(y0+j*(h+g)).add(y0+j*(h+g)+h);
   /* العلامات برّه منطقة الصور علشان ما تعلّمش عليها */
   const lx=Math.min(5,x0),ly=Math.min(5,y0);
   for(const x of xs){line(p,x*MM,(y0-ly)*MM,x*MM,y0*MM);line(p,x*MM,(H-y0)*MM,x*MM,(H-y0+ly)*MM)}
   for(const y of ys){line(p,(x0-lx)*MM,y*MM,x0*MM,y*MM);line(p,(W-x0)*MM,y*MM,(W-x0+lx)*MM,y*MM)}}};
 for(let i=0;i<items.length;i+=per){await sheet(items.slice(i,i+per),false);if(back.length)await sheet(items.slice(i,i+per),true)}
 const sheets=Math.ceil(items.length/per),flip=W>H?['القصيرة','short']:['الطويلة','long'];
 return{out,info:[`${per} في الورقة (${c}×${r})، ${items.length} قطعة على ${sheets} ورقة.${back.length?` الوشين: القلب على الحافة ${flip[0]}.`:''}${marks&&Math.min(x0,y0)<2?' الهامش صغير فخطوط القص مش هتبان كلها.':''}`,
  `${per} per sheet (${c}×${r}), ${items.length} items on ${sheets} sheet(s).${back.length?` Duplex: flip on ${flip[1]} edge.`:''}`]}}

/* ---------- 9ج بوستر وبانر ---------- */
function tiling(){const [W,H]=size('type','cw','ch'),[a,b]=size('pp','ppw','pph'),m=n('mar'),o=n('gap');let best;
 for(const [pw,ph] of [[a,b],[b,a]]){const uw=pw-2*m,uh=ph-2*m;if(uw<=o+10||uh<=o+10)continue;
  const c=Math.max(1,Math.ceil((W-o)/(uw-o)-1e-6)),r=Math.max(1,Math.ceil((H-o)/(uh-o)-1e-6));if(!best||c*r<best.c*best.r)best={pw,ph,uw,uh,c,r}}
 if(!best)throw Error(T('الهامش والتراكب أكبر من الورقة.','Margin and overlap leave no room.'));return{W,H,m,o,...best}}
async function poster(full){if(!front.length)return null;const t=tiling(),{W,H,m,o,pw,ph,uw,uh,c,r}=t,out=await PDFDocument.create(),s=await embed(out,new Map(),front[0]);
 if(!s)throw Error(T('الصفحة فاضية.','The page is empty.'));
 if(full){if(Math.max(W,H)>5080)throw Error(T('أقصى مقاس للملف 508 سم.','PDF pages are limited to 508 cm.'));const p=out.addPage([W*MM,H*MM]);place(p,s,[0,0,W*MM,H*MM],v('fit'));return{out}}
 if(c*r>400)throw Error(T(`هيطلعوا ${c*r} ورقة. كبّر ورق التقسيم أو صغّر المقاس.`,`That is ${c*r} sheets. Use bigger paper or a smaller size.`));
 const font=await out.embedFont(StandardFonts.Helvetica);
 for(let j=0;j<r;j++)for(let i=0;i<c;i++){const p=out.addPage([pw*MM,ph*MM]),left=i*(uw-o),top=j*(uh-o),
   vw=Math.min(uw,W-left),vh=Math.min(uh,H-top),x=m-left,y=ph-m-H+top; /* موضع التصميم كله بالنسبة للورقة */
  place(p,s,[x*MM,y*MM,W*MM,H*MM],v('fit'),undefined,[m*MM,(ph-m-vh)*MM,vw*MM,vh*MM]);
  if(on('mk')){const l=m*MM,rt=(m+vw)*MM,tp=(ph-m)*MM,bt=(ph-m-vh)*MM,k=Math.min(m,6)*MM;
   for(const X of[l,rt]){line(p,X,tp,X,tp+k);line(p,X,bt,X,bt-k)}for(const Y of[tp,bt]){line(p,l,Y,l-k,Y);line(p,rt,Y,rt+k,Y)}
   if(i<c-1&&o)line(p,(m+uw-o)*MM,bt,(m+uw-o)*MM,tp,true);if(j<r-1&&o)line(p,l,(ph-m-uh+o)*MM,rt,(ph-m-uh+o)*MM,true);
   if(m>=4)p.drawText(`${String.fromCharCode(65+j%26)}${i+1}  (${j*c+i+1}/${c*r})`,{x:l+4,y:Math.max(2,m*MM/2-4),size:8,font,color:gray})}}
 return{out,info:[`${c*r} ورقة (${c} أعمدة × ${r} صفوف). اطبع بمقاس 100% (Actual size)، قص عند العلامات، والزق كل قطعة فوق الخط المتقطع. A = الصف الأول، و1 = أول قطعة من الشمال.`,
  `${c*r} sheets (${c} × ${r}). Print at 100%, trim at the marks, glue over the dashed line. A = top row, 1 = leftmost.`]}}

/* ---------- المعاينة والتنزيل ---------- */
const make={fold,cards,poster}[kind];
let turn=0,timer,chain=Promise.resolve();
async function preview(){const me=++turn,box=root.querySelector('.pr-v');
 try{const res=await make();if(me!=turn)return;if(!res){box.textContent='';say('ضيف ملف علشان تشوف المعاينة.','Add a file to see a preview.');return}
  const doc=await pdfjsLib.getDocument({data:await res.out.save(),isEvalSupported:false}).promise,cs=[];
  try{for(let i=1;i<=Math.min(doc.numPages,4);i++){const p=await doc.getPage(i),b=p.getViewport({scale:1}),vp=p.getViewport({scale:480/Math.max(b.width,b.height)}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await p.render({canvas:c,canvasContext:c.getContext('2d'),viewport:vp}).promise;cs.push(c)}}finally{doc.loadingTask.destroy()}
  if(me!=turn)return;box.replaceChildren(...cs);say(...(res.info||['','']))}
 catch(e){if(me==turn){box.textContent='';$('msg').textContent=e.message}}}
const later=()=>{turn++;clearTimeout(timer);timer=setTimeout(()=>chain=chain.then(preview),300)};
const custom=()=>{guide();for(const id of['pp','type']){const c=$(id+'c');if(c)c.hidden=v(id)!='c'}};
root.addEventListener('input',e=>{if(e.target.type!='file'){custom();later()}});
if($('lg'))$('lg').onchange=async e=>{logo=e.target.files[0]?await load(e.target.files[0]):null;later()};
for(const [id,set] of [['f',x=>front=x],['b',x=>back=x]])if($(id))$(id).onchange=async e=>{const list=[...e.target.files];e.target.value='';if(!list.length)return;
 say('جاري الفتح...','Opening...');try{set(await read(list));kept[id]=list;later()}catch(x){$('msg').textContent=x.message}};
if(kind=='fold')$('type').addEventListener('change',()=>$('or').value=v('type')=='bi'||v('type')=='flat'?v('or'):'l');
const download=full=>async()=>{try{say('بيجهز الملف...','Preparing...');full_(true);let res;try{res=await make(full)}finally{full_(false)}if(!res)return say('ضيف ملف الأول.','Add a file first.');
  hooks.save(await res.out.save(),{fold:'leaflet',cards:'sheet',poster:full?'poster-full':'poster-tiles'}[kind]+'.pdf');say(...(res.info||['','']))}catch(e){$('msg').textContent=e.message}};
$('save').onclick=download(false);if($('full'))$('full').onclick=download(true);
$('clr').onclick=()=>{front=[];back=[];kept={f:[],b:[]};later()};
const fields=()=>[...root.querySelectorAll('[data-id]')].filter(e=>/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)&&e.type!='file');
(window.BACState||={})['print-'+kind]={
 get:()=>({f:kept.f,b:kept.b,set:fields().map(e=>[e.dataset.id,e.value,e.checked])}),
 set:async d=>{for(const [id,val,c] of d.set){const e=$(id);if(e){e.value=val;e.checked=c}}front=await read(d.f);back=await read(d.b);kept={f:d.f,b:d.b};custom();later()}};
return{show:()=>{tr();custom();later()}};
};
