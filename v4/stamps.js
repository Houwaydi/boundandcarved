/* اسطمبات ودفاتر (الخطوة 10). كل المقاسات بالمم. الخطوط والمستطيلات Vector، والكلام والصور بيتحطوا 600dpi. */
window.BACStamp=()=>(root,hooks)=>{
const {PDFDocument,rgb}=PDFLib,MM=72/25.4;
const FONTS={'Mada':'mada','Markazi':'markazi-text','Harmattan':'harmattan','Marhey':'marhey','Rakkas':'rakkas','Scheherazade':'scheherazade-new','Readex Pro':'readex-pro','Alexandria':'alexandria','Plex Arabic':'ibm-plex-sans-arabic','Gulzar':'gulzar',Cairo:'cairo',Tajawal:'tajawal',Amiri:'amiri',Almarai:'almarai',Changa:'changa','El Messiri':'el-messiri','Reem Kufi':'reem-kufi',Lateef:'lateef','Aref Ruqaa':'aref-ruqaa','Noto Naskh Arabic':'noto-naskh-arabic',Lalezar:'lalezar',Roboto:'roboto','Open Sans':'open-sans',Lato:'lato',Montserrat:'montserrat',Poppins:'poppins','Playfair Display':'playfair-display',Merriweather:'merriweather',Oswald:'oswald','Courier Prime':'courier-prime',Caveat:'caveat',Pacifico:'pacifico'};
const loaded={};
window.BACStampFonts={names:Object.keys(FONTS),load:font};
function font(n){if(!FONTS[n])return window.BACFonts?.ready;return loaded[n]||=Promise.all(['arabic','latin'].flatMap(s=>['400','700'].map(w=>new FontFace('st-'+n,`url(fonts/stamps/${FONTS[n]}-${s}-${w}-normal.woff2)`,{weight:w,unicodeRange:s=='arabic'?'U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF':'U+0000-05FF,U+2000-20CF'}).load().then(f=>document.fonts.add(f)).catch(()=>{}))))}
const PAPER={A4:[210,297],A5:[148,210],A6:[105,148],A3:[297,420],B5:[176,250],Letter:[216,279]};
const T={free:'تصميم حر (ورقة فاضية)|Free design (blank page)',ruled:'مسطر واسع|Wide ruled',narrow:'مسطر ضيق|Narrow ruled',college:'مسطر بهامش|Margin ruled',hand:'تحسين خط (4 سطور)|Handwriting',sq5:'مربعات 5 مم|Grid 5 mm',sq10:'مربعات 10 مم|Grid 10 mm',mm:'ورق مليمتر|Millimetre',dots:'نقط|Dot grid',iso:'نقط أيزومتري|Isometric dots',cornell:'كورنيل|Cornell',research:'ورق أبحاث|Research paper',music:'نوتة موسيقى|Music staff',daily:'أجندة يومية (شهر)|Daily agenda',weekly:'أجندة أسبوعية|Weekly planner',monthly:'تقويم 12 شهر|12-month calendar',todo:'قائمة مهام|Checklist',invoice:'فاتورة|Invoice',quote:'عرض سعر|Quotation',receive:'سند قبض|Receipt voucher',pay:'سند صرف|Payment voucher',delivery:'إذن تسليم|Delivery note',attend:'حضور وانصراف|Attendance',stock:'كارت صنف (مخازن)|Stock card',envDL:'ظرف DL|DL envelope',envC6:'ظرف C6|C6 envelope',box:'علبة كرتون بلسان|Tuck box',tray:'علبة صينية|Tray box',labels:'ملصقات|Labels',ship:'بوليصة شحن|Shipping label'};
let grp=[],hist=[],redo=[],lastKey='',lastAt=0,marq=null,pages=[],p=0,sel=null,dirty=false,fit=1;
root.innerHTML=`<style>.st{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}.st input[type=number]{width:74px}#stv{display:block;margin:auto;max-width:100%;max-height:75vh;background:#fff;border:1px solid var(--line);touch-action:none}</style>
<div class="st"><select id="stt">${Object.entries(T).map(([k,v])=>`<option value="${k}">${v.replace('|',' · ')}</option>`).join('')}</select><select id="stp">${Object.keys(PAPER).map(k=>`<option>${k}</option>`)}<option value="custom">مخصص</option></select><label>عرض مم <input type="number" id="pw" value="100" min="20" max="1000"></label><label>طول مم <input type="number" id="ph" value="150" min="20" max="1000"></label><label>بالعرض <input type="checkbox" id="sto"></label><select id="stl"><option value="ar">عربي</option><option value="en">English</option></select><label>هامش مم <input type="number" id="stm" value="5" min="0" max="30"></label><label>سنة <input type="number" id="sty" value="2027"></label><label>شهر <input type="number" id="stmo" value="1" min="1" max="12"></label></div>
<div class="st">مقاس العلبة مم: طول <input type="number" id="bw" value="60"> عرض <input type="number" id="bd" value="30"> ارتفاع <input type="number" id="bh" value="90"></div>
<div class="st"><button id="sta">+ كلام</button><label>+ صورة/ختم <input type="file" id="sti" accept="image/*"></label><button id="stn">+ خط</button><button id="str">+ برواز</button><button id="stt2">+ جدول</button><button id="tra">+ صف</button><button id="trd">− صف</button><button id="tca">+ عمود</button><button id="tcd">− عمود</button><input type="color" id="tfc" value="#fde68a"><button id="tfl">لوّن / شيل لون الخانة</button><label>صفوف <input type="number" id="trn" value="5" min="1" max="60"></label><label>أعمدة <input type="number" id="tcn" value="3" min="1" max="20"></label></div>
<div class="st"><button id="stu">تراجع</button><button id="strd">إعادة</button><button id="stdp">تكرار العنصر</button><button id="stall">تحديد الكل</button><button id="stcx">توسيط أفقي</button></div>
<div class="st" id="ste"><textarea id="ett" rows="2"></textarea><select id="etf">${Object.keys(FONTS).map(k=>`<option>${k}</option>`)}</select><label>ضيف خط من جهازك <input type="file" id="etfile" accept=".ttf,.otf,.woff,.woff2"></label><label>حجم <input type="number" id="ets" min="4" max="200"></label><input type="color" id="etc"><label>تخين <input type="checkbox" id="etb"></label><label>سمك الخط مم <input type="number" id="etlw" min="0.05" max="10" step="0.1"></label><label>عرض الصورة مم <input type="number" id="etw" min="3" max="400"></label><button id="etd">مسح</button></div>
<div class="st"><button id="stpv">السابق</button><span id="stc"></span><button id="stnx">التالي</button><button id="pgn">+ صفحة</button><button id="pgd">تكرار الصفحة</button><button id="pgx">مسح الصفحة</button><span id="stw"></span></div><canvas id="stv"></canvas>
<div class="st"><label>عدد النسخ <input type="number" id="stk" value="1" min="1" max="500"></label><label>أول رقم مسلسل <input type="number" id="sts" value="1"></label><button id="std">تنزيل PDF</button><button id="stsv">حفظ التصميم</button><label>فتح تصميم <input type="file" id="sto2" accept=".json"></label></div>
<small>كل حاجة على الورقة تتعدّل: اضغط واسحب، وكبّر من المربع الأزرق. دوس مرتين في أي مكان فاضي علشان تكتب. اسحب على الفاضي علشان تحدد كذا حاجة. الأسهم بتحرّك، وDelete بيمسح. ‎{n}‎ بيتحول لرقم مسلسل. في الطباعة اختار Actual size أو 100%.</small>`;
const $=i=>root.querySelector('#'+i),cv=$('stv');
function build(){
 const k=$('stt').value,en=$('stl').value=='en',t=s=>s.split('|')[+en]??s;
 const mmv=i=>Math.min(1000,Math.max(20,+$(i).value||100));let [W,H]=$('stp').value=='custom'?[mmv('pw'),mmv('ph')]:PAPER[$('stp').value];if($('sto').checked||k=='monthly')[W,H]=[H,W];
 const m=Math.max(0,+$('stm').value),x=m,y=m,w=W-2*m,h=H-2*m,rtl=!en;let e=[];const out=[];
 const L=(a,b,c,d,lw=.2,col='#8a94a6',dash)=>e.push({k:'l',a,b,c,d,lw,col,dash});
 const R=(a,b,c,d,lw=.3,col='#333333')=>e.push({k:'r',a,b,c,d,lw,col});
 const D=(a,b,r=.3)=>e.push({k:'d',a,b,r});
 const X=(s,a,b,size=11,al,o={})=>e.push({k:'t',t:s,x:a,y:b,s:size,al:al||(rtl?'right':'left'),f:en?'Lato':'Cairo',c:'#1d232b',...o});
 /* من ناحية بداية السطر */
 const S=(o=0)=>rtl?x+w-o:x+o,end=()=>page();
 const page=()=>{out.push({W,H,e});e=[]};
 const lines=(gap,top=y+gap,bot=y+h)=>{for(let v=top;v<=bot+.01;v+=gap)L(x,v,x+w,v)};
 const grid=(g,lw,col)=>{const nx=Math.floor(w/g+.001),ny=Math.floor(h/g+.001);for(let i=0;i<=nx;i++)L(x+i*g,y,x+i*g,y+ny*g,lw,col);for(let j=0;j<=ny;j++)L(x,y+j*g,x+nx*g,y+j*g,lw,col)};
 const table=(top,ht,cols,rows)=>{const sum=cols.reduce((a,c)=>a+c[1],0),rh=ht/(rows+1);let off=0;R(x,top,w,ht);for(let i=1;i<=rows;i++)L(x,top+i*rh,x+w,top+i*rh);
  for(const [n,v] of cols){const cw=w*v/sum,cx=rtl?x+w-off-cw:x+off;if(off)L(rtl?cx+cw:cx,top,rtl?cx+cw:cx,top+ht);X(t(n),cx+cw/2,top+rh*.68,Math.min(10,rh*1.6),'center',{b:1});off+=cw}};
 const head=(title,fields)=>{X(t(title),x+w/2,y+10,20,'center',{b:1});X(t('اسم الشركة|Company name'),S(),y+19,12);X('No. {n}',rtl?x:x+w,y+19,12,rtl?'left':'right',{c:'#b3261e'});fields.forEach((f,i)=>X(t(f)+': ....................................',S(),y+28+i*8));return y+28+fields.length*8};
 const sign=()=>{X(t('التوقيع: ................|Signature: ................'),S(),y+h-3);X(t('الختم|Stamp'),rtl?x+25:x+w-25,y+h-3,11,'center')};
 const days=en?'Sun Mon Tue Wed Thu Fri Sat'.split(' '):'الأحد الاثنين الثلاثاء الأربعاء الخميس الجمعة السبت'.split(' ');
 const yr=+$('sty').value,mo=Math.min(12,Math.max(1,+$('stmo').value))-1,month=i=>new Date(yr,i,1).toLocaleDateString(en?'en-GB':'ar-EG',{month:'long',year:'numeric'});
 if(k=='free'){end()}
 else if(k=='ruled'||k=='narrow'){lines(k=='ruled'?9:6,y+18);end()}
 else if(k=='college'){lines(8,y+22);L(S(25),y,S(25),y+h,.3,'#d9534f');end()}
 else if(k=='hand'){for(let v=y+6;v+12<=y+h;v+=18)for(let i=0;i<4;i++)L(x,v+i*4,x+w,v+i*4,i==2?.35:.15,i==2?'#d9534f':'#8a94a6',i%2);end()}
 else if(k=='sq5'||k=='sq10'){grid(k=='sq5'?5:10,.15,'#9bb0c9');end()}
 else if(k=='mm'){grid(1,.05,'#e9a27c');grid(5,.12,'#e08455');grid(10,.25,'#c9652f');end()}
 else if(k=='dots'||k=='iso'){const iso=k=='iso',dy=iso?4.33:5;for(let j=0;j*dy<=h;j++)for(let i=0;i*5+(iso&&j%2?2.5:0)<=w;i++)D(x+i*5+(iso&&j%2?2.5:0),y+j*dy,.25);end()}
 else if(k=='cornell'){X(t('العنوان:|Title:'),S(),y+8,13);L(x,y+14,x+w,y+14,.4);lines(8,y+22,y+h-50);L(S(w*.3),y+14,S(w*.3),y+h-45,.4);L(x,y+h-45,x+w,y+h-45,.4);X(t('الملخص|Summary'),S(),y+h-38,11);end()}
 else if(k=='research'){R(x,y,w,h,.5);R(x+2,y+2,w-4,h-4,.2);X(t('عنوان البحث|Research title'),x+w/2,y+14,18,'center',{b:1});X(t('الاسم: ..........|Name: ..........'),S(6),y+24);for(let v=y+36;v<y+h-14;v+=9)L(x+8,v,x+w-8,v);X('{n}',x+w/2,y+h-6,10,'center');end()}
 else if(k=='music'){for(let v=y+15;v+8<=y+h;v+=22)for(let i=0;i<5;i++)L(x,v+i*2,x+w,v+i*2,.18,'#333333');end()}
 else if(k=='daily'){const n=new Date(yr,mo+1,0).getDate();for(let d=1;d<=n;d++){X(new Date(yr,mo,d).toLocaleDateString(en?'en-GB':'ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),S(),y+9,14,null,{b:1});const g=(h-16)/15;for(let i=0;i<15;i++){const v=y+16+i*g;L(x,v+g,x+w,v+g);X(String(8+i)+':00',S(1),v+g-1.5,8)}end()}}
 else if(k=='weekly'){X(t('أسبوع من: ........|Week of: ........'),S(),y+8,14);const rh=(h-14)/8;for(let i=0;i<8;i++){const v=y+14+i*rh;R(x,v,w,rh);X(i<7?days[(i+6)%7]:t('ملاحظات|Notes'),S(2),v+6,11,null,{b:1})}end()}
 else if(k=='monthly'){for(let i=0;i<12;i++){X(month(i),x+w/2,y+10,20,'center',{b:1});const cw=w/7,rh=(h-22)/6,first=new Date(yr,i,1).getDay(),col=c=>rtl?x+w-(c+1)*cw:x+c*cw;days.forEach((d,c)=>X(d,col(c)+cw/2,y+19,11,'center',{b:1}));for(let r=0;r<6;r++)for(let c=0;c<7;c++){R(col(c),y+22+r*rh,cw,rh,.2);const d=r*7+c-first+1;if(d>0&&d<=new Date(yr,i+1,0).getDate())X(String(d),col(c)+cw-2,y+27+r*rh,11,'right')}end()}}
 else if(k=='todo'){X(t('المهام|To do'),S(),y+10,20,null,{b:1});for(let v=y+22;v<y+h;v+=9){R(S(0)-(rtl?5:0),v-5,5,5,.25);L(x+(rtl?0:8),v,x+w-(rtl?8:0),v)}end()}
 else if(k=='invoice'||k=='quote'||k=='delivery'){const top=head(k=='invoice'?'فاتورة|Invoice':k=='quote'?'عرض سعر|Quotation':'إذن تسليم|Delivery note',['التاريخ|Date','السيد|Customer']),ht=y+h-top-24;table(top,ht,k=='delivery'?[['م|#',1],['الصنف|Item',6],['الوحدة|Unit',2],['الكمية|Qty',2]]:[['م|#',1],['الصنف|Item',5],['الكمية|Qty',2],['السعر|Price',2],['الإجمالي|Total',2]],Math.max(3,Math.floor(ht/8)-1));if(k!='delivery')X(t('الإجمالي: ................|Total: ................'),S(),top+ht+9,13,null,{b:1});sign();end()}
 else if(k=='receive'||k=='pay'){const hh=h/2;for(let i=0;i<2;i++){const o=i*hh;R(x,y+o+1,w,hh-4,.5);const a=(s,v,sz,al,px,op)=>X(s,px,y+o+v,sz,al,op);a(t(k=='pay'?'سند صرف|Payment voucher':'سند قبض|Receipt voucher'),11,18,'center',x+w/2,{b:1});a('No. {n}',11,12,rtl?'left':'right',rtl?x+4:x+w-4,{c:'#b3261e'});[k=='pay'?'اصرفوا إلى|Pay to':'استلمنا من|Received from','مبلغ وقدره|The sum of','وذلك عن|Being for','التاريخ|Date','التوقيع|Signature'].forEach((f,j)=>a(t(f)+': ..................................................',23+j*(hh-32)/4.5,11,null,S(4)))}end()}
 else if(k=='attend'){X(t('كشف حضور وانصراف|Attendance sheet'),x+w/2,y+9,16,'center',{b:1});table(y+14,h-14,[['م|#',1],['الاسم|Name',6],['الحضور|In',2],['الانصراف|Out',2],['التوقيع|Signature',3]],Math.floor(h/9)-3);end()}
 else if(k=='stock'){const top=head('كارت صنف|Stock card',['الصنف|Item','الكود|Code']);table(top,y+h-top,[['التاريخ|Date',2],['وارد|In',1],['منصرف|Out',1],['الرصيد|Balance',1],['ملاحظات|Notes',3]],Math.floor((y+h-top)/8)-1);end()}
 else if(k=='labels'){const cols=Math.max(1,Math.floor(w/65)),rows=Math.max(1,Math.floor(h/35)),cw=w/cols,rh=h/rows;for(let i=0;i<cols*rows;i++){const a=x+(i%cols)*cw,b=y+Math.floor(i/cols)*rh;R(a+1,b+1,cw-2,rh-2,.15);X(t('اكتب هنا|Your text'),a+cw/2,b+rh/2+2,13,'center')}end()}
 else if(k=='ship'){R(x,y,w,h/2,.6);['من|From','إلى|To','العنوان|Address','التليفون|Phone','المبلغ|Amount'].forEach((f,i)=>X(t(f)+': ................................',S(4),y+12+i*(h/2-18)/5,14));X('No. {n}',x+w/2,y+h/2-5,12,'center');end()}
 else{ /* إفرادات: خط متصل = قص، متقطع = تني */
  const poly=(pts,dash)=>pts.slice(1).forEach((q,i)=>L(pts[i][0],pts[i][1],q[0],q[1],.25,'#222222',dash));
  let bw=+$('bw').value,bd=+$('bd').value,bh=+$('bh').value,dw,dh,draw;
  if(k=='envDL'||k=='envC6'){const [a,b]=k=='envDL'?[220,110]:[162,114],s=18,top=b*.45,bot=b*.7;dw=a+2*s;dh=top+b+bot;
   draw=(u,v)=>{const l=u+s,r=l+a,T0=v+top,B=T0+b;poly([[l,T0],[l+a*.2,v],[r-a*.2,v],[r,T0],[u+dw,T0+8],[u+dw,B-8],[r,B],[r-10,v+dh],[l+10,v+dh],[l,B],[u,B-8],[u,T0+8],[l,T0]]);poly([[l,T0],[r,T0],[r,B],[l,B],[l,T0]],1);X(t('المرسل إليه|To'),u+dw/2,T0+b/2,13,'center')}}
  else if(k=='box'){const g=12,f=15;dw=g+2*bw+2*bd;dh=bh+2*(bd+f);
   draw=(u,v)=>{const T0=v+bd+f,B=T0+bh,xs=[u+g,u+g+bw,u+g+bw+bd,u+g+2*bw+bd,u+dw];poly([[xs[0],T0],[u,T0+5],[u,B-5],[xs[0],B]]);xs.forEach((a,i)=>L(a,T0,a,B,.25,'#222222',i<4));
    [[xs[0],bw,1],[xs[1],bd,0],[xs[2],bw,2],[xs[3],bd,0]].forEach(([a,c,type])=>{for(const [edge,dir,side] of[[T0,-1,1],[B,1,2]]){if(type&&type==side){const z=edge+dir*bd;poly([[a,edge],[a,z],[a+c,z],[a+c,edge]]);poly([[a,z],[a+4,z+dir*f],[a+c-4,z+dir*f],[a+c,z]]);L(a,z,a+c,z,.25,'#222222',1);L(a,edge,a+c,edge,.25,'#222222',1)}else if(!type){poly([[a,edge],[a+2,edge+dir*bd*.7],[a+c-2,edge+dir*bd*.7],[a+c,edge]]);L(a,edge,a+c,edge,.25,'#222222',1)}else L(a,edge,a+c,edge,.25,'#222222')}})}}
  else{dw=bw+2*bh;dh=bd+2*bh;draw=(u,v)=>{const l=u+bh,r=l+bw,a=v+bh,b=a+bd;poly([[l,a],[l,v],[r,v],[r,a],[u+dw,a],[u+dw,b],[r,b],[r,v+dh],[l,v+dh],[l,b],[u,b],[u,a],[l,a]]);poly([[l,a],[r,a],[r,b],[l,b],[l,a]],1);const g=Math.min(15,bh*.8);for(const [cx,sx] of[[l,-1],[r,1]])for(const [cy,sy] of[[a,-1],[b,1]]){poly([[cx,cy],[cx+sx*g,cy+sy*2],[cx+sx*g,cy+sy*(bh-2)],[cx,cy+sy*bh]]);L(cx,cy,cx,cy+sy*bh,.25,'#222222',1)}X(t('اكتب هنا|Your text'),u+dw/2,v+dh/2,14,'center')}}
  if(dh>dw!=H>W)[W,H]=[H,W];if(dw>W-2*m||dh>H-2*m){[W,H]=dh>dw?[297,420]:[420,297]}fit=Math.min(1,(W-2*m)/dw,(H-2*m)/dh);draw((W-dw)/2,(H-dh)/2);page()}
 if(!['envDL','envC6','box','tray'].includes(k))fit=1;
 pages=out;p=0;sel=null;grp=[];hist=[];redo=[];dirty=false;show()}
const color=c=>rgb(...[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255));
const css=(o,px)=>`${o.b?700:400} ${o.s/72*25.4*px}px "st-${o.f}"`;
/* الجدول عنصر واحد: cw أعمدة بالمم، rh أقل ارتفاع للصف، cells النص */
const cl=o=>o.k=='tb'?{...o,cw:[...o.cw],rh:[...o.rh],cells:o.cells.map(r=>[...r]),fill:{...o.fill}}:{...o};
const sum=a=>a.reduce((x,y)=>x+y,0);
function wrap_(c,str,w){const out=[];for(const part of String(str).split('\n')){let l='';for(const word of part.split(' ')){const t=l?l+' '+word:word;if(l&&c.measureText(t).width/10>w){out.push(l);l=word}else l=t}out.push(l)}return out}
function grid_(c,o){c.font=css(o,10);const lh=o.s/MM*1.4,lines=o.cells.map(r=>r.map((v,j)=>wrap_(c,v,o.cw[j]-3)));return{lh,lines,h:o.rh.map((h,i)=>Math.max(h,...lines[i].map(l=>l.length*lh+1.5)))}}
function table_(c,o,px,n){const g=grid_(c,o),W=sum(o.cw),H=sum(g.h);c.save();c.setLineDash([]);let y=o.y;
 o.cells.forEach((row,i)=>{let x=o.x;row.forEach((v,j)=>{const w=o.cw[j],h=g.h[i],f=o.fill[i+','+j];if(f){c.fillStyle=f;c.fillRect(x*px,y*px,w*px,h*px)}
  c.save();c.beginPath();c.rect(x*px,y*px,w*px,h*px);c.clip();c.font=css(o,px);c.fillStyle=o.c;c.textAlign='center';c.textBaseline='middle';c.direction=/[\u0600-\u06ff]/.test(v)?'rtl':'ltr';
  const ls=g.lines[i][j];ls.forEach((t,k)=>c.fillText(t.replace(/\{n\}/g,n),(x+w/2)*px,(y+h/2+(k-(ls.length-1)/2)*g.lh)*px));c.restore();x+=w});y+=g.h[i]});
 c.strokeStyle=o.col;c.lineWidth=o.lw*px;c.beginPath();let v=o.y;for(const h of[0,...g.h]){v+=h;c.moveTo(o.x*px,v*px);c.lineTo((o.x+W)*px,v*px)}let u=o.x;for(const w of[0,...o.cw]){u+=w;c.moveTo(u*px,o.y*px);c.lineTo(u*px,(o.y+H)*px)}c.stroke();c.restore()}
function cellAt(c,o,a,b){const g=grid_(c,o);let j=0,i=0,x=o.x,y=o.y;while(j<o.cw.length-1&&a>x+o.cw[j])x+=o.cw[j++];while(i<g.h.length-1&&b>y+g.h[i])y+=g.h[i++];return{r:i,c:j,x,y,w:o.cw[j],h:g.h[i]}}
function edge_(c,o,a,b,t){const g=grid_(c,o),W=sum(o.cw),H=sum(g.h);let x=o.x,y=o.y;
 for(let j=0;j<o.cw.length;j++){x+=o.cw[j];if(Math.abs(a-x)<t&&b>o.y-t&&b<o.y+H+t)return{col:j}}
 for(let i=0;i<g.h.length;i++){y+=g.h[i];if(Math.abs(b-y)<t&&a>o.x-t&&a<o.x+W+t)return{row:i,top:y-g.h[i]}}}
let cur={r:0,c:0};
function box(c,o){ /* حدود العنصر بالمم */
 if(o.k=='i')return[o.x,o.y,o.w,o.h];if(o.k=='tb')return[o.x,o.y,sum(o.cw),sum(grid_(c,o).h)];
 if(o.k=='l')return[Math.min(o.a,o.c)-1,Math.min(o.b,o.d)-1,Math.abs(o.c-o.a)+2,Math.abs(o.d-o.b)+2];
 if(o.k=='r')return[o.a,o.b,o.c,o.d];c.font=css(o,10);const ls=o.t.split('\n'),w=Math.max(4,...ls.map(s=>c.measureText(s).width/10)),h=o.s/MM;
 return[o.x-(o.al=='center'?w/2:o.al=='right'?w:0),o.y-h,w,h*(1.4*ls.length)]}
function text(c,o,px,n){c.font=css(o,px);c.fillStyle=o.c;c.textAlign=o.al;c.direction=/[\u0600-\u06ff]/.test(o.t)?'rtl':'ltr';o.t.replace(/\{n\}/g,n).split('\n').forEach((s,i)=>c.fillText(s,o.x*px,(o.y+i*o.s/MM*1.4)*px))}
let shown=0;
async function show(){const id=++shown,pg=pages[p];await Promise.all([...new Set(pg.e.filter(o=>o.f).map(o=>o.f))].map(font));if(id!=shown)return;
 const px=Math.min(12,1000*Math.min(3,Math.max(1,parseFloat(cv.style.width)/700||1))/pg.W);cv.width=pg.W*px;cv.height=pg.H*px;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);
 for(const o of pg.e){c.strokeStyle=o.col||'#000';c.lineWidth=(o.lw||.2)*px;c.setLineDash(o.dash?[2*px,1.5*px]:[]);
  if(o.k=='l'){c.beginPath();c.moveTo(o.a*px,o.b*px);c.lineTo(o.c*px,o.d*px);c.stroke()}else if(o.k=='r')c.strokeRect(o.a*px,o.b*px,o.c*px,o.d*px);
  else if(o.k=='d'){c.fillStyle='#8a94a6';c.beginPath();c.arc(o.a*px,o.b*px,o.r*px,0,7);c.fill()}else if(o.k=='i')c.drawImage(o.img,o.x*px,o.y*px,o.w*px,o.h*px);else if(o.k=='tb')table_(c,o,px,+$('sts').value);else text(c,o,px,+$('sts').value)}
 if(sel?.k=='tb'&&!grp.length){const g=grid_(c,sel),i=Math.min(cur.r,g.h.length-1),j=Math.min(cur.c,sel.cw.length-1);c.setLineDash([]);c.strokeStyle='#e08a00';c.lineWidth=2;c.strokeRect((sel.x+sum(sel.cw.slice(0,j)))*px,(sel.y+sum(g.h.slice(0,i)))*px,sel.cw[j]*px,g.h[i]*px)}
  c.setLineDash([4,3]);c.strokeStyle='#0a66c2';c.lineWidth=1.5;for(const o of picked())c.strokeRect(...box(c,o).map(v=>v*px));
 if(marq)c.strokeRect(marq[0]*px,marq[1]*px,(marq[2]-marq[0])*px,(marq[3]-marq[1])*px);
 if(sel&&!grp.length){const [hx,hy]=handle(c,sel);c.setLineDash([]);c.fillStyle='#0a66c2';c.fillRect(hx*px-5,hy*px-5,10,10)}
 $('stc').textContent=`${p+1} / ${pages.length}`;$('stw').textContent=`${pg.W}×${pg.H} mm `+(fit<1?`⚠ الإفراد أكبر من الورقة: كبّر الورق (A3) أو صغّر المقاس. لو نزّلته دلوقتي هيتقص.`:'');
 /* اللوحة ثابتة مكانها: لو ظهرت واختفت، الورقة بتنط وسط السحب */
 for(const i of['tra','trd','tca','tcd','tfl','tfc'])$(i).disabled=sel?.k!='tb';const tb=sel?.k=='tb',t=sel?.k=='t',ln=sel?.k=='l'||sel?.k=='r';for(const i of['ett','etf','ets','etb'])$(i).disabled=!(t||tb&&i!='ett');$('etc').disabled=!(t||ln||tb);$('etlw').disabled=!(ln||tb);$('etw').disabled=sel?.k!='i';for(const i of['etd','stdp','stcx'])$(i).disabled=!picked().length;$('stu').disabled=!hist.length;$('strd').disabled=!redo.length;
 const put=(i,v)=>{if(document.activeElement!=$(i))$(i).value=v};put('etw',sel?.k=='i'?Math.round(sel.w):'');put('etlw',ln?sel.lw:'');put('ett',t?sel.t:'');if(tb){put('etf',sel.f);put('ets',sel.s);put('etc',sel.c);put('etlw',sel.lw);$('etb').checked=!!sel.b}if(ln)put('etc',sel.col);if(t){put('etf',sel.f);put('ets',sel.s);put('etc',sel.c);$('etb').checked=!!sel.b}}
const at=ev=>{const r=cv.getBoundingClientRect(),g=pages[p];return[(ev.clientX-r.left)/r.width*g.W,(ev.clientY-r.top)/r.height*g.H]};
let drag;
/* الخط يتمسك من قربه، والبرواز من حدوده بس علشان اللي جواه يفضل متاح */
function hit(c,o,a,b){const q=1.5;
 if(o.k=='l'){const dx=o.c-o.a,dy=o.d-o.b,u=Math.max(0,Math.min(1,((a-o.a)*dx+(b-o.b)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(a-o.a-u*dx,b-o.b-u*dy)<=q}
 if(o.k=='d')return false;const [x,y,w,h]=box(c,o);
 if(o.k=='r')return a>=x-q&&a<=x+w+q&&b>=y-q&&b<=y+h+q&&!(a>x+q&&a<x+w-q&&b>y+q&&b<y+h-q);
 return a>=x&&a<=x+w&&b>=y&&b<=y+h}
const pos=o=>o.k=='l'||o.k=='r'?[o.a,o.b]:[o.x,o.y];
function move(o,x,y){if(o.k=='l'){o.c+=x-o.a;o.d+=y-o.b}if(o.k=='l'||o.k=='r'){o.a=x;o.b=y}else{o.x=x;o.y=y}}
const picked=()=>grp.length?grp:sel?[sel]:[];
const snap=()=>pages.map(g=>({W:g.W,H:g.H,e:g.e.map(cl)}));
/* نقطة رجوع. نفس المفتاح ورا بعض بسرعة = خطوة واحدة */
const mark=(key='')=>{const now=Date.now();if(!key||key!=lastKey||now-lastAt>900){hist.push({s:snap(),p});if(hist.length>60)hist.shift();redo=[]}lastKey=key;lastAt=now;dirty=true};
const travel=(from,to)=>{const h=from.pop();if(!h)return;to.push({s:snap(),p});pages=h.s;p=h.p;sel=null;grp=[];lastKey='';dirty=true;show()};
const handle=(c,o)=>{if(o.k=='l')return[o.c,o.d];const [x,y,w,h]=box(c,o);return[x+w,y+h]};
let rs=null;
cv.tabIndex=0;
cv.onpointerdown=ev=>{const [a,b]=at(ev),c=cv.getContext('2d'),all=[...pages[p].e].reverse(),top=o=>o.k=='t'||o.k=='i'||o.k=='tb';cv.focus({preventScroll:true});lastKey='';
 const tol=14*pages[p].W/cv.getBoundingClientRect().width;
 if(sel&&!grp.length){const [hx,hy]=handle(c,sel);if(Math.hypot(a-hx,b-hy)<tol){const [,y,,h]=box(c,sel);rs={y,h,s:sel.s,done:false,t:sel.k=='tb'&&cl(sel),w:sum(sel.cw||[])};cv.setPointerCapture(ev.pointerId);return}}
 if(sel?.k=='tb'&&!grp.length&&!ev.shiftKey){const e=edge_(c,sel,a,b,tol/2);if(e){rs={...e,done:false};cv.setPointerCapture(ev.pointerId);return}}
  const o=all.find(o=>top(o)&&hit(c,o,a,b))||all.find(o=>!top(o)&&hit(c,o,a,b))||null;
 if(o&&ev.shiftKey){const l=picked();grp=l.includes(o)?l.filter(v=>v!=o):[...l,o];sel=grp[0]||null;if(grp.length<2)grp=[];show();return}
 if(o?.k=='tb')cur=cellAt(c,o,a,b);
  if(o){if(!grp.includes(o)){grp=[];sel=o}else sel=o;drag={done:false,a,b,list:picked().map(q=>[q,pos(q)[0],pos(q)[1]])}}else{sel=null;grp=[];marq=[a,b,a,b]}
 cv.setPointerCapture(ev.pointerId);show()};
cv.onpointermove=ev=>{const [a,b]=at(ev);if(!rs&&!drag&&!marq){const e=sel?.k=='tb'&&edge_(cv.getContext('2d'),sel,a,b,7*pages[p].W/cv.getBoundingClientRect().width);cv.style.cursor=e?(e.col!=null?'col-resize':'row-resize'):'default'}
 
 if(rs){if(!rs.done){mark();rs.done=true}const o=sel;if(rs.col!=null){const j=rs.col,left=o.x+sum(o.cw.slice(0,j)),pair=o.cw[j]+(o.cw[j+1]||0),w=Math.max(5,a-left);if(j+1<o.cw.length){o.cw[j]=Math.min(w,pair-5);o.cw[j+1]=pair-o.cw[j]}else o.cw[j]=w}else if(rs.row!=null)o.rh[rs.row]=Math.max(4,b-rs.top);else if(o.k=='tb'){const fx=Math.max(.2,(a-o.x)/rs.w),fy=Math.max(.2,(b-o.y)/rs.h);o.cw=rs.t.cw.map(v=>Math.max(5,v*fx));o.rh=rs.t.rh.map(v=>Math.max(4,v*fy))}else if(o.k=='l'){o.c=a;o.d=b}else if(o.k=='r'){o.c=Math.max(2,a-o.a);o.d=Math.max(2,b-o.b)}else if(o.k=='i'){const w=Math.max(3,a-o.x);o.h*=w/o.w;o.w=w}else o.s=Math.round(Math.min(200,Math.max(4,rs.s*(b-rs.y)/rs.h)));show();return}
 if(marq){marq[2]=a;marq[3]=b;show();return}
 if(!drag)return;if(!drag.done){if(Math.hypot(a-drag.a,b-drag.b)<.5)return;mark();drag.done=true}for(const [q,x,y] of drag.list)move(q,x+a-drag.a,y+b-drag.b);show()};
cv.onpointerup=cv.onpointercancel=()=>{if(marq){const c=cv.getContext('2d'),[a,b,d,e]=marq,x1=Math.min(a,d),x2=Math.max(a,d),y1=Math.min(b,e),y2=Math.max(b,e);grp=pages[p].e.filter(o=>{if(o.k=='d')return false;const [x,y,w,h]=box(c,o);return x>=x1&&y>=y1&&x+w<=x2&&y+h<=y2});sel=grp[0]||null;if(grp.length<2)grp=[];marq=null;show()}drag=rs=null};
const set=(i,key,f)=>$(i).oninput=()=>{const l=picked();if(!l.length)return;mark(i);for(const o of l){const k=key(o);if(k)o[k]=f($(i))}font($('etf').value);show()};
const txt=k=>o=>(o.k=='t'||o.k=='tb')&&k,line=o=>o.k=='l'||o.k=='r';
set('ett',o=>o==sel&&o.k=='t'&&'t',e=>e.value);set('etf',txt('f'),e=>e.value);set('ets',txt('s'),e=>+e.value||11);set('etc',o=>o.k=='t'||o.k=='tb'?'c':line(o)&&'col',e=>e.value);set('etb',txt('b'),e=>+e.checked);set('etlw',o=>(line(o)||o.k=='tb')&&'lw',e=>Math.max(.05,+e.value||.3));
$('etw').oninput=()=>{const v=+$('etw').value;if(sel?.k!='i'||!(v>=3))return;mark('etw');sel.h*=v/sel.w;sel.w=v;show()};
const add=(...o)=>{mark();pages[p].e.push(...o);sel=o[0];grp=o.length>1?o:[];show()};
const newText=(x,y)=>add({k:'t',t:$('stl').value=='en'?'New text':'اكتب هنا',x,y,s:16,al:'center',f:$('stl').value=='en'?'Lato':'Cairo',c:'#1d232b'});
/* الخانة بتتفعّل قبل ما نحط المؤشر فيها، لأن show بتستنى الخط */
const edit=()=>{const e=$('ett');e.disabled=false;e.value=sel.t;e.focus();e.select()};
$('sta').onclick=()=>{newText(pages[p].W/2,pages[p].H/2);edit()};
cv.ondblclick=ev=>{const [a,b]=at(ev),c=cv.getContext('2d'),o=[...pages[p].e].reverse().find(o=>(o.k=='t'||o.k=='tb')&&hit(c,o,a,b));if(o?.k=='tb'){sel=o;grp=[];cur=cellAt(c,o,a,b);show();typeCell();return}if(o){sel=o;grp=[];show()}else newText(a,b);type()};
$('stn').onclick=()=>add({k:'l',a:pages[p].W*.1,b:pages[p].H/2,c:pages[p].W*.9,d:pages[p].H/2,lw:.4,col:'#222222'});
$('str').onclick=()=>add({k:'r',a:8,b:8,c:pages[p].W-16,d:pages[p].H-16,lw:.8,col:'#222222'});
$('stt2').onclick=()=>{const n=Math.min(60,Math.max(1,$('trn').value|0)),m=Math.min(20,Math.max(1,$('tcn').value|0)),g=pages[p],w=g.W*.8,rh=Math.min(10,g.H*.8/n),en=$('stl').value=='en';cur={r:0,c:en?0:m-1};
  add({k:'tb',x:g.W*.1,y:(g.H-rh*n)/2,cw:Array(m).fill(w/m),rh:Array(n).fill(rh),cells:Array.from({length:n},()=>Array(m).fill('')),fill:{},f:en?'Lato':'Cairo',s:11,c:'#1d232b',col:'#222222',lw:.3})};
const shape_=(f)=>{const o=sel;if(o?.k!='tb')return;mark();const fill=Object.entries(o.fill).map(([k,v])=>[...k.split(',').map(Number),v]);f(o,fill);o.fill=Object.fromEntries(fill.filter(v=>v[0]>=0&&v[1]>=0).map(([r,c,v])=>[r+','+c,v]));cur={r:Math.min(cur.r,o.rh.length-1),c:Math.min(cur.c,o.cw.length-1)};show()};
const addRow=at=>shape_((o,f)=>{o.rh.splice(at,0,o.rh[Math.max(0,at-1)]);o.cells.splice(at,0,o.cw.map(()=>''));for(const v of f)if(v[0]>=at)v[0]++});
$('tra').onclick=()=>addRow(cur.r+1);
$('trd').onclick=()=>shape_((o,f)=>{if(o.rh.length<2)return;o.rh.splice(cur.r,1);o.cells.splice(cur.r,1);for(const v of f)v[0]=v[0]==cur.r?-1:v[0]-(v[0]>cur.r)});
$('tca').onclick=()=>shape_((o,f)=>{const at=cur.c+1,W=sum(o.cw);o.cw.splice(at,0,o.cw[cur.c]);const k=W/sum(o.cw);o.cw=o.cw.map(v=>v*k);o.cells.forEach(r=>r.splice(at,0,''));for(const v of f)if(v[1]>=at)v[1]++});
$('tcd').onclick=()=>shape_((o,f)=>{if(o.cw.length<2)return;o.cw.splice(cur.c,1);o.cells.forEach(r=>r.splice(cur.c,1));for(const v of f)v[1]=v[1]==cur.c?-1:v[1]-(v[1]>cur.c)});
$('tfl').onclick=()=>shape_((o,f)=>{const k=f.findIndex(v=>v[0]==cur.r&&v[1]==cur.c);k<0?f.push([cur.r,cur.c,$('tfc').value]):f.splice(k,1)});
const dup=()=>{const l=picked();if(l.length)add(...l.map(o=>{const q=cl(o);move(q,pos(o)[0]+4,pos(o)[1]+4);return q}))};
const del=()=>{const l=picked();if(!l.length)return;mark();pages[p].e=pages[p].e.filter(o=>!l.includes(o));sel=null;grp=[];show()};
$('stdp').onclick=dup;$('etd').onclick=del;$('stu').onclick=()=>travel(hist,redo);$('strd').onclick=()=>travel(redo,hist);
$('stall').onclick=()=>{const l=pages[p].e.filter(o=>o.k!='d');sel=l[0]||null;grp=l.length>1?l:[];show()};
$('stcx').onclick=()=>{const l=picked(),c=cv.getContext('2d');if(!l.length)return;const bs=l.map(o=>box(c,o)),d=pages[p].W/2-(Math.min(...bs.map(v=>v[0]))+Math.max(...bs.map(v=>v[0]+v[2])))/2;mark();for(const o of l)move(o,pos(o)[0]+d,pos(o)[1]);show()};
cv.onkeydown=ev=>{const k=ev.key,st=ev.shiftKey?5:.5,mv={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[k];
 if(mv){mark('arrow');for(const o of picked())move(o,pos(o)[0]+mv[0],pos(o)[1]+mv[1]);show()}else if(k=='Delete'||k=='Backspace')del();else if((ev.ctrlKey||ev.metaKey)&&ev.code=='KeyZ')ev.shiftKey?travel(redo,hist):travel(hist,redo);else if((ev.ctrlKey||ev.metaKey)&&ev.code=='KeyD')dup();else return;ev.preventDefault()};
const page=(e)=>{mark();const g=pages[p];pages.splice(p+1,0,{W:g.W,H:g.H,e});p++;sel=null;grp=[];show()};
$('pgn').onclick=()=>page([]);$('pgd').onclick=()=>page(pages[p].e.map(cl));
$('pgx').onclick=()=>{if(pages.length<2)return;mark();pages.splice(p,1);p=Math.min(p,pages.length-1);sel=null;grp=[];show()};
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
$('sti').onchange=ev=>{const f=ev.target.files[0];if(!f)return;const r=new FileReader();r.onload=async()=>{const img=await load(r.result);add({k:'i',img,src:r.result,x:20,y:20,w:40,h:40*img.height/img.width})};r.readAsDataURL(f);ev.target.value=''};
$('etd').onclick=()=>{pages[p].e=pages[p].e.filter(o=>o!=sel);sel=null;dirty=true;show()};
$('stpv').onclick=()=>{p=Math.max(0,p-1);sel=null;show()};$('stnx').onclick=()=>{p=Math.min(pages.length-1,p+1);sel=null;show()};$('sts').oninput=show;
let last={};
/* الاختيارات اللي بتتحفظ مع التصميم */
const SET=['stt','stp','sto','stl','stm','sty','stmo','bw','bd','bh','stk','sts','pw','ph'];
for(const i of['stt','stp','sto','stl','stm','sty','stmo','bw','bd','bh','pw','ph'])$(i).onchange=()=>{if(dirty&&!confirm('التعديلات على الاسطمبة هتتمسح. تكمّل؟')){const e=$(i);e.type=='checkbox'?e.checked=!e.checked:e.value=last[i];return}last[i]=$(i).value;build()};
for(const i of['stt','stp','stl','stm','sty','stmo','bw','bd','bh','pw','ph'])last[i]=$(i).value;
const save=(data,name,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)};
$('std').onclick=async()=>{const b=$('std');b.disabled=true;try{
 const doc=await PDFDocument.create(),cache=new Map(),k=Math.max(1,+$('stk').value|0),first=+$('sts').value,px=600/25.4;let n=first;
 for(let copy=0;copy<k;copy++)for(const g of pages){await Promise.all(g.e.filter(o=>o.f).map(o=>font(o.f)));const P=doc.addPage([g.W*MM,g.H*MM]),Y=v=>(g.H-v)*MM,m=document.createElement('canvas').getContext('2d');
  for(const o of g.e){
   if(o.k=='l')P.drawLine({start:{x:o.a*MM,y:Y(o.b)},end:{x:o.c*MM,y:Y(o.d)},thickness:o.lw*MM,color:color(o.col),dashArray:o.dash?[2*MM,1.5*MM]:undefined});
   else if(o.k=='r')P.drawRectangle({x:o.a*MM,y:Y(o.b+o.d),width:o.c*MM,height:o.d*MM,borderWidth:o.lw*MM,borderColor:color(o.col)});
   else if(o.k=='d')P.drawCircle({x:o.a*MM,y:Y(o.b),size:o.r*MM,color:color('#8a94a6')});
   else{const key=o.k=='tb'?JSON.stringify([o,n]):o.k=='i'?o.src+'|'+o.w:[o.t.replace(/\{n\}/g,n),o.f,o.s,o.c,o.b,o.al].join('|');let [x,y,w,h]=box(m,o);if(o.k=='t'||o.k=='tb'){const q=o.k=='t'?o.s/MM*.5:o.lw;x-=q;y-=q;w+=2*q;h+=2*q}
    let img=cache.get(key);if(!img){const c=document.createElement('canvas');c.width=Math.ceil(w*px);c.height=Math.ceil(h*px);const cx=c.getContext('2d');if(o.k=='i')cx.drawImage(o.img,0,0,c.width,c.height);else{cx.translate(-x*px,-y*px);o.k=='tb'?table_(cx,o,px,n):text(cx,o,px,n)}img=await doc.embedPng(c.toDataURL());cache.set(key,img)}
    P.drawImage(img,{x:x*MM,y:Y(y+h),width:w*MM,height:h*MM})}}
  if(g.e.some(o=>o.k=='t'&&o.t.includes('{n}')||o.k=='tb'&&o.cells.flat().join().includes('{n}')))n++}
 save(await doc.save(),'BoundAndCarved-'+$('stt').value+'.pdf','application/pdf')}catch(e){alert('حصل خطأ: '+e.message)}b.disabled=false};
$('stsv').onclick=()=>save(JSON.stringify({bac:'stamp',set:Object.fromEntries(SET.map(i=>[i,i=='sto'?$(i).checked:$(i).value])),fit,pages},(k,v)=>k=='img'?undefined:v),'design.json','application/json');
$('sto2').onchange=async ev=>{try{const d=JSON.parse(await ev.target.files[0].text());if(d.bac!='stamp')throw 0;for(const g of d.pages)for(const o of g.e)if(o.k=='i')o.img=await load(o.src);for(const i of SET)if(d.set&&i in d.set){const e=$(i);e.type=='checkbox'?e.checked=d.set[i]:e.value=d.set[i];last[i]=e.value}pages=d.pages;p=0;sel=null;grp=[];hist=[];redo=[];fit=d.fit??1;dirty=true;show()}catch{alert('ملف التصميم مش صالح')}ev.target.value=''};
/* «احفظ مشروع» */
(window.BACState||={}).stamp={
 get:()=>({set:Object.fromEntries(SET.map(i=>[i,i=='sto'?$(i).checked:$(i).value])),fit,p,dirty,pages:pages.map(g=>({W:g.W,H:g.H,e:g.e.map(({img,...o})=>o)}))}),
 set:async d=>{for(const g of d.pages)for(const o of g.e)if(o.k=='i')o.img=await load(o.src);for(const i of SET){if(!(i in d.set))continue;const e=$(i);e.type=='checkbox'?e.checked=d.set[i]:e.value=d.set[i];last[i]=e.value}pages=d.pages;p=d.p;sel=null;grp=[];hist=[];redo=[];fit=d.fit;dirty=d.dirty;await show()}};
/* محرر على الشاشة كلها: الأدوات على جنب (بتتسحب لوحدها) والورقة دايماً قدامك */
root.insertAdjacentHTML('beforeend',`<style>.stw .st{margin:6px 0}
.stfull{position:fixed!important;inset:0!important;z-index:99999;width:100vw!important;max-width:100vw!important;height:100dvh!important;max-height:100dvh!important;margin:0!important;box-sizing:border-box;overflow:auto!important}
.stfull .stw{display:grid;grid-template-columns:360px minmax(0,1fr);gap:12px;height:calc(100dvh - 44px)}
.stfull .stmain{position:relative;align-items:safe center!important}.stmain{position:relative}.stfull .stside{overflow:auto;min-height:0}.stfull .stmain{display:flex;flex-direction:column;align-items:center;min-height:0;overflow:hidden}
.stfull #stv{margin:0;max-width:100%;max-height:calc(100dvh - 104px)}.stfull #ett{width:100%;min-height:70px;font-size:16px}
@media(max-width:800px){.stfull .stw{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr)}.stfull .stmain{order:-1}.stfull #stv{max-height:42dvh}}</style>`);
const wrap=document.createElement('div'),side=document.createElement('div'),main=document.createElement('div');wrap.className='stw';side.className='stside';main.className='stmain';
const nav=$('stpv').parentNode,keys=document.createElement('small');
keys.textContent='اختصارات: T كلام · L خط · R برواز · G جدول · F تكبير/تصغير · Ctrl+Z تراجع · Ctrl+Y إعادة · Ctrl+C نسخ · Ctrl+V لصق · Ctrl+D تكرار · Ctrl+A تحديد الكل · Ctrl+S حفظ التصميم · PageUp وPageDown للصفحات · Esc خروج · Ctrl+B تقيل · Ctrl+Shift+< > حجم الخط · الجدول: دوس مرتين أو Enter تكتب، Tab الخانة اللي بعدها، Enter اللي تحتها، Shift+Enter سطر جديد';
side.append($('ett').parentNode,...[...root.querySelectorAll('.st')].filter(e=>e!=nav&&!e.contains($('ett'))),keys,root.querySelector('small'));
/* أزرار الإضافة والتراجع فوق، تحت خانة الكتابة على طول */
main.append(nav,cv);wrap.append(side,main);
const fb=document.createElement('button');fb.id='stfb';fb.textContent='تكبير / تصغير المحرر';nav.prepend(fb);root.prepend(wrap);
const zoom=BACZoom(cv,main,()=>{endType();show()});nav.append(zoom.bar);
BACFonts.bind($('etf'));
$('etfile').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;try{const n=await BACFonts.add(f);if(sel?.k=='t'){mark();sel.f=n}await show();$('etf').value=n}catch{alert('ملف الخط مش صالح')}ev.target.value=''};
/* كتابة على الورقة نفسها */
let box2=null;const endType=()=>{const t=box2;box2=null;t?.remove()};
const typeCell=()=>{endType();const o=sel,c=cv.getContext('2d'),g=grid_(c,o),k=cv.getBoundingClientRect().width/pages[p].W,{r,c:j}=cur,t=box2=document.createElement('textarea');
  t.value=o.cells[r][j];t.dir='auto';t.style.cssText=`position:absolute;box-sizing:border-box;z-index:2;left:${cv.offsetLeft-main.scrollLeft+(o.x+sum(o.cw.slice(0,j)))*k}px;top:${cv.offsetTop-main.scrollTop+(o.y+sum(g.h.slice(0,r)))*k}px;width:${o.cw[j]*k}px;height:${Math.max(g.h[r]*k,30)}px;min-height:0;padding:2px;resize:none;background:#fff;color:${o.c};border:2px solid #e08a00;text-align:center;font:${o.b?700:400} ${Math.max(14,o.s/MM*k)}px 'st-${o.f}'`;
  mark();t.oninput=()=>{o.cells[r][j]=t.value;show()};t.onblur=()=>{if(box2==t)endType()};
  t.onkeydown=e=>{e.stopPropagation();const n=o.cw.length,d=$('stl').value=='en'?1:-1;
   if(e.key=='Escape'){endType();cv.focus()}
   else if(e.key=='Tab'){e.preventDefault();const first=d>0?0:n-1;let col=j+(e.shiftKey?-d:d),row=r;if(col<0||col>=n){row+=e.shiftKey?-1:1;col=e.shiftKey?n-1-first:first}if(row<0)return;if(row>=o.rh.length)addRow(row);cur={r:row,c:col};show();typeCell()}
   else if(e.key=='Enter'&&!e.shiftKey){e.preventDefault();if(e.ctrlKey||e.metaKey||r+1>=o.rh.length){endType();cv.focus()}else{cur={r:r+1,c:j};show();typeCell()}}};
  main.append(t);t.focus();t.select()};
const type=()=>{endType();const o=sel,c=cv.getContext('2d'),k=cv.getBoundingClientRect().width/pages[p].W,[x,y,w,h]=box(c,o),W=Math.max(w*k+40,180),t=box2=document.createElement('textarea');
 t.value=o.t;t.dir='auto';t.style.cssText=`position:absolute;box-sizing:border-box;z-index:2;left:${cv.offsetLeft-main.scrollLeft+(x+w/2)*k-W/2}px;top:${cv.offsetTop-main.scrollTop+y*k-6}px;width:${W}px;height:${Math.max(h*k+20,44)}px;min-height:0;background:#fff;color:${o.c};border:2px solid #0a66c2;text-align:center;font:${o.b?700:400} ${Math.max(14,o.s/72*25.4*k)}px 'st-${o.f}'`;
 mark();t.oninput=()=>{o.t=t.value;$('ett').value=o.t;show()};t.onblur=endType;t.onkeydown=e=>{e.stopPropagation();if(e.key=='Escape'||(e.key=='Enter'&&(e.ctrlKey||e.metaKey))){endType();cv.focus()}};main.append(t);t.focus();t.select()};wrap.append(side,main);
$('ett').parentNode.after($('sta').closest('.st'),$('stu').closest('.st'),$('std').closest('.st'));
const host=root.closest('dialog')||root,full=on=>host.classList.toggle('stfull',on??!host.classList.contains('stfull'));
fb.onclick=()=>full();
host.addEventListener('cancel',ev=>{if(host.classList.contains('stfull')){ev.preventDefault();full(false)}});
let clip=[];
host.addEventListener('keydown',ev=>{if(ev.defaultPrevented||!root.getClientRects().length)return;const c=ev.code,mod=ev.ctrlKey||ev.metaKey,typing=ev.target.matches('textarea,input:not([type=checkbox]):not([type=file]),select');
 if(mod&&c=='KeyS')$('stsv').click();
  else if(mod&&c=='KeyB'){if(!$('etb').disabled)$('etb').click()}
  else if(mod&&ev.shiftKey&&(c=='Period'||c=='Comma')){if(!$('ets').disabled){$('ets').value=+$('ets').value+(c=='Period'?1:-1);$('ets').dispatchEvent(new Event('input'))}}
 else if(typing){if(c=='Escape'||(mod&&c=='Enter'))cv.focus();else return}
 else if(mod){if(c=='KeyZ')ev.shiftKey?travel(redo,hist):travel(hist,redo);else if(c=='KeyY')travel(redo,hist);else if(c=='KeyD')dup();else if(c=='KeyA')$('stall').click();
  else if(c=='KeyC')clip=picked().map(cl);else if(c=='KeyV'&&clip.length){clip=clip.map(o=>{const q=cl(o);move(q,pos(o)[0]+4,pos(o)[1]+4);return q});add(...clip.map(cl))}else return}
 else if(c=='Enter'&&sel?.k=='tb'&&ev.target==cv)typeCell();else if(c=='KeyT')$('sta').click();else if(c=='KeyL')$('stn').click();else if(c=='KeyR')$('str').click();else if(c=='KeyG')$('stt2').click();else if(c=='KeyF')full();else if(c=='Equal'||c=='NumpadAdd')zoom.in();else if(c=='Minus'||c=='NumpadSubtract')zoom.out();else if(c=='Digit0')zoom.reset();
 else if(c=='PageUp')$('stpv').click();else if(c=='PageDown')$('stnx').click();else if(c=='Escape'&&host.classList.contains('stfull'))full(false);else return;
 ev.preventDefault()});
build();return{show:()=>{full(true);show()}}};
