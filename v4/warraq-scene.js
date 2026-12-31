/* ورّاق: «مشهد» (عروض بعناصر وحركة) و«دفتر» (ورق مسطر). كل قسم بشاشته لوحده */
(function run(n){const box=document.getElementById('mq');if(!box||!document.getElementById('mq-st')){if(n<400)setTimeout(run,25,n+1);return}
const nav=box.querySelector('nav'),T=(a,e)=>document.documentElement.lang=='en'?e:a;
const el=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
el('style',{textContent:`#mqs{position:absolute;inset-block:0;inset-inline:96px 0;background:#d5dad4;display:grid;grid-template:auto 1fr/150px 1fr 220px}#mqs[hidden]{display:none}#mqs *{animation:none}#mqs header,#mqs aside,#mqs main{margin:0;border:0;border-radius:0;box-shadow:none;max-width:none;color:#17211f}#mqs header{background:#fff!important;border-bottom:1px solid #c5cbc4}#mqs main{padding:0;opacity:1}
#mqs header{grid-column:1/4;display:flex!important;position:static;flex-wrap:wrap;gap:5px;padding:8px;background:#fff;align-items:center}#mqs aside{background:#f4f5f2;overflow:auto;padding:8px;font-size:13px}
#mqs aside label{display:flex;justify-content:space-between;align-items:center;gap:6px;margin:5px 0}#mqs aside input,#mqs aside select{width:110px!important;margin:0}
#mqs main{overflow:hidden;position:relative;touch-action:none}.mqs-s{position:absolute;overflow:hidden;box-shadow:0 2px 14px #0003;transform-origin:0 0}
.mqs-e{position:absolute;box-sizing:border-box;line-height:1.35;white-space:pre-wrap;overflow-wrap:anywhere;outline:0}.mqs-e img{width:100%;height:100%;object-fit:contain;pointer-events:none}
main .mqs-e.on{outline:2px solid #e8a33d}.mqs-h{position:absolute;width:16px;height:16px;background:#e8a33d;border:2px solid #fff;border-radius:50%;inset:auto -8px -8px auto;cursor:nwse-resize}.mqs-h.rot{inset:-30px auto auto calc(50% - 8px);cursor:grab}
.mqs-g{position:absolute;background:#e0245e;pointer-events:none}.mqs-th{position:relative;height:74px;margin-bottom:8px;cursor:pointer;border:3px solid transparent;overflow:hidden;direction:ltr}.mqs-th.on{border-color:#e8a33d}
.mqs-show{position:fixed;inset:0;background:#000;z-index:100002;cursor:pointer}.mqs-print{display:none}
#mqs .mqs-t{table-layout:fixed;border-collapse:collapse;background:#fff}#mqs .mqs-t th{position:relative;min-width:0}#mqs .mqs-t td{min-width:0;overflow:hidden;white-space:nowrap}#mqs .mqs-t td.sel{outline:1px solid #e8a33d;box-shadow:inset 0 0 0 99px #e8a33d26}.mqs-cw{position:absolute;inset-block:0;inset-inline-end:0;width:7px;cursor:col-resize}.mqs-rh{position:absolute;inset-inline:0;bottom:0;height:6px;cursor:row-resize}.mqs-pt{table-layout:fixed;border-collapse:collapse}.mqs-pt td{border:1px solid #555;padding:2px 4px;overflow:hidden;height:24px}
@media print{html,body{margin:0!important;padding:0!important;height:auto!important;min-height:0!important}#mq[data-own]>*:not(.mqs-print){display:none!important}#mq[data-own]>.mqs-print{display:block}.mqs-print>*:last-child{break-after:auto!important}.mqs-print>*{position:relative!important;left:0!important;top:0!important;box-shadow:none!important;transform:none!important;break-after:page;print-color-adjust:exact;-webkit-print-color-adjust:exact}}`},document.head);
const ws=el('div',{id:'mqs',hidden:true},box),out=el('div',{className:'mqs-print'},box),pageCss=el('style',{},document.head);
const W=960,H=540,KEY='bac-warraq-scene';let D,cur=0,sel=null,hist=[],mode='';
const load=()=>{if(D)return;try{D=JSON.parse(localStorage.getItem(KEY))}catch{}if(D)return;
 let old;try{old=JSON.parse(localStorage.getItem('bac-mirqam'))?.slides}catch{}
 D={slides:(old||[[{x:230,y:200,h:T('عنوان العرض','Presentation title')}]]).map(s=>({bg:'#ffffff',tr:'fade',els:s.map(o=>{const d=el('div',{innerHTML:o.h}),i=d.querySelector('img');return i?make('img',{src:i.src,x:o.x,y:o.y}):make('text',{text:d.textContent,x:o.x,y:o.y,size:o.s||48})})}))}};
function make(type,o){return{type,x:280,y:200,w:400,h:type=='text'?90:200,r:0,size:40,font:'Cairo',color:'#17211f',fill:type=='rect'||type=='oval'?'#e8a33d':'',op:1,anim:'',order:1,dur:.7,text:type=='text'?T('اكتب هنا','Type here'):'',...o}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{alert(T('مساحة الحفظ خلصت. صغّر الصور أو اطبع PDF قبل ما تقفل.','Storage is full. Print to PDF before closing.'))}};
const mark=()=>{hist.push(JSON.stringify(D));if(hist.length>40)hist.shift()};
const change=f=>{mark();f();save();scene()};
const S=()=>D.slides[cur];
function node(o){const e=el('div',{className:'mqs-e',dir:'auto'});if(o.type=='img')el('img',{src:o.src},e);else e.textContent=o.text;
 e.style.cssText=`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;transform:rotate(${o.r}deg);font:${o.size}px '${o.font}',sans-serif;color:${o.color};background:${o.fill||'transparent'};opacity:${o.op};border-radius:${o.type=='oval'?'50%':(o.rad||0)+'px'};overflow:${o.rad?'hidden':'visible'};text-align:center;white-space:pre-wrap;overflow-wrap:anywhere`;if(o.type=='rect'||o.type=='oval'){e.style.display='flex';e.style.flexDirection='column';e.style.justifyContent='center';if(o.bw)e.style.boxShadow=`inset 0 0 0 ${o.bw}px ${o.bc||'#17211f'}`}return e}
function slide(s,to){const d=el('div',{className:'mqs-s'},to);d.style.cssText=`width:${W}px;height:${H}px;background:${s.bg}`;s.els.forEach(o=>d.append(node(o)));return d}
function button(t,f,to){return el('button',{textContent:t,onclick:f},to)}
const add=(type,o)=>change(()=>{S().els.push(sel=make(type,o))});
const picture=()=>{const i=el('input',{type:'file',accept:'image/*',onchange:()=>{const r=new FileReader();r.onload=()=>{const m=new Image();m.onload=()=>{const k=Math.min(1,500/m.width,400/m.height);add('img',{src:r.result,w:m.width*k,h:m.height*k})};m.src=r.result};r.readAsDataURL(i.files[0])}});i.click()};
function scene(){ws.textContent='';ws.style.gridTemplateColumns='150px 1fr 220px';cur=Math.min(cur,D.slides.length-1);
 const bar=el('header',{},ws),list=el('aside',{},ws),main=el('main',{dir:'ltr'},ws),side=el('aside',{},ws);
 button(T('+ كلام','+ Text'),()=>add('text'),bar);button(T('+ مربع','+ Box'),()=>add('rect'),bar);button(T('+ دايرة','+ Circle'),()=>add('oval',{w:200}),bar);button(T('+ صورة','+ Image'),picture,bar);
 button(T('تراجع','Undo'),undo,bar);button(T('▶ اعرض','▶ Present'),present,bar);button('PDF',()=>{out.textContent='';D.slides.forEach(s=>slide(s,out));print2(`${W}px ${H}px`)},bar);
 D.slides.forEach((s,i)=>{const t=el('div',{className:'mqs-th'+(i==cur?' on':''),draggable:true,onclick:()=>{cur=i;sel=null;scene()},ondragstart:e=>e.dataTransfer.setData('n',i),ondragover:e=>e.preventDefault(),
  ondrop:e=>{e.preventDefault();const f=e.dataTransfer.getData('n');if(f!=='')change(()=>{D.slides.splice(i,0,...D.slides.splice(+f,1));cur=i})}},list);slide(s,t).style.transform=`scale(${128/W})`});
 button(T('+ شريحة','+ Slide'),()=>change(()=>{D.slides.splice(++cur,0,{bg:S()?.bg||'#ffffff',tr:'fade',els:[]});sel=null}),list);
 button(T('كرر','Duplicate'),()=>change(()=>{D.slides.splice(cur+1,0,structuredClone(S()));cur++;sel=null}),list);
 button(T('امسح','Delete'),()=>{if(D.slides.length>1)change(()=>{D.slides.splice(cur,1);cur=Math.max(0,cur-1);sel=null})},list);
 const k=Math.max(.2,Math.min((main.clientWidth-40)/W,(main.clientHeight-60)/H))*(window.mqZ||1),st=slide(S(),main);
 st.style.transform=`scale(${k})`;st.style.left=Math.max(0,(main.clientWidth-W*k)/2)+'px';st.style.top=Math.max(0,(main.clientHeight-H*k)/2)+'px';if((window.mqZ||1)>1)main.style.overflow='auto';window.mqScene=scene;
 S().els.forEach((o,i)=>{const e=st.children[i];
  if(o==sel){e.classList.add('on');el('span',{className:'mqs-h'},e);el('span',{className:'mqs-h rot'},e)}
  e.onpointerdown=ev=>{if(e.isContentEditable)return;ev.preventDefault();const h=ev.target.classList,size=h.contains('mqs-h')&&!h.contains('rot'),rot=h.contains('rot');
   if(sel!=o){sel=o;scene();st.isConnected;const x=ws.querySelector('main .mqs-s').children[i];return x.onpointerdown(ev)}
   const a={...o},sx=ev.clientX,sy=ev.clientY,b=st.getBoundingClientRect(),before=JSON.stringify(D);let moved=false;e.setPointerCapture?.(ev.pointerId);
   const move=m=>{moved=true;const dx=(m.clientX-sx)/k,dy=(m.clientY-sy)/k;st.querySelectorAll('.mqs-g').forEach(g=>g.remove());
    if(rot){const cx=b.left+(o.x+o.w/2)*k,cy=b.top+(o.y+o.h/2)*k;o.r=Math.round(Math.atan2(m.clientY-cy,m.clientX-cx)*180/Math.PI+90);if(m.shiftKey)o.r=Math.round(o.r/15)*15}
    else if(size){o.w=Math.max(30,a.w+dx);o.h=m.shiftKey?o.w*a.h/a.w:Math.max(30,a.h+dy)}
    else{o.x=Math.max(0,Math.min(W-o.w,a.x+dx));o.y=Math.max(0,Math.min(H-o.h,a.y+dy));if(Math.abs(o.x+o.w/2-W/2)<8){o.x=(W-o.w)/2;el('i',{className:'mqs-g'},st).style.cssText=`left:${W/2}px;top:0;width:1px;height:${H}px`}
     if(Math.abs(o.y+o.h/2-H/2)<8){o.y=(H-o.h)/2;el('i',{className:'mqs-g'},st).style.cssText=`top:${H/2}px;left:0;height:1px;width:${W}px`}}
    Object.assign(e.style,{left:o.x+'px',top:o.y+'px',width:o.w+'px',height:o.h+'px',transform:`rotate(${o.r}deg)`})};
   const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);if(moved){hist.push(before);save();scene()}};addEventListener('pointermove',move);addEventListener('pointerup',up)};
  e.ondblclick=()=>{if(o.type=='img')return;mark();e.textContent=o.text;e.contentEditable='plaintext-only';e.focus();e.onblur=()=>{o.text=e.innerText;save();scene()}}});
 main.onpointerdown=e=>{if(e.target==main||e.target==st){sel=null;document.activeElement?.blur();scene()}};
 inspector(side)}
function inspector(side){const o=sel||S(),field=(label,key,type,opts)=>{const l=el('label',{textContent:label},side),i=el(opts?'select':'input',{},l);
  if(opts)opts.forEach(([v,t])=>el('option',{value:v,textContent:t},i));else i.type=type;i.value=type=='number'?Math.round(o[key]*10)/10:o[key]||(type=='color'?'#ffffff':'');
  i.onchange=()=>change(()=>o[key]=type=='number'?+i.value:i.value)};
 el('b',{textContent:sel?T('العنصر','Element'):T('الشريحة','Slide')},side);
 if(!sel){field(T('الخلفية','Background'),'bg','color');field(T('الانتقال','Transition'),'tr',0,[['',T('بدون','None')],['fade',T('تلاشي','Fade')],['push',T('زحلقة','Push')],['zoom',T('تكبير','Zoom')]]);
  el('p',{textContent:T('دوس على عنصر تتحكم فيه. دبل كليك تكتب. الأسهم تحرّك، Ctrl+D تكرر.','Click an element. Double-click to type. Arrows move, Ctrl+D duplicates.')},side);return}
 if(sel.type!='img'){field(T('الحجم','Size'),'size','number');field(T('الخط','Font'),'font',0,['Cairo','Amiri','Tajawal','Lalezar','Reem Kufi','Aref Ruqaa','Roboto','Playfair Display','Montserrat'].map(x=>[x,x]));field(T('لون الكلام','Text color'),'color','color')}
 if(sel.type!='img')field(T('التعبئة','Fill'),'fill','color');
 if(sel.type=='rect'||sel.type=='oval'){field(T('سمك الحد','Border width'),'bw','number');field(T('لون الحد','Border color'),'bc','color')}
 if(sel.type=='img'){const act=(t,f)=>button(t,()=>change(f),side),E=()=>S().els;
  act(T('املا الشريحة','Fill slide'),()=>Object.assign(o,{x:0,y:0,w:W,h:H,r:0}));
  button(T('استبدل الصورة','Replace'),()=>{const i=el('input',{type:'file',accept:'image/*',onchange:()=>{const r=new FileReader();r.onload=()=>change(()=>o.src=r.result);r.readAsDataURL(i.files[0])}});i.click()},side);field(T('استدارة الأركان','Corner radius'),'rad','number')}
 field(T('الشفافية 0–1','Opacity 0–1'),'op','number');field(T('الدوران','Rotate'),'r','number');field(T('العرض','Width'),'w','number');field(T('الارتفاع','Height'),'h','number');
 el('b',{textContent:T('الحركة','Animation')},side);
 field(T('النوع','Type'),'anim',0,[['',T('بدون','None')],['fade',T('ظهور','Fade in')],['rise',T('طلوع','Rise')],['side',T('من الجنب','From side')],['pop',T('نطّة','Pop')],['spin',T('لفّة','Spin')],['wipe',T('كشف','Wipe')]]);
 field(T('ترتيب الظهور','Click order'),'order','number');field(T('المدة (ث)','Seconds'),'dur','number');
 button(T('لقدّام','Forward'),()=>change(()=>layer(1)),side);button(T('لورا','Back'),()=>change(()=>layer(-1)),side);button(T('امسح','Delete'),remove,side)}
const layer=d=>{const a=S().els,i=a.indexOf(sel),j=Math.max(0,Math.min(a.length-1,i+d));a.splice(j,0,...a.splice(i,1))};
const remove=()=>change(()=>{S().els.splice(S().els.indexOf(sel),1);sel=null});
function undo(){if(!hist.length)return;D=JSON.parse(hist.pop());cur=Math.min(cur,D.slides.length-1);sel=null;save();scene()}
const A={fade:[{opacity:0},{}],rise:[{opacity:0,translate:'0 60px'},{}],side:[{opacity:0,translate:'200px 0'},{}],pop:[{opacity:0,scale:.3},{scale:1.12},{}],spin:[{opacity:0,rotate:'-180deg',scale:.4},{}],wipe:[{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0)'}]};
function present(){const v=el('div',{className:'mqs-show',tabIndex:0,dir:'ltr'},box);let i=cur,step,steps,nodes;
 const show=()=>{v.textContent='';const s=D.slides[i],d=slide(s,v),k=Math.min(innerWidth/W,innerHeight/H);d.style.transform=`scale(${k})`;d.style.left=(innerWidth-W*k)/2+'px';d.style.top=(innerHeight-H*k)/2+'px';
  if(s.tr)d.animate(s.tr=='push'?[{translate:'100% 0'},{translate:'0 0'}]:s.tr=='zoom'?[{opacity:0,scale:.9},{opacity:1,scale:1}]:[{opacity:0},{opacity:1}],450);
  steps=[...new Set(s.els.filter(o=>o.anim).map(o=>o.order))].sort((a,b)=>a-b);step=0;nodes=s.els.map((o,j)=>{const e=d.children[j];if(o.anim)e.style.visibility='hidden';return[o,e]})};
 const next=()=>{if(step<steps.length){const at=steps[step++];for(const[o,e]of nodes)if(o.anim&&o.order==at){e.style.visibility='';e.animate(A[o.anim],{duration:o.dur*1000,easing:'ease-out'})}}else if(i<D.slides.length-1){i++;show()}else end()};
 const end=()=>{v.remove();removeEventListener('keydown',key,true);if(document.fullscreenElement)document.exitFullscreen()};
 const key=e=>{e.preventDefault();e.stopPropagation();if(e.key=='Escape')end();else if(['ArrowLeft',' ','Enter','ArrowDown','PageDown'].includes(e.key))next();else if(['ArrowRight','ArrowUp','PageUp'].includes(e.key)&&i){i--;show()}};
 addEventListener('keydown',key,true);v.onclick=next;v.requestFullscreen?.().then(show,()=>{});show()}
function print2(size,margin=0){pageCss.textContent=`@page{size:${size};margin:${margin}}`;document.head.append(pageCss);setTimeout(print,200)}
/* دفتر */
const P={kind:'lines',gap:8,color:'#8aa9c9',paper:'#ffffff',size:'210,297',top:15,side:12,thick:.25,head:'',fields:'1',margin:'1',num:'',pages:1};
function sheet(n){const[w,h]=P.size.split(',').map(Number),g=Math.max(3,+P.gap||8),en=document.documentElement.lang=='en',l=+P.side,r=w-l,b=h-12;let t=+P.top,s='';
 const line=(x1,y1,x2,y2,k=1,dash='',c=P.color)=>s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${P.thick*k}" stroke-dasharray="${dash}"/>`;
 const text=(x,y,v,size=3.5,anchor='start')=>s+=`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" direction="ltr" fill="#555" font-family="sans-serif">${String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text>`;
 const box=(x,y,a,c)=>s+=`<rect x="${x}" y="${y}" width="${a}" height="${c}" fill="none" stroke="${P.color}" stroke-width="${P.thick}"/>`;
 if(P.head){text(w/2,t,P.head,6,'middle');t+=8}
 if(P.fields){const names=en?['Name','Date']:['الاسم','التاريخ'];names.forEach((v,i)=>{const x=en?l+i*(r-l)/2:r-i*(r-l)/2;text(x,t,v+':',3.5,en?'start':'end');line(en?x+13:x-13,t+1,en?x+(r-l)/2-6:x-(r-l)/2+6,t+1,1,'1 1')});t+=8}
 if(P.kind=='dots')for(let y=t;y<=b;y+=g)for(let x=l;x<=r;x+=g)s+=`<circle cx="${x}" cy="${y}" r="${+P.thick+.1}" fill="${P.color}"/>`;
 else if(P.kind=='grid'){const nx=Math.floor((r-l)/g),ny=Math.floor((b-t)/g);for(let i=0;i<=ny;i++)line(l,t+i*g,l+nx*g,t+i*g);for(let i=0;i<=nx;i++)line(l+i*g,t,l+i*g,t+ny*g)}
 else if(P.kind=='four')for(let y=t;y+g*1.5<=b;y+=g*2.2)for(let i=0;i<4;i++)line(l,y+i*g/2,r,y+i*g/2,1,i==1||i==2?'1.5 1':'');
 else if(P.kind=='mashq')for(let y=t+g;y+g<=b;y+=g*3){line(l,y,r,y,2.5);line(l,y-g,r,y-g,1,'1 1');line(l,y+g,r,y+g,1,'1 1')}
 else if(P.kind=='music')for(let y=t;y+g<=b;y+=g*2.4)for(let i=0;i<5;i++)line(l,y+i*g/4,r,y+i*g/4);
 else if(P.kind=='todo')for(let y=t+g;y<=b;y+=g){const x=en?l:r-g*.6;box(x,y-g*.7,g*.6,g*.6);line(en?l+g:l,y,en?r:r-g,y)}
 else if(P.kind=='week'){const days=en?['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Notes']:['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','ملاحظات'],cw=(r-l)/2,ch=(b-t)/4;days.forEach((d,i)=>{const x=l+((en?i:i+1)%2)*cw,y=t+(i/2|0)*ch;box(x,y,cw,ch);text(en?x+2:x+cw-2,y+5,d,3.5,en?'start':'end');for(let q=y+5+g;q<y+ch-2;q+=g)line(x+2,q,x+cw-2,q,.6)})}
 else if(P.kind=='story'){const cw=(r-l-6)/2,ch=(b-t-12)/3;for(let i=0;i<6;i++){const x=l+(i%2)*(cw+6),y=t+(i/2|0)*(ch+6);box(x,y,cw,ch*.65);for(let q=y+ch*.65+g;q<=y+ch;q+=g)line(x,q,x+cw,q)}}
 else{for(let y=t+g;y<=b;y+=g)line(l,y,r,y);const x=en?l+22:r-22;if(P.kind=='cornell'){const c=en?l+(r-l)*.28:r-(r-l)*.28;line(c,t,c,b-45);line(l,b-45,r,b-45,3)}else if(P.margin)line(x,t,x,b,1,'','#d9736a')}
 if(P.num)text(w/2,h-5,n,3.5,'middle');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}mm" height="${h-.5}mm" style="background:${P.paper};display:block">${s}</svg>`}
function daftar(){ws.textContent='';ws.style.gridTemplateColumns='1fr 1fr 250px';const bar=el('header',{},ws),main=el('main',{},ws),side=el('aside',{},ws);main.style.cssText='grid-column:1/3;overflow:auto;display:flex;gap:16px;padding:20px;justify-content:center;align-items:flex-start';
 const title=el('b',{},bar);
 const paint=()=>{main.innerHTML=sheet(1)+sheet(2);for(const s of main.children)s.style.cssText+=';height:100%;width:auto;box-shadow:0 2px 12px #0003';title.textContent=T('دفتر','Daftar')+' · '+P.size.replace(',','×')+T(' مم',' mm')};
 const field=(label,key,type,opts)=>{const l=el('label',{textContent:label},side),i=el(opts?'select':'input',{},l);if(opts)opts.forEach(([v,t])=>el('option',{value:v,textContent:t},i));else i.type=type;i.value=P[key];i.oninput=()=>{P[key]=i.value;paint()}},yn=[['1',T('أيوه','Yes')],['',T('لأ','No')]];
 field(T('نوع الورق','Paper type'),'kind',0,[['lines',T('مسطر','Ruled')],['grid',T('مربعات','Grid')],['dots',T('منقّط','Dotted')],['mashq',T('مشق خط عربي','Arabic calligraphy')],['four',T('إنجليزي 4 سطور','English 4-line')],['cornell',T('كورنيل','Cornell')],['todo',T('قايمة مهام','To-do list')],['week',T('مخطط أسبوعي','Weekly planner')],['story',T('قصة مصوّرة','Storyboard')],['music',T('نوتة موسيقى','Music staves')]]);
 field(T('المقاس','Size'),'size',0,[['210,297','A4'],['148,210','A5'],['105,148','A6'],['176,250','B5'],['297,420','A3'],['216,279','Letter']]);
 field(T('المسافة (مم)','Spacing (mm)'),'gap','number');field(T('سُمك الخط (مم)','Line weight (mm)'),'thick','number');field(T('لون السطر','Line color'),'color','color');field(T('لون الورق','Paper color'),'paper','color');
 field(T('هامش فوق (مم)','Top margin (mm)'),'top','number');field(T('هامش الجنب (مم)','Side margin (mm)'),'side','number');field(T('عنوان الصفحة','Page title'),'head','text');
 field(T('خانة الاسم والتاريخ','Name and date'),'fields',0,yn);field(T('خط الهامش','Margin line'),'margin',0,yn);field(T('ترقيم','Page numbers'),'num',0,yn);field(T('عدد الصفحات','Pages'),'pages','number');
 button(T('PDF / طباعة','PDF / Print'),()=>{const c=Math.max(1,Math.min(400,Math.round(P.pages)||1));out.innerHTML=Array.from({length:c},(_,i)=>`<div>${sheet(i+1)}</div>`).join('');print2(P.size.split(',').map(x=>x+'mm').join(' '))},side);paint()}
/* لوحة: ورق ملاحظات تسحبه بين خانات */
function board(){const KEY='bac-warraq-board';let B;try{B=JSON.parse(localStorage.getItem(KEY))}catch{}B||=[[],[],[],[]];
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(B))}catch{}};ws.textContent='';ws.style.gridTemplateColumns='1fr 1fr 1fr';
 const bar=el('header',{},ws),main=el('main',{},ws);main.style.cssText='grid-column:1/4;overflow:auto;display:grid;grid-template-columns:repeat(4,minmax(180px,1fr));gap:10px;padding:12px;direction:inherit';
 el('b',{textContent:T('لوحة: اكتب فكرة واسحبها لخانتها','Board: write an idea and drag it to its column')},bar);
 [T('أفكار','Ideas'),T('هيتعمل','To do'),T('شغال عليه','Doing'),T('خلص','Done')].forEach((name,c)=>{const col=el('section',{ondragover:e=>e.preventDefault(),ondrop:e=>{e.preventDefault();const[a,i]=e.dataTransfer.getData('note').split(',').map(Number);if(B[a]?.[i]){B[c].push(...B[a].splice(i,1));save();board()}}},main);col.style.cssText='background:#f4f5f2;border-radius:8px;padding:8px';
  el('b',{textContent:`${name} (${B[c].length})`},col);
  B[c].forEach((o,i)=>{const card=el('div',{draggable:true,ondragstart:e=>e.dataTransfer.setData('note',c+','+i)},col);card.style.cssText=`background:${o.c};border-radius:4px;padding:8px;margin-top:8px;cursor:grab;box-shadow:0 1px 3px #0003`;
   const t=el('div',{className:'mqs-note',contentEditable:'plaintext-only',dir:'auto',textContent:o.t,oninput:()=>{o.t=t.innerText;save()}},card);t.style.cssText='min-height:40px;outline:0;white-space:pre-wrap;overflow-wrap:anywhere';
   if(o.img)el('img',{src:o.img,style:'max-width:100%;border-radius:4px'},card);const tools=el('div',{},card);button('🖼',()=>{if(o.img){delete o.img;save();board();return}const i=el('input',{type:'file',accept:'image/*',onchange:()=>{const m=new Image();m.onload=()=>{const k=Math.min(1,500/m.width),c=el('canvas',{width:m.width*k,height:m.height*k});c.getContext('2d').drawImage(m,0,0,c.width,c.height);o.img=c.toDataURL('image/jpeg',.8);save();board()};m.src=URL.createObjectURL(i.files[0])}});i.click()},tools).title=T('ضيف أو شيل صورة','Add or remove picture');button('●',()=>{const k=['#fff3a6','#cdeccf','#cfe3ff','#ffd6cc'];o.c=k[(k.indexOf(o.c)+1)%4];save();board()},tools).title=T('غيّر اللون','Change color');button('×',()=>{B[c].splice(i,1);save();board()},tools).title=T('امسح','Delete')});
  button(T('+ ورقة','+ Note'),()=>{B[c].push({t:'',c:'#fff3a6'});save();board()},col).style.marginTop='8px'})}
/* التنقل: القسمين دول ليهم شاشتهم، ومتن وميزان زي ما هما */
for(const[m,a,b]of[['df','دفتر','كراسات'],['bd','لوحة','أفكار ومهام']]){const x=el('button',{innerHTML:a+'<br><small>'+b+'</small>'});x.dataset.m=m;nav.lastElementChild.before(x)}
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const m=b.dataset.m;
 if(m=='sl'||m=='df'||m=='sh'||m=='bd'){e.stopPropagation();mode=m;box.dataset.own=m;ws.hidden=false;nav.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));if(m=='sl'){load();scene()}else if(m=='df')daftar();else if(m=='bd')board();else window.mqIO.mizan({ws,out,print2,el,button,T})}
 else{mode='';delete box.dataset.own;ws.hidden=true;out.textContent='';pageCss.remove();nav.querySelectorAll('[data-m=df],[data-m=bd]').forEach(x=>x.classList.remove('on'))}},true);
addEventListener('keydown',e=>{if(box.hidden||mode!='sl'||ws.hidden||box.querySelector('.mqs-show')||/INPUT|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;
 const step=e.shiftKey?10:1,d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
 if(e.ctrlKey&&e.code=='KeyZ'){e.preventDefault();undo()}else if(!sel)return;
 else if(d){e.preventDefault();change(()=>{sel.x+=d[0]*step;sel.y+=d[1]*step})}else if(e.key=='Delete')remove();
 else if(e.ctrlKey&&e.code=='KeyD'){e.preventDefault();change(()=>{S().els.push(sel={...sel,x:sel.x+20,y:sel.y+20})})}});
addEventListener('resize',()=>{if(mode=='sl'&&!ws.hidden&&!box.querySelector('.mqs-show'))scene()});
})(0);
