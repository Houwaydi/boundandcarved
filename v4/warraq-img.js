/* ورّاق: تنزيل الصفحات والشرايح والجدول صور */
(function run(n){const box=document.getElementById('mq'),nav=box?.querySelector('nav');if(!nav||!window.mqDocs){if(n<400)setTimeout(run,50,n+1);return}
const el=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
const T=(a,e)=>document.documentElement.lang=='en'?e:a,seen=e=>e&&e.getClientRects().length,wait=ms=>new Promise(r=>setTimeout(r,ms));
const data=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function fonts(used){let out='';for(const s of document.styleSheets){let rules;try{rules=s.cssRules}catch{continue}
 for(const r of rules){if(!(r instanceof CSSFontFaceRule))continue;if(!used.has(r.style.fontFamily.replace(/["']/g,'')))continue;let css=r.cssText;
  for(const m of[...css.matchAll(/url\("?([^")]+)"?\)/g)]){if(m[1].startsWith('data:'))continue;const b=await(await fetch(new URL(m[1],s.href||location.href))).blob();css=css.replace(m[1],await data(b))}out+=css}}return out}
/* نسخة من العنصر بتنسيقه كله */
async function shot(src,clean){const used=new Set(),c=src.cloneNode(true),a=[src,...src.querySelectorAll('*')],b=[c,...c.querySelectorAll('*')];
 a.forEach((e,i)=>{const cs=getComputedStyle(e);let s='';for(const k of cs)s+=`${k}:${cs.getPropertyValue(k)};`;b[i].setAttribute('style',s);cs.fontFamily.split(',').forEach(f=>used.add(f.trim().replace(/["']/g,'')));
  if(/^(INPUT|TEXTAREA)$/.test(e.tagName)){b[i].setAttribute('value',e.value);b[i].textContent=e.value}});
 for(const k of['inset-block-start','inset-block-end','inset-inline-start','inset-inline-end','top','left','right','bottom'])c.style.removeProperty(k);Object.assign(c.style,{transform:'none',margin:'0',position:'relative',boxShadow:'none',outline:'0'});clean?.(c);
 c.dir=getComputedStyle(src).direction;return{c,font:await fonts(used)}}
const svg=({c,font},W,H,top,k)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W*k}" height="${H*k}" viewBox="0 ${top} ${W} ${H}"><style>${font.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</style><foreignObject width="${W}" height="${top+H}">${new XMLSerializer().serializeToString(c)}</foreignObject></svg>`;
async function out(s,W,H,top,o,name){if(o.type=='svg')return put(new Blob([svg(s,W,H,top,1)],{type:'image/svg+xml'}),name+'.svg');
 const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(s,W,H,top,o.k));await i.decode();await wait(120);
 const cv=el('canvas',{width:Math.round(W*o.k),height:Math.round(H*o.k)}),x=cv.getContext('2d');if(!o.clear){x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height)}x.drawImage(i,0,0,cv.width,cv.height);
 const b=await new Promise(r=>cv.toBlob(r,'image/'+o.type,.95));if(!b)throw 0;put(b,name+'.'+(o.type=='jpeg'?'jpg':o.type))}
let files=[];const put=(b,n)=>files.push([b,n]);
async function run_(o){files=[];const bare=c=>{if(o.clear){c.style.background='transparent'}};
 const slide=box.querySelector('#mqs main .mqs-s'),table=box.querySelector('.mqs-t'),page=box.querySelector('#mq-w .mq-pg');
 if(seen(slide)){const th=[...box.querySelectorAll('.mqs-th')],cur=th.findIndex(t=>t.classList.contains('on'));
  for(let i=0;i<(o.all?th.length:1);i++){if(o.all){box.querySelectorAll('.mqs-th')[i].click();await wait(150)}const e=box.querySelector('#mqs main .mqs-s');
   await out(await shot(e,c=>{c.querySelectorAll('.mqs-h,.mqs-g').forEach(x=>x.remove());c.querySelectorAll('.on').forEach(x=>x.style.outline='0');bare(c)}),e.offsetWidth,e.offsetHeight,0,o,'شريحة '+(i+1))}
  if(o.all)box.querySelectorAll('.mqs-th')[cur]?.click()}
 else if(seen(table)){await out(await shot(table,c=>{c.querySelectorAll('.mqs-cw,.mqs-rh').forEach(x=>x.remove());c.querySelectorAll('.sel').forEach(x=>{x.style.outline='0';x.style.boxShadow='none'})}),table.offsetWidth,table.offsetHeight,0,o,'جدول')}
 else if(seen(page)){const s=await shot(page,c=>{if(o.clear){c.style.background='transparent'}}),mm=96/25.4,H=parseFloat(page.style.minHeight)*mm,W=page.offsetWidth,N=Math.max(1,Math.round((page.offsetHeight+28)/(H+28)));
  for(let i=0;i<(o.all?N:1);i++)await out(s,W,H,i*(H+28),o,'صفحة '+(i+1))}
 else return alert(T('افتح متن أو مشهد أو ميزان الأول.','Open a document, slides or a sheet first.'));
 for(const[b,name]of files){const a=el('a',{download:name,href:URL.createObjectURL(b)});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}}
function open(){const d=el('dialog',{dir:T('rtl','ltr')},document.body);d.style.cssText='background:#1b2342;color:#f3ead6;border:2px solid #c9a24b;padding:18px;width:min(360px,88vw)';d.onclose=()=>d.remove();
 el('b',{textContent:T('تنزيل صور','Download images')},d);
 const pick=(label,opts)=>{const l=el('label',{textContent:label},d);l.style.cssText='display:flex;justify-content:space-between;gap:8px;margin:10px 0';const s=el('select',{},l);s.style.cssText='width:200px;color:#121830;background:#f3ead6';for(const[v,t]of opts)el('option',{value:v,textContent:t},s);return s};
 const type=pick(T('الصيغة','Format'),[['png','PNG'],['jpeg','JPG'],['webp','WEBP'],['svg','SVG']]);
 const k=pick(T('الجودة','Quality'),[[2,T('عالية','High')],[1,T('خفيفة','Small')],[3.125,T('للطباعة 300dpi','Print 300dpi')],[6.25,T('أقصى 600dpi','Max 600dpi')]]);
 const what=pick(T('إيه','What'),[[1,T('الكل','All')],[0,T('الحالية بس','Current only')]]);
 const bg=pick(T('الخلفية','Background'),[[0,T('زي ما هي','As is')],[1,T('شفافة (PNG و WEBP)','Transparent (PNG, WEBP)')]]);
 const go=el('button',{textContent:T('نزّل','Download')},d),no=el('button',{textContent:T('إلغاء','Cancel'),onclick:()=>d.close()},d);for(const b of[go,no])b.style.cssText='margin-inline-end:6px;padding:6px 14px';
 go.onclick=async()=>{const o={type:type.value,k:+k.value,all:+what.value,clear:+bg.value&&type.value!='jpeg'};d.close();try{await run_(o)}catch(e){console.error(e);alert(T('ماقدرتش أعمل الصورة. جرّب جودة أقل.','Could not create the image. Try a lower quality.'))}};
 d.showModal()}
const b=el('button',{textContent:'تنزيل صور',id:'mqi'},box);el('style',{textContent:'@media print{#mqi{display:none!important}}'},document.head);b.style.cssText='position:absolute;inset-inline-start:6px;bottom:105px;width:84px;z-index:100010;font:inherit;font-size:13px;padding:8px 2px;background:#e6c675;color:#121830;border:0;border-radius:6px;cursor:pointer';b.onclick=e=>{e.stopPropagation();open()};window.mqImages=run_})(0);
