/* ورّاق: اختيار مقاس الجدول، سحب الأعمدة، برواز، صور، تثبيت مكان الصفحة */
(function run(n){const box=document.getElementById('mq'),bar=box?.querySelector('#mq-bar'),w=box?.querySelector('#mq-w');
if(!bar||!w||!bar.querySelector('[data-p]')&&n<600){setTimeout(run,50,n+1);return}
const T=(a,e)=>document.documentElement.lang=='en'?e:a,page=()=>w.querySelector('.mq-pg');
const el=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
const changed=()=>page()?.dispatchEvent(new Event('input',{bubbles:true}));
el('style',{textContent:`.mqf{position:fixed;z-index:100006;background:#fff;color:#17211f;border:1px solid #c5cbc4;border-radius:10px;box-shadow:0 8px 28px #0004;padding:10px;font-size:14px}
.mqf .g{display:grid;grid-template-columns:repeat(10,22px);gap:3px;direction:inherit}.mqf .g i{height:22px;border:1px solid #b9c1ba;border-radius:3px;cursor:pointer}.mqf .g i.on{background:#e8a33d;border-color:#a86f1c}
.mqf label{display:flex;gap:6px;align-items:center;justify-content:space-between;margin:5px 0}.mqf input[type=number]{width:64px}
#mq .mq-pg u{text-underline-offset:.32em;text-decoration-thickness:1px;text-decoration-skip-ink:none}
.mq-pg img{cursor:pointer}.mq-pg img.mqf-on{outline:3px solid #e8a33d}.mqf-fr{position:absolute;pointer-events:none;box-sizing:border-box;z-index:2}#mqf-print{display:none}
@media print{.mqf,.mqf-fr{display:none!important}#mqf-print{display:block;position:fixed;pointer-events:none;box-sizing:border-box}.mq-pg img{outline:0!important}}`},document.head);
/* مكان المؤشر وثبات التمرير */
let range;document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&page()?.contains(s.anchorNode))range=s.getRangeAt(0).cloneRange()});
const keep=()=>{const list=[];for(let e=w;e;e=e.parentElement)list.push([e,e.scrollTop,e.scrollLeft]);const back=()=>list.forEach(([e,t,l])=>{e.scrollTop=t;e.scrollLeft=l});requestAnimationFrame(()=>{back();requestAnimationFrame(back)})};
box.addEventListener('change',keep,true);box.addEventListener('click',e=>{if(e.target.closest('button'))keep()},true);
let pop;const shut=()=>{pop?.remove();pop=null;page()?.querySelector('.mqf-on')?.classList.remove('mqf-on')};
const open=(x,y)=>{shut();pop=el('div',{className:'mqf',dir:T('rtl','ltr')},box);pop.onmousedown=e=>{if(!/INPUT|SELECT/.test(e.target.tagName))e.preventDefault()};
 requestAnimationFrame(()=>{if(!pop)return;pop.style.left=Math.max(6,Math.min(x,innerWidth-pop.offsetWidth-6))+'px';pop.style.top=Math.max(6,Math.min(y,innerHeight-pop.offsetHeight-6))+'px'});return pop};
addEventListener('pointerdown',e=>{if(pop&&!pop.contains(e.target))shut()},true);addEventListener('keydown',e=>{if(e.key=='Escape')shut()});
const put=html=>{const p=page();p.focus({preventScroll:true});const s=getSelection();s.removeAllRanges();if(range&&p.contains(range.startContainer))s.addRange(range);else{const r=document.createRange();r.selectNodeContents(p);r.collapse(false);s.addRange(r)}document.execCommand('insertHTML',false,html);changed()};
/* الجدول: مربعات */
const picker=(x,y)=>{const d=open(x,y),info=el('b',{textContent:T('اختار مقاس الجدول','Pick table size')},d),g=el('div',{className:'g'},d);
 const make=(r,c)=>{shut();put('<table>'+('<tr>'+'<td><br></td>'.repeat(c)+'</tr>').repeat(r)+'</table><p><br></p>')};
 const cells=[...Array(80)].map((_,i)=>{const r=i/10|0,c=i%10,q=el('i',{},g);q.onpointerenter=()=>{cells.forEach((k,j)=>k.classList.toggle('on',(j/10|0)<=r&&j%10<=c));info.textContent=T(`${r+1} صف × ${c+1} عمود`,`${r+1} rows × ${c+1} columns`)};q.onclick=()=>make(r+1,c+1);return q});
 const num=(t,v)=>el('input',{type:'number',min:1,max:100,value:v},el('label',{textContent:t},d));const R=num(T('صفوف','Rows'),3),C=num(T('أعمدة','Columns'),3);
 el('button',{textContent:T('أضف','Insert'),onclick:()=>make(Math.min(100,+R.value||1),Math.min(30,+C.value||1))},d)};
box.addEventListener('change',e=>{if(e.target.tagName=='SELECT'&&e.target.value=='new'){e.stopImmediatePropagation();e.target.value='-';const b=e.target.getBoundingClientRect();picker(b.left,b.bottom+4)}},true);
box.addEventListener('click',e=>{if(e.target.closest('.mqp-menu')&&['جدول جديد','New table'].includes(e.target.textContent)){e.stopImmediatePropagation();const b=e.target.getBoundingClientRect();e.target.closest('.mqp-menu').remove();picker(b.left,b.top)}},true);
/* سحب حدود الأعمدة */
const edge=e=>{const c=e.target.closest?.('.mq-pg td');if(!c)return;const b=c.getBoundingClientRect(),rtl=getComputedStyle(c).direction=='rtl',x=rtl?b.left:b.right;return Math.abs(e.clientX-x)<7&&c.cellIndex<c.parentElement.cells.length-1?{c,rtl}:null};
w.addEventListener('pointermove',e=>{const p=page();if(p)p.style.cursor=edge(e)?'col-resize':''});
w.addEventListener('pointerdown',e=>{const h=edge(e);if(!h)return;e.preventDefault();const t=h.c.closest('table'),a=[...t.rows[0].cells],i=h.c.cellIndex,ws=a.map(c=>c.offsetWidth),x=e.clientX,total=t.offsetWidth;
 const move=ev=>{const d=Math.max(30-ws[i],Math.min(ws[i+1]-30,(ev.clientX-x)*(h.rtl?-1:1)));ws.forEach((v,j)=>a[j].style.width=(v+(j==i?d:j==i+1?-d:0))/total*100+'%')};
 const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);changed()};addEventListener('pointermove',move);addEventListener('pointerup',up)});
/* الصور */
w.addEventListener('click',e=>{const m=e.target;if(m.tagName!='IMG'||!page()?.contains(m))return;const b=m.getBoundingClientRect(),d=open(b.left,b.bottom+6);m.classList.add('mqf-on');
 const s=el('input',{type:'range',min:10,max:100,value:Math.round(m.offsetWidth/page().clientWidth*100)},el('label',{textContent:T('الحجم','Size')},d));s.oninput=()=>{m.style.width=s.value+'%';m.style.height='auto'};s.onchange=changed;
 const b2=(t,f)=>el('button',{textContent:t,onclick:()=>{f();changed()}},d),place=(f,mg)=>Object.assign(m.style,{float:f,display:f?'':'block',margin:mg});
 b2(T('يمين والكلام حواليها','Right, wrap'),()=>place('right','0 0 8px 12px'));b2(T('في النص','Center'),()=>place('','8px auto'));b2(T('شمال والكلام حواليها','Left, wrap'),()=>place('left','0 12px 8px 0'));b2(T('مسح','Delete'),()=>{m.remove();shut()})});
const file=()=>{const i=el('input',{type:'file',accept:'image/*'});i.onchange=()=>{const f=i.files[0];if(!f)return;const im=new Image();im.onload=()=>{const k=Math.min(1,1400/Math.max(im.width,im.height)),c=el('canvas',{width:im.width*k,height:im.height*k});c.getContext('2d').drawImage(im,0,0,c.width,c.height);put(`<img src="${c.toDataURL(f.type=='image/png'?'image/png':'image/jpeg',.85)}" style="width:50%">`);URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(f)};i.click()};
/* البرواز */
const KEY='bac-warraq-frame2';let F;try{F=JSON.parse(localStorage.getItem(KEY))}catch{}
if(!F){let old='';try{old=JSON.parse(localStorage.getItem('bac-warraq-frame'))||''}catch{old=localStorage.getItem('bac-warraq-frame')||''}F={s:old?'solid':'',c:'#123c38',w:2,g:8}}
window.mqFrame={get:()=>({...F}),set:o=>{F={...o};localStorage.setItem(KEY,JSON.stringify(F));sig='';draw()}};
const print=el('div',{id:'mqf-print'},box),MM=96/25.4,pr=el('style');let sig='';
const draw=()=>{const p=page();if(!p||box.hidden||box.querySelector('#mqs:not([hidden])')){w.querySelectorAll('.mqf-fr').forEach(e=>e.remove());sig='';return}p.removeAttribute('data-fr');
 const H=parseFloat(p.style.minHeight)*MM,now=[F.s,F.c,F.w,F.g,H,p.offsetTop,p.offsetLeft,p.offsetWidth,p.offsetHeight,localStorage.getItem('bac-warraq-page')].join();if(now==sig&&(!F.s||w.querySelector('.mqf-fr')))return;sig=now;
 w.querySelectorAll('.mqf-fr').forEach(e=>e.remove());const border=F.s?`${F.s=='double'?Math.max(3,F.w):F.w}px ${F.s} ${F.c}`:'0';print.style.border=border;let m;try{m=JSON.parse(localStorage.getItem('bac-warraq-page')).m}catch{}print.style.inset='0';pr.textContent=F.s?`@media print{@page{margin:${F.g}mm}html body #mq #mq-w .mq-pg{padding:${(m||[20,20,20,20]).map(v=>Math.max(3,v-F.g)+'mm').join(' ')}!important;box-decoration-break:clone;-webkit-box-decoration-break:clone}}`:'';document.head.append(pr);
 if(!F.s)return;if(getComputedStyle(w).position=='static')w.style.position='relative';
 for(let i=0;i<Math.max(1,Math.round((p.offsetHeight+28)/(H+28)));i++){const d=el('div',{className:'mqf-fr'},w);Object.assign(d.style,{border,left:p.offsetLeft+F.g*MM+'px',top:p.offsetTop+i*(H+28)+F.g*MM+'px',width:p.offsetWidth-2*F.g*MM+'px',height:H-2*F.g*MM+'px'})}};
setInterval(draw,400);
const frame=(x,y)=>{const d=open(x,y);const field=(t,k,type,a={})=>{const l=el('label',{textContent:t},d),i=el(type=='select'?'select':'input',{},l);if(type=='select')for(const[v,n]of a)el('option',{value:v,textContent:n},i);else Object.assign(i,{type},a);i.value=F[k];i.oninput=()=>{F[k]=type=='number'?+i.value||0:i.value;localStorage.setItem(KEY,JSON.stringify(F));draw()}};
 field(T('الشكل','Style'),'s','select',[['',T('بدون','None')],['solid',T('خط','Line')],['double',T('مزدوج','Double')],['dashed',T('متقطع','Dashed')],['dotted',T('منقط','Dotted')],['ridge',T('بارز','Ridge')]]);
 field(T('اللون','Color'),'c','color');field(T('السمك','Thickness'),'w','number',{min:1,max:20});field(T('البعد عن حرف الورقة (مم)','Distance from edge (mm)'),'g','number',{min:2,max:30})};
/* أزرار الشريط */
const add=()=>{if(!page()||box.dataset.own)return;for(const s of bar.querySelectorAll('select'))if(['برواز','Frame'].includes(s.options[0]?.textContent))s.style.display='none';
 if(bar.querySelector('[data-fix]'))return;const on=[...bar.querySelectorAll('.mq-tabs button')].findIndex(b=>b.classList.contains('on'));
 for(const[t,tab,f]of[[T('▦ جدول','▦ Table'),1,picker],[T('صورة من الجهاز','Picture'),1,file],[T('برواز','Frame'),2,frame]]){const b=el('button',{textContent:t,hidden:tab!=on},bar);b.dataset.tab=tab;b.dataset.fix=1;b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const r=b.getBoundingClientRect();f(r.left,r.bottom+4)}}};
add();new MutationObserver(add).observe(bar,{childList:true});
})(0);
