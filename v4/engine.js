/* محرك التعديل المشترك (BACEngine): تحديد، سحب وتكبير وتدوير، زوم وتحريك، إرشاد ولزق، حافظة، قايمة يمين، واختصارات.
   المحرك ما يعرفش أنواع العناصر. الأداة بتدّيله دوال (aabb, draw, hit, resize, ...) وهو يتولى الماوس والكيبورد.
   العنصر = أي object فيه id، ولو lock=true ما يتحركش ولا يتمسح. الإحداثيات بوحدات الصفحة (فوق شمال). */
window.BACEngine=c=>{
const {root,stage,world,page,over}=c,T=c.T,rad=d=>d*Math.PI/180;
const sel=new Set(),MIN=.1,MAX=8;
let drag=null,guides=[],marquee=null,space=false,clip=[],raf=0,zoomTimer=0,last=[0,0],pastes=0,ed=null,fitted=true;
const stamp='bac-'+Math.random().toString(36).slice(2);
const items=()=>c.list(),selected=()=>items().filter(o=>sel.has(o.id)),free=()=>selected().filter(o=>!o.lock),one=()=>sel.size==1?selected()[0]:undefined;
const select=ids=>{sel.clear();for(const i of ids)sel.add(i)};
const coarse=()=>matchMedia('(pointer:coarse)').matches,HS=()=>coarse()?14:7;
const union=l=>{let a=1/0,b=1/0,d=-1/0,e=-1/0;for(const o of l){const [x0,y0,x1,y1]=c.aabb(o);a=Math.min(a,x0);b=Math.min(b,y0);d=Math.max(d,x1);e=Math.max(e,y1)}return[a,b,d,e]};
const at=e=>{const r=over.getBoundingClientRect(),s=c.size();return[(e.clientX-r.left)*s.w/r.width,(e.clientY-r.top)*s.h/r.height]};

/* ---------- المقابض ---------- */
function handles(){const l=selected(),z=c.zoom();if(!l.length||l.some(o=>o.lock))return[];
 if(l.length==1)return c.handles(l[0],z);
 const [a,b,d,e]=union(l),m=(a+d)/2;return[{k:'g',p:[a,b],an:[d,e]},{k:'g',p:[d,b],an:[a,e]},{k:'g',p:[a,e],an:[d,b]},{k:'g',p:[d,e],an:[a,b]},{k:'grot',p:[m,b-26/z]}]}
const handleAt=(x,y)=>handles().find(h=>Math.hypot(h.p[0]-x,h.p[1]-y)<=HS()*1.4/c.zoom());

/* ---------- الرسم ---------- */
function draw(){raf=0;const s=c.size();if(!s)return;const x=over.getContext('2d'),k=over.width/s.w,z=c.zoom();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,over.width,over.height);x.setTransform(k,0,0,k,0,0);
 if(ed&&!items().includes(ed.o))endEdit(true);for(const o of items())if(o!==ed?.o)c.draw(x,o);
 const l=selected();x.save();x.lineWidth=1.5/z;x.fillStyle='#fff';
 for(const o of l){x.strokeStyle=o.lock?'#e8710a':'#1a73e8';x.setLineDash([4/z,3/z]);const b=c.box(o);
  if(b){x.save();x.translate(b.x,b.y);x.rotate(rad(b.rot));x.strokeRect(-b.w/2,-b.h/2,b.w,b.h);if(l.length==1&&!o.lock){x.beginPath();x.moveTo(0,-b.h/2);x.lineTo(0,-b.h/2-26/z);x.stroke()}x.restore()}
  else if(l.length>1||o.lock){const [a,q,d,e]=c.aabb(o);x.strokeRect(a,q,d-a,e-q)}}
 x.setLineDash([]);x.strokeStyle='#1a73e8';
 if(l.length>1){const [a,b,d,e]=union(l);x.strokeRect(a,b,d-a,e-b)}
 if(!ed){const r=HS()*.75/z;for(const h of handles()){x.beginPath();x.arc(...h.p,r,0,7);x.fill();x.stroke()}}
 x.strokeStyle='#e0218a';x.lineWidth=1/z;for(const [axis,v] of guides){x.beginPath();axis=='x'?(x.moveTo(v,0),x.lineTo(v,s.h)):(x.moveTo(0,v),x.lineTo(s.w,v));x.stroke()}
 if(marquee){const [a,b,d,e]=marquee;x.fillStyle='#1a73e822';x.fillRect(a,b,d-a,e-b);x.strokeStyle='#1a73e8';x.strokeRect(a,b,d-a,e-b)}
 x.restore();bar()}
const paint=()=>{raf||=requestAnimationFrame(draw)};

/* ---------- الكتابة في المكان ----------
   الأداة بتدّي: textStyle(o) و setText(o,str). خانة كتابة فوق الصفحة بنفس الخط والمقاس والزاوية */
function place(){if(!ed)return;const z=c.zoom(),t=c.textStyle(ed.o),a=ed.area,st=a.style,w=t.w+(t.wrap?t.size*.05:t.size*1.2),x=t.wrap?-t.w/2:-w/2+(t.align=='right'?-t.size*.6:t.align=='left'?t.size*.6:0);
 /* !important علشان ستايل الموقع العام ما يغيّرش مقاس الخط */
 for(const [k,v] of Object.entries({left:t.x*z+'px',top:t.y*z+'px',width:w*z+'px',height:(t.h+t.size*.4)*z+'px',transform:`rotate(${t.rot}deg) translate(${x*z}px,${(-t.h/2+t.dy)*z}px)`,
  'font-family':t.family,'font-size':t.size*z+'px','font-weight':'400','line-height':String(t.lh),'text-align':t.align,color:t.color,opacity:String(t.opacity),'font-style':t.italic?'italic':'normal','white-space':t.wrap?'pre-wrap':'pre'}))st.setProperty(k,v,'important');a.dir=t.dir}
function edit(o,all){if(ed?.o===o)return;endEdit();if(!c.textStyle||o.lock)return;const a=document.createElement('textarea');a.className='bx-edit';a.spellcheck=false;a.value=o.text;a.setAttribute('aria-label',T('اكتب النص','Type the text'));
 ed={o,area:a,marked:false};select([o.id]);page.append(a);place();a.focus({preventScroll:true});all?a.select():a.setSelectionRange(a.value.length,a.value.length);
 a.oninput=()=>{if(!ed.marked){c.mark();ed.marked=true}c.setText(o,a.value);place();c.changed()};
 a.onkeydown=e=>{if(e.key=='Escape'||e.key=='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();e.stopPropagation();endEdit()}};c.changed()}
function endEdit(gone){if(!ed)return;const {o,area,marked}=ed;ed=null;area.remove();
 /* كلام فاضي بيتشال */
 if(!gone&&!o.text.trim()){const l=items(),i=l.indexOf(o);if(i>=0){if(!marked)c.mark();l.splice(i,1);sel.delete(o.id)}}c.changed()}

/* ---------- الشريط الصغير جنب التحديد ----------
   الأداة بتدّي bar(list) → [{id,label,type,value,options,set}] أو null */
const tip=document.createElement('div');tip.className='bx-bar';tip.hidden=true;document.body.append(tip);
let ctl=[],sig='';
function build(list){tip.textContent='';for(const f of list){const i=document.createElement(f.type=='select'?'select':f.type=='toggle'||f.type=='button'?'button':'input');i.dataset.f=f.id;i.title=f.label;i.setAttribute('aria-label',f.label);
  const set=v=>ctl.find(x=>x.id==f.id).set(v);
  if(f.type=='select'){for(const [v,n] of f.options)i.add(new Option(n,v));i.onchange=()=>set(i.value)}
  else if(f.type=='toggle'||f.type=='button'){i.type='button';i.textContent=f.text;i.onpointerdown=e=>e.preventDefault();i.onclick=()=>{const x=ctl.find(x=>x.id==f.id);x.set(x.type=='toggle'?!x.value:true)}}
  else{i.type=f.type;if(f.type=='number'){i.min=4;i.max=600}i.oninput=()=>{if(f.type=='number'){const v=+i.value;if(v>=4&&v<=600)set(v)}else set(i.value)}}
  tip.append(i)}}
function bar(){const l=selected(),list=l.length&&!drag&&c.active()&&c.bar?.(l);if(!list){tip.hidden=true;return}
 ctl=list;const s=list.map(f=>f.id+f.label).join();if(s!=sig){sig=s;build(list)}
 for(const f of list){const i=tip.querySelector('[data-f="'+f.id+'"]');if(f.type=='toggle'){i.classList.toggle('on',!!f.value);i.setAttribute('aria-pressed',!!f.value)}else if(f.type!='button'&&i!==document.activeElement)i.value=f.value}
 const [a,b,d,e]=union(l),z=c.zoom(),p=page.getBoundingClientRect(),r=stage.getBoundingClientRect(),vt=Math.max(0,r.top),vb=Math.min(innerHeight,r.bottom),top=p.top+b*z,bot=p.top+e*z;
 if(bot<vt||top>vb||p.left+d*z<r.left||p.left+a*z>r.right){tip.hidden=true;return}
 tip.hidden=false;const W=tip.offsetWidth,H=tip.offsetHeight;let y=top-H-40;if(y<vt+2)y=bot+14;y=Math.max(vt+2,Math.min(y,vb-H-2));
 tip.style.left=Math.max(4,Math.min(p.left+(a+d)/2*z-W/2,innerWidth-W-4))+'px';tip.style.top=y+'px'}
/* لو المستخدم راح لأداة تانية أو الرئيسية، الشريط يختفي */
for(const el of[root,document.getElementById('h4'),document.getElementById('launch')])el&&new MutationObserver(()=>{hideMenu();bar()}).observe(el,{attributes:true});
stage.addEventListener('scroll',paint);addEventListener('scroll',paint,true);addEventListener('resize',paint);

/* ---------- الإرشاد واللزق ---------- */
function targets(skip){const s=c.size(),X=[0,s.w/2,s.w],Y=[0,s.h/2,s.h];for(const o of items()){if(skip.has(o.id))continue;const [a,b,d,e]=c.aabb(o);X.push(a,(a+d)/2,d);Y.push(b,(b+e)/2,e)}return[X,Y]}
/* أقرب هدف لأي نقطة من points: يرجّع فرق التصحيح والخط اللي يترسم */
function near(points,list){let best=null;const lim=6/c.zoom();for(const p of points)for(const t of list){const d=t-p;if(Math.abs(d)<=lim&&(!best||Math.abs(d)<Math.abs(best[0])))best=[d,t]}return best}

/* ---------- الزوم والتحريك ---------- */
function layout(){const s=c.size();if(!s)return;place();const z=c.zoom();page.style.width=s.w*z+'px';page.style.height=s.h*z+'px';world.style.padding=Math.round(stage.clientHeight/2)+'px '+Math.round(stage.clientWidth/2)+'px'}
/* النقطة اللي تحت المؤشر بتفضل مكانها. الصفحة بتتمط فورا، وإعادة رسمها الحادة بعد ما الزوم يهدى */
function zoomTo(z,cx,cy){if(!c.size())return;fitted=false;const r=stage.getBoundingClientRect();cx??=r.left+r.width/2;cy??=r.top+r.height/2;
 z=Math.max(MIN,Math.min(MAX,z));const a=page.getBoundingClientRect(),old=c.zoom(),px=(cx-a.left)/old,py=(cy-a.top)/old;
 c.setZoom(z);layout();const b=page.getBoundingClientRect();stage.scrollLeft+=b.left+px*z-cx;stage.scrollTop+=b.top+py*z-cy;paint();
 clearTimeout(zoomTimer);zoomTimer=setTimeout(()=>c.render(),140);c.zoomed?.()}
function centre(){fitted=true;layout();stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2}
function fit(){const s=c.size();if(!s)return;c.setZoom(Math.max(MIN,Math.min(MAX,(stage.clientWidth-40)/s.w,(stage.clientHeight-40)/s.h)));centre();paint();c.render();c.zoomed?.()}
/* لو مساحة الصفحة اتغيرت (ملء الشاشة، إخفاء لوحة): لو كانت ملائمة تفضل ملائمة */
let seen='';new ResizeObserver(()=>{const now=stage.clientWidth+'x'+stage.clientHeight;if(now==seen||!stage.clientWidth||!c.size())return;seen=now;fitted?fit():(layout(),paint())}).observe(stage);
stage.addEventListener('wheel',e=>{if(!c.size())return;e.preventDefault();const u=e.deltaMode==1?16:e.deltaMode==2?stage.clientHeight:1;
 if(e.shiftKey&&!e.ctrlKey){stage.scrollLeft+=(e.deltaY||e.deltaX)*u;return}
 zoomTo(c.zoom()*Math.exp(-Math.max(-120,Math.min(120,e.deltaY*u))*(e.ctrlKey?.008:.0018)),e.clientX,e.clientY)},{passive:false});

/* ---------- الماوس واللمس ---------- */
const startPan=e=>{drag={k:'pan',x:e.clientX,y:e.clientY,id:e.pointerId};over.style.cursor=stage.style.cursor='grabbing'};
stage.addEventListener('pointerdown',e=>{if(!c.size()||drag||e.target===ed?.area&&e.button!=1)return;hideMenu();
 if(e.button==1||space&&e.button==0){e.preventDefault();e.stopImmediatePropagation();stage.setPointerCapture(e.pointerId);startPan(e);return}
 if(e.button>0)return;
 /* ضغطة بره الصفحة: المقابض اللي طالعة بره تتمسك، وغير كده يتلغى التحديد */
 if(e.target!==over&&e.target!==world&&e.target!==stage&&e.target!==page&&e.target.tagName!='CANVAS')return;
 const r=stage.getBoundingClientRect();if(e.clientX>r.left+stage.clientWidth||e.clientY>r.top+stage.clientHeight)return;
 e.preventDefault();endEdit();over.focus({preventScroll:true});stage.setPointerCapture(e.pointerId);down(e)},true);
function down(e){const [x,y]=at(e),id=e.pointerId;c.gesture?.();
 if(c.tool()!='select'){const n=c.create(x,y,e);if(n)drag={k:'new',n,id};return paint()}
 const h=handleAt(x,y);
 if(h){const l=selected();drag={k:'handle',h,x,y,id,from:l.map(o=>structuredClone(o)),objs:l,t:targets(sel),box:union(l)};return}
 const hit=c.hit(x,y,sel),more=e.shiftKey||e.ctrlKey||e.metaKey;
 if(hit){const was=sel.has(hit.id);if(more){was?sel.delete(hit.id):sel.add(hit.id)}else if(!was)select([hit.id]);
  const l=free();drag=sel.has(hit.id)&&l.length?{k:'move',x,y,id,objs:l,from:l.map(o=>structuredClone(o)),box:union(l),t:targets(sel),click:was&&!more&&sel.size>1?hit.id:null}:null}
 else if(e.pointerType=='touch'){if(!more)sel.clear();startPan(e)}
 else{if(!more)sel.clear();drag={k:'marquee',x,y,id,keep:new Set(sel)}}
 c.changed()}
const restore=()=>drag.objs.forEach((o,i)=>Object.assign(o,structuredClone(drag.from[i])));
stage.addEventListener('pointermove',e=>{last=[e.clientX,e.clientY];
 if(!drag){if(!c.size()||space)return;const [x,y]=at(e);over.style.cursor=stage.style.cursor=c.tool()!='select'?'crosshair':handleAt(x,y)?'pointer':c.hit(x,y,sel)?'move':'default';return}
 if(e.pointerId!=drag.id)return;
 if(drag.k=='pan'){stage.scrollLeft+=drag.x-e.clientX;stage.scrollTop+=drag.y-e.clientY;drag.x=e.clientX;drag.y=e.clientY;return}
 const [x,y]=at(e),z=c.zoom();
 if(drag.k=='new'){drag.n.move(x,y,e);return paint()}
 if(drag.k=='marquee'){marquee=[Math.min(x,drag.x),Math.min(y,drag.y),Math.max(x,drag.x),Math.max(y,drag.y)];const [a,b,d,f]=marquee;
  select([...drag.keep,...items().filter(o=>{if(o.lock)return false;const q=c.aabb(o);return q[0]<d&&q[2]>a&&q[1]<f&&q[3]>b}).map(o=>o.id)]);c.changed();return}
 if(!drag.moved){if(Math.hypot(x-drag.x,y-drag.y)*z<3)return;c.mark();drag.moved=true}
 guides=[];const snap=!e.altKey;
 if(drag.k=='move'){restore();let dx=x-drag.x,dy=y-drag.y;if(e.shiftKey)Math.abs(dx)>Math.abs(dy)?dy=0:dx=0;
  const [a,b,d,f]=drag.box;if(snap){const sx=near([a+dx,(a+d)/2+dx,d+dx],drag.t[0]),sy=near([b+dy,(b+f)/2+dy,f+dy],drag.t[1]);if(sx){dx+=sx[0];guides.push(['x',sx[1]])}if(sy){dy+=sy[0];guides.push(['y',sy[1]])}}
  for(const o of drag.objs)c.move(o,dx,dy)}
 else{const h=drag.h;
  if(h.k=='g'){restore();const [ax,ay]=h.an,k=Math.max(.05,((x-ax)*(h.p[0]-ax)+(y-ay)*(h.p[1]-ay))/((h.p[0]-ax)**2+(h.p[1]-ay)**2||1));for(const o of drag.objs)c.scaleAbout(o,k,ax,ay)}
  else if(h.k=='grot'){restore();const [a,b,d,f]=drag.box,cx=(a+d)/2,cy=(b+f)/2;let g=(Math.atan2(y-cy,x-cx)-Math.atan2(drag.y-cy,drag.x-cx))*180/Math.PI;if(e.shiftKey)g=Math.round(g/15)*15;for(const o of drag.objs)c.rotateAbout(o,g,cx,cy)}
  else{let px=x,py=y;const o=drag.objs[0];if(snap&&h.k!='rot'&&!(o.rot%180)){const sx=h.ax===0?null:near([x],drag.t[0]),sy=h.ay===0?null:near([y],drag.t[1]);if(sx){px=sx[1];guides.push(['x',sx[1]])}if(sy){py=sy[1];guides.push(['y',sy[1]])}}
   c.resize(o,drag.from[0],h,px,py,e)}}
 c.changed()});
function up(e){if(!drag||e.pointerId!=drag.id)return;const d=drag;drag=null;guides=[];marquee=null;stage.style.cursor=over.style.cursor=space?'grab':'default';
 if(d.k=='new')d.n.end();else if(d.click&&!d.moved)select([d.click]);c.changed()}
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
stage.addEventListener('dblclick',e=>{if(!c.size()||c.tool()!='select')return;const [x,y]=at(e),o=c.hit(x,y,sel);if(o&&!o.lock){select([o.id]);c.changed();if(o.type=='text')edit(o)}});

/* ---------- الأوامر ---------- */
const run=fn=>{const l=free();if(!l.length)return;c.mark();fn(l);c.changed()};
function insert(list,dx,dy){if(!list.length)return;c.mark();const ids=[];for(const o of list){const n=structuredClone(o);n.id=c.newId();delete n.lock;c.move(n,dx,dy);items().push(n);ids.push(n.id)}select(ids);c.changed()}
const A={
 copy(){const l=selected();if(l.length){clip=structuredClone(l);pastes=0}},
 cut(){A.copy();A.del()},
 /* at: نقطة اللصق (من قايمة اليمين)، وإلا بإزاحة بسيطة عن الأصل */
 paste(at){if(!clip.length)return;if(at){const [a,b,d,e]=union(clip);insert(clip,at[0]-(a+d)/2,at[1]-(b+e)/2)}else{pastes++;insert(clip,12*pastes,12*pastes)}},
 dup(){insert(structuredClone(selected()),12,12)},
 del(){run(l=>{const a=items();for(const o of l){a.splice(a.indexOf(o),1);sel.delete(o.id)}})},
 up(){run(l=>{const a=items();for(const o of[...l].reverse()){const i=a.indexOf(o);if(i<a.length-1&&!sel.has(a[i+1].id))[a[i],a[i+1]]=[a[i+1],a[i]]}})},
 down(){run(l=>{const a=items();for(const o of l){const i=a.indexOf(o);if(i>0&&!sel.has(a[i-1].id))[a[i],a[i-1]]=[a[i-1],a[i]]}})},
 top(){run(l=>{const a=items();for(const o of l){a.splice(a.indexOf(o),1);a.push(o)}})},
 bottom(){run(l=>{const a=items();for(const o of[...l].reverse()){a.splice(a.indexOf(o),1);a.unshift(o)}})},
 lock(){const l=selected();if(!l.length)return;c.mark();const on=l.some(o=>!o.lock);for(const o of l)on?o.lock=true:delete o.lock;c.changed()},
 /* عنصر واحد بيتحاذى على الصفحة، وأكتر من عنصر على حدودهم */
 align(k){run(l=>{const s=c.size(),r=l.length>1?union(l):[0,0,s.w,s.h];for(const o of l){const b=c.aabb(o),dx={l:r[0]-b[0],c:(r[0]+r[2]-b[0]-b[2])/2,r:r[2]-b[2]}[k]||0,dy={t:r[1]-b[1],m:(r[1]+r[3]-b[1]-b[3])/2,b:r[3]-b[3]}[k]||0;c.move(o,dx,dy)}})},
 all(){select(items().filter(o=>!o.lock).map(o=>o.id));c.setTool('select');c.changed()},
 none(){sel.clear();c.changed()},
 nudge(dx,dy){const l=free();if(!l.length)return;c.mark('nudge'+[...sel]);for(const o of l)c.move(o,dx,dy);c.changed()},
};

/* ---------- قايمة كليك يمين ---------- */
const menu=document.createElement('div');menu.className='bx-menu';menu.hidden=true;menu.setAttribute('role','menu');document.body.append(menu);
const hideMenu=()=>menu.hidden=true;
function showMenu(cx,cy,point){const l=selected(),n=!l.length,locked=l.length&&l.every(o=>o.lock);menu.textContent='';
 const btn=(parent,label,fn,off,key)=>{const b=document.createElement('button');b.type='button';b.disabled=!!off;b.innerHTML='<span></span><small></small>';b.firstChild.textContent=label;b.lastChild.textContent=key||'';b.onclick=()=>{hideMenu();fn()};parent.append(b);return b};
 const sep=()=>menu.append(document.createElement('hr'));
 btn(menu,T('نسخ','Copy'),A.copy,n,'Ctrl+C');btn(menu,T('قص','Cut'),A.cut,n||locked,'Ctrl+X');btn(menu,T('لصق','Paste'),()=>A.paste(point),!clip.length,'Ctrl+V');btn(menu,T('تكرار','Duplicate'),A.dup,n,'Ctrl+D');btn(menu,T('مسح','Delete'),A.del,n||locked,'Delete');sep();
 btn(menu,T('قدّام','Forward'),A.up,n||locked);btn(menu,T('ورا','Backward'),A.down,n||locked);btn(menu,T('فوق الكل','To front'),A.top,n||locked);btn(menu,T('تحت الكل','To back'),A.bottom,n||locked);sep();
 btn(menu,locked?T('فك القفل','Unlock'):T('قفل','Lock'),A.lock,n);sep();
 const h=document.createElement('small');h.textContent=l.length>1?T('محاذاة العناصر مع بعض','Align items together'):T('محاذاة على الصفحة','Align to page');menu.append(h);
 const g=document.createElement('div');g.className='bx-al';menu.append(g);
 for(const [k,ar,en] of[['r','يمين','Right'],['c','وسط','Center'],['l','شمال','Left'],['t','فوق','Top'],['m','النص','Middle'],['b','تحت','Bottom']])btn(g,T(ar,en),()=>A.align(k),n||locked);
 sep();btn(menu,T('تحديد الكل','Select all'),A.all,!items().length,'Ctrl+A');
 menu.hidden=false;menu.style.left=Math.max(4,Math.min(cx,innerWidth-menu.offsetWidth-4))+'px';menu.style.top=Math.max(4,Math.min(cy,innerHeight-menu.offsetHeight-4))+'px'}
stage.addEventListener('contextmenu',e=>{if(!c.size()||e.target===ed?.area)return;e.preventDefault();endEdit();const [x,y]=at(e),o=c.hit(x,y,sel);c.setTool('select');if(o){if(!sel.has(o.id))select([o.id])}else sel.clear();c.changed();showMenu(e.clientX,e.clientY,[x,y])});
addEventListener('pointerdown',e=>{if(!menu.hidden&&!menu.contains(e.target))hideMenu()},true);

/* ---------- نافذة الاختصارات ---------- */
const help=document.createElement('dialog');help.className='bx-keys';document.body.append(help);
function showKeys(){const rows=[['Ctrl + C / X / V','نسخ / قص / لصق','Copy / cut / paste'],['Ctrl + D','تكرار','Duplicate'],['Ctrl + Z','تراجع','Undo'],['Ctrl + Y · Ctrl+Shift+Z','إعادة','Redo'],['Ctrl + A','تحديد الكل','Select all'],['Delete · Backspace','مسح','Delete'],['← ↑ → ↓','تحريك خطوة صغيرة','Nudge'],['Shift + ← ↑ → ↓','تحريك خطوة أكبر','Bigger nudge'],['Esc','إلغاء التحديد','Deselect'],['?','النافذة دي','This window'],
  [T('عجلة الماوس','Mouse wheel'),'زوم مكان المؤشر','Zoom at pointer'],[T('Shift + العجلة','Shift + wheel'),'تحريك بالعرض','Scroll sideways'],[T('مسافة + سحب','Space + drag'),'تحريك الصفحة','Pan the page'],['Ctrl + 0','ملاءمة الشاشة','Fit to screen'],[T('Shift + كليك','Shift + click'),'تحديد أكتر من عنصر','Multi-select'],[T('Alt أثناء السحب','Alt while dragging'),'من غير لزق','No snapping'],[T('Shift أثناء السحب','Shift while dragging'),'خط مستقيم / زاوية ثابتة','Straight line / fixed angle'],...(c.keys||[])];
 help.innerHTML='<h3></h3><table></table><p><button type="button"></button></p>';help.querySelector('h3').textContent=T('الاختصارات','Shortcuts');
 for(const [k,ar,en] of rows){const tr=help.querySelector('table').insertRow();const a=tr.insertCell(),b=tr.insertCell();a.dir='auto';a.textContent=k;b.textContent=T(ar,en)}
 const b=help.querySelector('button');b.textContent=T('إغلاق','Close');b.onclick=()=>help.close();help.showModal()}

/* ---------- الكيبورد والحافظة ---------- */
const typing=e=>e.target.matches?.('input:not([type=checkbox]):not([type=radio]),textarea,select,[contenteditable]');
const live=()=>c.active()&&!document.querySelector('dialog:modal');
const setSpace=v=>{space=v;stage.style.cursor=over.style.cursor=v?'grab':'default'};
addEventListener('keydown',e=>{if(!live()||typing(e))return;const k=e.key,code=e.code,ctrl=e.ctrlKey||e.metaKey;
 if(code=='Space'){if(!c.size()||e.target.matches?.('button,summary,input,a')&&e.target.matches(':focus-visible'))return;e.preventDefault();if(!space)setSpace(true);return}
 if(ctrl&&(code=='KeyZ'||code=='KeyY')){e.preventDefault();code=='KeyY'||e.shiftKey?c.redo():c.undo()}
 else if(ctrl&&code=='KeyA'){e.preventDefault();A.all()}
 else if(ctrl&&code=='KeyD'){e.preventDefault();A.dup()}
 else if(ctrl&&code=='Digit0'){e.preventDefault();fit()}
 else if((k=='Delete'||k=='Backspace')&&sel.size){e.preventDefault();A.del()}
 else if(k=='Escape'){if(!menu.hidden)return hideMenu();c.escape?.()}
 else if(k=='?'){e.preventDefault();showKeys()}
 else if(k.startsWith('Arrow')&&sel.size){e.preventDefault();const d=e.shiftKey?10:1;A.nudge(k=='ArrowLeft'?-d:k=='ArrowRight'?d:0,k=='ArrowUp'?-d:k=='ArrowDown'?d:0)}});
addEventListener('keyup',e=>{if(e.code=='Space'&&space){e.preventDefault();setSpace(false)}});
addEventListener('blur',()=>{if(space)setSpace(false)});
/* الحافظة: أحداث المتصفح نفسها، علشان لصق صورة أو كلام من برنامج تاني يشتغل */
const clipEvent=(e,cut)=>{if(!live()||typing(e)||!sel.size||String(getSelection()))return;e.preventDefault();A.copy();e.clipboardData.setData('text/plain',clip.map(o=>o.text||'').filter(Boolean).join('\n')||' ');e.clipboardData.setData('text/x-bac',stamp);if(cut)A.del()};
addEventListener('copy',e=>clipEvent(e));addEventListener('cut',e=>clipEvent(e,true));
addEventListener('paste',e=>{if(!live()||typing(e)||!c.size())return;e.preventDefault();const d=e.clipboardData,mine=d.getData('text/x-bac')==stamp,img=[...d.files].filter(f=>f.type.startsWith('image/'));
 if(mine)return A.paste();if(img.length)return c.pasteImages(img);const t=d.getData('text/plain');if(t.trim())return c.pasteText(t);A.paste()});

return{sel,selected,one,select,actions:A,paint,layout,centre,fit,zoomTo,showKeys,hideMenu,edit,endEdit,editing:()=>ed?.o,reset(){endEdit(true);tip.hidden=true;sel.clear();clip=[];drag=null;guides=[];marquee=null;hideMenu()},dragging:()=>!!drag};
};
document.head.insertAdjacentHTML('beforeend',`<style>
.bx-menu{position:fixed;z-index:60;background:var(--card);color:var(--ink);border:1px solid var(--thread);border-radius:10px;padding:6px;width:230px;max-height:calc(100vh - 8px);overflow:auto;box-shadow:0 8px 28px #000a}
.bx-menu[hidden]{display:none}.bx-menu>button{display:flex;justify-content:space-between;align-items:center;width:100%;border:0;background:none;margin:0;min-height:30px;padding:2px 10px;text-align:start}
.bx-menu button:not(:disabled):hover{background:var(--line)}.bx-menu button:disabled{opacity:.35}.bx-menu small{color:var(--mut);direction:ltr}.bx-menu hr{border:0;border-top:1px solid var(--line);margin:4px 0}
.bx-menu>small{display:block;padding:0 10px;direction:inherit}.bx-al{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px}.bx-al button{margin:0;min-height:30px;padding:0}.bx-al small{display:none}
.bx-edit{position:absolute;transform-origin:0 0;margin:0!important;padding:0!important;border:0!important;background:transparent!important;outline:1px dashed #1a73e8;resize:none;overflow:hidden;box-sizing:content-box;min-height:0!important;min-width:0!important;letter-spacing:0;z-index:2;font-kerning:none;font-variant-ligatures:normal;touch-action:auto}
.bx-bar{position:fixed;z-index:50;display:flex;flex-wrap:wrap;gap:3px;align-items:center;max-width:min(560px,96vw);background:var(--card);color:var(--ink);border:1px solid var(--thread);border-radius:10px;padding:5px;box-shadow:0 6px 20px #0009}
.bx-bar[hidden]{display:none}.bx-bar>*{margin:0!important;min-height:30px!important;height:30px;width:auto!important;padding:0 8px!important;font-size:13px}.bx-bar input[type=number]{width:62px!important}.bx-bar input[type=color]{width:34px!important;padding:2px!important}
.bx-bar button.on{outline:2px solid var(--thread);outline-offset:-2px}.bx-bar [data-f=italic]{font-style:italic}.bx-bar [data-f=bold]{font-weight:700}
.bx-keys{background:var(--card);color:var(--ink);border:1px solid var(--thread);border-radius:14px;width:min(520px,94vw);max-height:90vh;overflow:auto}.bx-keys::backdrop{background:#000c}
.bx-keys table{width:100%;border-collapse:collapse}.bx-keys td{padding:5px 8px;border-bottom:1px solid var(--line)}.bx-keys td:first-child{color:var(--thread);white-space:nowrap}
</style>`);

/* ---------- مساحة الشغل المشتركة ----------
   root: حاوية الأداة، head: صفوف الأدوات اللي فوق، side: لوحة الخصائص، stage: منطقة الصفحة.
   ملء الشاشة، إخفاء/إظهار، تغيير المقاس بالسحب، وشريط أدوات ثابت. الاختيارات بتتحفظ في المتصفح. */
window.BACWorkspace=({root,head,side,stage,T,extra=[],onfull})=>{
const KEY='bac-workspace',html=document.documentElement;
let st={side:250,sideOff:false,head:0,headOff:false,rail:0,railOff:false,topOff:false},full=false,fullSide=false;
try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const div=(cls,...kids)=>{const d=document.createElement('div');d.className=cls;d.append(...kids);return d};
const H=div('bx-head',...head),V=div('bx-view'),S=div('bx-side',side),vs=div('bx-split bx-v'),hs=div('bx-split bx-h'),B=div('bx-body',S,vs,V),corner=div('bx-corner'),railSplit=div('bx-split bx-rail');
stage.before(H,hs,B);V.append(stage,corner);root.classList.add('bx-ws');document.body.append(railSplit);
const open=()=>root.hasAttribute('open')&&document.getElementById('h4')?.hidden!==false&&document.getElementById('launch')?.hidden!==false;
const btn=(ar,en,fn,name)=>{const b=document.createElement('button');b.type='button';b.dataset.w=name;b.ar=ar;b.en=en;b.onclick=fn;corner.append(b);return b};
btn('ملء الشاشة','Full screen',()=>setFull(!full),'full');
btn('الأدوات','Tools',()=>{st.headOff=!st.headOff;apply(true)},'head');
btn('الخصائص','Properties',()=>{full?fullSide=!fullSide:st.sideOff=!st.sideOff;apply(true)},'side');
btn('القايمة الجانبية','Side menu',()=>{st.railOff=!st.railOff;apply(true)},'rail');
btn('الشريط العلوي','Top bar',()=>{st.topOff=!st.topOff;apply(true)},'top');
for(const [ar,en,fn,name] of extra)btn(ar,en,fn,name);
function size(){if(full||innerWidth<=760){root.style.height='';return}const top=root.getBoundingClientRect().top+scrollY;root.style.height=Math.max(320,innerHeight-top-36)+'px'}
function apply(save){const on=open(),b=document.body.classList,sideOff=full?!fullSide:st.sideOff;
 root.classList.toggle('bx-full',full);H.hidden=hs.hidden=st.headOff;S.hidden=vs.hidden=sideOff;
 H.style.maxHeight=st.head?st.head+'px':'';S.style.setProperty('--bx-side',st.side+'px');
 b.toggle('bx-norail',on&&st.railOff);b.toggle('bx-notop',on&&st.topOff);b.toggle('bx-rw',on&&!st.railOff&&st.rail>0);b.toggle('bx-lock',on&&full);html.classList.toggle('bx-on',on);
 document.body.style.setProperty('--bx-rail',(st.rail||88)+'px');railSplit.hidden=!on||full||st.railOff;railSplit.style.insetInlineStart=((st.rail||88)-3)+'px';
 const state={full,head:!st.headOff,side:!sideOff,rail:!st.railOff,top:!st.topOff};
 for(const x of corner.children){const k=x.dataset.w;/* نكتب بس لما يتغير: المترجم بيراقب الصفحة */const label=k=='full'&&full?T('خروج من ملء الشاشة','Exit full screen'):T(x.ar,x.en);if(x.textContent!=label)x.textContent=label;if(k in state){x.classList.toggle('on',state[k]);x.setAttribute('aria-pressed',state[k])}if(k=='rail'||k=='top')x.hidden=full}
 if(on)size();if(save)keep()}
function setFull(v){if(v==full)return;full=v;fullSide=false;
 /* ملء شاشة المتصفح لو متاح. لو لأ، الأداة بتغطي النافذة كلها */
 if(v)html.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 apply();onfull?.(v)}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&full)setFull(false)});
function drag(el,move,done){el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);el.onpointermove=m=>{move(m);apply()};el.onpointerup=el.onpointercancel=()=>{el.onpointermove=el.onpointerup=el.onpointercancel=null;keep();done?.()}}}
const rtl=()=>getComputedStyle(root).direction=='rtl',clamp=(v,a,b)=>Math.round(Math.max(a,Math.min(b,v)));
drag(vs,e=>{const r=B.getBoundingClientRect();st.side=clamp(rtl()?r.right-e.clientX:e.clientX-r.left,170,Math.min(520,r.width-200))});
drag(hs,e=>{st.head=clamp(e.clientY-H.getBoundingClientRect().top,42,H.scrollHeight)});
hs.ondblclick=()=>{st.head=0;apply(true)};
drag(railSplit,e=>{st.rail=clamp(rtl()?innerWidth-e.clientX:e.clientX,60,200)},size);
for(const el of[root,document.getElementById('h4'),document.getElementById('launch'),document.documentElement])el&&new MutationObserver(()=>{if(!open()&&full)setFull(false);apply()}).observe(el,{attributes:true,attributeFilter:['open','hidden','lang','dir']});
addEventListener('resize',size);
apply();
return{apply,setFull,isFull:()=>full,open}
};
document.head.insertAdjacentHTML('beforeend',`<style>
#ws #ped.bx-ws[open]{display:flex;flex-direction:column;overflow:visible!important;padding:0!important;margin:0!important;max-width:none;width:auto;border:0;min-height:0}
.bx-head{flex:none;max-height:40%;overflow:auto;padding:4px 8px;background:var(--card);position:sticky;top:56px;z-index:8;min-height:0}
.bx-head .pe-row{margin:3px 0}.bx-head[hidden],.bx-side[hidden],.bx-split[hidden]{display:none!important}
.bx-body{flex:1;display:flex;min-height:0}
.bx-side{flex:none;width:var(--bx-side,250px);overflow:auto;background:var(--card);padding:6px 8px;box-sizing:border-box}
.bx-view{flex:1;min-width:0;min-height:0;position:relative}
#ped .bx-view>#pe-stage{height:100%}
#ped .bx-side>#pe-props{height:auto;overflow:visible;border:0;flex-direction:column;align-items:stretch}
#ped .bx-side #pe-tx{width:100%!important;box-sizing:border-box}
.bx-split{background:var(--line);touch-action:none;flex:none;z-index:7}.bx-split:hover{background:var(--thread)}
.bx-v{width:6px;cursor:col-resize}.bx-h{height:6px;cursor:row-resize}
.bx-rail{position:fixed;inset-block:0;width:6px;cursor:col-resize;background:transparent;z-index:14}
.bx-corner{position:absolute;bottom:18px;inset-inline-start:18px;display:flex;flex-wrap:wrap;gap:4px;max-width:calc(100% - 36px);z-index:4}
.bx-corner button{background:var(--card);color:var(--ink);border:1px solid var(--line);min-height:32px;padding:0 10px;margin:0;font-size:12px;opacity:.92}.bx-corner button.on{border-color:var(--thread)}.bx-corner button[hidden]{display:none}
#ws #ped.bx-ws.bx-full[open]{position:fixed!important;inset:0!important;z-index:45;height:100%!important;background:var(--bg)!important;border-radius:0!important}
#ped.bx-full .bx-head{top:0}#ped.bx-full .bx-head>.pe-files{display:none}
/* من غير كده body بيبقى هو حاوية التمرير، والشريط الثابت ما يثبتش */
html.bx-on,html.bx-on body{overflow:visible!important;overflow-x:clip!important}
html body.bx-lock{overflow:hidden!important}
@media(max-width:760px){.bx-head{max-height:30vh}.bx-h{display:none}}
body.bx-notop{padding-top:0!important}body.bx-notop #tb{display:none}body.bx-notop #h4{top:0}body.bx-notop .bx-head{top:0}
@media(min-width:761px){body.bx-rw{padding-inline-start:var(--bx-rail)!important}body.bx-rw #rail{width:var(--bx-rail)}body.bx-rw #tb{inset-inline-start:var(--bx-rail)}body.bx-rw #rail button{width:calc(var(--bx-rail) - 12px)}
 body.bx-norail{padding-inline-start:0!important}body.bx-norail #rail{display:none}body.bx-norail #tb{inset-inline-start:0}}
@media(max-width:760px){.bx-body{flex-direction:column}.bx-side{width:auto;max-height:180px}.bx-v,.bx-rail{display:none!important}#ped .bx-view>#pe-stage{height:68vh}#ped.bx-full .bx-view>#pe-stage{height:100%}.bx-corner button[data-w=rail]{display:none}}
</style>`);

/* ارتفاع الشريط العلوي بيتغير لو قايمة الأدوات نزلت على سطرين: نبلّغ باقي الصفحة */
(()=>{const run=()=>{const tb=document.getElementById('tb'),ctx=document.getElementById('ctx');if(!tb||!ctx)return;
 const fit=()=>{const k=ctx.children,wrapped=innerWidth>760&&k.length>1&&k[0].offsetTop!==k[k.length-1].offsetTop;tb.classList.toggle('bac-wrapped',wrapped);
  ctx.classList.toggle('bac-more',innerWidth<=760&&ctx.scrollWidth-ctx.clientWidth-Math.abs(ctx.scrollLeft)>4);
  ctx.style.setProperty('--bac-end',getComputedStyle(ctx).direction=='rtl'?'left':'right');
  const h=tb.offsetHeight;if(h&&h!==fit.h){fit.h=h;document.documentElement.style.setProperty('--bac-top',h+'px');dispatchEvent(new Event('resize'))}};
 new ResizeObserver(fit).observe(tb);new MutationObserver(fit).observe(ctx,{childList:true,subtree:true,characterData:true});
 ctx.addEventListener('scroll',fit,{passive:true});addEventListener('resize',fit);fit()};
 document.readyState=='complete'?run():addEventListener('load',run)})();
