(() => {
  const media=matchMedia('(prefers-reduced-motion: reduce)'),controllers=new Map();let suspended=false;
  function reconcile(){const candidates=[...controllers.values()].filter(c=>c.visible&&!c.manualPaused&&!c.failed&&!media.matches&&!document.hidden&&!suspended);candidates.sort((a,b)=>(b.priority-a.priority)||(b.ratio-a.ratio));const chosen=candidates[0];controllers.forEach(c=>c===chosen?c.play():c.pause());}
  document.querySelectorAll('[data-motion]').forEach(figure=>{
    const video=figure.querySelector('[data-motion-image]'),button=figure.querySelector('[data-motion-toggle]'),status=figure.querySelector('[data-motion-status]'),seek=figure.querySelector('[data-motion-seek]'),clock=figure.querySelector('[data-motion-clock]');
    video.muted=true;video.loop=true;video.playsInline=true;let requested=false,epoch=0,abortRetries=0,dragging=false;
    const c={visible:false,ratio:0,priority:figure.hasAttribute('data-step-motion')?10:0,manualPaused:false,failed:false};
    const updateTime=()=>{const duration=Number.isFinite(video.duration)?video.duration:2,time=video.currentTime||0;if(seek&&!dragging)seek.value=String(Math.round(time/duration*1000));if(clock)clock.textContent=`${time.toFixed(2)} / ${duration.toFixed(2)}`;};
    c.pause=()=>{if(requested){requested=false;epoch++;video.pause();}button.setAttribute('aria-pressed','false');button.textContent=c.failed?'重试 ↻':'继续 ▷';status.textContent=c.failed?'画面暂未载入，可重试':'画中动作 · 已暂停';};
    c.play=()=>{
      if(requested||document.hidden||suspended)return;requested=true;c.failed=false;const ticket=++epoch;
      if(video.getAttribute('src')!==video.dataset.animation){abortRetries=0;video.src=video.dataset.animation;video.poster=video.dataset.still;video.load();}
      button.setAttribute('aria-pressed','true');button.textContent='暂停 Ⅱ';status.textContent='画中动作 · 载入中';
      const p=video.play();p?.then(()=>{if(ticket===epoch&&requested){status.textContent='画中动作 · 正在播放';abortRetries=0;}}).catch(error=>{
        if(ticket!==epoch||!requested)return;
        if(error.name==='AbortError'&&abortRetries<1){abortRetries++;requested=false;setTimeout(()=>{if(c.visible&&!document.hidden&&!c.manualPaused&&!suspended)c.play();},80);return;}
        c.manualPaused=true;c.pause();status.textContent='可点击继续，或重选本步';
      });
    };
    c.reset=()=>{c.pause();c.manualPaused=false;c.failed=false;abortRetries=0;video.poster=video.dataset.still;if(seek)seek.value='0';if(clock)clock.textContent='0.00 / 2.00';reconcile();};
    const userPause=()=>{window.stopCraftTour?.();c.manualPaused=true;c.pause();};
    button.addEventListener('click',()=>{window.stopCraftTour?.();if(requested){c.manualPaused=true;c.pause();}else{c.manualPaused=false;if(c.failed)video.removeAttribute('src');c.failed=false;controllers.forEach(other=>{if(other!==c)other.pause();});c.play();}});
    video.addEventListener('error',()=>{if(!requested)return;c.failed=true;c.manualPaused=true;c.pause();});video.addEventListener('timeupdate',updateTime);video.addEventListener('loadedmetadata',updateTime);
    seek?.addEventListener('input',()=>{userPause();dragging=true;const duration=Number.isFinite(video.duration)?video.duration:2;video.currentTime=Math.max(0,Math.min(duration-.001,Number(seek.value)/1000*duration));updateTime();});seek?.addEventListener('change',()=>{dragging=false;updateTime();});
    figure.querySelectorAll('[data-motion-frame]').forEach(b=>b.addEventListener('click',()=>{userPause();const duration=Number.isFinite(video.duration)?video.duration:2;video.currentTime=Math.max(0,Math.min(duration-1/24,(video.currentTime||0)+Number(b.dataset.motionFrame)/24));updateTime();}));
    figure.querySelectorAll('[data-motion-rate]').forEach(b=>b.addEventListener('click',()=>{window.stopCraftTour?.();video.playbackRate=Number(b.dataset.motionRate);figure.querySelectorAll('[data-motion-rate]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
    figure.querySelector('[data-motion-replay]')?.addEventListener('click',()=>{window.stopCraftTour?.();video.currentTime=0;c.manualPaused=false;c.failed=false;updateTime();controllers.forEach(other=>{if(other!==c)other.pause();});c.play();});controllers.set(figure,c);
  });
  if(typeof IntersectionObserver!=='undefined'){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{const c=controllers.get(e.target);c.ratio=e.intersectionRatio;c.visible=e.isIntersecting&&e.intersectionRatio>=.12;});reconcile();},{threshold:[0,.12,.5,.8]});controllers.forEach((c,f)=>observer.observe(f));}
  else{const refresh=()=>{controllers.forEach((c,f)=>{const r=f.getBoundingClientRect();c.visible=!f.closest('[hidden]')&&r.bottom>0&&r.top<innerHeight;c.ratio=c.visible?1:0;});reconcile();};window.addEventListener('scroll',refresh,{passive:true});window.addEventListener('resize',refresh);document.addEventListener('click',refresh);refresh();}
  document.addEventListener('visibilitychange',reconcile);media.addEventListener('change',reconcile);
  window.refreshCraftMotion=()=>controllers.forEach((c,f)=>{if(f.hasAttribute('data-step-motion'))c.reset();});
  window.suspendCraftMotion=()=>{suspended=true;reconcile();};window.resumeCraftMotion=()=>{suspended=false;reconcile();};
  document.querySelectorAll('[data-motion-craft]').forEach(button=>button.addEventListener('click',()=>{const id=button.dataset.motionCraft;document.querySelectorAll('[data-motion-scene]').forEach(scene=>{const active=scene.dataset.motionScene===id;scene.hidden=!active;const c=controllers.get(scene.querySelector('[data-motion]'));c.visible=active;c.ratio=active?1:0;});document.querySelectorAll('[data-motion-craft]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelector('#motion-craft-name').textContent=button.dataset.name;document.querySelector('#motion-craft-description').textContent=button.dataset.description;const link=document.querySelector('#motion-craft-link');link.href=`/badazuo-craft-museum-/crafts/${id}/#process`;link.textContent=`进入${button.textContent}，看完整工序 ↗`;reconcile();}));
})();
