/* ورّاق: متن (مستندات) ومشهد (عروض) وميزان (جداول). مستقل عن باقي القوايم */
(function run(n){const home=[...document.querySelectorAll('button')].find(b=>['مساعدة','Help'].includes(b.textContent.trim()));
if(!home){if(n<400)setTimeout(run,25,n+1);return}
const $=s=>box.querySelector(s),mk=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
mk('style',{textContent:`#mq{position:fixed;inset:0;z-index:100001;background:#e9ebe6;color:#17211f;display:grid;grid-template-columns:96px 1fr;grid-template-rows:auto 1fr}
#mq[hidden]{display:none}#mq select,#mq button{width:auto;margin:0}#mq nav button{width:100%}#mq nav{grid-row:1/3;background:#123c38;display:flex;flex-direction:column;gap:6px;padding:10px 6px;color:#fff;text-align:center}
#mq nav b{font-size:22px;margin-bottom:12px}#mq button,#mq select,#mq input{font:inherit;background:#fff;color:#17211f;border:1px solid #c5cbc4;border-radius:5px;padding:5px 9px;transition:background .12s}
#mq button:hover{background:#d8eee8}#mq nav button{background:none;color:#fff;border:0;padding:12px 2px}#mq nav button.on{background:#e8a33d;color:#17211f}
#mq-bar{display:flex;flex-wrap:wrap;gap:5px;padding:8px;background:#fff;border-bottom:1px solid #c5cbc4;align-items:center}#mq-w{overflow:auto;padding:20px}
.mq-pg{background:#fff;margin:auto;box-shadow:0 1px 6px #0003;padding:20mm;outline:0;line-height:1.8}
.mq-pg table{border-collapse:collapse;width:100%}.mq-pg td{border:1px solid #555;padding:4px;min-width:30px}.mq-pg img{max-width:100%}
.mq-sl{width:960px;height:540px;background:#fff;position:relative;margin:auto;box-shadow:0 1px 6px #0003;overflow:hidden;flex:none}
.mq-t{position:absolute;padding:6px;border:1px dashed #9aa;min-width:80px;font-size:28px;outline:0}
#mq table.sh{border-collapse:collapse;background:#fff;}.sh td,.sh th{border:1px solid #c5cbc4;min-width:90px;height:26px;padding:0 5px}.sh th{background:#dfe5df;min-width:36px}
@media print{body>*:not(#mq){display:none!important}#mq{position:static;display:block}#mq nav,#mq-bar{display:none}#mq-w{padding:0;overflow:visible}.mq-pg{box-shadow:none;width:auto!important;min-height:0!important;padding:0}.mq-sl{box-shadow:none;break-after:page;margin:0!important}.mq-t{border:0}}`},document.head);
const page=mk('style',{},document.head),box=mk('div',{id:'mq',hidden:true,dir:'rtl'},document.body);
box.innerHTML='<nav><b>ورّاق</b><button data-m="doc">متن<br><small>مستندات</small></button><button data-m="sl">مشهد<br><small>عروض</small></button><button data-m="sh">ميزان<br><small>جداول</small></button><button data-m="x" style="margin-top:auto">رجوع</button></nav><div id="mq-bar"></div><div id="mq-w"></div>';
let D={doc:'<h1>عنوان المستند</h1><p>ابدأ الكتابة هنا</p>',size:'210,297',slides:[[{x:250,y:220,h:'عنوان العرض'}]],cells:{},fmt:{},nc:12,nr:40,ss:'960,540',th:'#ffffff,#17211f',mar:'20',lh:'1.8',nums:false,zoom:'1',dirs:{doc:'rtl',sl:'rtl',sh:'ltr'}},mode='doc',cur=0,timer;
try{Object.assign(D,JSON.parse(localStorage.getItem('bac-mirqam')))}catch{}
const save=()=>{clearTimeout(timer);timer=setTimeout(()=>{try{localStorage.setItem('bac-mirqam',JSON.stringify(D))}catch{alert('مساحة الحفظ خلصت. نزّل شغلك دلوقتي.')}},400)};
const btn=(t,f,to=$('#mq-bar'))=>{const b=mk('button',{textContent:t,onclick:f},to);b.onmousedown=e=>e.preventDefault();return b};
const pick=(list,f)=>{const s=mk('select',{onchange:()=>{f(s.value);s.selectedIndex=0}},$('#mq-bar'));list.forEach(([v,t])=>mk('option',{value:v,textContent:t},s));return s};
const down=(name,text,type)=>{const a=mk('a',{href:URL.createObjectURL(new Blob(['\ufeff'+text],{type})),download:name});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
const cmd=(c,v)=>{document.execCommand(c,false,v)};
const choose=(list,key)=>{const s=pick(list,()=>{});s.value=D[key];s.onchange=()=>{D[key]=s.value;save();draw()}};
const flip=()=>btn(D.dirs[mode]=='rtl'?'⇆ يمين لشمال':'⇆ شمال ليمين',()=>{D.dirs[mode]=D.dirs[mode]=='rtl'?'ltr':'rtl';save();draw()});
const swap=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]]};
const plain=e=>{e.preventDefault();cmd('insertText',e.clipboardData.getData('text/plain'))};
const image=f=>{const i=mk('input',{type:'file',accept:'image/*',onchange:()=>{const r=new FileReader();r.onload=()=>f(r.result);r.readAsDataURL(i.files[0])}});i.click()};
const format=()=>{btn('عريض',()=>cmd('bold'));btn('مائل',()=>cmd('italic'));btn('تحته خط',()=>cmd('underline'));
 pick([['','الخط'],['Cairo','Cairo'],['Amiri','Amiri'],['Tajawal','Tajawal'],['Lalezar','Lalezar']],v=>cmd('fontName',v));
 pick([['','الحجم'],['2','صغير'],['3','عادي'],['5','كبير'],['7','ضخم']],v=>cmd('fontSize',v));
 mk('input',{type:'color',title:'لون الخط',oninput:e=>cmd('foreColor',e.target.value)},$('#mq-bar'));
 btn('يمين',()=>cmd('justifyRight'));btn('وسط',()=>cmd('justifyCenter'));btn('شمال',()=>cmd('justifyLeft'))};
const V={
doc(w){format();flip();
 btn('تظليل',()=>cmd('hiliteColor','#fff27a'));btn('مسافة +',()=>cmd('indent'));btn('مسافة −',()=>cmd('outdent'));btn('ضبط السطر',()=>cmd('justifyFull'));btn('امسح التنسيق',()=>cmd('removeFormat'));btn('إعادة',()=>cmd('redo'));
 btn('فاصل صفحة',()=>cmd('insertHTML','<hr class="mq-br"><p><br></p>'));
 choose([['10','هامش ضيق'],['20','هامش عادي'],['30','هامش واسع']],'mar');choose([['1.2','سطر مفرد'],['1.8','سطر مريح'],['2.4','سطر مزدوج']],'lh');
 btn(D.nums?'✓ أرقام الصفحات':'أرقام الصفحات',()=>{D.nums=!D.nums;save();draw()});
 btn('بحث واستبدال',()=>{const a=prompt('ابحث عن:');if(!a)return;const b=prompt('استبدله بـ:');if(b===null)return;const it=document.createTreeWalker($('.mq-pg'),4);let t,c=0;while(t=it.nextNode()){const x=t.data.split(a);c+=x.length-1;t.data=x.join(b)}$('.mq-pg').oninput();alert('اتغير '+c)});
 choose([['.75','تكبير 75%'],['1','100%'],['1.25','125%'],['1.5','150%']],'zoom');btn('• قائمة',()=>cmd('insertUnorderedList'));btn('١. ترقيم',()=>cmd('insertOrderedList'));
 pick([['','النمط'],['h1','عنوان'],['h2','عنوان فرعي'],['p','فقرة']],v=>cmd('formatBlock',v));
 btn('جدول',()=>cmd('insertHTML','<table>'+('<tr>'+'<td><br></td>'.repeat(3)+'</tr>').repeat(3)+'</table><p><br></p>'));
 btn('صورة',()=>image(u=>{p.focus();cmd('insertImage',u)}));btn('تراجع',()=>cmd('undo'));
 const s=pick([['210,297','A4'],['148,210','A5'],['297,420','A3'],['216,279','Letter'],['297,210','A4 عرضي'],['105,148','A6'],['176,250','B5'],['216,356','Legal'],['170,240','كتاب 17×24'],['140,200','كتاب 14×20']],v=>{D.size=v;save();draw()});
 s.onchange=()=>{D.size=s.value;save();draw()};s.value=D.size;
 const [W,H]=D.size.split(',');page.textContent=`@page{size:${W}mm ${H}mm;margin:${D.mar}mm;${D.nums?'@bottom-center{content:counter(page)}':''}}.mq-br{break-after:page;border-top:1px dashed #999}@media print{.mq-br{border:0}}`;
 const count=mk('span',{},$('#mq-bar'));
 const p=mk('div',{className:'mq-pg',contentEditable:true,dir:D.dirs.doc,innerHTML:D.doc,onpaste:plain},w);p.style.cssText=`width:${W}mm;min-height:${H}mm;padding:${D.mar}mm;line-height:${D.lh};zoom:${D.zoom||1}`;
 const tally=()=>count.textContent=(window.mqWords?window.mqWords(p):(p.innerText.match(/\S+/g)||[]).length)+' كلمة';tally();
 p.oninput=()=>{D.doc=p.innerHTML;tally();save()};
 btn('PDF / طباعة',()=>print());btn('ملف مكتوب ‏(.doc)',()=>down('matn.doc','<meta charset="utf-8"><body dir="rtl">'+p.innerHTML,'application/msword'))},
sl(w){format();flip();const [SW,SH]=D.ss.split(',').map(Number);let sel;
 choose([['960,540','16:9'],['960,720','4:3'],['1123,794','A4 عرضي'],['794,1123','A4 طولي'],['720,720','مربع'],['540,960','ستوري 9:16']],'ss');
 choose([['#ffffff,#17211f','أبيض'],['#123c38,#ffffff','أخضر غامق'],['#14213d,#fca311','كحلي وذهبي'],['#f6efe2,#4a2c17','ورق قديم'],['#111111,#ffffff','أسود']],'th');
 btn('كرر الشريحة',()=>{D.slides.splice(cur+1,0,structuredClone(D.slides[cur]));cur++;save();draw()});
 btn('قدّم الشريحة',()=>{if(cur>0){swap(D.slides,cur,cur-1);cur--;save();draw()}});btn('أخّر الشريحة',()=>{if(cur<D.slides.length-1){swap(D.slides,cur,cur+1);cur++;save();draw()}});
 const size=d=>{if(!sel)return;sel.s=Math.max(10,(sel.s||28)+d);save();draw()};btn('كبّر العنصر',()=>size(4));btn('صغّر العنصر',()=>size(-4));cur=Math.min(cur,D.slides.length-1);page.textContent=`@page{size:${D.ss.replace(',','px ')}px;margin:0}`;
 btn('+ شريحة',()=>{D.slides.splice(++cur,0,[]);save();draw()});btn('امسح الشريحة',()=>{if(D.slides.length>1){D.slides.splice(cur,1);save();draw()}});
 btn('+ كلام',()=>{D.slides[cur].push({x:100,y:100,h:'اكتب هنا'});save();draw()});
 btn('+ صورة',()=>image(u=>{D.slides[cur].push({x:100,y:100,h:`<img src="${u}" width="360">`});save();draw()}));
 D.slides.forEach((_,i)=>{const b=btn(i+1,()=>{cur=i;draw()});if(i==cur)b.style.background='#e8a33d'});
 const stage=i=>{const s=mk('div',{className:'mq-sl'},w),[bg,fg]=D.th.split(',');s.style.cssText=`width:${SW}px;height:${SH}px;background:${bg};color:${fg};print-color-adjust:exact;margin-bottom:12px`;D.slides[i].forEach(o=>{const t=mk('div',{className:'mq-t',contentEditable:true,innerHTML:o.h,onpaste:plain},s);t.style.cssText=`left:${o.x}px;top:${o.y}px;font-size:${o.s||28}px`;t.dir=D.dirs.sl;t.onfocus=()=>sel=o;
  t.oninput=()=>{o.h=t.innerHTML;save()};
  /* السحب من الإطار، والكتابة من جوه */
  t.onpointerdown=e=>{const r=t.getBoundingClientRect();if(e.clientX-r.left>10&&r.right-e.clientX>10&&e.clientY-r.top>10&&r.bottom-e.clientY>10)return;e.preventDefault();const k=window.mqZoom||1,sx=e.clientX/k-o.x,sy=e.clientY/k-o.y;t.setPointerCapture(e.pointerId);
   t.onpointermove=m=>{o.x=m.clientX/k-sx;o.y=m.clientY/k-sy;t.style.left=o.x+'px';t.style.top=o.y+'px'};t.onpointerup=()=>{t.onpointermove=null;save()}};
  t.onkeydown=e=>{if(e.ctrlKey&&e.key=='Delete'){D.slides[cur].splice(D.slides[cur].indexOf(o),1);save();draw()}}});return s};
 const s=stage(cur);
 btn('اعرض',()=>s.requestFullscreen());
 btn('PDF / طباعة',()=>{w.textContent='';D.slides.forEach((_,i)=>stage(i));onafterprint=()=>{onafterprint=null;draw()};setTimeout(print,100)});
 mk('small',{textContent:'اسحب من الإطار. Ctrl+Delete يمسح العنصر.'},$('#mq-bar'))},
sh(w){page.textContent='@page{size:A4 landscape;margin:10mm}';const C='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0,D.nc),R=D.nr,els={};flip();let at='A1';
 /* المعادلات: أرقام وعمليات وخلايا و SUM AVERAGE MIN MAX COUNT */
 const val=(k,seen=new Set)=>{const s=String(D.cells[k]??'');if(s[0]!='=')return s;if(seen.has(k))return'#دائري';seen=new Set(seen).add(k);
  const num=c=>Number(val(c,seen))||0;
  let x=s.slice(1).toUpperCase().replace(/(SUM|AVERAGE|MIN|MAX|COUNT)\(([A-Z])(\d+):([A-Z])(\d+)\)/g,(_,f,a,b,c,d)=>{const L=[];for(let i=C.indexOf(a);i<=Math.min(C.indexOf(c)<0?C.length-1:C.indexOf(c),C.length-1);i++)for(let j=+b;j<=Math.min(+d,R);j++){const v=val(C[i]+j,seen);if(v!==''&&!isNaN(v))L.push(+v)}
   const t=L.reduce((p,q)=>p+q,0);return '('+{SUM:t,AVERAGE:t/(L.length||1),MIN:L.length?Math.min(...L):0,MAX:L.length?Math.max(...L):0,COUNT:L.length}[f]+')'}).replace(/[A-Z]\d+/g,c=>'('+num(c)+')');
  if(!/^[\d\s.+\-*/()e]+$/.test(x))return'#خطأ';try{const r=Function('return '+x)();return isFinite(r)?+r.toFixed(8):'#خطأ'}catch{return'#خطأ'}};
 const paint=()=>{for(const k in els)if(els[k]!=document.activeElement)els[k].textContent=val(k)};
 const bar=mk('input',{placeholder:'الخلية: اكتب قيمة أو =SUM(A1:A5)',dir:'ltr',style:'flex:1;min-width:220px',oninput:()=>{D.cells[at]=bar.value;paint();save()}},$('#mq-bar'));
 const sty=(k,v)=>{const f=D.fmt[at]||={};f[k]=f[k]==v?'':v;Object.assign(els[at].style,f);save()};
 btn('عريض',()=>sty('fontWeight','700'));btn('وسط',()=>sty('textAlign','center'));
 mk('input',{type:'color',value:'#fff27a',title:'لون الخلية',oninput:e=>{(D.fmt[at]||={}).background=els[at].style.background=e.target.value;save()}},$('#mq-bar'));
 btn('+ صف',()=>{D.nr++;save();draw()});btn('+ عمود',()=>{if(D.nc<26){D.nc++;save();draw()}});
 btn('جمع العمود',()=>{const c=at[0],r=+at.slice(1);if(r>1){D.cells[at]=`=SUM(${c}1:${c}${r-1})`;els[at].blur();paint();save()}});
 btn('PDF / طباعة',()=>print());btn('ملف جدول ‏(.csv)',()=>down('mizan.csv',Array.from({length:R},(_,j)=>[...C].map(c=>'"'+String(val(c+(j+1))).replace(/"/g,'""')+'"').join(',')).join('\n'),'text/csv'));
 const t=mk('table',{className:'sh',dir:D.dirs.sh},w);t.style.direction=D.dirs.sh;t.innerHTML='<tr><th></th>'+[...C].map(c=>`<th>${c}</th>`).join('')+'</tr>';
 for(let j=1;j<=R;j++){const r=mk('tr',{},t);mk('th',{textContent:j},r);for(const c of C){const k=c+j,d=els[k]=mk('td',{contentEditable:true},r);Object.assign(d.style,D.fmt[k]);d.onpaste=plain;
  d.onfocus=()=>{at=k;bar.value=D.cells[k]??'';d.textContent=bar.value};d.oninput=()=>{D.cells[k]=bar.value=d.textContent;save()};d.onblur=paint;
  d.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();els[c+(j+1)]?.focus()}}}}paint()}};
function draw(){$('#mq-bar').textContent='';$('#mq-w').textContent='';box.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.m==mode));V[mode]($('#mq-w'))}
box.querySelector('nav').onclick=e=>{const m=e.target.closest('button')?.dataset.m;if(!m)return;if(m=='x')box.hidden=true;else{mode=m;draw()}};
const open=mk('button',{type:'button',textContent:'ورّاق',onclick:e=>{e.stopPropagation();box.hidden=false;draw()}});open.className=home.className.replace('on','');home.after(open);
})(0);
