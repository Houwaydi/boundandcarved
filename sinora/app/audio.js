/* SINORA — محرك الصوت: نفس السلسلة للمعاينة وللتصدير */
(()=>{
const{U,L,toast,clamp}=S;
const BANDS=[31,62,125,250,500,1000,2000,4000,8000,16000];
const db=x=>Math.pow(10,x/20);
const buffers=new Map(),processed=new Map(),BIG=30*60;
let decoder;
/* فك الملف مرة واحدة. الملفات الطويلة جدا بتتشغل من العنصر مباشرة */
function raw(m){if(!m?.url||m.type=='image')return Promise.resolve(null);if(!buffers.has(m.id))buffers.set(m.id,(async()=>{if(m.dur>BIG||m.size>5e8)return null;
  decoder||=new OfflineAudioContext(2,1,48000);return await decoder.decodeAudioData(await(await fetch(m.url)).arrayBuffer())})().catch(()=>null));return buffers.get(m.id)}
const make=(n,len,sr)=>new AudioBuffer({numberOfChannels:n,length:len,sampleRate:sr});
function reversed(b){const o=make(b.numberOfChannels,b.length,b.sampleRate);for(let c=0;c<b.numberOfChannels;c++)o.copyToChannel(b.getChannelData(c).slice().reverse(),c);return o}
function fft(re,im,inv){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let l=2;l<=n;l<<=1){const a=(inv?2:-2)*Math.PI/l,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=l){let cr=1,ci=0;for(let k=0;k<l/2;k++){const x=i+k,y=x+l/2,tr=re[y]*cr-im[y]*ci,ti=re[y]*ci+im[y]*cr;re[y]=re[x]-tr;im[y]=im[x]-ti;re[x]+=tr;im[x]+=ti;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}
 if(inv)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}}
/* تنضيف الوش: بصمة الضوضاء من أهدى أجزاء التسجيل، وبعدين طرحها من الطيف */
async function denoise(b,amount){const N=2048,H=512,win=Float32Array.from({length:N},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/N)),o=make(b.numberOfChannels,b.length,b.sampleRate);
 for(let ch=0;ch<b.numberOfChannels;ch++){const x=b.getChannelData(ch),y=o.getChannelData(ch),frames=Math.max(1,Math.ceil((x.length-N)/H)+1);
  const energy=[];for(let f=0;f<frames;f++){let e=0;for(let i=0;i<N;i+=8){const v=x[f*H+i]||0;e+=v*v}energy.push([e,f])}
  const quiet=energy.filter(e=>e[0]>1e-9).sort((a,b)=>a[0]-b[0]).slice(0,Math.max(4,frames*.1|0)),noise=new Float32Array(N),re=new Float32Array(N),im=new Float32Array(N),prev=new Float32Array(N).fill(1);
  const spec=f=>{for(let i=0;i<N;i++){re[i]=(x[f*H+i]||0)*win[i];im[i]=0}fft(re,im)};
  for(const[,f]of quiet){spec(f);for(let k=0;k<N;k++)noise[k]+=Math.hypot(re[k],im[k])/quiet.length}
  for(let f=0;f<frames;f++){spec(f);for(let k=0;k<N;k++){const mag=Math.hypot(re[k],im[k]),g=Math.max(1-amount*.95,1-amount*2.2*noise[k]/(mag+1e-9)),s=g>prev[k]?g:prev[k]*.6+g*.4;prev[k]=s;re[k]*=s;im[k]*=s}
   fft(re,im,true);for(let i=0;i<N;i++){const p=f*H+i;if(p<y.length)y[p]+=re[i]*win[i]/1.5}
   if(f%400==399){toast(L('بينضّف الوش… ','Removing noise… ')+Math.round((ch+f/frames)/b.numberOfChannels*100)+'%');await new Promise(r=>setTimeout(r))}}}
 return o}
async function bufferFor(c){const m=S.media(c.m);const b=await raw(m);if(!b||(!c.rev&&!c.denoise))return b;const key=c.m+'|'+(c.rev?1:0)+'|'+c.denoise;
 if(!processed.has(key))processed.set(key,(async()=>{let x=b;if(c.denoise)x=await denoise(x,c.denoise);if(c.rev)x=reversed(x);return x})());return processed.get(key)}

/* ---- سلسلة الماستر ---- */
const irs=new WeakMap();
function impulse(ctx,sec){const n=Math.round(ctx.sampleRate*sec),b=ctx.createBuffer(2,n,ctx.sampleRate);let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/1073741823.5-1;
 for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=rnd()*Math.pow(1-i/n,3)}return b}
const F=(ctx,type,f,q)=>{const x=ctx.createBiquadFilter();x.type=type;x.frequency.value=f;if(q)x.Q.value=q;return x};
function chain(...n){for(let i=1;i<n.length;i++)n[i-1].connect(n[i]);return n[n.length-1]}
function masterBus(ctx,dest){const n={in:ctx.createGain(),hum1:F(ctx,'allpass',50,8),hum2:F(ctx,'allpass',100,8),eq:BANDS.map(f=>F(ctx,'peaking',f,1.4)),comp:ctx.createDynamicsCompressor(),makeup:ctx.createGain(),sum:ctx.createGain(),conv:ctx.createConvolver(),wet:ctx.createGain(),gain:ctx.createGain(),lim:ctx.createDynamicsCompressor(),out:ctx.createGain()};
 chain(n.in,n.hum1,n.hum2,...n.eq,n.comp,n.makeup,n.sum,n.gain,n.lim,n.out,dest);chain(n.makeup,n.conv,n.wet,n.sum);return n}
function setMaster(ctx,n,M){n.hum1.type=n.hum2.type=M.hum?'notch':'allpass';n.hum1.frequency.value=M.hum||50;n.hum2.frequency.value=(M.hum||50)*2;
 n.eq.forEach((f,i)=>f.gain.value=M.eq[i]);const c=n.comp;c.threshold.value=M.comp?M.thr:0;c.ratio.value=M.comp?M.ratio:1;c.knee.value=M.comp?6:0;c.attack.value=M.att/1000;c.release.value=M.rel/1000;n.makeup.gain.value=M.comp?db(M.makeup):1;
 if(irs.get(n)!=M.room){irs.set(n,M.room);n.conv.buffer=impulse(ctx,M.room)}n.wet.gain.value=M.rev;n.gain.gain.value=db(M.gain);
 const l=n.lim;l.threshold.value=M.lim?M.ceil:0;l.ratio.value=M.lim?20:1;l.knee.value=0;l.attack.value=.001;l.release.value=.1}
const audible=t=>!t.mute&&(!S.P.tracks.some(x=>x.solo)||t.solo);
function strip(ctx,t,dest){const n={in:ctx.createGain(),pan:ctx.createStereoPanner(),vol:ctx.createGain()};chain(n.in,n.pan,n.vol,dest);setStrip(n,t);return n}
function setStrip(n,t){n.pan.pan.value=t.pan;n.vol.gain.value=audible(t)?t.vol:0}
/* مؤثرات المقطع + غلاف الصوت (دخول وخروج) */
function clipChain(ctx,c,dest,when,off){const x=c.fx,env=ctx.createGain(),nodes=[];
 if(x.hp)nodes.push(F(ctx,'highpass',x.hp));if(x.lp&&x.lp<20000)nodes.push(F(ctx,'lowpass',x.lp));
 for(const[k,type,f]of[['bass','lowshelf',150],['mid','peaking',1500],['treble','highshelf',5000]])if(x[k]){const n=F(ctx,type,f);n.gain.value=x[k];nodes.push(n)}
 if(c.pan){const p=ctx.createStereoPanner();p.pan.value=c.pan;nodes.push(p)}
 nodes.push(env);chain(...nodes,dest);
 if(x.echo){const d=ctx.createDelay(1),fb=ctx.createGain(),w=ctx.createGain();d.delayTime.value=.25;fb.gain.value=.35;w.gain.value=x.echo;chain(env,d,w,dest);chain(d,fb,d)}
 const g=c.muted?0:c.gain,level=p=>g*Math.min(1,c.fi?p/c.fi:1,c.fo?(c.dur-p)/c.fo:1);
 const pts=[off,c.fi,c.dur-c.fo,c.dur].filter(p=>p>=off&&p<=c.dur).sort((a,b)=>a-b);env.gain.setValueAtTime(Math.max(0,level(off)),when);
 for(const p of pts)env.gain.linearRampToValueAtTime(Math.max(0,level(p)),when+(p-off));return nodes[0]}
function voice(ctx,buf,c,dest,start,from){if(c.at+c.dur<=from)return null;const off=Math.max(0,from-c.at),when=start+Math.max(0,c.at-from);
 const src=ctx.createBufferSource();src.buffer=buf;src.playbackRate.value=c.speed;
 const pos=c.rev?buf.duration-(c.in+c.dur*c.speed)+off*c.speed:c.in+off*c.speed;
 src.connect(clipChain(ctx,c,dest,when,off));src.start(when,Math.max(0,pos),Math.max(.001,(c.dur-off)*c.speed));return src}

/* ---- التشغيل المباشر ---- */
let ac,bus,meterL,meterR,spectrum,strips=new Map(),live=[],t0=0,from0=0,gen=0;
function ensure(){if(ac)return ac;ac=new AudioContext();const out=ac.createGain();bus=masterBus(ac,out);const mon=ac.createGain();out.connect(mon);mon.connect(ac.destination);S.audio.mon=mon;
 spectrum=ac.createAnalyser();spectrum.fftSize=4096;spectrum.smoothingTimeConstant=.75;out.connect(spectrum);
 const sp=ac.createChannelSplitter(2);out.channelCount=2;out.channelCountMode='explicit';out.connect(sp);[meterL,meterR]=[0,1].map(i=>{const a=ac.createAnalyser();a.fftSize=1024;sp.connect(a,i);return a});
 S.audio.tap=out;refresh();return ac}
function stripFor(t){let s=strips.get(t.id);if(!s){s=strip(ac,t,bus.in);s.an=ac.createAnalyser();s.an.fftSize=512;s.vol.connect(s.an);strips.set(t.id,s)}return s}
function refresh(){if(!ac)return;setMaster(ac,bus,S.P.master);for(const t of S.P.tracks)setStrip(stripFor(t),t);if(U.playing)schedule(S.audio.clock())}
function stopVoices(){gen++;for(const v of live){try{v.stop()}catch{}}live=[]}
/* لو حصل تعديل أثناء التشغيل بنعيد جدولة المقاطع بس */
let sig='';
function schedule(from){const s=JSON.stringify(S.P.tracks.filter(t=>t.type).map(t=>t.clips.map(c=>[c.id,c.at,c.in,c.dur,c.speed,c.gain,c.fi,c.fo,c.muted,c.rev,c.denoise,c.pan,c.fx,S.media(c.m)?.url])));
 if(s==sig&&live.length)return;sig=s;stopVoices();const my=gen,start=ac.currentTime+.03;
 for(const t of S.P.tracks)for(const c of t.clips){if(c.type!='media'||c.at+c.dur<=from)continue;const m=S.media(c.m);if(!m?.url||m.type=='image')continue;const dest=stripFor(t).in;
  bufferFor(c).then(buf=>{if(my!=gen||!U.playing)return;const now=S.audio.clock(),at=Math.max(from,now);
   if(buf){const v=voice(ac,buf,c,dest,at==from?Math.max(start,ac.currentTime+.005):ac.currentTime+.005,at);v&&live.push(v)}else elementVoice(m,c,dest,my)})}}
function elementVoice(m,c,dest,my){const el=new Audio(m.url);el.preservesPitch=false;el.playbackRate=c.speed;const src=ac.createMediaElementSource(el);
 const go=()=>{if(my!=gen)return;const now=S.audio.clock(),off=Math.max(0,now-c.at);src.connect(clipChain(ac,c,dest,ac.currentTime,off));el.currentTime=c.in+off*c.speed;el.play().catch(()=>{})};
 const a=setTimeout(go,Math.max(0,(c.at-S.audio.clock())*1000)),b=setTimeout(()=>el.pause(),Math.max(0,(c.at+c.dur-S.audio.clock())*1000));
 live.push({stop(){clearTimeout(a);clearTimeout(b);el.pause();src.disconnect()}})}
async function start(from){ensure();await ac.resume();
 /* فك الملفات المطلوبة قبل ما الساعة تبدأ */
 await Promise.all(S.P.tracks.flatMap(t=>t.clips).filter(c=>c.type=='media'&&c.at+c.dur>from).map(bufferFor));
 from0=from;t0=ac.currentTime+.04;sig='';U.playing=true;refresh()}
function stop(){stopVoices();sig=''}
function reset(){stop();buffers.clear();processed.clear();strips.forEach(s=>s.vol.disconnect());strips.clear();refresh()}

/* ---- المزج خارج الوقت الحقيقي ---- */
async function mixdown(from,to){const P=S.P,sr=P.set.sr,tail=P.master.rev?P.master.room:0;
 const ctx=new OfflineAudioContext(P.set.ch,Math.max(1,Math.ceil((to-from+tail)*sr)),sr),out=ctx.createGain(),n=masterBus(ctx,ctx.destination);setMaster(ctx,n,P.master);const missing=new Set();
 for(const t of P.tracks){if(!audible(t))continue;const s=strip(ctx,t,n.in);
  for(const c of t.clips){if(c.type!='media'||c.muted||c.at>=to||c.at+c.dur<=from)continue;const m=S.media(c.m);if(m?.type=='image')continue;const b=await bufferFor(c);if(!b){missing.add(m?.name);continue}
   const cut=Math.min(c.dur,to-c.at);voice(ctx,b,cut<c.dur?{...c,dur:cut,fo:Math.max(0,c.fo-(c.dur-cut)),in:c.rev?c.in+(c.dur-cut)*c.speed:c.in}:c,s.in,0,from)}}
 return{buf:await ctx.startRendering(),missing:[...missing]}}
/* قياس الجهارة LUFS حسب فكرة BS.1770 (ترشيح K وبوابتين) */
async function loudness(buf){const ctx=new OfflineAudioContext(buf.numberOfChannels,buf.length,buf.sampleRate),s=ctx.createBufferSource(),hs=F(ctx,'highshelf',1500),hp=F(ctx,'highpass',38,.5);hs.gain.value=4;s.buffer=buf;chain(s,hs,hp,ctx.destination);s.start();
 const k=await ctx.startRendering(),ch=[...Array(k.numberOfChannels)].map((_,i)=>k.getChannelData(i)),win=Math.round(.4*buf.sampleRate),hop=win>>2,z=[];
 for(let i=0;i+win<=k.length||(!z.length&&i<k.length);i+=hop){let e=0;const end=Math.min(k.length,i+win);for(const d of ch){let a=0;for(let j=i;j<end;j++)a+=d[j]*d[j];e+=a/(end-i)}z.push(e)}
 const lk=e=>-.691+10*Math.log10(e),mean=a=>a.reduce((n,x)=>n+x,0)/a.length;let g=z.filter(e=>lk(e)>-70);if(!g.length)return{lufs:-Infinity,peak:-Infinity};const rel=lk(mean(g))-10;g=g.filter(e=>lk(e)>rel);
 let peak=0;for(let c=0;c<buf.numberOfChannels;c++)for(const v of buf.getChannelData(c))if(Math.abs(v)>peak)peak=Math.abs(v);return{lufs:lk(mean(g)),peak:20*Math.log10(peak)}}
function gainBuffer(b,g){for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++)d[i]*=g}}
function wav(b,bits){const ch=b.numberOfChannels,n=b.length,B=bits/8,d=new DataView(new ArrayBuffer(44+n*ch*B)),s=(o,t)=>[...t].forEach((c,i)=>d.setUint8(o+i,c.charCodeAt(0)));
 s(0,'RIFF');d.setUint32(4,36+n*ch*B,true);s(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,ch,true);d.setUint32(24,b.sampleRate,true);d.setUint32(28,b.sampleRate*ch*B,true);d.setUint16(32,ch*B,true);d.setUint16(34,bits,true);s(36,'data');d.setUint32(40,n*ch*B,true);
 for(let c=0;c<ch;c++){const a=b.getChannelData(c);for(let i=0;i<n;i++){const v=clamp(a[i],-1,1),o=44+(i*ch+c)*B;if(bits==16)d.setInt16(o,v*32767,true);else{const x=Math.round(v*8388607);d.setUint8(o,x&255);d.setUint8(o+1,x>>8&255);d.setInt8(o+2,x>>16)}}}
 return new Blob([d],{type:'audio/wav'})}
async function exportWav({range,normalize,bits}){const to=range?U.out:S.total(),from=range?U.in:0;if(!(to>from))return toast(L('التايملاين فاضي.','The timeline is empty.'));
 if(to-from>3600)return toast(L('تصدير الصوت أقصاه ساعة.','Audio export is limited to one hour.'));toast(L('بمزج الصوت…','Mixing…'));
 const{buf,missing}=await mixdown(from,to),M=S.P.master;let{lufs,peak}=await loudness(buf);
 if(isFinite(peak)){let g=0;if(normalize)g=S.P.set.target-lufs;const top=M.lim?M.ceil:-.1;if(peak+g>top)g=top-peak;gainBuffer(buf,db(g));lufs+=g;peak+=g}
 S.download(wav(buf,bits),S.fname()+'.wav');
 toast((isFinite(lufs)?L('اتصدّر WAV: ','WAV exported: ')+lufs.toFixed(1)+' LUFS · '+peak.toFixed(1)+' dB':L('اتصدّر، بس الملف صامت.','Exported, but it is silent.'))+(missing.length?L(' — من غير: ',' — missing: ')+missing.join('، '):''))}

/* ---- أدوات على المقطع ---- */
async function analyse(c){const b=await bufferFor(c);if(!b)return null;const sr=b.sampleRate,a=Math.floor((c.rev?b.duration-c.in-c.dur*c.speed:c.in)*sr),z=Math.min(b.length,Math.floor(a+c.dur*c.speed*sr));return{b,sr,a:Math.max(0,a),z}}
async function normalizeClip(list){S.commit();let n=0;for(const{c}of list){if(c.type!='media')continue;const x=await analyse(c);if(!x)continue;let p=0;for(let ch=0;ch<x.b.numberOfChannels;ch++){const d=x.b.getChannelData(ch);for(let i=x.a;i<x.z;i++)p=Math.max(p,Math.abs(d[i]))}if(p>0){c.gain=clamp(db(-1)/p,0,8);n++}}
 S.changed();toast(n?L('اتظبط أعلى صوت على -1 dB','Peak normalized to -1 dB'):L('مفيش صوت في المحدد.','No audio in selection.'))}
async function removeSilence(t,c,thr=-40,min=.45){const x=await analyse(c);if(!x)return toast(L('مفيش صوت أقدر أحلله.','No audio to analyse.'));
 const w=Math.round(x.sr*.02),d=x.b.getChannelData(0),quiet=[];for(let i=x.a;i<x.z;i+=w){let e=0,n=0;for(let j=i;j<Math.min(x.z,i+w);j++,n++)e+=d[j]*d[j];quiet.push(10*Math.log10(e/n+1e-12)<thr)}
 const gaps=[];for(let i=0;i<quiet.length;){if(!quiet[i]){i++;continue}let j=i;while(quiet[j])j++;if((j-i)*.02>=min){let a=(i*.02+.08)/c.speed,z=(j*.02-.08)/c.speed;if(c.rev)[a,z]=[c.dur-z,c.dur-a];if(z-a>.1)gaps.push([c.at+Math.max(0,a),c.at+Math.min(c.dur,z)])}i=j}
 if(c.rev)gaps.sort((a,b)=>a[0]-b[0]);if(!gaps.length)return toast(L('ملقتش سكوت طويل.','No long silences found.'));
 S.commit();const gone=new Set(),end=c.at+c.dur;let cur=c;for(const[a,z]of gaps){const mid=a>cur.at+.02?S.cut(t,cur,a):cur;if(!mid)continue;const rest=z<end-.02?S.cut(t,mid,z):null;gone.add(mid);if(!rest)break;cur=rest}
 t.clips=t.clips.filter(k=>!gone.has(k));if(U.ripple){let shift=0;for(const[a,z]of gaps){for(const k of t.clips)if(k.at>=z-shift-.03)k.at-=z-a;shift+=z-a}}
 U.sel.clear();S.changed();toast(L(`اتشال ${gaps.length} سكوت`,`Removed ${gaps.length} silences`))}

S.audio={BANDS,raw,bufferFor,ensure,refresh,start,stop,reset,mixdown,loudness,exportWav,wav,normalizeClip,removeSilence,audible,
 clock:()=>ac&&U.playing?from0+Math.max(0,ac.currentTime-t0):U.time,
 get ctx(){return ac},get spectrum(){return spectrum},meters:()=>[meterL,meterR],stripMeter:id=>strips.get(id)?.an,suspend:()=>ac?.suspend(),resume:()=>ac?.resume()};
})();
