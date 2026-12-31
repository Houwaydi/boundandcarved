/* مكتبة الخياطة والتجليد (الخطوة 5). بتشتغل فوق لوحة «مكتبة الخياطة» الموجودة. */
(()=>{
const $=id=>document.getElementById(id);
// g: s=خياطة، a=تجميع جسم الكتاب، c=تركيب الغلاف | h: توزيع الثقوب | d: الرسم
const M=[
{g:'s',ar:'كتيب 3 ثقوب',en:'Pamphlet, 3 holes',q:'3 hole pamphlet stitch',lv:'سهل جدا',use:'ملزمة واحدة، لحد حوالي 40 صفحة.',h:'even',n:3,fix:1,d:'one',path:[1,0,2,1],first:'out',tl:'p',
 st:['طبّق الملزمة، وعلّم 3 ثقوب على خط الطي واخرمهم.','ابدأ من جوه من ثقب النص واطلع بره.','من بره روح للثقب الأول وادخل.','من جوه عدّي ثقب النص لحد الثقب التالت واطلع.','من بره ارجع لثقب النص وادخل. خلي طرف على كل ناحية من الخيط الطويل، واعقد عقدة مربعة فوقه.'],
 er:['العقدة بره بدل جوه: لازم تبدأ من جوه.','الإبرة بتخرم الخيط القديم في ثقب النص فمابيتشدش.']},
{g:'s',ar:'كتيب 5 ثقوب',en:'Pamphlet, 5 holes',q:'5 hole pamphlet stitch',lv:'سهل',use:'ملزمة واحدة بمقاس طويل.',h:'even',n:5,fix:1,d:'one',path:[2,1,0,1,3,4,3,2],first:'out',tl:'p',
 st:['اخرم 5 ثقوب على خط الطي.','ابدأ من جوه من ثقب النص (3) واطلع.','ادخل في 2، واطلع من 1.','من بره ارجع وادخل في 2.','من جوه عدّي النص لحد 4 واطلع، وادخل في 5.','من جوه اطلع من 4، ومن بره ادخل في 3. خلي طرف على كل ناحية من الخيط الطويل، واعقد عقدة مربعة فوقه.'],
 er:['نسيان الرجوع لنفس الثقب، فيبقى فيه جزء من غير خيط.','شد الخيط لفوق بدل اتجاه الطي، فالورق يتقطع.']},
{g:'s',ar:'تدبيس من النص',en:'Saddle staple',q:'saddle stitch staple booklet',lv:'سهل جدا',use:'كتيبات قليلة الورق.',h:'even',n:2,d:'staple',tool:'دباسة طويلة الذراع، مسطرة، ضلف طي.',
 st:['رص الورق وطبّقه من النص.','افتحه على حاجة طرية.','دبّس مرتين على خط الطي من بره لجوه.','اقفل سنون الدبوس بظهر معلقة.'],er:['الدبوس بعيد عن الطي.','ورق كتير فالكتيب مايقفلش.']},
{g:'s',ar:'غرزة السلسلة (Chain / Link)',en:'Chain / link stitch',q:'link stitch bookbinding tutorial',lv:'متوسط',use:'كذا ملزمة من غير شرايط.',h:'even',n:6,d:'chain',
 st:['اخرم كل الملازم بنفس القالب.','اخيط الملزمة الأولى والتانية بإبرة رايحة جاية.','عند كل ثقب بره: عدّي الإبرة تحت غرزة الملزمة اللي تحت، وارجع ادخل نفس الثقب.','كمّل لباقي الملازم، واعقد عقدة kettle عند الطرف.'],
 er:['ادخال الإبرة في ثقب تاني غير اللي طلعت منه.','شد غير متساوي فالسلسلة تتعوج.']},
{g:'s',ar:'عقدة Kettle',en:'Kettle stitch',q:'kettle stitch bookbinding',lv:'أساسية',use:'بتربط كل ملزمة باللي تحتها عند الرأس والديل، ومعاها خياطة تانية.',h:'even',n:5,d:'kettle',
 st:['بعد ما توصل لآخر ثقب في الملزمة اطلع بره.','عدّي الإبرة تحت الغرزة اللي بين الملزمتين اللي تحتك.','مرر الخيط جوه اللفة اللي اتعملت وشد.','اطلع للملزمة اللي بعدها وادخل من أول ثقب فيها.'],
 er:['نسيان العقدة فأطراف الملازم تفتح.','شد زيادة فالرأس والديل يبقوا أقصر من النص.']},
{g:'s',ar:'قبطي',en:'Coptic',q:'coptic binding tutorial',lv:'متوسط',use:'دفاتر واسكتشات تفتح 180 درجة، كعب مكشوف.',h:'even',n:6,d:'coptic',nd:'إبرة لكل ثقب من زوج (إبرتين لكل خيط)',
 st:['جهّز الملازم وغلافين كرتون مخرومين بنفس المسافات.','اربط الغلاف الأول بالملزمة الأولى من كل ثقب.','لكل ملزمة بعدها: اطلع من الثقب، لف تحت الغرزة اللي قبلها، وارجع ادخل نفس الثقب. من جوه الإبرتين بيعدّوا على بعض، كل واحدة للثقب التاني في الزوج.','اربط الغلاف التاني مع آخر ملزمة.','اعقد طرفين كل خيط مع بعض عقدة مربعة جوه آخر ملزمة.'],
 er:['ثقوب الغلاف قريبة جدا من الحرف فالكرتون يتشرخ.','الخيط سايب فالملازم تتهز.']},
{g:'s',ar:'فرنساوي (French link)',en:'French link stitch',q:'french link stitch tutorial',lv:'متوسط',use:'كتب تتلزق وراها كعب، من غير شرايط.',h:'pairs',n:6,gap:20,d:'french',
 st:['الثقوب: ثقب kettle عند كل طرف، وأزواج في النص.','اخيط الملزمة الأولى عادي.','من التانية: اطلع من أول ثقب في الزوج، اشبك الخيط تحت غرزة الملزمة اللي تحت، وادخل التاني.','اعقد kettle عند كل طرف.'],
 er:['الأزواج مش على خط واحد بين الملازم.','الإبرة تعدي جوه خيط الملزمة اللي تحت بدل تحته.']},
{g:'s',ar:'على شرايط (Tapes)',en:'Sewing on tapes',q:'sewing on tapes bookbinding',lv:'متوسط',use:'كتب بغلاف كرتون وقراءة كتير.',h:'pairs',n:6,gap:13,d:'tapes',tool:'إبرة، خيط كتان، شرايط قماش، مخراز، ضلف طي.',
 st:['ثبّت الشرايط على الترابيزة أو إطار خياطة.','كل زوج ثقوب حوالين شريط: المسافة بينهم = عرض الشريط.','اطلع قبل الشريط، عدّي فوقه، وادخل بعده.','اعقد kettle عند الأطراف.','الأطراف الزايدة من الشرايط تتلزق على الغلاف.'],
 er:['الإبرة بتخرم الشريط.','الشرايط قصيرة: سيب 2–3 سم من كل جنب.']},
{g:'s',ar:'على حبال بارزة',en:'Sewing on raised cords',q:'sewing on raised cords',lv:'متقدم',use:'شكل الكتب القديمة ببروزات على الكعب.',h:'even',n:6,d:'cords',tool:'إبرة، خيط كتان، حبال قنب، إطار خياطة.',
 st:['شد الحبال رأسي على الإطار مكان الثقوب الوسطانية.','اطلع من الثقب، لف دورة حوالين الحبل، وارجع لنفس الثقب.','اعقد kettle عند الأطراف.','أطراف الحبال تتثبت في الكرتون.'],
 er:['الحبل مرخي على الإطار فالبروزات تطلع معوجة.']},
{g:'s',ar:'خياطة طويلة (Long stitch)',en:'Long stitch',q:'long stitch binding tutorial',lv:'سهل لمتوسط',use:'غلاف جلد أو ورق سميك من غير غرا.',h:'even',n:6,d:'long',
 st:['اقطع الغلاف وعلّم عرض الكعب بعد ضغط الملازم.','اخرم في كعب الغلاف صف ثقوب لكل ملزمة بنفس مسافات ثقوبها.','ابدأ من جوه أول ملزمة، وسيب طرف 5–7 سم.','اخيط كل ملزمة داخل كعب الغلاف مباشرة.','انقل للملزمة اللي جنبها من عند الطرف.','في الآخر شد الخيط غرزة غرزة من أول الخياطة، واعقد جوه الملزمة.'],
 er:['كعب الغلاف أضيق من الملازم.','صفوف الثقوب في الغلاف قريبة فالورق يتقطع بينها.','الإبرة بتخرم الخيط القديم في ثقب مستعمل مرتين.']},
{g:'s',ar:'غرزة العروة (Buttonhole)',en:'Buttonhole stitch binding',q:'buttonhole stitch bookbinding',lv:'متوسط',use:'غلاف لين متقطّع من كعبه شبابيك، والخيط بيلف حوالين شرايح الغلاف الباقية.',h:'even',n:6,d:'button',
 st:['اقطع من كعب الغلاف شبابيك، وسيب شريحة غلاف عند كل ثقب خياطة.','اخرم الملازم قصاد الشرايح.','من جوه الملزمة اطلع من الثقب على جنب الشريحة.','لف حوالين الشريحة وارجع ادخل نفس الثقب.','كمّل ثقب ثقب وملزمة ملزمة، واعقد جوه آخر ملزمة.'],er:['الشرايح رفيعة قوي فتتقطع من الشد.','العروات مش في نفس الاتجاه فالشكل يبقى ملخبط.']},
{g:'s',ar:'بلجيكي مخفي (Secret Belgian)',en:'Secret Belgian binding',q:'secret belgian binding tutorial',lv:'متقدم',use:'غلاف 3 قطع، يفتح مفرود. بيجمع خياطة الغلاف وتركيبه.',h:'even',n:4,d:'belgian',nd:'إبرة أو اتنين',
 st:['جهّز 3 قطع: وش، ضهر، وشريحة كعب، مغلفين.','اخرم أزواج ثقوب في الوش والضهر بس، واربطهم بخيط يعدّي من فوق وتحت شريحة الكعب. الشريحة من غير ثقوب، والخيط هو اللي ماسكها.','اخرم الملازم قصاد الخيوط الأفقية.','اخيط كل ملزمة، وكل ما تطلع من ثقب عدّي تحت الخيط الأفقي اللي من جوه شريحة الكعب وارجع ادخل.'],
 er:['الخيوط الأفقية سايبة فالغلاف يتهز.','عرض شريحة الكعب مش مناسب لسمك الملازم.']},
{g:'s',ar:'ياباني 4 ثقوب',en:'Japanese stab (yotsume toji)',q:'japanese stab binding 4 hole',lv:'سهل',use:'ورق مفرد. سيب هامش داخلي حوالي 20 مم.',h:'even',n:4,d:'stab',v:0,
 st:['رص الورق والغلاف واقمطهم بمشابك.','اخرم الرزمة كلها على بعد ثابت من حرف الكعب.','ابدأ من ثقب في النص من جوه الرزمة علشان تخبي العقدة.','عند كل ثقب لف حوالين الكعب، وعند الأطراف حوالين الرأس أو الديل كمان.','ارجع واملا الفراغات لحد نقطة البداية واعقد وخبّي الطرف.'],
 er:['الرزمة اتحركت وإنت بتخرم.','الهامش الداخلي صغير فالكلام يتبلع.']},
{g:'s',ar:'ياباني كانجشي (أركان)',en:'Noble binding (koki toji)',q:'koki toji noble binding',lv:'متوسط',use:'زي الأربعة مع حماية الأركان.',h:'even',n:4,d:'stab',v:1,
 st:['اخرم الأربع ثقوب، وزوّد ثقب عند كل ركن أقرب للحرف.','خيّط زي الأربعة.','عند كل ركن اعمل الغرز الزيادة: لحرف الكعب ولحرف الرأس أو الديل.'],er:['ثقب الركن قريب جدا من الحرف فالورق يتقطع.']},
{g:'s',ar:'ياباني ورقة القنب',en:'Hemp leaf (asa-no-ha toji)',q:'asanoha toji hemp leaf binding',lv:'متوسط',use:'زخرفي.',h:'even',n:4,d:'stab',v:2,
 st:['خيّط زي الأربعة، وزوّد 3 ثقوب صغيرة في نص المسافات بين الثقوب الأساسية وثقب عند كل ركن، وكلهم في نص المسافة لحرف الكعب.','عند كل ثقب صغير لف على حرف الكعب، واعمل غرزة مايلة للثقب الأساسي اللي على كل ناحية. الأركان زي الكانجشي مع غرزة مايلة.','اتأكد إن النقشة متماثلة على الوش والضهر.'],er:['الزوايا مش متساوية.','الخيط قصير: الزخارف بتاكل خيط أكتر.']},
{g:'s',ar:'ياباني درقة السلحفاة',en:'Tortoise shell (kikko toji)',q:'kikko toji tortoise shell binding',lv:'متقدم',use:'زخرفي، نقشة سداسية.',h:'even',n:4,d:'stab',v:3,
 st:['علّم الأربع ثقوب، وعلى جنبي كل ثقب ثقبين صغيرين أقرب لحرف الكعب.','خيّط الأساسي.','عند كل ثقب لف من الثقبين الصغيرين حوالين الحرف علشان تقفل الشكل السداسي.'],er:['الثقوب الصغيرة مش متماثلة حوالين الثقب الأساسي.']},
{g:'a',ar:'غرا (Perfect binding)',en:'Perfect binding',q:'perfect binding at home',lv:'سهل',use:'ورق مفرد أو قص ورص، زي الروايات.',d:'perfect',tool:'غرا PVA، فرشة، مكبس أو لوحين ومشابك، صنفرة، شاش (اختياري).',
 st:['سوّي الورق واقمطه بين لوحين، والكعب بارز.','صنفر الكعب علشان الغرا يمسك.','حط طبقة PVA رفيعة وسيبها تنشف، وبعدين طبقة تانية مع شاش.','سيبه تحت ضغط لحد ما ينشف.'],
 er:['طبقة غرا تخينة واحدة فالكعب يتشقق.','استعمال غرا بينشف ناشف.','فتح الكتاب قبل ما ينشف.']},
{g:'a',ar:'غرا مروحة (Double-fan)',en:'Double-fan adhesive binding',q:'double fan adhesive binding',lv:'سهل لمتوسط',use:'أقوى من الغرا العادي للورق المفرد.',d:'fan',tool:'غرا PVA، فرشة، لوحين ومشابك.',
 st:['اقمط الرزمة قريب من الكعب.','افرد الكعب على ناحية وادهن.','افرده على الناحية التانية وادهن.','سوّيه واقمطه لحد ما ينشف.'],er:['غرا كتير بينزل بين الصفحات.']},
{g:'a',ar:'تسريج الحرف (Overcasting)',en:'Overcasting / oversewing',q:'overcasting oversewing bookbinding',lv:'متوسط',use:'ورق مفرد متجمع في مجموعات تتخيط كأنها ملازم.',d:'over',tool:'إبرة، خيط رفيع، مخراز.',
 st:['قسّم الورق المفرد لمجموعات رفيعة.','اخرم ثقوب قريبة من حرف الكعب.','لف الخيط حوالين الحرف من ثقب للتاني.','اربط المجموعات ببعض أثناء الخياطة.','ممكن تدهن حرف الكعب طبقة غرا خفيفة جدا قبل التقسيم علشان الورق مايتحركش.'],er:['الثقوب بعيدة عن الحرف فالكتاب مايفتحش.','مجموعات تخينة.','قوية بس بتشد على الورق: ممكن تقطعه، خصوصا لو ضعيف.']},
{g:'c',ar:'غلاف كرتون (Case binding)',en:'Case binding',q:'case binding tutorial hardcover',lv:'متوسط',use:'بيتركب على جسم مخيط أو متلزق.',d:'case',tool:'كرتون، قماش أو ورق تغليف، ورق بطانة، شاش، غرا PVA، كتر ومسطرة.',
 st:['جهّز جسم الكتاب: خياطة أو غرا، وبطانة وشاش على الكعب.','اقطع كرتونتين وشريحة كعب. طول الكرتون = طول الصفحة + 6 مم، وألياف كل الخامات موازية للكعب.','الزقهم على القماش، وسيب مجرى مفصلة من 3 لـ6 مم بين كل كرتونة والكعب (القماش التخين عايز أوسع).','اقلب الأطراف (turn-in).','الزق ورق البطانة في الغلاف، واضغط لحد ما ينشف.'],
 er:['مجرى المفصلة ضيق فالغلاف مايفتحش.','اتجاه ألياف الكرتون غلط فيتقوّس.','لزق الكعب نفسه في الغلاف من غير قصد.']},
{g:'c',ar:'غلاف ورقي ملزوق',en:'Paperback wrap cover',q:'glue paperback cover perfect binding',lv:'سهل',use:'كتب الغرا.',d:'wrap',tool:'ورق غلاف 200–300 جم، غرا PVA، ضلف طي.',
 st:['قيس سمك الجسم وعلّم خطين الكعب على الغلاف.','اطوي الخطين قبل اللزق.','ادهن الكعب ولف الغلاف.','اضغط على الكعب، وبعد ما ينشف قص الأطراف.'],er:['الكعب المطوي أعرض أو أضيق من الجسم.','الطي عكس ألياف الورق فيتشرخ.']},
{g:'c',ar:'كعب مكشوف (Exposed spine)',en:'Exposed spine',q:'exposed spine binding',lv:'متوسط',use:'لوحين وش وضهر من غير غطا للكعب. بيتعمل مع قبطي أو شرايط.',d:'exposed',tool:'كرتونتين مغلفين، وأدوات الخياطة المختارة.',
 st:['اختار خياطة شكلها حلو (قبطي أو سلسلة أو French link).','غلّف الكرتونتين لوحدهم.','اربط الغلافين بالخياطة أو بالشرايط.','سيب الكعب ظاهر، ومن غير غرا تقيل عليه.'],er:['خيط ضعيف أو لونه بيبان متسخ بسرعة.']}
];
const GN={s:'الخياطة',a:'تجميع جسم الكتاب',c:'تركيب الغلاف'};

/* توزيع الثقوب بالمم من الرأس */
function holes(m,H,n,e,gap){
 if(!m.h)return[];
 if(m.h=='even')return[...Array(n)].map((_,i)=>n<2?H/2:e+i*(H-2*e)/(n-1));
 const k=(n-2)/2,out=[e];for(let i=1;i<=k;i++){const c=e+i*(H-2*e)/(k+1);out.push(c-gap/2,c+gap/2)}out.push(H-e);return out}
function params(){
 const m=M[+$('sm').value],H=+$('sh').value,e=+$('se').value,gap=+$('sgap').value;
 let n=Math.round(+$('sn').value);if(m.h=='pairs')n=Math.max(4,n-n%2);if(m.fix)n=m.n;n=Math.max(2,Math.min(20,n||2));
 const ys=holes(m,H,n,e,gap);
 const bad=!(H>=40&&H<=290)?'طول الكعب من 40 لـ290 مم.':!(e>=2&&2*e<H)?'بُعد أول ثقب مش مناسب لطول الكعب.':ys.some((y,i)=>i&&y-ys[i-1]<3)?'الثقوب قريبة جدا من بعض: قلل العدد أو المسافة.':'';
 return{m,H,n,e,gap,ys,bad}}

/* الرسومات: الرأس على الشمال والديل على اليمين */
const L=(x1,y1,x2,y2,x='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="currentColor" ${x}/>`;
const C=(x,y,r=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
const T=(x,y,t,a='middle',s=10)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="${a}" fill="currentColor" direction="rtl">${t}</text>`;
const TH='style="stroke:var(--thread)" stroke-width="2"';
const R=(x,y,w,h,x2='fill="none"')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="currentColor" ${x2}/>`;
/* سهم في نص كل حركة، ورقم الترتيب في دايرة */
const A=(x1,y1,x2,y2,dash)=>{const a=Math.atan2(y2-y1,x2-x1),mx=(x1+x2)/2,my=(y1+y2)/2,P=d=>`${mx-6*Math.cos(a+d)} ${my-6*Math.sin(a+d)}`;return L(x1,y1,x2,y2,TH+(dash?' stroke-dasharray="5 3"':''))+`<path d="M${P(.5)}L${mx} ${my}L${P(-.5)}" fill="none" stroke="currentColor" stroke-width="1.5"/>`};
const N=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="currentColor" stroke-width=".8"/>`+T(x,y+3,n,'middle',8);
function draw(p){
 const{m,H,ys}=p,X=y=>20+y/H*260,xs=ys.map(X);let s='',cap='',h=170;
 if(m.d=='one'){
  s+=T(150,12,'بره الملزمة')+T(150,166,'جوه الملزمة')+L(10,88,310,88,'stroke-dasharray="3 3"');
  xs.forEach((x,i)=>s+=C(x,88,4)+T(x,101,i+1));
  let side=m.first,prev;m.path.slice(1).forEach((to,i)=>{const a=m.path[i],y=side=='out'?72-i*7:108+i*7;
   s+=L(xs[a],prev??88,xs[a],y,TH)+A(xs[a],y,xs[to],y,side=='in')+N(xs[a]+(xs[to]-xs[a])*.28,y,i+1);if(!i)s+=T(xs[a],y-10,'ابدأ','middle',9);prev=y;side=side=='out'?'in':'out'});
  s+=L(xs[m.path.at(-1)],prev,xs[m.path.at(-1)],88,TH);cap='الأرقام الصغيرة على الخيط هي ترتيب المشي. المتصل بره، والمتقطع جوه.'}
 else if(m.d=='staple'){s+=L(20,85,280,85,'stroke-dasharray="4 3"');xs.forEach(x=>s+=L(x-14,85,x+14,85,TH+' stroke-width="5"'));cap='دبوسين على خط الطي.'}
 else if(m.d=='stab'){
  const hy=85,edge=150,n=xs.length,k=Math.max(0,n-2);let c=0,at=k;const seen={};
  s+=R(20,30,260,edge-30)+T(150,20,'وش الكتاب (الرأس شمال والديل يمين)')+T(150,166,'حرف الكعب');
  const wrap=i=>s+=A(xs[i],hy,xs[i],edge)+N(xs[i],edge-14,++c);
  const run=i=>{const g=Math.min(at,i),back=seen[g];seen[g]=1;s+=A(xs[at],hy,xs[i],hy)+N((xs[at]+xs[i])/2,hy+(back?11:-11),++c);at=i};
  const end=(i,x)=>s+=A(xs[i],hy,x,hy)+N((xs[i]+x)/2,hy-11,++c);
  wrap(k);for(let i=k+1;i<n;i++){run(i);wrap(i)}end(n-1,280);
  for(let i=n-2;i>=0;i--){run(i);if(i<k)wrap(i)}end(0,20);
  for(let i=1;i<=k;i++)run(i);
  xs.forEach(x=>s+=C(x,hy,3.5));s+=T(xs[k],hy-24,'ابدأ وانتهي هنا','middle',9);
  if(m.v==1||m.v==2)for(const[x,y,i]of[[X(p.e/2),20,0],[X(H-p.e/2),280,n-1]])s+=C(x,115,3)+L(x,115,x,edge,TH)+L(x,115,y,115,TH)+L(x,115,xs[i],hy,TH);
  if(m.v==2)for(let i=0;i<n-1;i++){const x=(xs[i]+xs[i+1])/2;s+=C(x,115,3)+L(x,115,x,edge,TH)+L(x,115,xs[i],hy,TH)+L(x,115,xs[i+1],hy,TH)}
  if(m.v==3)xs.forEach(x=>{for(const d of[-16,16])s+=L(x,hy,x+d,115,TH)+L(x+d,115,x+d,edge,TH)+C(x+d,115,2.5)});
  h=172;cap='امشي بالأرقام. الخط اللي بيعدي على نفس المسافة مرتين: مرة على الوش ومرة على الضهر.'+(m.v?' الغرز الزخرفية من غير أرقام: اعملها وإنت عند ثقبها.':'')}
 else if(['chain','kettle','coptic','french','tapes','cords','long','button','belgian'].includes(m.d)){
  const Y=[165,115,65],n=xs.length,pair=i=>(m.d=='french'||m.d=='tapes')&&i%2==1&&i+1<n-1;let c=0;
  Y.forEach((y,r)=>{s+=T(304,y+3,'م'+(r+1));xs.forEach(x=>s+=C(x,y,2.5))});
  if(m.d=='tapes')for(let i=1;i+1<n-1;i+=2)s+=R(xs[i]+3,35,Math.max(2,xs[i+1]-xs[i]-6),145,'fill="currentColor" fill-opacity=".12"');
  if(m.d=='button')xs.forEach(x=>s+=R(x-7,45,14,135,'fill="currentColor" fill-opacity=".12"'));
  if(m.d=='cords')xs.slice(1,-1).forEach(x=>s+=L(x,35,x,180,'stroke-width="5" opacity=".3"'));
  const loop=(x,y,r)=>{if(r)s+=`<path d="M${x-2} ${y}C${x-13} ${y+20} ${x-8} ${y+56} ${x} ${y+50}C${x+8} ${y+56} ${x+13} ${y+20} ${x+2} ${y}" fill="none" ${TH}/>`};
  Y.forEach((y,r)=>{
   const o=[...xs.keys()];if(r%2)o.reverse();
   if(m.d=='coptic'){for(let i=0;i<n;i+=2){const j=Math.min(i+1,n-1);s+=L(xs[i],y,xs[j],y,TH+' stroke-dasharray="5 3"')}xs.forEach(x=>{loop(x,y,r);s+=N(x,y-10,r+1)});return}
   o.forEach((i,j)=>{s+=N(xs[i],y-10,++c);const q=o[j+1];
    if(m.d=='chain'||m.d=='belgian'||((m.d=='kettle'||m.d=='french'||m.d=='tapes'||m.d=='cords')&&(j==n-1)))loop(xs[i],y,r);
    if(m.d=='button')s+=`<ellipse cx="${xs[i]}" cy="${y}" rx="11" ry="6" fill="none" ${TH}/>`;
    if(m.d=='cords'&&i>0&&i<n-1)s+=`<ellipse cx="${xs[i]}" cy="${y}" rx="8" ry="5" fill="none" ${TH}/>`;
    if(q==null)return;const low=Math.min(i,q);
    if(pair(low)){s+=A(xs[i],y,xs[q],y);if(m.d=='french'&&r){const mx=(xs[i]+xs[q])/2;s+=L(xs[i],y,mx,y+50,TH)+L(mx,y+50,xs[q],y,TH)}}
    else s+=A(xs[i],y,xs[q],y,m.d=='long'?j%2==1:true)});
   if(r<Y.length-1){const x=xs[o.at(-1)],side=x>150?x+12:x-12;s+=`<path d="M${x} ${y}Q${side+(side>x?8:-8)} ${y-25} ${x} ${y-50}" fill="none" ${TH}/>`}});
  s+=T(150,m.d=='coptic'?11:197,m.d=='coptic'?'إبرتين لكل زوج ثقوب، والرقم = رقم الملزمة':m.d=='long'||m.d=='button'?'ابدأ من جوه واطلع من 1':'ابدأ من 1 (ادخل من بره)','middle',9);
  if(m.d=='coptic')[25,185].forEach(y=>{s+=L(16,y,284,y,'stroke-width="5"');xs.forEach(x=>s+=L(x,y,x,y<50?65:165,TH))});
  if(m.d=='belgian')[90,140].forEach(y=>s+=L(8,y,292,y,TH));
  h=202;cap='الكعب من بره، 3 ملازم «م». المتقطع: الخيط جوه الملزمة. المتصل: باين بره. '+(m.d=='coptic'?'الغلافين هما الخطين التخان.':m.d=='long'?'غلاف الكعب نفسه مش مرسوم.':m.d=='button'?'المظلل شرايح الغلاف.':'ولو فيه ملازم أكتر كرر بنفس الترتيب.')}
 else if(m.d=='perfect'||m.d=='wrap'||m.d=='fan'){
  for(let i=0;i<9;i++){const x=95+i*14;s+=m.d=='fan'?L(x,140,x+(i-4)*5,35):L(x,35,x,140)}
  s+=L(90,35,212,35,TH+' stroke-width="7"')+T(150,20,m.d=='fan'?'الكعب مفرود: غرا على ناحية وبعدين التانية':'طبقة الغرا على الكعب');
  if(m.d=='wrap')s+=`<path d="M82 145V27H225V145" fill="none" stroke="currentColor" stroke-width="3"/>`+T(268,90,'الغلاف');
  cap='قطاع في الكتاب من الرأس. الخطوط الرأسية ورق.'}
 else if(m.d=='over'){s+=R(50,45,220,90)+L(50,55,270,55,'stroke-dasharray="4 3"');for(let x=65;x<250;x+=30)s+=C(x,55)+L(x,55,x+15,45,TH)+L(x+15,45,x+30,55,TH);s+=T(160,30,'حرف الكعب');cap='الخيط بيلف فوق الحرف من ثقب للي بعده.'}
 else{
  const open=m.d=='exposed';
  s+=R(20,45,110,90)+R(170,45,110,90)+T(75,95,'كرتون الضهر')+T(225,95,'كرتون الوش');
  if(open){s+=R(136,48,28,84,'fill="none" stroke-dasharray="3 3"');for(let y=55;y<130;y+=15)s+=L(136,y,164,y,TH);s+=T(150,160,'الكعب ظاهر')}
  else s+=R(141,45,18,90)+R(8,33,284,114,'fill="none" stroke-dasharray="5 3"')+T(150,28,'قماش التغليف + أطراف مقلوبة')+T(150,163,'كعب، وعلى جنبيه مجرى المفصلة');
  cap='الغلاف مفرود.'}
 return{svg:s,cap,h}}

async function template(){
 const p=params(),{m,H,ys}=p;if(p.bad)return alert(msg(p.bad));
 const{PDFDocument,rgb,StandardFonts}=PDFLib,d=await PDFDocument.create(),pg=d.addPage([595.28,841.89]),f=await d.embedFont(StandardFonts.Helvetica),k=72/25.4,top=(297+H)/2;
 const stab=m.d=='stab',ex=105,hx=stab?ex-12:ex; // ياباني: حرف الكعب عند ex والثقوب 12 مم لجوه
 const ln=(x1,y1,x2,y2,t=.3)=>pg.drawLine({start:{x:x1*k,y:y1*k},end:{x:x2*k,y:y2*k},thickness:t,color:rgb(0,0,0)});
 const dot=(x,y,r=.6)=>{pg.drawCircle({x:x*k,y:(top-y)*k,size:r*k,color:rgb(0,0,0)});ln(x-4,top-y,x+4,top-y)};
 ln(ex,top,ex,top-H,.6);ln(ex-15,top,ex+15,top);ln(ex-15,top-H,ex+15,top-H);
 pg.drawText('HEAD',{x:(ex-5)*k,y:(top+3)*k,size:8,font:f});pg.drawText('TAIL',{x:(ex-4)*k,y:(top-H-6)*k,size:8,font:f});
 ys.forEach((y,i)=>{dot(hx,y);pg.drawText(`${i+1}: ${y.toFixed(1)} mm`,{x:(ex+19)*k,y:(top-y-1)*k,size:8,font:f})});
 if(stab&&(m.v==1||m.v==2))for(const y of[p.e/2,H-p.e/2])dot(ex-6,y,.5);
 if(stab&&m.v==2)ys.slice(1).forEach((y,i)=>dot(ex-6,(y+ys[i])/2,.5));
 if(stab&&m.v==3)for(const y of ys)for(const o of[-6,6])if(y+o>0&&y+o<H)dot(ex-6,y+o,.4);
 ln(20,12,120,12,.8);for(const x of[20,120])ln(x,10,x,14);
 pg.drawText('100 mm - print at 100% / Actual size',{x:20*k,y:6*k,size:8,font:f});
 const a=Object.assign(document.createElement('a'),{href:URL.createObjectURL(new Blob([await d.save()],{type:'application/pdf'})),download:'sewing-holes.pdf'});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}

function show(){
 const p=params(),{m,ys}=p,S=Math.max(1,+$('ssig').value|0),fold=m.g=='s'&&m.d!='stab'&&m.d!='staple';
 $('sn').disabled=!!m.fix;$('sfields').hidden=!m.h||m.d=='staple';$('sgapl').hidden=m.h!='pairs';$('ssigl').hidden=!fold||m.tl=='p';$('stpl').hidden=$('sfields').hidden;
 const len=m.g!='s'||m.d=='staple'?'':m.d=='stab'?`${3*p.H/10}–${4*p.H/10} `+w('سم (ويزيد مع سمك الرزمة والزخرفة)'):m.tl=='p'?`${3*p.H/10} `+w('سم تقريبا'):`${p.H*(S+1)/10} `+w('سم تقريبا');
 const tool=m.tool?w(m.tool):w(m.nd||'إبرة تجليد')+w('، خيط كتان مشمّع، مخراز، ضلف طي، مسطرة، مشابك، قالب الثقوب.');
 /* #si متكرر مع خانة صورة الكعب في استوديو الغلاف، فبندوّر جوه لوحة الخياطة */
 svg.closest('dialog').querySelector('p#si').innerHTML=`<b><span class="sar">${m.ar} — </span><bdi>${m.en}</bdi></b><br>${w('المرحلة: ')}${w(GN[m.g])} · ${w('الصعوبة: ')}${w(m.lv)}<br>${w(m.use)}<br>${w('كلمة البحث: ')}<bdi>${m.q}</bdi>`;
 let dist='';
 if(m.h){if(p.bad)dist=p.bad;else dist=`${w('عدد الثقوب: ')}${ys.length}${w('. من الرأس (مم): ')}<bdi dir="ltr">${ys.map(y=>+y.toFixed(1)).join(' · ')}</bdi><br>${w('المسافات بينها (مم): ')}<bdi dir="ltr">${ys.slice(1).map((y,i)=>+(y-ys[i]).toFixed(1)).join(' · ')}</bdi>`+(m.d=='stab'?'<br>'+w('الثقوب على بعد 12 مم من حرف الكعب.'):'')}
 const g=p.bad&&m.h?null:draw(p);
 $('sv').setAttribute('viewBox',`0 0 320 ${g?g.h:10}`);$('sv').innerHTML=g?g.svg:'';$('scap').textContent=g?g.cap:'';
 $('swd').innerHTML=`<p>${dist}</p><p><b>الأدوات:</b> ${tool}${len?`<br><b>طول الخيط:</b> ${len}`:''}</p><b>الخطوات</b><ol>${m.st.map(x=>`<li>${x}</li>`).join('')}</ol><b>عيوب وأخطاء</b><ul>${m.er.map(x=>`<li>${x}</li>`).join('')}</ul>`}

/* كل جزء ثابت في عنصر لوحده علشان الترجمة (i18n.js) تلاقيه */
const w=t=>`<span>${t}</span>`,msg=t=>document.documentElement.lang=='en'&&window.BAC_EN?.[t.trim()]?window.BAC_EN[t.trim()]+(t.endsWith(' ')?' ':''):t;
const svg=$('sv'),old=$('sm');if(!svg||!old)return;
const sel=old.cloneNode(false);old.replaceWith(sel); // نسخة من غير المستمعين القدام
for(const[g,name]of Object.entries(GN)){const og=document.createElement('optgroup');og.label=name;M.forEach((m,i)=>{if(m.g==g)og.append(new Option(`${m.ar} | ${m.en}`,i))});sel.append(og)}
const box=$('sh').closest('label').parentNode,f=document.createElement('div');f.id='sfields';
const field=(id,text,val)=>{const l=document.createElement('label');l.id=id+'l';l.innerHTML=`${text} <input id="${id}" type="number" value="${val}" style="width:80px">`;return l};
for(const id of['sh','sn','se']){const l=$(id).closest('label');if(l.nextSibling?.nodeName=='BR')l.nextSibling.remove();f.append(l)}
f.append(field('sgap','مسافة الزوج / عرض الشريط مم',13),field('ssig','عدد الملازم',8));box.append(f);
svg.style.maxWidth='560px';svg.style.display='block';
if(!$('scap'))svg.insertAdjacentHTML('afterend','<small id="scap"></small>');
$('scap').after($('swd'));
const dlg=svg.closest('dialog'),oldBtn=[...dlg.querySelectorAll('button')].find(b=>['نزّل قالب الثقوب','Hole template'].includes(b.textContent));
const btn=document.createElement('button');btn.id='stpl';btn.type='button';btn.textContent='نزّل قالب الثقوب';oldBtn.replaceWith(btn);btn.onclick=()=>template().catch(x=>alert(msg('حصلت مشكلة: ')+x.message));
sel.onchange=()=>{const m=M[+sel.value];if(m.h)$('sn').value=m.n;if(m.gap)$('sgap').value=m.gap;show()};
for(const id of['sh','sn','se','sgap','ssig'])$(id).oninput=show;
sel.onchange();
})();
