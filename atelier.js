(() => {
  const data=document.querySelector('#craft-data');if(!data)return;
  const craft=JSON.parse(data.textContent),seen=new Set(),views=[...document.querySelectorAll('[data-learning-view]')];let current=0;
  const parts=s=>{const [a,b]=s.split('｜');return {object:a.replace(/^对象：/,''),point:(b||'').replace(/^要点：/,'')};};
  function setView(id,focus=false){views.forEach(b=>{const active=b.dataset.learningView===id;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;if(active&&focus)b.focus();});for(const name of ['task','observe'])document.querySelector('#learning-'+name).hidden=name!==id;window.stopCraftTour?.();}
  views.forEach((b,i)=>{b.addEventListener('click',()=>setView(b.dataset.learningView));b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();setView(views[e.key==='Home'?0:e.key==='End'?1:1-i].dataset.learningView,true);});});
  window.updateLearningStep=(_,index)=>{
    current=index;seen.add(index);const step=craft.steps[index],info=parts(step[2]);
    document.querySelector('#learning-object').textContent=info.object;document.querySelector('#learning-point').textContent=info.point;document.querySelector('#learning-progress').textContent=`已看 ${seen.size} / 5`;document.querySelector('#learning-turn-note').textContent=`第 ${index+1} 步 / 共 5 步`;
    document.querySelectorAll('[data-step]').forEach((b,i)=>{b.dataset.seen=String(seen.has(i));b.querySelector('small').textContent=i===index?'正在读':seen.has(i)?'已看过':'进入本步';});
    const choices=[index,(index+1)%5,(index+3)%5].sort((a,b)=>a-b),holder=document.querySelector('#learning-choices');holder.replaceChildren();document.querySelector('#learning-feedback').textContent='';
    choices.forEach((source,i)=>{const b=document.createElement('button');b.type='button';b.className='learning-choice';b.setAttribute('aria-pressed','false');b.textContent=`${['甲','乙','丙'][i]} · ${parts(craft.steps[source][2]).point}`;b.addEventListener('click',()=>{window.stopCraftTour?.();holder.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.removeAttribute('data-result');});const correct=source===current;b.dataset.result=correct?'correct':'retry';document.querySelector('#learning-feedback').textContent=correct?`对应本步“${step[0]}”。${info.point}`:`这项对应“${craft.steps[source][0]}”。再看一眼本步动作，或打开“看哪里”。`;});holder.append(b);});
  };
  window.updateLearningStep(craft,Number(document.querySelector('#step-image')?.dataset.stepIndex||0));
  document.querySelector('.learning-question')?.addEventListener('toggle',event=>{if(event.currentTarget.open)window.stopCraftTour?.();});
})();
