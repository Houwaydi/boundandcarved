/* SINORA — التايملاين: مسارات حرة، سحب ناعم، قص، تلاشي، نطاق، وإفلات ذكي */
(()=>{
const{$,U,L,h,clamp,icon,toast}=S;
const HEAD=176,MIN=.1;
const root=$('#tl'),content=h('div',{id:'tlc'}),corner=h('div',{id:'corner'}),ruler=h('canvas',{id:'ruler'}),top=h('div',{id:'toprow'},corner,h('div',{id:'rwrap'},ruler)),rows=h('div',{id:'rows'}),
 head=h('div',{id:'playhead'},h('i')),snapline=h('div',{id:'snapline'}),ghost=h('div',{id:'ghost'}),marquee=h('div',{id:'marquee'}),hint=h('div',{id:'emptyhint'});
content.append(top,rows,head,snapline,ghost,marquee,hint);root.append(content);
const rowEls=new Map(),clipEls=new Map();
const x2t=clientX=>Math.max(0,(clientX-content.getBoundingClientRect().left-HEAD)/U.px);
const width=()=>Math.max(root.clientWidth-HEAD,(S.total()+Math.max(10,(root.clientWidth-HEAD)/U.px*.4))*U.px);

/* ---- رسمة الموجة والمصغرات ---- */
const peaks=new Map(),thumbs=new Map(),RATE=100;
function peaksOf(m){if(peaks.has(m.id))return peaks.get(m.id);peaks.set(m.id,null);S.audio.raw(m).then(b=>{if(!b){peaks.set(m.id,false);return}const d=b.getChannelData(0),step=Math.round(b.sampleRate/RATE),a=new Float32Array(Math.ceil(d.length/step));
 for(let i=0;i<a.length;i++){let v=0;for(let j=i*step;j<(i+1)*step&&j<d.length;j+=4)v=Math.max(v,Math.abs(d[j]));a[i]=v}peaks.set(m.id,a);S.paintSoon()});return null}
function thumbsOf(m){if(thumbs.has(m.id))return thumbs.get(m.id);const list=[];thumbs.set(m.id,list);
 if(m.type=='image'){const i=new Image();i.onload=()=>{list.push(i);S.paintSoon()};i.src=m.url;return list}
 const v=h('video',{muted:true,preload:'auto',src:m.url}),N=8;let n=0;const go=()=>v.currentTime=Math.min(m.dur-.05,(n+.2)*m.dur/N);
 v.onloadeddata=go;v.onseeked=()=>{const c=h('canvas',{height:54,width:Math.max(20,54*v.videoWidth/v.videoHeight|0)});c.getContext('2d').drawImage(v,0,0,c.width,c.height);list.push(c);S.paintSoon();if(++n<N)go();else v.removeAttribute('src')};return list}
/* بنرسم الجزء الظاهر بس من كل مقطع */
function drawClip(el,t,c){const cv=el.cv,left=c.at*U.px,w=c.dur*U.px,H=el.offsetHeight||60,v0=Math.max(0,root.scrollLeft-left-200),v1=Math.min(w,root.scrollLeft+root.clientWidth-left+200);
 if(v1<=v0){cv.width=1;return}const W=Math.ceil(v1-v0);cv.style.left=v0+'px';cv.style.width=W+'px';cv.width=W;cv.height=H;const g=cv.getContext('2d'),m=c.type=='media'&&S.media(c.m);if(!m||!m.url)return;
 const pic=t.type=='video'&&m.type!='audio';
 if(pic){const list=thumbsOf(m);if(list.length){const tw=list[0].width*(H*.62/list[0].height);for(let x=Math.floor(v0/tw)*tw;x<v1;x+=tw){const src=c.in+x/U.px*c.speed,i=m.type=='image'?0:clamp(Math.floor(src/m.dur*8),0,list.length-1);g.drawImage(list[Math.min(i,list.length-1)],x-v0,0,tw,H*.62)}}}
 if(m.type=='image')return;const p=peaksOf(m);if(!p)return;const top=pic?H*.62:14,hh=H-top,mid=top+hh/2;g.fillStyle=getComputedStyle(el).getPropertyValue('--wave')||'#fff8';
 for(let x=0;x<W;x++){const off=(x+v0)/U.px,src=c.rev?c.in+(c.dur-off)*c.speed:c.in+off*c.speed,a=Math.floor(src*RATE),z=Math.max(a+1,Math.floor(a+c.speed/U.px*RATE));let v=0;for(let i=a;i<z;i++)v=Math.max(v,p[i]||0);
  const k=c.muted?0:c.gain*Math.min(1,c.fi?off/c.fi:1,c.fo?(c.dur-off)/c.fo:1),y=Math.max(.5,Math.min(1,v*k)*hh/2);g.fillRect(x,mid-y,1,y*2)}}

/* ---- رؤوس المسارات (قايمة التحكم الجانبية) ---- */
function headFor(t,n){const tog=(key,ic,title,cls='')=>h('button',{class:'tg '+cls+(t[key]?' on':''),title,'data-k':key,onclick:()=>{S.commit();t[key]=!t[key];S.changed()}},icon(ic));
 const name=t.name||(t.type=='video'?L('صورة ','Video '):L('صوت ','Audio '))+n;
 return[h('div',{class:'tname'},h('b',{textContent:(t.type=='video'?'V':'A')+n}),h('span',{textContent:name,title:L('دبل كليك لتغيير الاسم','Double-click to rename'),ondblclick:()=>S.ui.rename(t)}),h('button',{class:'tg more',title:L('خيارات المسار','Track options'),onclick:e=>S.ui.trackMenu(t,e.clientX,e.clientY)},'⋮')),
  h('div',{class:'tbtns'},tog('lock',t.lock?'lock':'unlock',L('قفل المسار','Lock track')),tog('mute',t.mute?'mute':'sound',L('كتم الصوت','Mute'),'m'),h('button',{class:'tg s'+(t.solo?' on':''),title:L('سولو: اسمع المسار ده لوحده','Solo'),onclick:()=>{S.commit();t.solo=!t.solo;S.changed()}},'S'),t.type=='video'?tog('hide',t.hide?'off':'eye',L('إخفاء الصورة','Hide picture')):null),
  h('input',{class:'tvol',type:'range',min:0,max:2,step:.01,value:t.vol,title:L('مستوى المسار (دبل كليك = 100%)','Track level (double-click = 100%)'),onpointerdown:()=>S.commit(),oninput:e=>{t.vol=+e.target.value;S.audio.refresh()},onchange:()=>S.changed(),ondblclick:()=>{S.commit();t.vol=1;S.changed()}}),
  h('i',{class:'tmeter'})]}

function label(c){if(c.type=='text')return c.text;if(c.type=='rect')return L('مستطيل','Box');if(c.type=='circle')return L('دايرة','Circle');const m=S.media(c.m);return m?(m.url?'':L('(مفقود) ','(missing) '))+m.name:'?'}
function render(){const P=S.P;if(!root.offsetParent)return;const W=width();content.style.width=HEAD+W+'px';
 const live=new Set(),liveRows=new Set(),counts={video:P.tracks.filter(t=>t.type=='video').length,audio:0};
 let vi=counts.video,order=0;
 for(const t of P.tracks){if(P.mode=='audio'&&t.type=='video'&&!t.clips.length)continue;liveRows.add(t.id);let r=rowEls.get(t.id);
  if(!r){r={el:h('div',{class:'row'}),head:h('div',{class:'head'}),lane:h('div',{class:'lane'})};r.el.append(r.head,r.lane);r.el.dataset.id=t.id;rowEls.set(t.id,r)}
  const n=t.type=='video'?vi--:++counts.audio,key=JSON.stringify([t.name,t.mute,t.solo,t.lock,t.hide,t.vol,n,document.documentElement.lang]);
  if(r.key!=key){r.key=key;r.head.replaceChildren(...headFor(t,n))}
  r.el.className='row '+t.type+(t.lock?' locked':'')+(U.tsel==t.id?' cur':'')+(!S.audio.audible(t)?' muted':'')+(t.hide?' hidden':'');
  if(rows.children[order]!==r.el)rows.insertBefore(r.el,rows.children[order]||null);order++;
  for(const c of t.clips){live.add(c.id);let el=clipEls.get(c.id);
   if(!el){el=h('div',{class:'clip new'},h('canvas'),h('span',{class:'cl'}),h('span',{class:'cd'}),h('i',{class:'fi'}),h('i',{class:'fo'}),h('i',{class:'fh l'}),h('i',{class:'fh r'}),h('i',{class:'eh l'}),h('i',{class:'eh r'}));el.dataset.id=c.id;el.cv=el.firstChild;clipEls.set(c.id,el);setTimeout(()=>el.classList.remove('new'),250)}
   if(el.parentNode!==r.lane)r.lane.append(el);const m=c.type=='media'&&S.media(c.m);
   el.classList.toggle('on',U.sel.has(c.id));el.dataset.kind=c.type!='media'?'item':!m?'audio':m.type=='image'?'image':t.type=='audio'?'audio':m.type;el.classList.toggle('lost',c.type=='media'&&!m?.url);
   el.style.left=c.at*U.px+'px';el.style.width=Math.max(2,c.dur*U.px)+'px';el.children[1].textContent=label(c);el.children[2].textContent=c.dur.toFixed(1)+'s'+(c.speed!=1?' ×'+c.speed:'')+(Object.keys(c.fx).length||Object.keys(c.look).length||c.denoise?' ✦':'')+(c.muted?' 🔇':'');
   el.title=label(c);const fi=Math.min(c.fi,c.dur)*U.px,fo=Math.min(c.fo,c.dur)*U.px;el.querySelector('.fi').style.width=fi+'px';el.querySelector('.fo').style.width=fo+'px';el.querySelector('.fh.l').style.left=fi+'px';el.querySelector('.fh.r').style.right=fo+'px';
   drawClip(el,t,c)}}
 for(const[id,el]of clipEls)if(!live.has(id)){el.remove();clipEls.delete(id)}
 for(const[id,r]of rowEls)if(!liveRows.has(id)){r.el.remove();rowEls.delete(id)}
 corner.textContent=S.tc(U.time,true);
 hint.textContent=S.total()?'':L('اسحب فيديو أو صوت أو صورة هنا — هيتعرف على النوع وينزله في مساره','Drop video, audio or images here — the type is detected automatically');hint.hidden=!!S.total();
 drawRuler();place()}
function drawRuler(){const w=Math.max(10,root.clientWidth-HEAD),r=devicePixelRatio||1,sl=root.scrollLeft;ruler.style.width=w+'px';ruler.width=w*r;ruler.height=28*r;const g=ruler.getContext('2d');g.scale(r,r);
 const css=getComputedStyle(document.body),acc=css.getPropertyValue('--acc'),dim=css.getPropertyValue('--dim');
 if(U.in!=null||U.out!=null){const a=(U.in??0)*U.px-sl,b=(U.out??S.total())*U.px-sl;g.fillStyle=acc;g.globalAlpha=.28;g.fillRect(a,0,b-a,28);g.globalAlpha=1;g.fillRect(a,0,2,28);g.fillRect(b-2,0,2,28)}
 const step=[.1,.2,.5,1,2,5,10,15,30,60,120,300,600].find(s=>s*U.px>=70)||900;g.fillStyle=dim;g.strokeStyle=dim;g.font='10px ui-monospace,monospace';g.direction='ltr';
 for(let i=Math.floor(sl/U.px/step);i*step*U.px<sl+w;i++){const t=i*step,x=t*U.px-sl;g.fillRect(x,16,1,12);g.fillText(step<1?t.toFixed(1)+'s':Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'),x+4,13);for(let k=1;k<5;k++)g.fillRect(x+k*step*U.px/5,23,1,5)}
 for(const m of S.P.markers){const x=m.t*U.px-sl;g.fillStyle=m.color||acc;g.beginPath();g.moveTo(x-5,14);g.lineTo(x+5,14);g.lineTo(x+5,21);g.lineTo(x,27);g.lineTo(x-5,21);g.fill()}}
function place(){head.style.transform=`translateX(${HEAD+U.time*U.px}px)`;head.classList.toggle('off',U.time*U.px<root.scrollLeft-1);corner.textContent=S.tc(U.time,true)}
S.video.onTime(()=>{place();if(U.playing){const x=U.time*U.px,vis=root.clientWidth-HEAD;if(x>root.scrollLeft+vis*.88||x<root.scrollLeft)root.scrollLeft=x-vis*.12}
 for(const[id,r]of rowEls){const an=S.audio.stripMeter(id),bar=r.head.querySelector('.tmeter');if(!bar)continue;let p=0;if(an&&U.playing){const d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);for(const v of d)p=Math.max(p,Math.abs(v))}bar.style.setProperty('--p',Math.min(1,p))}});
let sd=0;root.addEventListener('scroll',()=>sd||=requestAnimationFrame(()=>{sd=0;drawRuler();place();for(const t of S.P.tracks)for(const c of t.clips){const el=clipEls.get(c.id);el&&drawClip(el,t,c)}}));

/* ---- تكبير ناعم حوالين مؤشر الماوس ---- */
let zt;const still=()=>{content.classList.add('still');clearTimeout(zt);zt=setTimeout(()=>content.classList.remove('still'),220)};
function zoom(factor,clientX){still();const r=root.getBoundingClientRect(),x=clientX==null?HEAD+(r.width-HEAD)/2:clientX-r.left,t=(root.scrollLeft+x-HEAD)/U.px;U.px=clamp(U.px*factor,1.5,600);content.style.width=HEAD+width()+'px';root.scrollLeft=t*U.px-x+HEAD;S.paintSoon()}
function fit(){still();const t=S.total()||30;U.px=clamp((root.clientWidth-HEAD-30)/t,1.5,600);root.scrollLeft=0;S.render()}
root.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();zoom(Math.exp(-e.deltaY*.0022),e.clientX)}else if(e.altKey||(e.shiftKey&&!e.deltaX)){e.preventDefault();root.scrollLeft+=e.deltaY}},{passive:false});

/* ---- الالتصاق ---- */
function points(skip){const p=[0,U.time,...S.P.markers.map(m=>m.t)];for(const t of S.P.tracks)for(const c of t.clips)if(!skip?.has(c.id))p.push(c.at,c.at+c.dur);if(U.in!=null)p.push(U.in);if(U.out!=null)p.push(U.out);return p}
function snapTo(values,pts,off){let best=null;if(U.snap&&!off)for(const v of values)for(const p of pts){const d=p-v;if(Math.abs(d)*U.px<9&&(!best||Math.abs(d)<Math.abs(best.d)))best={d,p}}
 snapline.style.display=best?'block':'none';if(best)snapline.style.transform=`translateX(${HEAD+best.p*U.px}px)`;return best?best.d:0}

/* سحب عام مع تمرير تلقائي عند الأطراف */
function gesture(e,move,up){let last=e,raf=0,moved=false;const x0=e.clientX,y0=e.clientY,s0=root.scrollLeft;
 const step=()=>{const r=root.getBoundingClientRect(),dx=last.clientX>r.right-40?14:last.clientX<r.left+HEAD+30&&root.scrollLeft>0?-14:0;if(dx&&moved){root.scrollLeft+=dx;run()}raf=requestAnimationFrame(step)};
 const run=()=>move(last,(last.clientX-x0+root.scrollLeft-s0)/U.px,last.clientY-y0);
 const mm=ev=>{last=ev;if(!moved){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<4)return;moved=true}run()};
 const end=ev=>{cancelAnimationFrame(raf);removeEventListener('pointermove',mm);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);snapline.style.display='none';up?.(moved,ev)};
 addEventListener('pointermove',mm);addEventListener('pointerup',end);addEventListener('pointercancel',end);raf=requestAnimationFrame(step)}

top.addEventListener('pointerdown',e=>{if(e.button||!e.target.closest('#rwrap'))return;e.preventDefault();const t=x2t(e.clientX),mk=S.P.markers.find(m=>Math.abs(m.t-t)*U.px<7);
 if(e.shiftKey){U.in=t;U.out=t;gesture(e,ev=>{const x=x2t(ev.clientX);U.in=Math.min(t,x);U.out=Math.max(t,x);drawRuler()},moved=>{if(!moved)U.in=U.out=null;S.render()});return}
 S.video.seek(mk?mk.t:t);gesture(e,ev=>{let x=x2t(ev.clientX);x+=snapTo([x],points().filter(p=>p!=U.time),ev.altKey);S.video.seek(x)})});

rows.addEventListener('pointerdown',e=>{if(e.button)return;const el=e.target.closest('.clip'),row=e.target.closest('.row');if(!row||e.target.closest('.head'))return;const track=S.P.tracks.find(t=>t.id==row.dataset.id);U.tsel=track.id;e.preventDefault();document.activeElement?.blur();
 if(!el){/* مساحة فاضية: مربع تحديد أو نقل المؤشر */
  const c=content.getBoundingClientRect(),ax=e.clientX-c.left,ay=e.clientY-c.top,keep=e.shiftKey?new Set(U.sel):new Set();
  gesture(e,ev=>{const r=content.getBoundingClientRect(),bx=ev.clientX-r.left,by=ev.clientY-r.top,x=Math.min(ax,bx),y=Math.min(ay,by),w=Math.abs(bx-ax),hh=Math.abs(by-ay);Object.assign(marquee.style,{display:'block',left:x+'px',top:y+'px',width:w+'px',height:hh+'px'});
   U.sel=new Set(keep);for(const[id,n]of clipEls){const q=n.getBoundingClientRect();if(q.right-r.left>x&&q.left-r.left<x+w&&q.bottom-r.top>y&&q.top-r.top<y+hh)U.sel.add(id);n.classList.toggle('on',U.sel.has(id))}},
  moved=>{marquee.style.display='none';if(!moved){U.sel=keep;S.video.seek(x2t(e.clientX))}S.render()});return}
 const{t,c}=S.find(el.dataset.id);
 if(e.ctrlKey||e.metaKey||e.shiftKey){U.sel.has(c.id)?U.sel.delete(c.id):U.sel.add(c.id);S.render();return}
 if(!U.sel.has(c.id))U.sel=new Set([c.id]);
 if(t.lock){S.render();return toast(L('المسار مقفول. افتح القفل من الجنب.','Track is locked. Unlock it on the side.'))}
 if(U.tool=='razor'){let at=x2t(e.clientX);at+=snapTo([at],[U.time,...S.P.markers.map(m=>m.t)],e.altKey);snapline.style.display='none';S.commit();const r=S.cut(t,c,at);r&&(U.sel=new Set([r.id]));S.changed();return}
 S.render();const cls=e.target.classList,m=c.type=='media'&&S.media(c.m),orig=structuredClone(c);
 if(cls.contains('fh')){const left=cls.contains('l');S.commit();gesture(e,(ev,dt)=>{if(left)c.fi=clamp(orig.fi+dt,0,c.dur-c.fo);else c.fo=clamp(orig.fo-dt,0,c.dur-c.fi);S.paintSoon()},()=>S.changed());return}
 if(cls.contains('eh')){const left=cls.contains('l'),others=t.clips.filter(k=>k!=c),pts=points(new Set([c.id])),free=!m||m.type=='image';let committed=false;
  const prevEnd=Math.max(0,...others.filter(k=>k.at+k.dur<=orig.at+1e-4).map(k=>k.at+k.dur)),nextAt=Math.min(Infinity,...others.filter(k=>k.at>=orig.at+orig.dur-1e-4).map(k=>k.at));
  gesture(e,(ev,dt)=>{if(!committed){S.commit();committed=true}
   const srcBefore=free?Infinity:(orig.rev?m.dur-orig.in-orig.dur*orig.speed:orig.in)/orig.speed,srcAfter=free?Infinity:(orig.rev?orig.in:m.dur-orig.in-orig.dur*orig.speed)/orig.speed;
   if(left){let at=clamp(orig.at+dt,Math.max(prevEnd,orig.at-srcBefore),orig.at+orig.dur-MIN);at+=snapTo([at],pts,ev.altKey);const d=at-orig.at;c.at=at;c.dur=orig.dur-d;if(!free&&!orig.rev)c.in=orig.in+d*orig.speed}
   else{let end=clamp(orig.at+orig.dur+dt,orig.at+MIN,Math.min(nextAt,orig.at+orig.dur+srcAfter));end+=snapTo([end],pts,ev.altKey);c.dur=end-orig.at;if(!free&&orig.rev)c.in=orig.in-(c.dur-orig.dur)*orig.speed}
   c.fi=Math.min(c.fi,c.dur);c.fo=Math.min(c.fo,c.dur);S.paintSoon()},moved=>{if(!moved)return;
    if(U.ripple){const d=c.dur-orig.dur;if(left){c.at=orig.at;for(const k of others)if(k.at>orig.at)k.at+=d}else for(const k of others)if(k.at>orig.at)k.at+=d}S.changed()});return}
 /* تحريك مقطع أو أكتر */
 const group=S.selected().filter(x=>!x.t.lock).map(x=>({...x,at:x.c.at,el:clipEls.get(x.c.id)})),ids=new Set(group.map(x=>x.c.id)),pts=points(ids),minAt=Math.min(...group.map(x=>x.at));let dt=0,target=t;
 gesture(e,(ev,d)=>{dt=Math.max(-minAt,d);dt+=snapTo(group.flatMap(x=>[x.at+dt,x.at+x.c.dur+dt]),pts,ev.altKey);
  const under=document.elementsFromPoint(ev.clientX,ev.clientY).find(n=>n.classList?.contains('row'));const tt=under&&S.P.tracks.find(x=>x.id==under.dataset.id);target=tt&&tt.type==t.type&&!tt.lock?tt:t;
  for(const g of group){const dy=g.t==t&&target!=t?rowEls.get(target.id).el.offsetTop-rowEls.get(t.id).el.offsetTop:0;g.el.classList.add('drag');g.el.style.transform=`translate(${dt*U.px}px,${dy}px)`}
  if(group.length==1){const at=S.freeAt(target,c.at+dt,c.dur,ids);showGhost(target,at,c.dur,'')}},
 moved=>{ghost.style.display='none';for(const g of group){g.el.classList.remove('drag');g.el.style.transform=''}if(!moved)return;S.commit();
  for(const g of group){const dest=g.t==t?target:g.t;g.t.clips.splice(g.t.clips.indexOf(g.c),1);g.dest=dest}
  /* لو حد مش لاقي مكان في مجموعة، نزيح المجموعة كلها لنفس المسافة */
  let shift=dt;for(let i=0;i<20;i++){const bad=group.find(g=>S.hit(g.dest,g.at+shift,g.c.dur,ids));if(!bad)break;shift=S.freeAt(bad.dest,bad.at+shift,bad.c.dur,ids)-bad.at}
  for(const g of group){g.c.at=Math.max(0,g.at+shift);g.dest.clips.push(g.c)}U.tsel=target.id;S.changed()})});
function showGhost(t,at,dur,text){const r=rowEls.get(t.id);if(!r)return;Object.assign(ghost.style,{display:'block',left:HEAD+at*U.px+'px',top:r.el.offsetTop+rows.offsetTop+'px',width:Math.max(30,dur*U.px)+'px',height:r.el.offsetHeight+'px'});ghost.textContent=text}
rows.addEventListener('dblclick',e=>{const el=e.target.closest('.clip');if(!el)return;const{c}=S.find(el.dataset.id);if(c.type=='text')S.ui.editText(c);else S.video.seek(c.at)});

/* ---- الإفلات من الجهاز أو من المكتبة ---- */
let dragMedia=null;
function dragInfo(e){const d=e.dataTransfer;if(d.types.includes('sin/media'))return dragMedia&&{kinds:[dragMedia.type],dur:dragMedia.dur};
 if(!d.types.includes('Files'))return null;return{kinds:[...d.items].filter(i=>i.kind=='file').map(i=>i.type?S.kindOf(i.type):'file'),dur:4}}
root.addEventListener('dragover',e=>{const info=dragInfo(e);if(!info)return;e.preventDefault();e.stopPropagation();const row=e.target.closest('.row'),over=row&&S.P.tracks.find(t=>t.id==row.dataset.id),kind=info.kinds[0]||'file',need=S.P.mode=='audio'||kind=='audio'?'audio':'video';
 const t=over&&(kind=='file'||over.type==need)?over:S.P.tracks.find(t=>t.type==need&&!t.lock);if(!t)return;const at=x2t(e.clientX);root.classList.add('dropping');
 rowEls.forEach((r,id)=>r.el.classList.toggle('accept',S.P.tracks.find(x=>x.id==id)?.type==need&&kind!='file'));
 showGhost(t,S.freeAt(t,at,info.dur),info.dur,(kind=='file'?L('ملف','file'):S.typeName(kind))+(info.kinds.length>1?' +'+(info.kinds.length-1):'')+' ▸ '+S.tc(at,true));e.dataTransfer.dropEffect='copy'});
function endDrop(){ghost.style.display='none';root.classList.remove('dropping');rowEls.forEach(r=>r.el.classList.remove('accept'))}
root.addEventListener('dragleave',e=>{if(!root.contains(e.relatedTarget))endDrop()});
root.addEventListener('drop',async e=>{e.preventDefault();e.stopPropagation();const at=x2t(e.clientX),row=e.target.closest('.row'),tid=row?.dataset.id;endDrop();document.body.classList.remove('drop');
 const id=e.dataTransfer.getData('sin/media');if(id){S.addMedia(S.media(id),at,tid);return}
 const files=[...e.dataTransfer.files],srt=files.filter(f=>/\.srt$/i.test(f.name));for(const f of srt)await S.importSRT(f);
 let pos=at;for(const m of await S.importFiles(files.filter(f=>!srt.includes(f)))){const over=S.P.tracks.find(t=>t.id==tid),t=S.addMedia(m,pos,tid);if(!t)continue;pos+=m.dur;
  if(over&&over.type!=t.type)toast(L(`ده ملف ${S.typeName(m.type)}، نزّلته على مسار ${t.type=='audio'?'الصوت':'الصورة'}.`,`That is ${S.typeName(m.type)}; placed on a ${t.type} track.`))}});
new ResizeObserver(()=>S.paintSoon()).observe(root);
S.timeline={render,zoom,fit,set drag(m){dragMedia=m},endDrop};
})();
