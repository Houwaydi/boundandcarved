/* محرك النص في محرر الصفحة: قراءة TTF، وصل الحروف العربية، ترتيب العربي مع الإنجليزي، ورسم نفس الحروف في المعاينة وفي الـPDF. */
(()=>{
const fonts={};
function parse(key){
 const src=BAC_FONTS[key],bin=atob(src.d),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 const d=new DataView(u.buffer),T={};for(let i=0;i<d.getUint16(4);i++){const o=12+16*i;T[String.fromCharCode(...u.subarray(o,o+4))]=d.getUint32(o+8)}
 const upm=d.getUint16(T.head+18),long=d.getInt16(T.head+50),n=d.getUint16(T.maxp+4),nh=d.getUint16(T.hhea+34);
 const adv=[];for(let g=0;g<n;g++)adv.push(d.getUint16(T.hmtx+4*Math.min(g,nh-1)));
 const cmap=new Map();
 for(let i=0;i<d.getUint16(T.cmap+2);i++){const s=T.cmap+d.getUint32(T.cmap+8+8*i),f=d.getUint16(s);
  if(f==4){const seg=d.getUint16(s+6)/2,E=s+14,S=E+2*seg+2,D=S+2*seg,R=D+2*seg;
   for(let k=0;k<seg;k++){const a=d.getUint16(S+2*k),b=d.getUint16(E+2*k),dl=d.getUint16(D+2*k),ro=d.getUint16(R+2*k);
    for(let c=a;c<=b&&c<0xFFFF;c++){let g=ro?d.getUint16(R+2*k+ro+2*(c-a)):c;if(g||!ro)g=(g+dl)&0xFFFF;if(g)cmap.set(c,g)}}}
  else if(f==12)for(let k=0;k<d.getUint32(s+12);k++){const o=s+16+12*k;for(let c=d.getUint32(o),g=d.getUint32(o+8);c<=d.getUint32(o+4);c++,g++)cmap.set(c,g)}}
 const loca=g=>long?d.getUint32(T.loca+4*g):2*d.getUint16(T.loca+2*g),paths=[];
 /* شكل الحرف من جدول glyf كـ Path2D (المحور الرأسي لفوق) */
 function path(g){if(paths[g])return paths[g];const P=new Path2D();paths[g]=P;if(loca(g+1)<=loca(g))return P;let o=T.glyf+loca(g);const nc=d.getInt16(o);o+=10;
  if(nc<0){let fl;do{fl=d.getUint16(o);const c=d.getUint16(o+2);o+=4;let e,f;if(fl&1){e=d.getInt16(o);f=d.getInt16(o+2);o+=4}else{e=d.getInt8(o);f=d.getInt8(o+1);o+=2}if(!(fl&2))e=f=0;
    let a=1,b=0,cc=0,dd=1;const F=()=>{const v=d.getInt16(o)/16384;o+=2;return v};if(fl&8)a=dd=F();else if(fl&64){a=F();dd=F()}else if(fl&128){a=F();b=F();cc=F();dd=F()}
    P.addPath(path(c),new DOMMatrix([a,b,cc,dd,e,f]))}while(fl&32);return P}
  const ends=[];for(let i=0;i<nc;i++){ends.push(d.getUint16(o));o+=2}const np=nc?ends[nc-1]+1:0;o+=2+d.getUint16(o);
  const fl=[];while(fl.length<np){const f=u[o++];fl.push(f);if(f&8)for(let r=u[o++];r--;)fl.push(f)}
  const coord=(short,same)=>{let v=0;return fl.map(f=>{if(f&short){const x=u[o++];v+=f&same?x:-x}else if(!(f&same)){v+=d.getInt16(o);o+=2}return v})},xs=coord(2,16),ys=coord(4,32);
  let s=0;for(const e of ends){const pts=[];for(let i=s;i<=e;i++)pts.push([xs[i],ys[i],fl[i]&1]);s=e+1;if(pts.length<2)continue;
   const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2,1];let k=pts.findIndex(p=>p[2]);if(k<0){pts.unshift(mid(pts[0],pts[pts.length-1]));k=0}
   const q=pts.slice(k).concat(pts.slice(0,k));q.push(q[0]);P.moveTo(q[0][0],q[0][1]);
   for(let i=1;i<q.length;i++){const p=q[i];if(p[2])P.lineTo(p[0],p[1]);else{const nx=q[i+1],to=nx[2]?nx:mid(p,nx);P.quadraticCurveTo(p[0],p[1],to[0],to[1]);if(nx[2])i++}}
   P.closePath()}
  return P}
 const lig=new Map();for(let c=0xFEF5;c<=0xFEFC;c++)if(cmap.has(c))lig.set(cmap.get(c),c);
 return{key,lig,upm,adv,cmap,path,bytes:u,anchors:src.a,asc:d.getInt16(T.hhea+4),desc:d.getInt16(T.hhea+6),bbox:[36,38,40,42].map(i=>d.getInt16(T.head+i))};
}
const font=k=>fonts[k]??=parse(k);
/* عيلات الخطوط: '' هو IBM Plex الأساسي، والباقي من editor-fonts-more.js. لو مفيش تقيل بيستخدم العادي */
const FAMILIES=[['','IBM Plex'],['cairo','Cairo'],['tajawal','Tajawal'],['almarai','Almarai'],['amiri','Amiri'],['noto-naskh-arabic','Noto Naskh'],['changa','Changa'],['el-messiri','El Messiri'],['lalezar','Lalezar']];
function face(fam,script,bold){if(!fam)return font(script+(bold?'6':'4'));const k=fam+'/'+script;return BAC_FONTS[k+(bold?'6':'4')]?font(k+(bold?'6':'4')):BAC_FONTS[k+'4']?font(k+'4'):face('',script,bold)}

/* أشكال الحروف المتصلة من جدول يونيكود: [منفصل، آخر، أول، وسط] */
const FORMS=new Map();
for(const [a,b] of[[0xFB50,0xFBFF],[0xFE80,0xFEF4]])for(let c=a;c<=b;c++){const base=String.fromCharCode(c).normalize('NFKC');if(base.length!=1||base.charCodeAt(0)==c)continue;const k=base.charCodeAt(0),f=FORMS.get(k)||[];f.push(c);FORMS.set(k,f)}
const LAMALEF={0x622:[0xFEF5,0xFEF6],0x623:[0xFEF7,0xFEF8],0x625:[0xFEF9,0xFEFA],0x627:[0xFEFB,0xFEFC]};
const isMark=c=>/\p{M}/u.test(String.fromCodePoint(c));
const joinsNext=c=>c==0x640||c==0x200D||(FORMS.get(c)?.length==4);
const joinsPrev=c=>c==0x640||c==0x200D||(FORMS.get(c)?.length>=2);
const isArab=c=>c>=0x600&&c<=0x6FF||c>=0x750&&c<=0x77F||c>=0xFB50&&c<=0xFDFF||c>=0xFE70&&c<=0xFEFF;

/* ترتيب ثنائي الاتجاه مبسط: حروف، أرقام، ورموز محايدة */
function levels(cp,dir){
 const t=cp.map(c=>{const s=String.fromCodePoint(c);if(c>=0x660&&c<=0x669||c>=0x6F0&&c<=0x6F9)return'N';if(c>=48&&c<=57)return'E';if(c>=0x66A&&c<=0x66C)return'?';if(isMark(c))return'M';if(/[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFC\u200F]/.test(s)&&!/[\u060C\u061B\u061F\u0640]/.test(s)||/[\u061B\u061F\u060C\u0640]/.test(s))return'R';if(/\p{L}|\u200E/u.test(s))return'L';return'?'});
 for(let i=0;i<t.length;i++)if(t[i]=='M')t[i]=t[i-1]||'?';
 const base=dir=='rtl'?1:dir=='ltr'?0:t.find(x=>x=='L'||x=='R')=='R'?1:0;
 for(let i=1;i<t.length-1;i++)if(t[i]=='?'&&/[.,:\/\u066B\u066C]/.test(String.fromCodePoint(cp[i]))&&t[i-1]==t[i+1]&&/[EN]/.test(t[i-1]))t[i]=t[i-1];
 for(let i=0;i<t.length;i++)if(/[%\u066A$€£°+\-#]/.test(String.fromCodePoint(cp[i]))&&t[i]=='?'&&(t[i-1]=='E'&&!/[+\-]/.test(String.fromCodePoint(cp[i]))||t[i+1]=='E'&&(i==0||t[i-1]=='?')))t[i]='E';
 let last=base?'R':'L';for(let i=0;i<t.length;i++){if(t[i]=='L'||t[i]=='R')last=t[i];else if(t[i]=='E'&&last=='L')t[i]='L'}
 const side=x=>x=='L'?'L':'R';
 /* الأقواس المتقابلة تاخد اتجاه اللي جواها (قاعدة N0) */
 {const open=[],e=base?'R':'L';for(let i=0;i<cp.length;i++){if(t[i]!='?')continue;const c=String.fromCodePoint(cp[i]),k='([{'.indexOf(c);if(k>=0)open.push([i,')]}'[k]]);else for(let j=open.length-1;j>=0;j--)if(open[j][1]==c){const a=open[j][0];open.length=j;
   const inside=t.slice(a+1,i).filter(x=>x!='?').map(side);if(inside.length){let d=e;if(!inside.includes(e)){let q=a-1;while(q>=0&&t[q]=='?')q--;d=(q<0?e:side(t[q]))!=e?inside[0]:e}t[a]=t[i]=d}break}}}
 for(let i=0;i<t.length;i++)if(t[i]=='?'){let j=i;while(t[j]=='?')j++;const a=i?side(t[i-1]):base?'R':'L',b=j<t.length?side(t[j]):base?'R':'L',v=a==b?a:base?'R':'L';for(;i<j;i++)t[i]=v;i--}
 const lv=t.map(x=>x=='L'?(base?2:0):x=='R'?1:2);
 for(let i=cp.length-1;i>=0&&cp[i]==32;i--)lv[i]=base;
 return{base,lv}}
const MIRROR={'(':')',')':'(','[':']',']':'[','{':'}','}':'{','<':'>','>':'<','«':'»','»':'«'};

/* سطر واحد → حروف بترتيب العرض. المقاسات بوحدات الخط (1000) */
function shape(line,bold,dir,fam){
 const cp=[...line].map(c=>c.codePointAt(0)),{base,lv}=levels(cp,dir),A=face(fam,'a',bold),L=face(fam,'l',bold),missing=[];
 const next=i=>{do i++;while(i<cp.length&&isMark(cp[i]));return i},prev=i=>{do i--;while(i>=0&&isMark(cp[i]));return i};
 const clusters=[];
 for(let i=0;i<cp.length;i++){
  const c=cp[i];if(c>=0x200B&&c<=0x200F||c>=0x202A&&c<=0x202E||c>=0x2066&&c<=0x2069||c==0xFEFF)continue;
  if(isMark(c)&&clusters.length){clusters[clusters.length-1].marks.push({c,comp:clusters[clusters.length-1].lig?clusters[clusters.length-1].comp:0});continue}
  const p=prev(i),jp=p>=0&&joinsNext(cp[p])&&joinsPrev(c),n=next(i);let g=c,text=String.fromCodePoint(c),lig=null;
  if(c==0x644&&LAMALEF[cp[n]]&&A.cmap.has(LAMALEF[cp[n]][jp?1:0])){g=LAMALEF[cp[n]][jp?1:0];text+=String.fromCodePoint(cp[n]);lig={marks:[],comp:1}}
  else if(FORMS.has(c)){const f=FORMS.get(c),jn=n<cp.length&&joinsNext(c)&&joinsPrev(cp[n]),x=f[jp?(jn?3:1):(jn?2:0)];if(x&&A.cmap.has(x))g=x}
  if(lv[i]&1&&MIRROR[text])g=MIRROR[text].codePointAt(0);
  if(c==9)g=32;
  let F=isArab(c)?A:L;if(!F.cmap.has(g))F=F==A?L:A;if(!F.cmap.has(g))F=[face('','a',bold),face('','l',bold)].find(f=>f.cmap.has(g))||F;if(!F.cmap.has(g)){missing.push(text);F=L}
  const cl={F,gid:F.cmap.get(g)||0,text,lv:lv[i],marks:[],lig:!!lig,comp:0};
  if(lig){for(let k=i+1;k<n;k++)cl.marks.push({c:cp[k],comp:0});cl.comp=1;i=n}
  clusters.push(cl)}
 /* القاعدة L2: اقلب المقاطع من أعلى مستوى لأقل مستوى فردي */
 const v=clusters.slice();for(let l=2;l>=1;l--)for(let i=0;i<v.length;i++)if(v[i].lv>=l){let j=i;while(j<v.length&&v[j].lv>=l)j++;v.splice(i,j-i,...v.slice(i,j).reverse());i=j}
 const out=[];let x=0;
 for(const cl of v){const F=cl.F,bx=x,wide=F.adv[cl.gid],placed=[];out.push({F,gid:cl.gid,x:bx,y:0,text:cl.text});
  for(const m of cl.marks){let MF=F.cmap.has(m.c)?F:A;const gid=MF.cmap.get(m.c);if(!gid){missing.push(String.fromCodePoint(m.c));continue}
   let pos=null;
   if(MF==F){for(const s of F.anchors){const mk=s.m[gid];if(!mk)continue;
      if(s.t==6){for(let k=placed.length-1;k>=0&&!pos;k--){const a=s.b[placed[k].gid]?.[mk[0]];if(a)pos=[placed[k].x+a[0]-mk[1],placed[k].y+a[1]-mk[2]]}}
      else if(!pos){let a=s.b[cl.gid];if(a&&s.t==5)a=a[m.comp];a=a?.[mk[0]];if(a)pos=[bx+a[0]-mk[1],a[1]-mk[2]]}}}
   pos??=[bx+(wide-MF.adv[gid])/2,0];
   const g={F:MF,gid,x:pos[0],y:pos[1],text:String.fromCodePoint(m.c)};placed.push(g);out.push(g)}
  x+=wide}
 return{glyphs:out,width:x,base,missing}}

/* فقرة كاملة: لف السطور على عرض الصندوق. كل القيم بالنقطة */
function layout(o){
 const k=o.size/1000,cache=new Map(),sh=(s,dir)=>{const key=dir+s;let r=cache.get(key);if(!r)cache.set(key,r=shape(s,o.bold,dir,o.font));return r},lines=[];
 for(const para of o.text.replace(/\r/g,'').split('\n')){const dir=o.dir=='auto'?(sh(para,'auto').base?'rtl':'ltr'):o.dir;
  if(o.auto){lines.push(sh(para,dir));continue}
  let line='';for(const word of para.split(/(?<= )/)){if(line&&sh((line+word).trimEnd(),dir).width*k>o.w){lines.push(sh(line.trimEnd(),dir));line=''}line+=word;
    while(line.length>1&&sh(line.trimEnd(),dir).width*k>o.w){const c=[...line];let n=c.length-1;while(n>1&&sh(c.slice(0,n).join(''),dir).width*k>o.w)n--;lines.push(sh(c.slice(0,n).join(''),dir));line=c.slice(n).join('')}}
  lines.push(sh(line.trimEnd(),dir))}
 const lh=o.size*(o.lh||1.6),w=o.auto?Math.max(o.size/2,...lines.map(l=>l.width*k)):o.w,h=lh*lines.length,glyphs=[],missing=new Set();
 lines.forEach((l,i)=>{const free=w-l.width*k,x0=-w/2+(o.align=='center'?free/2:o.align=='right'?free:0),y=-h/2+i*lh+(lh-o.size*1.6)/2+o.size*1.08;
  for(const g of l.glyphs)glyphs.push({F:g.F,gid:g.gid,text:g.text,x:x0+g.x*k,y:y-g.y*k});l.missing.forEach(c=>missing.add(c))});
 return{w,h,glyphs,missing:[...missing]}}

/* خط Type0 جوه الـPDF: الحروف vector ومعاها ToUnicode علشان النص يتحدد ويتبحث فيه */
function embedder(doc){
 const {PDFName,PDFString,PDFHexString}=PDFLib,C=doc.context,made=new Map(),hex=n=>n.toString(16).padStart(4,'0').toUpperCase();
 return{use(F,gid,text){let m=made.get(F);if(!m)made.set(F,m={ref:C.nextRef(),used:new Map()});if(!m.used.has(gid))m.used.set(gid,text.length==2&&text[0]=='\u0644'?String.fromCodePoint(F.lig.get(gid)||0x644):text.normalize('NFKC'));return m.ref},
  finish(){for(const [F,m] of made){const s=1000/F.upm,name=PDFName.of('BACPLX+'+(F.key.includes('/')?F.key.replace('/','-'):'IBMPlexSansArabic-'+F.key)),file=C.register(C.flateStream(F.bytes,{Length1:F.bytes.length}));
    const desc=C.register(C.obj({Type:'FontDescriptor',FontName:name,Flags:4,FontBBox:F.bbox.map(v=>v*s),ItalicAngle:0,Ascent:F.asc*s,Descent:F.desc*s,CapHeight:F.asc*s,StemV:80,FontFile2:file}));
    const W=[];for(const g of[...m.used.keys()].sort((a,b)=>a-b))W.push(g,[F.adv[g]*s]);
    const cid=C.register(C.obj({Type:'Font',Subtype:'CIDFontType2',BaseFont:name,CIDSystemInfo:{Registry:PDFString.of('Adobe'),Ordering:PDFString.of('Identity'),Supplement:0},FontDescriptor:desc,W,CIDToGIDMap:'Identity'}));
    const list=[...m.used].map(([g,t])=>`<${hex(g)}> <${[...Array(t.length)].map((_,i)=>hex(t.charCodeAt(i))).join('')}>`);let body='';for(let i=0;i<list.length;i+=100){const part=list.slice(i,i+100);body+=`${part.length} beginbfchar\n${part.join('\n')}\nendbfchar\n`}
    const cmap=C.register(C.flateStream(`/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n${body}endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend`));
    C.assign(m.ref,C.obj({Type:'Font',Subtype:'Type0',BaseFont:name,Encoding:'Identity-H',DescendantFonts:[cid],ToUnicode:cmap}))}}}}
/* نفس ملفات الخط للمتصفح، علشان الكتابة في المكان تطلع بنفس شكل الناتج */
const faces=new Set();
function cssFont(fam,bold){const list=[face(fam,'a',bold),face(fam,'l',bold)];if(fam)list.push(face('','a',bold),face('','l',bold));
 return{family:list.map(f=>{const n='bx-'+f.key.replace('/','-');if(!faces.has(n)){faces.add(n);document.fonts.add(new FontFace(n,f.bytes))}return'"'+n+'"'}).join(','),asc:list[0].asc/list[0].upm,desc:-list[0].desc/list[0].upm}}
window.BACText={layout,embedder,shape,cssFont,FAMILIES};
})();
