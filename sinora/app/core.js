/* SINORA — النواة: اللغة، المشروع، التراجع، الحفظ، الاستيراد، وعمليات المقاطع */
window.S={};
(()=>{
const $=s=>document.querySelector(s);
const L=(a,e)=>document.documentElement.lang=='en'?e:a;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function h(tag,props,...kids){const x=document.createElement(tag);if(props)for(const[k,v]of Object.entries(props)){if(v==null||v===false)continue;if(k=='class')x.className=v;else if(k=='style')x.style.cssText=v;else if(k in x&&k!='list')x[k]=v;else x.setAttribute(k,v)}
 for(const c of kids.flat(Infinity))if(c!=null&&c!==false)x.append(c);return x}
/* أيقونات مرسومة */
const IC={play:'M7 4l13 8-13 8z',pause:'M7 4h4v16H7zM13 4h4v16h-4z',start:'M6 5h2v14H6zM20 5v14L9 12z',end:'M16 5h2v14h-2zM4 5l11 7-11 7z',
 select:'M5 3l14 9-7 1-3 7z',razor:'M9.6 7.6a3 3 0 1 0-1.4 1.4L11 12l-2.800 3a3 3 0 1 0 1.400 1.400L12 14l7 7h2v-1L9.600 7.600zM6 8a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zm0 11a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zM19 3l-6 6 2 2 6-6V3z',
 split:'M11 2h2v20h-2zM3 7h6v10H3zM15 7h6v10h-6z',trash:'M9 3h6l1 2h5v2H3V5h5zM5 9h14l-1 12H6z',ripple:'M3 5h2v14H3zM21 12l-7-6v4H7v4h7v4z',
 magnet:'M5 3h5v9a2 2 0 0 0 4 0V3h5v9a7 7 0 0 1-14 0zM5 6h5M14 6h5',undo:'M9 5L3 11l6 6v-4h5a5 5 0 0 1 5 5v2h2v-2a7 7 0 0 0-7-7H9z',redo:'M15 5l6 6-6 6v-4h-5a5 5 0 0 0-5 5v2H3v-2a7 7 0 0 1 7-7h5z',
 plus:'M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z',lock:'M7 10V7a5 5 0 0 1 10 0v3h2v11H5V10zm2 0h6V7a3 3 0 0 0-6 0z',unlock:'M7 10V7a5 5 0 0 1 9.800-1.400l-1.900.6A3 3 0 0 0 9 7v3h10v11H5V10z',
 sound:'M3 9h4l5-5v16l-5-5H3zM15 8.500a5 5 0 0 1 0 7M17.500 6a8.500 8.500 0 0 1 0 12',mute:'M3 9h4l5-5v16l-5-5H3zM15 9l6 6M21 9l-6 6',
 eye:'M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',off:'M3 3l18 18M4 9c3 6 13 6 16 0',
 note:'M5 3h11l4 4v14H5zM8 10h9M8 14h9M8 18h5',marker:'M6 3h12v13l-6 5-6-5z',fit:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',zin:'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 15l5 5M10 7v6M7 10h6',zout:'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 15l5 5M7 10h6',loop:'M17 2l4 4-4 4V7H7v5H5V5h12zM7 22l-4-4 4-4v3h10v-5h2v7H7z',rec:'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z'};
const STROKE=new Set(['sound','mute','off','note','fit','zin','zout','magnet']);
const icon=n=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ic'+(STROKE.has(n)?' st':''));const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',IC[n]);s.append(p);return s};

const masterDef=()=>({eq:[0,0,0,0,0,0,0,0,0,0],comp:false,thr:-18,ratio:3,att:10,rel:200,makeup:0,lim:true,ceil:-1,rev:0,room:1.6,hum:0,gain:0});
const track=(type,name)=>({id:uid(),type,name:name||'',mute:false,solo:false,lock:false,hide:false,vol:1,pan:0,clips:[]});
function blank(mode='video',set={}){const P={app:'sinora',v:2,name:'',mode,set:{w:1920,h:1080,fps:30,q:12,sr:48000,ch:2,target:-16,bits:16,...set},media:[],tracks:[],markers:[],notes:[],master:masterDef()};
 P.tracks=mode=='video'?[track('video'),track('video'),track('audio'),track('audio')]:[track('audio'),track('audio'),track('audio')];return P}
let P=blank();
const U={sel:new Set(),tsel:null,time:0,playing:false,px:60,snap:true,ripple:false,tool:'select',in:null,out:null,loop:false,view:'main'};

/* ---- أحداث ---- */
const subs=[];const on=f=>subs.push(f);
let due=0;const paintSoon=()=>due||=requestAnimationFrame(()=>{due=0;subs.forEach(f=>f())});
const render=()=>{if(due){cancelAnimationFrame(due);due=0}subs.forEach(f=>f())};
function changed(){render();autosave();S.audio?.refresh()}

/* ---- التراجع ---- */
let undoS=[],redoS=[];
const snapshot=()=>JSON.stringify({tracks:P.tracks,markers:P.markers,master:P.master,set:P.set});
function commit(){const s=snapshot();if(undoS[undoS.length-1]!==s){undoS.push(s);if(undoS.length>200)undoS.shift();redoS=[]}}
function restore(from,to){if(!from.length)return toast(L('مفيش خطوات تانية.','Nothing more.'));to.push(snapshot());Object.assign(P,JSON.parse(from.pop()));
 for(const id of[...U.sel])if(!find(id))U.sel.delete(id);changed()}
const undo=()=>restore(undoS,redoS),redo=()=>restore(redoS,undoS);

/* ---- الحفظ التلقائي: المشروع في localStorage والملفات نفسها في IndexedDB ---- */
let dbp;const db=()=>dbp||=new Promise((res,rej)=>{const r=indexedDB.open('sinora-media',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const idb=async(mode,fn)=>{const d=await db();return new Promise((res,rej)=>{const t=d.transaction('f',mode),r=fn(t.objectStore('f'));t.oncomplete=()=>res(r.result);t.onerror=t.onabort=()=>rej(t.error)})};
const meta=m=>({id:m.id,name:m.name,size:m.size,type:m.type,dur:m.dur,w:m.w,h:m.h});
const serialize=()=>JSON.stringify({...P,media:P.media.map(meta)});
let saveT=0,savedAt='',saveErr=false;
function autosave(){clearTimeout(saveT);saveT=setTimeout(flush,350)}
function flush(){clearTimeout(saveT);saveT=0;try{localStorage.sinora2=serialize();savedAt=new Date().toLocaleTimeString(L('ar-EG','en-GB'),{hour:'2-digit',minute:'2-digit'});saveErr=false}catch{saveErr=true}
 const n=$('#saved');if(n){n.textContent=saveErr?L('⚠ الحفظ التلقائي وقف (المساحة مليانة)','⚠ Autosave failed (storage full)'):L('اتحفظ تلقائي ','Autosaved ')+savedAt;n.classList.toggle('bad',saveErr)}}
addEventListener('pagehide',()=>saveT&&flush());

/* مشاريع النسخ القديمة (v1) */
function migrate(o){if(!o||o.app&&o.app!='sinora')throw 0;if(o.v==2){const d=blank(o.mode);return{...d,...o,set:{...d.set,...o.set},master:{...d.master,...o.master}}}
 if(!o.tr||!o.media)throw 0;const s=o.set||{},[a,b]=(s.ar||'16:9').split(':'),m=+s.res||1080;
 const N=blank('video',{w:Math.round(a/b>=1?m*a/b:m),h:Math.round(a/b>=1?m:m*b/a),fps:+s.fps||30,q:+s.q||12});
 N.media=o.media.map(x=>({id:uid(),name:x.name,size:x.size,dur:x.dur,type:x.pic?'video':'audio'}));
 const conv=(list,t)=>{let at=0;for(const c of list||[]){const v=k=>c.steps?.find(s=>s.k==k&&s.on)?.v,sp=v('speed')||1,dur=(c.out-c.in)/sp,x=clip({m:N.media[c.m].id,in:c.in,dur,at,speed:sp,gain:v('gain')??1,fi:v('fadein')||0,fo:v('fadeout')||0,muted:t.type=='video'&&!!s.mute});
   for(const k of['bass','mid','treble','hp','lp','echo'])if(v(k)!=null)x.fx[k]=v(k);for(const k of['light','contrast','sat','sepia','blur','hue'])if(v(k)!=null)x.look[k]=v(k);
   for(const k of['px','py','rot','flip','fill'])if(c[k]!=null)x.tx[{px:'x',py:'y'}[k]||k]=c[k];if(c.sc)x.tx.s=c.sc;t.clips.push(x);at+=dur}};
 conv(o.tr.v,N.tracks[1]);conv(o.tr.a,N.tracks[2]);
 for(const it of o.tr.o||[]){if(it.type=='sound'){const x=clip({m:N.media[it.m].id,at:it.from,dur:it.dur,gain:it.alpha??1});place(N,N.tracks[3],x)}
  else if(it.type!='image'){const x=clip({type:it.type=='bar'?'rect':it.type,at:it.from,dur:it.dur,text:it.text,color:it.color,size:it.size,back:it.back,alpha:it.alpha??1});x.tx.x=(it.x??.5)-.5;x.tx.y=(it.y??.5)-.5;if(it.type=='bar')x.wide=true;place(N,N.tracks[0],x)}}
 return N}
function load(p){P=p;undoS=[];redoS=[];U.sel.clear();U.time=0;U.in=U.out=null;U.tsel=null;U.view='main';S.audio?.reset();relink()}
async function relink(){const p=P;for(const m of p.media){if(m.url)continue;try{const f=await idb('readonly',s=>s.get(m.id));if(f){m.file=f;m.url=URL.createObjectURL(f)}}catch{}}if(p==P){paintSoon();S.audio?.refresh()}}

/* ---- الملفات: بيتعرف على النوع لوحده ---- */
const kindOf=(type,name='')=>/^image\//.test(type)||/\.(png|jpe?g|webp|gif|bmp)$/i.test(name)?'image':/^audio\//.test(type)||/\.(mp3|wav|ogg|m4a|flac|aac|opus)$/i.test(name)?'audio':'video';
function probe(file){return new Promise(res=>{const url=URL.createObjectURL(file),base={id:uid(),name:file.name,size:file.size,file,url};
 if(kindOf(file.type,file.name)=='image'){const i=new Image();i.onload=()=>res({...base,type:'image',dur:5,w:i.width,h:i.height});i.onerror=()=>res(null);i.src=url;return}
 const el=document.createElement('video');el.preload='metadata';
 const done=()=>res(isFinite(el.duration)&&el.duration>0?{...base,dur:el.duration,type:el.videoWidth?'video':'audio',w:el.videoWidth,h:el.videoHeight}:null);
 el.onloadedmetadata=()=>{if(el.duration==Infinity){el.ontimeupdate=()=>{el.ontimeupdate=null;done()};el.currentTime=1e101}else done()};el.onerror=()=>res(null);el.src=url})}
async function importFiles(files){const list=[...files],out=[],bad=[];if(!list.length)return out;toast(L('بقرا الملفات…','Reading files…'));
 for(const f of list){const m=await probe(f);if(!m){bad.push(f.name);continue}
  const old=P.media.find(x=>x.name==m.name&&x.size==m.size);let x=m;if(old){Object.assign(old,m,{id:old.id});x=old}else P.media.push(m);out.push(x);
  idb('readwrite',s=>s.put(f,x.id)).catch(()=>toast(L('الملف كبير على التخزين المؤقت؛ هتحتاج تستورده تاني بعد قفل الصفحة.','Too big to cache; re-import it after reload.')))}
 changed();toast(bad.length?L('ما قدرتش أقرا: ','Could not read: ')+bad.join('، '):L(`اتضاف ${out.length} ملف`,`Added ${out.length} file(s)`)+' · '+out.map(m=>typeName(m.type)).join('، '));return out}
const typeName=t=>({video:L('فيديو','video'),audio:L('صوت','audio'),image:L('صورة','image')})[t];
const media=id=>P.media.find(m=>m.id==id);

/* ---- المقاطع والمسارات ---- */
function clip(p){return{id:uid(),type:'media',at:0,in:0,dur:3,speed:1,gain:1,fi:0,fo:0,muted:false,rev:false,denoise:0,alpha:1,fx:{},look:{},tx:{},anim:{},...p}}
const find=id=>{for(const t of P.tracks){const c=t.clips.find(c=>c.id==id);if(c)return{t,c}}};
const selected=()=>[...U.sel].map(find).filter(Boolean);
const total=()=>P.tracks.reduce((n,t)=>t.clips.reduce((n,c)=>Math.max(n,c.at+c.dur),n),0);
const hit=(t,at,dur,skip)=>t.clips.find(c=>!skip?.has(c.id)&&at<c.at+c.dur-1e-4&&at+dur>c.at+1e-4);
/* أقرب مكان فاضي للمقطع، من غير ما نحرك أي مقطع تاني */
function freeAt(t,at,dur,skip){at=Math.max(0,at);if(!hit(t,at,dur,skip))return at;const cand=[0];for(const c of t.clips)if(!skip?.has(c.id))cand.push(c.at+c.dur,c.at-dur);
 return cand.filter(x=>x>=0&&!hit(t,x,dur,skip)).sort((a,b)=>Math.abs(a-at)-Math.abs(b-at))[0]??total()}
function place(proj,t,c){if(hit(t,c.at,c.dur)){let n=proj.tracks.find(x=>x.type==t.type&&!hit(x,c.at,c.dur));if(!n){n=track(t.type);t.type=='video'?proj.tracks.unshift(n):proj.tracks.push(n)}t=n}t.clips.push(c);return t}
function addTrack(type){commit();const t=track(type);if(type=='video')P.tracks.unshift(t);else P.tracks.push(t);U.tsel=t.id;changed();return t}
/* نوع المسار المناسب للملف */
const laneFor=m=>P.mode=='audio'||m.type=='audio'?'audio':'video';
function insert(c,type,at,trackId){let t=P.tracks.find(t=>t.id==trackId&&t.type==type&&!t.lock);
 c.at=Math.max(0,at);
 if(t){if(U.ripple){const over=t.clips.find(x=>x.at<c.at&&x.at+x.dur>c.at);if(over)c.at=over.at+over.dur;for(const x of t.clips)if(x.at>=c.at-1e-4)x.at+=c.dur}else c.at=freeAt(t,c.at,c.dur)}
 else{const list=P.tracks.filter(x=>x.type==type&&!x.lock);t=(type=='video'?[...list].reverse():list).find(x=>!hit(x,c.at,c.dur));if(!t){t=track(type);type=='video'?P.tracks.unshift(t):P.tracks.push(t)}}
 t.clips.push(c);U.sel=new Set([c.id]);U.tsel=t.id;return t}
function addMedia(m,at=U.time,trackId){if(!m.url){$('#files').click();return}
 if(P.mode=='audio'&&m.type=='image')return toast(L('ده مشروع صوت، الصور مالهاش مكان فيه.','Audio project: images are not used.'));
 commit();const t=insert(clip({m:m.id,dur:m.dur}),laneFor(m),at,trackId);changed();return t}
function addItem(p,at=U.time){commit();const c=clip({color:'#ffffff',size:.1,dur:3,anim:{in:'fade',out:'fade'},...p});const top=P.tracks.find(t=>t.type=='video'&&!t.lock&&!hit(t,at,c.dur));insert(c,'video',at,top?.id);changed();return c}
const srcSpan=c=>c.dur*c.speed;
/* قص مقطع عند زمن معين */
function cut(t,c,at){if(at<=c.at+.02||at>=c.at+c.dur-.02)return;const a=at-c.at,right=structuredClone(c);right.id=uid();right.at=at;right.dur=c.dur-a;right.fi=0;right.anim={...c.anim,in:''};
 if(c.type=='media'){if(c.rev){c.in+=(c.dur-a)*c.speed}else right.in=c.in+a*c.speed}
 c.dur=a;c.fo=0;c.anim={...c.anim,out:''};c.fi=Math.min(c.fi,a);right.fo=Math.min(right.fo,right.dur);t.clips.push(right);return right}
const editable=()=>selected().filter(x=>!x.t.lock);
function split(){let list=editable().filter(x=>U.time>x.c.at&&U.time<x.c.at+x.c.dur);
 if(!list.length)list=P.tracks.filter(t=>!t.lock).flatMap(t=>t.clips.filter(c=>U.time>c.at&&U.time<c.at+c.dur).map(c=>({t,c})));
 if(!list.length)return toast(L('حط المؤشر فوق مقطع الأول.','Put the playhead over a clip.'));commit();const made=list.map(x=>cut(x.t,x.c,U.time)).filter(Boolean);U.sel=new Set(made.map(c=>c.id));changed()}
/* المسح: المكان بيفضل فاضي إلا لو الترحيل شغال */
function remove(ripple=U.ripple){const list=editable();if(!list.length)return toast(L('اختار مقطع الأول (أو المسار مقفول).','Select a clip first (or the track is locked).'));commit();
 for(const{t,c}of list.sort((a,b)=>b.c.at-a.c.at)){t.clips.splice(t.clips.indexOf(c),1);if(ripple)for(const x of t.clips)if(x.at>=c.at+c.dur-1e-4)x.at-=c.dur}
 U.sel.clear();changed();toast(ripple?L('اتمسح واللي بعده اترحّل.','Deleted and rippled.'):L('اتمسح، ومكانه فاضي.','Deleted; the gap stays.'))}
function rangeDelete(ripple){const a=U.in,b=U.out;if(a==null||b==null||b<=a)return toast(L('حدد نطاق: I للبداية وO للنهاية (أو Shift+سحب على المسطرة).','Set a range with I and O (or Shift-drag the ruler).'));commit();
 for(const t of P.tracks){if(t.lock)continue;for(const c of[...t.clips])cut(t,c,a);for(const c of[...t.clips])cut(t,c,b);
  t.clips=t.clips.filter(c=>!(c.at>=a-.021&&c.at+c.dur<=b+.021));if(ripple)for(const c of t.clips)if(c.at>=b-.021)c.at=Math.max(a,c.at-(b-a))}
 U.sel.clear();U.in=U.out=null;U.time=a;changed()}
function closeGaps(){const ids=U.tsel?[U.tsel]:P.tracks.map(t=>t.id);commit();for(const t of P.tracks){if(!ids.includes(t.id)||t.lock)continue;let at=0;for(const c of[...t.clips].sort((a,b)=>a.at-b.at)){c.at=at;at+=c.dur}}changed()}
function trimTo(edge){const list=(editable().length?editable():P.tracks.filter(t=>!t.lock).flatMap(t=>t.clips.map(c=>({t,c})))).filter(x=>U.time>x.c.at+.02&&U.time<x.c.at+x.c.dur-.02);
 if(!list.length)return toast(L('حط المؤشر جوه المقطع.','Put the playhead inside the clip.'));commit();for(const{t,c}of list){const r=cut(t,c,U.time);t.clips.splice(t.clips.indexOf(edge=='in'?c:r),1);if(edge=='in'){U.sel.delete(c.id);U.sel.add(r.id)}}changed()}
let board=[];
function copy(){const l=selected();if(!l.length)return;const min=Math.min(...l.map(x=>x.c.at));board=l.map(x=>({type:x.t.type,tid:x.t.id,c:{...structuredClone(x.c),at:x.c.at-min}}));toast(L(`اتنسخ ${l.length}`,`Copied ${l.length}`))}
function paste(at=U.time){if(!board.length)return;commit();const ids=[];for(const b of board){const c={...structuredClone(b.c),id:uid()};insert(c,b.type,at+b.c.at,b.tid);ids.push(c.id)}U.sel=new Set(ids);changed()}
function duplicate(){const l=editable();if(!l.length)return;commit();const ids=[];for(const{t,c}of l){const n={...structuredClone(c),id:uid()};insert(n,t.type,c.at+c.dur,t.id);ids.push(n.id)}U.sel=new Set(ids);changed()}

let toastT;function toast(msg){const n=$('#toast');if(!n)return;n.textContent=msg;n.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>n.classList.remove('on'),2800)}
function download(blob,name){const a=h('a',{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
const fname=()=>(P.name||'sinora').replace(/[^\p{L}\p{N} ._-]/gu,'').trim()||'sinora';
const tc=(t,frames)=>{const m=Math.floor(t/60),s=Math.floor(t%60),f=Math.floor(t%1*(frames?P.set.fps:100));return[m,s,f].map(n=>String(n).padStart(2,'0')).join(':')};

/* ترجمات SRT */
async function importSRT(file){const txt=(await file.text()).replace(/\r/g,''),sec=s=>s.trim().split(/[:,.]/).reduce((n,x,i)=>n+ +x*[3600,60,1,.001][i],0),cues=[];
 for(const b of txt.split(/\n\n+/)){const l=b.split('\n'),i=l.findIndex(x=>x.includes('-->'));if(i<0)continue;const[a,z]=l[i].split('-->').map(sec);if(z>a)cues.push({a,z,text:l.slice(i+1).join(' ').replace(/<[^>]+>/g,'')})}
 if(!cues.length)return toast(L('ملف الترجمة فاضي أو مش SRT.','No subtitles found.'));commit();const t=track('video',L('ترجمة','Subtitles'));P.tracks.unshift(t);
 for(const q of cues){const c=clip({type:'text',text:q.text,at:q.a,dur:q.z-q.a,size:.055,color:'#ffffff',back:true,sub:true});c.tx.y=.38;c.at=freeAt(t,c.at,c.dur);t.clips.push(c)}changed();toast(L(`اتضاف ${cues.length} سطر ترجمة`,`Added ${cues.length} subtitles`))}
function exportSRT(){const f=s=>{const ms=Math.round(s*1000),p=(n,w=2)=>String(n).padStart(w,'0');return`${p(ms/3600000|0)}:${p(ms/60000%60|0)}:${p(ms/1000%60|0)},${p(ms%1000,3)}`};
 const l=P.tracks.flatMap(t=>t.clips).filter(c=>c.sub).sort((a,b)=>a.at-b.at);if(!l.length)return toast(L('مفيش سطور ترجمة.','No subtitle lines.'));
 download(new Blob([l.map((c,i)=>`${i+1}\n${f(c.at)} --> ${f(c.at+c.dur)}\n${c.text}\n`).join('\n')]),fname()+'.srt')}

Object.assign(S,{$,L,h,uid,clamp,icon,U,on,render,paintSoon,changed,commit,undo,redo,canUndo:()=>undoS.length,canRedo:()=>redoS.length,autosave,flush,serialize,migrate,load,blank,track,clip,find,selected,total,hit,freeAt,addTrack,addMedia,addItem,insert,cut,split,remove,rangeDelete,closeGaps,trimTo,copy,paste,duplicate,srcSpan,importFiles,media,kindOf,typeName,laneFor,toast,download,fname,tc,importSRT,exportSRT,idb});
Object.defineProperty(S,'P',{get:()=>P});
})();
