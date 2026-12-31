/* أداة الخط الهندسي (الخطوة 14): قوالب ومقاسات مم وإطارات وزخارف، وتصدير SVG/PDF/PNG. كله محلي. */
window.BACGeoTool=(root,hooks)=>{
const Z=window.BACGeo,SIZES={'A4':[210,297],'A5':[148,210],'A6':[105,148],'فاصل كتاب':[50,180],'ملصق':[90,50],'مربع':[100,100],'لافتة':[300,100],'مخصص':null};
const D={text:'مكتبة\nBOUND AND CARVED',size:'A6',w:105,h:148,land:false,lh:12,bold:1,track:0,gap:35,frame:'logo',orn:'none',mode:'fill',color:'#000000'};
const T={'شعار الورشة':{text:'BOUND\nAND\nCARVED',size:'A5',land:false,lh:24,bold:1.2,frame:'logo',orn:'book',gap:40},
'غلاف كتاب':{text:'اسم الكتاب\nاسم المؤلف',size:'A5',land:false,lh:20,bold:1,frame:'double',orn:'divider',gap:50},
'ملكية كتاب':{text:'هذا الكتاب ملك\n..........',size:'ملصق',land:false,lh:7,bold:1,frame:'chamfer',orn:'none',gap:50},
'فاصل كتاب':{text:'اقرأ',size:'فاصل كتاب',land:false,lh:16,bold:1,frame:'logo',orn:'divider',gap:40},
'لافتة اسم':{text:'محمد أحمد',size:'لافتة',land:false,lh:36,bold:1.1,frame:'chamfer',orn:'sides',gap:40}};
let S={...D};try{Object.assign(S,JSON.parse(localStorage.getItem('bac-geo')))}catch{}
const opt=(o)=>Object.entries(o).map(([v,n])=>`<option value="${v}">${n}</option>`).join('');
const num=(id,label,min,max,step)=>`<label>${label} <input type="number" id="geo_${id}" min="${min}" max="${max}" step="${step}"></label>`;
root.innerHTML=`<style>.geo p{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.geo input[type=number]{width:74px}.geo textarea{width:100%;box-sizing:border-box}.geo .v{background:#fff;border:1px solid var(--line);padding:8px;text-align:center}.geo .v svg{max-width:100%;max-height:60vh;height:auto}</style><div class="geo">
<p><select id="geo_tpl"><option value="">اختار قالب جاهز…</option>${Object.keys(T).map(k=>`<option>${k}</option>`).join('')}</select></p>
<textarea id="geo_text" rows="4" dir="auto" maxlength="600"></textarea>
<p><label>المقاس <select id="geo_size">${Object.keys(SIZES).map(k=>`<option>${k}</option>`).join('')}</select></label>${num('w','عرض مم',20,1200,1)}${num('h','طول مم',20,1200,1)}<label><input type="checkbox" id="geo_land"> بالعرض</label></p>
<p>${num('lh','ارتفاع الحرف مم',2,300,.5)}${num('bold','سُمك الخط ×',.6,2,.1)}${num('track','تباعد الحروف',-10,80,2)}${num('gap','تباعد السطور',0,200,5)}</p>
<p><label>الإطار <select id="geo_frame">${opt({none:'من غير',logo:'أركان ومعينات',double:'خطين',chamfer:'أركان مشطوفة'})}</select></label><label>الزخرفة <select id="geo_orn">${opt({none:'من غير',divider:'فاصل بمعين',sides:'معينات على الجنبين',book:'كتاب مفتوح'})}</select></label>
<label>الناتج <select id="geo_mode">${opt({fill:'مليان (طباعة أو حفر)',cut:'حدود للقص (خط أحمر رفيع)'})}</select></label><label>اللون <input type="color" id="geo_color"></label></p>
<div class="v" id="geo_view"></div><p><small id="geo_msg"></small></p>
<p><button id="geo_svg">نزّل SVG</button><button id="geo_pdf">نزّل PDF</button><button id="geo_png">نزّل PNG</button></p>
<small>الحروف الإنجليزي بتتكتب كبيرة (Capital). التشكيل مش مدعوم. الأرقام وعلامات الترقيم مرسومة بنفس أسلوب الخط.</small></div>`;
const $=i=>root.querySelector('#geo_'+i),KEYS=Object.keys(D);
const fill=()=>{for(const k of KEYS)k=='land'?$(k).checked=S[k]:$(k).value=S[k];const fixed=SIZES[S.size];$('w').disabled=$('h').disabled=!!fixed;if(fixed){$('w').value=fixed[0];$('h').value=fixed[1]}};
const clamp=(v,a,b,d)=>isFinite(v=parseFloat(v))?Math.min(b,Math.max(a,v)):d;
const dims=()=>{let[w,h]=SIZES[S.size]||[clamp(S.w,20,1200,105),clamp(S.h,20,1200,148)];return S.land?[h,w]:[w,h]};
const pl=s=>s.split(';').map(a=>a.split(' ').map(q=>q.split(',').map(Number)));
/* الإطارات بوحدات صورة العينة pt29-logo-sample (عرضها 924) */
function frame(mw,mh){const out=[];if(S.frame=='none')return{loops:[],pad:Math.min(mw,mh)*.07,t:0};
 /* بنرسم بوحدات العينة وبعدين نحوّل لمم، علشان دقة الاتحاد ما تتأثرش بالمقاس */
 const u=Math.min(mw,mh)/924,W=mw/u,H=mh/u,w=13*clamp(S.bold,.6,2,1),add=l=>Z.stroke(l,w,out);
 const mirror=l=>{for(const[fx,fy]of[[0,0],[1,0],[0,1],[1,1]])add(l.map(([x,y])=>[fx?W-x:x,fy?H-y:y]))};
 const dia=(x,y,r)=>add([[x,y-r],[x+r,y],[x,y+r],[x-r,y],[x,y-r]]);
 if(S.frame=='logo'){mirror([[W/2-53,42],[105,42],[105,64],[60,109],[23,109],[23,H/2]]);for(const[x,y]of[[45,56],[W-45,56],[45,H-56],[W-45,H-56]])dia(x,y,28);dia(W/2,44,33);dia(W/2,H-44,33)}
 else if(S.frame=='chamfer')mirror([[W/2,30],[90,30],[30,90],[30,H/2]]);
 else{mirror([[W/2,30],[30,30],[30,H/2]]);mirror([[W/2,62],[62,62],[62,H/2]])}
 return{loops:Z.union(out).map(p=>p.map(([x,y])=>[x*u,y*u])),pad:(S.frame=='chamfer'?90:100)*u,t:w*u}}
/* الزخارف: بترجّع مضلعاتها بوحدات الخط، متمركزة حوالين x=0 */
function ornament(width,b){const out=[],w=14*b,add=l=>Z.stroke(l,w,out);
 if(S.orn=='divider'){const a=Math.max(150,width*.4);add([[-a,0],[-45,0]]);add([[45,0],[a,0]]);add([[0,-24],[24,0],[0,24],[-24,0],[0,-24]])}
 if(S.orn=='book'){const half=pl('232,710 232,893 390,962 447,1024;232,710 392,775 447,828 447,1048;232,740 192,740 192,946 390,990 443,1044;192,768 158,768 158,978 385,1013 440,1047;158,800 123,800 123,1025 390,1045 425,1078 461,1078;425,1050 461,1050');
  for(const l of half)for(const f of[1,-1])add(l.map(([x,y])=>[f*(x-461)*1.0,y-894]))}
 return out}
function compose(){const[W,H]=dims(),missing=new Set,b=clamp(S.bold,.6,2,1),fr=frame(W,H);
 const rows=String(S.text).split('\n').slice(0,20).map(t=>t.trim()?Z.line(t,b,clamp(S.track,-10,80,0),missing):null);
 /* كل سطر ياخد ارتفاعه الحقيقي علشان النقط والذيول ما تتخبطش */
 let y=0,items=[];const gap=clamp(S.gap,0,200,35);
 const push=(loops)=>{if(!loops.length)return;const bb=Z.bbox(loops),dx=-(bb[0]+bb[2])/2,dy=y-bb[1];items.push(...loops.map(p=>p.map(([x,yy])=>[x+dx,yy+dy])));y+=bb[3]-bb[1]+gap};
 for(const r of rows)r?push(r.loops):y+=100;
 const wide=rows.reduce((m,r)=>Math.max(m,r?r.w:0),0);
 if(S.orn=='divider'||S.orn=='book')push(Z.union(ornament(wide,b)));
 if(S.orn=='sides'&&items.length){const bb=Z.bbox(items),cy=(bb[1]+bb[3])/2;for(const x of[bb[0]-70,bb[2]+70])items.push(Z.diamond([x,cy],28))}
 let loops=fr.loops,note=[];
 if(items.length){const bb=Z.bbox(items),bw=bb[2]-bb[0],bh=bb[3]-bb[1],want=clamp(S.lh,2,300,12)/136,iw=W-2*fr.pad,ih=H-2*fr.pad,k=Math.min(want,iw/bw,ih/bh);
  if(k<want*.999)note.push(`الكلام صغّرناه علشان يدخل في المقاس: ارتفاع الحرف ${(k*136).toFixed(1)} مم.`);
  const t=Math.min(14*b*k,fr.t||1e9);if(t<.6)note.push(`أرفع خط ${t.toFixed(2)} مم: رفيع على القص، كبّر الحرف أو السُمك.`);
  loops=loops.concat(items.map(p=>p.map(([x,yy])=>[W/2+(x-(bb[0]+bb[2])/2)*k,H/2+(yy-(bb[1]+bb[3])/2)*k])))}
 if(missing.size)note.push('رموز مش موجودة في الخط واتشالت: '+[...missing].join(' '));
 return{W,H,loops,note:note.join(' ')}}
const path=(loops,k=1)=>loops.map(p=>'M'+p.map(q=>(q[0]*k).toFixed(3)+' '+(q[1]*k).toFixed(3)).join('L')+'Z').join('');
const svg=c=>`<svg xmlns="http://www.w3.org/2000/svg" width="${c.W}mm" height="${c.H}mm" viewBox="0 0 ${c.W} ${c.H}"><path d="${path(c.loops)}" ${S.mode=='cut'?'fill="none" stroke="#ff0000" stroke-width="0.1"':`fill="${S.color}"`}/></svg>`;
let last;
const draw=()=>{try{last=compose();$('view').innerHTML=svg(last);$('msg').textContent=last.note}catch(e){last=null;$('view').textContent='';$('msg').textContent='حصلت مشكلة: '+e.message}};
let timer;const changed=e=>{for(const k of KEYS)S[k]=k=='land'?$(k).checked:$(k).value;if(e&&e.target==$('size'))fill();try{localStorage.setItem('bac-geo',JSON.stringify(S))}catch{}clearTimeout(timer);timer=setTimeout(draw,200)};
for(const k of KEYS)$(k).oninput=changed;
$('tpl').onchange=()=>{const t=T[$('tpl').value];if(!t)return;if($('text').value.trim()&&$('text').value!=D.text&&!confirm('القالب هيغيّر الكلام المكتوب. أكمّل؟'))return void($('tpl').value='');S={...D,mode:S.mode,color:S.color,...t};fill();changed();$('tpl').value=''};
const now=()=>{clearTimeout(timer);draw();return last};
$('svg').onclick=()=>{const c=now();if(c)hooks.save(new TextEncoder().encode(svg(c)),'geo.svg','image/svg+xml')};
$('pdf').onclick=async()=>{const c=now();if(!c)return;const M=72/25.4,doc=await PDFLib.PDFDocument.create(),pg=doc.addPage([c.W*M,c.H*M]),h=S.color,rgb=PDFLib.rgb(...[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255));
 if(c.loops.length)pg.drawSvgPath(path(c.loops,M),{x:0,y:c.H*M,...(S.mode=='cut'?{borderColor:PDFLib.rgb(1,0,0),borderWidth:.1*M}:{color:rgb,borderWidth:0})});
 hooks.save(await doc.save(),'geo.pdf','application/pdf')};
$('png').onclick=()=>{const c=now();if(!c)return;/* 600 نقطة، وبتقل لو المقاس كبير */
 const dpi=Math.min(600,Math.sqrt(16e6/(c.W*c.H))*25.4),k=dpi/25.4,cv=document.createElement('canvas'),g=cv.getContext('2d');cv.width=Math.round(c.W*k);cv.height=Math.round(c.H*k);g.scale(k,k);
 const p=new Path2D(path(c.loops));if(S.mode=='cut'){g.strokeStyle='#f00';g.lineWidth=.1;g.stroke(p)}else{g.fillStyle=S.color;g.fill(p)}
 if(dpi<599)$('msg').textContent+=` PNG اتعمل بدقة ${Math.round(dpi)} نقطة علشان المقاس كبير.`;
 cv.toBlob(async b=>b?hooks.save(new Uint8Array(await b.arrayBuffer()),'geo.png','image/png'):$('msg').textContent='المتصفح ما قدرش يعمل الصورة.','image/png')};
fill();draw();
return{show(){draw()}};
};
