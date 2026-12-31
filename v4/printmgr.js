/* مدير الطباعة (الخطوة 12): بيجهّز ملف لكل طابعة وتقرير. الصفحات بتتنسخ من غير إعادة ضغط. */
window.BACPrintMgr=(root,hooks)=>{
root.innerHTML=`<style>.pm p{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.pm input[type=number]{width:74px}.pm pre{white-space:pre-wrap;direction:rtl}</style><div class="pm">
<p><label>ملفات PDF <input type="file" id="pmf" accept="application/pdf" multiple></label></p>
<p><label>الصفحات <input id="pmr" placeholder="الكل، أو 1-8, 12"></label><label>عدد النسخ <input type="number" id="pmc" value="1" min="1" max="500"></label><select id="pmo"><option value="set">مجمّعة (1 2 3، 1 2 3)</option><option value="page">كل صفحة ورا بعض (1 1، 2 2)</option></select></p>
<p><select id="pms"><option value="all">كل الصفحات</option><option value="odd">الفردي بس</option><option value="even">الزوجي بس</option><option value="split">فردي وزوجي في ملفين</option></select><label><input type="checkbox" id="pmv"> ترتيب معكوس</label></p>
<p><label>صفحات الكراسة في الملف <input type="number" id="pmg" value="1" min="1"></label><small>ملزمة 4 ورقات مطوية = 8 صفحات في ملف البوكليت (وجه وضهر كل فرخ صفحتين). سيبها 1 لو مفيش كراسات.</small></p>
<p><label>الطابعات (سطر لكل طابعة)<br><textarea id="pmn" rows="3">طابعة 1</textarea></label></p>
<p><button id="pmgo">جهّز الملفات</button></p><pre id="pmrep"></pre><small>البرنامج ما بيبعتش للطابعة بنفسه: افتح كل ملف واطبعه على طابعته.</small></div>`;
const $=i=>root.querySelector('#'+i);
function range(s,n){if(!s.trim())return[...Array(n).keys()];const r=[];for(const t of s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).split(/[,،]/)){const m=t.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);if(!m)throw Error('مدى الصفحات مش مفهوم: '+t);const a=+m[1],b=+(m[2]||a);if(a<1||b>n||a>b)throw Error('مدى بره الملف: '+t);for(let i=a;i<=b;i++)r.push(i-1)}return r}
$('pmgo').onclick=async()=>{const rep=$('pmrep'),btn=$('pmgo');btn.disabled=true;rep.textContent='جاري التجهيز...';try{
 const files=[...$('pmf').files];if(!files.length)throw Error('اختار ملف PDF الأول');
 const zip=new JSZip(),lines=[];
 for(let x=0;x<files.length;x++){
 const f=files[x],dir=files.length>1?`${x+1}-${f.name.replace(/\.pdf$/i,'').replace(/[\\/:*?"<>|]/g,'_')}/`:'';
 let src;try{src=await PDFLib.PDFDocument.load(await f.arrayBuffer())}catch(e){throw Error(f.name+': '+e.message)}
 const sel=range($('pmr').value,src.getPageCount()),g=Math.max(1,+$('pmg').value|0),copies=Math.min(500,Math.max(1,+$('pmc').value|0)),mode=$('pms').value;
 const names=$('pmn').value.split('\n').map(s=>s.trim()).filter(Boolean);if(!names.length)names.push('طابعة 1');
 const sigs=[];for(let i=0;i<sel.length;i+=g)sigs.push(sel.slice(i,i+g));
 lines.push('الملف: '+f.name,`صفحات مختارة: ${sel.length} · نسخ: ${copies}`+(g>1?` · كراسات: ${sigs.length}`:''));
 if(g>1&&sel.length%g)lines.push(`تنبيه: آخر كراسة ناقصة (${sel.length%g} من ${g}).`);
 let done=0;
 for(let p=0;p<names.length;p++){
  const n=Math.ceil((sigs.length-done)/(names.length-p)),mine=sigs.slice(done,done+n),from=done+1;done+=n;
  if(!n){lines.push(names[p]+': مفيش شغل');continue}
  const pages=mine.flat(),seq=[];
  if($('pmo').value=='set')for(let c=0;c<copies;c++)seq.push(...pages);else for(const i of pages)for(let c=0;c<copies;c++)seq.push(i);
  lines.push(`${names[p]}: ${g>1?`كراسات ${from}–${done}، `:''}صفحات ${pages[0]+1}…${pages.at(-1)+1}`);
  for(const part of mode=='split'?['odd','even']:[mode]){
   let list=seq.filter(i=>part=='all'||(i%2==0)==(part=='odd'));
   /* صفحة فردية في الآخر: ضهر فاضي علشان العدد يفضل متساوي */
   if(mode=='split'&&part=='even'){const full=[];seq.forEach(i=>{if(i%2)full.push(i);else if(!seq.includes(i+1))full.push(-1)});list=full}
   if($('pmv').checked)list.reverse();
   if(!list.length)continue;
   const out=await PDFLib.PDFDocument.create(),real=list.filter(i=>i>=0),copied=await out.copyPages(src,real),size=src.getPage(pages[0]).getSize();let k=0;
   for(const i of list)if(i<0)out.addPage([size.width,size.height]);else out.addPage(copied[k++]);
   const name=`${p+1}-${names[p].replace(/[\\/:*?"<>|]/g,'_')}${part=='all'?'':part=='odd'?'-فردي':'-زوجي'}.pdf`;
   zip.file(dir+name,await out.save());lines.push(`   ${name}: ${list.length} صفحة`)}
 }
 }
 const mode=$('pms').value;
 if(mode=='split')lines.push('اطبع الفردي، رجّع الورق، واطبع الزوجي. جرّب بورقتين الأول لأن اتجاه القلب بيختلف من طابعة للتانية.');
 rep.textContent=lines.join('\n');zip.file('تقرير.txt','\ufeff'+rep.textContent);
 hooks.save(await zip.generateAsync({type:'uint8array'}),'BoundAndCarved-print.zip','application/zip')
}catch(e){rep.textContent='حصل خطأ: '+e.message}btn.disabled=false};
return{show(){}}};
