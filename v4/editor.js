/* محرر الصفحة: نص عربي/إنجليزي، صور، أشكال، خطوط، طبقات، تراجع.
   كل عنصر متخزن بنقاط PDF في إحداثيات الصفحة زي ما بتظهر (الأصل فوق شمال). الملف الأصلي بيتحفظ زي ما هو،
   والعناصر بتترسم فوقه vector وقت التصدير، فمفيش أي صفحة بتتحول لصورة. */
window.BACEditor=(root,hooks)=>{
const {PDFDocument,PDFName,PDFNumber,PDFOperator}=PDFLib,{tr,en}=hooks;
const AR_EN={'محرر الصفحة':'Page editor','افتح PDF أو صور':'Open PDF or images','صفحة بيضا':'Blank page','هات من تجهيز الصفحات':'Get from page setup','السابقة':'Previous','التالية':'Next','تراجع':'Undo','إعادة':'Redo',
'تحديد':'Select','نص':'Text','صورة':'Image','مستطيل':'Rectangle','دايرة':'Ellipse','خط':'Line','سهم':'Arrow','قلم حر':'Pen',
'النص':'Text','حجم الخط':'Font size','عريض':'Bold','المحاذاة':'Align','يمين':'Right','وسط':'Center','شمال':'Left','اتجاه النص':'Text direction','تلقائي':'Auto','عربي':'Arabic','إنجليزي':'English',
'اللون':'Color','لون الخط':'Line color','السمك':'Thickness','تعبئة':'Fill','لون التعبئة':'Fill color','متقطع':'Dashed','الشفافية %':'Opacity %','الزاوية':'Angle',
'أكبر':'Bigger','أصغر':'Smaller','تكرار':'Duplicate','لقدّام':'Forward','لورا':'Backward','فوق الكل':'To front','تحت الكل':'To back','احذف':'Delete',
'نزّل PDF':'Download PDF','ابعت لتجهيز الصفحات':'Send to page setup','تقريب':'Zoom in','تبعيد':'Zoom out','ملاءمة الشاشة':'Fit to screen','الخط':'Font','مايل':'Italic','مسافة السطر':'Line spacing','الاختصارات':'Shortcuts','تفريغ':'Clear','اختار أداة، أو دوس على عنصر علشان تعدّله.':'Pick a tool, or click an item to edit it.',
'ضيف ملف أو صفحة بيضا علشان تبدأ.':'Add a file or a blank page to start.','التغطية بمستطيل بتخبّي الكلام في الشكل بس، والنص الأصلي بيفضل جوه الملف. ما تستخدمهاش لإخفاء بيانات سرية.':'Covering with a shape only hides text visually; the original text stays inside the file. Do not use it to remove confidential data.'};
Object.assign(hooks.EN,AR_EN,{'أكتب وأرسم على صفحة':'Write and draw on a page'});
const T=(a,e)=>en()?e:a,MM=72/25.4,LH=[1,1.2,1.4,1.6,1.8,2,2.5];
const TOOLS=[['select','تحديد'],['text','نص'],['img','صورة'],['rect','مستطيل'],['ellipse','دايرة'],['line','خط'],['arrow','سهم'],['pen','قلم حر']];
document.head.insertAdjacentHTML('beforeend',`<style>#ped[open]{max-width:none!important;margin:0!important;padding:10px 10px 56px!important;border:0!important;width:auto!important}@media(max-width:760px){#ped[open]{padding-bottom:110px!important}}#ped h3{margin:0 0 6px}
.pe-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0}.pe-row label{display:inline-flex!important;gap:4px;align-items:center;width:auto!important;margin:0!important}#ped input[type=number]{width:70px!important}#ped input[type=color]{width:38px;height:30px;padding:0}#ped select{width:auto!important}
#ped button.on{outline:2px solid var(--thread);outline-offset:-2px}#ped button:disabled{opacity:.4}#pe-props{height:104px;overflow:auto;border-block:1px solid var(--line);padding:4px 0;align-content:flex-start}#pe-msg{min-height:1.6em;margin:2px 0;white-space:nowrap;overflow:auto}@media(max-width:760px){#pe-props{height:128px}}#pe-tx{width:min(420px,100%)!important;min-height:54px}
#pe-stage{overflow:auto;height:max(360px,calc(100vh - 390px));background:#0006;direction:ltr;overscroll-behavior:contain;touch-action:none}#pe-world{display:inline-block;min-width:100%;box-sizing:border-box;vertical-align:top}#pe-page{position:relative;margin:auto;box-shadow:0 2px 14px #000a;background:#fff}#pe-page canvas{position:absolute;inset:0;width:100%;height:100%}#pe-over{touch-action:none}</style>`);
root.id='ped';
root.innerHTML=`<div class="pe-row"><label>افتح PDF أو صور <input id="pe-file" type="file" accept=".pdf,image/*" multiple></label><button id="pe-blank">صفحة بيضا</button><button id="pe-take">هات من تجهيز الصفحات</button><button id="pe-new">تفريغ</button><button id="pe-save">نزّل PDF</button><button id="pe-send">ابعت لتجهيز الصفحات</button></div>
<div class="pe-row" id="pe-tools">${TOOLS.map(([k,n])=>`<button data-t="${k}">${n}</button>`).join('')}<input id="pe-img" type="file" accept="image/*" hidden></div>
<div class="pe-row"><button id="pe-undo">تراجع</button><button id="pe-redo">إعادة</button><button id="pe-prev">السابقة</button><span id="pe-n" role="status"></span><button id="pe-next">التالية</button><button id="pe-zo" title="تبعيد">−</button><button id="pe-zi" title="تقريب">+</button><button id="pe-fit">ملاءمة الشاشة</button><button id="pe-keys">الاختصارات</button></div>
<div class="pe-row" id="pe-props"><span id="pe-hint" class="h">اختار أداة، أو دوس على عنصر علشان تعدّله.</span>
<span data-for="text" class="pe-row"><label>النص <textarea id="pe-tx" dir="auto"></textarea></label><label>حجم الخط <input id="pe-size" type="number" min="4" max="600"></label><label>الخط <select id="pe-font">${BACText.FAMILIES.map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label><label><input id="pe-bold" type="checkbox"> عريض</label><label><input id="pe-italic" type="checkbox"> مايل</label><label>مسافة السطر <select id="pe-lh">${LH.map(v=>`<option value="${v}">${v}</option>`).join('')}</select></label><label>المحاذاة <select id="pe-align"><option value="right">يمين</option><option value="center">وسط</option><option value="left">شمال</option></select></label><label>اتجاه النص <select id="pe-dir"><option value="auto">تلقائي</option><option value="rtl">عربي</option><option value="ltr">إنجليزي</option></select></label><label>اللون <input id="pe-color" type="color"></label></span>
<span data-for="rect ellipse line arrow pen" class="pe-row"><label>لون الخط <input id="pe-stroke" type="color"></label><label>السمك <input id="pe-width" type="number" min="0" max="100" step="0.5"></label><label><input id="pe-dash" type="checkbox"> متقطع</label></span>
<span data-for="rect ellipse" class="pe-row"><label><input id="pe-fill" type="checkbox"> تعبئة</label><label>لون التعبئة <input id="pe-fc" type="color"></label></span>
<span data-for="all" class="pe-row"><label>الشفافية % <input id="pe-op" type="number" min="5" max="100"></label><label class="pe-ang">الزاوية <input id="pe-rot" type="number" step="1"></label><button id="pe-big">أكبر</button><button id="pe-small">أصغر</button><button id="pe-dup">تكرار</button><button id="pe-up">لقدّام</button><button id="pe-down">لورا</button><button id="pe-top">فوق الكل</button><button id="pe-bot">تحت الكل</button><button id="pe-del">احذف</button></span></div>
<p id="pe-msg" role="status"></p>
<div id="pe-stage"><div id="pe-world"><div id="pe-page" hidden><canvas id="pe-base"></canvas><canvas id="pe-over" tabindex="0"></canvas></div></div></div>
<p><small class="h">التغطية بمستطيل بتخبّي الكلام في الشكل بس، والنص الأصلي بيفضل جوه الملف. ما تستخدمهاش لإخفاء بيانات سرية.</small></p>`;
const $=id=>root.querySelector('#'+id),base=$('pe-base'),over=$('pe-over'),stage=$('pe-stage'),page=$('pe-page'),world=$('pe-world');
const msg=(a,e)=>$('pe-msg').textContent=a?T(a,e):'';

/* الحالة. بيانات الصور في imgs لوحدها، فخطوات التراجع خفيفة */
let bytes=null,view=null,name='page',pageNo=0,vp=null,zoom=0,objs={},E=null,tool='select',dirty=false,busy=false,uid=1;
const imgs=new Map(),undo=[],redo=[],style={color:'#111111',size:24,font:'',italic:false,lh:1.6,align:'center',bold:false,stroke:'#d0021b',width:2,dash:false,fill:false,fc:'#ffffff'};
const list=()=>objs[pageNo]??=[],obj=()=>E.one();
let lastKey=null;
/* خطوة تراجع قبل أي تغيير. نفس key ورا بعض (كتابة، سهم) = خطوة واحدة */
function mark(key){if(key&&key==lastKey)return;lastKey=key||null;undo.push(JSON.stringify(objs));if(undo.length>200)undo.shift();redo.length=0;dirty=true;buttons()}
function step(from,to){E.endEdit();if(!from.length)return;to.push(JSON.stringify(objs));objs=JSON.parse(from.pop());lastKey=null;dirty=true;E.select(E.selected().map(o=>o.id));refresh()}
function buttons(){$('pe-undo').disabled=!undo.length;$('pe-redo').disabled=!redo.length;const n=view?.numPages||0;$('pe-prev').disabled=pageNo<=0;$('pe-next').disabled=pageNo>=n-1;$('pe-n').textContent=n?`${pageNo+1} / ${n}`:'';for(const i of['pe-save','pe-send','pe-zi','pe-zo','pe-fit'])$(i).disabled=!n}

/* ---------- هندسة ---------- */
const rad=d=>d*Math.PI/180;
const toLocal=(o,x,y)=>{const c=Math.cos(rad(o.rot)),s=Math.sin(rad(o.rot)),dx=x-o.x,dy=y-o.y;return[dx*c+dy*s,-dx*s+dy*c]};
const toPage=(o,x,y)=>{const c=Math.cos(rad(o.rot)),s=Math.sin(rad(o.rot));return[o.x+x*c-y*s,o.y+x*s+y*c]};
const layouts=new Map();
function lay(o){const key=JSON.stringify([o.text,o.size,o.bold,o.align,o.dir,o.auto,o.w,o.font,o.lh]);let r=layouts.get(key);if(!r){r=BACText.layout(o);layouts.set(key,r);if(layouts.size>300)layouts.delete(layouts.keys().next().value)}return r}
function fitText(o){const l=lay(o);if(o.auto)o.w=l.w;o.h=l.h;return l}
/* تغيير العرض/الطول مع تثبيت ركن أو جنب */
function setSize(o,w,h,ax,ay){const [px,py]=toPage(o,ax*o.w/2,ay*o.h/2);if(o.type=='pen'){o.pts=o.pts.map(([x,y])=>[x*w/o.w,y*h/o.h])}o.w=w;o.h=h;if(o.type=='text')fitText(o);const [qx,qy]=toPage(o,ax*o.w/2,ay*o.h/2);o.x+=px-qx;o.y+=py-qy}
function scale(o,k){if(o.type=='line'||o.type=='arrow'){const cx=(o.x1+o.x2)/2,cy=(o.y1+o.y2)/2;o.x1=cx+(o.x1-cx)*k;o.x2=cx+(o.x2-cx)*k;o.y1=cy+(o.y1-cy)*k;o.y2=cy+(o.y2-cy)*k;return}
 if(o.type=='text'){o.size=Math.min(600,Math.max(4,o.size*k));o.w*=k;fitText(o);return}
 if(Math.min(o.w,o.h)*k<2)return;setSize(o,o.w*k,o.h*k,0,0)}
function move(o,dx,dy){if(o.type=='line'||o.type=='arrow'){o.x1+=dx;o.x2+=dx;o.y1+=dy;o.y2+=dy}else{o.x+=dx;o.y+=dy}}
const isLine=o=>o.type=='line'||o.type=='arrow';
function scaleAbout(o,k,cx,cy){const P=(x,y)=>[cx+(x-cx)*k,cy+(y-cy)*k];if(isLine(o)){[o.x1,o.y1]=P(o.x1,o.y1);[o.x2,o.y2]=P(o.x2,o.y2);return}[o.x,o.y]=P(o.x,o.y);
 if(o.type=='text'){o.size=Math.min(600,Math.max(4,o.size*k));o.w*=k;fitText(o);return}if(o.type=='pen')o.pts=o.pts.map(([x,y])=>[x*k,y*k]);o.w*=k;o.h*=k}
function rotateAbout(o,g,cx,cy){const co=Math.cos(rad(g)),si=Math.sin(rad(g)),P=(x,y)=>[cx+(x-cx)*co-(y-cy)*si,cy+(x-cx)*si+(y-cy)*co];if(isLine(o)){[o.x1,o.y1]=P(o.x1,o.y1);[o.x2,o.y2]=P(o.x2,o.y2);return}[o.x,o.y]=P(o.x,o.y);o.rot=((o.rot+g+540)%360)-180}
function aabb(o){if(isLine(o))return[Math.min(o.x1,o.x2),Math.min(o.y1,o.y2),Math.max(o.x1,o.x2),Math.max(o.y1,o.y2)];if(o.type=='text')fitText(o);const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>toPage(o,a*o.w/2,b*o.h/2)),X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]}
const arrowHead=o=>{const a=Math.atan2(o.y2-o.y1,o.x2-o.x1),L=Math.max(8,o.width*4.5);return[[o.x2,o.y2],[o.x2-L*Math.cos(a-.45),o.y2-L*Math.sin(a-.45)],[o.x2-L*Math.cos(a+.45),o.y2-L*Math.sin(a+.45)]]};
const lineEnd=o=>{if(o.type!='arrow')return[o.x2,o.y2];const a=Math.atan2(o.y2-o.y1,o.x2-o.x1),L=Math.min(Math.hypot(o.x2-o.x1,o.y2-o.y1),Math.max(8,o.width*4.5)*.8);return[o.x2-L*Math.cos(a),o.y2-L*Math.sin(a)]};
const K=.5522847498,SKEW=.2;
const ellipseCurves=(a,b)=>[[a,b*K,a*K,b,0,b],[-a*K,b,-a,b*K,-a,0],[-a,-b*K,-a*K,-b,0,-b],[a*K,-b,a,-b*K,a,0]];

/* ---------- المعاينة ---------- */
function drawObj(x,o){x.save();x.globalAlpha=o.opacity;
 const stroke=()=>{if(o.width>0){x.strokeStyle=o.stroke;x.lineWidth=o.width;x.setLineDash(o.dash?[o.width*3,o.width*2]:[]);x.stroke()}};
 if(o.type=='line'||o.type=='arrow'){x.lineCap='round';x.beginPath();x.moveTo(o.x1,o.y1);x.lineTo(...lineEnd(o));stroke();
  if(o.type=='arrow'){const [a,b,c]=arrowHead(o);x.fillStyle=o.stroke;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineTo(...c);x.fill()}x.restore();return}
 x.translate(o.x,o.y);x.rotate(rad(o.rot));
 if(o.type=='text'){x.fillStyle=o.color;for(const g of fitText(o).glyphs){const k=o.size/g.F.upm;x.save();x.translate(g.x,g.y);if(o.italic)x.transform(1,0,-SKEW,1,0,0);x.scale(k,-k);x.fill(g.F.path(g.gid));x.restore()}}
 else if(o.type=='img'){const im=imgs.get(o.img);if(im)x.drawImage(im.bmp,-o.w/2,-o.h/2,o.w,o.h)}
 else{x.beginPath();x.lineCap=x.lineJoin='round';
  if(o.type=='rect'){x.lineJoin='miter';x.lineCap='butt';x.rect(-o.w/2,-o.h/2,o.w,o.h)}
  else if(o.type=='ellipse'){x.moveTo(o.w/2,0);for(const c of ellipseCurves(o.w/2,o.h/2))x.bezierCurveTo(...c);x.closePath()}
  else o.pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));
  if(o.fill&&o.type!='pen'){x.fillStyle=o.fc;x.fill()}stroke()}
 x.restore()}
/* مقابض التحديد بإحداثيات الصفحة */
function handles(o,z){if(isLine(o))return[{k:'p1',p:[o.x1,o.y1]},{k:'p2',p:[o.x2,o.y2]}];
 const a=o.w/2,b=o.h/2,h=[];for(const ay of[-1,0,1])for(const ax of[-1,0,1]){if(!ax&&!ay||o.type=='text'&&!ax)continue;h.push({k:'s',ax,ay,p:toPage(o,ax*a,ay*b)})}
 h.push({k:'rot',p:toPage(o,0,-b-26/z)});return h}
const paint=()=>E.paint();

let task=null,token=0;
async function show(){const mine=++token;buttons();page.hidden=!view;if(!view){vp=null;world.style.padding='0';return}
 const p=await view.getPage(pageNo+1),v1=p.getViewport({scale:1});if(mine!=token)return;
 const fresh=!zoom;if(fresh)zoom=Math.max(.1,Math.min(3,((stage.clientWidth||800)-40)/v1.width,((stage.clientHeight||600)-40)/v1.height));
 vp=v1;const cw=v1.width*zoom,ch=v1.height*zoom,dpr=Math.min(devicePixelRatio||1,Math.sqrt(12e6/(cw*ch)));
 over.width=Math.round(cw*dpr);over.height=Math.round(ch*dpr);fresh?E.centre():E.layout();paint();
 task?.cancel();const c=document.createElement('canvas');c.width=over.width;c.height=over.height;
 task=p.render({canvas:c,canvasContext:c.getContext('2d'),viewport:p.getViewport({scale:zoom*dpr})});
 try{await task.promise}catch(e){return}if(mine!=token)return;base.width=c.width;base.height=c.height;base.getContext('2d').drawImage(c,0,0)}

/* ---------- خانات الخصائص ---------- */
const FIELDS={'pe-tx':'text','pe-size':'size','pe-bold':'bold','pe-align':'align','pe-dir':'dir','pe-color':'color','pe-font':'font','pe-italic':'italic','pe-lh':'lh','pe-stroke':'stroke','pe-width':'width','pe-dash':'dash','pe-fill':'fill','pe-fc':'fc','pe-op':'opacity','pe-rot':'rot'};
const DEF={font:'',italic:false,lh:1.6};
/* تغيير خاصية: للأداة الجاية ولكل المحدد اللي ليه نفس الخاصية. الكتابة السريعة ورا بعض = خطوة تراجع واحدة */
function refit(o){fitText(o);if(o.auto&&o.w>vp.width*.92){o.auto=false;o.w=vp.width*.92;fitText(o)}}
function setProp(k,v){if(k in style)style[k]=v;const l=E.selected().filter(o=>!o.lock&&(o.type=='text'||!['text','size','bold','italic','font','lh','align','dir','color'].includes(k)));if(!l.length)return;mark(k+l.map(o=>o.id));
 for(const o of l){o[k]=v;if(o.type=='text')refit(o)}changed()}
/* الخانات بتعرض العنصر المحدد، أو إعدادات الأداة اللي هتتعمل */
function props(){const many=E.selected(),o=obj(),type=o?.type||(many.length||tool=='select'||tool=='img'?null:tool);
 for(const s of root.querySelectorAll('#pe-props>[data-for]')){const f=s.dataset.for;s.hidden=f=='all'?!many.length:!type||!f.split(' ').includes(type)||(type=='text'&&!o)}
 $('pe-hint').hidden=!!type||!!many.length;root.querySelector('.pe-ang').hidden=!o||isLine(o);$('pe-op').closest('label').hidden=!o&&many.length>1;if(!type)return;
 for(const [id,k] of Object.entries(FIELDS)){const e=$(id);if(e==document.activeElement)continue;let v=o?o[k]??DEF[k]:style[k];if(v===undefined)continue;if(k=='opacity')v=Math.round(v*100);if(k=='rot'||k=='size')v=Math.round(v*10)/10;e.type=='checkbox'?e.checked=v:e.value=v}
 const miss=o?.type=='text'?lay(o).missing:[];if(miss.length)msg('الحروف دي مش موجودة في الخط ومش هتظهر: '+miss.join(' '),'Not in the font, will not show: '+miss.join(' '));else if($('pe-msg').dataset.miss)msg();$('pe-msg').dataset.miss=miss.length?'1':''}
function refresh(){buttons();props();paint()}
const changed=refresh;
for(const [id,k] of Object.entries(FIELDS)){const e=$(id);e.addEventListener(e.type=='checkbox'||e.tagName=='SELECT'?'change':'input',()=>{if(k=='lh'&&e.value)e.dataset.v=e.value;
 let v=e.type=='checkbox'?e.checked:k=='lh'?+e.value:e.value;if(e.type=='number'){if(v===''||isNaN(v))return;v=+v;if(k=='size'&&(v<4||v>600))return;if(k=='width')v=Math.max(0,Math.min(100,v));if(k=='opacity')v=Math.max(.05,Math.min(1,v/100))}
 setProp(k,v)});
 e.addEventListener('blur',()=>lastKey=null)}

/* ---------- إضافة ---------- */
const add=o=>{mark();o={id:uid++,opacity:1,rot:0,...o};list().push(o);E.select([o.id]);return o};
const center=()=>{const r=stage.getBoundingClientRect(),q=page.getBoundingClientRect(),mid=(a,b,c,d,m)=>{const lo=Math.max(a,c),hi=Math.min(b,d);return lo<hi?((lo+hi)/2-c)/zoom:m/2};return[mid(r.left,r.right,q.left,q.right,vp.width),mid(r.top,r.bottom,q.top,q.bottom,vp.height)]};
const textObj=(x,y,text)=>({type:'text',x,y,text,size:style.size,color:style.color,bold:style.bold,italic:style.italic,font:style.font,lh:style.lh,align:style.align,dir:'auto',auto:true,w:0,h:0});
function newText(x,y){const o=add(textObj(x,y,T('اكتب هنا','Type here')));fitText(o);setTool('select');E.edit(o,true)}
/* ستايل خانة الكتابة في المكان، بنفس مقاسات محرك النص */
function textStyle(o){fitText(o);const f=BACText.cssFont(o.font,o.bold),lh=o.lh||1.6,size=o.size,
  /* فرق مكان خط الكتابة بين المتصفح ومحرك النص */
  dy=(lh-1.6)*size/2+1.08*size-(lh*size-(f.asc+f.desc)*size)/2-f.asc*size;
 const rtl=o.dir=='rtl'||o.dir=='auto'&&BACText.shape(o.text.split('\n')[0],false,'auto').base==1;
 return{x:o.x,y:o.y,w:o.w,h:o.h,rot:o.rot,size,lh,dy,family:f.family,align:o.align,color:o.color,italic:o.italic,opacity:o.opacity,wrap:!o.auto,dir:rtl?'rtl':'ltr'}}
/* الشريط الصغير: بيظهر لما المحدد كله كلام */
function barFields(l){if(l.some(o=>o.type!='text'||o.lock))return null;const o=l[0],set=k=>v=>setProp(k,v);
 return[{id:'font',label:T('الخط','Font'),type:'select',options:BACText.FAMILIES,value:o.font||'',set:set('font')},
  {id:'dec',label:T('أصغر','Smaller'),type:'button',text:'−',set:()=>setProp('size',Math.max(4,Math.round(o.size)-2))},
  {id:'size',label:T('حجم الخط','Font size'),type:'number',value:Math.round(o.size*10)/10,set:set('size')},
  {id:'inc',label:T('أكبر','Bigger'),type:'button',text:'+',set:()=>setProp('size',Math.min(600,Math.round(o.size)+2))},
  {id:'color',label:T('اللون','Color'),type:'color',value:o.color,set:set('color')},
  {id:'bold',label:T('عريض','Bold'),type:'toggle',text:'B',value:o.bold,set:set('bold')},
  {id:'italic',label:T('مايل','Italic'),type:'toggle',text:'I',value:!!o.italic,set:set('italic')},
  {id:'align',label:T('المحاذاة','Align'),type:'select',options:[['right',T('يمين','Right')],['center',T('وسط','Center')],['left',T('شمال','Left')]],value:o.align,set:set('align')},
  {id:'lh',label:T('مسافة السطر','Line spacing'),type:'select',options:LH.map(v=>[v,'↕ '+v]),value:o.lh||1.6,set:v=>setProp('lh',+v)}]}
function setTool(t){E?.endEdit();tool=t;for(const b of $('pe-tools').querySelectorAll('button'))b.classList.toggle('on',b.dataset.t==t);over.style.cursor=t=='select'?'default':'crosshair';if(t!='select')E.sel.clear();refresh()}
$('pe-tools').onclick=e=>{const t=e.target.dataset.t;if(!t)return;if(!view)return msg('ضيف ملف أو صفحة بيضا علشان تبدأ.','Add a file or a blank page to start.');if(t=='img')return $('pe-img').click();setTool(t)};

/* المعاينة بنسخة مصغّرة علشان السحب يفضل سلس مع صور الكاميرا الكبيرة. الملف الناتج بياخد الصورة الأصلية (u) */
async function preview(bmp){const k=2048/Math.max(bmp.width,bmp.height);if(k>=1)return bmp;const s=await createImageBitmap(bmp,{resizeWidth:Math.max(1,Math.round(bmp.width*k)),resizeHeight:Math.max(1,Math.round(bmp.height*k)),resizeQuality:'high'});bmp.close();return s}
/* اتجاه صور الكاميرا (EXIF) */
async function readImage(file){let u=new Uint8Array(await file.arrayBuffer()),kind=u[0]==255&&u[1]==216?'jpg':u[0]==137&&u[1]==80?'png':'';
 const turn=kind=='jpg'?hooks.exifTurn(u):1,bmp=await createImageBitmap(new Blob([u],{type:file.type||'image/'+kind}),{imageOrientation:'from-image'});
 if(!kind){const c=document.createElement('canvas');c.width=bmp.width;c.height=bmp.height;c.getContext('2d').drawImage(bmp,0,0);u=new Uint8Array(await(await new Promise(r=>c.toBlob(r,'image/png'))).arrayBuffer());kind='png'}
 const id=uid++;imgs.set(id,{u,kind,turn,bmp:await preview(bmp)});return id}
async function addImage(file,x,y){try{const id=await readImage(file),b=imgs.get(id).bmp,k=Math.min(vp.width*.5/b.width,vp.height*.5/b.height);if(x===undefined)[x,y]=center();add({type:'img',img:id,x,y,w:b.width*k,h:b.height*k});setTool('select')}catch(e){msg('ماقدرتش أفتح الصورة دي.','Cannot open this image.')}}
$('pe-img').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)addImage(f)};

/* ---------- المحرك (engine.js): الماوس واللمس والكيبورد ---------- */
const segDist=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(px-ax-t*dx,py-ay-t*dy)};
function hit(x,y,sel){const slack=(matchMedia('(pointer:coarse)').matches?14:7)/zoom;for(const o of[...list()].reverse()){
 if(isLine(o)){if(segDist(x,y,o.x1,o.y1,o.x2,o.y2)<=o.width/2+slack)return o;continue}
 const [a,b]=toLocal(o,x,y),hw=o.w/2,hh=o.h/2;
 if(o.type=='pen'){if(o.pts.some((p,i)=>i&&segDist(a,b,...o.pts[i-1],...p)<=o.width/2+slack))return o;continue}
 if(Math.abs(a)>hw+slack/2||Math.abs(b)>hh+slack/2)continue;
 /* الشكل المفرّغ بيتمسك من حرفه، علشان اللي تحته يتمسك من جوه */
 if((o.type=='rect'||o.type=='ellipse')&&!o.fill){const edge=o.type=='rect'?Math.min(hw-Math.abs(a),hh-Math.abs(b)):(1-Math.hypot(a/(hw||1),b/(hh||1)))*Math.min(hw,hh);if(edge>o.width+slack&&!sel.has(o.id))continue}
 return o}}
function snap(o,n){const m=n=='1'?'2':'1',dx=o['x'+n]-o['x'+m],dy=o['y'+n]-o['y'+m],a=Math.round(Math.atan2(dy,dx)/(Math.PI/4))*Math.PI/4,L=Math.hypot(dx,dy);o['x'+n]=o['x'+m]+L*Math.cos(a);o['y'+n]=o['y'+m]+L*Math.sin(a)}
/* تكبير/تدوير عنصر واحد من مقبض */
function resize(o,from,h,x,y,e){
 if(h.k=='p1'||h.k=='p2'){const n=h.k[1];o['x'+n]=x;o['y'+n]=y;if(e.shiftKey)snap(o,n);return}
 if(h.k=='rot'){let a=Math.atan2(y-from.y,x-from.x)*180/Math.PI+90;const near=Math.round(a/45)*45;if(e.shiftKey)a=Math.round(a/15)*15;else if(Math.abs(a-near)<4)a=near;o.rot=((a+540)%360)-180;return}
 Object.assign(o,structuredClone(from));const [a,b]=toLocal(from,x,y),{ax,ay}=h,fx=-ax,fy=-ay,min=4;
 let w=ax?Math.max(min,(a-fx*from.w/2)*ax):from.w,hh=ay?Math.max(min,(b-fy*from.h/2)*ay):from.h;
 /* الأركان بتحافظ على النسبة في الصور والنص (Shift بيعكس في الباقي) */
 const keep=ax&&ay&&(o.type=='img'||o.type=='text')!=e.shiftKey;
 if(o.type=='text'){if(ax&&ay){const k=Math.max(4/o.size,Math.min(600/o.size,Math.max(w/from.w,hh/from.h)));o.size*=k;setSize(o,from.w*k,from.h*k,fx,fy)}else{o.auto=false;setSize(o,Math.max(o.size,w),from.h,fx,0)}}
 else{if(keep){const k=Math.max(w/from.w,hh/from.h);w=from.w*k;hh=from.h*k}setSize(o,w,hh,fx,fy)}}
/* رسم عنصر جديد بالسحب */
function create(x,y){
 if(tool=='text'){newText(x,y);return null}
 const st={stroke:style.stroke,width:style.width,dash:style.dash};
 const o=tool=='line'||tool=='arrow'?add({type:tool,x1:x,y1:y,x2:x,y2:y,x:0,y:0,...st}):tool=='pen'?add({type:'pen',x:0,y:0,w:0,h:0,pts:[[x,y]],fill:false,...st,width:Math.max(.5,st.width)}):add({type:tool,x,y,w:0,h:0,fill:style.fill,fc:style.fc,...st});
 E.sel.clear();const x0=x,y0=y;
 return{move(x,y,e){
   if(o.type=='pen'){const p=o.pts[o.pts.length-1];if(Math.hypot(x-p[0],y-p[1])*zoom>1.5)o.pts.push([x,y])}
   else if(isLine(o)){o.x2=x;o.y2=y;if(e.shiftKey)snap(o,'2')}
   else{let w=x-x0,h=y-y0;if(e.shiftKey){const s=Math.max(Math.abs(w),Math.abs(h));w=Math.sign(w)*s;h=Math.sign(h)*s}o.w=Math.abs(w);o.h=Math.abs(h);o.x=x0+w/2;o.y=y0+h/2}},
  end(){
   if(o.type=='pen'){if(o.pts.length<2)o.pts.push([o.pts[0][0]+.1,o.pts[0][1]]);const xs=o.pts.map(p=>p[0]),ys=o.pts.map(p=>p[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),f=Math.max(...ys);o.x=(a+b)/2;o.y=(c+f)/2;o.w=Math.max(1,b-a);o.h=Math.max(1,f-c);o.pts=o.pts.map(([x,y])=>[x-o.x,y-o.y]);return}
   /* ضغطة من غير سحب: حط الشكل بمقاس جاهز */
   if(isLine(o)){if(Math.hypot(o.x2-o.x1,o.y2-o.y1)*zoom<6){o.x2=o.x1+100}}else if(o.w*zoom<6&&o.h*zoom<6){o.w=110;o.h=70}
   setTool('select');E.select([o.id])}}}
E=BACEngine({root,stage,world,page,over,T,list,draw:drawObj,hit,move,scaleAbout,rotateAbout,aabb,handles,resize,create,mark,changed,
 box:o=>isLine(o)?null:o,newId:()=>uid++,size:()=>vp&&{w:vp.width,h:vp.height},zoom:()=>zoom,setZoom:z=>zoom=z,render:()=>show(),
 tool:()=>tool,setTool:t=>{if(tool!=t)setTool(t)},active:()=>root.open&&!!view&&document.getElementById('h4')?.hidden!==false&&document.getElementById('launch')?.hidden!==false,gesture:()=>lastKey=null,
 undo:()=>step(undo,redo),redo:()=>step(redo,undo),escape:()=>{if(!E.sel.size&&tool=='select')return W.setFull(false);E.sel.clear();setTool('select')},
 textStyle,setText:(o,t)=>{o.text=t;fitText(o);if(o.auto&&o.w>vp.width*.92){o.auto=false;o.w=vp.width*.92;fitText(o)}},bar:barFields,
 pasteImages:f=>f.reduce((p,x)=>p.then(()=>addImage(x)),Promise.resolve()),
 pasteText:t=>{const [x,y]=center(),o=add(textObj(x,y,t.slice(0,5000)));refit(o);setTool('select');E.select([o.id]);refresh()}});

/* مساحة الشغل: صفوف الأدوات ثابتة فوق، والخصائص على الجنب */
const rows=root.querySelectorAll(':scope>.pe-row:not(#pe-props)');rows[0].classList.add('pe-files');
const W=BACWorkspace({root,head:[...rows,$('pe-msg')],side:$('pe-props'),stage,T,extra:[['ملاءمة الشاشة','Fit to screen',()=>E.fit(),'fit']]});

/* ---------- أزرار العنصر ---------- */
const act=(id,fn)=>$(id).onclick=()=>{const l=E.selected().filter(o=>!o.lock);if(!l.length)return;mark();l.forEach(fn);refresh()};
act('pe-big',o=>scale(o,1.1));act('pe-small',o=>scale(o,1/1.1));
for(const [id,k] of[['pe-del','del'],['pe-dup','dup'],['pe-up','up'],['pe-down','down'],['pe-top','top'],['pe-bot','bottom']])$(id).onclick=()=>E.actions[k]();
$('pe-undo').onclick=()=>step(undo,redo);$('pe-redo').onclick=()=>step(redo,undo);
const go=n=>{if(n<0||n>=view.numPages)return;E.endEdit();pageNo=n;E.sel.clear();E.hideMenu();lastKey=null;props();show()};
$('pe-prev').onclick=()=>go(pageNo-1);$('pe-next').onclick=()=>go(pageNo+1);
$('pe-zi').onclick=()=>E.zoomTo(zoom*1.25);$('pe-zo').onclick=()=>E.zoomTo(zoom/1.25);$('pe-fit').onclick=()=>E.fit();$('pe-keys').onclick=()=>E.showKeys();

/* ---------- الملفات ---------- */
const locked=e=>/encrypt/i.test(e?.message||'')||e?.name=='PasswordException';
async function setDoc(data,keep){const v=await pdfjsLib.getDocument({data:data.slice(),isEvalSupported:false}).promise;view?.loadingTask.destroy();view=v;bytes=data;if(!keep){objs={};undo.length=redo.length=0;E.sel.clear();pageNo=0;zoom=0;dirty=false}}
const canReplace=()=>!dirty||confirm(T('فيه تعديلات لسه ما نزلتش. تبدأ من جديد وتمسحها؟','You have changes you have not downloaded. Discard them?'));
async function guard(fn){if(busy)return;E.endEdit();busy=true;try{await fn()}catch(e){console.error(e);locked(e)?msg('الملف محمي بكلمة سر أو قيود. استخدم «فك قيود الملف» في كل أدوات PDF الأول.','This file is protected. Remove restrictions in All PDF tools first.'):msg('حصلت مشكلة: '+e.message,'Error: '+e.message)}busy=false;refresh()}
/* أول ملف بيتفتح زي ما هو. لما يتضاف عليه، الصفحات الجديدة بتتحط في الآخر */
async function append(files){const fresh=!bytes;let data=bytes;const bad=[];
 for(const f of files){msg('جاري فتح '+f.name,'Opening '+f.name);try{const u=f.type.startsWith('image/')?new Uint8Array(await hooks.imgPdf(f)):new Uint8Array(await f.arrayBuffer());const src=await PDFDocument.load(u);
   if(!data){data=u;name=f.name.replace(/\.\w+$/,'')}else{const d=await PDFDocument.load(data);(await d.copyPages(src,src.getPageIndices())).forEach(p=>d.addPage(p));data=await d.save()}}catch(e){bad.push(f.name+(locked(e)?T(' (محمي)',' (protected)'):''))}}
 if(data&&data!==bytes){const before=view?.numPages||0;await setDoc(data,!fresh);if(!fresh){pageNo=before;E.sel.clear();dirty=true}await show()}
 bad.length?msg('ماقدرتش أفتح: '+bad.join('، '),'Could not open: '+bad.join(', ')):msg()}
$('pe-file').onchange=e=>{const f=[...e.target.files];e.target.value='';if(f.length)guard(()=>append(f))};
$('pe-blank').onclick=()=>guard(async()=>{const d=bytes?await PDFDocument.load(bytes):await PDFDocument.create(),s=vp?[vp.width,vp.height]:[210*MM,297*MM];d.addPage(s);const n=view?.numPages||0;await setDoc(await d.save(),!!bytes);pageNo=n;E.sel.clear();dirty=true;await show();msg()});
$('pe-new').onclick=()=>{if(busy||!view||!canReplace())return;++token;task?.cancel();view.loadingTask.destroy();view=bytes=vp=null;objs={};imgs.clear();undo.length=redo.length=0;E.reset();pageNo=zoom=0;dirty=false;msg();setTool('select');show()};
$('pe-take').onclick=()=>guard(async()=>{if(!hooks.hasMain())return msg('مفيش صفحات في تجهيز الصفحات.','Page setup has no pages.');if(!canReplace())return;msg('لحظة...','Working...');const r=await hooks.takeMain();name=r.name||'page';await setDoc(r.data);await show();msg()});
/* السحب والإفلات على المحرر نفسه */
root.ondragover=e=>e.preventDefault();
root.ondrop=e=>{e.preventDefault();e.stopPropagation();const f=[...e.dataTransfer.files];if(!f.length)return;if(view&&f.every(x=>x.type.startsWith('image/'))){const r=over.getBoundingClientRect(),x=(e.clientX-r.left)/zoom,y=(e.clientY-r.top)/zoom;f.reduce((p,x2)=>p.then(()=>addImage(x2,x,y)),Promise.resolve())}else guard(()=>append(f))};
addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});

/* ---------- التصدير ---------- */
const rgbOf=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const N=v=>PDFNumber.of(Math.abs(v)<1e-6?0:+v.toFixed(5));
const op=(o,...a)=>PDFOperator.of(o,a.map(x=>typeof x=='number'?N(x):x));
async function build(){
 E.endEdit();
 if(!Object.values(objs).some(l=>l.length))return bytes;
 const doc=await PDFDocument.load(bytes),fonts=BACText.embedder(doc),done=new Map();
 const embed=async id=>{let r=done.get(id);if(!r){const im=imgs.get(id);done.set(id,r=await(im.kind=='jpg'?doc.embedJpg(im.u):doc.embedPng(im.u)))}return r};
 for(const [n,l] of Object.entries(objs)){if(!l.length)continue;
  const pg=doc.getPage(+n),[a,b,c,d,e,f]=(await view.getPage(+n+1)).getViewport({scale:1}).transform,det=a*d-b*c,ops=[];
  /* من هنا الرسم كله بإحداثيات المعاينة، مهما كانت الصفحة ملفوفة أو مقصوصة */
  ops.push(op('q'),op('cm',d/det,-b/det,-c/det,a/det,(c*f-d*e)/det,(b*e-a*f)/det));
  const names=new Map(),res=(ref,kind)=>{let k=names.get(ref);if(!k)names.set(ref,k=kind=='font'?pg.node.newFontDictionary('BacF',ref):pg.node.newXObject('BacI',ref));return k};
  for(const o of l){ops.push(op('q'),op('gs',pg.node.newExtGState('BacG',doc.context.obj({Type:'ExtGState',ca:o.opacity,CA:o.opacity}))));
   const paintPath=(fill)=>{const s=o.width>0;ops.push(op(fill&&s?'B':fill?'f':s?'S':'n'))};
   const pen=()=>{ops.push(op('RG',...rgbOf(o.stroke)),op('w',o.width));if(o.dash&&o.width>0)ops.push(op('d',doc.context.obj([o.width*3,o.width*2]),0))};
   if(o.type=='line'||o.type=='arrow'){pen();ops.push(op('J',1),op('m',o.x1,o.y1),op('l',...lineEnd(o)));paintPath(false);
    if(o.type=='arrow'){const [p,q,r]=arrowHead(o);ops.push(op('rg',...rgbOf(o.stroke)),op('m',...p),op('l',...q),op('l',...r),op('f'))}}
   else{const cos=Math.cos(rad(o.rot)),sin=Math.sin(rad(o.rot));ops.push(op('cm',cos,sin,-sin,cos,o.x,o.y));
    if(o.type=='text'){ops.push(op('rg',...rgbOf(o.color)),op('BT'));let last='';
     for(const g of fitText(o).glyphs){const key=res(fonts.use(g.F,g.gid,g.text),'font');if(key.asString()!=last){ops.push(op('Tf',key,o.size));last=key.asString()}
      ops.push(op('Tm',1,0,o.italic?SKEW:0,-1,g.x,g.y),op('Tj',PDFLib.PDFHexString.of(g.gid.toString(16).padStart(4,'0'))))}
     ops.push(op('ET'))}
    else if(o.type=='img'){const im=await embed(o.img),t=imgs.get(o.img).turn,W=o.w,H=o.h;
     /* صورة JPEG بتتحط ببياناتها الأصلية، والاتجاه بيتظبط بالمصفوفة: [a b c d e f] على مربع الصورة */
     const M={1:[1,0,0,1,0,0],2:[-1,0,0,1,1,0],3:[-1,0,0,-1,1,1],4:[1,0,0,-1,0,1],5:[0,-1,-1,0,1,1],6:[0,-1,1,0,0,1],7:[0,1,1,0,0,0],8:[0,1,-1,0,1,0]}[t]||[1,0,0,1,0,0];
     ops.push(op('cm',W,0,0,-H,-W/2,H/2),op('cm',...M),op('Do',res(im.ref,'img')))}
    else{pen();if(o.fill)ops.push(op('rg',...rgbOf(o.fc)));
     if(o.type=='rect')ops.push(op('re',-o.w/2,-o.h/2,o.w,o.h));
     else{ops.push(op('J',1),op('j',1));if(o.type=='ellipse'){ops.push(op('m',o.w/2,0),...ellipseCurves(o.w/2,o.h/2).map(c=>op('c',...c)),op('h'))}else o.pts.forEach(([x,y],i)=>ops.push(op(i?'l':'m',x,y)))}
     paintPath(o.fill&&o.type!='pen')}}
   ops.push(op('Q'))}
  ops.push(op('Q'));pg.pushOperators(...ops)}
 for(const id of done.values())await id.embed();
 fonts.finish();return doc.save()}
$('pe-save').onclick=()=>guard(async()=>{msg('بيجهز الملف...','Preparing...');const data=await build();hooks.save(data,name+'-edited.pdf');dirty=false;msg()});
$('pe-send').onclick=()=>guard(async()=>{msg('بيجهز الملف...','Preparing...');await hooks.sendMain(await build());dirty=false;msg('اتضافت الصفحات في تجهيز الصفحات.','Pages added to page setup.')});
setTool('select');buttons();
(window.BACState||={}).page={
 get:()=>bytes?{bytes,name,pageNo,objs,uid,dirty,imgs:[...imgs].map(([id,{u,kind,turn}])=>[id,{u,kind,turn}])}:null,
 set:async d=>{imgs.clear();E.reset();for(const [id,im] of d.imgs)imgs.set(id,{...im,bmp:await preview(await createImageBitmap(new Blob([im.u],{type:im.kind=='jpg'?'image/jpeg':'image/png'}),{imageOrientation:'from-image'}))});
  await setDoc(d.bytes);name=d.name;objs=d.objs;uid=d.uid;pageNo=d.pageNo;dirty=d.dirty;refresh()}};
return{show:()=>{W.apply();props();show()},build,engine:E,workspace:W};
};
