/* ورّاق: تظليل، تشكيل، حجم بالنقطة، بحث واستبدال، ديباجة، زووم وحركة */
(function run(n){const box=document.getElementById('mq'),bar=box?.querySelector('#mq-bar'),w=box?.querySelector('#mq-w');if(!bar?.querySelector('[data-fix]')){if(n<600)setTimeout(run,50,n+1);return}
const T=(a,e)=>document.documentElement.lang=='en'?e:a,page=()=>w.querySelector('.mq-pg');
const el=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
el('style',{textContent:`#mq nav{background:#1c2440!important}#mq nav button.on{background:#c9a24b!important;color:#1c2440!important}#mq .mq-tabs button.on{background:#1c2440!important;color:#fff!important}#mq-w{background:#e9e3d5!important}
.mqx{position:fixed;z-index:100004;top:130px;inset-inline-end:16px;width:min(330px,92vw);max-height:70vh;overflow:auto;background:#fff;color:#17211f;border:1px solid #c5cbc4;border-radius:10px;box-shadow:0 8px 28px #0004;padding:12px}
.mqx button{margin:3px;min-width:34px;min-height:34px;border:1px solid #c5cbc4;border-radius:6px;background:#fff;color:#17211f;cursor:pointer}.mqx input,.mqx select,.mqx textarea{width:100%!important;box-sizing:border-box;margin:4px 0}
#mqz{position:fixed;z-index:100001;bottom:56px;inset-inline-end:14px;display:flex;gap:4px;background:#fff;border:1px solid #c5cbc4;border-radius:8px;padding:3px}#mqz[hidden]{display:none}#mqz button{border:0;background:none;color:#17211f;min-width:32px;cursor:pointer}
@media print{.mqx,#mqz{display:none!important}}`},document.head);
let range;document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&page()?.contains(s.anchorNode))range=s.getRangeAt(0).cloneRange()});
const sel=()=>{const p=page();p.focus({preventScroll:true});if(range&&p.contains(range.startContainer)){const s=getSelection();s.removeAllRanges();s.addRange(range)}};
const changed=()=>page()?.dispatchEvent(new Event('input',{bubbles:true}));
let pan;const shut=()=>{pan?.remove();pan=null};
const panel=title=>{shut();pan=el('div',{className:'mqx',dir:T('rtl','ltr')},box);el('button',{textContent:'×',onclick:shut},pan);el('b',{textContent:title},pan);el('div',{},pan);return pan};
const btn=(t,f,to)=>{const b=el('button',{textContent:t,onclick:f},to);b.onmousedown=e=>e.preventDefault();return b};
addEventListener('keydown',e=>{if(e.key=='Escape')shut();if(!box.hidden&&page()&&e.ctrlKey&&e.code=='KeyH'){e.preventDefault();find()}});
const marker=()=>{const d=panel(T('تظليل','Highlight'));for(const c of['#fff27a','#b9f6ca','#b3e5fc','#ffcdd2','#e1bee7','#ffe0b2','transparent'])btn(c=='transparent'?'⌀':' ',()=>{sel();document.execCommand('hiliteColor',false,c);changed()},d).style.background=c=='transparent'?'#fff':c};
const harakat=()=>{const d=panel(T('التشكيل: حط المؤشر بعد الحرف','Diacritics: cursor after letter'));for(const c of'\u064E\u064B\u064F\u064C\u0650\u064D\u0652\u0651\u0670\u0640')btn('ـ'+(c=='\u0640'?'':c),()=>{sel();document.execCommand('insertText',false,c)},d).style.fontSize='22px'};
const size=()=>{const d=panel(T('حجم الخط (نقطة): حدد الكلام','Font size (pt): select text')),apply=v=>{v=Math.max(6,Math.min(150,+v||14));sel();document.execCommand('fontSize',false,'7');page().querySelectorAll('font[size="7"]').forEach(f=>{f.removeAttribute('size');f.style.fontSize=v+'pt'});changed()};
 for(const v of[10,12,14,16,18,22,28,36,48,72])btn(v,()=>apply(v),d);el('input',{type:'number',placeholder:T('رقم تاني ثم Enter','Other, then Enter'),onkeydown:e=>{if(e.key=='Enter'){e.preventDefault();apply(e.target.value)}}},d)};
/* بحث يتجاهل التشكيل */
const clean=s=>s.replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').toLowerCase();
const hits=q=>{const out=[],it=document.createTreeWalker(page(),4);let t;q=clean(q);if(!q)return out;while(t=it.nextNode()){if(t.parentElement.closest('[contenteditable=false]'))continue;let s='';const map=[];[...t.data.split('')].forEach((c,i)=>{const k=clean(c);if(k){s+=k;map.push(i)}});
 for(let i=s.indexOf(q);i>=0;i=s.indexOf(q,i+q.length)){let end=map[i+q.length-1]+1;while(/[\u064B-\u0652\u0670\u0640]/.test(t.data[end]||''))end++;const r=document.createRange();r.setStart(t,map[i]);r.setEnd(t,end);out.push(r)}}return out};
const find=()=>{const d=panel(T('بحث واستبدال','Find and replace')),q=el('input',{placeholder:T('ابحث عن','Find')},d),r=el('input',{placeholder:T('استبدله بـ','Replace with')},d),info=el('small',{},d);let i=-1;
 const show=r2=>{const s=getSelection();page().focus({preventScroll:true});s.removeAllRanges();s.addRange(r2);r2.startContainer.parentElement.scrollIntoView({block:'center'})};
 const next=()=>{const h=hits(q.value);i=h.length?(i+1)%h.length:-1;info.textContent=h.length?`${i+1} / ${h.length}`:T('مفيش نتايج','No results');if(h.length)show(h[i])};
 el('br',{},d);btn(T('التالي','Next'),next,d);btn(T('استبدل','Replace'),()=>{const h=hits(q.value);if(i<0||!h[i])return next();show(h[i]);document.execCommand('insertText',false,r.value);i--;changed();next()},d);
 btn(T('استبدل الكل','Replace all'),()=>{const h=hits(q.value);for(const x of h.reverse()){show(x);document.execCommand('insertText',false,r.value)}info.textContent=T(`اتبدل ${h.length}`,`Replaced ${h.length}`);changed()},d);q.oninput=()=>i=-1;q.focus()};
/* ديباجة خطاب رسمي */
const KINDS={'طلب':['أتقدم لسيادتكم بطلبي هذا، راجيًا التكرم بالموافقة على','وكلي أمل في الموافقة.'],'شكوى':['أتقدم لسيادتكم بشكواي هذه، وموضوعها','راجيًا التكرم بفحصها واتخاذ اللازم.'],'خطاب':['بالإشارة إلى الموضوع عاليه، نتشرف بإفادة سيادتكم بأن','برجاء التكرم بالعلم والإحاطة.'],'دعوة':['يسعدنا ويشرفنا دعوة سيادتكم لحضور','وحضوركم يسعدنا ويزيدنا شرفًا.'],'شكر':['يطيب لنا أن نتقدم لسيادتكم بخالص الشكر على','مع تمنياتنا بدوام التوفيق.']};
const preamble=()=>{const d=panel(T('ديباجة خطاب رسمي','Formal letter'));const k=el('select',{},d);for(const x in KINDS)k.add(new Option(x,x));
 const [to,org,sub,body,name]=['المرسل إليه (مثال: مدير المدرسة)','الجهة','الموضوع','التفاصيل','اسم مقدم الخطاب'].map((p,i)=>el(i==3?'textarea':'input',{placeholder:p},d));
 btn(T('أضفها للمستند','Insert'),()=>{const h=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),v=(i,f='..........')=>h(i.value.trim()||f),[a,z]=KINDS[k.value];
  const P=(t,s='')=>`<p style="${s}">${t}</p>`,c='text-align:center;',b='font-weight:700;';
  page().insertAdjacentHTML('beforeend',P('بسم الله الرحمن الرحيم',c+b+"font-family:'Amiri',serif;font-size:1.5em")+P('تحريرًا في: '+new Date().toLocaleDateString('ar-EG'),'text-align:end')+P('السيد الأستاذ/ '+v(to),b)+P(v(org,'')||'&nbsp;',b)+P('تحية طيبة وبعد،',b)+P('الموضوع: '+v(sub),c+b+'text-decoration:underline')+P(a+' '+v(body))+P(z)+P('وتفضلوا بقبول فائق الاحترام والتقدير،',c)+P('مقدمه لسيادتكم/ '+v(name)+'<br>التوقيع: ..........','text-align:end')+'<p><br></p>');changed();page().lastElementChild.scrollIntoView({block:'nearest'});shut()},d)};
const add=()=>{if(!page()||bar.querySelector('[data-pro]'))return;const on=[...bar.querySelectorAll('.mq-tabs button')].findIndex(b=>b.classList.contains('on'));
 for(const[t,tab,f]of[[T('🖍 تظليل ألوان','🖍 Highlight'),0,marker],[T('تشكيل','Diacritics'),0,harakat],[T('حجم بالنقطة','Point size'),0,size],[T('بحث (Ctrl+H)','Find (Ctrl+H)'),0,find],[T('ديباجة','Formal letter'),1,preamble]]){const b=btn(t,f,bar);b.dataset.pro=1;b.dataset.tab=tab;b.hidden=tab!=on}};
add();new MutationObserver(add).observe(bar,{childList:true});
/* زووم «ميزان» + تحريك بعجلة الماوس المدوسة في أي قسم */
let z=1;const sheet=()=>box.querySelector('#mqs:not([hidden]) .mqs-t'),zb=el('div',{id:'mqz',hidden:true,dir:'ltr'},box);
const scene=()=>box.querySelector('#mqs:not([hidden]) .mqs-s')&&box.querySelector('#mqs main .mqs-e, #mqs main .mqs-s');
const zoom=v=>{if(!sheet()&&scene()){window.mqZ=Math.max(.4,Math.min(3,v));window.mqScene?.();label.textContent=Math.round(window.mqZ*100)+'%';return}z=Math.max(.4,Math.min(2.5,v));const t=sheet();if(t)t.style.zoom=z;label.textContent=Math.round(z*100)+'%'};
const cur=()=>sheet()?z:window.mqZ||1;btn('−',()=>zoom(cur()-.1),zb);const label=btn('100%',()=>zoom(1),zb);btn('+',()=>zoom(cur()+.1),zb);
setInterval(()=>{const t=sheet();zb.hidden=!(t||scene())||box.hidden;label.textContent=Math.round(cur()*100)+'%';if(t&&+(t.style.zoom||1)!=z)t.style.zoom=z},300);
box.addEventListener('wheel',e=>{if(e.ctrlKey&&sheet()?.parentElement.contains(e.target)){e.preventDefault();zoom(z+(e.deltaY<0?.1:-.1))}},{passive:false});
box.addEventListener('pointerdown',e=>{if(e.button!=1)return;let s=e.target;while(s&&s!=box&&!(/auto|scroll/.test(getComputedStyle(s).overflow)&&(s.scrollHeight>s.clientHeight||s.scrollWidth>s.clientWidth)))s=s.parentElement;if(!s||s==box)return;e.preventDefault();
 let x=e.clientX,y=e.clientY;const move=m=>{s.scrollBy(x-m.clientX,y-m.clientY);x=m.clientX;y=m.clientY},up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up)};addEventListener('pointermove',move);addEventListener('pointerup',up)},true);
})(0);
