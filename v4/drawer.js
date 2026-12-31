/* القوايم الجانبية بتتسحب: زرار على الحرف، وAlt+1 للرئيسية وAlt+2 للوحة المحرر */
(()=>{
const R=document.documentElement,css=document.createElement('style');
 css.textContent=`#rail{transition:transform .2s}.dw-r #rail{transform:translateX(100%)}[dir=ltr].dw-r #rail{transform:translateX(-100%)}.dw-r body{padding-inline-start:0!important}.dw-r #tb,.dw-r #h4,.dw-r #pr{inset-inline-start:0!important}.dw-p .pspanel,.dw-p .bx-side{display:none!important}.dw-p .psbody{grid-template-columns:84px minmax(0,1fr) 0!important}`;
document.head.append(css);
const mk=(cls,key,alt)=>{const set=v=>{R.classList.toggle(cls,v);try{localStorage.setItem(key,v?1:'')}catch{}dispatchEvent(new Event('resize'))};
 let v='';try{v=localStorage.getItem(key)}catch{}set(!!v);const flip=()=>set(!R.classList.contains(cls));addEventListener('keydown',e=>{if(e.altKey&&e.code==alt){e.preventDefault();flip()}});return flip};
const rail=mk('dw-r','bac-dw-r','Digit1'),panel=mk('dw-p','bac-dw-p','Digit2');
const btn=(text,title,fn)=>{const b=Object.assign(document.createElement('button'),{type:'button',textContent:text,title,onclick:fn});b.setAttribute('aria-label',title);return b};
const t=setInterval(()=>{const tb=document.getElementById('tb'),vm=document.getElementById('vm');if(!tb||!vm)return;clearInterval(t);
 const m=btn('☰','القايمة الرئيسية (Alt+1)',rail);m.style.flex='none';tb.prepend(m);
 const p=btn('لوحة الخصائص  (Alt+2)','إخفاء أو إظهار',panel);p.hidden=true;vm.append(p);vm.firstChild.addEventListener('click',()=>p.hidden=!p.hidden)},200);
})();
