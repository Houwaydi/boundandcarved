/* SINORA — الواجهة: القوايم، اللوحات، استوديو الصوت، الملاحظات، البداية، الاختصارات */
(()=>{
const{$,U,L,h,clamp,icon,toast}=S,V=S.video,A=S.audio;
const P=()=>S.P;
const btn=(text,fn,cls,title)=>h('button',{type:'button',class:cls||'',title:title||'',onclick:fn},text);
const MORE=[['عنوان كبير','Big title',{type:'text',size:.18}],['عنوان ذهبي','Gold title',{type:'text',size:.14,color:'#ffd36b'}],['شريط اسم','Name bar',{type:'text',size:.06,back:true}],['اقتباس','Quote',{type:'text',size:.08,color:'#5ef2c4'}],['تنبيه','Alert',{type:'text',size:.1,color:'#ff5d5d',back:true}],['شكرا للمشاهدة','Thanks for watching',{type:'text',size:.11}],
 ['مربع','Square',{type:'square',color:'#ffb547'}],['إطار','Frame',{type:'frame'}],['مثلث','Triangle',{type:'tri',color:'#5ef2c4'}],['نجمة','Star',{type:'star',color:'#ffd36b'}],['خط فاصل','Divider',{type:'line'}]];
let vz=1;addEventListener('wheel',e=>{if(!e.altKey||!e.target.closest('#viewer'))return;e.preventDefault();vz=Math.min(4,Math.max(.5,vz*(e.deltaY<0?1.1:1/1.1)));document.querySelector('#viewer canvas').style.transform=`scale(${vz})`},{passive:false});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||document.querySelector('#home,dialog[open]'))return;
 const p={KeyT:{type:'text',text:L('اكتب هنا','Type here'),size:.1},KeyB:{type:'square',color:'#ffb547'}}[e.code];if(p)S.addItem(p)});
const logo=()=>{const w=h('span',{class:'logo'});w.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#161a2c"/><path d="M25 8a10 10 0 0 0 0 20z" fill="#ffb547"/><path d="M23 20a10 10 0 0 1 0 20z" fill="#5ef2c4"/></svg>';return w};

/* ---- نوافذ وقوايم ---- */
function dialog(title,body,actions=[],cls=''){const d=h('dialog',{class:'sd '+cls,dir:document.documentElement.dir});const close=()=>{d.close();d.remove()};
 d.append(h('header',null,h('h3',{textContent:title}),btn('✕',close,'x',L('قفل','Close'))),h('div',{class:'body'},body),actions.length?h('footer',null,actions.map(([t,f,c])=>btn(t,()=>{if(f(close)!==false)close()},c))):null);
 d.oncancel=e=>{e.preventDefault();close()};d.onclose=()=>d.remove();document.body.append(d);d.showModal();return{d,close}}
function popup(items,x,y){closeMenu();const m=h('div',{id:'menu',dir:document.documentElement.dir});for(const it of items){if(!it){m.append(h('hr'));continue}const[text,fn,key,off]=it;m.append(h('button',{type:'button',disabled:!!off,onclick:()=>{closeMenu();fn()}},h('span',{textContent:text}),key?h('kbd',{textContent:key}):null))}
 document.body.append(m);m.style.left=clamp(document.documentElement.dir=='rtl'?x-m.offsetWidth:x,6,innerWidth-m.offsetWidth-6)+'px';m.style.top=clamp(y,6,Math.max(6,innerHeight-m.offsetHeight-6))+'px'}
const closeMenu=()=>$('#menu')?.remove();
addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,.menubtn'))closeMenu()},true);addEventListener('blur',closeMenu);
function rename(t){const i=h('input',{value:t.name,maxLength:30,placeholder:L('اسم المسار','Track name')});dialog(L('اسم المسار','Track name'),i,[[L('حفظ','Save'),()=>{S.commit();t.name=i.value.trim();S.changed()},'go']]);i.focus()}
function editText(c){const i=h('textarea',{value:c.text,rows:2});dialog(L('النص','Text'),i,[[L('حفظ','Save'),()=>{S.commit();c.text=i.value.replace(/\n/g,' ');S.changed()},'go']]);i.focus()}

/* ---- الأوامر: مصدر واحد للقوايم والاختصارات ولوحة الأوامر ---- */
const has=()=>!U.sel.size;
const C={
 new:['مشروع جديد','New project','',()=>start(true)],
 open:['فتح مشروع','Open project','Ctrl+O',()=>$('#proj').click()],
 save:['حفظ ملف المشروع','Save project file','Ctrl+S',saveFile],
 import:['استيراد ملفات','Import files','Ctrl+I',()=>$('#files').click()],
 srt:['استيراد ترجمة SRT','Import SRT subtitles','',()=>$('#srt').click()],
 srtout:['تصدير الترجمة SRT','Export SRT','',S.exportSRT],
 record:['تسجيل (مايك / كاميرا / شاشة)','Record (mic / camera / screen)','',recorder],
 export:['تصدير…','Export…','Ctrl+E',exportDialog],
 png:['حفظ لقطة PNG','Save frame PNG','',V.snapshotPNG],
 undo:['تراجع','Undo','Ctrl+Z',S.undo],redo:['إعادة','Redo','Ctrl+Y',S.redo],
 cut:['قص (نقل)','Cut','Ctrl+X',()=>{S.copy();if(U.sel.size)S.remove()}],
 copy:['نسخ','Copy','Ctrl+C',S.copy],paste:['لصق عند المؤشر','Paste at playhead','Ctrl+V',()=>S.paste()],
 dup:['تكرار','Duplicate','D',S.duplicate],
 split:['قسمة عند المؤشر','Split at playhead','S',S.split],
 del:['مسح (المكان يفضل فاضي)','Delete (keep the gap)','Del',()=>S.remove(false)],
 rdel:['مسح وترحيل اللي بعده','Ripple delete','Shift+Del',()=>S.remove(true)],
 trimin:['شيل اللي قبل المؤشر','Trim before playhead','Q',()=>S.trimTo('in')],
 trimout:['شيل اللي بعد المؤشر','Trim after playhead','W',()=>S.trimTo('out')],
 all:['حدد الكل','Select all','Ctrl+A',()=>{U.sel=new Set(P().tracks.flatMap(t=>t.lock?[]:t.clips.map(c=>c.id)));S.render()}],
 gaps:['لمّ الفراغات في المسار المختار','Close gaps on selected track','',S.closeGaps],
 rlift:['فضّي النطاق المحدد','Clear range (keep gap)','',()=>S.rangeDelete(false)],
 rripple:['شيل النطاق ولمّ','Cut range and ripple','',()=>S.rangeDelete(true)],
 in:['بداية النطاق','Range in','I',()=>{U.in=U.time;if(U.out!=null&&U.out<=U.in)U.out=null;S.render()}],
 out:['نهاية النطاق','Range out','O',()=>{U.out=U.time;if(U.in!=null&&U.in>=U.out)U.in=null;S.render()}],
 clear:['إلغاء النطاق','Clear range','X',()=>{U.in=U.out=null;S.render()}],
 marker:['علامة عند المؤشر','Add marker','M',()=>{S.commit();const i=P().markers.findIndex(m=>Math.abs(m.t-U.time)<.1);i<0?P().markers.push({t:U.time}):P().markers.splice(i,1);S.changed()}],
 vtrack:['مسار صورة جديد','New video track','',()=>S.addTrack('video')],
 atrack:['مسار صوت جديد','New audio track','',()=>S.addTrack('audio')],
 play:['تشغيل / إيقاف','Play / pause','Space',V.toggle],
 loop:['تكرار التشغيل','Loop playback','Shift+L',()=>{U.loop=!U.loop;S.render()}],
 snap:['الالتصاق','Snapping','G',()=>{U.snap=!U.snap;S.render();toast(U.snap?L('الالتصاق شغال','Snapping on'):L('الالتصاق مقفول','Snapping off'))}],
 ripple:['وضع الترحيل','Ripple mode','R',()=>{U.ripple=!U.ripple;S.render();toast(U.ripple?L('الترحيل شغال: المسح والإضافة بيحركوا اللي بعدهم.','Ripple on: edits move later clips.'):L('الترحيل مقفول: مفيش حاجة بتتحرك من مكانها.','Ripple off: nothing else moves.'))}],
 select:['أداة التحديد','Selection tool','V',()=>{U.tool='select';S.render()}],
 razor:['أداة المقص','Razor tool','C',()=>{U.tool='razor';S.render()}],
 zin:['تكبير التايملاين','Zoom in','+',()=>S.timeline.zoom(1.35)],zout:['تصغير التايملاين','Zoom out','-',()=>S.timeline.zoom(1/1.35)],
 fit:['المشروع كله على الشاشة','Fit timeline','Shift+Z',S.timeline.fit],
 notes:['الملاحظات','Notes','N',()=>drawer()],
 note:['ملاحظة عند المؤشر','Note at playhead','Shift+N',()=>addNote(U.time)],
 full:['ملء الشاشة','Fullscreen','F',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()],
 norm:['ظبط أعلى صوت (-1 dB)','Normalize peak (-1 dB)','',()=>needSel(l=>A.normalizeClip(l))],
 silence:['شيل السكوت من المقطع','Remove silences','',()=>needSel(async l=>{for(const{t,c}of l)if(c.type=='media'&&!t.lock)await A.removeSilence(t,c)})],
 cross:['انتقال متداخل مع اللي قبله','Crossfade with previous','',crossfade],
 lang:['English / عربي','عربي / English','',()=>{const d=document.documentElement;d.lang=d.lang=='en'?'ar':'en';d.dir=d.lang=='en'?'ltr':'rtl';localStorage.sinoraLang=d.lang;rebuild()}],
 keys:['قايمة الاختصارات','Keyboard shortcuts','?',shortcuts],
 find:['دوّر على أي أمر','Find any command','Ctrl+K',palette]};
const name=k=>L(C[k][0],C[k][1]),run=k=>C[k][3]();
function needSel(f){const l=S.selected();if(!l.length)return toast(L('اختار مقطع من التايملاين الأول.','Select a clip first.'));f(l)}
function crossfade(){needSel(([{t,c}])=>{const prev=t.clips.filter(k=>k!=c&&k.at+k.dur<=c.at+.05).sort((a,b)=>b.at-a.at)[0];if(!prev)return toast(L('مفيش مقطع قبله على نفس المسار.','No previous clip on this track.'));
 S.commit();const d=Math.min(1,prev.dur/2,c.dur/2),at=prev.at+prev.dur-d,list=P().tracks,i=list.indexOf(t);let n=t.type=='video'?list[i-1]:list[i+1];
 if(!n||n.type!=t.type||n.lock||S.hit(n,at,c.dur)){n=S.track(t.type);list.splice(t.type=='video'?i:i+1,0,n)}
 t.clips.splice(t.clips.indexOf(c),1);c.at=at;c.fi=d;c.anim.in='fade';n.clips.push(c);if(t.type=='audio')prev.fo=d;S.changed()})}
const items=(...ks)=>ks.map(k=>k&&[name(k),()=>run(k),C[k][2]]);
const MENUS=[['الملف','File',['new','open','save',0,'import','srt','record',0,'export','png','srtout']],['تعديل','Edit',['undo','redo',0,'cut','copy','paste','dup',0,'split','trimin','trimout','del','rdel','all']],
 ['التايملاين','Timeline',['vtrack','atrack',0,'in','out','clear','rlift','rripple',0,'gaps','marker','cross',0,'snap','ripple','fit']],['الصوت','Audio',['norm','silence',0,'record','loop']],['عرض ومساعدة','View & help',['notes','note','full',0,'find','keys','lang']]];

/* ---- الشريط العلوي وشريط الأدوات ---- */
function topbar(){const bar=$('#top');const nm=h('input',{id:'pname',value:P().name,placeholder:L('اسم المشروع','Project name'),maxLength:60,onchange:e=>{P().name=e.target.value.trim();S.autosave()}});
 bar.replaceChildren(btn([logo(),h('b',{textContent:'SINORA'})],()=>start(),'brand',L('شاشة البداية','Start screen')),h('span',{class:'mode',textContent:P().mode=='audio'?L('استوديو الصوت','Audio studio'):L('غرفة المونتاج','Edit suite')}),
  h('nav',null,MENUS.map(([a,e,ks])=>btn(L(a,e),ev=>{const r=ev.currentTarget.getBoundingClientRect();popup(items(...ks),document.documentElement.dir=='rtl'?r.right:r.left,r.bottom+4)},'menubtn'))),
  nm,h('span',{class:'sp'}),h('span',{id:'saved'}),h('button',{id:'bUndo',class:'ib',title:name('undo')+' (Ctrl+Z)',onclick:S.undo},icon('undo')),h('button',{id:'bRedo',class:'ib',title:name('redo')+' (Ctrl+Y)',onclick:S.redo},icon('redo')),
  btn(L('EN','ع'),()=>run('lang'),'ib',name('lang')),btn(L('تصدير','Export'),exportDialog,'go'));S.flush()}
function toolbar(){const tb=(k,ic,label,id)=>h('button',{type:'button',id:id||'t_'+k,class:'tool',title:name(k)+(C[k][2]?'  ('+C[k][2]+')':''),onclick:()=>run(k)},icon(ic),label?h('small',{textContent:label}):null);
 $('#tools').replaceChildren(
  h('div',{class:'grp'},tb('select','select',L('تحديد','Select')),tb('razor','razor',L('مقص','Razor'))),
  h('div',{class:'grp'},tb('split','split',L('قسمة','Split')),tb('del','trash',L('مسح','Delete')),tb('rdel','ripple',L('مسح ولمّ','Ripple'))),
  h('div',{class:'grp'},tb('snap','magnet',L('التصاق','Snap')),tb('ripple','ripple',L('ترحيل','Shift')),tb('marker','marker',L('علامة','Marker')),h('button',{type:'button',class:'tool',onclick:e=>popup(items('vtrack','atrack'),e.clientX,e.clientY-90),title:L('مسار جديد','New track')},icon('plus'),h('small',{textContent:L('مسار','Track')}))),
  h('div',{class:'transport',dir:'ltr'},h('button',{type:'button',class:'ib',title:'Home',onclick:()=>V.seek(0)},icon('start')),h('button',{type:'button',id:'playbtn',title:name('play')+' (Space)',onclick:V.toggle},icon('play')),h('button',{type:'button',class:'ib',title:'End',onclick:()=>V.seek(S.total())},icon('end')),tb('loop','loop'),h('output',{id:'clock'}),h('canvas',{id:'vu',width:110,height:22,title:'L / R'})),
  h('div',{class:'grp'},tb('zout','zout'),h('input',{id:'zoomr',type:'range',min:0,max:100,title:L('تكبير التايملاين (Ctrl + العجلة)','Timeline zoom (Ctrl + wheel)'),oninput:e=>S.timeline.zoom(1.5*Math.pow(400,e.target.value/100)/U.px)}),tb('zin','zin'),tb('fit','fit',L('الكل','Fit'))))}
function state(){const set=(id,on)=>$(id)?.classList.toggle('on',on);set('#t_select',U.tool=='select');set('#t_razor',U.tool=='razor');set('#t_snap',U.snap);set('#t_ripple',U.ripple);set('#t_loop',U.loop);
 document.body.classList.toggle('razor',U.tool=='razor');const pb=$('#playbtn');if(pb&&pb.dataset.p!=String(U.playing)){pb.dataset.p=U.playing;pb.replaceChildren(icon(U.playing?'pause':'play'))}
 if($('#bUndo')){$('#bUndo').disabled=!S.canUndo();$('#bRedo').disabled=!S.canRedo()}if($('#zoomr')&&document.activeElement!=$('#zoomr'))$('#zoomr').value=Math.log(U.px/1.5)/Math.log(400)*100;clock();
 const tip=U.tool=='razor'?L('المقص: دوس على المقطع في المكان اللي عايز تقسمه. V ترجّع التحديد.','Razor: click a clip to split it. V returns to selection.'):U.sel.size?L('اسحب المقطع لتحريكه، وطرفه لقصه، والمثلث اللي فوق للتلاشي. Del يمسح ومكانه يفضل فاضي.','Drag to move, edges to trim, top handles to fade. Del keeps the gap.'):S.total()?L('مسافة: تشغيل · S: قسمة · Ctrl+عجلة: تكبير · كليك يمين: خيارات · Ctrl+K: كل الأوامر','Space: play · S: split · Ctrl+wheel: zoom · right-click: options · Ctrl+K: all commands'):L('ابدأ بسحب ملفاتك على التايملاين أو دوس «استيراد».','Start by dropping files on the timeline, or press Import.');
 $('#hint').textContent=tip}
function clock(){const o=$('#clock');if(o)o.textContent=S.tc(U.time,true)+' / '+S.tc(S.total(),true)}

/* ---- اللوحة الجانبية: المكتبة والإضافات ---- */
let tab='files';
const PRESETS=[['وضوح الكلام','Clear voice',{fx:{hp:90,mid:4,treble:2}}],['بودكاست دافي','Warm podcast',{fx:{hp:70,bass:3,mid:2,treble:1}}],['تليفون','Telephone',{fx:{hp:400,lp:3400,mid:6}}],['راديو','Radio',{fx:{hp:300,lp:4500,mid:8}}],['جهير قوي','Bass boost',{fx:{bass:9}}],['تحت المية','Underwater',{fx:{lp:500,echo:.2}}],['صدى','Echo',{fx:{echo:.45}}],['شيل الزنّة','Cut rumble',{fx:{hp:120}}],['دخول وخروج ناعم','Soft fades',{fi:1,fo:1}]];
const LOOKS=[['أبيض وأسود','Black & white',{sat:0,contrast:1.1}],['سينمائي','Cinema',{contrast:1.2,sat:.85,light:.95}],['دافي','Warm',{sepia:.35,sat:1.25}],['بارد','Cool',{hue:12,sat:.9}],['زاهي','Vivid',{sat:1.6,contrast:1.1}],['قديم','Vintage',{sepia:.6,contrast:.9,light:1.08}],['حالم','Dreamy',{blur:1.5,light:1.15,sat:1.2}],['خلفية مغبشة','Blur',{blur:10}],['ليلي','Night',{light:.7,sat:.7,hue:20}]];
const INS=[['','بدون','None'],['fade','تلاشي','Fade'],['right','من اليمين','From right'],['left','من الشمال','From left'],['up','من فوق','From top'],['down','من تحت','From bottom'],['zoom','تكبير','Zoom'],['spin','دوران','Spin'],['pop','نطة','Pop']];
const MOVES=[['','ثابت','Still'],['kenin','اقتراب بطيء','Slow zoom in'],['kenout','ابتعاد بطيء','Slow zoom out'],['panr','تمرير','Pan'],['float','طفو','Float'],['pulse','نبض','Pulse'],['shake','اهتزاز','Shake']];
const ITEMS=[['عنوان كبير','Big title',()=>({type:'text',text:L('العنوان','Title'),size:.14})],['شريط اسم','Name bar',()=>({type:'text',text:L('الاسم','Name'),size:.07,back:true,tx:{x:0,y:.32},anim:{in:'right',out:'fade'}})],['سطر ترجمة','Subtitle',()=>({type:'text',sub:true,text:L('سطر الترجمة','Subtitle line'),size:.055,back:true,tx:{x:0,y:.38},anim:{}})],['مستطيل','Box',()=>({type:'rect',color:'#ffb547',alpha:.8})],['دايرة','Circle',()=>({type:'circle',color:'#5ef2c4',alpha:.8})],['شريط عريض','Wide bar',()=>({type:'rect',wide:true,color:'#000000',alpha:.6,tx:{x:0,y:.36}})],['خلفية ملونة','Color matte',()=>({type:'rect',color:'#24305e',size:1,tx:{x:0,y:0,s:4},anim:{}})]];
const targets=f=>needSel(l=>{const ok=l.filter(x=>!x.t.lock&&f(x));if(!ok.length)return toast(L('المحدد مش مناسب للأمر ده.','Not applicable to the selection.'))});
function applyTo(filter,change){needSel(l=>{const ok=l.filter(x=>!x.t.lock&&filter(x));if(!ok.length)return toast(L('المحدد مش مناسب للأمر ده.','Not applicable to the selection.'));S.commit();ok.forEach(x=>change(x.c));S.changed()})}
const isSound=x=>x.c.type=='media'&&S.media(x.c.m)?.type!='image',isPic=x=>x.t.type=='video';
function card(text,fn,sub){return h('button',{type:'button',class:'card2',onclick:fn},h('b',{textContent:text}),sub?h('small',{textContent:sub}):null)}
function library(){const audio=P().mode=='audio',tabs=audio?[['files','الملفات','Files'],['fx','معالجة','Process'],['tools','أدوات','Tools']]:[['files','الملفات','Files'],['add','إضافة','Add'],['fx','فلاتر','Filters'],['motion','حركات','Motion']];
 if(!tabs.some(t=>t[0]==tab))tab='files';const body=h('div',{class:'pbody'});
 if(tab=='files'){body.append(btn(L('＋ استيراد ملفات','＋ Import files'),()=>$('#files').click(),'go wide'),btn(L('● تسجيل','● Record'),recorder,'wide'));
  if(!P().media.length)body.append(h('p',{class:'dim',textContent:L('ملفاتك هتظهر هنا. اسحب أي ملف على الشاشة وهيتعرف إذا كان فيديو أو صوت أو صورة.','Your files appear here. Drop anything on the window; video, audio and images are detected.')}));
  for(const m of P().media){const used=P().tracks.some(t=>t.clips.some(c=>c.m==m.id));const it=h('div',{class:'file '+m.type+(m.url?'':' lost'),draggable:!!m.url,title:m.name},h('em',{textContent:S.typeName(m.type)}),h('span',{textContent:m.name}),h('small',{textContent:(m.type=='image'?m.w+'×'+m.h:S.tc(m.dur))+(used?' ✓':'')}),btn('＋',()=>S.addMedia(m),'add',L('ضيف عند المؤشر','Add at playhead')),
    btn('🗑',()=>{if(used)return toast(L('الملف مستخدم في التايملاين. امسح مقاطعه الأول.','The file is used on the timeline.'));P().media.splice(P().media.indexOf(m),1);S.idb('readwrite',s=>s.delete(m.id)).catch(()=>{});S.changed()},'del',L('شيل من المكتبة','Remove from library')));
   it.ondragstart=e=>{e.dataTransfer.setData('sin/media',m.id);S.timeline.drag=m};it.ondragend=()=>S.timeline.endDrop();it.ondblclick=()=>S.addMedia(m);body.append(it)}}
 else if(tab=='add'){if(!ITEMS.more){ITEMS.more=1;for(const[a,e,p]of MORE)ITEMS.push([a,e,()=>({...p,...(p.type=='text'&&{text:L(a,e)})})])}body.append(h('div',{class:'grid'},ITEMS.map(([a,e,f])=>card(L(a,e),()=>S.addItem(f())))),btn(L('استيراد ترجمة SRT','Import SRT'),()=>$('#srt').click(),'wide'))}
 else if(tab=='fx'){body.append(h('h4',{textContent:L('فلاتر الصوت (على المقاطع المحددة)','Sound filters (selected clips)')}),h('div',{class:'grid'},PRESETS.map(([a,e,p])=>card(L(a,e),()=>applyTo(isSound,c=>{if(p.fx)c.fx={...p.fx};else Object.assign(c,{fi:Math.min(p.fi,c.dur/2),fo:Math.min(p.fo,c.dur/2)})})))));
  if(!audio)body.append(h('h4',{textContent:L('ألوان الصورة','Picture looks')}),h('div',{class:'grid'},LOOKS.map(([a,e,p])=>card(L(a,e),()=>applyTo(isPic,c=>c.look={...p})))));
  body.append(btn(L('شيل كل الفلاتر من المحدد','Remove filters from selection'),()=>applyTo(()=>true,c=>{c.fx={};c.look={}}),'wide'))}
 else if(tab=='motion'){for(const[key,title,list]of[['in',L('حركة الدخول','Entrance'),INS],['out',L('حركة الخروج','Exit'),INS],['move',L('حركة مستمرة','Continuous'),MOVES]])body.append(h('h4',{textContent:title}),h('div',{class:'grid three'},list.map(([v,a,e])=>card(L(a,e),()=>applyTo(isPic,c=>c.anim[key]=v)))))}
 else body.append(h('div',{class:'grid one'},card(L('تنضيف الوش','Remove noise'),()=>applyTo(isSound,c=>c.denoise=.7),L('بيتعلم شكل الضوضاء من أهدى جزء ويطرحها','Learns the noise from the quietest part')),card(name('silence'),()=>run('silence'),L('يقص الوقفات الطويلة','Cuts long pauses')),card(name('norm'),()=>run('norm'),L('من غير تشويه','Without clipping')),
   card(L('اعكس الصوت','Reverse'),()=>applyTo(isSound,c=>{c.rev=!c.rev}),L('شغّله من الآخر للأول','Play backwards')),card(name('cross'),()=>run('cross'),L('المقطعين يذوبوا في بعض','Blend two clips')),card(name('record'),recorder,L('ينزل على المؤشر','Lands at the playhead'))));
 $('#left').replaceChildren(h('div',{class:'tabs'},tabs.map(([k,a,e])=>btn(L(a,e),()=>{tab=k;library()},k==tab?'on':''))),body)}

/* ---- لوحة الخصائص ---- */
const openSec=new Set(['time','sound','text','pos','set']);
function section(key,title,...kids){return h('details',{open:openSec.has(key),ontoggle:e=>e.target.open?openSec.add(key):openSec.delete(key)},h('summary',{textContent:title}),kids)}
function slider(label,value,min,max,step,def,apply,fmt=v=>+v.toFixed(2)){const out=h('output',{textContent:fmt(value)}),r=h('input',{type:'range',min,max,step,value});let began=false;
 r.oninput=()=>{if(!began){S.commit();began=true}apply(+r.value);out.textContent=fmt(+r.value);S.timeline.render();V.draw();A.refresh()};r.onchange=()=>{began=false;r.blur();S.changed()};
 r.ondblclick=()=>{S.commit();apply(def);S.changed()};return h('label',{class:'sl',title:L('دبل كليك يرجّع الأصلي','Double-click to reset')},h('span',{textContent:label}),r,out)}
function number(label,value,apply,min=0,step=.1){return h('label',{class:'nf'},h('span',{textContent:label}),h('input',{type:'number',min,step,value:+value.toFixed(3),dir:'ltr',onchange:e=>{const v=+e.target.value;if(isNaN(v))return;S.commit();apply(Math.max(min,v));S.changed()}}))}
function choice(label,value,list,apply){const s=h('select',{onchange:()=>{S.commit();apply(s.value);s.blur();S.changed()}},list.map(([v,a,e])=>h('option',{value:v,textContent:L(a,e)})));s.value=value;return h('label',{class:'nf'},h('span',{textContent:label}),s)}
const check=(label,value,apply)=>h('label',{class:'ck'},h('input',{type:'checkbox',checked:!!value,onchange:e=>{S.commit();apply(e.target.checked);e.target.blur();S.changed()}}),h('span',{textContent:label}));
let inspKey='';
function inspector(){const box=$('#right');if(box.contains(document.activeElement)&&document.activeElement.matches('input:not([type=checkbox]),textarea'))return;
 const sel=S.selected(),key=JSON.stringify([sel.map(x=>x.c),U.tsel,P().set,P().mode,document.documentElement.lang,P().tracks.find(t=>t.id==U.tsel)?.vol,P().tracks.find(t=>t.id==U.tsel)?.pan]);if(key==inspKey&&box.childElementCount)return;inspKey=key;
 const out=[];
 if(!sel.length){const set=P().set,audio=P().mode=='audio',t=P().tracks.find(t=>t.id==U.tsel);
  out.push(h('h3',{textContent:L('المشروع','Project')}),section('set',L('الإعدادات','Settings'),
   audio?[choice(L('معدل العينات','Sample rate'),set.sr,[[44100,'44.1 kHz','44.1 kHz'],[48000,'48 kHz','48 kHz'],[96000,'96 kHz','96 kHz']],v=>set.sr=+v),choice(L('القنوات','Channels'),set.ch,[[2,'ستريو','Stereo'],[1,'مونو','Mono']],v=>set.ch=+v)]
   :[number(L('العرض','Width'),set.w,v=>set.w=clamp(Math.round(v)&~1,64,3840),64,2),number(L('الارتفاع','Height'),set.h,v=>set.h=clamp(Math.round(v)&~1,64,3840),64,2),choice(L('فريم/ث','FPS'),set.fps,[[24,'24','24'],[25,'25','25'],[30,'30','30'],[60,'60','60']],v=>set.fps=+v)],
   choice(L('الجهارة المستهدفة','Loudness target'),set.target,TARGETS,v=>set.target=+v)));
  if(t)out.push(section('trk',L('المسار المختار','Selected track'),slider(L('المستوى','Level'),t.vol,0,2,.01,1,v=>t.vol=v,v=>Math.round(v*100)+'%'),slider(L('يمين / شمال','Pan'),t.pan,-1,1,.01,0,v=>t.pan=v),btn(L('تغيير الاسم','Rename'),()=>rename(t),'wide')));
  out.push(h('p',{class:'dim',textContent:L('اختار مقطع من التايملاين عشان تظهر خصائصه هنا.','Select a clip to edit its properties here.')}))}
 else{const{c}=sel[0],m=c.type=='media'&&S.media(c.m),many=sel.length>1,all=f=>v=>sel.forEach(x=>f(x.c,v)),sound=isSound(sel[0]),pic=isPic(sel[0]);
  out.push(h('h3',{textContent:many?L(`${sel.length} مقاطع`,`${sel.length} clips`):m?m.name:c.type=='text'?L('نص','Text'):L('شكل','Shape')}));
  if(c.type=='text')out.push(section('text',L('النص','Text'),h('label',{class:'nf'},h('input',{value:c.text,onchange:e=>{S.commit();c.text=e.target.value;S.changed()}})),slider(L('الحجم','Size'),c.size,.02,.4,.005,.1,all((c,v)=>c.size=v)),check(L('خلفية ورا النص','Text background'),c.back,v=>c.back=v),check(L('سطر ترجمة (يتصدّر SRT)','Subtitle line (SRT)'),c.sub,v=>c.sub=v)));
  if(c.type=='rect'||c.type=='circle')out.push(section('text',L('الشكل','Shape'),slider(L('الحجم','Size'),c.size,.02,1,.01,.1,all((c,v)=>c.size=v))));
  if(c.type!='media')out.push(h('label',{class:'nf'},h('span',{textContent:L('اللون','Color')}),h('input',{type:'color',value:c.color,onchange:e=>{S.commit();all((c,v)=>c.color=v)(e.target.value);S.changed()}})));
  out.push(section('time',L('التوقيت','Timing'),number(L('يبدأ عند (ث)','Start (s)'),c.at,v=>{const{t}=sel[0];c.at=S.freeAt(t,v,c.dur,new Set([c.id]))}),
   number(L('المدة (ث)','Length (s)'),c.dur,v=>{const{t}=sel[0],next=Math.min(Infinity,...t.clips.filter(k=>k!=c&&k.at>c.at).map(k=>k.at)),max=m&&m.type!='image'?(c.rev?c.in+c.dur*c.speed:m.dur-c.in)/c.speed:Infinity,d=clamp(v,.1,Math.min(max,next-c.at));if(c.rev)c.in-=(d-c.dur)*c.speed;c.dur=d},.1),
   m&&m.type!='image'?slider(L('السرعة','Speed'),c.speed,.25,4,.05,1,v=>{for(const{t,c}of sel){if(c.type!='media')continue;const span=c.dur*c.speed,next=Math.min(Infinity,...t.clips.filter(k=>k!=c&&k.at>c.at).map(k=>k.at));c.speed=v;c.dur=Math.min(span/v,next-c.at)}},v=>'×'+v.toFixed(2)):null));
  if(sound)out.push(section('sound',L('الصوت','Sound'),slider(L('المستوى','Volume'),c.gain,0,4,.01,1,all((c,v)=>c.gain=v),v=>Math.round(v*100)+'%'),slider(L('يمين / شمال','Pan'),c.pan||0,-1,1,.01,0,all((c,v)=>c.pan=v)),
   slider(L('دخول تدريجي','Fade in'),c.fi,0,Math.min(10,c.dur),.05,0,all((c,v)=>c.fi=Math.min(v,c.dur-c.fo)),v=>v.toFixed(1)+'s'),slider(L('خروج تدريجي','Fade out'),c.fo,0,Math.min(10,c.dur),.05,0,all((c,v)=>c.fo=Math.min(v,c.dur-c.fi)),v=>v.toFixed(1)+'s'),check(L('كتم المقطع','Mute clip'),c.muted,v=>sel.forEach(x=>x.c.muted=v))),
   section('eq',L('معادل المقطع','Clip EQ'),[['bass','الجهير','Bass',-15,15,0],['mid','الوسط','Mid',-12,12,0],['treble','الحدة','Treble',-15,15,0],['hp','قطع الواطي','Low cut',0,500,0],['lp','قطع العالي','High cut',1000,20000,20000],['echo','صدى','Echo',0,.8,0]].map(([k,a,e,min,max,d])=>slider(L(a,e),c.fx[k]??d,min,max,max>100?10:max<1?.05:.5,d,all((c,v)=>v==d?delete c.fx[k]:c.fx[k]=v)))),
   section('fix',L('ترميم','Restore'),slider(L('تنضيف الوش','Noise removal'),c.denoise,0,1,.1,0,all((c,v)=>c.denoise=v),v=>Math.round(v*100)+'%'),check(L('معكوس','Reversed'),c.rev,v=>sel.forEach(x=>x.c.rev=v)),btn(name('norm'),()=>run('norm'),'wide'),btn(name('silence'),()=>run('silence'),'wide')));
  if(pic)out.push(section('pos',L('المكان والحجم','Position'),slider(L('أفقي','X'),c.tx.x||0,-1,1,.005,0,all((c,v)=>c.tx.x=v)),slider(L('رأسي','Y'),c.tx.y||0,-1,1,.005,0,all((c,v)=>c.tx.y=v)),slider(L('التكبير','Scale'),c.tx.s||1,.05,4,.01,1,all((c,v)=>c.tx.s=v),v=>Math.round(v*100)+'%'),slider(L('الدوران','Rotate'),c.tx.rot||0,-180,180,1,0,all((c,v)=>c.tx.rot=v),v=>Math.round(v)+'°'),slider(L('الشفافية','Opacity'),c.alpha,0,1,.01,1,all((c,v)=>c.alpha=v),v=>Math.round(v*100)+'%'),
    check(L('املا الإطار','Fill frame'),c.tx.fill,v=>sel.forEach(x=>x.c.tx.fill=v)),check(L('اعكس أفقي','Flip'),c.tx.flip,v=>sel.forEach(x=>x.c.tx.flip=v)),btn(L('رجّع المكان الأصلي','Reset position'),()=>applyTo(isPic,c=>{c.tx={};c.alpha=1}),'wide')),
   section('col',L('الألوان','Color'),[['light','السطوع','Brightness',0,2,1],['contrast','التباين','Contrast',0,2,1],['sat','التشبع','Saturation',0,3,1],['sepia','دافي','Sepia',0,1,0],['blur','تغبيش','Blur',0,30,0],['hue','الدرجة','Hue',-180,180,0]].map(([k,a,e,min,max,d])=>slider(L(a,e),c.look[k]??d,min,max,max>10?1:.02,d,all((c,v)=>v==d?delete c.look[k]:c.look[k]=v)))),
   section('anim',L('الحركة','Motion'),choice(L('الدخول','In'),c.anim.in||'',INS,v=>sel.forEach(x=>x.c.anim.in=v)),choice(L('الخروج','Out'),c.anim.out||'',INS,v=>sel.forEach(x=>x.c.anim.out=v)),choice(L('مستمرة','Loop'),c.anim.move||'',MOVES,v=>sel.forEach(x=>x.c.anim.move=v))));
  out.push(h('div',{class:'pair'},btn(name('dup'),()=>run('dup')),btn(L('مسح','Delete'),()=>run('del'),'danger')))}
 const sc=box.scrollTop;box.replaceChildren(...out);box.scrollTop=sc}
const TARGETS=[[-14,'ستريمنج ‎-14 LUFS','Streaming -14 LUFS'],[-16,'بودكاست ‎-16 LUFS','Podcast -16 LUFS'],[-19,'بودكاست مونو ‎-19','Mono podcast -19'],[-23,'إذاعة وتلفزيون ‎-23','Broadcast -23']];

/* ---- استوديو الصوت: راسم الطيف + المعادل + الرف + المكسر ---- */
const EQP=[['مسطّح','Flat',[0,0,0,0,0,0,0,0,0,0]],['صوت بشري','Voice',[-8,-5,-1,-2,0,1,3,3,1,0]],['موسيقى','Music',[3,3,1,0,-1,0,1,2,3,3]],['جهير','Bass',[6,5,4,2,0,0,0,0,0,0]],['لمعة','Air',[0,0,0,0,0,0,1,2,4,5]],['شيل الدوشة','Less mud',[-3,-2,-1,-4,-3,0,1,1,0,0]]];
let eqCv,lufsOut,studioKey='';
const fx=f=>Math.log(f/20)/Math.log(1000),eqY=(g,H)=>H/2-g/18*(H/2-12);
function knob(label,key,min,max,step,def,fmt){const M=P().master,dial=h('div',{class:'dial',tabIndex:0,role:'slider','aria-label':label}),val=h('output');
 const show=()=>{const v=P().master[key];dial.style.setProperty('--k',(v-min)/(max-min));val.textContent=fmt(v);dial.setAttribute('aria-valuenow',v)};show();
 const set=v=>{P().master[key]=clamp(Math.round(v/step)*step,min,max);show();A.refresh()};
 dial.onpointerdown=e=>{e.preventDefault();S.commit();dial.setPointerCapture(e.pointerId);const y=e.clientY,v=P().master[key];dial.onpointermove=m=>set(v+(y-m.clientY)/(m.shiftKey?900:160)*(max-min));dial.onpointerup=()=>{dial.onpointermove=dial.onpointerup=null;S.changed()}};
 dial.ondblclick=()=>{S.commit();set(def);S.changed()};dial.onkeydown=e=>{const d={ArrowUp:1,ArrowDown:-1}[e.code];if(d){e.preventDefault();e.stopPropagation();S.commit();set(P().master[key]+d*step);S.autosave()}};
 return h('div',{class:'knob',title:L('اسحب لفوق أو تحت · دبل كليك للأصلي','Drag up/down · double-click resets')},dial,h('small',{textContent:label}),val)}
function module(title,key,...kids){const M=P().master;return h('section',{class:'mod'+(key&&!M[key]?' off':'')},h('header',null,h('b',{textContent:title}),key?h('button',{type:'button',class:'power'+(M[key]?' on':''),title:L('تشغيل / إيقاف','On / off'),onclick:()=>{S.commit();M[key]=!M[key];S.changed()}},M[key]?'ON':'OFF'):null),h('div',{class:'knobs'},kids))}
function studio(){const box=$('#studio'),M=P().master,key=JSON.stringify([M,P().tracks.map(t=>[t.id,t.name,t.vol,t.pan,t.mute,t.solo]),P().set.target,document.documentElement.lang]);if(key==studioKey&&box.childElementCount){drawEQ();return}studioKey=key;
 eqCv=h('canvas',{id:'eq',title:L('اسحب النقط لتعديل المعادل · دبل كليك يصفّر النقطة','Drag points to shape the EQ · double-click resets a band')});
 const band=e=>{const r=eqCv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;let best=0;A.BANDS.forEach((f,i)=>{if(Math.abs(fx(f)-x)<Math.abs(fx(A.BANDS[best])-x))best=i});return[best,r]};
 eqCv.onpointerdown=e=>{e.preventDefault();const[i,r]=band(e);S.commit();eqCv.setPointerCapture(e.pointerId);const move=m=>{const y=m.clientY-r.top;P().master.eq[i]=clamp(Math.round((r.height/2-y)/(r.height/2-12)*36)/2,-18,18);A.refresh();drawEQ()};move(e);eqCv.onpointermove=move;eqCv.onpointerup=()=>{eqCv.onpointermove=eqCv.onpointerup=null;S.changed()}};
 eqCv.ondblclick=e=>{const[i]=band(e);S.commit();P().master.eq[i]=0;S.changed()};
 lufsOut=h('div',{class:'lufs'},h('b',{textContent:'—'}),h('small',{textContent:'LUFS'}),h('span'));
 const measure=btn(L('قيس المشروع','Measure mix'),async()=>{if(!S.total())return toast(L('التايملاين فاضي.','The timeline is empty.'));measure.disabled=true;const{buf}=await A.mixdown(0,S.total()),r=await A.loudness(buf);measure.disabled=false;
  lufsOut.children[0].textContent=isFinite(r.lufs)?r.lufs.toFixed(1):'—';lufsOut.children[2].textContent=isFinite(r.lufs)?L('القمة ','Peak ')+r.peak.toFixed(1)+' dB · '+L('الفرق عن الهدف ','vs target ')+(r.lufs-P().set.target>0?'+':'')+(r.lufs-P().set.target).toFixed(1):L('صامت','Silent')},'wide');
 const db1=v=>(v>0?'+':'')+v.toFixed(1)+' dB';
 const mixer=h('div',{class:'mixer'},P().tracks.filter(t=>P().mode!='audio'||t.type=='audio'||t.clips.length).map((t,i)=>h('div',{class:'ch '+t.type,'data-id':t.id},h('b',{textContent:t.name||(t.type=='audio'?'A':'V')+(i+1),title:t.name}),
   h('input',{class:'pan',type:'range',min:-1,max:1,step:.05,value:t.pan,title:L('يمين / شمال','Pan'),oninput:e=>{t.pan=+e.target.value;A.refresh()},onpointerdown:()=>S.commit(),onchange:S.changed}),
   h('div',{class:'fad'},h('i',{class:'vm'}),h('input',{class:'fader',type:'range',min:0,max:2,step:.01,value:t.vol,title:L('المستوى','Level'),oninput:e=>{t.vol=+e.target.value;e.target.closest('.ch').querySelector('output').textContent=Math.round(t.vol*100)+'%';A.refresh()},onpointerdown:()=>S.commit(),onchange:S.changed})),
   h('output',{textContent:Math.round(t.vol*100)+'%'}),h('div',{class:'ms'},h('button',{type:'button',class:t.mute?'on m':'m',onclick:()=>{S.commit();t.mute=!t.mute;S.changed()}},'M'),h('button',{type:'button',class:t.solo?'on s':'s',onclick:()=>{S.commit();t.solo=!t.solo;S.changed()}},'S')))));
 box.replaceChildren(h('div',{class:'eqbox'},h('div',{class:'eqhead'},h('b',{textContent:L('الطيف والمعادل — الماستر','Spectrum & master EQ')}),EQP.map(([a,e,v])=>btn(L(a,e),()=>{S.commit();P().master.eq=[...v];S.changed()},String(v)==String(M.eq)?'chip on':'chip'))),eqCv),
  h('div',{class:'desk'},mixer,h('div',{class:'rack'},module(L('ضاغط','Compressor'),'comp',knob(L('العتبة','Thresh'),'thr',-48,0,1,-18,v=>v+' dB'),knob(L('النسبة','Ratio'),'ratio',1,20,.5,3,v=>v+':1'),knob(L('الهجوم','Attack'),'att',1,100,1,10,v=>v+' ms'),knob(L('الإفلات','Release'),'rel',20,1000,10,200,v=>v+' ms'),knob(L('تعويض','Makeup'),'makeup',0,18,.5,0,db1)),
   module(L('محدد القمة','Limiter'),'lim',knob(L('السقف','Ceiling'),'ceil',-12,0,.5,-1,db1)),
   module(L('الغرفة','Reverb'),'',knob(L('الكمية','Amount'),'rev',0,1,.02,0,v=>Math.round(v*100)+'%'),knob(L('الحجم','Size'),'room',.4,4,.2,1.6,v=>v.toFixed(1)+' s')),
   module(L('الخرج','Output'),'',knob(L('المستوى','Gain'),'gain',-24,12,.5,0,db1),h('label',{class:'hum'},h('small',{textContent:L('شيل زنّة الكهربا','Mains hum')}),(()=>{const s=h('select',{onchange:()=>{S.commit();P().master.hum=+s.value;s.blur();S.changed()}},h('option',{value:0,textContent:L('مقفول','Off')}),h('option',{value:50,textContent:'50 Hz'}),h('option',{value:60,textContent:'60 Hz'}));s.value=M.hum;return s})())),
   h('section',{class:'mod'},h('header',null,h('b',{textContent:L('عداد الجهارة','Loudness')})),lufsOut,measure))));
 drawEQ()}
let spec;
function drawEQ(){const c=eqCv;if(!c||!c.isConnected||!c.clientWidth)return;const r=devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;if(c.width!=(W*r|0)){c.width=W*r;c.height=H*r}const g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,W,H);
 const css=getComputedStyle(document.body),acc=css.getPropertyValue('--acc'),dim=css.getPropertyValue('--line');g.direction='ltr';g.font='10px ui-monospace,monospace';
 g.strokeStyle=dim;g.fillStyle='#8a93a8';g.lineWidth=1;for(const d of[-12,-6,0,6,12]){g.beginPath();g.moveTo(0,eqY(d,H));g.lineTo(W,eqY(d,H));g.stroke();g.fillText((d>0?'+':'')+d,3,eqY(d,H)-2)}
 const an=A.spectrum;if(an&&U.playing){spec||=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(spec);g.fillStyle=acc;g.globalAlpha=.3;const nyq=A.ctx.sampleRate/2;for(let x=0;x<W;x+=3){const f=20*Math.pow(1000,x/W),v=spec[Math.min(spec.length-1,f/nyq*spec.length|0)]/255;g.fillRect(x,H-v*H,2,v*H)}g.globalAlpha=1}
 const pts=A.BANDS.map((f,i)=>[fx(f)*W,eqY(P().master.eq[i],H)]);g.strokeStyle=acc;g.lineWidth=2.5;g.beginPath();g.moveTo(0,pts[0][1]);let px=0,py=pts[0][1];for(const[x,y]of[...pts,[W,pts[9][1]]]){g.bezierCurveTo((px+x)/2,py,(px+x)/2,y,x,y);px=x;py=y}g.stroke();
 pts.forEach(([x,y],i)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,y,6,0,7);g.fill();g.fillStyle='#8a93a8';const f=A.BANDS[i];g.fillText(f<1000?f:f/1000+'k',x-8,H-4)})}
/* عدادات مستوى الصوت */
const peakOf=an=>{if(!an||!U.playing)return 0;const d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);let p=0;for(const v of d)p=Math.max(p,Math.abs(v));return p};
function meters(){const vu=$('#vu');if(vu){const g=vu.getContext('2d');g.clearRect(0,0,110,22);A.meters().forEach((an,i)=>{const p=peakOf(an),db=20*Math.log10(p+1e-6),w=clamp((db+54)/54,0,1)*110;g.fillStyle='#ffffff14';g.fillRect(0,i*12,110,9);g.fillStyle=db>-1?'#ff5470':db>-9?'#ffd166':'#5ef2c4';g.fillRect(0,i*12,w,9)})}
 if($('#studio').offsetParent){drawEQ();for(const ch of document.querySelectorAll('.mixer .ch'))ch.querySelector('.vm').style.setProperty('--p',Math.min(1,peakOf(A.stripMeter(ch.dataset.id))))}
 clock()}
V.onTime(meters);

/* ---- درج الملاحظات ---- */
function addNote(t){P().notes.unshift({id:S.uid(),text:'',t:t??null,done:false});S.changed();drawer(true);notesList();$('#notes textarea')?.focus()}
function notesList(){const box=$('#notes .list');if(!box||box.contains(document.activeElement))return;const n=P().notes;
 box.replaceChildren(...(n.length?n.map(x=>h('div',{class:'note'+(x.done?' done':'')},h('header',null,h('input',{type:'checkbox',checked:x.done,title:L('خلصت','Done'),onchange:e=>{x.done=e.target.checked;e.target.blur();S.changed()}}),x.t!=null?btn('⏱ '+S.tc(x.t,true),()=>V.seek(x.t),'chip',L('روح للمكان ده','Jump there')):btn(L('اربط بالمؤشر','Pin to playhead'),()=>{x.t=U.time;S.changed()},'chip'),h('span',{class:'sp'}),btn('✕',()=>{n.splice(n.indexOf(x),1);S.changed()},'x',L('مسح الملاحظة','Delete note'))),
  h('textarea',{value:x.text,rows:3,dir:'auto',placeholder:L('اكتب ملاحظتك…','Write a note…'),oninput:e=>{x.text=e.target.value;S.autosave()}}))):[h('p',{class:'dim',textContent:L('لسه مفيش ملاحظات. اكتب أفكارك ومهامك هنا، وبتتحفظ مع المشروع.','No notes yet. They are saved with the project.')})]))}
function drawer(open){const d=$('#notes'),on=open??!d.classList.contains('open');d.classList.toggle('open',on);if(on)notesList()}
function buildDrawer(){const d=$('#notes'),grip=h('button',{type:'button',class:'grip',title:L('اسحبني أو دوس (N)','Drag or click (N)')},icon('note'),h('span',{textContent:L('النوتة','Notes')}));
 grip.onpointerdown=e=>{e.preventDefault();grip.setPointerCapture(e.pointerId);const x=e.clientX,was=d.classList.contains('open'),rtl=document.documentElement.dir=='rtl';let moved=false;
  grip.onpointermove=m=>{if(Math.abs(m.clientX-x)<5&&!moved)return;moved=true;const w=clamp(rtl?m.clientX:innerWidth-m.clientX,0,Math.min(560,innerWidth-50));d.classList.add('open','sizing');d.style.setProperty('--nw',Math.max(w,120)+'px');d.dataset.w=w;notesList()};
  grip.onpointerup=()=>{grip.onpointermove=grip.onpointerup=null;d.classList.remove('sizing');if(!moved)return drawer(!was);if(+d.dataset.w<140){drawer(false);d.style.removeProperty('--nw')}else{d.style.setProperty('--nw',Math.max(240,+d.dataset.w)+'px')}}};
 const exp=()=>{const t=P().notes.map(n=>(n.done?'[x] ':'[ ] ')+(n.t!=null?'('+S.tc(n.t,true)+') ':'')+n.text).join('\r\n\r\n');if(!t)return toast(L('مفيش ملاحظات.','No notes.'));S.download(new Blob(['\ufeff'+t]),S.fname()+'-notes.txt')};
 d.replaceChildren(grip,h('div',{class:'sheet'},h('header',null,h('h3',{textContent:L('النوتة','Notes')}),btn('✕',()=>drawer(false),'x')),h('div',{class:'pair'},btn(L('＋ ملاحظة','＋ Note'),()=>addNote(null),'go'),btn(L('＋ عند المؤشر','＋ At playhead'),()=>addNote(U.time))),h('div',{class:'list'}),btn(L('تنزيل كملف نصي','Download as text'),exp,'wide')));notesList()}

/* ---- الحفظ والتصدير والتسجيل ---- */
const PACK='SINPACK1';
function saveFile(){S.flush();const files=P().media.filter(m=>m.file),lost=P().media.length-files.length;
 const head=new TextEncoder().encode(JSON.stringify({project:S.serialize(),files:files.map(m=>({id:m.id,name:m.file.name,type:m.file.type,size:m.file.size}))}));
 if(lost)toast(L('تنبيه: فيه ملفات ناقصة مش هتدخل في الحزمة: ','Missing files not included: ')+lost);
 window.BACLock.save(new Blob([PACK,new Uint32Array([head.length]),head,...files.map(m=>m.file)]),S.fname()+'.sinora')}
async function unpack(b){const dec=new TextDecoder();if(dec.decode(b.subarray(0,8))!=PACK)return dec.decode(b);
 const n=new DataView(b.buffer,b.byteOffset+8,4).getUint32(0,true),m=JSON.parse(dec.decode(b.subarray(12,12+n)));let at=12+n;
 for(const f of m.files){const file=new File([b.slice(at,at+=f.size)],f.name,{type:f.type});await S.idb('readwrite',s=>s.put(file,f.id))}
 return m.project}
async function openFile(f){try{const b=await window.BACLock.open(f);if(!b)return;const p=S.migrate(JSON.parse(await unpack(b)));V.pause();V.reset();S.load(p);rebuild();S.autosave();$('#home')?.remove();setTimeout(S.timeline.fit,60);
 setTimeout(()=>toast(P().media.some(m=>!m.url)?L('اتفتح. استورد نفس الملفات عشان ترتبط.','Opened. Import the same files to relink.'):L('المشروع اتفتح.','Project opened.')),500)}catch{toast(L('ملف المشروع تالف أو مش بتاع SINORA.','Damaged or not a SINORA project.'))}}
function exportDialog(){const audio=P().mode=='audio',ranged=U.in!=null&&U.out>U.in,set=P().set;let kind=audio?'wav':'video';
 const range=h('input',{type:'checkbox',checked:ranged,disabled:!ranged}),norm=h('input',{type:'checkbox',checked:audio}),bits=h('select',null,h('option',{value:16,textContent:'16-bit'}),h('option',{value:24,textContent:'24-bit'})),q=h('select',null,[[20,'أعلى جودة','Maximum'],[12,'عالية','High'],[6,'متوسطة','Medium'],[2.5,'ملف صغير','Small']].map(([v,a,e])=>h('option',{value:v,textContent:L(a,e)})));bits.value=set.bits;q.value=set.q;
 const sel=a=>h('select',null,a.map(([v,t])=>h('option',{value:v,textContent:t}))),row=(t,el)=>h('label',{class:'nf'},h('span',{textContent:t}),el);
 const fmt=sel(V.formats().map(t=>[t[1],t[0].toUpperCase()+' · '+(t[1].split('=')[1]||'auto').split(/[.,]/)[0]])),size=sel([[0,L('مقاس المشروع','Project size')],[720,'720p'],[480,'480p']]),rate=sel([[0,L('زي المشروع','Project fps')],[24,'24 fps']]),hear=h('input',{type:'checkbox'}),img=sel([['png','PNG'],['jpg','JPG'],['webp','WebP']]);
 const weak=h('input',{type:'checkbox',onchange:()=>{size.value=weak.checked?480:0;rate.value=weak.checked?24:0;q.value=weak.checked?6:set.q}});
 const ibox=h('div',null,row(L('صيغة الصورة','Image format'),img),h('p',{class:'dim',textContent:L('الكادر اللي عند المؤشر.','The frame at the playhead.')}));
 const vbox=h('div',null,row(L('الصيغة','Format'),fmt),row(L('المقاس','Size'),size),row('FPS',rate),h('label',{class:'ck'},weak,h('span',{textContent:L('جهازي ضعيف','My device is slow')})),h('label',{class:'ck'},hear,h('span',{textContent:L('أسمع الصوت وهو بيصدّر','Play sound while exporting')})),h('label',{class:'nf'},h('span',{textContent:L('الجودة','Quality')}),q),h('p',{class:'dim',textContent:`${set.w}×${set.h} · ${set.fps} fps. `+L('الفيديو بيتسجل بزمن المشروع، سيب التبويب مفتوح قدامك.','Video records in real time; keep this tab visible.')})),
  abox=h('div',null,h('label',{class:'nf'},h('span',{textContent:L('العمق','Bit depth')}),bits),h('label',{class:'ck'},norm,h('span',{textContent:L(`ظبط الجهارة على ${set.target} LUFS`,`Normalize to ${set.target} LUFS`)})),h('label',{class:'ck'},range,h('span',{textContent:L('النطاق المحدد بس (I / O)','Selected range only (I / O)')})));
 const tabs=h('div',{class:'tabs'}),pick=k=>{kind=k;vbox.hidden=!['video','mp4','gif'].includes(k);fmt.parentElement.hidden=k!='video';abox.hidden=k!='wav';ibox.hidden=k!='image';[...tabs.children].forEach(b=>b.classList.toggle('on',b.dataset.k==k))};
 for(const[k,t]of[['video',L('فيديو','Video')],['wav',L('صوت WAV','Audio WAV')],['image',L('صورة','Image')],['mp4','MP4'],['gif','GIF']]){if(audio&&k=='video')continue;const b=btn(t,()=>pick(k));b.dataset.k=k;tabs.append(b)}
 dialog(L('تصدير','Export'),[tabs,vbox,abox,ibox],[[L('صدّر دلوقتي','Export now'),()=>{set.q=+q.value;set.bits=+bits.value;S.autosave();if(kind=='wav')A.exportWav({range:range.checked,normalize:norm.checked,bits:+bits.value});else if(kind=='mp4'||kind=='gif')encodeRun(kind,{q:+q.value,height:+size.value,rate:+rate.value});else if(kind=='image')V.snapshotPNG(img.value);else setTimeout(()=>exportRun({fmt:fmt.value,height:+size.value,rate:+rate.value,hear:hear.checked}),50)},'go']]);pick(kind)}
async function encodeRun(kind,o){if(!S.total())return toast(L('التايملاين فاضي.','The timeline is empty.'));V.pause();let off=false;const at=U.time,bar=h('progress',{max:1,value:0}),w=dialog(L('بيتصدّر…','Exporting…'),[bar],[[L('إلغاء','Cancel'),()=>{off=true},'danger']]);
 w.d.querySelector('.x').onclick=w.d.oncancel=()=>{off=true;w.close()};
 try{const b=await S.encode[kind](o,p=>bar.value=p,()=>off);if(b)S.download(b,S.fname()+'.'+kind)}catch(e){console.error(e);toast(L('متصفحك ما قدرش يعمل الصيغة دي، جرّب «فيديو».','Your browser could not make this format; try “Video”.'))}U.time=at;w.close();V.draw()}
function exportRun(o){const bar=h('progress',{max:1,value:0}),pct=h('b');const w=dialog(L('بيتصدّر الفيديو…','Exporting video…'),[bar,pct,h('p',{class:'dim',textContent:L('متقفلش التبويب ومتغيرهوش لحد ما يخلص.','Keep this tab visible until it finishes.')})],[[L('إلغاء','Cancel'),()=>V.cancelExport(),'danger']]);
 w.d.querySelector('.x').onclick=()=>V.cancelExport();w.d.oncancel=e=>{e.preventDefault();V.cancelExport()};
 const t=setInterval(()=>{const p=S.total()?U.time/S.total():0;bar.value=p;pct.textContent=Math.round(p*100)+'%'},200);V.exportVideo({...o,q:P().set.q,done:()=>{clearInterval(t);w.close()}}).then(()=>{if(!V.exporting){clearInterval(t);w.close()}})}
function recorder(){V.pause();let rec=null,streams=[],timer,extra;
 const md=navigator.mediaDevices,note=h('p',{class:'dim',textContent:L('اختار هتسجل إيه. التسجيل بينزل على التايملاين عند المؤشر.','Choose what to record; it lands at the playhead.')}),view=h('video',{muted:true,autoplay:true,playsInline:true});
 const pick=kind=>{const s=h('select',null,h('option',{value:'',textContent:L('الافتراضي','Default')}));md?.enumerateDevices().then(a=>a.filter(x=>x.kind==kind&&x.deviceId).forEach((x,i)=>s.append(h('option',{value:x.deviceId,textContent:x.label||kind+' '+(i+1)}))));return s};
 const mic=pick('audioinput'),cam=pick('videoinput'),id=s=>s.value?{deviceId:{exact:s.value}}:true;
 const stopAll=()=>{clearInterval(timer);streams.forEach(s=>s.getTracks().forEach(t=>t.stop()));streams=[];extra?.close();extra=null};
 async function go(kind){if(rec||streams.length)return;try{let s;
   if(kind=='screen'){s=await md.getDisplayMedia({video:true,audio:true});streams.push(s);const m=await md.getUserMedia({audio:id(mic)}).catch(()=>null);
    if(m){streams.push(m);if(!s.getAudioTracks().length)s=new MediaStream([...s.getVideoTracks(),...m.getAudioTracks()]);else{extra=new AudioContext();const o=extra.createMediaStreamDestination();for(const a of[s,m])extra.createMediaStreamSource(a).connect(o);s=new MediaStream([...s.getVideoTracks(),...o.stream.getAudioTracks()])}}}
   else{s=await md.getUserMedia({audio:kind=='mic'?{...(mic.value?{deviceId:{exact:mic.value}}:{}),echoCancellation:false,noiseSuppression:false,autoGainControl:false}:id(mic),video:kind=='cam'&&id(cam)});streams.push(s)}
   view.srcObject=s;const data=[],began=Date.now(),at=U.time;rec=new MediaRecorder(s);rec.ondataavailable=e=>data.push(e.data);
   rec.onstop=async()=>{const type=rec.mimeType,f=new File(data,`${L('تسجيل','recording')}-${kind}-${new Date().toLocaleTimeString('en-GB').replace(/:/g,'-')}.${type.includes('mp4')?'mp4':type.includes('ogg')?'ogg':'webm'}`,{type});rec=null;stopAll();w.close();const[m]=await S.importFiles([f]);if(m)S.addMedia(m,at)};
   streams[0].getTracks()[0].onended=()=>rec?.state=='recording'&&rec.stop();rec.start(500);timer=setInterval(()=>note.textContent='● '+S.tc((Date.now()-began)/1000),200);note.classList.add('rec')}
  catch{stopAll();rec=null;note.textContent=L('ما قدرتش أوصل للجهاز. اتأكد من التوصيل ووافق على الإذن.','Could not access the device. Check it and allow permission.')}}
 const w=dialog(L('تسجيل','Record'),[h('label',{class:'nf'},h('span',{textContent:L('المايك','Microphone')}),mic),h('label',{class:'nf'},h('span',{textContent:L('الكاميرا','Camera')}),cam),view,note,h('div',{class:'pair'},btn(L('مايك بس','Mic only'),()=>go('mic')),btn(L('كاميرا','Camera'),()=>go('cam')),btn(L('الشاشة','Screen'),()=>go('screen'))),btn(L('■ وقّف واحفظ','■ Stop & keep'),()=>rec?.stop(),'go wide')],[],'rec');
 const end=()=>{if(rec){rec.onstop=null;rec.stop();rec=null}stopAll()};w.d.addEventListener('close',end);w.d.querySelector('.x').addEventListener('click',end)}

/* ---- شاشة البداية: اختار نوع الشغل والمقاس ---- */
const SIZES=[[1920,1080,'يوتيوب وعريض','Widescreen'],[1080,1920,'ريلز وستوري','Reels & Stories'],[1080,1080,'مربع','Square'],[1080,1350,'بوست طولي','Portrait post'],[2560,1080,'سينما','Cinema 21:9'],[1440,1080,'كلاسيك 4:3','Classic 4:3']];
function start(fresh){V.pause();$('#home')?.remove();const home=h('div',{id:'home',dir:document.documentElement.dir}),wrap=h('div',{class:'wrap'});home.append(wrap);document.body.append(home);
 const enter=p=>{const hadWork=P().tracks.some(t=>t.clips.length)||P().notes.length;const go=()=>{V.reset();S.load(p);rebuild();S.autosave();home.remove();setTimeout(S.timeline.fit,60)};
  if(hadWork)dialog(L('مشروع جديد','New project'),h('p',{textContent:L('المشروع الحالي هيتشال من الحفظ التلقائي. احفظه كملف الأول لو محتاجه.','The autosaved project will be replaced. Save it to a file first if you need it.')}),[[L('احفظه الأول','Save it first'),()=>{saveFile()}],[L('ابدأ الجديد','Start new'),go,'go']]);else go()};
 const first=()=>{const hasWork=P().tracks.some(t=>t.clips.length)||P().media.length;
  wrap.replaceChildren(h('div',{class:'hero'},logo(),h('h1',{textContent:'SINORA'}),h('p',{textContent:L('هتشتغل على إيه النهارده؟','What are you making today?')})),
   h('div',{class:'two'},h('button',{type:'button',class:'door vid',onclick:videoStep},h('i'),h('b',{textContent:L('مونتاج فيديو','Video edit')}),h('small',{textContent:L('صورة وصوت ونصوص وحركات، ومعاهم هندسة الصوت','Picture, sound, titles and motion')})),
    h('button',{type:'button',class:'door aud',onclick:audioStep},h('i'),h('b',{textContent:L('هندسة صوت بس','Audio only')}),h('small',{textContent:L('استوديو كامل: معادل وضاغط ومكسر وتنضيف وقياس جهارة','EQ, compressor, mixer, cleanup, loudness')}))),
   h('div',{class:'line'},hasWork?btn(L('كمّل شغلي','Continue'),()=>home.remove(),'go'):null,btn(L('فتح مشروع','Open project'),()=>$('#proj').click()),btn(L('EN / ع','EN / ع'),()=>{run('lang');first()}),h('a',{href:'../v4/index.html',textContent:L('الموقع','Site')})))};
 const videoStep=()=>{let size=SIZES[0],res=1,fps=30;const cw=h('input',{type:'number',min:64,max:3840,value:1920,dir:'ltr'}),ch=h('input',{type:'number',min:64,max:3840,value:1080,dir:'ltr'});
  const cards=h('div',{class:'sizes'}),sum=h('p',{class:'dim'}),update=()=>{const w=Math.round(size[0]*res)&~1,hh=Math.round(size[1]*res)&~1;cw.value=w;ch.value=hh;sum.textContent=`${w} × ${hh} · ${fps} fps`;[...cards.children].forEach((b,i)=>b.classList.toggle('on',SIZES[i]==size))};
  SIZES.forEach(s=>cards.append(h('button',{type:'button',onclick:()=>{size=s;update()}},h('i',{style:`aspect-ratio:${s[0]}/${s[1]}`}),h('b',{textContent:L(s[2],s[3])}),h('small',{textContent:s[0]+'×'+s[1],dir:'ltr'}))));
  const sel=(list,v,f)=>{const s=h('select',{onchange:()=>{f(+s.value);update()}},list.map(([v,t])=>h('option',{value:v,textContent:t})));s.value=v;return s};
  wrap.replaceChildren(h('h2',{textContent:L('حدد المقاس','Choose the frame')}),cards,h('div',{class:'line'},h('label',null,L('الدقة ','Quality '),sel([[2,'4K'],[1,'Full HD'],[2/3,'HD 720'],[4/9,'480']],1,v=>res=v)),h('label',null,'FPS ',sel([[24,'24'],[25,'25'],[30,'30'],[60,'60']],30,v=>fps=v)),h('label',null,L('عرض ','W '),cw),h('label',null,L('ارتفاع ','H '),ch)),sum,
   h('div',{class:'line'},btn(L('رجوع','Back'),first),btn(L('يلا نبدأ','Start editing'),()=>enter(S.blank('video',{w:clamp(+cw.value||1920,64,3840)&~1,h:clamp(+ch.value||1080,64,3840)&~1,fps})),'go')));update()};
 const audioStep=()=>{let kind=0;const KINDS=[['بودكاست','Podcast',48000,2,-16],['تعليق صوتي','Voice-over',48000,1,-19],['مزج موسيقى','Music mix',44100,2,-14],['إذاعة','Broadcast',48000,2,-23]];const cards=h('div',{class:'sizes'}),mark=()=>[...cards.children].forEach((b,i)=>b.classList.toggle('on',i==kind));
  KINDS.forEach((k,i)=>cards.append(h('button',{type:'button',onclick:()=>{kind=i;mark()}},h('b',{textContent:L(k[0],k[1])}),h('small',{dir:'ltr',textContent:`${k[2]/1000} kHz · ${k[3]==2?'stereo':'mono'} · ${k[4]} LUFS`}))));
  wrap.replaceChildren(h('h2',{textContent:L('نوع الشغل الصوتي','Kind of audio work')}),cards,h('div',{class:'line'},btn(L('رجوع','Back'),first),btn(L('افتح الاستوديو','Open studio'),()=>{const k=KINDS[kind],p=S.blank('audio',{sr:k[2],ch:k[3],target:k[4]});if(kind<2){p.master.comp=true;p.master.thr=-20;p.master.eq=[...EQP[1][2]]}enter(p)},'go')));mark();document.body.classList.add('au')};
 first()}

/* ---- الاختصارات ولوحة الأوامر ---- */
function shortcuts(){const extra=[['← →',L('فريم ورا / قدام (Shift = ثانية)','Frame step (Shift = 1s)')],['J / L',L('٥ ثواني ورا / قدام','Back / forward 5s')],['↑ ↓',L('حد المقطع اللي قبل / بعد','Previous / next edit')],['Home / End',L('الأول / الآخر','Start / end')],['Ctrl + Wheel',L('تكبير عند الماوس','Zoom at cursor')],['Shift + Drag',L('على المسطرة: نطاق','On ruler: range')],['Alt + Drag',L('من غير التصاق','No snapping')],['Esc',L('إلغاء التحديد','Deselect')]];
 dialog(L('الاختصارات','Shortcuts'),h('div',{class:'keys'},[...Object.entries(C).filter(([,v])=>v[2]).map(([k,v])=>[v[2],name(k)]),...extra].map(([k,t])=>h('p',null,h('kbd',{textContent:k,dir:'ltr'}),h('span',{textContent:t})))),[],'wide')}
function palette(){const i=h('input',{placeholder:L('اكتب اللي عايز تعمله…','Type what you want to do…')}),list=h('div',{class:'cmds'});let w,cur=0,found=[];
 const show=()=>{const q=i.value.trim().toLowerCase();found=Object.keys(C).filter(k=>k!='find'&&(C[k][0]+' '+C[k][1]).toLowerCase().includes(q));cur=clamp(cur,0,Math.max(0,found.length-1));list.replaceChildren(...found.map((k,n)=>h('button',{type:'button',class:n==cur?'on':'',onclick:()=>{w.close();run(k)}},h('span',{textContent:name(k)}),C[k][2]?h('kbd',{textContent:C[k][2]}):null)));list.children[cur]?.scrollIntoView({block:'nearest'})};
 i.oninput=()=>{cur=0;show()};i.onkeydown=e=>{if(e.key=='ArrowDown'){cur++;e.preventDefault();show()}else if(e.key=='ArrowUp'){cur--;e.preventDefault();show()}else if(e.key=='Enter'&&found[cur]){e.preventDefault();w.close();run(found[cur])}};
 w=dialog(L('كل الأوامر','All commands'),[i,list]);show();i.focus()}
function keys(e){if($('#home')||document.querySelector('dialog[open]')||V.exporting)return;const typing=e.target.closest('textarea,input:not([type=range]):not([type=checkbox]):not([type=color]),select');if(typing){if(e.code=='Escape')typing.blur();return}
 const mod=e.ctrlKey||e.metaKey,k=e.code;let f;
 if(mod)f={KeyZ:e.shiftKey?'redo':'undo',KeyY:'redo',KeyS:'save',KeyO:'open',KeyI:'import',KeyE:'export',KeyX:'cut',KeyC:'copy',KeyV:'paste',KeyA:'all',KeyD:'dup',KeyK:'find'}[k];
 else f={Space:'play',KeyK:'play',KeyS:'split',KeyD:'dup',Delete:e.shiftKey?'rdel':'del',Backspace:e.shiftKey?'rdel':'del',KeyQ:'trimin',KeyW:'trimout',KeyI:'in',KeyO:'out',KeyX:'clear',KeyM:'marker',KeyG:'snap',KeyR:'ripple',KeyV:'select',KeyC:'razor',KeyN:e.shiftKey?'note':'notes',KeyF:'full',KeyZ:e.shiftKey?'fit':null,Equal:'zin',NumpadAdd:'zin',Minus:'zout',NumpadSubtract:'zout',Slash:e.shiftKey?'keys':null,KeyL:e.shiftKey?'loop':null}[k];
 if(!f&&!mod){const step=e.shiftKey?1:1/P().set.fps,edges=()=>[0,...P().tracks.flatMap(t=>t.clips.flatMap(c=>[c.at,c.at+c.dur])),...P().markers.map(m=>m.t)].sort((a,b)=>a-b);
  const move={ArrowLeft:()=>V.seek(U.time-step),ArrowRight:()=>V.seek(U.time+step),KeyJ:()=>V.seek(U.time-5),KeyL:()=>V.seek(U.time+5),Home:()=>V.seek(0),End:()=>V.seek(S.total()),ArrowUp:()=>V.seek(edges().reverse().find(x=>x<U.time-.02)??0),ArrowDown:()=>V.seek(edges().find(x=>x>U.time+.02)??S.total()),Escape:()=>{U.sel.clear();U.tool='select';closeMenu();drawer(false);S.render()}}[k];
  if(move){e.preventDefault();move()}return}
 if(f){e.preventDefault();if(e.repeat&&f=='play')return;run(f)}}
addEventListener('keydown',keys);
/* مسافة على زرار مايضغطوش مرتين */
addEventListener('keyup',e=>{if(e.code=='Space'&&e.target.closest('button')&&!document.querySelector('dialog[open]'))e.preventDefault()});

/* كليك يمين */
addEventListener('contextmenu',e=>{if(e.target.closest('input,textarea,dialog'))return;e.preventDefault();const el=e.target.closest('.clip'),row=e.target.closest('#rows .row');
 if(el){if(!U.sel.has(el.dataset.id)){U.sel=new Set([el.dataset.id]);S.render()}return popup(items('split','cut','copy','dup',0,'del','rdel','trimin','trimout',0,'norm','silence','cross'),e.clientX,e.clientY)}
 if(row){U.tsel=row.dataset.id;S.render();if(e.target.closest('.head'))return trackMenu(P().tracks.find(t=>t.id==U.tsel),e.clientX,e.clientY)}
 if(e.target.closest('#tl'))return popup(items('paste','marker','note',0,'vtrack','atrack','gaps',0,'rlift','rripple','fit'),e.clientX,e.clientY);
 popup(items('import','record',0,'undo','redo','play',0,'full','find'),e.clientX,e.clientY)});
function trackMenu(t,x,y){const list=P().tracks,i=list.indexOf(t),move=d=>{const j=i+d;if(list[j]?.type!=t.type)return;S.commit();[list[i],list[j]]=[list[j],list[i]];S.changed()};
 popup([[L('تغيير الاسم','Rename'),()=>rename(t)],[L('حدد كل مقاطعه','Select its clips'),()=>{U.sel=new Set(t.clips.map(c=>c.id));S.render()}],[L('لمّ الفراغات','Close gaps'),()=>{U.tsel=t.id;S.closeGaps()}],0,[L('حرّكه لفوق','Move up'),()=>move(-1),'',list[i-1]?.type!=t.type],[L('حرّكه لتحت','Move down'),()=>move(1),'',list[i+1]?.type!=t.type],
  [t.type=='video'?L('مسار صورة جديد','New video track'):L('مسار صوت جديد','New audio track'),()=>S.addTrack(t.type)],0,[L('مسح المسار','Delete track'),()=>{S.commit();list.splice(list.indexOf(t),1);S.changed()},'',list.filter(x=>x.type==t.type).length<2&&t.type=='audio']],x,y)}

/* ---- التجميع ---- */
function setView(v){U.view=v;layout();S.render()}
function layout(){const audio=P().mode=='audio';document.body.classList.toggle('au',audio);document.body.dataset.view=audio?'studio':U.view=='studio'?'studio':'preview';
 const sw=$('#viewsw');sw.replaceChildren(...(audio?[]:[btn(L('المعاينة','Preview'),()=>setView('main'),U.view!='studio'?'on':''),btn(L('هندسة الصوت','Audio desk'),()=>setView('studio'),U.view=='studio'?'on':'')]))}
function rebuild(){document.title='SINORA';inspKey=studioKey='';layout();topbar();toolbar();buildDrawer();S.render()}
function update(){layout();state();library();inspector();if(document.body.dataset.view=='studio')studio();else{V.fitCanvas();V.syncPlayers();V.draw()}S.timeline.render();notesList();clock()}
S.on(update);
new ResizeObserver(()=>{V.fitCanvas();V.draw();drawEQ()}).observe($('#center'));
$('#viewer').append(V.cv);
$('#files').onchange=async e=>{const f=[...e.target.files];e.target.value='';await S.importFiles(f)};
$('#srt').onchange=e=>{const f=e.target.files[0];e.target.value='';f&&S.importSRT(f)};
$('#proj').onchange=e=>{const f=e.target.files[0];e.target.value='';f&&openFile(f)};
/* إفلات في أي مكان برا التايملاين */
let depth=0;
addEventListener('dragenter',e=>{if(e.dataTransfer.types.includes('Files')){depth++;document.body.classList.add('drop')}});
addEventListener('dragleave',()=>{if(--depth<=0){depth=0;document.body.classList.remove('drop')}});
addEventListener('dragover',e=>e.preventDefault());
addEventListener('drop',async e=>{e.preventDefault();depth=0;document.body.classList.remove('drop');const files=[...e.dataTransfer.files];if(!files.length)return;
 const proj=files.find(f=>/\.sinora$/i.test(f.name));if(proj)return openFile(proj);$('#home')?.remove();
 for(const f of files.filter(f=>/\.srt$/i.test(f.name)))await S.importSRT(f);
 const got=await S.importFiles(files.filter(f=>!/\.srt$/i.test(f.name)));
 /* على المعاينة: ينزل في التايملاين على طول. في أي مكان تاني: يتضاف للمكتبة */
 if(e.target.closest?.('#center')){let at=U.time;for(const m of got){S.addMedia(m,at);at+=m.dur}}});
addEventListener('drop',()=>{depth=0;document.body.classList.remove('drop')},true);
/* ارتفاع التايملاين وعرض اللوحات بالسحب */
for(const[id,prop,calc,min,max]of[['#hsplit','--th',e=>innerHeight-e.clientY,180,()=>innerHeight*.72],['#lsplit','--lw',e=>document.documentElement.dir=='rtl'?innerWidth-e.clientX:e.clientX,180,()=>420],['#rsplit','--rw',e=>document.documentElement.dir=='rtl'?e.clientX:innerWidth-e.clientX,200,()=>440]]){
 const el=$(id),saved=localStorage['sinora'+prop];if(saved)document.body.style.setProperty(prop,saved);
 el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);el.onpointermove=m=>{const v=clamp(calc(m),min,max())+'px';document.body.style.setProperty(prop,v);localStorage['sinora'+prop]=v;S.paintSoon()};el.onpointerup=()=>el.onpointermove=el.onpointerup=null};
 el.ondblclick=()=>{document.body.style.removeProperty(prop);delete localStorage['sinora'+prop];S.paintSoon()}}

S.ui={rename,editText,trackMenu,popup,dialog};
/* آخر شغل */
document.documentElement.lang=localStorage.sinoraLang||'ar';document.documentElement.dir=document.documentElement.lang=='en'?'ltr':'rtl';
try{const old=localStorage.sinora2||localStorage.sinora;if(old)S.load(S.migrate(JSON.parse(old)))}catch{toast(L('ما قدرتش أرجّع آخر شغل.','Could not restore your last work.'))}
rebuild();start();setTimeout(S.timeline.fit,80);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
