 
(()=>{
const WA=20,WL=14,GAP=28;
const P=s=>s?s.split(';').map(a=>a.trim().split(/\s+/).map(q=>q.split(',').map(Number))):[];
 
const G=(s,d='',b=0,f=(x,y)=>[x,y])=>{const t=([x,y])=>{const[a,c]=f(x,y);return[a,c-b]};return{s:P(s).map(l=>l.map(t)),d:(P(d)[0]||[]).map(t)}};
const R3=(x,y)=>[x/1.045,460+y/1.045],r3=(s,d,b=244)=>G(s,d,460+b/1.045,R3);  
const add=(g,s,d)=>({s:g.s.concat(P(s)),d:g.d.concat(P(d)[0]||[])});
const maxX=(g,y)=>Math.max(...g.s.flat().filter(p=>y==null||Math.abs(p[1]-y)<3).map(p=>p[0]));
const ext=g=>{const r=maxX(g),b=maxX(g,0),x=isFinite(b)?b:r;return add(g,`${x},0 ${Math.max(r,x)+22},0`)};  
const move=(g,dx)=>({s:g.s.map(l=>l.map(([x,y])=>[x+dx,y])),d:g.d.map(([x,y])=>[x+dx,y])});
const F={};  
const right=(ch,iso,fin=ext(iso))=>F[ch]=[iso,fin];
const dual=(ch,iso,fin,ini,med)=>F[ch]=[iso,fin,ini,med];

 
const alef=G('1406,110 1406,238','',228),hz='1420,-177 1403,-177 1397,-170 1397,-146;1378,-140 1431,-140';
const aF=G('0,-118 0,0 30,0'),small=(x,y)=>`${x+12},${y-26} ${x-6},${y-12} ${x+10},${y};${x-10},${y+2} ${x+18},${y+2}`;
right('ا',alef,aF);right('أ',add(alef,hz),add(aF,small(0,-146)));
right('إ',add(alef,small(1406,40)),add(aF,small(0,40)));
right('آ',add(alef,'1380,-140 1392,-152 1418,-140 1430,-152'),add(aF,'-24,-138 -12,-150 14,-138 26,-150'));

 
const beh=G('1162,160 1162,214 1176,228 1298,228 1312,214 1312,158','',228);
const behF=G('150,0 130,0;130,-68 130,-14 116,0 14,0 0,-14 0,-68');
const tooth=['40,-52 40,0 0,0','50,0 0,0;25,-52 25,0'];
const fam=(ch,iso,fin,x,dots,toothDots)=>dual(ch,add(iso,'',dots),add(fin,'',x),add(G(tooth[0]),'',toothDots[0]),add(G(tooth[1]),'',toothDots[1]));
fam('ب',beh,behF,'65,42','1235,44',['30,42','25,42']);
fam('ت',beh,behF,'47,-100 83,-100','1217,-103 1253,-103','',['20,-90 52,-90','7,-90 43,-90']);
F['ت'][2]=G(tooth[0],'18,-88 54,-88');F['ت'][3]=G(tooth[1],'7,-88 43,-88');
fam('ث',beh,behF,'47,-95 93,-95 70,-128','1212,-101 1258,-101 1235,-134','',['','']);
F['ث'][2]=G(tooth[0],'18,-86 54,-86 36,-116');F['ث'][3]=G(tooth[1],'7,-86 43,-86 25,-116');

 
const jeem=G('485,158 507,134 608,134 632,158 606,188 548,188 512,218 512,249 530,268 632,268','',228);
const jF=G('30,-47 52,-70 100,-70 125,-45 125,0 150,0;125,0 60,0 28,25 28,62 47,81 135,81');
const jI=G('20,-47 42,-70 100,-70 120,-50 70,0 0,0'),jM=G('130,0 0,0;20,-45 42,-66 80,-66 100,-46 55,0');
dual('ح',jeem,jF,jI,jM);
dual('ج',add(jeem,'','581,15'),add(jF,'','80,42'),add(jI,'','80,40'),add(jM,'','65,40'));
dual('خ',add(jeem,'','567,-140'),add(jF,'','75,-112'),add(jI,'','72,-112'),add(jM,'','62,-108'));

 
const dal=G('1360,377 1400,377 1434,411 1434,447 1422,459 1340,459','',459);
const thal=G('1195,390 1246,390 1275,420 1275,448 1264,459 1178,459','1209,349',459);
right('د',dal);right('ذ',thal);
const reh=G('1098,390 1098,471 1080,489 1022,489','',459),zay=G('941,386 941,471 923,489 865,489','925,354',459);
const rehF=G('96,0 68,0;68,-28 68,14 50,32 0,32');
right('ر',reh,rehF);right('ز',zay,add(rehF,'','68,-40'));
const waw=r3('357,513 430,513 449,495 449,405 430,386 385,386 366,404 366,434 381,449 449,449','',467);
right('و',waw);right('ؤ',add(waw,small(400,-112)));

 
const seen=G('621,414 621,470 636,486 690,486 711,466 711,397;711,458 800,458 817,441 817,374;763,458 763,393','',458);
const sI=G('0,0 95,0 110,-15 110,-82;65,0 65,-65;20,0 20,-60'),sM=G('130,0 0,0;110,0 110,-70;65,0 65,-65;20,0 20,-60');
dual('س',seen,ext(seen),sI,sM);
const sheen=G('358,402 358,473 374,488 424,488 443,469 443,389;443,457 535,457 552,440 552,375;501,457 501,392','492,325 473,357 512,357',457);
dual('ش',sheen,ext(sheen),add(sI,'','65,-132 46,-102 84,-102'),add(sM,'','65,-132 46,-102 84,-102'));
const sad=G('61,405 61,473 76,488 146,488 163,471 163,397;163,440 219,384 270,384 289,403 289,441 273,457 163,457','',457);
const sdI=G('22,0 22,-62;22,-17 77,-73 129,-73 148,-54 148,-17 132,0 0,0');
dual('ص',sad,ext(sad),sdI,ext(sdI));
const dad=r3('1309,192 1309,262 1325,277 1376,277 1395,258 1395,175;1395,235 1465,165 1504,165 1522,184 1522,228 1507,244 1395,244','1459,123');
const dadI=add(sdI,'','90,-112');
dual('ض',dad,ext(dad),dadI,ext(dadI));

 
const tah=r3('1124,107 1124,244;1090,244 1222,244 1240,227 1240,182 1222,165 1190,165 1124,230','',244);
const zah=r3('912,107 912,244;873,244 1005,244 1023,227 1023,182 1005,165 973,165 912,230','967,124',244);
for(const[c,g]of[['ط',tah],['ظ',zah]])dual(c,g,ext(g),g,ext(g));

 
const ain=r3('795,136 734,136 714,155 714,177 736,197 826,197;736,197 714,220 714,264 733,281 827,281','',244);
const ghain=r3('525,165 546,144 610,144 634,171 610,197 548,197 525,178 525,165;548,197 523,221 523,265 542,282 637,282','571,103',244);
const aI=G('90,-72 45,-72 25,-52 25,-20 45,0 0,0'),aM=G('120,0 0,0;60,0 25,-45 40,-62 80,-62 95,-45 60,0');
const aFi=G('60,0 25,-45 40,-62 80,-62 95,-45 60,0 120,0;60,0 30,28 30,62 49,80 125,80');
dual('ع',ain,aFi,aI,aM);
dual('غ',ghain,add(aFi,'','60,-100'),add(aI,'','55,-112'),add(aM,'','60,-100'));

 
const feh=r3('273,178 273,236 288,250 433,250;370,232 370,186 391,165 430,165 450,185 450,232 433,250 388,250 370,232','410,124',250);
const loop='28,0 10,-18 10,-66 31,-87 70,-87 90,-67 90,-18 73,0 28,0';
const fI=G(loop+';73,0 0,0'),fM=G(loop+';108,0 0,0');
dual('ف',feh,ext(feh),add(fI,'','50,-128'),add(fM,'','50,-128'));
const qaf=r3('192,175 170,154 128,154 106,175 106,221 121,236 192,236 192,175;192,175 192,266 174,283 75,283 53,262 53,190','130,113 165,113',236);
dual('ق',qaf,ext(qaf),add(fI,'','32,-126 68,-126'),add(fM,'','32,-126 68,-126'));

 
const kaf=r3('1474,337 1474,466 1456,483 1360,483 1340,463 1340,410;1424,374 1397,388 1430,408 1388,431','',483);
const kI=G('110,-135 55,-95 85,-70 85,-15 70,0 0,0');
dual('ك',kaf,ext(kaf),kI,ext(kI));
const lam=r3('1254,328 1254,497 1234,517 1180,517 1158,495 1158,424','',468);
dual('ل',lam,ext(lam),G('35,-140 35,-14 21,0 0,0'),G('50,0 0,0;25,-140 25,0'));
const meem=r3('1009,467 1009,406 1030,386 1055,386 1075,406 1075,449 1058,467 958,467 958,552;1009,449 1027,467','',467);
meem.s.pop();
const mI=G('32,0 15,-18 15,-60 35,-80 60,-80 80,-60 80,-17 63,0 32,0;63,0 0,0');
dual('م',meem,ext(meem),mI,ext(mI));
fam('ن',r3('764,418 764,491 784,511 851,511 874,489 874,400','',468),G('150,0 128,0;128,-66 128,22 105,45 41,45 22,26 22,-49'),'75,-48','820,-84','',['','']);
F['ن'][0]=r3('764,418 764,491 784,511 851,511 874,489 874,400','820,380',468);
F['ن'][2]=G(tooth[0],'36,-88');F['ن'][3]=G(tooth[1],'25,-88');

 
const heh=r3('518,468 660,468 678,450 678,428 640,388 601,388 559,430 559,468;585,407 628,440 628,468','',468);
const hF=G('100,0 70,0 29,0 15,-14 15,-40 50,-75 70,-58 70,0');
dual('ه',heh,hF,heh,G('90,0 0,0;45,0 22,-26 45,-52 68,-26 45,0;45,0 24,23 45,44 66,23 45,0'));
right('ة',G('55,0 29,0 15,-14 15,-40 50,-75 70,-58 70,-14 55,0','25,-108 61,-108'),add(hF,'','25,-108 61,-108'));

 
const yeh=r3('273,375 205,375 184,395 184,421 196,433 250,433 268,451 268,468 250,486 128,486 107,465 107,392','',486);
const yF=G('185,0 150,0 150,12 165,27 165,38 148,55 25,55 4,34 4,-20');
dual('ي',add(yeh,'','160,43 194,43'),add(yF,'','68,95 104,95'),G(tooth[0],'8,42 44,42'),G(tooth[1],'7,42 43,42'));
dual('ى',yeh,yF,G(tooth[0]),G(tooth[1]));
dual('ئ',add(yeh,small(190,-118)),add(yF,small(85,-35)),add(G(tooth[0]),small(36,-80)),add(G(tooth[1]),small(25,-80)));
F['ء']=[G('36,-52 14,-52 4,-42 4,-28 14,-20 36,-20;0,0 40,-16')];
 
const la=G('90,-140 90,-14 76,0 30,0 16,-14 16,-30 45,-60;16,-140 16,-116 82,-12');
right('ﻻ',la);right('ﻷ',add(la,small(16,-160)));right('ﻵ',add(la,'-8,-156 4,-168 30,-156 42,-168'));right('ﻹ',add(la,small(52,30)));

 
const L={},row=(b,o)=>{for(const[c,s]of Object.entries(o))L[c]=G(s,'',b)};
row(170,{A:'84,170 131,33 143,33 190,170;103,123 171,123',B:'227,33 295,33 309,46 309,77 295,93 309,109 309,143 295,163 227,163;227,26 227,170;227,93 295,93',C:'444,33 376,33 356,53 356,143 376,163 444,163',D:'478,26 478,170;478,33 549,33 569,53 569,143 549,163 478,163',E:'698,33 611,33;611,26 611,170;611,163 698,163;611,95 685,95',F:'819,33 735,33;735,26 735,170;735,99 808,99',G:'950,33 872,33 852,53 852,143 872,163 927,163 948,143 948,95 903,95'});
row(354,{H:'133,210 133,354;220,210 220,354;133,278 220,278',I:'268,210 268,354',J:'383,210 383,327 363,347 327,347 309,329 309,302',K:'431,210 431,354;515,210 431,288;459,263 519,354',L:'554,210 554,347 632,347',M:'662,354 662,214 672,214 716,326 760,214 770,214 770,354',N:'815,354 815,214 824,214 901,345 908,345 908,210'});
row(537,{O:'45,400 100,400 120,420 120,510 100,530 45,530 25,510 25,420 45,400',P:'163,393 163,537;163,400 227,400 247,420 247,458 227,478 163,478',Q:'307,400 355,400 375,420 375,510 355,530 307,530 287,510 287,420 307,400;352,530 377,562',R:'421,537 421,393;421,400 485,400 503,418 503,458 485,478 421,478;468,478 511,537',S:'626,400 562,400 547,415 547,447 560,460 617,478 626,489 626,515 610,530 540,530',T:'648,400 760,400;704,400 704,537',U:'792,393 792,516 812,536 883,520;883,393 883,537',V:'924,393 969,532 979,532 1026,393'});
row(720,{W:'251,577 282,716 290,716 323,590 331,590 363,716 371,716 400,577',X:'429,577 535,720;535,577 429,720',Y:'558,577 614,668 670,577;614,665 614,720',Z:'694,584 784,584 699,714 790,714'});
const dig=(c,s,d)=>L[c]=G(s,d,0);
'18,-137 68,-137 80,-125 80,-12 68,0 18,0 6,-12 6,-125 18,-137|8,-112 38,-137 38,0|6,-125 18,-137 68,-137 80,-125 80,-90 6,0 84,0|6,-137 68,-137 80,-125 80,-84 68,-72 80,-60 80,-12 68,0 6,0;30,-72 68,-72|70,0 70,-137 6,-42 92,-42|78,-137 8,-137 8,-76 66,-76 80,-62 80,-14 66,0 6,0|74,-137 26,-137 6,-117 6,-14 20,0 66,0 80,-14 80,-58 66,-72 6,-72|4,-137 80,-137 28,0|18,-137 66,-137 78,-125 78,-82 66,-70 18,-70 6,-82 6,-125 18,-137;18,-70 6,-58 6,-12 18,0 68,0 80,-12 80,-58 66,-70|80,-65 20,-65 6,-79 6,-123 20,-137 66,-137 80,-123 80,-20 60,0 12,0'.split('|').forEach((s,i)=>dig(''+i,s));
 
dig('٠','','20,-60');
'12,-128 24,-104 24,0|8,-128 20,-92 56,-92 70,-112;20,-92 20,0|4,-128 14,-92 34,-92 42,-112 50,-92 72,-92 80,-124;14,-92 14,0|66,-128 14,-96 58,-70 12,-30 30,0 74,0|36,-128 6,-70 6,-20 24,0 48,0 66,-20 66,-70 36,-128|10,-118 34,-128 66,-128 60,0|6,-128 42,0 78,-128|6,0 42,-128 78,0|64,-90 46,-108 18,-108 6,-94 6,-70 18,-58 64,-58 64,-108 64,0'.split('|').forEach((s,i)=>dig('١٢٣٤٥٦٧٨٩'[i],s));
dig('.','','4,-8');dig('،','12,-44 2,-32 2,-18 16,-6');dig(',','8,-10 0,16');dig('!','8,-137 8,-40','8,-8');dig(':','','4,-70 4,-8');dig('-','0,-60 46,-60');dig('/','0,0 56,-137');dig('(','30,-145 10,-120 10,-10 30,15');dig(')','0,-145 20,-120 20,-10 0,15');
dig('&','80,0 20,-90 20,-120 36,-137 56,-137 68,-122 68,-106 6,-55 6,-18 24,0 52,0 80,-45');dig('؟','60,-120 44,-137 18,-137 4,-122 4,-90 34,-68 34,-40','34,-8');L['?']={s:L['؟'].s.map(l=>l.map(([x,y])=>[64-x,y])),d:[[30,-8]]};

 
const area=p=>p.reduce((a,[x,y],i)=>{const[u,v]=p[(i+1)%p.length];return a+x*v-u*y},0);
const ccw=p=>area(p)<0?p.reverse():p;
function stroke(l,w,out){const h=w/2,n=l.length,shut=n>2&&l[0][0]==l[n-1][0]&&l[0][1]==l[n-1][1],S=[];
 for(let i=0;i+1<n;i++){const[a,b]=[l[i],l[i+1]],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L<.01)continue;const u=[dx/L,dy/L],nn=[-u[1]*h,u[0]*h];
  const q=[[a[0]+nn[0],a[1]+nn[1]],[b[0]+nn[0],b[1]+nn[1]],[b[0]-nn[0],b[1]-nn[1]],[a[0]-nn[0],a[1]-nn[1]]];
   
  if(!shut&&Math.abs(u[0])>.05&&Math.abs(u[1])>.8){const cut=(k,j,y)=>{const t=(y-q[k][1])/u[1];q[k]=[q[k][0]+u[0]*t,y]};if(i==0){cut(0,1,a[1]);cut(3,2,a[1])}if(i==n-2){cut(1,0,b[1]);cut(2,3,b[1])}}
  out.push(ccw(q));S.push({a,b,u,nn})}
 for(let i=0;i<S.length;i++){const p=S[i],q=S[(i+1)%S.length];if(i==S.length-1&&!shut)break;const c=p.u[0]*q.u[1]-p.u[1]*q.u[0];if(Math.abs(c)<.01)continue;
  const s=c>0?-1:1,v=p.b,A=[v[0]+s*p.nn[0],v[1]+s*p.nn[1]],B=[v[0]+s*q.nn[0],v[1]+s*q.nn[1]],t=((B[0]-A[0])*q.u[1]-(B[1]-A[1])*q.u[0])/c,M=[A[0]+p.u[0]*t,A[1]+p.u[1]*t];
  out.push(ccw(Math.hypot(M[0]-v[0],M[1]-v[1])<w*1.6?[v,A,M,B]:[v,A,B]))}}
const diamond=([x,y],r)=>ccw([[x,y-r],[x+r,y],[x,y+r],[x-r,y]]);
 
function union(polys){const E=[],B=polys.map(p=>{const X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]});
 polys.forEach((p,k)=>p.forEach((a,i)=>E.push({a,b:p[(i+1)%p.length],k,t:[0,1]})));
 for(const e of E){const dx=e.b[0]-e.a[0],dy=e.b[1]-e.a[1],L2=dx*dx+dy*dy;if(!L2)continue;
  for(const f of E){if(e.k==f.k)continue;const b=B[f.k];if(Math.max(e.a[0],e.b[0])<b[0]-.1||Math.min(e.a[0],e.b[0])>b[2]+.1||Math.max(e.a[1],e.b[1])<b[1]-.1||Math.min(e.a[1],e.b[1])>b[3]+.1)continue;
   const fx=f.b[0]-f.a[0],fy=f.b[1]-f.a[1],D=dx*fy-dy*fx,gx=f.a[0]-e.a[0],gy=f.a[1]-e.a[1];
   if(Math.abs(D)>1e-7){const t=(gx*fy-gy*fx)/D,u=(gx*dy-gy*dx)/D;if(t>0&&t<1&&u>-1e-6&&u<1+1e-6)e.t.push(t)}
   else if(Math.abs(gx*dy-gy*dx)<1e-6*Math.sqrt(L2))for(const q of[f.a,f.b]){const t=((q[0]-e.a[0])*dx+(q[1]-e.a[1])*dy)/L2;if(t>0&&t<1)e.t.push(t)}}}
 const inside=(x,y)=>polys.some((p,k)=>{const b=B[k];if(x<b[0]||x>b[2]||y<b[1]||y>b[3])return false;return p.every((a,i)=>{const c=p[(i+1)%p.length];return(c[0]-a[0])*(y-a[1])-(c[1]-a[1])*(x-a[0])>0})});
 const key=p=>Math.round(p[0]*20)+','+Math.round(p[1]*20),seen=new Set,next=new Map;
 for(const e of E){const t=e.t.sort((a,b)=>a-b),at=s=>[e.a[0]+(e.b[0]-e.a[0])*s,e.a[1]+(e.b[1]-e.a[1])*s];
  for(let i=0;i+1<t.length;i++){const p=at(t[i]),q=at(t[i+1]),K=key(p),J=key(q);if(K==J||seen.has(K+'>'+J))continue;
   const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,L=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=-(q[1]-p[1])/L*.03,ny=(q[0]-p[0])/L*.03;
   if(inside(mx+nx,my+ny)&&!inside(mx-nx,my-ny)){seen.add(K+'>'+J);(next.get(K)||next.set(K,[]).get(K)).push({p,q,J})}}}
 const loops=[];let open=0;for(const[K,list]of next)while(list.length){let e=list.pop();const l=[e.p];let n=0;
  while(e.J!=K&&n++<9999){l.push(e.q);const c=next.get(e.J);if(!c||!c.length){open++;break}
   const d=Math.atan2(e.q[1]-e.p[1],e.q[0]-e.p[0]);let best=0,bv=-9;c.forEach((f,i)=>{let a=Math.atan2(f.q[1]-f.p[1],f.q[0]-f.p[0])-d;a=Math.atan2(Math.sin(a),Math.cos(a));if(a>bv){bv=a;best=i}});e=c.splice(best,1)[0]}
  const s=l.filter((p,i)=>{const a=l[(i+l.length-1)%l.length],b=l[(i+1)%l.length];return Math.abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))>.3});if(s.length>2)loops.push(s)}
 loops.open=open;return loops}

 
const polysOf=(g,w)=>{const o=[];for(const l of g.s)stroke(l,w,o);for(const d of g.d)o.push(diamond(d,w*.85));return o};
const bbox=ps=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of ps)for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return[a,b,c,d]};
const isAr=c=>!!F[c],LA={'ا':'ﻻ','أ':'ﻷ','آ':'ﻵ','إ':'ﻹ'};
function shape(word){const c=[];for(let i=0;i<word.length;i++){if(word[i]=='ل'&&LA[word[i+1]])c.push(LA[word[++i]]);else c.push(word[i])}
 return c.map((x,i)=>{const prev=i>0&&F[c[i-1]].length==4&&F[x].length>1,nxt=F[x].length==4&&i+1<c.length&&F[c[i+1]].length>1;return{g:F[x][prev&&nxt?3:nxt?2:prev?1:0],join:prev}})}
 
function line(text,bold,track,missing){
 const t=text.normalize('NFC').replace(/[\u064B-\u065F\u0670\u0640]/g,'').toUpperCase(),tok=t.match(/\s+|[ء-ي]+|[0-9٠-٩]+|[A-Z]+|./g)||[];
 const rtl=/^[^A-Z]*[ء-ي]/.test(t),dir=k=>/^[ء-ي]/.test(k)&&isAr(k[0])?'r':/^[A-Z0-9٠-٩]/.test(k)?'l':'n';
 const D=tok.map(dir);D.forEach((d,i)=>{if(d!='n')return;const a=D.slice(0,i).reverse().find(x=>x!='n'),b=D.slice(i+1).find(x=>x!='n');D[i]=a&&a==b?a:rtl?'r':'l'});
 let runs=[];tok.forEach((k,i)=>{const r=runs.at(-1);if(r&&r.d==D[i])r.k.push(k);else runs.push({d:D[i],k:[k]})});
 if(rtl)runs.reverse();const vis=runs.flatMap(r=>(r.d=='r'?[...r.k].reverse():r.k).map(k=>[k,r.d]));
 let x=0,out=[];const put=(polys,adv)=>{const b=bbox(polys),dx=x-b[0];out.push(...polys.map(p=>p.map(([a,c])=>[a+dx,c])));x+=b[2]-b[0]+adv};
 for(const[k,d]of vis){
  if(/^\s/.test(k)){x+=55*k.length;continue}
  if(F[k[0]]){const g=shape(k).reverse(),ps=[];let cx=0;for(const{g:gl,join}of g){const p=polysOf(gl,WA*bold),b=bbox(p);ps.push(...p.map(q=>q.map(([a,c])=>[a-b[0]+cx,c])));cx+=b[2]-b[0]+(join?-.6:GAP+track)}put(ps,GAP+track);continue}
  const chars=d=='r'?[...k].reverse():[...k];
  for(let c of chars){if(d=='r')c={'(':')',')':'('}[c]||c;const g=L[c];if(!g){missing.add(c);continue}put(polysOf(g,(/[٠-٩،؟]/.test(c)?WA*.85:WL)*bold),GAP+track)}}
 return{loops:union(out),w:out.length?bbox(out)[2]:0}}
window.BACGeo={F,L,line,union,stroke,diamond,bbox};
})();
