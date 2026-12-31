/* ورّاق: الخزانة (الواجهة)، نسخة احتياطية، فتح docx، ترتيب الشريط والموبايل */
(function run(n){const box=document.getElementById('mq'),bar=box?.querySelector('#mq-bar');if(!window.mqDocs||!box?.querySelector('#mqh-f')){if(n<600)setTimeout(run,50,n+1);return}
const el=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
el('style',{textContent:`#mqw{position:fixed;inset:0;z-index:100020;overflow:auto;background:radial-gradient(circle at 50% 0,#2b3760,#121830 70%);color:#f3ead6;font-family:Amiri,serif;text-align:center;padding:4vh 16px}
#mqw .fr{max-width:820px;margin:auto;padding:28px 18px}#mqw h1{display:block;width:100%;text-align:center!important;font-family:'Aref Ruqaa',Amiri,serif;font-size:clamp(70px,14vw,140px);margin:0;color:#e6c675;line-height:1.3;animation:mqink 1.1s ease-out}
@keyframes mqink{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0)}}@media(prefers-reduced-motion:reduce){#mqw h1{animation:none}}
#mq #mqw button{font-family:inherit;font-size:18px;margin:5px;padding:8px 18px;background:none;color:#f3ead6;border:1px solid #c9a24b;border-radius:2px;cursor:pointer}#mq #mqw button:hover,#mq #mqw button:focus-visible{background:#c9a24b;color:#121830}
#mqw .lv{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;margin:22px 0}#mq #mqw .lv button{width:130px;height:175px;background:#f3ead6;color:#1c2440;border:0;padding:10px;font-size:14px;overflow:hidden;box-shadow:4px 5px 0 #c9a24b66;display:flex;flex-direction:column;gap:6px;text-align:center}#mqw .lv small{opacity:.7;line-height:1.7;overflow:hidden;white-space:pre-line}
#mq #mqw .wq-go button:first-child{background:#e6c675;color:#121830;font-weight:700;min-width:140px}#mq #mqw .wq-keep{margin-bottom:22px}#mq #mqw .wq-keep button{font-size:15px;border-color:transparent;text-decoration:underline;text-underline-offset:6px}
#mqw .hard{font-size:17px;line-height:2;color:#cdbd93}#mqw .hard div{margin:auto}
@media(max-width:700px){#mq #mq-bar{flex-wrap:nowrap;overflow-x:auto}#mq #mq-bar>*{flex:0 0 auto}#mq nav{width:56px!important;font-size:11px}#mq nav small{display:none}#mq #mqs{inset-inline-start:56px;grid-template-columns:1fr!important;overflow:auto}}
@media print{#mqw{display:none!important}}`},document.head);
const KEYS=()=>Object.keys(localStorage).filter(k=>/^bac-(mirqam|warraq)/.test(k));
const backup=()=>BACLock.save(JSON.stringify({warraq:1,data:Object.fromEntries(KEYS().map(k=>[k,localStorage.getItem(k)]))}),'warraq-'+new Date().toISOString().slice(0,10)+'.warraq');
const pick=(accept,f)=>{const i=el('input',{type:'file',accept,onchange:()=>i.files[0]&&f(i.files[0])});i.click()};
const restore=()=>pick('.warraq',async f=>{try{const raw=await BACLock.open(f);if(!raw)return;const d=JSON.parse(new TextDecoder().decode(raw));const list=Object.entries(d.data).filter(([k,v])=>/^bac-(mirqam|warraq)/.test(k)&&typeof v=='string');if(d.warraq!=1||!list.length)throw 0;
 if(!confirm('هنزّل نسخة من شغلك الحالي الأول، وبعدين أرجّع الملف ده مكانه. تكمل؟'))return;if(!await backup())return;const old=KEYS().map(k=>[k,localStorage.getItem(k)]);try{KEYS().forEach(k=>localStorage.removeItem(k));list.forEach(([k,v])=>localStorage.setItem(k,v))}catch(e){old.forEach(([k,v])=>localStorage.setItem(k,v));throw e}location.reload()}catch{alert('الملف ده ما ينفعش أو المساحة مش كفاية. شغلك زي ما هو.')}});
/* فتح docx: نص وتنسيق أساسي وجداول */
async function unzip(buf,name){const v=new DataView(buf),u=new Uint8Array(buf);let e=buf.byteLength-22;while(v.getUint32(e,true)!=0x06054b50)e--;let o=v.getUint32(e+16,true);
 for(let i=v.getUint16(e+10,true);i--;){const l=v.getUint16(o+28,true),h=v.getUint32(o+42,true),size=v.getUint32(o+20,true);if(new TextDecoder().decode(u.subarray(o+46,o+46+l))==name){const s=h+30+v.getUint16(h+26,true)+v.getUint16(h+28,true),d=u.slice(s,s+size);return v.getUint16(o+10,true)?new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():new TextDecoder().decode(d)}o+=46+l+v.getUint16(o+30,true)+v.getUint16(o+32,true)}throw 0}
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const kids=(e,t)=>[...e.children].filter(c=>c.localName==t),has=(e,t)=>{const x=e.getElementsByTagName('w:'+t)[0];return x&&!['0','false','none'].includes(x.getAttribute('w:val'))};
const para=p=>{let h='';for(const r of p.getElementsByTagName('w:r')){let t='';for(const c of r.children)t+=c.localName=='t'?esc(c.textContent):c.localName=='br'?'<br>':c.localName=='tab'?' ':'';const pr=kids(r,'rPr')[0];if(t&&pr)for(const[k,tag]of[['b','b'],['i','i'],['u','u']])if(has(pr,k))t=`<${tag}>${t}</${tag}>`;h+=t}
 const pr=kids(p,'pPr')[0],st=pr?.getElementsByTagName('w:pStyle')[0]?.getAttribute('w:val')||'',jc=pr?.getElementsByTagName('w:jc')[0]?.getAttribute('w:val'),tag=/^(Heading|heading)?[1-3]$|^Heading[1-3]$|^Title$/.test(st)?'h'+(st.match(/\d/)?.[0]||1):'p';
 return`<${tag}${jc=='center'?' style="text-align:center"':jc=='both'?' style="text-align:justify"':''}>${h||'<br>'}</${tag}>`};
const word=()=>pick('.docx',async f=>{try{const x=new DOMParser().parseFromString(await unzip(await f.arrayBuffer(),'word/document.xml'),'text/xml'),body=x.getElementsByTagName('w:body')[0];
 const html=[...body.children].map(c=>c.localName=='p'?para(c):c.localName=='tbl'?'<table>'+kids(c,'tr').map(r=>'<tr>'+kids(r,'tc').map(d=>'<td>'+kids(d,'p').map(para).join('')+'</td>').join('')+'</tr>').join('')+'</table>':'').join('');
 enter(()=>mqDocs.add(f.name.replace(/\.docx$/i,'').slice(0,40),html));alert('اتفتح في تبويب جديد. الصور والرأس والتذييل وبعض التنسيق مش بيتنقلوا.')}catch{alert('ما قدرتش أفتح الملف. لازم يكون docx.')}});
/* الخزانة */
let H;const enter=f=>{H?.remove();H=null;[...box.querySelectorAll('nav button')].find(b=>/متن|Matn/.test(b.textContent))?.click();setTimeout(()=>f?.(),300)};
const home=()=>{H?.remove();H=el('div',{id:'mqw',dir:'rtl'},box);const d=el('div',{className:'fr'},H);el('h1',{textContent:'ورّاق'},d);el('div',{textContent:'من الحِبر إلى الورق'},d);
 const lv=el('div',{className:'lv'},d);for(const x of mqDocs.list()){const b=el('button',{onclick:()=>enter(()=>mqDocs.open(x.id))},lv);el('b',{textContent:x.name},b);el('small',{textContent:new DOMParser().parseFromString(((x.id==mqDocs.cur()?box.querySelector('.mq-pg')?.innerHTML:x.html)||'').replace(/<\/(h\d|p|div|li|td|tr)>|<br[^>]*>/g,'$&\n'),'text/html').body.textContent.replace(/\s*\n\s*/g,'\n').trim().slice(0,90)},b)}
 const row=(cls,list)=>{const r=el('div',{className:cls},d);for(const[t,f,tip]of list)el('button',{textContent:t,onclick:f,title:tip||''},r)};
 row('wq-go',[['ادخل',()=>enter()],['ورقة جديدة',()=>enter(()=>mqDocs.add('مستند '+(mqDocs.list().length+1),'<h1><br></h1><p><br></p>'))],['هات ملف',word,'ملف ‎.docx من جهازك']]);
 row('wq-keep',[[document.documentElement.lang=='en'?'💾 Save .warraq file':'💾 احفظ ملف .warraq',backup,'كل أوراق ورّاق في ملف واحد'],[document.documentElement.lang=='en'?'📂 Import .warraq file':'📂 استيراد ملف .warraq',restore]]);};
const nav=box.querySelector('nav');nav.firstElementChild.style.cursor='pointer';nav.firstElementChild.title='الخزانة';nav.firstElementChild.onclick=home;
new MutationObserver(()=>{if(!box.hidden&&!box.dataset.home){box.dataset.home=1;home()}}).observe(box,{attributes:true,attributeFilter:['hidden']});if(!box.hidden){box.dataset.home=1;home()}
/* ترتيب الشريط: من غير المتكرر */
const tidy=()=>{for(const e of bar.children){const t=(e.tagName=='SELECT'?e.options[0]?.text:e.textContent)?.trim();if(['صورة','تظليل','الحجم','بحث واستبدال','Image','Highlight','Size','Find & replace'].includes(t))e.style.display='none'}};
tidy();new MutationObserver(tidy).observe(bar,{childList:true,subtree:true,characterData:true});
})(0);
