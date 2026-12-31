/* ورّاق: أساسيات صفحة «متن»: اتجاه تلقائي، إعداد الصفحة، ترقيم ورأس وتذييل، مراجع، جداول، تحريك البلوكات، كليك يمين */
(()=>{const en=()=>document.documentElement.lang=='en',T=(a,e)=>en()?e:a;
const el=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
/* عداد الكلمات: كل بلوك وسطر وخانة لوحده */
const seg=window.Intl?.Segmenter&&new Intl.Segmenter('ar',{granularity:'word'});
window.mqWords=root=>{let s='';(function walk(n){if(n.nodeType==3){s+=n.data;return}if(n.classList?.contains('mq-cite'))return;const block=/^(P|DIV|H[1-6]|LI|UL|OL|TABLE|TR|TD|TH|BR|HR|BLOCKQUOTE)$/.test(n.tagName);if(block)s+=' ';n.childNodes.forEach(walk);if(block)s+=' '})(root);
 return seg?[...seg.segment(s)].filter(x=>x.isWordLike).length:(s.match(/[\p{L}\p{N}]+/gu)||[]).length};
(function run(n){const box=document.getElementById('mq');if(!box||!box.querySelector('#mqs')){if(n<400)setTimeout(run,25,n+1);return}
const w=box.querySelector('#mq-w'),bar=box.querySelector('#mq-bar'),page=()=>w.querySelector('.mq-pg'),KEY='bac-warraq-page';
let C;try{C=JSON.parse(localStorage.getItem(KEY))}catch{}
if(!C){let o={};try{o=JSON.parse(localStorage.getItem('bac-mirqam'))||{}}catch{}const m=+o.mar||20;C={m:[m,m,m,m],size:'',num:o.nums?'bc':'',digits:'',start:1,skip:false,head:'',foot:'',dir:''}}
window.mqPageCfg={get:()=>structuredClone(C),set:o=>{C=structuredClone(o);store();apply()}};
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(C))}catch{}};
el('style',{textContent:`.mqp-dlg{position:fixed;z-index:100004;inset:0;background:#0007;display:grid;place-items:center}.mqp-dlg>div{background:#fff;color:#17211f;border-radius:10px;padding:16px;width:min(380px,92vw);max-height:88vh;overflow:auto}
.mqp-dlg label{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:7px 0}.mqp-dlg input,.mqp-dlg select{width:190px!important;margin:0}
.mqp-menu{position:fixed;z-index:100005;background:#fff;color:#17211f;border:1px solid #c5cbc4;border-radius:8px;box-shadow:0 6px 24px #0004;padding:4px;max-height:90vh;overflow:auto;min-width:200px}#mq .mqp-menu button{display:block;width:100%;text-align:start;border:0;background:none;color:#17211f;padding:5px 10px}#mq .mqp-menu button:hover{background:#d8eee8}.mqp-menu hr{margin:3px 0}
#mq .mqp-h{position:fixed;z-index:6;display:flex;flex-direction:column;gap:2px}#mq .mqp-h[hidden]{display:none}#mq .mqp-h button{width:24px;height:24px;padding:0;border-radius:5px;background:#e8a33d;color:#17211f;border:0;cursor:grab;touch-action:none;line-height:1}
#mq .mq-pg :is(h1,h2,h3){text-align:start;direction:inherit}#mq .mq-pg h1{font-size:2em;margin:.6em 0}#mq .mq-pg [dir=rtl]{direction:rtl}#mq .mq-pg [dir=ltr]{direction:ltr}
.mq-pg .mq-cite{cursor:default;color:#123c38;unicode-bidi:isolate}.mq-pg .mqp-drop{outline:2px dashed #e8a33d}
@media print{:root{color-scheme:light!important}html,body{background:#fff!important}#mq{background:#fff!important}.mqp-h,.mqp-menu,.mqp-dlg{display:none!important}#mq .mq-pg{padding:0!important;line-break:auto}#mq #mq-w{background:none!important}#mq .mq-pg[data-fr]{padding:6mm!important}#mq .mq-pg>*{break-inside:avoid}#mq .mq-pg hr.mq-br{border:0;margin:0}}`},document.head);
const pageCss=el('style',{},document.head);
const dims=()=>{const s=[...bar.querySelectorAll('select')].find(x=>x.options[0]?.value=='210,297');return(C.size||s?.value||'210,297').split(',').map(Number)};
const docDir=()=>C.dir||(en()?'ltr':'rtl');
const digits=n=>C.digits=='ar'?String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):String(n);
window.mqPageInfo=()=>{const[W,H]=dims();return{W,H,m:C.m,o:{num:C.num,start:+C.start||1,skip:C.skip,head:C.head,foot:C.foot,rtl:docDir()=='rtl'}}};
/* رأس وتذييل وترقيم: على الشاشة */
window.mqDeco=(i,total,W,H,pt,pb)=>{const x=v=>v.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),mm=96/25.4,text=(X,Y,v,a='middle')=>`<text x="${X}" y="${Y}" text-anchor="${a}" font-family="sans-serif" font-size="13" fill="#555">${x(v)}</text>`;
 let s='';const top=Math.max(14,pt*mm/2+4),bot=H-Math.max(10,pb*mm/2-4),num=C.num&&!(C.skip&&!i)?digits(i+(+C.start||1)):'';
 const at={tc:[W/2,top,'middle'],bc:[W/2,bot,'middle'],bl:[C.m[3]*mm,bot,'start'],br:[W-C.m[1]*mm,bot,'end']};
 const slot={};const put=(k,v)=>{if(v)slot[k]=slot[k]?slot[k]+'  ·  '+v:v};put('tc',C.head);put('bc',C.foot);put(C.num,num);
 for(const k in slot){const[X,Y,a]=at[k];s+=text(X,Y,slot[k],a)}return s};
function css(){const p=page();if(!p||box.dataset.own){pageCss.textContent='';return}const[W,H]=dims(),q=v=>'"'+v.replace(/[\\"]/g,'\\$&').replace(/\n/g,' ')+'"';
 const num=C.num?`counter(page${C.digits=='ar'?',arabic-indic':''})`:'',names={tc:'top-center',bc:'bottom-center',bl:'bottom-left',br:'bottom-right'};
 const rules=first=>Object.entries(names).map(([k,v])=>{const parts=[];if(k=='tc'&&C.head)parts.push(q(C.head));if(k=='bc'&&C.foot)parts.push(q(C.foot));if(C.num==k&&!(first&&C.skip))parts.push(num);return`@${v}{content:${parts.join(' "  ·  " ')||'""'};font:10pt sans-serif;color:#555}`}).join('');
 pageCss.textContent=`@page{size:${W}mm ${H}mm;margin:${C.m.map(v=>v+'mm').join(' ')};${rules(false)}}`+(C.skip?`@page:first{${rules(true)}}`:'')+(+C.start>1?`@media print{html{counter-reset:page ${C.start-1}}}`:'')}
function refresh(){const p=page();if(p)p.dispatchEvent(new Event('input'))}
function apply(){const p=page();css();if(!p)return;const[W,H]=dims();p.style.width=W+'mm';p.style.minHeight=H+'mm';p.style.padding=C.m.map(v=>v+'mm').join(' ');p.dir=docDir();refresh()}
/* اتجاه كل فقرة من أول حرف فيها، إلا لو المستخدم حدده */
const dirOf=s=>{const m=s.match(/[A-Za-z\u00C0-\u024F]|[\u05D0-\u05EA\u0620-\u064A\u066E-\u06D3\u0750-\u077F]/);return m?(m[0]<'\u0590'?'ltr':'rtl'):''};
function autoDir(p){for(const e of p.querySelectorAll('p,h1,h2,h3,li,td,th,div,ul,ol,blockquote')){if(e.dataset.d)continue;const d=dirOf(e.textContent);if(d){if(e.getAttribute('dir')!=d)e.dir=d}else e.removeAttribute('dir')}}
/* مراجع: الرقم حسب ترتيب الظهور، والقايمة في آخر المستند */
function refs(p){const cites=[...p.querySelectorAll('sup.mq-cite')],list=[];for(const c of cites){let i=list.indexOf(c.dataset.t);if(i<0)i=list.push(c.dataset.t)-1;const t=`[${i+1}]`;if(c.textContent!=t)c.textContent=t;c.contentEditable=false}
 const old=[...p.querySelectorAll('.mq-ref')],title=docDir()=='rtl'?'المراجع':'References',want=list.length?[title,...list.map((t,i)=>`[${i+1}] ${t}`)]:[];
 const tail=[...p.children].slice(-want.length);if(old.length==want.length&&want.every((t,i)=>tail[i]==old[i]&&old[i].textContent==t))return;
 old.forEach(e=>e.remove());want.forEach((t,i)=>el(i?'p':'h2',{className:'mq-ref',textContent:t,contentEditable:'false'},p))}
/* تراجع خاص بتعديلاتنا */
let stack=[];window.mqClearUndo=()=>stack=[];
const snap=()=>{const p=page();if(p){stack.push(p.innerHTML);if(stack.length>50)stack.shift()}};
const back=()=>{const p=page();if(!p||!stack.length)return false;p.innerHTML=stack.pop();refresh();return true};
const op=f=>{snap();f();refresh()};
w.addEventListener('input',e=>{const p=page();if(!p||!p.contains(e.target))return;if(e.isTrusted)stack=[];autoDir(p);refs(p)},true);
addEventListener('keydown',e=>{if(box.hidden||box.dataset.own||!e.ctrlKey||e.shiftKey||e.code!='KeyZ')return;if(back()){e.preventDefault();e.stopPropagation()}},true);
bar.addEventListener('click',e=>{if(['تراجع','Undo'].includes(e.target.textContent)&&back())e.stopPropagation()},true);
/* مكان المؤشر */
let range=null;document.addEventListener('selectionchange',()=>{const s=getSelection(),p=page();if(p&&s.rangeCount&&p.contains(s.anchorNode))range=s.getRangeAt(0).cloneRange()});
const node=()=>{const p=page();let n=range?.startContainer;if(!p||!n||!p.contains(n))return null;return n.nodeType==1?n:n.parentElement};
const near=sel=>{const n=node()?.closest(sel);return n&&n!=page()&&page().contains(n)?n:null};
const block=()=>near('p,h1,h2,h3,li,td,th,div:not(.mq-pg),blockquote');
const paraDir=d=>{const b=block();if(!b)return alert(T('حط المؤشر جوه الفقرة الأول.','Click inside a paragraph first.'));op(()=>{if(d){b.dir=d;b.dataset.d=1}else delete b.dataset.d;b.style.textAlign=''})};
const align=a=>{const b=block();if(b)op(()=>b.style.textAlign=a)};
/* الجداول */
function table(act){const c=near('td,th');if(act=='new'){const p=page();p.focus();if(range){getSelection().removeAllRanges();getSelection().addRange(range)}document.execCommand('insertHTML',false,'<table>'+('<tr>'+'<td><br></td>'.repeat(3)+'</tr>').repeat(3)+'</table><p><br></p>');return}
 if(!c)return alert(T('حط المؤشر جوه خانة في الجدول.','Click inside a table cell first.'));const t=c.closest('table'),r=c.parentElement,i=c.cellIndex,rtl=getComputedStyle(t).direction=='rtl';
 op(()=>{if(act=='rtl'||act=='ltr'){t.dir=act;t.dataset.d=1}
  else if(act=='colR'||act=='colL'){const before=(act=='colR')==rtl;for(const row of t.rows){const x=row.cells[Math.min(i,row.cells.length-1)],d=document.createElement('td');d.innerHTML='<br>';before?x.before(d):x.after(d)}}
  else if(act=='rowU'||act=='rowD'){const x=r.cloneNode(true);for(const d of x.cells)d.innerHTML='<br>';act=='rowU'?r.before(x):r.after(x)}
  else if(act=='delR')t.rows.length>1?r.remove():t.remove();
  else if(act=='delC'){if(r.cells.length>1)for(const row of[...t.rows])row.cells[i]?.remove();else t.remove()}})}
const TABLE=()=>[['new',T('جدول جديد','New table')],['rtl',T('اتجاه الجدول: من اليمين','Table: right to left')],['ltr',T('اتجاه الجدول: من الشمال','Table: left to right')],['colR',T('عمود جديد على اليمين','Insert column right')],['colL',T('عمود جديد على الشمال','Insert column left')],['rowU',T('صف جديد فوق','Insert row above')],['rowD',T('صف جديد تحت','Insert row below')],['delC',T('امسح العمود','Delete column')],['delR',T('امسح الصف','Delete row')]];
/* نوافذ */
function dialog(title,build,ok){const d=el('div',{className:'mqp-dlg',dir:en()?'ltr':'rtl'},box),f=el('div',{},d);el('b',{textContent:title},f);
 const field=(label,value,type='text',opts)=>{const l=el('label',{textContent:label},f),i=el(opts?'select':'input',{},l);if(opts)for(const[v,t]of opts)el('option',{value:v,textContent:t},i);else i.type=type;if(type=='checkbox')i.checked=value;else i.value=value;return i};
 const done=build(field),close=()=>d.remove();el('button',{textContent:T('تمام','OK'),onclick:()=>{ok(done);close()}},f);el('button',{textContent:T('إلغاء','Cancel'),onclick:close},f);
 d.onkeydown=e=>{e.stopPropagation();if(e.key=='Escape')close()};f.querySelector('input,select')?.focus()}
const setup=()=>dialog(T('إعداد الصفحة','Page setup'),F=>({
 t:F(T('هامش فوق (مم)','Top margin (mm)'),C.m[0],'number'),b:F(T('هامش تحت (مم)','Bottom margin (mm)'),C.m[2],'number'),r:F(T('هامش يمين (مم)','Right margin (mm)'),C.m[1],'number'),l:F(T('هامش شمال (مم)','Left margin (mm)'),C.m[3],'number'),
 w:F(T('عرض مخصص (مم)','Custom width (mm)'),C.size.split(',')[0]||'','number'),h:F(T('ارتفاع مخصص (مم)','Custom height (mm)'),C.size.split(',')[1]||'','number'),
 num:F(T('مكان رقم الصفحة','Page number position'),C.num,'text',[['',T('من غير ترقيم','No numbers')],['bc',T('تحت في النص','Bottom center')],['br',T('تحت يمين','Bottom right')],['bl',T('تحت شمال','Bottom left')],['tc',T('فوق في النص','Top center')]]),
 digits:F(T('شكل الأرقام','Digits'),C.digits,'text',[['','1 2 3'],['ar','١ ٢ ٣']]),start:F(T('ابدأ الترقيم من','Start at'),C.start,'number'),skip:F(T('من غير رقم في أول صفحة','No number on first page'),C.skip,'checkbox'),
 head:F(T('رأس الصفحة','Header'),C.head),foot:F(T('تذييل الصفحة','Footer'),C.foot)}),
 f=>{const mm=(i,d)=>{const v=parseFloat(i.value);return isFinite(v)?Math.max(0,Math.min(60,v)):d};C.m=[mm(f.t,20),mm(f.r,20),mm(f.b,20),mm(f.l,20)];
  const W=+f.w.value,H=+f.h.value;C.size=W>=50&&H>=50?`${Math.min(1200,W)},${Math.min(1200,H)}`:'';C.num=f.num.value;C.digits=f.digits.value;C.start=Math.max(1,Math.round(+f.start.value)||1);C.skip=f.skip.checked;C.head=f.head.value.trim();C.foot=f.foot.value.trim();store();apply()});
function reference(){const p=page();if(!p)return;const r=range?.cloneRange();if(!r||!p.contains(r.startContainer)||node()?.closest('.mq-ref'))return alert(T('حط المؤشر في المكان اللي عايز رقم المرجع فيه.','Put the cursor where the citation should go.'));
 const used=[...new Set([...p.querySelectorAll('sup.mq-cite')].map(c=>c.dataset.t))];
 dialog(T('مرجع','Reference'),F=>({old:used.length?F(T('مرجع موجود','Existing'),'','text',[['',T('مرجع جديد','New reference')],...used.map(t=>[t,t.slice(0,50)])]):null,a:F(T('المؤلف','Author'),''),t:F(T('العنوان','Title'),''),y:F(T('السنة','Year'),''),s:F(T('الناشر أو الرابط','Publisher or link'),'')}),
  f=>{const text=f.old?.value||[f.a,f.t,f.y,f.s].map(i=>i.value.trim()).filter(Boolean).join(T('، ',', '));if(!text)return;op(()=>{const c=el('sup',{className:'mq-cite',contentEditable:'false',textContent:'[1]'});c.dataset.t=text;r.collapse(false);r.insertNode(c);r.setStartAfter(c);r.collapse(true);getSelection().removeAllRanges();getSelection().addRange(r)})})}
/* الأدوات في الشريط */
function tools(){const p=page();if(!p||box.dataset.own||bar.querySelector('[data-p]'))return;
 for(const e of[...bar.children]){const first=e.tagName=='SELECT'?e.options[0]?.value:'';if(e.tagName=='BUTTON'&&/^⇆|أرقام الصفحات|Page numbers|^جدول$|^Table$|^صف جدول|^\+ Table row/.test(e.textContent)||first=='10')e.remove()}
 const tab=[...bar.querySelectorAll('.mq-tabs button')].findIndex(b=>b.classList.contains('on'));
 const add=(e,t)=>{e.dataset.p=1;e.dataset.tab=t;e.hidden=t!=tab;return e};
 const btn=(label,t,f)=>{const b=add(el('button',{textContent:label,onclick:f},bar),t);b.onmousedown=e=>e.preventDefault();const list=box.querySelector('#mq-cmds');if(list&&![...list.options].some(o=>o.value==label))el('option',{value:label},list)};
 const sel=(title,list,t,f)=>{const s=add(el('select',{},bar),t);el('option',{value:'-',textContent:title},s);for(const[v,l]of list)el('option',{value:v,textContent:l},s);s.onchange=()=>{const v=s.value;s.value='-';f(v)}};
 sel(T('اتجاه الفقرة','Paragraph direction'),[['rtl',T('من اليمين','Right to left')],['ltr',T('من الشمال','Left to right')],['',T('تلقائي','Automatic')]],0,paraDir);
 sel(T('الجدول','Table'),TABLE(),1,table);btn(T('+ مرجع','+ Reference'),1,reference);
 btn(T('إعداد الصفحة','Page setup'),2,setup);btn(T('⇆ اتجاه المستند','⇆ Document direction'),2,()=>{C.dir=docDir()=='rtl'?'ltr':'rtl';store();apply()});
 const s=[...bar.querySelectorAll('select')].find(x=>x.options[0]?.value=='210,297');if(s&&!s.dataset.hooked){s.dataset.hooked=1;s.addEventListener('change',()=>{C.size='';store()})}}
/* كليك يمين */
let menu;const shut=()=>{menu?.remove();menu=null};
w.addEventListener('contextmenu',e=>{const p=page();if(!p||!p.contains(e.target)||e.shiftKey)return;e.preventDefault();shut();
 if(!range||range.collapsed){const r=document.caretRangeFromPoint?.(e.clientX,e.clientY);if(r){getSelection().removeAllRanges();getSelection().addRange(r);range=r}}
 menu=el('div',{className:'mqp-menu',dir:en()?'ltr':'rtl'},box);const item=(t,f)=>{const b=el('button',{textContent:t,onclick:()=>{shut();f()}},menu);b.onmousedown=x=>x.preventDefault()},line=()=>el('hr',{},menu),cmd=c=>()=>document.execCommand(c);
 item(T('قص','Cut'),cmd('cut'));item(T('نسخ','Copy'),cmd('copy'));item(T('عريض','Bold'),cmd('bold'));line();
 item(T('الفقرة من اليمين','Paragraph right to left'),()=>paraDir('rtl'));item(T('الفقرة من الشمال','Paragraph left to right'),()=>paraDir('ltr'));
 item(T('محاذاة يمين','Align right'),()=>align('right'));item(T('توسيط','Center'),()=>align('center'));item(T('محاذاة شمال','Align left'),()=>align('left'));line();
 if(near('td,th'))for(const[v,t]of TABLE().slice(1))item(t,()=>table(v));else item(T('جدول جديد','New table'),()=>table('new'));line();
 item(T('+ مرجع','+ Reference'),reference);item(T('إعداد الصفحة','Page setup'),setup);el('small',{textContent:T('Shift + كليك يمين: قايمة المتصفح (ولصق)','Shift + right-click: browser menu (and paste)')},menu);
 menu.style.left=Math.min(e.clientX,innerWidth-menu.offsetWidth-6)+'px';menu.style.top=Math.max(6,Math.min(e.clientY,innerHeight-menu.offsetHeight-6))+'px'});
addEventListener('pointerdown',e=>{if(menu&&!menu.contains(e.target))shut()},true);addEventListener('keydown',e=>{if(e.key=='Escape')shut()});
/* تحريك العنوان أو أي بلوك */
const H=el('div',{className:'mqp-h',hidden:true},box),grip=el('button',{textContent:'⠿'},H),move=el('button',{textContent:'✥'},H);let target=null,busy=false;
const place=()=>{if(!target?.isConnected){H.hidden=true;return}grip.title=T('اسحب لترتيب الفقرة','Drag to reorder');move.title=T('اسحب لتحريك المكان. دبل كليك يرجعه.','Drag to position. Double-click to reset.');
 const r=target.getBoundingClientRect(),p=page().getBoundingClientRect(),rtl=docDir()=='rtl';H.hidden=r.top<w.getBoundingClientRect().top-4||r.top>w.getBoundingClientRect().bottom-40;H.style.top=r.top+'px';H.style.left=(rtl?Math.min(p.right+4,innerWidth-28):Math.max(p.left-28,0))+'px'};
w.addEventListener('pointermove',e=>{const p=page();if(busy||!p||box.dataset.own||!p.contains(e.target)||e.target==p)return;let b=e.target;while(b.parentElement!=p)b=b.parentElement;if(b.classList.contains('mq-ref'))return;target=b;place()});
w.addEventListener('scroll',()=>H.hidden=true);
const drag=(h,onMove,onUp)=>h.onpointerdown=e=>{if(!target)return;e.preventDefault();busy=true;const start={x:e.clientX,y:e.clientY};let first=true;h.setPointerCapture(e.pointerId);
 h.onpointermove=m=>{if(first){if(Math.hypot(m.clientX-start.x,m.clientY-start.y)<4)return;snap();first=false;onMove.begin?.()}onMove(m,start)};
 h.onpointerup=h.onpointercancel=m=>{h.onpointermove=h.onpointerup=h.onpointercancel=null;busy=false;if(!first){onUp?.(m);refresh();place()}}};
let base,drop;
const pos=(m,s)=>{const z=window.mqZoom||1,dx=(m.clientX-s.x)/z,dy=(m.clientY-s.y)/z;let x=base.x+dx;if(Math.abs(x)<6)x=0;target.style.position=x?'relative':'';target.style.left=x?Math.round(x)+'px':'';const y=Math.max(0,base.y+dy);target.style.marginTop=Math.round(y)+'px';place()};
pos.begin=()=>{base={x:parseFloat(target.style.left)||0,y:parseFloat(getComputedStyle(target).marginTop)||0}};
drag(move,pos);move.ondblclick=()=>{if(target)op(()=>{target.style.position=target.style.left=target.style.marginTop=''})};
const order=m=>{const p=page();drop?.el.classList.remove('mqp-drop');drop=null;for(const c of p.children){if(c==target||c.classList.contains('mq-ref'))continue;const r=c.getBoundingClientRect();if(m.clientY>=r.top&&m.clientY<=r.bottom){drop={el:c,after:m.clientY>r.top+r.height/2};c.classList.add('mqp-drop')}}};
drag(grip,order,()=>{if(drop){drop.el.classList.remove('mqp-drop');if(!drop.el.getAttribute('class'))drop.el.removeAttribute('class');drop.after?drop.el.after(target):drop.el.before(target);drop=null}});
/* كل ما «متن» يترسم */
let last;const tick=()=>{const p=page();if(!p||box.dataset.own){css();H.hidden=true;return}tools();if(p!=last){last=p;stack=[];apply()}};
new MutationObserver(tick).observe(w,{childList:true});new MutationObserver(tick).observe(box,{attributes:true,attributeFilter:['data-own','hidden']});tick();
})(0)})();
