/* المكتبة (الخطوة 11): مكتبتي (11أ)، دليل الطابعات والخامات (11ب)، قاموس المشاكل (11ج).
   كله محلي: الكتب في IndexedDB (قاعدة bac-lib)، وطابعات المستخدم في localStorage. */
window.BACLib=kind=>(root,hooks)=>{
const $=s=>root.querySelector(s);
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids.filter(k=>k!=null&&k!==''));return e};
/* توحيد الحروف علشان البحث ما يفرقش بين أ/ا و ة/ه و ي/ى والتشكيل */
const norm=s=>String(s??'').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const link=(url,text)=>el('a',{href:url,target:'_blank',rel:'noopener',textContent:text,style:'color:var(--thread);margin-inline-end:10px'});
const style='<style>.lb{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}.lc{border:1px solid var(--line);border-radius:8px;padding:10px;margin:8px 0}.lc h4{margin:0 0 4px}.lc p{margin:4px 0}.lb textarea{width:100%}</style>';
const msg=t=>{$('[data-id=msg]').textContent=t};
/* مسح على ضغطتين (من غير confirm) */
const danger=(text,fn)=>{const b=el('button',{type:'button',textContent:text});let armed;b.onclick=()=>{if(armed){clearTimeout(armed);fn()}else{b.textContent='اضغط تاني للتأكيد';armed=setTimeout(()=>{armed=0;b.textContent=text},4000)}};return b};
const button=(text,fn)=>el('button',{type:'button',textContent:text,onclick:fn});

/* ───── 11أ: مكتبتي ───── */
function books(){
 const F=[['title','العنوان'],['author','المؤلف'],['publisher','الناشر'],['year','السنة'],['isbn','ISBN'],['tags','وسوم (بينها فاصلة)']];
 root.innerHTML=`${style}<h3>مكتبتي</h3><p>سجّل كتبك ومستنداتك، وتقدر ترفق ملف مع كل واحد. كله محفوظ في المتصفح ده على الجهاز ده بس، فخد نسخة احتياطية من وقت للتاني.</p>
 <div class="lc"><div class="lb">${F.map(([k,t])=>`<label>${t} <input data-f="${k}"></label>`).join('')}</div><div class="lb"><textarea data-f="notes" rows="2" placeholder="ملاحظات (التجليد، مكانه على الرف...)"></textarea><label>ملف مرفق <input type="file" data-id="file"></label></div><div class="lb"><button type="button" data-id="save">إضافة</button><button type="button" data-id="cancel" hidden>إلغاء التعديل</button></div></div>
 <p data-id="msg" role="status"></p><div class="lb"><input type="search" data-id="q" placeholder="ابحث بالعنوان أو المؤلف أو ISBN أو وسم"><select data-id="tag"></select><button type="button" data-id="exp">نسخة احتياطية (zip)</button><label>استرجاع <input type="file" data-id="imp" accept=".zip"></label></div><div data-id="list"></div>`;
 let dbp,all=[],editing=null;
 const db=()=>dbp||=new Promise((ok,no)=>{const r=indexedDB.open('bac-lib',1);r.onupgradeneeded=()=>r.result.createObjectStore('books',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}).catch(e=>{dbp=null;throw e});
 const run=async(mode,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('books',mode),r=f(t.objectStore('books'));t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error)})};
 const fail=e=>msg('المتصفح ما قدرش يحفظ (ممكن تصفح خاص أو المساحة خلصت): '+(e?.message||e?.name||''));
 /* ISBN-10 أو 13: رقم التحقق */
 const isbnOk=s=>{const c=norm(s).replace(/[\s-]/g,'').toUpperCase();
  if(/^\d{9}[\dX]$/.test(c))return[...c].reduce((a,d,i)=>a+(d=='X'?10:+d)*(10-i),0)%11==0;
  if(/^\d{13}$/.test(c))return[...c].reduce((a,d,i)=>a+d*(i%2?3:1),0)%10==0;return false};
 const tagsOf=b=>String(b.tags||'').split(/[,،]/).map(t=>t.trim()).filter(Boolean);
 function reset(){editing=null;root.querySelectorAll('[data-f]').forEach(i=>i.value='');$('[data-id=file]').value='';$('[data-id=save]').textContent='إضافة';$('[data-id=cancel]').hidden=true}
 function list(){
  const sel=$('[data-id=tag]'),cur=sel.value,tags=[...new Set(all.flatMap(tagsOf))].sort();
  sel.replaceChildren(el('option',{value:'',textContent:'كل الوسوم'}),...tags.map(t=>el('option',{value:t,textContent:t})));sel.value=tags.includes(cur)?cur:'';
  const words=norm($('[data-id=q]').value).split(/\s+/).filter(Boolean);
  const found=all.filter(b=>{const hay=norm(F.map(([k])=>b[k]).join(' ')+' '+b.notes+' '+(b.fileName||''))+' '+norm(b.isbn).replace(/[\s-]/g,'');return(!sel.value||tagsOf(b).includes(sel.value))&&words.every(w=>hay.includes(w))}).sort((a,b)=>String(a.title).localeCompare(String(b.title),'ar'));
  $('[data-id=list]').replaceChildren(el('p',{textContent:all.length?`${found.length} من ${all.length}`:'المكتبة فاضية. ضيف أول كتاب.'}),...found.map(b=>el('div',{className:'lc'},
   el('h4',{textContent:b.title}),el('p',{textContent:[b.author,b.publisher,b.year,b.isbn&&'ISBN '+b.isbn].filter(Boolean).join(' · ')}),
   tagsOf(b).length?el('p',{textContent:'وسوم: '+tagsOf(b).join('، ')}):null,b.notes?el('p',{textContent:b.notes}):null,
   el('div',{className:'lb'},b.file?button('نزّل الملف',()=>hooks.save(b.file,b.fileName,b.file.type)):null,
    b.file&&/\.pdf$/i.test(b.fileName)?button('ابعته لتجهيز الصفحات',async()=>{await hooks.send([new File([b.file],b.fileName,{type:'application/pdf'})]);msg('اتضاف في «تجهيز الصفحات».')}):null,
    button('تعديل',()=>{reset();editing=b;root.querySelectorAll('[data-f]').forEach(i=>i.value=b[i.dataset.f]||'');$('[data-id=save]').textContent='حفظ التعديل';$('[data-id=cancel]').hidden=false;$('[data-f=title]').scrollIntoView({block:'center'})}),
    danger('مسح',async()=>{try{await run('readwrite',s=>s.delete(b.id));if(editing?.id==b.id)reset();await load()}catch(e){fail(e)}})))))}
 async function load(){try{all=await run('readonly',s=>s.getAll())}catch(e){fail(e)}list()}
 $('[data-id=save]').onclick=async()=>{
  const b={...(editing||{id:uid()})};root.querySelectorAll('[data-f]').forEach(i=>b[i.dataset.f]=i.value.trim());
  if(!b.title)return msg('اكتب العنوان الأول.');
  const f=$('[data-id=file]').files[0];if(f){b.file=f;b.fileName=f.name}
  try{await run('readwrite',s=>s.put(b));const bad=b.isbn&&!isbnOk(b.isbn);reset();await load();msg(bad?'اتحفظ، بس رقم ISBN شكله غلط (رقم التحقق مش مظبوط). راجعه.':'اتحفظ.')}catch(e){fail(e)}};
 $('[data-id=cancel]').onclick=reset;$('[data-id=q]').oninput=list;$('[data-id=tag]').onchange=list;
 $('[data-id=exp]').onclick=async()=>{try{const z=new JSZip();z.file('library.json',JSON.stringify({bac:'library',books:all.map(({file,...b})=>({...b,type:file?.type}))}));
  for(const b of all)if(b.file)z.file('files/'+b.id,await b.file.arrayBuffer());
  hooks.save(await z.generateAsync({type:'uint8array'}),'BoundAndCarved-library.zip','application/zip');msg('النسخة فيها '+all.length+' عنصر بملفاتهم.')}catch(e){msg('النسخة فشلت: '+e.message)}};
 $('[data-id=imp]').onchange=async ev=>{const input=ev.target,f=input.files[0];if(!f)return;try{
   const z=await JSZip.loadAsync(await f.arrayBuffer()),d=JSON.parse(await z.file('library.json').async('string'));if(d.bac!='library'||!Array.isArray(d.books))throw 0;
   const have=new Set(all.map(b=>b.id)),add=[];let skip=0;
   for(const {type,file,...b} of d.books){if(!b.id||!b.title||have.has(b.id)){skip++;continue}const x=z.file('files/'+b.id);if(x)b.file=new Blob([await x.async('uint8array')],{type:type||''});add.push(b)}
   await run('readwrite',s=>{for(const b of add)s.put(b)});await load();msg(`اترجّع ${add.length}`+(skip?`، واتساب ${skip} موجودين قبل كده`:'')+'.')
  }catch{msg('الملف ده مش نسخة احتياطية سليمة للمكتبة.')}input.value=''};
 load();return load}

/* ───── 11ب: دليل الطابعات والخامات ─────
   المواصفات من الصفحة المذكورة قدام كل طابعة (اتراجعت 2026-12-29). ما تضيفش رقم من غير مصدر. */
const PRINTERS=[
 {name:'Epson EcoTank L3250',type:'حبر (خزانات)',size:'لحد 215.9 × 1200 مم (مقاس مخصص)',min:64,max:90,weight:'ورق عادي 64–90 جم. ورق Epson الصور له أوزان أعلى.',duplex:'يدوي',
  src:'https://files.support.epson.com/docid/cpd6/cpd61841/source/specifications/references/l3250/spex_paper_spc_l3250.html',more:['https://www.epson.ae/products/ecotank-l3250-c11cj67418','وشّين والوزن الأقصى'],support:'https://epson.com/Support/sl/s'},
 {name:'Epson EcoTank L15150',type:'حبر (خزانات) A3+',size:'A3+ (329 × 483 مم)، ومخصص أطول',min:64,max:90,weight:'ورق عادي 64–90 جم. صفحة Epson فيها كمان فئة «ورق تخين»: راجعها لمنطقتك.',duplex:'تلقائي',
  src:'https://files.support.epson.com/docid/cpd5/cpd57990/source/specifications/references/et16600_l15150/spex_paper_et16600_5880.html',more:['https://epson.com.ph/p/C11CH72502','المقاس والوشّين'],support:'https://epson.com/Support/sl/s'},
 {name:'Canon PIXMA G3420',type:'حبر (خزانات)',size:'مخصص: عرض 55–216، طول 89–1200 مم',min:64,max:105,weight:'ورق عادي 64–105 جم من الدرج الخلفي. ورق Canon المخصوص لحد حوالي 275 جم.',duplex:'راجع الصفحة',
  src:'https://en.canon-cna.com/printers/pixma-g3420/specifications/',support:'https://global.canon/en/support/'},
 {name:'HP LaserJet M111a',type:'ليزر أبيض وأسود',size:'من 105 × 148 لحد 216 × 355.6 مم',min:65,max:120,weight:'65–120 جم',duplex:'راجع الصفحة',
  src:'https://pcb.inc.hp.com/dc/api/spec-sheet/sa-en/34443748/pdf/7MD67A.pdf',support:'https://support.hp.com'},
 {name:'Brother HL-L2350DW',type:'ليزر أبيض وأسود',size:'لحد 215.9 × 355.6 مم من فتحة التغذية اليدوية',min:60,max:230,weight:'الدرج 60–163 جم · اليدوي 60–230 جم · الوشّين التلقائي 60–105 جم',duplex:'تلقائي (A4)',
  src:'https://support.brother.com/g/s/id/htmldoc/printer/cv_hll2310d/use/html/GUID-F4A7E670-16F8-4AD5-9A89-5A4ED1C73190_169.html',support:'https://support.brother.com'}];
/* إرشادات ورش عامة، مش مواصفات منتج */
const MATERIALS=[
 ['ورق المتن','70–90 جم للكتب العادية. 100–120 جم للدفاتر اللي هيتكتب فيها بالحبر. الكريمي أريح للعين في القراية.'],
 ['ورق الغلاف','200–350 جم للغلاف الورقي. فوق حدود الطابعة: اطبع على ورق أخف ولزّقه على كرتون.'],
 ['اتجاه الألياف','لازم يكون موازي للكعب في الورق والكرتون وقماش الغلاف. اختبره: بلّ حتة صغيرة، هتلف في اتجاه الألياف.'],
 ['الكرتون','2–3 مم لأغلفة الهارد كفر. الأرفع للكتب الصغيرة.'],
 ['اللزق','PVA (الغرا الأبيض المخصوص للتجليد) للكعب. لزق النشا أبطأ وبيديك وقت تعدّل، ومناسب للورق.'],
 ['الخيط','كتان مشمّع. الملازم الكتير محتاجة خيط أرفع علشان الكعب ما يتخنش.'],
 ['تقوية الكعب','شاش تجليد (mull) أو قماش خفيف على الكعب بعد الخياطة، ويتمد على الغلافين.']];
function printers(){
 root.innerHTML=`${style}<h3>دليل الطابعات والخامات</h3><p>أرقام الطابعات منقولة من الصفحة المكتوبة قدام كل واحدة (اتراجعت 29-12-2026). الموديلات بتختلف من بلد للتانية، فراجع الصفحة قبل ما تشتري ورق كتير.</p>
 <div class="lb"><input type="search" data-id="q" placeholder="اسم الطابعة"><label>وزن ورقك (جم) <input type="number" data-id="gsm" min="40" max="500" style="width:90px"></label></div><div data-id="list"></div>
 <details class="lc"><summary>ضيف طابعتك</summary><div class="lb"><label>الاسم <input data-f="name"></label><label>أكبر مقاس <input data-f="size"></label><label>أقل جم <input type="number" data-f="min"></label><label>أكبر جم <input type="number" data-f="max"></label><label>وشّين <input data-f="duplex"></label><label>المصدر (رابط أو «كتيّب الطابعة صفحة كذا») <input data-f="src" size="40"></label><button type="button" data-id="add">إضافة</button></div></details>
 <div class="lb"><button type="button" data-id="exp">احفظ طابعاتي في ملف</button><label>افتح ملف طابعات <input type="file" data-id="imp" accept=".json"></label></div><p data-id="msg" role="status"></p>
 <h3>الخامات والورق</h3><p>دي إرشادات ورش عامة، مش مواصفات منتج معين.</p>${MATERIALS.map(([a,b])=>`<div class="lc"><h4>${a}</h4><p>${b}</p></div>`).join('')}`;
 const KEY='bac-printers';
 const clean=a=>(Array.isArray(a)?a:[]).filter(p=>p&&p.name&&p.src).map(p=>({id:p.id||uid(),name:''+p.name,size:''+(p.size||''),min:+p.min||0,max:+p.max||0,duplex:''+(p.duplex||''),src:''+p.src}));
 let mine=[];try{mine=clean(JSON.parse(localStorage.getItem(KEY)))}catch{}
 const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(mine));return true}catch{msg('المتصفح ما قدرش يحفظ.');return false}};
 function list(){
  const q=norm($('[data-id=q]').value),g=+$('[data-id=gsm]').value;
  const found=[...PRINTERS,...mine].filter(p=>norm(p.name).includes(q));
  $('[data-id=list]').replaceChildren(...found.map(p=>{
   const web=/^https?:\/\//i.test(p.src),range=p.min&&p.max;
   return el('div',{className:'lc'},el('h4',{},p.name,p.id?' (أنت ضفتها)':''),
    el('p',{},...[p.type&&[p.type],p.size&&['المقاس: ',p.size],p.duplex&&['وشّين: ',p.duplex]].filter(Boolean).flatMap((x,i)=>i?[' · ',...x]:x)),
    el('p',{},'الوزن: ',...(p.weight?[p.weight]:range?[`${p.min}–${p.max}`,' جم']:['مش مكتوب'])),
    g&&range?el('p',{},...(g>=p.min&&g<=p.max?[`✓ ${g}`,' جم داخل المدى المكتوب']:[`✗ ${g}`,' جم برا المدى المكتوب',` (${p.min}–${p.max}). `,'راجع المصدر لنوع الورق وفتحة التغذية.'])):null,
    el('p',{},web?link(p.src,'المصدر'):el('span',{},'المصدر: ',p.src+' '),p.more?link(p.more[0],'مصدر '+p.more[1]):null,
     p.support?link(p.support,'موقع الدعم'):null,link('https://duckduckgo.com/?q='+encodeURIComponent(p.name+' driver download official'),'دوّر على التعريف (محتاج نت)')),
    p.id?danger('مسح',()=>{mine=mine.filter(x=>x.id!=p.id);store();list()}):null)}))}
 $('[data-id=q]').oninput=$('[data-id=gsm]').oninput=list;
 $('[data-id=add]').onclick=()=>{const p={};root.querySelectorAll('[data-f]').forEach(i=>p[i.dataset.f]=i.value.trim());
  if(!p.name||!p.src)return msg('الاسم والمصدر لازم يتكتبوا.');
  mine.push(...clean([p]));if(store()){root.querySelectorAll('[data-f]').forEach(i=>i.value='');msg('اتضافت.')}list()};
 $('[data-id=exp]').onclick=()=>hooks.save(new TextEncoder().encode(JSON.stringify({bac:'printers',printers:mine})),'my-printers.json','application/json');
 $('[data-id=imp]').onchange=async ev=>{const input=ev.target;try{const d=JSON.parse(await input.files[0].text());if(d.bac!='printers')throw 0;
   const have=new Set(mine.map(p=>p.id)),add=clean(d.printers).filter(p=>!have.has(p.id));mine.push(...add);store();list();$('[data-id=msg]').replaceChildren('اتضاف ',add.length+'.')}catch{msg('الملف ده مش ملف طابعات سليم.')}input.value=''};
 list();return list}

/* ───── 11ج: قاموس المشاكل ───── [المشكلة، المصطلح، كلمات البحث، السبب، العلاج، الوقاية] */
const P=[
['الكتاب اتقطع أو اتفك من الكعب','Broken spine · الكعب','انفصل وقع فصل مشقوق مكسور ظهر','اللزق نشف واتكسر، أو الكعب من غير تقوية، أو الكتاب اتفتح بالعافية.','شيل اللزق القديم، لو ملازم خيّطها من جديد، وبعدين PVA وشاش تقوية يتمد على الغلافين.','خياطة ملازم + شاش على الكعب + افتح الكتاب الجديد بالراحة.'],
['الورق أو الصفحات بتقع ورقة ورقة','Perfect binding · تجليد لصق','صفحات بتطلع بتتفك بتنفصل سايبة بتقع تقع يقع وقعت واقعه','تجليد لصق بلزق قليل أو الكعب أملس أو الورق مصقول.','اضغط الرزمة، خشّن الكعب بمنشار بخدوش خفيفة، ولزّق PVA على طبقتين. أو خياطة Overcasting.','خشّن الكعب قبل اللزق وما تستخدمش ورق مصقول تخين في اللصق.'],
['الصفحات مموّجة أو مكرمشة','Cockling · تموّج','متموج مجعد رطوبه انتفخ منفوخ','رطوبة أو لزق مائي كتير أو اتجاه ألياف غلط.','حط ورق نشاف بين الصفحات واضغط تحت تقل أيام وغيّر النشاف.','ألياف موازية للكعب، طبقة لزق رفيعة، وتجفيف تحت ضغط.'],
['الغلاف مقوّس أو ملوي','Warping · تقوّس','متني معووج ملفوف كرتون بيلف','الشد من وش واحد بس، أو ألياف الكرتون عكس الكعب.','لزّق ورقة من الناحية التانية (بطانة) وجففه تحت تقل.','وازن اللزق على الوشّين واظبط اتجاه الألياف.'],
['الكتاب مش بيفتح مفرود','Grain direction · اتجاه الألياف','مش بيقعد بيقفل لوحده ناشف تقيل الفتح','الألياف عمودية على الكعب، أو ورق تخين، أو لزق كتير، أو تدبيس جانبي.','غالباً محتاج إعادة تجليد.','ألياف موازية للكعب وخياطة ملازم (قبطي أو French link).'],
['الخيط سايب والملازم بتتحرك','Kettle stitch · غرزة الربط','مرخي رخو بيتهز خياطة مفكوكه','الخيط ما اتشدش بعد كل ملزمة، أو عقدة الطرف ناقصة.','فك لحد مكان الارتخاء وشد من جديد، واربط kettle stitch عند الطرفين.','شد في اتجاه الخياطة (موازي للورق) بعد كل ملزمة.'],
['الخيط بيقطع الورق','Sewing holes · ثقوب الخياطة','الورق اتشرم الثقب وسع اتقطع عند الخرم','شد عمودي على الورقة، أو خيط رفيع جداً، أو ثقوب كبيرة أو قريبة من الحرف.','قوّي الطية بشريط ورق ياباني وخيّط تاني.','شد موازي للطية، وثقب على قد الإبرة.'],
['كعب الملازم طلع تخين عن الكتاب','Swell · انتفاخ الكعب','كعب عريض سميك منفوخ من الخيط','ملازم كتير رفيعة أو خيط تخين.','دق الكعب بالراحة قبل اللزق.','خيط أرفع أو ورق أكتر في الملزمة.'],
['الصفحات اللي في النص طالعة لبرا','Creep · زحف الملزمة','بارزه مش متساويه هوامش بتقل دبوس الملزمه','سمك الورق بيزق الورقات الداخلية في الملزمة.','قص الحرف الخارجي بعد الطي والخياطة.','قلل ورق الملزمة (4–5 أفرخ) أو عوّض الزحف وأنت بتوزع الصفحات.'],
['ترتيب الصفحات طلع غلط بعد الطي','Imposition · توزيع الصفحات','مقلوبه معكوسه الارقام ملخبطه ضهر وش بوكليت','اختيار قلب الورقة غلط (Long / Short edge) أو ترتيب الرزم.','اطبع ورقة اختبار واحدة واطويها قبل الباقي.','رقّم النموذج بالقلم وجرّب القلب في «البوكليت والملازم».'],
['الوش والضهر مش على بعض','Registration · ضبط التسجيل','مزاح متحرك محاذاه مش مظبوط duplex','سحب الورق في الطابعة أو Fit to page.','اطبع 100% (Actual size) وجرّب ورقة على النور.','نفس الدرج ونفس اتجاه التغذية، وسيب هامش أمان في القص.'],
['الطباعة طلعت أصغر من المقاس','Actual size · المقاس الفعلي','صغيره مقاس غلط fit scale هوامش','الطابعة مختارة Fit أو Shrink.','اختار Actual size أو 100% ومقاس الورق الصح.','قيس مسطرة الاختبار قبل الكمية.'],
['الحبر بيسيح أو بيطبع على الصفحة اللي قبلها','Set-off · انتقال الحبر','يلطخ بيبهت مبلول بقع','حبر لسه ما نشفش أو إعداد نوع ورق غلط.','سيب الورق ينشف مفرود قبل الطي.','اختار نوع الورق الصح في التعريف واطبع دفعات صغيرة.'],
['التونر بيتقشر عند الطي','Toner cracking · تشقق التونر','ليزر بيتكسر خط ابيض في الطيه','طي ورق تخين من غير تعليم، أو عكس الألياف.','مفيش علاج للورقة نفسها.','علّم خط الطي (scoring) قبل ما تطوي، وألياف موازية للطية.'],
['الغلاف اتفصل عن الكتاب','Hinge / Endpapers · المفصلة وورق البطانة','الجلده طارت المفصل اتشق البطانه','ورق البطانة ضعيف أو المفصلة ضيقة أو من غير شاش.','ركّب شاش وبطانة جديدة بعد تنظيف اللزق القديم.','سيب مفصلة كافية وبطانة 120 جم أو أكتر.'],
['كعب الغلاف مش على قد الكتاب','Spine width · عرض الكعب','ضيق واسع مقاس الغلاف غلط','سمك الورق اتحسب تقديري.','عيد طباعة الغلاف بالمقاس المقاس.','قيس رزمة المتن نفسها بعد الضغط، وبعدين ادخل الرقم في «استوديو الغلاف».'],
['القص طلع مشرشر أو مايل','Trimming · التهذيب','حرف مش مستوي مقص كتر','سلاح تلمة أو الرزمة اتحركت أو قطع مرة واحدة بقوة.','أعد قص حرف رفيع بسلاح جديد ومسطرة معدن.','اربط الرزمة بمشابك وقص على مرات خفيفة كتير.']];
function glossary(){
 root.innerHTML=`${style}<h3>قاموس مشاكل التجليد</h3><p>اكتب المشكلة بكلامك، مثلاً: «الكتاب اتقطع من الكعب». دي إرشادات ورش عامة، جرّب على حاجة مش مهمة الأول.</p><div class="lb"><input type="search" data-id="q" placeholder="إيه المشكلة؟" size="40"></div><div data-id="list"></div>`;
 const STOP=new Set('من في على عن مش اللي هو هي ده دي كل بعد قبل مع او لو انا لما الكتاب كتاب عندي بتاع ليه ازاي the a an is are my of on at to it in and or not out when why how book'.split(' '));
 /* نشيل «ال» و«و» من أول الكلمة علشان «الكعب» تلاقي «كعب» */
 const stem=w=>w.replace(/^(وال|بال|ال|و)(?=..)/,'');
 const toks=s=>norm(s).split(/[^\u0621-\u064Aa-z0-9]+/).filter(w=>w.length>1&&!STOP.has(w)).map(stem);
 const en=i=>window.BAC_EN?.[i]||'';
 const index=P.map(p=>({p,head:toks([p[0],p[1],en(p[0]),en(p[1])].join(' ')),body:toks([p[2],p[3],en(p[2]),en(p[3])].join(' '))}));
 const hit=(list,w)=>list.some(t=>t==w||(w.length>2&&t.length>2&&(t.startsWith(w)||w.startsWith(t))));
 function list(){
  const q=toks($('[data-id=q]').value);
  let found=P;
  if(q.length)found=index.map(({p,head,body})=>({p,n:q.reduce((a,w)=>a+(hit(head,w)?3:hit(body,w)?1:0),0)})).filter(x=>x.n).sort((a,b)=>b.n-a.n).slice(0,5).map(x=>x.p);
  $('[data-id=list]').replaceChildren(...(found.length?found.map((p,i)=>{const d=el('details',{className:'lc',open:!!q.length&&!i},el('summary',{},p[0],' — ',p[1]));
    for(const [t,v] of[['السبب',p[3]],['العلاج',p[4]],['الوقاية',p[5]]])d.append(el('p',{},el('b',{textContent:t+': '}),v));return d}):[el('p',{textContent:'مفيش نتيجة. جرّب كلمة تانية زي: كعب، لزق، ورق، خيط، غلاف، طباعة.'})]))}
 $('[data-id=q]').oninput=list;list();return list}

const refresh={books,printers,glossary}[kind]();
return{show:refresh}};
