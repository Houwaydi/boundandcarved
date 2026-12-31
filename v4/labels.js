/* قصاصات للقص (لوجو، دواير، صور، صلاحية) + درج الوصول السريع */
(()=>{
const el=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
el('style',{textContent:`#lb{position:fixed;inset:var(--bac-top,56px) 0 0;inset-inline-start:88px;z-index:20;background:var(--bg);color:var(--ink);overflow:auto;padding:16px 16px 90px}.dw-r #lb{inset-inline-start:0}#lb label{display:inline-flex;flex-direction:column;gap:3px;margin:0 0 8px 10px}#lb input,#lb select{width:150px}#lb canvas{display:block;max-width:100%;max-height:75vh;border:1px solid var(--line);background:#fff;touch-action:none;margin-top:10px;direction:ltr}#qa{position:fixed;left:0;top:30%;z-index:100000;display:flex;align-items:start;direction:ltr}#qa>div{display:flex;flex-direction:column;gap:4px;background:var(--card);border:1px solid var(--thread);padding:8px;width:170px;direction:rtl}#qa button{background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:6px;padding:7px}#qa>button{border-color:var(--thread);color:var(--thread);border-radius:0 8px 8px 0;padding:12px 5px}@media(max-width:760px){#lb{inset-inline-start:0}}`},document.head);
const box=el('div',{id:'lb',hidden:true},document.body);
const P={'دايرة ٥٠ مم':[50,50,'o'],'دايرة ٣٠ مم':[30,30,'o'],'مربع ٥٠ مم':[50,50,'r'],'صورة ٤×٦ سم':[40,60,'r'],'صورة ٤×٦ بوصة (10.2×15.2 سم)':[101.6,152.4,'r'],'ملصق ٧٠×٣٧ مم':[70,37,'r']};
box.innerHTML=`<h2>قصاصات للقص</h2><label>مقاس جاهز<select id="lb-p">${Object.keys(P).map(k=>`<option>${k}</option>`).join('')}</select></label><label>الشكل<select id="lb-s"><option value="o">دايرة/بيضاوي</option><option value="r">مربع/مستطيل</option></select></label><label>العرض مم<input id="lb-w" type="number" value="50" min="5"></label><label>الطول مم<input id="lb-h" type="number" value="50" min="5"></label><label>المسافة مم<input id="lb-g" type="number" value="3" min="0"></label><label>الورقة<select id="lb-a"><option value="210,297">A4</option><option value="297,420">A3</option></select></label><br><label>لوجو أو صورة<input id="lb-i" type="file" accept="image/*"></label><label>كلام<input id="lb-t" dir="auto"></label><label>تاريخ الإنتاج<input id="lb-d1" type="date"></label><label>الصلاحية حتى<input id="lb-d2" type="date"></label><p><button id="lb-fill">املا الورقة</button> <button id="lb-add">ضيف واحدة</button> <button id="lb-del">امسح المحددة</button> <button id="lb-pdf">نزّل PDF</button> <b id="lb-n"></b></p><small>اسحب أي قصاصة علشان تحركها. اطبع 100% (Actual size). الأسهم تحرك المحددة 1 مم.</small><canvas id="lb-c" tabindex="0"></canvas>`;
const $=i=>box.querySelector('#lb-'+i),cv=$('c'),K=4;let items=[],sel=-1,img=null,drag=null;
const num=(i,d)=>Math.max(0,+$(i).value||d),page=()=>$('a').value.split(',').map(Number),dim=()=>[Math.max(5,num('w',50)),Math.max(5,num('h',50)),$('s').value];
const date=v=>v?v.split('-').reverse().join('/'):'';
/* رسمة قصاصة واحدة بمقياس k بكسل لكل مم */
const art=(x,w,h,s,k)=>{x.save();x.scale(k,k);x.beginPath();s=='o'?x.ellipse(w/2,h/2,w/2,h/2,0,0,7):x.rect(0,0,w,h);x.save();x.clip();x.fillStyle='#fff';x.fillRect(0,0,w,h);
 const lines=[$('t').value,$('d1').value&&'إنتاج: '+date($('d1').value),$('d2').value&&'صالح حتى: '+date($('d2').value)].filter(Boolean),fs=Math.min(h/9,w/11),th=lines.length*fs*1.35;
 if(img){const ih=h-th,r=th?Math.min(w*.8/img.width,ih*.8/img.height):Math.max(w/img.width,h/img.height);x.drawImage(img,(w-img.width*r)/2,((th?ih:h)-img.height*r)/2,img.width*r,img.height*r)}
 x.fillStyle='#111';x.textAlign='center';x.textBaseline='middle';x.direction='rtl';x.font=`${fs}px BAC,Tahoma`;lines.forEach((l,i)=>x.fillText(l,w/2,(img?h-th-h*.06:(h-th)/2)+fs*1.35*(i+.5),w*.85));
 x.restore();x.strokeStyle='#888';x.lineWidth=.25;x.stroke();x.restore()};
const draw=()=>{const [W,H]=page(),[w,h,s]=dim(),x=cv.getContext('2d');cv.width=W*K;cv.height=H*K;items.forEach(([a,b],i)=>{x.save();x.translate(a*K,b*K);art(x,w,h,s,K);if(i==sel){x.strokeStyle='#1a73e8';x.lineWidth=3;x.strokeRect(0,0,w*K,h*K)}x.restore()});$('n').textContent=items.length+' قصاصة'};
const fill=()=>{const [W,H]=page(),[w,h]=dim(),g=num('g',0),m=5,nx=Math.floor((W-2*m+g)/(w+g)),ny=Math.floor((H-2*m+g)/(h+g));items=[];sel=-1;const ox=(W-nx*(w+g)+g)/2,oy=(H-ny*(h+g)+g)/2;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)items.push([ox+i*(w+g),oy+j*(h+g)]);draw()};
const at=e=>{const r=cv.getBoundingClientRect(),[W,H]=page();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
cv.onpointerdown=e=>{const [a,b]=at(e),[w,h]=dim();sel=items.findLastIndex(([x,y])=>a>=x&&a<=x+w&&b>=y&&b<=y+h);if(sel>=0){drag=[a-items[sel][0],b-items[sel][1]];cv.setPointerCapture(e.pointerId)}cv.focus({preventScroll:true});draw()};
cv.onpointermove=e=>{if(!drag)return;const [a,b]=at(e);items[sel]=[a-drag[0],b-drag[1]];draw()};cv.onpointerup=cv.onpointercancel=()=>drag=null;
cv.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(sel<0)return;if(d)items[sel]=[items[sel][0]+d[0],items[sel][1]+d[1]];else if(e.key=='Delete')items.splice(sel,1),sel=-1;else return;e.preventDefault();draw()};
$('p').onchange=()=>{const [w,h,s]=P[$('p').value];$('w').value=w;$('h').value=h;$('s').value=s;fill()};
for(const i of['w','h','g','a','s'])$(i).onchange=fill;for(const i of['t','d1','d2'])$(i).oninput=draw;
$('i').onchange=async e=>{const f=e.target.files[0];if(f){img=await createImageBitmap(f);draw()}};
$('fill').onclick=fill;$('add').onclick=()=>{items.push([10,10]);sel=items.length-1;draw()};$('del').onclick=()=>{if(sel>=0)items.splice(sel,1);sel=-1;draw()};
$('pdf').onclick=async()=>{const [W,H]=page(),[w,h,s]=dim(),M=72/25.4,c=el('canvas',{width:Math.round(w*12),height:Math.round(h*12)});art(c.getContext('2d'),w,h,s,12);
 const doc=await PDFLib.PDFDocument.create(),pg=doc.addPage([W*M,H*M]),png=await doc.embedPng(c.toDataURL());for(const [a,b] of items)pg.drawImage(png,{x:a*M,y:(H-b-h)*M,width:w*M,height:h*M});
 const u=URL.createObjectURL(new Blob([await doc.save()],{type:'application/pdf'}));el('a',{href:u,download:'cut-labels.pdf'}).click();setTimeout(()=>URL.revokeObjectURL(u),5000)};
window.bacLabels=()=>{box.hidden=false;if(!items.length)fill();else draw()};
addEventListener('click',e=>{if(!e.target.closest('#quickset')&&e.target.closest('#rail button,#tb button,#hits button'))box.hidden=true},true);
/* درج الوصول السريع */
const qa=el('div',{id:'qa'},document.body),list=el('div',{hidden:true},qa),tab=el('button',{type:'button',textContent:'⚡',title:'وصول سريع (Alt+Q)'},qa);tab.onclick=()=>list.hidden=!list.hidden;
const go=n=>{list.hidden=true;document.querySelector('#rail button').click();[...document.querySelectorAll('#h4 .cols button')].find(b=>b.textContent==n)?.click()};
for(const n of['تجهيز الصفحات','البوكليت والملازم','حاسبة الورق','قصاصات للقص','محرر الصور','صور وكروت','اسطمبات ودفاتر','مدير الطباعة'])el('button',{type:'button',textContent:n,onclick:()=>go(n)},list);
addEventListener('keydown',e=>{if(e.altKey&&e.code=='KeyQ'){e.preventDefault();tab.click()}});
setInterval(()=>{const home=document.querySelector('dialog[open]')||document.body;if(qa.parentNode!=home)home.append(qa)},400);
})();
