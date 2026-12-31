/* ورّاق: ميزان (تحديد، مقاسات أعمدة وصفوف، اتجاه، طباعة منطقة، xlsx وcsv) وملفات docx */
(()=>{const enc=new TextEncoder,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'');
const crc=b=>{let c=-1;for(const x of b){c^=x;for(let i=0;i<8;i++)c=c>>>1^(0xEDB88320&-(c&1))}return~c>>>0};
function zip(files){const parts=[],dir=[];let at=0;const head=(n,l)=>{const b=new Uint8Array(n),v=new DataView(b.buffer);l.forEach(([o,x,s])=>s==2?v.setUint16(o,x,true):v.setUint32(o,x,true));return b};
 for(const[name,data]of files){const n=enc.encode(name),d=typeof data=='string'?enc.encode(data):data,c=crc(d),common=o=>[[o,20,2],[o+2,0x800,2],[o+10,c],[o+14,d.length],[o+18,d.length],[o+22,n.length,2]];
  parts.push(head(30,[[0,0x04034b50],...common(4)]),n,d);dir.push(head(46,[[0,0x02014b50],[4,20,2],...common(6),[42,at]]),n);at+=30+n.length+d.length}
 const size=dir.reduce((a,b)=>a+b.length,0),k=dir.length/2;return new Blob([...parts,...dir,head(22,[[0,0x06054b50],[8,k,2],[10,k,2],[12,size],[16,at]])])}
async function unzip(buf){const v=new DataView(buf),u=new Uint8Array(buf);let e=u.length-22;while(e>=0&&v.getUint32(e,true)!=0x06054b50)e--;if(e<0)throw 0;const out={};let p=v.getUint32(e+16,true);
 for(let i=v.getUint16(e+10,true);i;i--){const m=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),lo=v.getUint32(p+42,true),name=new TextDecoder().decode(u.slice(p+46,p+46+nl));
  const s=lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true),raw=u.slice(s,s+cs);out[name]=async()=>m?await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():new TextDecoder().decode(raw);p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true)}return out}
const download=(name,blob)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',NS='http://schemas.openxmlformats.org/',REL=NS+'officeDocument/2006/relationships';
const rels=l=>X+`<Relationships xmlns="${NS}package/2006/relationships">${l.map(([id,type,t])=>`<Relationship Id="${id}" Type="${REL}/${type}" Target="${t}"/>`).join('')}</Relationships>`;
const types=o=>X+`<Types xmlns="${NS}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>${o.map(([p,t])=>`<Override PartName="/${p}" ContentType="application/vnd.openxmlformats-officedocument.${t}+xml"/>`).join('')}</Types>`;
/* Word: نفس مقاس الورقة والهوامش */
async function docx(page,W,H,mar,o={}){const tw=mm=>Math.round(mm*56.693),media=[],[mt,mr,mb,ml]=Array.isArray(mar)?mar:[mar,mar,mar,mar];
 const pics=new Map;for(const im of page.querySelectorAll('img')){await im.decode().catch(()=>{});const c=document.createElement('canvas');c.width=im.naturalWidth||1;c.height=im.naturalHeight||1;c.getContext('2d').drawImage(im,0,0);
  const bin=atob(c.toDataURL('image/png').split(',')[1]),n=media.push(Uint8Array.from(bin,x=>x.charCodeAt(0))),cx=Math.round(Math.min(W-ml-mr,(im.offsetWidth||300)*.2646)*36000),cy=Math.round(cx*c.height/c.width);
  pics.set(im,`<w:r><w:drawing><wp:inline><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${n}" name="p${n}"/><a:graphic><a:graphicData uri="${NS}drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${n}" name="p${n}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="i${n}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"/></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`)}
 const runs=(node,size)=>{if(node.nodeType==3){if(!node.data)return'';const p=node.parentElement,s=getComputedStyle(p),f=s.fontFamily.split(',')[0].replace(/['"]/g,''),half=size||Math.round(parseFloat(s.fontSize)*1.5),b=+s.fontWeight>=600?'<w:b/><w:bCs/>':'',i=s.fontStyle=='italic'?'<w:i/><w:iCs/>':'',un=(p.closest('u')?'<w:u w:val="single"/>':'')+(p.closest('sup')?'<w:vertAlign w:val="superscript"/>':''),col=(s.color.match(/\d+/g)||[0,0,0]).slice(0,3).map(x=>(+x).toString(16).padStart(2,'0')).join('');
   return`<w:r><w:rPr><w:rFonts w:ascii="${esc(f)}" w:hAnsi="${esc(f)}" w:cs="${esc(f)}"/>${b}${i}<w:color w:val="${col}"/><w:sz w:val="${half}"/><w:szCs w:val="${half}"/>${un}${/[\u0591-\u08FF]/.test(node.data)?'<w:rtl/>':''}</w:rPr><w:t xml:space="preserve">${esc(node.data)}</w:t></w:r>`}
  if(node.tagName=='IMG')return pics.get(node)||'';if(node.tagName=='BR')return'';return[...node.childNodes].map(n=>runs(n,size)).join('')};
 const para=(e,pre='')=>{const s=getComputedStyle(e.nodeType==1?e:page),a=s.textAlign,rtl=s.direction=='rtl',jc=a=='center'?'center':a=='justify'?'both':a=='left'?(rtl?'end':'start'):a=='right'?(rtl?'start':'end'):'';
  const lh=parseFloat(s.lineHeight),after=parseFloat(s.marginBottom)||0,sp=`<w:spacing w:after="${Math.round(after*15)}"${lh?` w:line="${Math.round(lh*15)}" w:lineRule="atLeast"`:''}/>`;
  return`<w:p><w:pPr>${rtl?'<w:bidi/>':''}${e.closest?.('td,th')?'':sp}${jc?`<w:jc w:val="${jc}"/>`:''}</w:pPr>${pre?`<w:r><w:t xml:space="preserve">${pre}</w:t></w:r>`:''}${runs(e)}</w:p>`};
 const block=e=>{const t=e.tagName;if(t=='HR')return'<w:p><w:r><w:br w:type="page"/></w:r></w:p>';if(t=='UL'||t=='OL')return[...e.children].map((li,i)=>para(li,t=='UL'?'• ':i+1+'. ')).join('');
  if(t=='TABLE')return`<w:tbl><w:tblPr>${getComputedStyle(e).direction=='rtl'?'<w:bidiVisual/>':''}<w:tblW w:w="5000" w:type="pct"/><w:tblBorders>${['top','left','bottom','right','insideH','insideV'].map(n=>`<w:${n} w:val="single" w:sz="4"/>`).join('')}</w:tblBorders></w:tblPr>${[...e.rows].map(r=>`<w:tr>${[...r.cells].map(c=>`<w:tc>${para(c)}</w:tc>`).join('')}</w:tr>`).join('')}</w:tbl>`;
  if(e.nodeType==1&&e.querySelector('p,div,table,ul,ol,h1,h2,h3,hr'))return[...e.childNodes].map(block).join('');return e.nodeType==1||e.data.trim()?para(e):''};
 const body=[...page.childNodes].map(block).join('');
 const W_='xmlns:w="'+NS+'wordprocessingml/2006/main" xmlns:r="'+REL+'"',pg='<w:fldSimple w:instr=" PAGE "><w:r><w:t>1</w:t></w:r></w:fldSimple>',txt=v=>`<w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r>`;
 const para_=(text,num,jc)=>`<w:p><w:pPr>${o.rtl?'<w:bidi/>':''}<w:jc w:val="${o.rtl&&jc=='left'?'end':o.rtl&&jc=='right'?'start':jc}"/></w:pPr>${text?txt(text+(num?'  ·  ':'')):''}${num?pg:''}</w:p>`;
 const jc={bl:'left',br:'right'}[o.num]||'center',hf=(tag,text,num,j)=>X+`<w:${tag} ${W_}>${para_(text,num,j)}</w:${tag}>`;
 const parts=[];if(o.head||o.num=='tc')parts.push(['header1','header',hf('hdr',o.head,o.num=='tc','center'),'default']);if(o.foot||/^b/.test(o.num||''))parts.push(['footer1','footer',hf('ftr',o.foot,/^b/.test(o.num||''),jc),'default']);
 if(o.skip){if(o.head||o.num=='tc')parts.push(['header2','header',hf('hdr',o.head,false,'center'),'first']);if(o.foot||/^b/.test(o.num||''))parts.push(['footer2','footer',hf('ftr',o.foot,false,jc),'first'])}
 download('warraq.docx',zip([['[Content_Types].xml',types([['word/document.xml','wordprocessingml.document.main'],...parts.map(([n,t])=>[`word/${n}.xml`,'wordprocessingml.'+t])])],['_rels/.rels',rels([['r1','officeDocument','word/document.xml']])],
  ['word/_rels/document.xml.rels',rels([...media.map((_,i)=>['i'+(i+1),'image',`media/${i+1}.png`]),...parts.map(([n,t])=>[n,t,n+'.xml'])])],...parts.map(([n,,x])=>[`word/${n}.xml`,x]),...media.map((d,i)=>[`word/media/${i+1}.png`,d]),
  ['word/document.xml',X+`<w:document xmlns:w="${NS}wordprocessingml/2006/main" xmlns:r="${REL}" xmlns:wp="${NS}drawingml/2006/wordprocessingDrawing" xmlns:a="${NS}drawingml/2006/main" xmlns:pic="${NS}drawingml/2006/picture"><w:body>${body}<w:sectPr>${parts.map(([n,t,,k])=>`<w:${t}Reference w:type="${k}" r:id="${n}"/>`).join('')}<w:pgSz w:w="${tw(W)}" w:h="${tw(H)}"${W>H?' w:orient="landscape"':''}/><w:pgMar w:top="${tw(mt)}" w:right="${tw(mr)}" w:bottom="${tw(mb)}" w:left="${tw(ml)}" w:header="${tw(mt/2)}" w:footer="${tw(mb/2)}"/>${o.start>1?`<w:pgNumType w:start="${o.start}"/>`:''}${o.skip?'<w:titlePg/>':''}</w:sectPr></w:body></w:document>`]]))}
/* ميزان */
const col=i=>(i>25?col((i/26|0)-1):'')+String.fromCharCode(65+i%26),num=s=>[...s].reduce((a,c)=>a*26+c.charCodeAt(0)-64,0)-1,split=k=>{const m=k.match(/([A-Z]+)(\d+)/);return[num(m[1]),m[2]-1]};
let D,sel=[0,0,0,0];const P={paper:'210,297',land:'',fit:'1'};
const fresh=()=>({cells:{},cache:{},fmt:{},w:{},h:{},nc:12,nr:40,rtl:document.documentElement.lang!='en'});
function load(){if(D)return;try{D=JSON.parse(localStorage.getItem('bac-warraq-sheet'))}catch{}if(D)return;D=fresh();try{const o=JSON.parse(localStorage.getItem('bac-mirqam'));Object.assign(D,{cells:o.cells||{},fmt:o.fmt||{},nc:o.nc||12,nr:o.nr||40})}catch{}}
function val(k,seen=new Set){const s=String(D.cells[k]??'');if(s[0]!='=')return s;if(seen.has(k))return'#CYCLE';seen=new Set(seen).add(k);
 let x=s.slice(1).toUpperCase().replace(/\$/g,'').replace(/(SUM|AVERAGE|MIN|MAX|COUNT)\(([A-Z]+\d+):([A-Z]+\d+)\)/g,(_,f,a,b)=>{const[c1,r1]=split(a),[c2,r2]=split(b),L=[];for(let c=c1;c<=c2;c++)for(let r=r1;r<=r2;r++){const v=val(col(c)+(r+1),seen);if(v!==''&&!isNaN(v))L.push(+v)}
  const t=L.reduce((p,q)=>p+q,0);return`(${{SUM:t,AVERAGE:t/(L.length||1),MIN:L.length?Math.min(...L):0,MAX:L.length?Math.max(...L):0,COUNT:L.length}[f]})`}).replace(/[A-Z]+\d+/g,c=>`(${Number(val(c,seen))||0})`);
 if(!/^[\d\s.+\-*/()e]+$/.test(x))return D.cache[k]??'#ERR';try{const r=Function('return '+x)();return isFinite(r)?+r.toFixed(8):'#ERR'}catch{return'#ERR'}}
async function readFile(f,T){const buf=await f.arrayBuffer(),n=fresh();
 if(/\.(csv|tsv|txt)$/i.test(f.name)){const u=new Uint8Array(buf);let s;if(u[0]==255&&u[1]==254)s=new TextDecoder('utf-16le').decode(buf);else try{s=new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch{s=new TextDecoder('windows-1256').decode(buf)}
  s=s.replace(/^\uFEFF/,'');const first=s.split('\n')[0],d=['\t',';',','].sort((a,b)=>first.split(b).length-first.split(a).length)[0],rows=[[]];let v='',q=false;
  for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c=='"'){if(s[i+1]=='"'){v+='"';i++}else q=false}else v+=c}else if(c=='"'&&!v)q=true;else if(c==d){rows.at(-1).push(v);v=''}else if(c=='\n'){rows.at(-1).push(v);v='';rows.push([])}else if(c!='\r')v+=c}
  rows.at(-1).push(v);rows.forEach((r,j)=>r.forEach((x,i)=>{if(x!==''){n.cells[col(i)+(j+1)]=x;n.nc=Math.max(n.nc,i+1);n.nr=Math.max(n.nr,j+1)}}));n.rtl=/[\u0600-\u06FF]/.test(s)}
 else{const z=await unzip(buf),xml=async p=>new DOMParser().parseFromString(z[p]?await z[p]():'<x/>','application/xml'),all=(d,t)=>[...d.getElementsByTagName(t)];
  const names=all(await xml('xl/workbook.xml'),'sheet').map(s=>s.getAttribute('name')),paths=Object.keys(z).filter(p=>/^xl\/worksheets\/[^/]+\.xml$/.test(p)).sort((a,b)=>a.localeCompare(b,0,{numeric:true}));
  const which=paths.length>1?(+prompt(T('اكتب رقم الورقة:','Sheet number:')+'\n'+names.map((x,i)=>`${i+1}. ${x}`).join('\n'),'1')||1)-1:0;
  const strings=all(await xml('xl/sharedStrings.xml'),'si').map(si=>all(si,'t').filter(t=>t.parentNode.nodeName!='rPh').map(t=>t.textContent).join(''));
  const st=await xml('xl/styles.xml'),custom=Object.fromEntries(all(st,'numFmt').map(e=>[e.getAttribute('numFmtId'),e.getAttribute('formatCode')])),xfs=all(st,'cellXfs')[0],isDate=i=>{const id=+xfs?.children[i]?.getAttribute('numFmtId');return id>=14&&id<=17||id==22||/[yd]/i.test((custom[id]||'').replace(/"[^"]*"|\[[^\]]*\]/g,''))};
  const sh=await xml(paths[which]||paths[0]);n.rtl=all(sh,'sheetView')[0]?.getAttribute('rightToLeft')=='1';
  for(const c of all(sh,'col'))if(c.getAttribute('customWidth'))for(let i=+c.getAttribute('min')-1;i<Math.min(+c.getAttribute('max'),200);i++)n.w[i]=Math.round(c.getAttribute('width')*7+5);
  for(const c of all(sh,'c')){const k=c.getAttribute('r'),t=c.getAttribute('t'),f=all(c,'f')[0]?.textContent;let v=all(c,'v')[0]?.textContent??'';
   if(t=='s')v=strings[+v]??'';else if(t=='inlineStr')v=all(c,'t').map(x=>x.textContent).join('');else if(v&&!t&&isDate(+c.getAttribute('s')))v=new Date(Math.round((v-25569)*864e5)).toISOString().slice(0,10);
   if(f){n.cells[k]='='+f;n.cache[k]=v}else if(v!=='')n.cells[k]=v;else continue;const[i,j]=split(k);n.nc=Math.max(n.nc,i+1);n.nr=Math.max(n.nr,j+1)}}
 if(n.nr>2000||n.nc>100)throw Error(T('الملف أكبر من 2000 صف أو 100 عمود، ومش هفتحه ناقص.','File exceeds 2000 rows or 100 columns, so it was not opened partially.'));return n}
function xlsx(){const rows=[];for(let r=0;r<D.nr;r++){let c='';for(let i=0;i<D.nc;i++){const k=col(i)+(r+1),s=D.cells[k];if(s==null||s==='')continue;const v=val(k);
   if(String(s)[0]=='=')c+=`<c r="${k}"${isNaN(v)?' t="str"':''}><f>${esc(s.slice(1))}</f><v>${esc(v)}</v></c>`;else if(/^-?(0|[1-9]\d{0,14})(\.\d+)?$/.test(s))c+=`<c r="${k}"><v>${s}</v></c>`;else c+=`<c r="${k}" t="inlineStr"><is><t xml:space="preserve">${esc(s)}</t></is></c>`}
  const h=D.h[r];if(c||h)rows.push(`<row r="${r+1}"${h?` ht="${h*.75}" customHeight="1"`:''}>${c}</row>`)}
 const M=NS+'spreadsheetml/2006/main',cols=Object.entries(D.w).map(([i,w])=>`<col min="${+i+1}" max="${+i+1}" width="${(w-5)/7}" customWidth="1"/>`).join('');
 download('mizan.xlsx',zip([['[Content_Types].xml',types([['xl/workbook.xml','spreadsheetml.sheet.main'],['xl/worksheets/sheet1.xml','spreadsheetml.worksheet']])],['_rels/.rels',rels([['r1','officeDocument','xl/workbook.xml']])],
  ['xl/workbook.xml',X+`<workbook xmlns="${M}" xmlns:r="${REL}"><sheets><sheet name="Sheet1" sheetId="1" r:id="r1"/></sheets></workbook>`],['xl/_rels/workbook.xml.rels',rels([['r1','worksheet','worksheets/sheet1.xml']])],
  ['xl/worksheets/sheet1.xml',X+`<worksheet xmlns="${M}"><sheetViews><sheetView workbookViewId="0" rightToLeft="${D.rtl?1:0}"/></sheetViews>${cols?`<cols>${cols}</cols>`:''}<sheetData>${rows.join('')}</sheetData></worksheet>`]]))}
function mizan({ws,out,print2,el,button,T}){load();ws.textContent='';ws.style.gridTemplateColumns='1fr 1fr 230px';
 const save=()=>{try{localStorage.setItem('bac-warraq-sheet',JSON.stringify(D))}catch{alert(T('مساحة الحفظ خلصت. صدّر XLSX قبل ما تقفل.','Storage is full. Export XLSX before closing.'))}};
 const bar=el('header',{},ws),main=el('main',{},ws),side=el('aside',{},ws);main.style.cssText='grid-column:1/3;overflow:auto';main.dir=D.rtl?'rtl':'ltr';
 const where=el('b',{},bar),fx=el('input',{dir:'ltr',placeholder:T('قيمة أو =SUM(A1:A5)','Value or =SUM(A1:A5)')},bar);fx.style.cssText='flex:1;min-width:200px';
 const t=el('table',{className:'sh mqs-t',dir:D.rtl?'rtl':'ltr'},main),group=el('colgroup',{},t),cells=[],cols=[];el('col',{},group).style.width='42px';let total=42;
 for(let i=0;i<D.nc;i++){const c=el('col',{},group),w=D.w[i]||90;c.style.width=w+'px';total+=w;cols.push(c)}t.style.width=total+'px';
 const drag=(h,axis,i,target)=>{h.onpointerdown=e=>{e.preventDefault();e.stopPropagation();const x=e.clientX,y=e.clientY,a=axis=='w'?D.w[i]||90:target.offsetHeight,tw=parseFloat(t.style.width);
   const move=m=>{if(axis=='w'){D.w[i]=Math.max(30,a+(m.clientX-x)*(D.rtl?-1:1));cols[i].style.width=D.w[i]+'px';t.style.width=tw+D.w[i]-a+'px'}else{D.h[i]=Math.max(22,a+m.clientY-y);target.style.height=D.h[i]+'px'}};
   const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);save();show()};addEventListener('pointermove',move);addEventListener('pointerup',up)}};
 const head=el('tr',{},t);el('th',{onclick:()=>pick(0,0,D.nc-1,D.nr-1)},head);
 for(let i=0;i<D.nc;i++){const h=el('th',{textContent:col(i),onclick:()=>pick(i,0,i,D.nr-1)},head);drag(el('span',{className:'mqs-cw'},h),'w',i)}
 const pick=(a,b,c,d)=>{sel=[a,b,c,d];show()},box4=()=>[Math.min(sel[0],sel[2]),Math.min(sel[1],sel[3]),Math.max(sel[0],sel[2]),Math.max(sel[1],sel[3])];
 const paint=()=>cells.forEach((r,j)=>r.forEach((d,i)=>{if(d!=document.activeElement)d.textContent=val(col(i)+(j+1))}));
 let down=false;addEventListener('pointerup',()=>down=false);
 for(let j=0;j<D.nr;j++){const r=el('tr',{},t);if(D.h[j])r.style.height=D.h[j]+'px';const h=el('th',{textContent:j+1,onclick:()=>pick(0,j,D.nc-1,j)},r);drag(el('span',{className:'mqs-rh'},h),'h',j,r);cells[j]=[];
  for(let i=0;i<D.nc;i++){const k=col(i)+(j+1),d=cells[j][i]=el('td',{contentEditable:'plaintext-only',dir:'auto'},r);Object.assign(d.style,D.fmt[k]);
   d.onpointerdown=e=>{down=true;if(e.shiftKey){e.preventDefault();pick(sel[0],sel[1],i,j)}else pick(i,j,i,j)};d.onpointerenter=()=>{if(down){getSelection().removeAllRanges();pick(sel[0],sel[1],i,j)}};
   d.onfocus=()=>{fx.value=D.cells[k]??'';d.textContent=fx.value};d.oninput=()=>{D.cells[k]=fx.value=d.textContent;delete D.cache[k];save()};d.onblur=paint;
   d.onkeydown=e=>{const to=e.key=='Enter'||e.key=='ArrowDown'?j+1:e.key=='ArrowUp'?j-1:null;if(to!=null){e.preventDefault();cells[to]?.[i].focus();if(cells[to])pick(i,to,i,to)}else if(e.key=='Delete'&&(sel[0]!=sel[2]||sel[1]!=sel[3])){e.preventDefault();each(k=>delete D.cells[k]);d.textContent=fx.value='';save();paint()}};
   d.onpaste=e=>{e.preventDefault();const g=e.clipboardData.getData('text/plain').replace(/\r?\n$/,'').split(/\r?\n/).map(x=>x.split('\t'));if(g.length==1&&g[0].length==1){document.execCommand('insertText',false,g[0][0]);return}
    d.blur();g.forEach((row,y)=>row.forEach((v,x)=>{D.cells[col(i+x)+(j+y+1)]=v}));D.nr=Math.max(D.nr,j+g.length);D.nc=Math.max(D.nc,i+Math.max(...g.map(x=>x.length)));save();again()};
   d.oncopy=e=>{const[a,b,c,z]=box4();if(a==c&&b==z)return;e.preventDefault();e.clipboardData.setData('text/plain',Array.from({length:z-b+1},(_,y)=>Array.from({length:c-a+1},(_,x)=>val(col(a+x)+(b+y+1))).join('\t')).join('\n'))}}}
 const each=f=>{const[a,b,c,d]=box4();for(let j=b;j<=d;j++)for(let i=a;i<=c;i++)f(col(i)+(j+1),i,j)};
 fx.oninput=()=>{const k=col(sel[0])+(sel[1]+1);D.cells[k]=fx.value;delete D.cache[k];save();paint()};
 const again=()=>mizan({ws,out,print2,el,button,T});
 const style=(key,v)=>{const on=(D.fmt[col(sel[0])+(sel[1]+1)]||{})[key]==v;each((k,i,j)=>{const f=D.fmt[k]||={};f[key]=on?'':v;cells[j][i].style[key]=f[key]});save()};
 button(T('عريض','Bold'),()=>style('fontWeight','700'),bar);button(T('توسيط','Center'),()=>style('textAlign','center'),bar);
 button(T('محاذاة يمين','Align right'),()=>style('textAlign','right'),bar);button(T('محاذاة شمال','Align left'),()=>style('textAlign','left'),bar);
 const insert=right=>{if(D.nc>=100)return;const[a,,c]=box4(),at=right==D.rtl?a:c+1,move=k=>{const[i,j]=split(k);return col(i>=at?i+1:i)+(j+1)};
  for(const m of['cells','fmt','cache'])D[m]=Object.fromEntries(Object.entries(D[m]).map(([k,v])=>[move(k),m=='cells'&&String(v)[0]=='='?v.replace(/(\$?)([A-Za-z]+)(\$?)(\d+)/g,(_,x,l,y,r)=>{const i=num(l.toUpperCase());return x+col(i>=at?i+1:i)+y+r}):v]));
  D.w=Object.fromEntries(Object.entries(D.w).map(([i,v])=>[+i>=at?+i+1:+i,v]));D.nc++;sel=[at,0,at,D.nr-1];save();again()};
 button(T('+ عمود يمين','+ Column right'),()=>insert(true),bar);button(T('+ عمود شمال','+ Column left'),()=>insert(false),bar);
 el('input',{type:'color',value:'#fff27a',title:T('لون الخلايا','Cell color'),oninput:e=>each((k,i,j)=>{(D.fmt[k]||={}).background=cells[j][i].style.background=e.target.value;save()})},bar);
 button(D.rtl?T('الاتجاه: يمين','Direction: RTL'):T('الاتجاه: شمال','Direction: LTR'),()=>{D.rtl=!D.rtl;save();again()},bar);
 button(T('+ صف','+ Row'),()=>{D.nr++;save();again()},bar);
 const field=(label,opts,value,f)=>{const l=el('label',{textContent:label},side),i=el(opts?'select':'input',{},l);if(opts)opts.forEach(([v,n])=>el('option',{value:v,textContent:n},i));else i.type='number';i.value=value;i.onchange=()=>f(i.value);return i};
 const wmm=field(T('عرض العمود (مم)','Column width (mm)'),0,0,v=>{const[a,,c]=box4();for(let i=a;i<=c;i++){D.w[i]=Math.max(30,v*96/25.4)}save();again()}),hmm=field(T('ارتفاع الصف (مم)','Row height (mm)'),0,0,v=>{const[,b,,d]=box4();for(let j=b;j<=d;j++)D.h[j]=Math.max(22,v*96/25.4);save();again()});
 field(T('الورق','Paper'),[['210,297','A4'],['148,210','A5'],['297,420','A3'],['216,279','Letter']],P.paper,v=>P.paper=v);
 field(T('الوضع','Orientation'),[['',T('طولي','Portrait')],['1',T('عرضي','Landscape')]],P.land,v=>P.land=v);
 field(T('ظبط على عرض الورقة','Fit to width'),[['1',T('أيوه','Yes')],['',T('لأ','No')]],P.fit,v=>P.fit=v);
 const printIt=only=>{let[a,b,c,d]=box4();if(!only){a=b=0;c=d=0;for(const k in D.cells)if(D.cells[k]!==''){const[i,j]=split(k);c=Math.max(c,i);d=Math.max(d,j)}}
  let[w,h]=P.paper.split(',').map(Number);if(P.land)[w,h]=[h,w];let wide=0,cg='',rows='';for(let i=a;i<=c;i++){const x=D.w[i]||90;wide+=x;cg+=`<col style="width:${x}px">`}
  for(let j=b;j<=d;j++){rows+=`<tr${D.h[j]?` style="height:${D.h[j]}px"`:''}>`;for(let i=a;i<=c;i++){const k=col(i)+(j+1),f=D.fmt[k]||{};rows+=`<td dir="auto" style="font-weight:${f.fontWeight||''};text-align:${f.textAlign||''};background:${esc(f.background||'')}">${esc(val(k))}</td>`}rows+='</tr>'}
  const k=P.fit?Math.min(1,(w-20)*96/25.4/wide):1;out.innerHTML=`<table class="mqs-pt" dir="${D.rtl?'rtl':'ltr'}" style="width:${wide}px;zoom:${k}"><colgroup>${cg}</colgroup>${rows}</table>`;print2(`${w}mm ${h}mm`,'10mm')};
 button(T('اطبع المحدد','Print selection'),()=>printIt(true),side);button(T('اطبع الكل','Print all'),()=>printIt(false),side);
 button(T('هات جدول ‏(.xlsx / .csv)','Open table (.xlsx / .csv)'),()=>{const i=el('input',{type:'file',accept:'.xlsx,.xlsm,.csv,.tsv,.txt',onchange:async()=>{try{const n=await readFile(i.files[0],T);if(Object.keys(D.cells).length&&!confirm(T('الملف هيحل محل الجدول الحالي. تكمل؟','Replace the current sheet?')))return;D=n;sel=[0,0,0,0];save();again()}catch(x){alert(x?.message||T('ماقدرتش أقرا الملف. صيغة .xls القديمة احفظها xlsx الأول.','Could not read this file. Save old .xls as .xlsx first.'))}}});i.click()},side);
 button(T('نزّل XLSX','Download XLSX'),xlsx,side);
 button(T('نزّل CSV','Download CSV'),()=>download('mizan.csv',new Blob(['\uFEFF'+Array.from({length:D.nr},(_,j)=>Array.from({length:D.nc},(_,i)=>'"'+String(val(col(i)+(j+1))).replace(/"/g,'""')+'"').join(',')).join('\r\n')],{type:'text/csv'})),side);
 function show(){const[a,b,c,d]=box4();cells.forEach((r,j)=>r.forEach((e,i)=>e.classList.toggle('sel',i>=a&&i<=c&&j>=b&&j<=d)));where.textContent=col(a)+(b+1)+(a!=c||b!=d?':'+col(c)+(d+1):'');fx.value=D.cells[col(sel[0])+(sel[1]+1)]??'';wmm.value=Math.round((D.w[a]||90)*25.4/96);hmm.value=Math.round((D.h[b]||cells[b]?.[0].offsetHeight||26)*25.4/96)}
 sel=sel.map((v,i)=>Math.min(v,(i%2?D.nr:D.nc)-1));paint();show()}
window.mqIO={docx,mizan};
})();
