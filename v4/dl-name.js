/* تسمية أي ملف قبل تنزيله */
(()=>{const P=HTMLAnchorElement.prototype,click=P.click,send=P.dispatchEvent;let q=[],dlg;
const save=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;click.call(a);setTimeout(()=>URL.revokeObjectURL(a.href),60000)};
const split=n=>{const i=n.lastIndexOf('.');return i>0?[n.slice(0,i),n.slice(i)]:[n,'']};
function ask(a){const en=document.documentElement.lang=='en',T=(x,y)=>en?y:x;
 q.push({name:a.download||'file',blob:fetch(a.href).then(r=>r.blob())});if(dlg)return;
 const d=dlg=document.createElement('dialog');d.id='bac-name';d.dir=en?'ltr':'rtl';
 const[stem,ext]=split(q[0].name),day=new Date().toISOString().slice(0,10),base=/\d{4}-\d\d-\d\d/.test(stem)?stem:stem+' '+day;
 d.innerHTML=`<style>#bac-name{background:#1b2342;color:#f3ead6;border:2px solid #c9a24b;padding:18px;width:min(420px,88vw);font-family:inherit}#bac-name::backdrop{background:#0b0f1fcc}#bac-name input{width:100%;box-sizing:border-box;font:inherit;font-size:17px;padding:8px;margin:10px 0;background:#f3ead6;color:#121830;border:0}#bac-name button{font:inherit;margin:4px 0;margin-inline-end:6px;padding:6px 14px;background:none;color:#f3ead6;border:1px solid #c9a24b;cursor:pointer}</style><b>${T('اسم الملف','File name')} <bdi></bdi></b><input><div></div><div></div>`;
 d.querySelector('bdi').textContent=ext;const i=d.querySelector('input'),[sug,act]=d.querySelectorAll('div');i.value=base;
 const btn=(to,t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;to.append(b)};
 const doc=window.mqDocs&&document.getElementById('mq')?.hidden===false?mqDocs.list().find(x=>x.id==mqDocs.cur())?.name:'';
 for(const s of new Set([doc&&doc+' '+day,stem].filter(Boolean)))btn(sug,s,()=>{i.value=s});
 const done=ok=>{const list=q,name=i.value.replace(/[\\/:*?"<>|]+/g,'-').trim()||base;q=[];dlg=null;d.close();d.remove();
  if(ok)list.forEach(async(f,n)=>save(await f.blob,name+(list.length>1?'-'+(n+1):'')+split(f.name)[1]))};
 btn(act,T('نزّل','Download'),()=>done(true));btn(act,T('إلغاء','Cancel'),()=>done(false));
 i.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();done(true)}};d.oncancel=e=>{e.preventDefault();done(false)};
 (document.fullscreenElement||document.body).append(d);d.showModal();i.select()}
const mine=a=>a.hasAttribute('download')&&a.href&&!window.bacAsIs;
P.click=function(){mine(this)?ask(this):click.call(this)};
P.dispatchEvent=function(e){if(e.type=='click'&&mine(this)){ask(this);return true}return send.call(this,e)};
addEventListener('click',e=>{const a=e.target.closest?.('a[download]');if(a&&mine(a)){e.preventDefault();ask(a)}},true)})();
