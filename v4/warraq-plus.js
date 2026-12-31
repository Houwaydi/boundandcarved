/* ورّاق+: غوص جوه المستند، تكبير، تبويبات، «اطلب أداة»، لقطات، ميزان الكعب، قوالب */
(function run(n){const box=document.getElementById('mq');if(!box){if(n<400)setTimeout(run,25,n+1);return}
const $=s=>box.querySelector(s),mk=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e},w=$('#mq-w'),bar=$('#mq-bar');
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v));return true}catch{return null}};
mk('style',{textContent:`#mq{grid-template-rows:auto 1fr auto}#mq nav{grid-row:1/4}#mq-w{background:radial-gradient(#dfe3dd,#c7cdc6);scroll-behavior:smooth}
#mq-st{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:4px 10px;background:#123c38;color:#fff;font-size:13px}#mq-st input{width:220px!important;margin:0}#mq-st input[type=range]{width:150px!important}
.mq-tabs{flex-basis:100%;display:flex;gap:4px}#mq .mq-tabs button.on{background:#123c38;color:#fff}#mq-bar [hidden]{display:none}
#mq-out{position:fixed;inset-block:130px 50px;inset-inline-end:8px;width:200px;overflow:auto;background:#fff;border:1px solid #c5cbc4;border-radius:8px;padding:8px}#mq-out[hidden]{display:none}#mq-out a{display:block;cursor:pointer;padding:3px}
#mq.deep{grid-template-columns:0 1fr}#mq.deep nav{overflow:hidden;padding:0}#mq.deep #mq-bar{position:absolute;inset:0 0 auto;z-index:5;opacity:0;transition:opacity .2s}#mq.deep #mq-bar:hover,#mq.deep #mq-bar:focus-within{opacity:1}#mq.deep #mq-w{grid-row:1/3;padding-top:48px}
@media print{#mq-st,#mq-out{display:none!important}#mq-w>*{zoom:1!important}.mq-pg{background-image:none!important}}`},document.head);
const st=mk('div',{id:'mq-st'},box),out=mk('div',{id:'mq-out',hidden:true},box);
let z=store('bac-warraq-zoom')||1;
const range=mk('input',{type:'range',min:40,max:300,title:'تكبير (Ctrl + عجلة الماوس)',oninput:()=>zoom(range.value/100)},st),pct=mk('span',{},st);
function zoom(v){z=Math.min(3,Math.max(.4,v));window.mqZoom=z;for(const e of w.children)e.style.zoom=z;range.value=z*100;pct.textContent=Math.round(z*100)+'%';store('bac-warraq-zoom',z)}
const sb=(t,f)=>{const b=mk('button',{textContent:t,onclick:f},st);b.onmousedown=e=>e.preventDefault();return b};
sb('املا العرض',()=>{const e=w.firstElementChild;if(e)zoom((w.clientWidth-48)/(e.offsetWidth||800))});
sb('غوص',async()=>{if(box.classList.toggle('deep'))await box.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)box.classList.remove('deep')});
w.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();zoom(z*(e.deltaY<0?1.1:1/1.1))}},{passive:false});
const list=mk('datalist',{id:'mq-cmds'},st),ask=mk('input',{placeholder:'اطلب أداة…  Ctrl+/',onchange:()=>{const b=[...bar.querySelectorAll('button')].find(b=>b.textContent==ask.value);ask.value='';b?.click()}},st);ask.setAttribute('list','mq-cmds');
addEventListener('keydown',e=>{if(!box.hidden&&e.ctrlKey&&e.code=='Slash'){e.preventDefault();ask.focus()}});
const info=mk('span',{},st);
const page=()=>w.querySelector('.mq-pg');
const each=f=>{const it=document.createTreeWalker(page(),4);let t;while(t=it.nextNode())t.data=f(t.data);page().oninput()};
const put=h=>{page().focus();document.execCommand('insertHTML',false,h)};
function measure(){window.mqPages?.(page(),info)}
function outline(){out.textContent='';const h=page()?.querySelectorAll('h1,h2,h3')||[];if(!h.length)out.textContent='اكتب عناوين تظهر هنا.';h.forEach(x=>mk('a',{textContent:x.textContent,onclick:()=>x.scrollIntoView({block:'start'})},out))}
w.addEventListener('input',()=>{measure();if(!out.hidden)outline()});
const T={'خطاب':'<p>التاريخ: </p><p>السيد الأستاذ/ </p><p>تحية طيبة وبعد،</p><p>الموضوع: </p><p><br></p><p>وتفضلوا بقبول وافر الاحترام.</p><p>مقدمه: </p>','سيرة ذاتية':'<h1>الاسم</h1><p>تليفون | بريد | مدينة</p><h2>نبذة</h2><p><br></p><h2>الخبرة</h2><ul><li>الوظيفة، المكان، من–إلى</li></ul><h2>التعليم</h2><p><br></p><h2>المهارات</h2><ul><li><br></li></ul>','فاتورة':'<h1>فاتورة</h1><p>العميل: </p><table><tr><td>الصنف</td><td>العدد</td><td>السعر</td><td>الإجمالي</td></tr>'+'<tr><td><br></td><td></td><td></td><td></td></tr>'.repeat(5)+'</table><p>الإجمالي: </p>','غلاف بحث':'<p style="text-align:center">الجامعة / الكلية</p><p><br></p><h1 style="text-align:center">عنوان البحث</h1><p><br></p><p style="text-align:center">إعداد: </p><p style="text-align:center">إشراف: </p><p style="text-align:center">العام الدراسي: </p>'};
function extras(){const b=(t,f)=>{const e=mk('button',{textContent:t,onclick:f},bar);e.onmousedown=x=>x.preventDefault()};
 const sel=(title,keys,f)=>{const s=mk('select',{onchange:()=>{if(s.value)f(s.value);s.value=''}},bar);for(const k of['',...keys])mk('option',{value:k,textContent:k||title},s)};
 sel('قوالب',Object.keys(T),k=>{if(confirm('القالب هيحل محل المكتوب. تكمل؟')){page().innerHTML=T[k];page().oninput();measure()}});
 sel('رموز',[...'، ؛ ؟ ! … « » ( ) [ ] { } ﴿ ﴾ ـ — – • ◦ ▪ ◆ ◇ ■ □ ● ○ ▲ △ ★ ☆ ✓ ✔ ✗ ☐ ☑ ← → ↑ ↓ ↔ ⇐ ⇒ ⇔ ➤ + − × ÷ = ≠ ≈ ≤ ≥ ± % ‰ √ ∑ ∞ π ° ℃ ½ ⅓ ¼ ¾ ² ³ $ € £ ¥ ﷼ © ® ™ § ¶ № † ☎ ✉ ✂ ✎ ♥ ♦ ♣ ♠ ☀ ☾'.split(' ')],c=>{page().focus();document.execCommand('insertText',false,c)});
 b('تاريخ النهارده',()=>put(new Date().toLocaleDateString('ar-EG',{dateStyle:'long'})));
 b('خط فاصل',()=>put('<hr><p><br></p>'));
 b('فهرس تلقائي',()=>{const h=[...page().querySelectorAll('h1,h2')].map(x=>`<li>${x.textContent.replace(/</g,'&lt;')}</li>`).join('');put('<p><b>المحتويات</b></p><ol>'+h+'</ol>')});
 b('صف جدول +',()=>{const r=getSelection().anchorNode?.parentElement?.closest('.mq-pg tr')||getSelection().anchorNode?.closest?.('.mq-pg tr');if(!r)return alert('حط المؤشر جوه الجدول.');const c=r.cloneNode(true);[...c.cells].forEach(x=>x.innerHTML='<br>');r.after(c);page().oninput()});
 b('شيل التشكيل',()=>each(t=>t.replace(/[\u064B-\u0652\u0670]/g,'')));
 b('أرقام ١٢٣',()=>each(t=>t.replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])));b('أرقام 123',()=>each(t=>t.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))));
 b('الفهرس الجانبي',()=>{out.hidden=!out.hidden;outline()});
 b('احفظ لقطة',()=>{const a=store('bac-warraq-snaps')||[];a.unshift({t:new Date().toLocaleString('ar-EG'),h:page().innerHTML});alert(store('bac-warraq-snaps',a.slice(0,8))?'اتحفظت.':'مفيش مساحة.')});
 sel('آلة الزمن',(store('bac-warraq-snaps')||[]).map(x=>x.t),k=>{const x=(store('bac-warraq-snaps')||[]).find(a=>a.t==k);if(x&&confirm('ترجع للقطة دي؟')){page().innerHTML=x.h;page().oninput();measure()}})}
const TABS=['كتابة','إدراج','صفحة','أدوات'];let tab=0;
const where=e=>{const n=e.tagName=='SELECT'?e.options[0]:e,t=n.firstChild?.ar??n.textContent;return/جدول|صورة|\+ كلام|رموز|تاريخ|فاصل$|فهرس تلقائي|قوالب/.test(t)?1:/A4|16:9|أبيض|هامش|سطر|فاصل صفحة|أرقام الصفحات|يمين ل|شمال ل|الشريحة/.test(t)?2:/بحث|PDF|Word|CSV|تشكيل|أرقام |الجانبي|لقطة|الزمن|اعرض|كلمة/.test(t)?3:0};
function show(){for(const e of bar.children)if(!e.classList.contains('mq-tabs'))e.hidden=+e.dataset.tab!=tab;[...bar.querySelector('.mq-tabs').children].forEach((b,i)=>b.classList.toggle('on',i==tab))}
new MutationObserver(()=>{if(!w.children.length)return;
 if(!bar.querySelector('.mq-tabs')){bar.querySelectorAll('select').forEach(s=>{if(s.options[0]?.value=='.75')s.remove()});if(page()){page().style.zoom=1;extras()}
  for(const e of bar.children)e.dataset.tab=where(e);
  const t=mk('div',{className:'mq-tabs'});TABS.forEach((n,i)=>mk('button',{textContent:n,onclick:()=>{tab=i;show()}},t));bar.prepend(t);
  if(![...bar.children].some(e=>e!=t&&+e.dataset.tab==tab))tab=0;show();
  list.textContent='';bar.querySelectorAll('button').forEach(b=>mk('option',{value:b.textContent},list))}
 if(!page())out.hidden=true;zoom(z);measure()}).observe(w,{childList:true});
})(0);
