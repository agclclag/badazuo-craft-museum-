(() => {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const nums = ['壹','贰','叁','肆','伍','陆','柒','捌'];
  document.documentElement.classList.add('js');
  const menu = $('.menu-toggle');
  menu?.addEventListener('click', () => {const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));$('#main-nav').classList.toggle('open',open);});
  $('#main-nav')?.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');$('#main-nav').classList.remove('open');}});
  const dialog=$('#image-dialog');let lastFocus;
  document.addEventListener('click', e => {
    const button=e.target.closest('[data-zoom]');if(!button||!dialog)return;
    lastFocus=button;const cell=Number(button.dataset.cell||0),frame=document.createElement('span'),img=document.createElement(button.dataset.animation?'video':'img');
    frame.className=button.dataset.animation?'animation-zoom':button.hasAttribute('data-full')?'full-image-zoom':'painting-window';frame.style.setProperty('--col',cell%2);frame.style.setProperty('--row',Math.floor(cell/2));img.src=button.dataset.animation||button.dataset.zoom;img.alt=button.dataset.caption||'工笔场景示意';if(button.dataset.animation){const origin=button.closest('[data-motion]')?.querySelector('[data-motion-image]'),position=origin?.currentTime||0,wasPlaying=origin?!origin.paused:true;img.autoplay=wasPlaying;img.muted=true;img.loop=true;img.playsInline=true;img.controls=true;img.playbackRate=origin?.playbackRate||1;img.setAttribute('aria-label',button.dataset.caption||'放大工笔动作');img.addEventListener('loadedmetadata',()=>{img.currentTime=Math.min(position,Math.max(0,img.duration-.001));});window.suspendCraftMotion?.();}frame.append(img);$('.dialog-image').replaceChildren(frame);dialog.querySelector('p').textContent=button.dataset.caption||'AIGC工笔场景示意';dialog.showModal();document.body.style.overflow='hidden';
  });
  dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog?.addEventListener('close',()=>{document.body.style.overflow='';$('.dialog-image').querySelector('video')?.pause();$('.dialog-image').replaceChildren();window.resumeCraftMotion?.();lastFocus?.focus();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){const dir=$('.craft-directory');if(dir)dir.open=false;menu?.setAttribute('aria-expanded','false');$('#main-nav')?.classList.remove('open');}});

  const craftScript=$('#craft-data');
  if(craftScript){
    const craft=JSON.parse(craftScript.textContent),tabs=$$('[data-panel]'),panels=$$('.work-panel'),steps=$$('[data-step]');let current=0,timer=null;
    const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;const p=$('[data-process-play]');p.setAttribute('aria-pressed','false');p.textContent='连览五步 ▷';};
    window.stopCraftTour=stop;
    function setStep(index,manual=true){
      if(manual)stop();current=Math.max(0,Math.min(4,index));const cell=current+1,s=craft.steps[current];$('#step-image').dataset.stepIndex=String(current);if(typeof URL!=='undefined'&&location.href){const url=new URL(location.href);url.searchParams.set('step',String(current+1));history.replaceState(null,'',url.pathname+url.search+url.hash);}
      $('#step-visual').style.setProperty('--col',cell%2);$('#step-visual').style.setProperty('--row',Math.floor(cell/2));$('#step-visual').dataset.cell=String(cell);$('#step-image').ariaLabel=`${craft.name}：${s[0]}，AIGC工笔场景示意`;
      const clip=craft.id==='you'&&current===0?'you-step-1-stable54':craft.id==='mu'&&current===2?'mu-step-3-stable51':`${craft.id}-step-${current+1}-study`;const stepAnimation=`/badazuo-craft-museum-/assets/${clip}.mp4`,stepStill=`/badazuo-craft-museum-/assets/${clip}.jpg`;$('#step-image').dataset.animation=stepAnimation;$('#step-image').dataset.still=stepStill;$('#step-image').poster=stepStill;$('#step-zoom').dataset.animation=stepAnimation;window.refreshCraftMotion?.();$('#step-zoom').dataset.cell=String(cell);$('#step-zoom').dataset.caption=`${craft.name} · ${s[0]} / AIGC工笔工序示意`;
      $('#step-counter').textContent=`${nums[current]} / 五`;$('#step-title').textContent=s[0];window.updateLearningStep?.(craft,current);$('#step-desc').textContent=s[1];$('#step-tip').textContent=s[2];$('#step-panel').setAttribute('aria-labelledby',`step-tab-${current}`);
      steps.forEach((b,j)=>{b.classList.toggle('selected',j===current);b.setAttribute('aria-selected',String(j===current));b.tabIndex=j===current?0:-1;});const rail=$('.learning-rail');if(rail&&rail.scrollWidth>rail.clientWidth)rail.scrollTo({left:Math.max(0,steps[current].offsetLeft-rail.offsetLeft-rail.clientWidth/2+steps[current].offsetWidth/2),behavior:reduced.matches?'auto':'smooth'});$('[data-step-prev]').disabled=current===0;$('[data-step-next]').disabled=current===4;
    }
    function showPanel(id,update=false,focus=false){
      if(!panels.some(p=>p.id===id))id='overview';
      const article=$('.craft-article');if(article)article.hidden=false;
      document.body.classList.add('inside-workshop');document.body.classList.toggle('is-overview',id==='overview');
      panels.forEach(p=>{p.hidden=p.id!==id;p.classList.toggle('is-revealing',p.id===id);});
      tabs.forEach(t=>{const active=t.dataset.panel===id;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;t.classList.toggle('selected',active);if(active&&focus)t.focus();});
      if(id!=='process')stop();if(id!=='reading')window.pauseOfficialFilm?.();
      if(update){const target='#'+id;if(location.hash!==target)history.pushState(null,'',target);window.scrollTo({top:0,behavior:'auto'});}
    }
    window.goToCraftStep=n=>{showPanel('process',true);setStep(n-1);steps[n-1]?.focus();};
    $('[data-front]')?.addEventListener('click',()=>showPanel('front',true));
    const fromHash=()=>{const h=location.hash.slice(1);return ['','front','example','materials','craft-brief'].includes(h)?'overview':h;};
    tabs.forEach((t,i)=>{t.addEventListener('click',e=>{e.preventDefault();showPanel(t.dataset.panel,true);});t.addEventListener('keydown',e=>{let j=i;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();showPanel(tabs[j].dataset.panel,true,true);});});
    $$('[data-panel-link]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showPanel(a.dataset.panelLink,true);tabs.find(t=>t.dataset.panel===a.dataset.panelLink)?.focus();}));
    window.addEventListener('hashchange',()=>showPanel(fromHash()));showPanel(fromHash());
    steps.forEach((b,i)=>{b.addEventListener('click',()=>setStep(i));b.addEventListener('keydown',e=>{let j=i;if(e.key==='ArrowRight')j=(i+1)%5;else if(e.key==='ArrowLeft')j=(i+4)%5;else if(e.key==='Home')j=0;else if(e.key==='End')j=4;else return;e.preventDefault();setStep(j);steps[j].focus();});});
    $('[data-step-prev]').addEventListener('click',()=>setStep(current-1));$('[data-step-next]').addEventListener('click',()=>setStep(current+1));
    $('[data-process-play]').addEventListener('click',()=>{if(timer!==null){stop();return;}if(current===4)setStep(0,false);const p=$('[data-process-play]');p.setAttribute('aria-pressed','true');p.textContent='暂停连览 Ⅱ';timer=setInterval(()=>{if(current>=4){stop();return;}setStep(current+1,false);if(current===4)stop();},4500);});
    document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();}});
    const linkedStep=location.search?.match(/[?&]step=([1-5])(?:&|$)/);if(linkedStep)setStep(Number(linkedStep[1])-1);
  }

})();
