/* زرار NAQSH في القايمة الرئيسية: بيفتح الأداة في صفحتها المستقلة */
(function run(n){const q=document.querySelector('#rail #quickset');if(!q){if(n<600)setTimeout(run,50,n+1);return}
const b=Object.assign(document.createElement('button'),{type:'button',id:'naq-go',onclick:()=>location.href='naqsh/index.html'});
const w=[...document.querySelectorAll('#rail button')].find(x=>/ورّاق|Warraq/i.test(x.textContent));w?w.after(b):q.before(b);
/* SINORA: برنامج مستقل للفيديو والصوت، ده مجرد باب ليه */
const h=Object.assign(document.createElement('button'),{type:'button',id:'sin-go',innerHTML:'<svg  viewBox="0 0 48 48" width="24" height="24" style="flex:none" aria-hidden="true"><defs><linearGradient id="sin-g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff8a5c"/><stop offset="1" stop-color="#e8437a"/></linearGradient></defs><path d="M24 2 43 13v22L24 46 5 35V13z" fill="url(#sin-g)"/><path d="M32 15c-5-4-15-3-15 3s14 5 14 12-11 8-16 3" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><circle cx="33" cy="33" r="2.8" fill="#fff"/></svg><span>SINORA</span>',onclick:()=>location.href='../sinora/index.html'});b.after(h);
})(0);
/* نصغّر القايمة سنة ونميّز باب SINORA */
document.head.append(Object.assign(document.createElement('style'),{textContent:'#naq-go::after{content:"▦ نقش"}html[lang=en] #naq-go::after{content:"▦ Naqsh"}@media(min-width:701px){#rail button{padding-block:6px!important;min-height:0!important}}#rail #sin-go{color:#ff6b6b!important;border:1px solid #ff6b6b!important;border-radius:8px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;flex:none;padding-inline:2px!important;font-size:12px}#rail>svg{flex:none;min-height:36px}'}));
