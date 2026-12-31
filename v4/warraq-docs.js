/* ورّاق: أكتر من مستند، ودرج «لوحة» (Alt+B) */
(function run(n){const box=document.getElementById('mq'),w=box?.querySelector('#mq-w');if(!w){if(n<600)setTimeout(run,50,n+1);return}
const T=(a,e)=>document.documentElement.lang=='en'?e:a,el=(t,p={},to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{alert(T('مساحة الحفظ خلصت. نزّل شغلك الأول.','Storage is full. Export your work first.'));return false}};
el('style',{textContent:`#mqd-t{position:sticky;top:0;z-index:5;display:flex;gap:4px;flex-wrap:wrap;justify-content:center;align-self:stretch;padding:4px;margin-bottom:8px}
#mq #mqd-t button{padding:4px 10px;border:1px solid #c5cbc4;border-radius:7px;background:#fff;color:#17211f}#mq #mqd-t button.on{background:#123c38;color:#fff}
#mq #mqd-b{position:fixed;left:0;top:50%;z-index:100002;writing-mode:vertical-rl;padding:10px 5px;background:#e8a33d;color:#17211f;border:0;border-radius:0 8px 8px 0}
#mqd-d{position:fixed;left:0;top:0;bottom:0;width:min(300px,88vw);z-index:100003;background:#f4f5f2;color:#17211f;overflow:auto;padding:12px;box-shadow:4px 0 24px #0004;transform:translateX(-105%);transition:transform .18s;visibility:hidden}#mqd-d.on{transform:none;visibility:visible}
.mqd-n{border-radius:5px;padding:8px;margin:6px 0}.mqd-n>div{outline:0;min-height:36px;white-space:pre-wrap;overflow-wrap:anywhere}
@media(prefers-reduced-motion:reduce){#mqd-d{transition:none}}@media print{#mqd-t,#mqd-b,#mqd-d{display:none!important}}`},document.head);
/* المستندات */
const KEY='bac-warraq-docs',uid=()=>Date.now().toString(36),page=()=>w.querySelector('.mq-pg');
let S=read(KEY,null)||{cur:'1',list:[{id:'1',name:T('مستند ١','Document 1'),html:''}]};
const go=(next,id)=>{const p=page(),old=next.list.find(d=>d.id==S.cur);if(old){old.html=p.innerHTML;old.cfg={page:window.mqPageCfg?.get(),frame:window.mqFrame?.get()}}const to=next.list.find(d=>d.id==id),html=to.html;next.cur=id;if(!write(KEY,next))return;S=next;window.mqClearUndo?.();p.innerHTML=html;p.dispatchEvent(new Event('input',{bubbles:true}));if(to.cfg?.page)window.mqPageCfg?.set(to.cfg.page);if(to.cfg?.frame)window.mqFrame?.set(to.cfg.frame);w.scrollTop=0;tabs(true)};
const tabs=force=>{const p=page();let t=w.querySelector('#mqd-t');if(!p||box.querySelector('#mqs:not([hidden])')){t?.remove();return}if(t&&!force)return;t?.remove();t=el('div',{id:'mqd-t'});w.prepend(t);
 for(const d of S.list)el('button',{textContent:d.name,className:d.id==S.cur?'on':'',title:T('دبل كليك: تغيير الاسم','Double-click to rename'),onclick:()=>{if(d.id!=S.cur)go(structuredClone(S),d.id)},ondblclick:()=>{const v=prompt(T('اسم المستند','Document name'),d.name);if(v?.trim()){d.name=v.trim().slice(0,40);write(KEY,S);tabs(true)}}},t);
 const create=(name,html)=>{const x=structuredClone(S),id=uid();x.list.push({id,name,html});go(x,id)};
 el('button',{textContent:T('+ جديد','+ New'),onclick:()=>create(T('مستند ','Document ')+(S.list.length+1),'<h1><br></h1><p><br></p>')},t);
 el('button',{textContent:T('نسخة منه','Duplicate'),onclick:()=>create(S.list.find(d=>d.id==S.cur).name+T(' (نسخة)',' (copy)'),p.innerHTML)},t);
 if(S.list.length>1)el('button',{textContent:'×',title:T('امسح المستند ده','Delete this document'),onclick:()=>{const d=S.list.find(d=>d.id==S.cur);if(!confirm(T('تمسح «'+d.name+'» نهائي؟','Delete "'+d.name+'" for good?')))return;const x=structuredClone(S);x.list=x.list.filter(k=>k.id!=d.id);go(x,x.list[0].id)}},t)};
setInterval(tabs,400);window.mqDocs={list:()=>S.list,cur:()=>S.cur,open:id=>{if(id!=S.cur&&page())go(structuredClone(S),id)},add:(name,html)=>{if(!page())return;const x=structuredClone(S),id=uid();x.list.push({id,name,html});go(x,id)}};tabs();
/* درج لوحة */
const d=el('div',{id:'mqd-d'},box),B='bac-warraq-board',colors=['#fff3a6','#cdeccf','#cfe3ff','#ffd6cc'];
const draw=()=>{const b=read(B,[[],[],[],[]]),names=[T('أفكار','Ideas'),T('هيتعمل','To do'),T('شغال عليه','Doing'),T('خلص','Done')];d.textContent='';d.dir=T('rtl','ltr');
 el('button',{textContent:T('اقفل (Esc)','Close (Esc)'),onclick:toggle},d);
 el('button',{textContent:T('+ ورقة','+ Note'),onclick:()=>{b[0].unshift({t:'',c:colors[0]});if(write(B,b)){draw();d.querySelector('.mqd-n>div')?.focus()}}},d);
 b.forEach((col,c)=>{el('h4',{textContent:`${names[c]} (${col.length})`},d);col.forEach((o,i)=>{const card=el('div',{className:'mqd-n'},d);card.style.background=o.c;
  el('div',{contentEditable:'plaintext-only',dir:'auto',textContent:o.t,oninput:e=>{o.t=e.target.innerText;write(B,b)}},card);
  const s=el('select',{onchange:()=>{b[+s.value].push(...col.splice(i,1));write(B,b);draw()}},card);names.forEach((v,j)=>el('option',{value:j,textContent:v,selected:j==c},s))})})};
const toggle=()=>{if(box.querySelector('.mqs-note'))return;if(!d.classList.contains('on'))draw();d.classList.toggle('on')};
el('button',{id:'mqd-b',textContent:T('لوحة','Board'),title:'Alt+B',onclick:toggle},box);
addEventListener('keydown',e=>{if(box.hidden)return;if(e.altKey&&e.code=='KeyB'){e.preventDefault();toggle()}else if(e.key=='Escape')d.classList.remove('on')});
})(0);

/* عبارات جاهزة: مكان لوحدها، وبتتظبط لوحدها لما تتكتب في سطر مستقل */
(function run(n){const box=document.getElementById('mq'),bar=box?.querySelector('#mq-bar'),w=box?.querySelector('#mq-w');if(!bar?.querySelector('[data-fix]')){if(n<600)setTimeout(run,50,n+1);return}
const T=(a,e)=>document.documentElement.lang=='en'?e:a,page=()=>w.querySelector('.mq-pg');
const title={textAlign:'center',fontFamily:"'Amiri',serif",fontSize:'1.5em',fontWeight:'700'},head={fontWeight:'700'},mid={textAlign:'center'},sign={textAlign:'end'};
const LIST=[['بسم الله الرحمن الرحيم',title],['السلام عليكم ورحمة الله وبركاته',head],['تحية طيبة وبعد،',head],['السيد الأستاذ/',head],['السيدة الأستاذة/',head],['الموضوع:',{textAlign:'center',fontWeight:'700',textDecoration:'underline',textUnderlineOffset:'.35em'}],
['وتفضلوا بقبول فائق الاحترام والتقدير،',mid],['ولكم جزيل الشكر،',mid],['مقدمه لسيادتكم/',sign],['التوقيع:',sign],['تحريرًا في:',{}]];
const norm=t=>t.replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/[،,.:\/\s]+/g,' ').trim();
const match=t=>{const x=norm(t);return LIST.find(([p])=>{const k=norm(p);return x==k||/[\/:]$/.test(p)&&p!='التوقيع:'&&x.startsWith(k+' ')&&x.length<k.length+60})};
const block=()=>{const s=getSelection(),p=page();let e=s.anchorNode;if(!p||!e||!p.contains(e))return;e=e.nodeType==1?e:e.parentElement;const b=e.closest('p,div,h1,h2,h3,li,td');return b&&b!=p&&p.contains(b)?b:null};
const style=(b,st)=>{Object.assign(b.style,st);page().dispatchEvent(new Event('input',{bubbles:true}))};
w.addEventListener('keydown',e=>{if(e.key!='Enter'||e.shiftKey||!page()?.contains(e.target))return;if(!block())document.execCommand('formatBlock',false,'p');const b=block(),m=b&&match(b.textContent);if(!m)return;
 setTimeout(()=>{const nx=block();if(nx&&nx!=b)for(const k in m[1])nx.style[k]='';style(b,m[1])})},true);
const add=()=>{if(!page()||bar.querySelector('[data-ph]'))return;const s=document.createElement('select');s.dataset.ph=1;s.dataset.tab=1;s.hidden=[...bar.querySelectorAll('.mq-tabs button')].findIndex(b=>b.classList.contains('on'))!=1;
 s.add(new Option(T('عبارات جاهزة','Phrases'),''));LIST.forEach(([p],i)=>s.add(new Option(p,i)));
 s.onchange=()=>{if(s.value==='')return;const[p,st]=LIST[s.value];s.value='';const pg=page();pg.focus();let b=block();if(!b||b.textContent.trim()){document.execCommand('insertParagraph');if(!block())document.execCommand('formatBlock',false,'p');b=block()}document.execCommand('insertText',false,p);b=block();if(b)style(b,st)};bar.append(s)};
add();new MutationObserver(add).observe(bar,{childList:true});
})(0);
