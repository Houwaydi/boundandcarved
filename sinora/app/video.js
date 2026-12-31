/* SINORA — المعاينة والرسم وتصدير الفيديو والنقل (تشغيل/إيقاف) */
(()=>{
const{$,U,L,h,clamp,toast}=S;
const cv=h('canvas',{id:'screen'}),pool=new Map(),imgs=new Map();
let rec=null,starting=false;
function img(m){let i=imgs.get(m.url);if(!i){i=new Image();i.onload=()=>draw();i.src=m.url;imgs.set(m.url,i)}return i}
function player(t){let v=pool.get(t.id);if(!v){v=h('video',{muted:true,playsInline:true,preload:'auto'});v.onseeked=v.onloadeddata=()=>{if(!U.playing)draw()};pool.set(t.id,v)}return v}
const active=(t,time)=>t.clips.find(c=>time>=c.at&&time<c.at+c.dur);
function syncPlayers(){let waiting=false;for(const t of S.P.tracks){if(t.type!='video')continue;const c=active(t,U.time),m=c&&c.type=='media'&&S.media(c.m),v=player(t);
 if(!m||m.type!='video'||!m.url||t.hide){v.pause();continue}
 if(v.dataset.u!=m.url){v.src=m.url;v.dataset.u=m.url}
 const want=c.in+(U.time-c.at)*c.speed;v.playbackRate=clamp(c.speed,.1,8);if(v.seeking){waiting=true;continue}
 if(Math.abs(v.currentTime-want)>(U.playing?.25:.02))v.currentTime=want;
 if(U.playing){if(v.paused)v.play().catch(()=>{})}else v.pause();if(v.readyState<2||v.seeking)waiting=true}return waiting}
const LOOK={light:['brightness',1,''],contrast:['contrast',1,''],sat:['saturate',1,''],sepia:['sepia',0,''],gray:['grayscale',0,''],blur:['blur',0,'px'],hue:['hue-rotate',0,'deg'],invert:['invert',0,'']};
const filterOf=(c,scale=1)=>Object.entries(LOOK).map(([k,[f,d,u]])=>{const v=c.look[k]??d;return v==d?'':`${f}(${k=='blur'?v*scale:v}${u})`}).join(' ')||'none';
/* الحركات: دخول وخروج على نص ثانية، وحركة مستمرة طول المقطع */
function motion(c,t,W,H){const r={a:1,dx:0,dy:0,s:1,rot:0},p=t-c.at,d=Math.min(.6,c.dur/2),ease=x=>1-Math.pow(1-clamp(x,0,1),3);
 for(const[kind,k]of[[c.anim.in,ease(p/d)],[c.anim.out,ease((c.dur-p)/d)]]){if(!kind||k>=1)continue;const q=1-k;
  if(kind=='fade')r.a*=k;else if(kind=='right')r.dx+=W*q;else if(kind=='left')r.dx-=W*q;else if(kind=='up')r.dy-=H*q;else if(kind=='down')r.dy+=H*q;
  else if(kind=='zoom'){r.s*=.4+.6*k;r.a*=k}else if(kind=='spin'){r.rot+=q*180;r.s*=k;r.a*=k}else if(kind=='pop'){r.s*=k+Math.sin(k*Math.PI)*.18}}
 const x=c.dur?p/c.dur:0,m=c.anim.move;
 if(m=='kenin')r.s*=1+.18*x;else if(m=='kenout')r.s*=1.18-.18*x;else if(m=='panr')(r.s*=1.15,r.dx+=W*.07*(x*2-1));else if(m=='float')r.dy+=Math.sin(p*2)*H*.015;else if(m=='pulse')r.s*=1+Math.sin(p*5)*.03;else if(m=='shake')(r.dx+=Math.sin(p*47)*W*.004,r.dy+=Math.cos(p*53)*H*.004);
 return r}
/* مقاس العنصر قبل التحويلات */
function sizeOf(g,c,t,W,H){if(c.type=='text'){const s=c.size*H;g.font=`700 ${s}px H,B,sans-serif`;return[g.measureText(c.text||' ').width+s*.5,s*1.5]}
 if(c.type=='rect')return c.wide?[W,c.size*H*1.6]:[c.size*H*4,c.size*H*2.4];if(c.type=='circle'||c.type=='star'||c.type=='tri'||c.type=='square'||c.type=='frame')return[c.size*H*3,c.size*H*3];if(c.type=='line')return[c.size*H*8,c.size*H*.2];
 const m=S.media(c.m);if(!m||!m.url)return[0,0];const src=m.type=='image'?img(m):player(t),sw=src.videoWidth||src.naturalWidth||m.w,sh=src.videoHeight||src.naturalHeight||m.h;if(!sw)return[0,0];
 const k=(c.tx.fill?Math.max:Math.min)(W/sw,H/sh);return[sw*k,sh*k]}
function paint(g,W,H,time){g.save();g.setTransform(1,0,0,1,0,0);g.filter='none';g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,W,H);
 const tracks=S.P.tracks.filter(t=>t.type=='video'&&!t.hide).reverse();
 for(const t of tracks){const c=active(t,time);if(!c)continue;const[w,hh]=sizeOf(g,c,t,W,H);if(!w)continue;const a=motion(c,time,W,H),s=(c.tx.s||1)*a.s,m=c.type=='media'&&S.media(c.m);
  g.save();g.globalAlpha=clamp(c.alpha*a.a,0,1);g.filter=filterOf(c,H/1080);g.translate(W*(.5+(c.tx.x||0))+a.dx,H*(.5+(c.tx.y||0))+a.dy);g.rotate(((c.tx.rot||0)+a.rot)*Math.PI/180);g.scale(c.tx.flip?-s:s,s);
  if(m){const src=m.type=='image'?img(m):player(t);if(m.type=='image'?src.complete&&src.naturalWidth:src.readyState>=2)g.drawImage(src,-w/2,-hh/2,w,hh)}
  else if(c.type=='text'){g.direction=/[\u0590-\u08ff]/.test(c.text)?'rtl':'ltr';g.textAlign='center';g.textBaseline='middle';if(c.back){g.fillStyle='#000b';g.fillRect(-w/2,-hh/2,w,hh)}else{g.shadowColor='#000c';g.shadowBlur=hh*.1}g.fillStyle=c.color;g.font=`700 ${c.size*H}px H,B,sans-serif`;g.fillText(c.text||'',0,0)}
  else if(c.type=='frame'){g.strokeStyle=c.color;g.lineWidth=w*.05;g.strokeRect(-w/2,-hh/2,w,hh)}
  else if(c.type=='star'||c.type=='tri'){const n=c.type=='tri'?3:10;g.fillStyle=c.color;g.beginPath();for(let i=0;i<n;i++){const r=w/2*(n==10&&i%2?.45:1),a=i*2*Math.PI/n-Math.PI/2;g.lineTo(r*Math.cos(a),r*Math.sin(a))}g.fill()}
  else{g.fillStyle=c.color;if(c.type=='circle'){g.beginPath();g.arc(0,0,w/2,0,7);g.fill()}else g.fillRect(-w/2,-hh/2,w,hh)}
  g.restore()}g.restore()}
function fitCanvas(){const box=cv.parentNode;if(!box||!box.clientWidth)return;const{w,h:hh}=S.P.set,k=Math.min((box.clientWidth-20)/w,(box.clientHeight-20)/hh),W=Math.max(40,w*k|0),H=Math.max(30,hh*k|0),r=Math.min(2,devicePixelRatio||1);
 cv.style.width=W+'px';cv.style.height=H+'px';const bw=W*r|0,bh=H*r|0;if(cv.width!=bw||cv.height!=bh){cv.width=bw;cv.height=bh}}
let out;
function draw(){if(rec){paint(out.getContext('2d'),out.width,out.height,U.time)}if(!cv.isConnected||S.P.mode=='audio')return;const g=cv.getContext('2d');paint(g,cv.width,cv.height,U.time);
 if(!U.playing)for(const id of U.sel){const x=S.find(id);if(!x||x.t.type!='video'||x.t.hide||!(U.time>=x.c.at&&U.time<x.c.at+x.c.dur))continue;const[w,hh]=sizeOf(g,x.c,x.t,cv.width,cv.height),s=x.c.tx.s||1;
  g.save();g.translate(cv.width*(.5+(x.c.tx.x||0)),cv.height*(.5+(x.c.tx.y||0)));g.rotate((x.c.tx.rot||0)*Math.PI/180);const W=w*s,H=hh*s;g.strokeStyle='#fff';g.lineWidth=2;g.setLineDash([7,5]);g.strokeRect(-W/2,-H/2,W,H);g.setLineDash([]);g.fillStyle='#ffb547';for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.fillRect(a*W/2-6,b*H/2-6,12,12);g.restore()}}
/* تحريك وتكبير على المعاينة */
function local(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
function pick(px,py){const g=cv.getContext('2d');for(const t of S.P.tracks){if(t.type!='video'||t.hide||t.lock)continue;const c=active(t,U.time);if(!c)continue;const[w,hh]=sizeOf(g,c,t,cv.width,cv.height),s=c.tx.s||1,cx=cv.width*(.5+(c.tx.x||0)),cy=cv.height*(.5+(c.tx.y||0)),a=-(c.tx.rot||0)*Math.PI/180,dx=px-cx,dy=py-cy,x=dx*Math.cos(a)-dy*Math.sin(a),y=dx*Math.sin(a)+dy*Math.cos(a);
 if(Math.abs(x)<=w*s/2+8&&Math.abs(y)<=hh*s/2+8)return{c,t,corner:Math.abs(Math.abs(x)-w*s/2)<16&&Math.abs(Math.abs(y)-hh*s/2)<16,dist:Math.hypot(dx,dy),cx,cy}}}
cv.onpointerdown=e=>{if(e.button)return;const[px,py]=local(e),p=pick(px,py);if(!p){U.sel.clear();S.render();return}U.sel=new Set([p.c.id]);U.tsel=p.t.id;S.render();cv.setPointerCapture(e.pointerId);
 const x0=p.c.tx.x||0,y0=p.c.tx.y||0,s0=p.c.tx.s||1;let moved=false;const near=v=>Math.abs(v)<.015?0:v;
 cv.onpointermove=m=>{const[x,y]=local(m);if(!moved){if(Math.hypot(x-px,y-py)<3)return;moved=true;S.commit()}
  if(p.corner)p.c.tx.s=clamp(s0*Math.hypot(x-p.cx,y-p.cy)/(p.dist||1),.05,10);else{p.c.tx.x=near(x0+(x-px)/cv.width);p.c.tx.y=near(y0+(y-py)/cv.height)}draw()};
 cv.onpointerup=cv.onpointercancel=()=>{cv.onpointermove=cv.onpointerup=cv.onpointercancel=null;if(moved)S.changed()}};
cv.onpointerover=cv.onpointermove;
let burst;cv.addEventListener('wheel',e=>{const l=S.selected().filter(x=>x.t.type=='video'&&!x.t.lock);if(!l.length)return;e.preventDefault();if(!burst)S.commit();clearTimeout(burst);burst=setTimeout(()=>{burst=0;S.changed()},300);
 for(const{c}of l)c.tx.s=clamp((c.tx.s||1)*(e.deltaY<0?1.05:1/1.05),.05,10);draw()},{passive:false});

/* ---- النقل ---- */
const moved=[];const onTime=f=>moved.push(f);const emit=()=>moved.forEach(f=>f());
function frame(){if(!U.playing)return;
 if(rec){const wait=S.P.tracks.some(t=>t.type=='video'&&!t.hide&&(()=>{const c=active(t,U.time),m=c&&S.media(c.m);if(m?.type!='video')return false;const v=player(t);return v.seeking||v.readyState<3})());
  if(wait&&rec.state=='recording'){rec.pause();S.audio.suspend()}else if(!wait&&rec.state=='paused'){rec.resume();S.audio.resume()}}
 U.time=S.audio.clock();const ranged=U.in!=null&&U.out>U.in,end=U.loop&&ranged?U.out:S.total();
 if(U.time>=end){if(U.loop&&!rec){seek(ranged?U.in:0);play();return}U.time=end;pause();if(rec)rec.stop();return}
 syncPlayers();draw();emit();requestAnimationFrame(frame)}
async function play(){if(starting||U.playing)return;if(!S.total())return toast(L('التايملاين فاضي. اسحب ملف عليه الأول.','The timeline is empty. Drop a file first.'));
 starting=true;if(U.time>=S.total()-.02)U.time=0;try{await S.audio.start(U.time)}finally{starting=false}syncPlayers();S.render();requestAnimationFrame(frame)}
function pause(){if(!U.playing)return;U.time=Math.min(S.audio.clock(),S.total());U.playing=false;S.audio.stop();syncPlayers();S.render();emit()}
const toggle=()=>rec?null:U.playing?pause():play();
function seek(t){if(rec)return;const was=U.playing;if(was){U.playing=false;S.audio.stop()}U.time=clamp(t,0,Math.max(S.total(),t<0?0:t));syncPlayers();draw();emit();if(was)play()}

/* ---- تصدير الفيديو: تسجيل بزمن المشروع ---- */
const TYPES=[['mp4','video/mp4;codecs=avc1.640028,mp4a.40.2'],['webm','video/webm;codecs=vp9,opus'],['webm','video/webm;codecs=vp8,opus'],['webm','video/webm'],['mp4','video/mp4;codecs=avc1.42E01E,mp4a.40.2'],['webm','video/webm;codecs=av01,opus']];
const formats=()=>window.MediaRecorder?TYPES.filter(t=>MediaRecorder.isTypeSupported(t[1])):[];
async function exportVideo({q,done,fmt,height=0,rate=0,hear=false}){if(rec)return;const type=formats().find(t=>t[1]==fmt)||formats()[0];if(!type)return toast(L('المتصفح ده ما بيدعمش تصدير الفيديو.','This browser cannot export video.'));
 if(!S.P.tracks.some(t=>t.type=='video'&&t.clips.length))return toast(L('حط فيديو أو صورة على التايملاين الأول.','Add video or images first.'));
 pause();U.time=0;U.sel.clear();const loop=U.loop;U.loop=false;let{w,h:hh,fps}=S.P.set;if(height&&height<hh){w=Math.round(w*height/hh);hh=height}fps=rate||fps;out=h('canvas',{width:w&~1,height:hh&~1});
 S.audio.ensure();const dest=S.audio.ctx.createMediaStreamDestination();S.audio.tap.connect(dest);S.audio.mon.gain.value=hear?1:0;paint(out.getContext('2d'),out.width,out.height,0);
 const stream=out.captureStream(fps);stream.addTrack(dest.stream.getAudioTracks()[0]);const data=[];
 const r=new MediaRecorder(stream,{mimeType:type[1],videoBitsPerSecond:q*1e6*(w*hh)/(1920*1080)*(fps>30?1.4:1)});r.ondataavailable=e=>data.push(e.data);
 r.onstop=()=>{const full=U.time>=S.total()-.05;rec=null;U.loop=loop;S.audio.tap.disconnect(dest);S.audio.mon.gain.value=1;pause();done(full);if(!full)return toast(L('التصدير اتلغى.','Export cancelled.'));
  S.download(new Blob(data,{type:type[1]}),S.fname()+'.'+type[0]);toast(L('الفيديو اتصدّر ','Video exported ')+type[0].toUpperCase())};
 await play();rec=r;r.start(1000);requestAnimationFrame(frame)}
const cancelExport=()=>{if(rec){rec.stop();S.audio.resume()}};
function snapshotPNG(ext='png'){const c=h('canvas',{width:S.P.set.w,height:S.P.set.h});paint(c.getContext('2d'),c.width,c.height,U.time);c.toBlob(b=>S.download(b,S.fname()+'-frame.'+ext),ext=='jpg'?'image/jpeg':'image/'+ext,.97)}
S.video={cv,draw,paint,fitCanvas,syncPlayers,play,pause,toggle,seek,onTime,exportVideo,formats,pool,cancelExport,snapshotPNG,get exporting(){return!!rec},reset(){pool.forEach(v=>{v.pause();v.removeAttribute('src')});pool.clear();imgs.clear()}};
})();
