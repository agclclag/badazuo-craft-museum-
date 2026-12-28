(() => {
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const menus=$$('.folio-menu');document.addEventListener('click',e=>menus.forEach(m=>{if(!m.contains(e.target)||e.target.closest('a'))m.open=false;}));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menus.forEach(m=>{if(m.open){m.open=false;m.querySelector('summary').focus();}});});
 try{sessionStorage.removeItem('museum-entry');}catch{}
 const map=$('#map-data');if(!map)return;
 const aliases={intro:'/badazuo-craft-museum-/preface/',catalog:'/badazuo-craft-museum-/catalog/',building:'/badazuo-craft-museum-/cooperation/',sequence:'/badazuo-craft-museum-/cooperation/',moving:'/badazuo-craft-museum-/motions/','moving-crafts':'/badazuo-craft-museum-/motions/'};
 if(aliases[location.hash.slice(1)]){location.replace(aliases[location.hash.slice(1)]);return;}
 const points=JSON.parse(map.textContent),world=$('.map-world'),caption=$('.map-instruction'),cache=new Map();let travel=false;
 function prepare(id,href){
  if(cache.has(id))return cache.get(id);
  const pending=(async()=>{const response=await fetch(href,{credentials:'same-origin'});if(!response.ok)throw Error('cover unavailable');const page=new DOMParser().parseFromString(await response.text(),'text/html'),front=page.querySelector('.craft-front'),dock=page.querySelector('.craft-dock');if(!front||!dock)throw Error('missing cover');const img=new Image();img.src=front.querySelector('img').src;await img.decode();return {front,dock};})();
  cache.set(id,pending);pending.catch(()=>cache.delete(id));return pending;
 }
 function reset(){travel=false;document.body.classList.remove('departing');document.body.removeAttribute('aria-busy');world.getAnimations?.().forEach(a=>a.cancel());$$('.entry-preview').forEach(n=>n.remove());if(caption)caption.textContent='点击画中区域 · 入作细看';}
 window.addEventListener('pageshow',reset);
 $$('[data-craft-transition]').forEach(anchor=>{
  const id=anchor.dataset.craftTransition,p=points.find(p=>p[0]===id),warm=()=>prepare(id,anchor.href).catch(()=>{});
  anchor.addEventListener('pointerenter',()=>{if(caption)caption.textContent=`${anchor.textContent.trim().replace(/\s+/g,' ')} · 点击入作`;warm();});
  anchor.addEventListener('pointerleave',()=>{if(!travel&&caption)caption.textContent='点击画中区域 · 入作细看';});anchor.addEventListener('focus',warm);
  anchor.addEventListener('click',async e=>{
   if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(travel)return;travel=true;
   if(reduced.matches){location.assign(anchor.href);return;}
   document.body.setAttribute('aria-busy','true');if(caption)caption.textContent='展卷入画…';
   try{
    const cover=await prepare(id,anchor.href),preview=document.createElement('div');preview.className='entry-preview observation54';preview.setAttribute('aria-hidden','true');preview.inert=true;preview.append(document.importNode(cover.front,true),document.importNode(cover.dock,true));document.body.append(preview);
    await Promise.all([...preview.querySelectorAll('img')].map(img=>img.decode()));
    const rect=world.getBoundingClientRect(),x=e.detail?e.clientX-rect.left:rect.width*p[1]/100,y=e.detail?e.clientY-rect.top:rect.height*p[2]/100;world.style.transformOrigin=`${x}px ${y}px`;document.body.classList.add('departing');
    if(preview.animate){const options={duration:900,easing:'cubic-bezier(.22,.61,.36,1)',fill:'forwards'};world.animate([{transform:'scale(1)'},{transform:'scale(1.22)'}],options);await preview.animate([{opacity:0},{opacity:0,offset:.12},{opacity:1}],options).finished;}
    location.assign(anchor.href);
   }catch{location.assign(anchor.href);}
  });
 });
})();
