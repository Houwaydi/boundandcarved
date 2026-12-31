/* المحررات (الخطوة 13): محرر نصوص، عكس الكتابة، محرر صور بطبقات، مفكرة. كله محلي. */
/* زوم للورقة نفسها، وخطوط المستخدم (محفوظة على الجهاز في IndexedDB) */
window.BACZoom=(cv,holder,before)=>{let z=1,base=0;const label=document.createElement('button'),bar=document.createElement('span');
 const set=v=>{v=Math.min(6,Math.max(.25,v));if(z==1)base=cv.getBoundingClientRect().width;z=v;const on=Math.abs(z-1)>.01;if(!on)z=1;
  cv.style.width=on?base*z+'px':'';cv.style.maxWidth=cv.style.maxHeight=on?'none':'';cv.style.flexShrink=on?'0':'';holder.style.overflow=on?'auto':'';if(on&&!holder.closest('.stfull,.bacfull'))holder.style.maxHeight='75vh';label.textContent=Math.round(z*100)+'%';before?.(z)};
 const btn=(t,f,el=document.createElement('button'))=>{el.textContent=t;el.onclick=f;bar.append(el)};
 btn('−',()=>set(z/1.25));btn('100%',()=>set(1),label);btn('+',()=>set(z*1.25));
 cv.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();set(z*(e.deltaY<0?1.12:1/1.12))},{passive:false});
 return{bar,in:()=>set(z*1.25),out:()=>set(z/1.25),reset:()=>set(1),get z(){return z}}};
window.BACFonts=(()=>{const names=[],selects=[];
 const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('bac-fonts',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 const reg=async(n,data)=>{const f=await new FontFace('st-'+n,data).load();document.fonts.add(f);if(!names.includes(n)){names.push(n);selects.forEach(s=>s.add(new Option(n,n)))}};
 const ready=(async()=>{try{const d=await db(),st=d.transaction('f').objectStore('f'),get=r=>new Promise(ok=>r.onsuccess=()=>ok(r.result));const [k,v]=await Promise.all([get(st.getAllKeys()),get(st.getAll())]);for(let i=0;i<k.length;i++)await reg(k[i],v[i]).catch(()=>{})}catch{}})();
 return{ready,has:n=>names.includes(n),bind:s=>{selects.push(s);names.forEach(n=>s.add(new Option(n,n)))},
  add:async file=>{const n=file.name.replace(/\.[^.]+$/,'').replace(/["\\]/g,''),data=await file.arrayBuffer();await reg(n,data.slice(0));try{(await db()).transaction('f','readwrite').objectStore('f').put(data,n)}catch{}return n}}})();
window.BACEditors=kind=>(root,hooks)=>{
const CSS=`<style>.ed p{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.ed input[type=number]{width:74px}.ed textarea{width:100%;box-sizing:border-box}.ed .page{background:#fff;color:#111;min-height:45vh;padding:18px;border:1px solid var(--line);overflow-wrap:anywhere}.ed canvas{max-width:100%;border:1px solid var(--line);background:repeating-conic-gradient(#ccc 0 25%,#fff 0 50%) 0 0/16px 16px;touch-action:none}.ed .ly{display:flex;gap:6px;align-items:center;padding:4px;border:1px solid var(--line);cursor:pointer}.ed .ly.on{border-color:var(--thread)}.ed .ly span{flex:1}</style>`;
const html=h=>{root.innerHTML=CSS+'<div class="ed">'+h.replaceAll('id="e_','id="e'+kind+'_')+'</div>'},$=i=>root.querySelector('#e'+kind+'_'+i);
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const put=(k,v,msg)=>{try{localStorage.setItem(k,v);msg.textContent='اتحفظ على الجهاز ده'}catch{msg.textContent='ما اتحفظش: مساحة المتصفح مليانة أو مقفولة. نزّل نسخة.'}};
const file=(text,name,type)=>hooks.save(new TextEncoder().encode(text),name,type);
const FONTS=['BAC','Tahoma','Arial','Times New Roman','Courier New'].map(f=>`<option>${f}</option>`).join('');
const flush=fn=>{let t,last;const run=()=>{clearTimeout(t);if(last){last=0;fn()}};addEventListener('pagehide',run);const d=()=>{last=1;clearTimeout(t);t=setTimeout(run,400)};d.now=run;return d};

if(kind=='text'){
html(`<p><button data-c="bold"><b>عريض</b></button><button data-c="italic"><i>مايل</i></button><button data-c="underline"><u>تحته خط</u></button><button data-c="insertUnorderedList">• قايمة</button><button data-c="insertOrderedList">1. قايمة</button><button data-c="justifyRight">يمين</button><button data-c="justifyCenter">وسط</button><button data-c="justifyLeft">شمال</button><button data-c="undo">تراجع</button><button data-c="redo">إعادة</button></p>
<p><select id="e_font">${FONTS}</select><label>حجم <input type="number" id="e_size" value="18" min="8" max="96"></label><select id="e_dir"><option value="rtl">من اليمين</option><option value="ltr">من الشمال</option></select></p>
<div id="e_page" class="page" contenteditable="true" dir="rtl"></div><p><small id="e_count"></small><small id="e_msg"></small></p>
<p><input id="e_find" placeholder="دوّر على"><input id="e_rep" placeholder="بدّلها بـ"><button id="e_do">بدّل الكل</button></p>
<p><label>افتح ملف نص <input type="file" id="e_open" accept=".txt,text/plain"></label><button id="e_txt">نزّل TXT</button><button id="e_html">نزّل HTML (بالتنسيق)</button></p>`);
const pg=$('page'),look=()=>{pg.style.fontFamily=$('font').value;pg.style.fontSize=$('size').value+'px';pg.dir=$('dir').value};
const count=()=>{const t=pg.innerText.trim();$('count').textContent=`${t?t.split(/\s+/).length:0} كلمة · ${[...t.replace(/\n/g,'')].length} حرف`};
const save=flush(()=>put('bac-text',JSON.stringify({h:pg.innerHTML,f:$('font').value,s:$('size').value,d:$('dir').value}),$('msg')));
const changed=()=>{count();save()};
try{const o=JSON.parse(get('bac-text'));if(o){pg.innerHTML=o.h;$('font').value=o.f;$('size').value=o.s;$('dir').value=o.d}}catch{}
look();count();pg.oninput=changed;
/* اللصق والسحب كلام بس، علشان ما يدخلش كود من صفحة تانية */
pg.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))};pg.ondrop=e=>e.preventDefault();
for(const b of root.querySelectorAll('[data-c]')){b.onmousedown=e=>e.preventDefault();b.onclick=()=>{pg.focus();document.execCommand(b.dataset.c);changed()}}
for(const i of['font','size','dir'])$(i).onchange=()=>{look();save()};
$('do').onclick=()=>{const f=$('find').value;if(!f)return;let n=0;const w=document.createTreeWalker(pg,NodeFilter.SHOW_TEXT);for(let x;x=w.nextNode();){const p=x.data.split(f);if(p.length>1){n+=p.length-1;x.data=p.join($('rep').value)}}changed();$('msg').textContent=`اتبدّل ${n} (الكلمة اللي نصها متنسّق ما بتتلقطش)`};
$('open').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(pg.innerText.trim()&&!confirm('الملف هيحل محل الكلام المكتوب. أكمّل؟'))return void(e.target.value='');pg.innerText=await f.text();e.target.value='';changed()};
$('txt').onclick=()=>file('\ufeff'+pg.innerText,'text.txt','text/plain');
$('html').onclick=()=>file(`<!doctype html><meta charset="utf-8"><body dir="${$('dir').value}" style="font-family:'${$('font').value}',Tahoma;font-size:${$('size').value}px">${pg.innerHTML}`,'text.html','text/html');
return{show(){}}}

if(kind=='flip'){
html(`<textarea id="e_in" rows="5" dir="auto" placeholder="اكتب هنا"></textarea>
<p><select id="e_mode"><option value="all">اعكس الكتابة كلها (من آخرها لأولها)</option><option value="letters">اعكس حروف كل كلمة</option><option value="words">اعكس ترتيب الكلمات</option><option value="lines">اعكس ترتيب السطور</option></select><button id="e_copy">انسخ الناتج</button><button id="e_txt">نزّل TXT</button></p>
<textarea id="e_out" rows="5" dir="auto" readonly></textarea><h3>صورة مراية (للنقل والحفر)</h3>
<p><select id="e_font">${FONTS}</select><label>العرض بالمم <input type="number" id="e_mm" value="100" min="10" max="400"></label><label><input type="checkbox" id="e_h" checked> مراية يمين وشمال</label><label><input type="checkbox" id="e_v"> مقلوبة فوق وتحت</label></p>
<canvas id="e_cv"></canvas><p><button id="e_pdf">PDF بالمقاس الحقيقي</button><button id="e_png">PNG</button><small id="e_msg"></small></p>`);
const seg=new Intl.Segmenter('ar',{granularity:'grapheme'}),rev=s=>[...seg.segment(s)].map(x=>x.segment).reverse().join('');
const run=()=>{const t=$('in').value,L=t.split('\n'),m=$('mode').value;$('out').value=m=='all'?rev(t.replace(/\r/g,'')):m=='letters'?t.replace(/\S+/g,rev):m=='words'?L.map(l=>l.split(/\s+/).filter(Boolean).reverse().join(' ')).join('\n'):L.reverse().join('\n');draw()};
/* المراية للكلام الأصلي (مش للناتج) */
function draw(){const c=$('cv'),x=c.getContext('2d'),L=($('in').value||'اكتب هنا').split('\n').slice(0,40),font=`100px "${$('font').value}",Tahoma`;x.font=font;
 const w=Math.ceil(Math.max(100,...L.map(l=>x.measureText(l).width)))+60,h=L.length*160+40,mm=Math.min(400,Math.max(10,+$('mm').value||100)),k=Math.min(mm/25.4*600/w,8000/w,8000/h);
 c.width=Math.round(w*k);c.height=Math.round(h*k);x.scale(k,k);x.translate($('h').checked?w:0,$('v').checked?h:0);x.scale($('h').checked?-1:1,$('v').checked?-1:1);
 x.font=font;x.fillStyle='#000';x.textAlign='center';x.textBaseline='middle';x.direction=/[\u0590-\u08ff]/.test(L.join())?'rtl':'ltr';L.forEach((l,i)=>x.fillText(l,w/2,100+i*160))}
const bytes=()=>new Promise(r=>$('cv').toBlob(async b=>r(new Uint8Array(await b.arrayBuffer())),'image/png'));
for(const i of['in','mm'])$(i).oninput=run;for(const i of['mode','font','h','v'])$(i).onchange=run;
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('out').value);$('msg').textContent='اتنسخ'}catch{$('out').select();document.execCommand('copy')}};
$('txt').onclick=()=>file('\ufeff'+$('out').value,'reversed.txt','text/plain');
$('png').onclick=async()=>hooks.save(await bytes(),'mirror.png','image/png');
$('pdf').onclick=async()=>{const doc=await PDFLib.PDFDocument.create(),img=await doc.embedPng(await bytes()),W=Math.min(400,Math.max(10,+$('mm').value||100))*72/25.4,H=W*img.height/img.width;doc.addPage([W,H]).drawImage(img,{x:0,y:0,width:W,height:H});hooks.save(await doc.save(),'mirror.pdf','application/pdf')};
return{show(){document.fonts.load('100px BAC','ا a').then(run);run()}}}

if(kind=='image'){
const mk4e=c=>Object.assign(document.createElement('div'),{className:c});
html(`<p><label>ضيف صور <input type="file" id="e_add" accept="image/*" multiple></label><button id="e_tx">+ كلام</button><button id="e_dr">+ طبقة رسم</button><button id="e_un">تراجع</button><button id="e_re">إعادة</button></p>
<p><label>عرض اللوحة <input type="number" id="e_w" value="1200" min="16" max="8000"></label><label>الطول <input type="number" id="e_h" value="900" min="16" max="8000"></label><label><input type="checkbox" id="e_white"> خلفية بيضا</label></p>
<p><select id="e_tool"><option value="move">تحريك</option><option value="brush">فرشة</option><option value="erase">ممحاة</option><option value="crop">قص اللوحة</option></select><input type="color" id="e_col" value="#c02020"><label>سمك <input type="number" id="e_bw" value="12" min="1" max="400"></label></p>
<canvas id="e_cv" width="1200" height="900"></canvas><div id="e_list"></div>
<p id="e_props"><label>الحجم % <input type="number" id="e_s" min="1" max="1000"></label><label>اللف° <input type="number" id="e_r" min="-360" max="360"></label><label>الشفافية <input type="range" id="e_op" min="0" max="100"></label></p>
<p id="e_fx"><label>السطوع <input type="range" id="e_br" min="0" max="200"></label><label>التباين <input type="range" id="e_ct" min="0" max="200"></label><label>التشبع <input type="range" id="e_sa" min="0" max="200"></label><label>التنعيم <input type="range" id="e_bl" min="0" max="30"></label><button id="e_fh">اقلب أفقي</button><button id="e_fv">اقلب رأسي</button><button id="e_gray">أبيض وأسود</button><button id="e_rst">رجّع الأصل</button></p>
<p id="e_tp"><input id="e_text" dir="auto"><select id="e_font"></select><label>ضيف خط من جهازك <input type="file" id="e_ff" accept=".ttf,.otf,.woff,.woff2"></label><label>مقاس الخط <input type="number" id="e_ts" min="8" max="600"></label></p>
<p><button id="e_png">نزّل PNG</button><button id="e_jpg">نزّل JPG</button><small id="e_msg"></small></p><small>الشغل هنا ما بيتحفظش لو قفلت الصفحة: نزّل الصورة.</small>`);
let raf=0,L=[],sel=-1,hist=[],redo=[],drag=null;const cv=$('cv'),cur=()=>L[sel];
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const keep=()=>{hist.push({L:L.map(l=>({...l})),sel,w:cv.width,h:cv.height});if(hist.length>15)hist.shift();redo=[]};
const layer=(name,c,o)=>{keep();L.push({name,c,x:cv.width/2,y:cv.height/2,s:1,r:0,op:1,vis:true,...o});sel=L.length-1;ui()};
function textC(l){const c=mk(1,1),x=c.getContext('2d'),f=`${l.size}px ${l.font?`"st-${l.font}",`:''}BAC,Tahoma`;x.font=f;c.width=Math.min(8000,Math.ceil(x.measureText(l.text).width+l.size));c.height=Math.ceil(l.size*1.7);x.font=f;x.fillStyle=l.color;x.textAlign='center';x.textBaseline='middle';x.direction=/[\u0590-\u08ff]/.test(l.text)?'rtl':'ltr';x.fillText(l.text,c.width/2,c.height/2);return c}
function paint(g){g.clearRect(0,0,cv.width,cv.height);if($('white').checked){g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height)}for(const l of L){if(!l.vis)continue;g.save();g.globalAlpha=l.op;g.translate(l.x,l.y);g.rotate(l.r*Math.PI/180);g.scale(l.s*(l.fx||1),l.s*(l.fy||1));g.filter=`brightness(${l.br??100}%) contrast(${l.ct??100}%) saturate(${l.sa??100}%) blur(${l.bl||0}px)`;g.drawImage(l.c,-l.c.width/2,-l.c.height/2);g.restore()}}
let deco=null;const draw=()=>{const g=cv.getContext('2d');paint(g);deco?.(g)};
function ui(){const box=$('list');box.textContent='';for(let i=L.length-1;i>=0;i--){const l=L[i],d=document.createElement('div');d.className='ly'+(i==sel?' on':'');
  const b=(t,fn)=>{const e=document.createElement('button');e.textContent=t;e.onclick=ev=>{ev.stopPropagation();fn();ui()};d.append(e)};
  b(l.vis?'ظاهرة':'مخفية',()=>{keep();L[i].vis=!L[i].vis});const n=document.createElement('span');n.textContent=l.name;d.append(n);
  const swap=j=>{if(j<0||j>=L.length)return;keep();[L[i],L[j]]=[L[j],L[i]];sel=j};
  b('فوق',()=>swap(i+1));b('تحت',()=>swap(i-1));b('كرّر',()=>{keep();L.splice(i+1,0,{...l,x:l.x+20,y:l.y+20});sel=i+1});b('امسح',()=>{keep();L.splice(i,1);sel=L.length-1});
  d.onclick=()=>{sel=i;ui()};box.append(d)}
 const l=cur();$('props').hidden=$('fx').hidden=!l;if(l){$('br').value=l.br??100;$('ct').value=l.ct??100;$('sa').value=l.sa??100;$('bl').value=l.bl||0}$('tp').hidden=!l||l.text==null;if(l){$('s').value=Math.round(l.s*100);$('r').value=l.r;$('op').value=l.op*100;if(l.text!=null){$('font').value=l.font||'';$('text').value=l.text;$('ts').value=l.size}}draw()}
$('add').onchange=async e=>{for(const f of e.target.files){try{const b=await createImageBitmap(f,{imageOrientation:'from-image'});if(b.width*b.height>4e7||Math.max(b.width,b.height)>8000){$('msg').textContent=f.name+': أكبر من إن المحرر يفتحها بأمان (الحد 8000 بكسل للضلع و40 ميجابكسل)';continue}
 if(!L.length){keep();cv.width=$('w').value=b.width;cv.height=$('h').value=b.height}const c=mk(b.width,b.height);c.getContext('2d').drawImage(b,0,0);layer(f.name,c,{s:Math.min(1,cv.width/b.width,cv.height/b.height)})}catch{$('msg').textContent='ما قدرتش أفتح '+f.name}}e.target.value=''};
$('tx').onclick=()=>{const l={text:'اكتب هنا',size:Math.max(24,Math.round(cv.width/14)),color:$('col').value};layer('كلام',textC(l),l)};
$('dr').onclick=()=>{layer('رسم',mk(cv.width,cv.height));$('tool').value='brush'};
const snap=()=>({L:L.map(l=>({...l})),sel,w:cv.width,h:cv.height});
const travel=(from,to)=>{const h=from.pop();if(!h)return;to.push(snap());L=h.L;sel=h.sel;cv.width=$('w').value=h.w;cv.height=$('h').value=h.h;ui()};
$('un').onclick=()=>travel(hist,redo);$('re').onclick=()=>travel(redo,hist);
for(const i of['w','h'])$(i).onchange=()=>{keep();const v=Math.min(8000,Math.max(16,$(i).value|0));$(i).value=v;cv[i=='w'?'width':'height']=v;draw()};
$('white').onchange=draw;
for(const i of['s','r','op'])$(i).onchange=()=>{const l=cur();if(!l)return;keep();if(i=='s')l.s=Math.min(10,Math.max(.01,$(i).value/100));else if(i=='r')l.r=+$(i).value||0;else l.op=$(i).value/100;ui()};
for(const i of['text','ts','col'])$(i).onchange=()=>{const l=cur();if(!l||l.text==null)return;keep();l.text=$('text').value;l.font=$('font').value;l.size=Math.min(600,Math.max(8,+$('ts').value||48));l.color=$('col').value;l.c=textC(l);ui()};
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
const local=(l,[x,y])=>{const a=-l.r*Math.PI/180,dx=x-l.x,dy=y-l.y;return[(dx*Math.cos(a)-dy*Math.sin(a))/l.s*(l.fx||1)+l.c.width/2,(dx*Math.sin(a)+dy*Math.cos(a))/l.s*(l.fy||1)+l.c.height/2]};
function stroke(a,b){const l=cur(),x=l.c.getContext('2d');x.globalCompositeOperation=$('tool').value=='erase'?'destination-out':'source-over';x.strokeStyle=$('col').value;x.lineWidth=$('bw').value/l.s;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(...local(l,a));x.lineTo(...local(l,b));x.stroke();draw()}
cv.onpointerdown=e=>{const l=cur(),p=pt(e),t=$('tool').value;if(!l||!l.vis)return void($('msg').textContent='اختار طبقة ظاهرة الأول');if(t!='move'&&l.text!=null)return void($('msg').textContent='الفرشة والممحاة مش على طبقة الكلام: ضيف طبقة رسم');
 keep();cv.setPointerCapture(e.pointerId);$('msg').textContent='';if(t=='move')drag={dx:l.x-p[0],dy:l.y-p[1]};else{const c=mk(l.c.width,l.c.height);c.getContext('2d').drawImage(l.c,0,0);l.c=c;drag={p};stroke(p,p)}};
cv.onpointermove=e=>{if(!drag)return;const p=pt(e);if(drag.p){stroke(drag.p,p);drag.p=p}else{cur().x=p[0]+drag.dx;cur().y=p[1]+drag.dy;draw()}};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
/* تعديلات الصورة على الطبقة المختارة */
const edit=o=>{if(!cur())return;keep();Object.assign(cur(),o);ui()};
for(const i of['br','ct','sa','bl'])$(i).onchange=()=>edit({[i]:+$(i).value});
$('fh').onclick=()=>cur()&&edit({fx:-(cur().fx||1)});$('fv').onclick=()=>cur()&&edit({fy:-(cur().fy||1)});$('gray').onclick=()=>edit({sa:0});$('rst').onclick=()=>edit({br:100,ct:100,sa:100,bl:0,fx:1,fy:1,r:0,op:1});
/* قص اللوحة بالسحب */
const down=cv.onpointerdown,mv=cv.onpointermove,up=cv.onpointerup;let cr=null;
cv.tabIndex=0;
cv.onpointerdown=e=>{cv.focus({preventScroll:true});if($('tool').value!='crop')return down(e);const p=pt(e);cr=[...p,...p];cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!cr)return mv(e);[cr[2],cr[3]]=pt(e);draw();const g=cv.getContext('2d');g.save();g.setLineDash([12,8]);g.lineWidth=Math.max(2,cv.width/400);g.strokeStyle='#0a66c2';g.strokeRect(cr[0],cr[1],cr[2]-cr[0],cr[3]-cr[1]);g.restore()};
cv.onpointerup=cv.onpointercancel=e=>{if(!cr)return up(e);const cl=(v,m)=>Math.round(Math.min(m,Math.max(0,v))),x=cl(Math.min(cr[0],cr[2]),cv.width),y=cl(Math.min(cr[1],cr[3]),cv.height),w=cl(Math.max(cr[0],cr[2]),cv.width)-x,h=cl(Math.max(cr[1],cr[3]),cv.height)-y;cr=null;
 if(w<16||h<16||e.type=='pointercancel')return draw();keep();L=L.map(l=>({...l,x:l.x-x,y:l.y-y}));cv.width=$('w').value=w;cv.height=$('h').value=h;$('tool').value='move';ui()};
cv.addEventListener('wheel',e=>{const l=cur();if(!l||!e.altKey)return;e.preventDefault();keep();l.s=Math.min(10,Math.max(.01,l.s*(e.deltaY<0?1.08:1/1.08)));ui()},{passive:false});
/* التصميم الجديد: شريط فوق، أدوات على جنب، الورقة في النص، خصائص وطبقات، وسطر اختصارات */
const ed=root.querySelector('.ed'),el=(c,...kids)=>{const d=mk4e(c);d.append(...kids);return d};
const main=el('psmain',cv),zoom=BACZoom(cv,main),gap=el('psgap'),P=id=>$(id).closest('p'),lbl=id=>$(id).closest('label');
const sec=(title,...kids)=>{const d=document.createElement('details'),h=document.createElement('summary');h.textContent=title;d.open=true;d.append(h,...kids);return d};
const addL=lbl('add'),addP=P('add'),small=[...ed.querySelectorAll(':scope>small')];
const btn=(t,f,cls)=>{const x=document.createElement('button');x.textContent=t;x.onclick=f;if(cls)x.className=cls;return x};
const bar=el('psbar',addL,$('un'),$('re'),btn('تدوير 90°',()=>cur()&&edit({r:(cur().r+90)%360})),zoom.bar,gap,$('jpg'),$('png'));
const tools=[['move','تحديد','M5 3l14 8-6 2-3 6z'],['crop','قص','M7 2v15h15M2 7h15v15'],['text','كلام','M5 5h14M12 5v14'],['brush','فرشة','M4 20c4 0 4-4 6-6l8-10 2 2-10 8c-2 2-2 6-6 6z'],['erase','ممحاة','M4 15l9-10 7 7-8 8H9zM12 20h9'],['layer','طبقة رسم','M12 3l9 5-9 5-9-5zM3 14l9 5 9-5'],['rect','مربع','M5 5h14v14H5z'],['oval','دائرة','M12 4a8 8 0 100 16 8 8 0 000-16z']];
const shape=k=>{const n=Math.round(cv.width/4),c=mk(n,n),g=c.getContext('2d');g.fillStyle=$('col').value;if(k=='rect')g.fillRect(0,0,n,n);else{g.arc(n/2,n/2,n/2,0,7);g.fill()}layer(k=='rect'?'مربع':'دائرة',c);$('tool').value='move'};
const rail=el('psrail',...tools.map(([k,n,d])=>{const x=btn('',()=>{if(k=='text')$('tx').click();else if(k=='layer')$('dr').click();else if(k=='rect'||k=='oval')shape(k);else $('tool').value=k});x.dataset.k=k;x.innerHTML=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="${d}"/></svg>${n}`;return x}));
const brush=sec('اللون والفرشة',lbl('col')||$('col'),lbl('bw'));
const panel=el('pspanel',brush,sec('خصائص الطبقة',$('tp'),$('props'),$('fx')),sec('الطبقات',$('list')),sec('اللوحة',P('w')),...small);
const keys=el('psfoot');keys.textContent='V تحديد · C قص · T كلام · B فرشة · E ممحاة · Ctrl+Z تراجع · Ctrl+S حفظ · Delete مسح · الأسهم تحريك · Ctrl+العجلة زوم';
const hid=[$('tool'),$('tx'),$('dr')];hid.forEach(x=>x.hidden=true);P('tool').remove();addP.remove();
ed.append(el('ps',bar,el('psbody',rail,main,panel),keys,...hid,$('msg')));
/* التعامل المباشر على الورقة: تحديد، سحب، مقاس، لف، وكتابة بدبل كليك */
let act=null,guide={},typing=null,clipL=null;
const dupL=l=>{if(!l)return;keep();L.push({...l,x:l.x+24,y:l.y+24});sel=L.length-1;ui()};
const unit=()=>cv.width/cv.getBoundingClientRect().width;
const world=(l,dx,dy)=>{const a=l.r*Math.PI/180;return[l.x+dx*Math.cos(a)-dy*Math.sin(a),l.y+dx*Math.sin(a)+dy*Math.cos(a)]};
const handles=l=>{const w=l.c.width*l.s/2,h=l.c.height*l.s/2;return{size:[[-w,-h],[w,-h],[w,h],[-w,h]].map(v=>world(l,...v)),rot:world(l,0,-h-30*unit()),top:world(l,0,-h)}};
const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<10*unit();
const hit=p=>{for(let i=L.length-1;i>=0;i--){const l=L[i];if(!l.vis)continue;const [x,y]=local(l,p);if(x<0||y<0||x>l.c.width||y>l.c.height)continue;if(l.text!=null||l.c.getContext('2d').getImageData(x,y,1,1).data[3]>10)return i}return -1};
deco=g=>{const l=cur();if($('tool').value!='move'||!l||!l.vis)return;const u=unit(),h=handles(l);g.save();g.strokeStyle='#1677ff';g.fillStyle='#fff';g.lineWidth=1.5*u;
 g.beginPath();h.size.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.moveTo(...h.top);g.lineTo(...h.rot);g.stroke();
 for(const p of[...h.size,h.rot]){g.beginPath();g.arc(...p,6*u,0,7);g.fill();g.stroke()}
 g.strokeStyle='#e0218a';g.beginPath();if(guide.x){g.moveTo(cv.width/2,0);g.lineTo(cv.width/2,cv.height)}if(guide.y){g.moveTo(0,cv.height/2);g.lineTo(cv.width,cv.height/2)}g.stroke();g.restore()};
const oDown=cv.onpointerdown,oMove=cv.onpointermove,oUp=cv.onpointerup;
cv.onpointerdown=e=>{if($('tool').value!='move')return oDown(e);cv.focus({preventScroll:true});const p=pt(e);let l=cur(),mode='move';
 if(l&&l.vis&&near(p,handles(l).rot))mode='rot';else if(l&&l.vis&&handles(l).size.some(q=>near(p,q)))mode='size';else{sel=hit(p);l=cur();ui()}
 if(!l)return;cv.setPointerCapture(e.pointerId);act={mode,p,o:{...l},kept:false}};
cv.onpointermove=e=>{const p=pt(e);if($('tool').value!='move')return oMove(e);
 if(!act){const l=cur();cv.style.cursor=l&&near(p,handles(l).rot)?'grab':l&&handles(l).size.some(q=>near(p,q))?'nwse-resize':hit(p)>=0?'move':'default';return}
 const l=cur(),o=act.o;if(!act.kept){if(Math.hypot(p[0]-act.p[0],p[1]-act.p[1])<3*unit())return;keep();act.kept=true}
 if(act.mode=='move'){l.x=o.x+p[0]-act.p[0];l.y=o.y+p[1]-act.p[1];guide={x:Math.abs(l.x-cv.width/2)<8*unit(),y:Math.abs(l.y-cv.height/2)<8*unit()};if(guide.x)l.x=cv.width/2;if(guide.y)l.y=cv.height/2}
 else if(act.mode=='size')l.s=Math.min(10,Math.max(.02,o.s*Math.hypot(p[0]-o.x,p[1]-o.y)/Math.hypot(act.p[0]-o.x,act.p[1]-o.y)));
 else{const ang=q=>Math.atan2(q[1]-o.y,q[0]-o.x)*180/Math.PI;let r=Math.round(o.r+ang(p)-ang(act.p));if(e.shiftKey)r=Math.round(r/15)*15;l.r=((r+180)%360+360)%360-180}
 raf||=requestAnimationFrame(()=>{raf=0;draw()})};
cv.onpointerup=cv.onpointercancel=e=>{if($('tool').value!='move')return oUp(e);if(act){act=null;guide={};ui()}};
const type=()=>{const l=cur();if(!l||l.text==null)return;typing?.blur();keep();const k=1/unit(),r=cv.getBoundingClientRect(),t=typing=document.createElement('input');t.value=l.text;t.dir='auto';
 const w=Math.max(160,l.c.width*l.s*k+60),h=Math.max(34,l.c.height*l.s*k);
 t.style.cssText=`position:fixed;z-index:100001;left:${r.left+l.x*k-w/2}px;top:${r.top+l.y*k-h/2}px;width:${w}px;height:${h}px;box-sizing:border-box;text-align:center;border:2px solid #1677ff;background:#fffd;color:${l.color};font:${Math.max(14,l.size*l.s*k)}px ${l.font?`'st-${l.font}',`:''}BAC,Tahoma`;
 t.oninput=()=>{l.text=t.value;l.c=textC(l);draw()};t.onblur=()=>{typing=null;t.remove();ui()};t.onkeydown=ev=>{ev.stopPropagation();if(ev.key=='Enter'||ev.key=='Escape')t.blur()};
 (root.closest('dialog')||document.body).append(t);t.focus();t.select()};
cv.ondblclick=e=>{if($('tool').value!='move')return;const p=pt(e),i=hit(p);if(i>=0){sel=i;ui()}else{$('tx').click();Object.assign(cur(),{x:p[0],y:p[1]});draw()}type()};
/* المنزلقات واللون يبانوا وإنت بتحرّك */
let live=false;const set={br:v=>({br:+v}),ct:v=>({ct:+v}),sa:v=>({sa:+v}),bl:v=>({bl:+v}),op:v=>({op:v/100})};
for(const i in set){$(i).oninput=()=>{if(!cur())return;if(!live){keep();live=true}Object.assign(cur(),set[i]($(i).value));draw()};$(i).onchange=()=>live=false}
$('col').oninput=()=>{const l=cur();if($('tool').value!='move'||!l||l.text==null)return;if(!live){keep();live=true}l.color=$('col').value;l.c=textC(l);draw()};$('col').onchange=()=>live=false;
/* الاختصارات في مكان لوحدها */
const help=el('pshelp');help.hidden=true;help.innerHTML='<b>الاختصارات</b>'+['دبل كليك: تكتب','V تحديد','C قص','T كلام','B فرشة','E ممحاة','Ctrl+D تكرار','Ctrl+C / Ctrl+V نسخ ولصق','Ctrl+Z / Ctrl+Y تراجع وإعادة','Delete مسح','الأسهم تحريك (Shift أسرع)','Ctrl+العجلة زوم','Alt+العجلة تكبير العنصر','Shift مع اللف: كل 15°','Ctrl+S حفظ PNG'].map(t=>`<span>${t}</span>`).join('');
keys.remove();ed.querySelector('.ps').append(help);bar.insertBefore(btn('؟ اختصارات',()=>help.hidden=!help.hidden),gap);
ed.insertAdjacentHTML('afterbegin','<style>.ps{position:relative}.pshelp{position:absolute;top:56px;inset-inline-start:100px;z-index:5;display:flex;flex-direction:column;gap:6px;padding:14px 18px;background:#172124;border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 30px #0008;font-size:13px}</style>');
for(const t of['click','keyup'])root.addEventListener(t,()=>setTimeout(()=>{if(!act&&!typing)draw()}));
const sync=()=>setTimeout(()=>{for(const x of rail.children)x.classList.toggle('on',x.dataset.k==$('tool').value)});
for(const t of['click','keydown','pointerup'])root.addEventListener(t,sync);sync();
ed.insertAdjacentHTML('afterbegin',`<style>.ps{display:flex;flex-direction:column;height:calc(100dvh - 130px);min-height:520px;border:1px solid var(--line);border-radius:10px;overflow:hidden}.ps [hidden]{display:none!important}
.psbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px}.psgap{flex:1}.psbody{flex:1;display:grid;grid-template-columns:84px minmax(0,1fr) 290px;min-height:0}
.psrail{display:flex;flex-direction:column;gap:4px;padding:6px;overflow:auto}.psrail button{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:12px;padding:8px 2px}.psrail button.on{background:#d6b25e;color:#14100a}
.ed .psmain{display:flex;justify-content:safe center;align-items:safe center;background:#0b1011;padding:12px;min-height:0;min-width:0;overflow:auto}.ed .psmain canvas{max-width:100%;max-height:100%}
.pspanel{overflow:auto;padding:8px}.pspanel summary{font-weight:600;padding:8px 0;cursor:pointer}.pspanel p{margin:0 0 8px}.pspanel input[type=range]{width:100%}.pspanel label{display:flex;flex-wrap:wrap;gap:6px;align-items:center;width:100%;margin-bottom:6px}
.pspanel .ly{display:flex;flex-wrap:wrap;gap:4px;padding:6px;border-radius:8px;margin-bottom:4px}.pspanel .ly span{flex:1}.pspanel .ly button{font-size:11px;padding:2px 6px}.pspanel .ly.on{outline:2px solid #d6b25e}
.psfoot{font-size:12px;padding:6px 10px;opacity:.7}@media(max-width:800px){.ps{height:auto}.psbody{display:flex;flex-direction:column}.psrail{flex-direction:row}.ed .psmain{height:50dvh}}</style>`);
const fs=$('font');fs.add(new Option('خط الموقع',''));BACStampFonts.names.forEach(n=>fs.add(new Option(n,n)));BACFonts.bind(fs);
const useFont=async n=>{const l=cur();if(!l||l.text==null)return;await(BACStampFonts.names.includes(n)?BACStampFonts.load(n):BACFonts.ready);keep();l.font=n;l.c=textC(l);ui()};
fs.onchange=()=>useFont(fs.value);
$('ff').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{await useFont(await BACFonts.add(f))}catch{$('msg').textContent='ملف الخط مش صالح'}e.target.value=''};
root.addEventListener('keydown',e=>{const c=e.code,m=e.ctrlKey||e.metaKey;if(e.target.matches('textarea,select,input:not([type=range]):not([type=checkbox]):not([type=file])'))return;
 const tool={KeyV:'move',KeyB:'brush',KeyE:'erase',KeyC:'crop'}[c],st=e.shiftKey?10:1,d={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[c];
 if(m&&c=='KeyZ')travel(...(e.shiftKey?[redo,hist]:[hist,redo]));else if(m&&c=='KeyY')travel(redo,hist);else if(m&&c=='KeyS')out('image/png');else if(m&&c=='KeyD')dupL(cur());else if(m&&c=='KeyC')clipL=cur();else if(m&&c=='KeyV')dupL(clipL);else if(m)return;
  else if(c=='Slash')help.hidden=!help.hidden;
 else if(tool)$('tool').value=tool;else if(c=='KeyT')$('tx').click();else if(c=='Equal')zoom.in();else if(c=='Minus')zoom.out();else if(c=='Digit0')zoom.reset();else if(c=='Delete'&&cur()){keep();L.splice(sel,1);sel=L.length-1;ui()}
 else if(d&&cur()&&e.target==cv)edit({x:cur().x+d[0],y:cur().y+d[1]});else return;e.preventDefault()});
const out=type=>{const c=mk(cv.width,cv.height),g=c.getContext('2d');paint(g);if(type=='image/jpeg'){g.globalCompositeOperation='destination-over';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height)}c.toBlob(async b=>hooks.save(new Uint8Array(await b.arrayBuffer()),type=='image/png'?'image.png':'image.jpg',type),type,.95)};
$('png').onclick=()=>out('image/png');$('jpg').onclick=()=>out('image/jpeg');
(window.BACState||={}).layers={
 get:async()=>L.length?{w:cv.width,h:cv.height,sel,white:$('white').checked,L:await Promise.all(L.map(async({c,...l})=>l.text!=null?l:{...l,png:await new Promise(ok=>c.toBlob(ok,'image/png'))}))}:null,
 set:async d=>{await document.fonts.load('100px BAC','ا a').catch(()=>{});const next=[];
  for(const {png,...l} of d.L){if(l.text!=null)l.c=textC(l);else{const b=await createImageBitmap(png);l.c=mk(b.width,b.height);l.c.getContext('2d').drawImage(b,0,0);b.close()}next.push(l)}
  L=next;sel=d.sel;hist=[];cv.width=$('w').value=d.w;cv.height=$('h').value=d.h;$('white').checked=d.white;ui()}};
return{show(){root.closest('dialog')?.classList.add('bacfull');ui()}}}

/* المفكرة */
html(`<p><button id="e_new">+ ملاحظة</button><input id="e_q" placeholder="دوّر في الملاحظات"><select id="e_list"></select></p>
<p><input id="e_title" placeholder="العنوان" dir="auto"></p><textarea id="e_body" rows="14" dir="auto"></textarea>
<p><button id="e_del">امسح الملاحظة</button><button id="e_txt">نزّل TXT</button><button id="e_bk">نسخة احتياطية</button><label>استرجاع <input type="file" id="e_in" accept=".json"></label><small id="e_msg"></small></p>`);
const fresh=()=>({id:Date.now()+'-'+Math.random().toString(36).slice(2),t:'',b:''});
let N=[],id;const raw=get('bac-notes');
try{const a=JSON.parse(raw||'[]');N=a.filter(n=>n&&n.id)}catch{try{localStorage.setItem('bac-notes-damaged',raw)}catch{}}
if(!N.length)N=[fresh()];id=N[0].id;
const note=()=>N.find(n=>n.id==id),store=()=>put('bac-notes',JSON.stringify(N),$('msg')),save=flush(store);
function list(){const q=$('q').value,s=$('list');s.textContent='';for(const n of N)if(!q||(n.t+n.b).includes(q)||n.id==id)s.add(new Option(n.t||n.b.slice(0,30)||'ملاحظة فاضية',n.id,false,n.id==id))}
function open(){const n=note();$('title').value=n.t;$('body').value=n.b;list()}
$('title').oninput=$('body').oninput=()=>{const n=note();n.t=$('title').value;n.b=$('body').value;list();save()};
$('list').onchange=()=>{id=$('list').value;open()};$('q').oninput=list;
$('new').onclick=()=>{const n=fresh();N.unshift(n);id=n.id;$('q').value='';open();store()};
$('del').onclick=()=>{if(!confirm('تمسح الملاحظة دي؟'))return;N=N.filter(n=>n.id!=id);if(!N.length)N=[fresh()];id=N[0].id;open();store()};
$('txt').onclick=()=>file('\ufeff'+note().t+'\n\n'+note().b,'note.txt','text/plain');
$('bk').onclick=()=>file(JSON.stringify(N),'BoundAndCarved-notes.json','application/json');
/* الاسترجاع بيضيف ومش بيمسح الموجود */
$('in').onchange=async e=>{try{const a=JSON.parse(await e.target.files[0].text());let k=0;for(const n of a){if(typeof n.t!='string'||typeof n.b!='string')continue;if(N.some(m=>m.t==n.t&&m.b==n.b))continue;N.push({...fresh(),t:n.t,b:n.b});k++}list();store();$('msg').textContent=`اترجعت ${k} ملاحظة`}catch{$('msg').textContent='الملف ده مش نسخة مفكرة'}e.target.value=''};
return{show:open}};

/* ملء الشاشة للموقع كله، وتكبير أي أداة مفتوحة */
(()=>{document.head.insertAdjacentHTML('beforeend',`<style>#bacfs{position:fixed;left:8px;bottom:34px;z-index:100000;display:flex;gap:6px}#bacfs button{font-size:13px;padding:6px 10px}
.bacfull{position:fixed!important;inset:0!important;z-index:99999;width:100vw!important;max-width:100vw!important;height:100dvh!important;max-height:100dvh!important;margin:0!important;box-sizing:border-box;overflow:auto!important;padding-bottom:70px!important}
.bacfull textarea{min-height:55dvh}.bacfull .imw{display:grid;grid-template-columns:360px minmax(0,1fr);gap:12px;height:calc(100dvh - 140px)}.bacfull .imside{overflow:auto;min-height:0}.bacfull .immain{display:flex;justify-content:safe center;align-items:flex-start;min-height:0}.bacfull .immain canvas{max-width:100%;max-height:100%}
@media(max-width:800px){.bacfull .imw{display:flex;flex-direction:column;height:auto}.bacfull .immain{order:-1;height:45dvh}}</style>`);
const box=Object.assign(document.createElement('div'),{id:'bacfs'}),btn=(t,f)=>{const b=Object.assign(document.createElement('button'),{textContent:t,onclick:f});box.append(b)};
if(document.documentElement.requestFullscreen)btn('ملء الشاشة',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}));
btn('تكبير الأداة',()=>{const d=document.querySelector('#ws dialog[open]');if(!d)return alert('افتح أداة الأول');d.classList.toggle(d.querySelector('.stw')?'stfull':'bacfull')});
document.body.append(box)})();
