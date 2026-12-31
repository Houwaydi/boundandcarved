/* ورّاق: لغة واحدة (تتبدّل في الاتجاهين) وصفحات حقيقية بمقاسها */
(()=>{const lang=()=>document.documentElement.lang=='en';
const MORE={'ورّاق':'Warraq','دفتر':'Daftar','كراسات':'Notebooks','لوحة':'Lawha','أفكار ومهام':'Ideas and tasks','⌨ الاختصارات':'⌨ Shortcuts','رسميات':'Official forms','طلب إجازة':'Leave request','إقرار':'Declaration','تفويض':'Authorization','شكوى':'Complaint','نزّل ملف ‏(.docx)':'Download file (.docx)','فاصل صفحة':'Page break','A4 عرضي':'A4 landscape','أرقام ١٢٣':'Digits ١٢٣','أرقام 123':'Digits 123','كتاب 17×24':'Book 17×24','كتاب 14×20':'Book 14×20','تكبير (Ctrl + عجلة الماوس)':'Zoom (Ctrl + mouse wheel)','لون الخط':'Text color','اطلب أداة…  Ctrl+/':'Find a tool…  Ctrl+/','اكتب عناوين تظهر هنا.':'Headings you write appear here.','العربية / English':'العربية / English'};
const DOC={ar:'<h1>عنوان المستند</h1><p>ابدأ الكتابة هنا</p>',en:'<h1>Document title</h1><p>Start writing here</p>'};
(function run(n){const box=document.getElementById('mq');if(!box||!box.querySelector('#mqs')||!window.mqEN){if(n<400)setTimeout(run,25,n+1);return}
const D=Object.assign(window.mqEN,MORE);
const tr=s=>D[s]||s.replace(/^(\d+) كلمة$/,'$1 words');
const real={};for(const k of['confirm','prompt','alert']){real[k]=window[k].bind(window);window[k]=(m,...a)=>real[k](lang()&&!box.hidden?({'القالب هيحل محل المكتوب. تكمل؟':'The template replaces your text. Continue?','ابحث عن:':'Find:','استبدله بـ:':'Replace with:','اتحفظت.':'Saved.','مفيش مساحة.':'Storage is full.','ترجع للقطة دي؟':'Restore this snapshot?','حط المؤشر جوه الجدول.':'Put the cursor inside the table.'}[m]||String(m).replace(/^اتغير (\d+)$/,'$1 replaced')):m,...a)}
const nav=box.querySelector('nav'),b=document.createElement('button');b.textContent='العربية / English';b.onclick=e=>{e.stopPropagation();document.getElementById('lang')?.click()};nav.lastElementChild.before(b);
const SKIP='[contenteditable],.mq-pg,.mqs-s,table,#mq-out a,.mqs-note';
function apply(){const en=lang();box.dir=en?'ltr':'rtl';
 const w=document.createTreeWalker(box,4);let t;while(t=w.nextNode()){if(t.parentElement.closest(SKIP))continue;if(t.shown!==t.data)t.ar=t.data;const v=en?tr(t.ar):t.ar;t.shown=v;if(v!=t.data){const o=t.parentElement;if(o.tagName=='OPTION'&&!o.hasAttribute('value'))o.value=t.data;t.data=v}}
 for(const a of['title','placeholder'])box.querySelectorAll(`[${a}]`).forEach(e=>{const cur=e.getAttribute(a);if(e['s'+a]!==cur)e['a'+a]=cur;const v=en?tr(e['a'+a]):e['a'+a];e['s'+a]=v;if(v!=cur)e.setAttribute(a,v)});
 const q=[...box.querySelectorAll('#mq-bar select')].find(s=>['قوالب','Templates'].includes(s.options[0]?.textContent));if(q&&en&&!q.hidden)q.hidden=true;
 const p=box.querySelector('#mq-w .mq-pg'),other=DOC[en?'ar':'en'];if(p&&p.innerHTML==other){p.innerHTML=DOC[en?'en':'ar'];p.dir=en?'ltr':'rtl';p.oninput?.()}}
const mo=new MutationObserver(()=>{mo.disconnect();apply();watch()}),watch=()=>mo.observe(box,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','placeholder']});
let was=lang();new MutationObserver(()=>{if(lang()==was)return;was=lang();nav.querySelector('button.on')?.click();apply()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
apply();watch()})(0);
/* صفحات: كل فقرة تعدّي حد الصفحة تنزل للي بعدها، على الشاشة بس */
const sheets=(n,W,H,G,pt,pb)=>{let s='';for(let i=0;i<n;i++)s+=`<g transform="translate(0 ${i*(H+G)})"><rect width="${W}" height="${H}" fill="#fff"/>${window.mqDeco?.(i,n,W,H,pt,pb)||''}</g>`;return'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${n*(H+G)-G}" preserveAspectRatio="none">${s}</svg>`)};
let css;window.mqPages=(p,info)=>{if(!p){info.textContent='';return}css||=document.head.appendChild(document.createElement('style'));css.textContent='';
 const mm=96/25.4,H=parseFloat(p.style.minHeight)*mm,W=parseFloat(p.style.width),PT=parseFloat(p.style.paddingTop),PB=parseFloat(p.style.paddingBottom),M=(PT>=0?PT:20)*mm,B=(PB>=0?PB:20)*mm,G=28,rules=[];
 const paint=()=>css.textContent=`@media screen{${rules.join('')}}`;
 [...p.children].forEach((e,i)=>{let top=e.offsetTop;const h=e.offsetHeight,k=Math.floor(top/(H+G)),start=k*(H+G)+M,end=k*(H+G)+H-B,prev=e.previousElementSibling,pk=prev?.matches('hr.mq-br')?Math.floor(prev.offsetTop/(H+G)):-1;
  let to=null;if(pk>=0&&k<=pk)to=(pk+1)*(H+G)+M;else if(top<start-1)to=start;else if(top+h>end&&h<=H-M-B&&top>start+1)to=(k+1)*(H+G)+M;
  if(to!=null){const n=rules.push('')-1,set=v=>{rules[n]=`.mq-pg>:nth-child(${i+1}){margin-top:${v}px!important}`;paint()};let v=parseFloat(getComputedStyle(e).marginTop)+to-top;set(v);set(v+to-e.offsetTop)}});
 const last=p.lastElementChild,pages=Math.max(1,Math.ceil((last?last.offsetTop+last.offsetHeight+B:H)/(H+G)));
 rules.push(`.mq-pg{min-height:${pages*(H+G)-G}px!important;background:url("${sheets(pages,p.offsetWidth,H,G,PT||0,PB||0)}") top left/100% ${pages*(H+G)-G}px no-repeat,#c7cdc6!important;overflow-wrap:anywhere}.mq-pg[data-fr]::after{bottom:auto!important;height:${H-16*mm}px}`,'.mq-pg table{table-layout:fixed}.mq-pg img{height:auto}');paint();
 const en=lang(),H0=Math.round(H/mm);info.textContent=en?`Page size ${W}×${H0} mm · ${pages} page(s)`:`مقاس الصفحة ${W}×${H0} مم · ${pages} صفحة`};
})();
