/* منتقي ألوان واحد لكل input[type=color] في الموقع */
(()=>{
const css=document.createElement('style');css.textContent=`input[type=color]{-webkit-appearance:none;appearance:none;width:44px!important;height:32px!important;padding:3px!important;border-radius:8px;cursor:pointer;flex:none}input[type=color]::-moz-color-swatch{border:0;border-radius:5px}input[type=color]::-webkit-color-swatch-wrapper{padding:0}input[type=color]::-webkit-color-swatch{border:0;border-radius:5px}
.cp{position:fixed;z-index:100002;width:248px;box-sizing:border-box;padding:12px;background:#172124;color:#e8e4da;border:1px solid #34454a;border-radius:12px;box-shadow:0 12px 40px #000a;direction:ltr;font:12px system-ui}
.cp .sv{position:relative;height:150px;border-radius:8px;cursor:crosshair;touch-action:none}.cp .dot{position:absolute;width:12px;height:12px;margin:-7px;border:2px solid #fff;border-radius:50%;box-shadow:0 0 3px #000;pointer-events:none}
.cp .hu{width:100%;height:12px;margin:10px 0;-webkit-appearance:none;appearance:none;border-radius:6px;background:linear-gradient(90deg,red,#ff0,#0f0,#0ff,#00f,#f0f,red)}
.cp .row{display:flex;gap:6px;align-items:center;margin-bottom:8px}.cp .now{width:32px;height:28px;border-radius:6px;border:1px solid #fff3}.cp .hx{flex:1;min-width:0;background:#0b1011;color:inherit;border:1px solid #34454a;border-radius:6px;padding:6px;font:13px monospace}
.cp .sw{display:grid;grid-template-columns:repeat(8,1fr);gap:5px;margin-top:6px}.cp .sw button{all:unset;box-sizing:border-box;height:22px;border-radius:5px;border:1px solid #fff3;cursor:pointer}.cp .sw button:hover{transform:scale(1.15)}.cp .pk{all:unset;cursor:pointer;padding:5px 8px;border:1px solid #34454a;border-radius:6px}`;
document.head.append(css);
const BASE='#000000 #404040 #808080 #ffffff #1d232b #8a1c1c #c02020 #e8590c #d6b25e #f2c94c #2b8a3e #0f766e #1668c4 #1e3a8a #6d28d9 #be185d #6b4423 #8a6a2f #f4efe4 #fde68a #bbf7d0 #bfdbfe #fbcfe8 #e5e7eb'.split(' ');
const recent=()=>{try{return JSON.parse(localStorage.getItem('bac-colors'))||[]}catch{return[]}};
const rgb=(h,s,v)=>[5,3,1].map(n=>{const k=(n+h/60)%6;return Math.round(255*(v-v*s*Math.max(0,Math.min(k,4-k,1))))});
const hex=a=>'#'+a.map(n=>n.toString(16).padStart(2,'0')).join('');
const hsv=x=>{const [r,g,b]=[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)/255),v=Math.max(r,g,b),d=v-Math.min(r,g,b),h=!d?0:v==r?((g-b)/d+6)%6:v==g?(b-r)/d+2:(r-g)/d+4;return[h*60,v?d/v:0,v]};
let pop=null,inp=null,h,s,v,start;
const fire=t=>inp.dispatchEvent(new Event(t,{bubbles:true}));
function close(){if(!pop)return;const i=inp;pop.remove();pop=null;if(i.value!=start){fire('change');try{localStorage.setItem('bac-colors',JSON.stringify([i.value,...recent().filter(c=>c!=i.value)].slice(0,8)))}catch{}}}
function open(el){close();inp=el;start=el.value;[h,s,v]=hsv(el.value);
 pop=document.createElement('div');pop.className='cp';
 const sw=a=>`<div class="sw">${a.filter(c=>/^#[0-9a-f]{6}$/i.test(c)).map(c=>`<button type="button" data-c="${c}" title="${c}" style="background:${c}"></button>`).join('')}</div>`;
 pop.innerHTML=`<div class="sv"><i class="dot"></i></div><input class="hu" type="range" min="0" max="359"><div class="row"><span class="now"></span><input class="hx" maxlength="7" spellcheck="false">${window.EyeDropper?'<button type="button" class="pk">قطّارة</button>':''}</div>${sw(BASE)}${recent().length?'<div style="margin-top:8px">آخر ألوان</div>'+sw(recent()):''}`;
 (el.closest('dialog')||document.body).append(pop);
 const q=c=>pop.querySelector(c),sv=q('.sv'),hu=q('.hu'),hx=q('.hx');
 const paint=(send,typed)=>{const c=hex(rgb(h,s,v));sv.style.background=`linear-gradient(transparent,#000),linear-gradient(90deg,#fff,hsl(${h} 100% 50%))`;const d=q('.dot');d.style.left=s*100+'%';d.style.top=(1-v)*100+'%';hu.value=h;q('.now').style.background=c;if(!typed)hx.value=c;if(send){inp.value=c;fire('input')}};
 const pick=e=>{const r=sv.getBoundingClientRect();s=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));v=1-Math.min(1,Math.max(0,(e.clientY-r.top)/r.height));paint(1)};
 sv.onpointerdown=e=>{sv.setPointerCapture(e.pointerId);pick(e)};sv.onpointermove=e=>{if(e.buttons)pick(e)};
 hu.oninput=e=>{e.stopPropagation();h=+hu.value;paint(1)};
 hx.oninput=e=>{e.stopPropagation();const c=hx.value.trim().replace(/^#?/,'#');if(/^#[0-9a-f]{6}$/i.test(c)){[h,s,v]=hsv(c);paint(1,1)}};
 pop.onclick=e=>{const c=e.target.dataset.c;if(c){[h,s,v]=hsv(c);paint(1);close()}};
 if(q('.pk'))q('.pk').onclick=async()=>{try{const c=(await new EyeDropper().open()).sRGBHex;[h,s,v]=hsv(c);paint(1)}catch{}};
 pop.onchange=e=>e.stopPropagation();pop.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter'){e.preventDefault();close()}};
 paint();
 const r=el.getBoundingClientRect(),H=pop.offsetHeight;
 pop.style.left=Math.max(8,Math.min(innerWidth-256,r.left))+'px';pop.style.top=Math.max(8,r.bottom+H+8<innerHeight?r.bottom+6:Math.min(innerHeight-H-8,r.top-H-6))+'px';
}
addEventListener('click',e=>{const t=e.target;if(t.matches?.('input[type=color]')){e.preventDefault();if(!t.disabled)open(t)}},true);
addEventListener('pointerdown',e=>{if(pop&&!pop.contains(e.target)&&e.target!=inp)close()},true);
addEventListener('keydown',e=>{if(pop&&e.key=='Escape'){e.preventDefault();e.stopPropagation();close()}},true);
})();
