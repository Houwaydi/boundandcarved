/* مشفّر MP4 و GIF مكتوب للمشروع (من غير مكتبات خارجية) */
(()=>{
const S=window.S,V=S.video,U=S.U;
const u8=(...a)=>new Uint8Array(a),n2=v=>u8(v>>8,v),n4=v=>u8(v>>>24,v>>>16,v>>>8,v),str=s=>new TextEncoder().encode(s),z=n=>new Uint8Array(n);
const cat=a=>{const o=z(a.reduce((s,x)=>s+x.length,0));let i=0;for(const x of a){o.set(x,i);i+=x.length}return o};
const box=(t,...c)=>{const b=cat(c);return cat([n4(b.length+8),str(t),b])},full=(t,f,...c)=>box(t,n4(f),...c);
const mat=cat([0x10000,0,0,0,0x10000,0,0,0,0x40000000].map(n4));
function trak(id,k,offs,movieDur){const v=k.video,dur=k.s.reduce((s,x)=>s+x.d,0);
 const entry=v?box(k.avc?'avc1':'vp09',z(6),n2(1),z(16),n2(k.w),n2(k.h),n4(0x480000),n4(0x480000),n4(0),n2(1),z(32),n2(24),n2(0xffff),k.avc?box('avcC',k.desc):full('vpcC',0x1000000,u8(0,41,0x82,1,1,1,0,0)))
  :box(k.aac?'mp4a':'Opus',z(6),n2(1),z(8),n2(k.ch),n2(16),z(4),n4(k.scale*65536),k.aac?full('esds',0,u8(3,23+k.desc.length,0,0,0,4,15+k.desc.length,0x40,0x15,0,0,0),n4(192000),n4(192000),u8(5,k.desc.length),k.desc,u8(6,1,2)):box('dOps',u8(0,k.ch),n2(312),n4(48000),n2(0),u8(0)));
 const keys=k.s.map((x,i)=>x.key?i+1:0).filter(Boolean);
 return box('trak',full('tkhd',3,z(8),n4(id),z(4),n4(movieDur),z(8),z(4),n2(v?0:256),z(2),mat,n4(v?k.w<<16:0),n4(v?k.h<<16:0)),
  box('mdia',full('mdhd',0,z(8),n4(k.scale),n4(dur),n2(0x55c4),z(2)),full('hdlr',0,z(4),str(v?'vide':'soun'),z(13)),
  box('minf',v?full('vmhd',1,z(8)):full('smhd',0,z(4)),box('dinf',full('dref',0,n4(1),full('url ',1))),
  box('stbl',full('stsd',0,n4(1),entry),full('stts',0,n4(k.s.length),...k.s.map(x=>cat([n4(1),n4(x.d)]))),...(v?[full('stss',0,n4(keys.length),...keys.map(n4))]:[]),
   full('stsc',0,n4(1),n4(1),n4(1),n4(1)),full('stsz',0,n4(0),n4(k.s.length),...k.s.map(x=>n4(x.data.length))),full('stco',0,n4(offs.length),...offs.map(n4))))))}
function mux(tracks,seconds){const ftyp=box('ftyp',str('isom'),n4(512),str('isomiso2mp41'));let at=ftyp.length+8;const offs=tracks.map(k=>k.s.map(x=>{const o=at;at+=x.data.length;return o}));
 const data=tracks.flatMap(k=>k.s.map(x=>x.data)),md=Math.round(seconds*1000);
 return new Blob([ftyp,n4(at-ftyp.length),str('mdat'),...data,box('moov',full('mvhd',0,z(8),n4(1000),n4(md),n4(0x10000),n2(256),z(10),mat,z(24),n4(tracks.length+1)),...tracks.map((k,i)=>trak(i+1,k,offs[i],md)))],{type:'video/mp4'})}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function frameAt(t){U.time=t;for(let i=0;i<300;i++){const waiting=V.syncPlayers();await sleep(i?10:0);if(!waiting&&[...V.pool.values()].every(v=>!v.src||!v.seeking&&v.readyState>=2))return}}
const size=o=>{let{w,h,fps}=S.P.set;if(o.height&&o.height<h){w=w*o.height/h;h=o.height}return{w:Math.round(w/2)*2,h:Math.round(h/2)*2,fps:o.rate||fps}};
async function mp4(o,progress,stop){if(!window.VideoEncoder)throw Error('no WebCodecs');const{w,h,fps}=size(o),total=S.total(),bitrate=Math.round(o.q*1e6*w*h/2073600*(fps>30?1.4:1));
 let cfg;for(const codec of['avc1.640033','avc1.4d0033','avc1.42001f','vp09.00.41.08']){const c={codec,width:w,height:h,bitrate,framerate:fps,...(codec[0]=='a'&&{avc:{format:'avc'}})};if((await VideoEncoder.isConfigSupported(c)).supported){cfg=c;break}}
 if(!cfg)throw Error('no encoder');let fail;
 const vt={video:true,avc:cfg.codec[0]=='a',w,h,scale:90000,s:[]},grab=(k,c,d)=>{const data=z(c.byteLength);c.copyTo(data);k.s.push({data,d,key:c.type=='key'})};
 const ve=new VideoEncoder({output:(c,m)=>{const d=m?.decoderConfig?.description;if(d)vt.desc=new Uint8Array(d.buffer||d);grab(vt,c,Math.round(90000/fps))},error:e=>fail=e});ve.configure(cfg);
 const cv=Object.assign(document.createElement('canvas'),{width:w,height:h}),g=cv.getContext('2d'),N=Math.ceil(total*fps);
 for(let i=0;i<N;i++){if(stop())return null;if(fail)throw fail;await frameAt(i/fps);V.paint(g,w,h,i/fps);const f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});ve.encode(f,{keyFrame:i%(Math.round(fps)*2)==0});f.close();while(ve.encodeQueueSize>8)await sleep(5);progress(i/N)}
 await ve.flush();const tracks=[vt];
 const mix=window.AudioEncoder&&await S.audio.mixdown(0,total),buf=mix&&(mix.buf||mix.buffer||mix);
 if(buf?.getChannelData){const sr=buf.sampleRate,ch=buf.numberOfChannels;let ac;for(const codec of['mp4a.40.2','opus']){const c={codec,sampleRate:sr,numberOfChannels:ch,bitrate:192000};if((await AudioEncoder.isConfigSupported(c)).supported){ac=c;break}}
  if(ac){const aac=ac.codec!='opus',at={aac,ch,scale:aac?sr:48000,s:[]};const ae=new AudioEncoder({output:(c,m)=>{const d=m?.decoderConfig?.description;if(d)at.desc=new Uint8Array(d.buffer||d);grab(at,c,aac?1024:Math.round((c.duration||20000)*.048))},error:e=>fail=e});ae.configure(ac);
   for(let i=0;i<buf.length;i+=4096){const n=Math.min(4096,buf.length-i),d=new Float32Array(n*ch);for(let k=0;k<ch;k++)d.set(buf.getChannelData(k).subarray(i,i+n),k*n);const a=new AudioData({format:'f32-planar',sampleRate:sr,numberOfFrames:n,numberOfChannels:ch,timestamp:Math.round(i*1e6/sr),data:d});ae.encode(a);a.close()}
   await ae.flush();if(at.s.length)tracks.push(at)}}
 if(fail)throw fail;return mux(tracks,total)}
/* GIF: ٢٥٦ لون ثابت، وLZW من غير ضغط (ملف أكبر بس سليم) */
async function gif(o,progress,stop){const{w:W,h:H}=size(o),w=Math.min(480,W),h=Math.round(H*w/W),fps=10,N=Math.ceil(S.total()*fps);
 const cv=Object.assign(document.createElement('canvas'),{width:w,height:h}),g=cv.getContext('2d',{willReadFrequently:true}),le=v=>u8(v,v>>8);
 const pal=z(768);for(let i=0;i<256;i++)pal.set([(i>>5)*255/7,((i>>2)&7)*255/7,(i&3)*85],i*3);
 const out=[str('GIF89a'),le(w),le(h),u8(0xf7,0,0),pal,u8(0x21,0xff,11),str('NETSCAPE2.0'),u8(3,1,0,0,0)];
 for(let f=0;f<N;f++){if(stop())return null;await frameAt(f/fps);V.paint(g,w,h,f/fps);const p=g.getImageData(0,0,w,h).data,codes=[];
  for(let i=0;i<w*h;i++){if(i%250==0)codes.push(256);codes.push(p[i*4]&224|(p[i*4+1]&224)>>3|p[i*4+2]>>6)}codes.push(257);
  const bytes=[];let acc=0,bits=0;for(const c of codes){acc|=c<<bits;bits+=9;while(bits>=8){bytes.push(acc&255);acc>>=8;bits-=8}}if(bits)bytes.push(acc&255);
  out.push(u8(0x21,0xf9,4,0,10,0,0,0,0x2c,0,0,0,0),le(w),le(h),u8(0,8));for(let i=0;i<bytes.length;i+=255){const s=bytes.slice(i,i+255);out.push(u8(s.length),new Uint8Array(s))}out.push(u8(0));progress(f/N)}
 out.push(u8(0x3b));return new Blob(out,{type:'image/gif'})}
S.encode={mp4,gif};
})();
