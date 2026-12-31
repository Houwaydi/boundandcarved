/* NAQSH: محرك النص (لف السطور، عربي وإنجليزي، ظل وتدرج) ومكتبة الخطوط */
(function(){
const PAD=4,AR=/[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/;
const STRONG=/[A-Za-z\u00c0-\u024f]|[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc]/;
const dirOf=(p,d)=>d&&d!='auto'?d:(x=>x&&x[0].charCodeAt(0)>=0x590?'rtl':'ltr')(p.match(STRONG));
/* الخطوط المدمجة: [الاسم، الملف، عربي؟، أوزان] */
const F=[['Almarai','almarai',1],['Cairo','cairo',1],['Tajawal','tajawal',1],['Alexandria','alexandria',1],['IBM Plex Sans Arabic','ibm-plex-sans-arabic',1],['Readex Pro','readex-pro',1],['Mada','mada',1],['Changa','changa',1],['El Messiri','el-messiri',1],['Reem Kufi','reem-kufi',1],['Amiri','amiri',1],['Noto Naskh Arabic','noto-naskh-arabic',1],['Scheherazade New','scheherazade-new',1],['Markazi Text','markazi-text',1],['Lateef','lateef',1],['Harmattan','harmattan',1],['Aref Ruqaa','aref-ruqaa',1],['Gulzar','gulzar',1],['Marhey','marhey',1],['Rakkas','rakkas',1],['Lalezar','lalezar',1,[400]],
['Montserrat','montserrat'],['Poppins','poppins'],['Roboto','roboto'],['Open Sans','open-sans'],['Lato','lato'],['Oswald','oswald'],['Playfair Display','playfair-display'],['Merriweather','merriweather'],['Courier Prime','courier-prime'],['Caveat','caveat'],['Pacifico','pacifico',0,[400]]];
for(const[name,file,ar,ws=[400,700]]of F)for(const w of ws)for(const[sub,range]of[['arabic','U+600-6FF,U+750-77F,U+8A0-8FF,U+FB50-FDFF,U+FE70-FEFF'],['latin','U+0-24F,U+2000-206F,U+20A0-20CF']])
 if(sub=='latin'||ar)document.fonts.add(new FontFace(name,`url(../fonts/stamps/${file}-${sub}-${w}-normal.woff2)`,{weight:String(w),unicodeRange:range}));
const spec=l=>`${l.italic?'italic ':''}${l.bold?700:400} ${l.size}px "${l.font}", Almarai, system-ui`;
const load=(font,text='')=>Promise.all([400,700].map(w=>document.fonts.load(`${w} 20px "${font}"`,'أبجد Aa'+text).catch(()=>{})));
/* خطوط المستخدم: محفوظة في المتصفح (bac-naqsh-fonts) */
const custom=new Map();
const db=()=>new Promise((ok,no)=>{const q=indexedDB.open('bac-naqsh-fonts',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>ok(q.result);q.onerror=no});
const tx=async(mode,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('f',mode),q=f(t.objectStore('f'));t.oncomplete=()=>{d.close();ok(q.result)};t.onerror=no})};
async function register(name,data){if(custom.has(name))return;const face=new FontFace(name,await(await fetch(data)).arrayBuffer());await face.load();document.fonts.add(face);custom.set(name,{data,face})}
async function add(file){const data=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(file)});
 let name=file.name.replace(/\.\w+$/,'').replace(/["'\\,;]/g,'').trim()||'Font';if(F.some(f=>f[0]==name))name+=' (2)';await register(name,data);await tx('readwrite',o=>o.put(data,name));return name}
async function remove(name){const c=custom.get(name);if(!c)return;document.fonts.delete(c.face);custom.delete(name);await tx('readwrite',o=>o.delete(name));cache.clear()}
const ready=(async()=>{try{const[keys,vals]=[await tx('readonly',o=>o.getAllKeys()),await tx('readonly',o=>o.getAll())];for(let i=0;i<keys.length;i++)await register(keys[i],vals[i]).catch(()=>{})}catch{}})();
/* القياس: نفس تخطيط المتصفح اللي بيستخدمه مربع الكتابة، علشان المؤشر يقف على الحرف بالظبط */
let meas;const cache=new Map(),ctx=document.createElement('canvas').getContext('2d');
const spacing=l=>{const px=(l.ls||0)/100*l.size,ar=AR.test(l.text);return{ar,letter:ar?0:px,word:ar?px:0}};
const lh=l=>l.size*(l.lh||1.4);
function build(l){meas||(meas=document.body.appendChild(document.createElement('div')));const s=spacing(l),auto=!l.w;
 meas.style.cssText=`position:absolute;left:-200000px;top:0;visibility:hidden;margin:0;padding:0;text-rendering:optimizeLegibility;font:${spec(l)};line-height:${lh(l)}px;letter-spacing:${s.letter}px;word-spacing:${s.word}px;text-align:${l.al||'center'};white-space:${auto?'pre':'pre-wrap'};overflow-wrap:break-word;width:${auto?'max-content':Math.max(1,l.w-2*PAD)+'px'}`;
 meas.textContent='';return l.text.split('\n').map(p=>{const d=meas.appendChild(document.createElement('div'));d.dir=dirOf(p,l.dir);d.style.minHeight=lh(l)+'px';d.textContent=p||'\u200b';return d})}
function layout(l){const key=[l.text,spec(l),l.w||0,l.lh||1.4,l.ls||0,l.dir||'auto',l.al||'center'].join('\u0001');let L=cache.get(key);if(L)return L;
 const paras=l.text.split('\n'),divs=build(l),H=lh(l),lines=[],range=document.createRange();let base=0;
 paras.forEach((p,pi)=>{const d=divs[pi],top=d.getBoundingClientRect().top,dir=d.dir,got=[];
  const rects=(a,b)=>{range.setStart(d.firstChild,a);range.setEnd(d.firstChild,b);return[...range.getClientRects()].filter(r=>r.width>.01)};
  const row=r=>Math.max(0,Math.floor((r.top+r.height/2-top)/H));
  const put=(i,a,b)=>{const g=got[i]||(got[i]={s:a,e:b});g.s=Math.min(g.s,a);g.e=Math.max(g.e,b)};
  for(const m of p.matchAll(/\S+\s*|\s+/g)){const a=m.index,b=a+m[0].length,word=a+(m[0].trimEnd().length||m[0].length),rs=rects(a,word);
   if(new Set(rs.map(row)).size>1){let i=a;for(const ch of m[0]){const r=rects(i,i+ch.length)[0];put(r?row(r):Math.max(0,got.length-1),i,i+ch.length);i+=ch.length}}
   else put(rs[0]?row(rs[0]):Math.max(0,got.length-1),a,b)}
  if(!got.length)got[0]={s:0,e:0};
  for(const g of got.filter(Boolean))lines.push({s:base+g.s,e:base+g.e,text:p.slice(g.s,g.e).replace(/\s+$/,''),dir});
  base+=p.length+1});
 const W=l.w||Math.ceil(Math.max(l.size*.6,...divs.map(d=>d.getBoundingClientRect().width)))+2*PAD;
 ctx.font=spec(l);const fm=ctx.measureText('Hg'),asc=fm.fontBoundingBoxAscent??l.size*.8,desc=fm.fontBoundingBoxDescent??l.size*.25;
 lines.forEach((n,i)=>n.y=i*H+(H-asc-desc)/2+asc);
 L={W,H:Math.ceil(lines.length*H),lines,lh:H};meas.textContent='';if(cache.size>200)cache.clear();cache.set(key,L);return L}
function prep(g,l){const s=spacing(l),al=l.al||'center';g.font=spec(l);g.textRendering='optimizeLegibility';g.textAlign=al;g.textBaseline='alphabetic';if('letterSpacing'in g){g.letterSpacing=s.letter+'px';g.wordSpacing=s.word+'px'}return W=>al=='left'?PAD:al=='right'?W-PAD:W/2}
/* حدود الحبر الفعلي: [العرض، الطول، إزاحة المركز عن مركز الصندوق] */
function ink(l){const L=layout(l);if(L.ink)return L.ink;ctx.save();const at=prep(ctx,l)(L.W);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(const n of L.lines){if(!n.text)continue;ctx.direction=n.dir;const m=ctx.measureText(n.text);x0=Math.min(x0,at-m.actualBoundingBoxLeft);x1=Math.max(x1,at+m.actualBoundingBoxRight);y0=Math.min(y0,n.y-m.actualBoundingBoxAscent);y1=Math.max(y1,n.y+m.actualBoundingBoxDescent)}
 ctx.restore();const s=l.sw||0;return L.ink=x1>x0?[x1-x0+2*s,y1-y0+2*s,(x0+x1)/2-L.W/2,(y0+y1)/2-L.H/2]:[L.W,L.H,0,0]}
const rgba=(h,a)=>`rgba(${[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))},${a})`;
function draw(g,l){const L=layout(l),at=prep(g,l)(L.W);let fill=l.color;
 if(l.gr){const[w,h,dx,dy]=ink(l),cx=L.W/2+dx,cy=L.H/2+dy,a=(l.gr.a??90)*Math.PI/180,r=(Math.abs(w*Math.cos(a))+Math.abs(h*Math.sin(a)))/2;fill=g.createLinearGradient(cx-r*Math.cos(a),cy-r*Math.sin(a),cx+r*Math.cos(a),cy+r*Math.sin(a));fill.addColorStop(0,l.color);fill.addColorStop(1,l.gr.c)}
 const pass=()=>{for(const n of L.lines){g.direction=n.dir;if(l.sw){g.lineWidth=l.sw*2;g.lineJoin='round';g.strokeStyle=l.sc||'#ffffff';g.strokeText(n.text,at,n.y)}g.fillStyle=fill;g.fillText(n.text,at,n.y)}};
 if(l.sh){const t=g.getTransform(),s=Math.hypot(t.a,t.b),u=l.size/100*s;g.save();g.shadowColor=rgba(l.sh.c,l.sh.a);g.shadowOffsetX=l.sh.x*u;g.shadowOffsetY=l.sh.y*u;g.shadowBlur=l.sh.b*u;pass();g.restore();if(l.sw)pass()}else pass();
 if('letterSpacing'in g){g.letterSpacing='0px';g.wordSpacing='0px'}}
/* مكان المؤشر الأقرب لنقطة داخل الصندوق */
function indexAt(l,x,y){const L=layout(l),n=L.lines[Math.max(0,Math.min(L.lines.length-1,Math.floor(y/L.lh)))];if(!n.text)return n.s;
 const divs=build(l),paras=l.text.split('\n');let p=0,base=0;while(n.s>base+paras[p].length)base+=paras[p++].length+1;
 const d=divs[p],left=d.getBoundingClientRect().left-PAD,range=document.createRange();let best=n.s,bd=1e9,i=n.s-base;
 for(const ch of n.text){range.setStart(d.firstChild,i);range.setEnd(d.firstChild,i+ch.length);const r=range.getBoundingClientRect();if(r.width){const c=r.left+r.width/2-left,dist=Math.abs(x-c);if(dist<bd){bd=dist;const rtl=AR.test(ch)||(!/[A-Za-z0-9]/.test(ch)&&d.dir=='rtl');best=base+i+((rtl?x>c:x<c)?0:ch.length)}}i+=ch.length}
 meas.textContent='';return best}
document.fonts.addEventListener('loadingdone',()=>{cache.clear();dispatchEvent(new Event('naqfonts'))});
window.NaqText={PAD,AR,FONTS:F,custom,ready,load,add,register,remove,async keep(name,data){await register(name,data);await tx('readwrite',o=>o.put(data,name))},spec,spacing,layout,ink,draw,indexAt,dirOf,clear:()=>cache.clear()};
})();
