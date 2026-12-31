/* ورّاق: مركز جانبي (أدوات Ctrl+K، تصحيح وتشكيل F7، طباعة) */
(function run(n){const box=document.getElementById('mq');if(!box?.querySelector('[data-pro]')){if(n<600)setTimeout(run,50,n+1);return}
const T=(a,e)=>document.documentElement.lang=='en'?e:a,el=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
el('style',{textContent:`#mqh-f{position:fixed;z-index:100006;left:12px;bottom:62px;display:flex;flex-direction:column;gap:6px}
#mq #mqh-f button{width:46px;height:46px;border-radius:50%;border:2px solid #c9a24b;background:#1c2440;color:#f3ead6;font-size:19px;cursor:pointer;box-shadow:0 4px 12px #0005}
#mqh-p{position:fixed;z-index:100007;left:68px;top:0;bottom:0;width:min(340px,calc(100vw - 80px));box-sizing:border-box;background:#f3ead6;color:#1c2440;overflow:auto;padding:14px;box-shadow:6px 0 30px #0006;border-right:4px solid #c9a24b}
#mqh-p h3{margin:6px 0 10px}#mqh-p h4{margin:14px 0 4px}#mq #mqh-p button{margin:3px;padding:7px 10px;border:1px solid #c9a24b;border-radius:7px;background:#fff;color:#1c2440;cursor:pointer}
#mqh-p input:not([type=checkbox]),#mqh-p select{width:100%!important;box-sizing:border-box;margin:3px 0}#mqh-p label{display:flex;gap:8px;align-items:center;margin:6px 0}
.mqh-paper{height:170px;width:120px;margin:8px auto;background:#fff;box-shadow:0 3px 14px #0004;padding:14px;font-size:8px;line-height:2;overflow:hidden;position:relative}
#mqh-pr{display:none}
@media print{#mqh-f,#mqh-p{display:none!important}html.mqh-gray body>*{filter:grayscale(1)}html.mqh-mirror body>*{transform:scaleX(-1)}html.mqh-ink body *{background-color:transparent!important;box-shadow:none!important;text-shadow:none!important}
html.mqh-wm body::after{content:attr(data-wm);position:fixed;top:45%;left:0;right:0;text-align:center;font-size:64px;color:#0002;transform:rotate(-30deg)}
html.mqh-board body>*:not(#mqh-pr){display:none!important}html.mqh-board #mqh-pr{display:block;columns:2}#mqh-pr div{break-inside:avoid;border:1px solid #555;border-radius:5px;padding:8px;margin:0 0 8px;white-space:pre-wrap}#mqh-pr img{max-width:100%}}`},document.head);
/* آخر مكان كتابة في أي قسم */
let target,range;const editable=e=>e&&box.contains(e)&&!e.closest('#mqh-p')&&(e.isContentEditable||e.tagName=='TEXTAREA');
box.addEventListener('focusin',e=>{if(editable(e.target)){target=e.target;target.spellcheck=true}});
document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&target?.contains(s.anchorNode))range=s.getRangeAt(0).cloneRange()});
const back=()=>{if(!target?.isConnected){alert(T('دوس جوه مكان الكتابة الأول.','Click where you want to write first.'));return false}target.focus({preventScroll:true});if(range&&target.contains(range.startContainer)){const s=getSelection();s.removeAllRanges();s.addRange(range)}return true};
const type=t=>{if(back())document.execCommand('insertText',false,t)};
/* التصحيح */
const BASE=Object.fromEntries("الى:إلى او:أو ان:أن اذا:إذا لان:لأن الان:الآن انا:أنا انت:أنت انتم:أنتم اي:أي ايضا:أيضًا اخر:آخر اول:أول اكثر:أكثر اقل:أقل امام:أمام اسبوع:أسبوع اسرة:أسرة اهم:أهم اعلى:أعلى اسفل:أسفل ارجو:أرجو اتقدم:أتقدم احد:أحد اربعة:أربعة اشهر:أشهر اعمال:أعمال اوراق:أوراق اسعار:أسعار اعلان:إعلان ادارة:إدارة اجازة:إجازة اضافة:إضافة انتاج:إنتاج اجراء:إجراء اجراءات:إجراءات اعداد:إعداد ارسال:إرسال امكانية:إمكانية انشاء:إنشاء اسلام:إسلام إسم:اسم إبن:ابن إستمارة:استمارة إمتحان:امتحان إجتماع:اجتماع إستلام:استلام إختبار:اختبار إنتظار:انتظار لاكن:لكن لاكنه:لكنه هاذا:هذا هاذه:هذه ذالك:ذلك كذالك:كذلك هاؤلاء:هؤلاء مسئول:مسؤول مسئولية:مسؤولية شئون:شؤون مدرسه:مدرسة شركه:شركة جامعه:جامعة كليه:كلية مكتبه:مكتبة طباعه:طباعة رساله:رسالة خدمه:خدمة سنه:سنة مده:مدة غايه:غاية اللتى:التي التى:التي الذى:الذي فى:في متى:متى حتي:حتى علي:على الي:إلى مستشفي:مستشفى الأتي:الآتي الاتي:الآتي teh:the adn:and taht:that thier:their recieve:receive recieved:received adress:address seperate:separate definately:definitely occured:occurred untill:until wich:which dont:don't cant:can't wont:won't doesnt:doesn't didnt:didn't isnt:isn't im:I'm i:I becuase:because beacuse:because freind:friend beleive:believe acheive:achieve accross:across agressive:aggressive apparant:apparent begining:beginning calender:calendar collegue:colleague comming:coming commitee:committee concious:conscious enviroment:environment existance:existence familar:familiar finaly:finally foriegn:foreign goverment:government gaurd:guard happend:happened immediatly:immediately independant:independent knowlege:knowledge libary:library neccessary:necessary noticable:noticeable occassion:occasion posession:possession prefered:preferred publically:publicly reccomend:recommend refered:referred religous:religious remeber:remember responsability:responsibility succesful:successful tommorow:tomorrow truely:truly wierd:weird writting:writing youre:you're alot:a\u00a0lot".split(' ').map(x=>x.split(':')).filter(([a,b])=>a!=b));
/* «ان/اي/علي» ممكن تبقى صح، فبتظهر في الفحص بس */
const SOFT=['ان','اي','علي','انشاء','im','wont','cant'];
const dict=()=>({...BASE,...get('bac-warraq-dict',{})});let auto=get('bac-warraq-auto2',true);
const look=(w,d)=>{if(Object.hasOwn(d,w))return d[w];const m=w.match(/^([وف])(.{2,})$/);if(m&&Object.hasOwn(d,m[2])&&!SOFT.includes(m[2]))return m[1]+d[m[2]]};
const correct=e=>{if(!auto||!editable(e))return;const s=getSelection(),n=s.anchorNode;if(!s.isCollapsed||n?.nodeType!=3)return;const at=s.anchorOffset,m=n.data.slice(0,at).match(/([\p{L}\p{M}']+)([\s،؛؟.,!?:]?)$/u);if(!m||SOFT.includes(m[1]))return;const fix=look(m[1],dict());if(!fix)return;
 const r=document.createRange(),from=at-m[0].length;r.setStart(n,from);r.setEnd(n,from+m[1].length);s.removeAllRanges();s.addRange(r);document.execCommand('insertText',false,fix);for(let i=0;i<m[2].length;i++)s.modify?.('move','forward','character')};
box.addEventListener('input',e=>{if(/^insert(Text|CompositionText)$/.test(e.inputType)&&/[\s،؛؟.,!?:]$/.test(e.data||''))correct(e.target)});
box.addEventListener('keydown',e=>{if(e.key=='Enter'&&!e.shiftKey)correct(e.target)},true);
const mistakes=()=>{const p=box.querySelector('.mq-pg'),d=dict(),out=[];if(!p)return out;const it=document.createTreeWalker(p,4);let t;while(t=it.nextNode())for(const m of t.data.matchAll(/[\p{L}\p{M}']+/gu))if(look(m[0],d))out.push({t,i:m.index,w:m[0],f:look(m[0],d)});return out};
/* المركز */
let P;const shut=()=>{P?.remove();P=null};
const open=title=>{shut();P=el('div',{id:'mqh-p',dir:T('rtl','ltr')},box);btn('×',shut,P);el('h3',{textContent:title},P);return P};
const btn=(t,f,to)=>{const b=el('button',{textContent:t,onclick:f},to);b.onmousedown=e=>e.preventDefault();return b};
const tools=()=>{const d=open(T('كل أدوات القسم','All tools')),q=el('input',{placeholder:T('دور على أداة','Search tools')},d),list=el('div',{},d);
 const draw=()=>{list.textContent='';const v=q.value.trim().toLowerCase(),seen=new Set();for(const c of box.querySelectorAll('#mq-bar>button,#mq-bar>select,#mqs:not([hidden]) header>button,#mqs:not([hidden]) aside button')){
  const name=(c.tagName=='SELECT'?c.options[0]?.text:c.textContent).trim();if(!name||c.style.display=='none'||c.closest('#mqs')==null&&box.querySelector('#mqs:not([hidden])')||seen.has(name)||!name.toLowerCase().includes(v))continue;seen.add(name);
  if(c.tagName=='SELECT'){const s=el('select',{},list);for(const o of c.options)s.add(new Option(o.text,o.value));s.onchange=()=>{back();c.value=s.value;c.dispatchEvent(new Event('change',{bubbles:true}));s.selectedIndex=0}}else btn(name,()=>{shut();if(target?.isConnected)back();c.click()},list)}};q.oninput=draw;draw();q.focus()};
const fix=()=>{const d=open(T('تصحيح وتشكيل','Proofing'));
 const c=el('input',{type:'checkbox',checked:auto},el('label',{textContent:T('صحّح وأنا بكتب','Autocorrect as I type')},d));c.onchange=()=>set('bac-warraq-auto2',auto=c.checked);
 el('h4',{textContent:T('التشكيل','Diacritics')},d);for(const h of'\u064E\u064B\u064F\u064C\u0650\u064D\u0652\u0651')btn('ـ'+h,()=>type(h),d).style.fontSize='22px';
 el('h4',{textContent:T('غلطات المستند','Document mistakes')},d);const list=el('div',{},d),draw=()=>{list.textContent='';const m=mistakes();if(!m.length)el('small',{textContent:T('مفيش غلطات من القايمة المعروفة.','No known mistakes found.')},list);
  for(const x of m.slice(0,40))btn(`${x.w} ← ${x.f}`,()=>{const p=box.querySelector('.mq-pg'),r=document.createRange(),s=getSelection();if(!x.t.isConnected)return draw();r.setStart(x.t,x.i);r.setEnd(x.t,x.i+x.w.length);p.focus();s.removeAllRanges();s.addRange(r);document.execCommand('insertText',false,x.f);draw()},list)};draw();
 el('h4',{textContent:T('قاموسي','My dictionary')},d);const a=el('input',{placeholder:T('الكلمة الغلط','Wrong word')},d),b=el('input',{placeholder:T('الصح','Correct word')},d);btn(T('ضيف','Add'),()=>{if(a.value.trim()&&b.value.trim()){set('bac-warraq-dict',{...get('bac-warraq-dict',{}),[a.value.trim()]:b.value.trim()});a.value=b.value='';draw()}},d);
 el('small',{textContent:T('الخط الأحمر من قاموس المتصفح: Shift + كليك يمين للاقتراحات.','Red underlines come from the browser: Shift + right-click for suggestions.')},d)};
const print=()=>{const d=open(T('🖨 غرفة الطباعة','🖨 Print room')),paper=el('div',{className:'mqh-paper',textContent:(box.querySelector('.mq-pg')?.innerText||T('معاينة الشكل','Style preview')).slice(0,300)},d),mark=el('span',{},paper);mark.style.cssText='position:absolute;top:45%;left:0;right:0;text-align:center;font-size:18px;color:#0004;transform:rotate(-30deg)';
 const list=get('bac-warraq-printers',[{name:T('طابعتي','My printer')}]),pick=el('select',{},d),O={};list.forEach((x,i)=>pick.add(new Option(x.name,i)));
 const check=(k,t)=>{O[k]=el('input',{type:'checkbox'},el('label',{textContent:t},d));O[k].onchange=show};
 const show=()=>{paper.style.filter=O.gray.checked?'grayscale(1)':'';paper.style.transform=O.mirror.checked?'scaleX(-1)':'';mark.textContent=wm.value};
 check('gray',T('أبيض وأسود','Black and white'));check('ink',T('توفير حبر (من غير خلفيات)','Save ink (no backgrounds)'));check('mirror',T('معكوس (للطبع الحراري)','Mirrored (heat transfer)'));
 const wm=el('input',{placeholder:T('علامة مائية (مثال: مسودة)','Watermark')},d);wm.oninput=show;
 const load=()=>{const x=list[pick.value]||{};for(const k in O)O[k].checked=!!x[k];wm.value=x.wm||'';show()};pick.onchange=load;load();
 const now=name=>({name,wm:wm.value,...Object.fromEntries(Object.keys(O).map(k=>[k,O[k].checked]))});
 btn(T('احفظ كطابعة جديدة','Save as printer profile'),()=>{const v=prompt(T('اسم الطابعة','Printer name'));if(v?.trim()){list.push(now(v.trim()));set('bac-warraq-printers',list);pick.add(new Option(v.trim(),list.length-1));pick.value=list.length-1}},d);
 btn(T('اطبع','Print'),()=>{const h=document.documentElement,cls=['gray','ink','mirror'].filter(k=>O[k].checked).map(k=>'mqh-'+k);if(wm.value){cls.push('mqh-wm');document.body.dataset.wm=wm.value}
  const scene=box.querySelector('#mqs:not([hidden])');let go=scene&&[...scene.querySelectorAll('button')].find(b=>/^(اطبع الكل|Print all|PDF|اطبع|Print)/.test(b.textContent.trim()));
  if(scene?.querySelector('.mqs-note')){document.getElementById('mqh-pr')?.remove();const pr=el('div',{id:'mqh-pr',dir:'rtl'},document.body);for(const o of get('bac-warraq-board',[]).flat()){const k=el('div',{textContent:o.t},pr);if(o.img)el('img',{src:o.img},k)}cls.push('mqh-board')}
  h.classList.add(...cls);addEventListener('afterprint',()=>h.classList.remove('mqh-gray','mqh-ink','mqh-mirror','mqh-wm','mqh-board'),{once:true});shut();go?go.click():window.print()},d).style.cssText='width:100%;background:#1c2440;color:#f3ead6;font-size:17px';
 el('small',{textContent:T('اختيار الطابعة نفسها وعدد النسخ والوشين من نافذة الطباعة اللي هتفتح.','Pick the device, copies and two-sided in the system dialog.')},d)};
const f=el('div',{id:'mqh-f'},box);for(const[i,t,fn]of[['☰','أدوات Ctrl+K',tools],['✓','تصحيح وتشكيل F7',fix],['🖨','طباعة',print]])btn(i,fn,f).title=t;
addEventListener('keydown',e=>{if(box.hidden)return;if(e.key=='Escape')shut();else if(e.ctrlKey&&e.code=='KeyK'){e.preventDefault();tools()}else if(e.key=='F7'){e.preventDefault();fix()}});
})(0);
