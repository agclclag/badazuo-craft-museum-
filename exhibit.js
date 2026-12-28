(() => {
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const theatre=$('.scroll-theatre');
 if(theatre){const open=$('[data-open-scroll]'),close=$('[data-close-scroll]'),stage=$('.painting-stage'),cover=$('.opening-cover'),utilities=$('.home-utilities'),status=$('#opening-status');let state='closed',timer=null;stage.inert=true;
  function finish(keyboard=false){if(timer!==null)clearTimeout(timer);state='open';theatre.classList.remove('is-opening');theatre.classList.add('is-open');cover.hidden=true;utilities.hidden=false;stage.inert=false;open.setAttribute('aria-expanded','true');status.textContent='画卷已展开，选择画中八作进入探索。';try{sessionStorage.setItem('museum-open52','true');}catch{}if(keyboard)$('[data-craft-transition]')?.focus();}
  async function unfold(e){if(state!=='closed')return;state='preparing';open.disabled=true;status.textContent='画卷准备中';try{await $('.map-painting').decode();}catch{}open.disabled=false;if(reduce.matches){finish(e.detail===0);return;}state='opening';theatre.classList.add('is-opening');timer=setTimeout(()=>finish(e.detail===0),1650);}
  open.addEventListener('click',unfold);close.addEventListener('click',()=>{if(timer!==null)clearTimeout(timer);state='closed';theatre.classList.remove('is-open','is-opening');cover.hidden=false;utilities.hidden=true;stage.inert=true;open.setAttribute('aria-expanded','false');status.textContent='画卷已收起。';try{sessionStorage.removeItem('museum-open52');}catch{}open.focus();});
  let remembered=false;try{remembered=sessionStorage.getItem('museum-open52')==='true';}catch{}if(remembered||location.hash==='#crafts')finish();
 }
 const unitButtons=$$('[data-unit]'),host=$('#unit-view');let unit=-1;
 function chooseUnit(index,focus=false){if(!host||index<0||index>=unitButtons.length)return;if(index!==unit){const template=$('#unit-template-'+index),fragment=template.content.cloneNode(true);fragment.querySelectorAll('img[data-src]').forEach(img=>{img.src=img.dataset.src;img.removeAttribute('data-src');});host.replaceChildren(fragment);unit=index;host.hidden=false;$('.unit-idle').hidden=true;if(!reduce.matches&&host.animate)host.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:300,easing:'ease-out'});}host.setAttribute('aria-labelledby','unit-tab-'+index);unitButtons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;});if(focus)unitButtons[index].focus();}
 unitButtons.forEach((b,i)=>{b.addEventListener('click',()=>chooseUnit(i));b.addEventListener('keydown',e=>{let j=i;if(e.key==='ArrowRight')j=(i+1)%3;else if(e.key==='ArrowLeft')j=(i+2)%3;else if(e.key==='Home')j=0;else if(e.key==='End')j=2;else return;e.preventDefault();chooseUnit(j,true);});});if(location.hash==='#materials')chooseUnit(2);
 const player=$('[data-official-video]'),filmData=$('#official-film-data');if(!player||!filmData)return;
 player.defaultMuted=false;player.muted=false;player.volume=1;player.removeAttribute('muted');
 const films=JSON.parse(filmData.textContent),buttons=$$('[data-episode]'),status=$('#film-status'),sequence=$('#film-sequence');let current=Number(player.dataset.episodeIndex);
 function note(text){status.textContent=text;}
 function play(withSound=false){if(withSound){player.defaultMuted=false;player.muted=false;if(player.volume===0)player.volume=1;}const p=player.play();p?.catch(()=>note('视频已就绪，请点击播放器继续观看。'));}
 function selectEpisode(index,autoplay=true,withSound=false){if(index<0||index>=films.length)return;player.pause();current=index;const film=films[index];player.dataset.episodeIndex=String(index);player.src=film.src;player.poster=film.poster;player.setAttribute('aria-label',film.title);player.load();$('#film-title').textContent=film.title;$('#film-source').href=film.page;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));note(`正在观看第${index+1}集，共八集。`);if(autoplay)play(withSound);}
 buttons.forEach((b,i)=>b.addEventListener('click',()=>selectEpisode(i,true,true)));
 player.addEventListener('ended',()=>{if(sequence.checked&&current<films.length-1)selectEpisode(current+1);else note(current===films.length-1?'八集已观毕。可从选集中重看任一作。':'本集已结束。选择下一集，继续寻迹。');});
 player.addEventListener('error',()=>note('官方视频暂未载入。可点击播放器重试，或打开下方故宫官方来源。'));
 player.addEventListener('play',()=>{window.suspendCraftMotion?.();note(`正在观看第${current+1}集，共八集。`);});player.addEventListener('pause',()=>window.resumeCraftMotion?.());
 window.pauseOfficialFilm=()=>player.pause();document.addEventListener('visibilitychange',()=>{if(document.hidden)player.pause();});
 sequence.addEventListener('change',()=>note(sequence.checked?'已开启循序播放，片尾续播下一集。':'已关闭循序播放，本集结束后暂停。'));
})();
