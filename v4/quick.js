/* اختصار «ضيف كلام» في كل المحررات: حرف T أو الزرار العايم */
(()=>{
const css=document.createElement('style');css.textContent=`#qk{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:100000;padding:10px 18px;border:0;border-radius:24px;background:#c9a45c;color:#0e181a;font:600 14px BAC,Tahoma,sans-serif;box-shadow:0 6px 20px #0008;cursor:pointer;user-select:none}@media(max-width:760px){#qk{bottom:76px}}canvas{user-select:none;-webkit-user-select:none}#eimage_cv,#pe-tools~* canvas{touch-action:none}`;document.head.append(css);
const b=Object.assign(document.createElement('button'),{id:'qk',type:'button',hidden:true,textContent:'+ كلام  (T)'});
const find=()=>{if(['h4','launch'].some(i=>document.getElementById(i)?.hidden===false))return;
 if(document.getElementById('eimage_cv')?.getClientRects().length)return document.getElementById('eimage_tx');
 return[...document.querySelectorAll('#pe-tools [data-t=text],#sta')].find(x=>x.getClientRects().length&&!x.disabled)};
const add=()=>{const t=find();if(!t)return false;t.click();
 if(t.id=='eimage_tx'){const c=document.getElementById('eimage_cv'),r=c.getBoundingClientRect();c.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2}))}
 return true};
b.onpointerdown=e=>e.preventDefault();b.onclick=add;
addEventListener('keydown',e=>{if(e.code!='KeyT'||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
 if(e.target.matches?.('input:not([type=checkbox]):not([type=range]):not([type=file]),textarea,select,[contenteditable]'))return;
 if(add()){e.preventDefault();e.stopPropagation()}},true);
setInterval(()=>{const t=find();b.hidden=!t;if(!t)return;const home=t.closest('dialog')||document.body;if(b.parentNode!=home)home.append(b)},300);
})();
