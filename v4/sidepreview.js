/* معاينة جانبية ثابتة: بتتحرك مع السكرول في كل أداة ليها معاينة */
(function run(n){if(!window.pc){if(n<400)setTimeout(run,25,n+1);return}
document.head.insertAdjacentHTML('beforeend',`<style>
body{overflow:visible!important}html{scroll-behavior:smooth}
button{transition:background-color .12s,border-color .12s,transform .08s}button:active{transform:scale(.97)}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}button{transition:none}}
.sp[open],#lb.sp:not([hidden]),main.sp:not([hidden]){display:grid!important;grid-template-columns:minmax(0,1fr) minmax(280px,42%);column-gap:20px;align-content:start;max-width:1400px!important;overflow:visible}
#lb.sp:not([hidden]){overflow:auto;max-width:none!important}
.sp>*{grid-column:1;min-width:0}
.sp>.sp-v{grid-column:2;grid-row:1/span 99;position:sticky;top:calc(var(--bac-top,56px) + 8px);align-self:start;max-height:calc(100vh - var(--bac-top,56px) - 60px);overflow:auto;border:1px solid var(--line);border-radius:8px;padding:8px}
#lb>.sp-v{top:8px}
.sp-v canvas,.sp-v img{max-width:100%!important;height:auto}
.sp-v:empty::before{content:'المعاينة هتظهر هنا أول ما تضيف ملف';display:block;padding:48px 8px;text-align:center;opacity:.7}
@media(max-width:900px){.sp[open],#lb.sp:not([hidden]),main.sp:not([hidden]){grid-template-columns:minmax(0,1fr)}.sp>.sp-v{grid-column:1;grid-row:1;max-height:38vh;z-index:3;background:var(--bg)}}
</style>`);
const done=new WeakSet();
for(const v of document.querySelectorAll('.pr-v,#pl,#ipv,#bv,#xc,#first,#rb,#live,#stv,#lb-c,#bg-v')){
 const host=v.closest('main')?null:v.closest('dialog,#lb');if(!host||done.has(host))continue;done.add(host);
 if(v.parentElement!==host)host.append(v);v.classList.add('sp-v');host.classList.add('sp')}
})(0);
