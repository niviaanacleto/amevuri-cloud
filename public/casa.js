(()=>{
'use strict';
const hero=document.getElementById('casa');
if(!hero)return;
const find=s=>hero.querySelector(s), video=find('video'), intro=find('.casa-entrada'),story=find('.casa-versos'),outro=find('.casa-final'),bar=find('.casa-barra'), play=find('#casa-play'), sound=find('#casa-som'), expand=find('#casa-ampliar'),skip=find('#casa-pular');
const chapters=[...find('.casa-capitulos').children], rooms=[...story.children],starts=[0,11,18,25,32,40];
const choices=find('.casa-essencias'), pearls=[...choices.children];
// Wide shot and product close-up for each collection, in film order.
const closeups=[0,14.65,21.85,28.85,35.25];
const scents=rooms.map(room=>room.querySelector('.grafia').dataset.nome);
const items=rooms.map((room,k)=>{
 const tag=scents[k],candle=tag==='FLOR'||tag==='RAIZ';
 const item=window.produtosLocais.find(p=>p.tag===tag&&p.number===(candle?1:6));
 const title=room.querySelector('.casa-tipo'),verse=room.querySelector('p:last-child');
 const link=document.createElement('a');
 link.className='casa-produto';
 link.href=item.href;
 link.textContent='Ver '+(candle?'vela ':'difusor ')+room.querySelector('.grafia').textContent+' · '+item.size+' ↗';
 verse.after(link);
 return {title,location:title.textContent,notes:item.short,verse,link}
});
let choice=2,phase=-1;
const narrow=matchMedia('(max-width:760px) and (orientation:portrait), (max-aspect-ratio:10/11)'), reduce=matchMedia('(prefers-reduced-motion:reduce)');
const header=document.getElementById('topo'),bottom=document.querySelector('.mobile-conversion');
const modal=document.getElementById('filme-amevuri'),classic=modal.querySelector('video');
const rail=hero.parentElement, hint=find('.casa-entrada .casa-tipo'),originalHint=hint.textContent;
const music=new Audio();
music.loop=true;music.preload='none';music.hidden=true;hero.append(music);
const soundHint=document.createElement('span');
soundHint.className='casa-aviso-som';soundHint.setAttribute('role','status');
soundHint.hidden=true;hero.append(soundHint);
const muteKey='amevuri.casa.semSom';
let soundState='auto',musicRequest=0;
try{if(sessionStorage.getItem(muteKey)==='1')soundState='off'}catch{}
// The first two seconds contain only the flame. Scrolling drives the rest of the camera path.
const flame=2.05, end=39.96, clamp=n=>Math.max(0,Math.min(n,1));
const autoAllowed=()=>!reduce.matches&&!navigator.connection?.saveData;
let mode=autoAllowed()?'flame':'still',visible=false,broken=false,manualPause=false;
let scene=-1,phaseTime=0,raf=0,currentSrc='',loaded=false,leaving=false,blocked=false;
let top=0,travel=0,ratio=0,target=0,position=0,lastTick=0,measureFrame=0,aligned=null,action=0;
const active=()=>!rail.hidden&&visible&&!leaving&&!document.hidden&&!document.body.matches('.menu-open,.cart-open,.selection-open')&&!document.querySelector('dialog[open]')&&!broken;
const timed=()=>mode==='flame'||mode==='movie';
const scrollFraction=()=>travel?clamp((scrollY-top)/travel):0;
const timeAt=p=>p===0?0:flame+p*(end-flame);
const fractionAt=t=>clamp((t-flame)/(end-flame));
function label(button,text){button.setAttribute('aria-label',text);button.title=text}
function buttons(){
 const running=timed()&&!manualPause&&!blocked;
 label(play,mode==='end'?'Rever passeio':running?'Pausar passeio':'Reproduzir passeio');
 play.querySelector('path').setAttribute('d',mode==='end'?'M4 11a8 8 0 1 1 2 6M4 4v7h7':running?'M8 5v14M16 5v14':'M8 5v14l11-7Z');
 const enabled=soundState==='auto'||soundState==='on';
 const text=enabled?'Desligar som':'Ativar som';
 label(sound,text);
 sound.querySelector('span').textContent=soundState==='auto'?'Som ao rolar':text;
 sound.setAttribute('aria-pressed',String(enabled));
 sound.dataset.estado=soundState;
 const showHint=soundState==='blocked'&&active()&&mode!=='end'&&!manualPause;
 if(showHint&&soundHint.hidden)soundHint.textContent=matchMedia('(pointer:fine)').matches?'Clique na cena para ouvir a trilha':'Toque na cena para ouvir a trilha';
 soundHint.hidden=!showHint;
}
// A separate local soundtrack keeps playing forward through pauses in scrolling and reverse seeks.
function syncMusic(){
 if(soundState!=='on'||manualPause||!active()||mode==='end'){
  ++musicRequest;music.pause();return;
 }
 if(!music.paused)return;
 if(!music.src)music.src='/assets/casa/trilha.mp4';
 const id=++musicRequest;
 music.play().catch(e=>{
  if(id!==musicRequest||e.name==='AbortError')return;
  soundState=e.name==='NotAllowedError'?'blocked':'off';
  buttons();
 });
}
function startMusic(){
 if((soundState!=='auto'&&soundState!=='blocked')||!active()||manualPause||mode==='end')return;
 soundState='on';syncMusic();buttons();
}
// A wheel or swipe may not grant audio permission. Retry on the next valid
// gesture inside the film, never on a navigation link or after an explicit mute.
function retryMusic(event){
 if(!event.isTrusted||soundState!=='blocked'||event.target.closest('a,#casa-som,#casa-play'))return;
 startMusic();
}
hero.addEventListener('touchend',retryMusic,{passive:true});
hero.addEventListener('click',retryMusic);
hero.addEventListener('touchmove',event=>{
 if(event.isTrusted&&event.touches.length===1&&soundState==='auto'&&!isFull())startMusic();
},{passive:true});
window.addEventListener('keydown',event=>{
 if(!event.isTrusted||event.defaultPrevented||event.ctrlKey||event.altKey||event.metaKey||isFull())return;
 if(event.key===' '&&event.target.closest?.('button,input,textarea,select'))return;
 const down=['ArrowDown','PageDown',' '].includes(event.key)&&!event.shiftKey;
 const up=scrollY>top&&(['ArrowUp','PageUp'].includes(event.key)||(event.key===' '&&event.shiftKey));
 if(down||up)startMusic();
});
function paint(t){
 phaseTime=t;
 const ease=(a,b)=>{const q=clamp((t-a)/(b-a));return q*q*(3-2*q)};
 const i=starts.slice(1,5).reduce((k,v)=>k+Number(t>=v),0);
 // The portrait master follows the product once we enter the first room.
 const pos=narrow.matches?42+40*ease(3,7)-32*ease(7.5,11):66-15*ease(2,7)+16*ease(7.6,12.9)-14*ease(16.8,19.3)+11*ease(24,26.25);
 hero.style.setProperty('--foco',pos.toFixed(1)+'%');
 const step=i===0?0:t<closeups[i]?1:2;
 if(i!==scene||step!==phase){
  scene=i;phase=step;hero.dataset.cena=i;
  choice=i||2; // The opening candle is Luz, including when scrolling back to it.
  rooms.forEach((room,k)=>{
   room.hidden=k!==i-1;
   if(room.hidden)return;
   const d=items[k];
   d.title.textContent=step===1?d.location+' · '+d.notes:d.location;
   d.link.hidden=step!==2;d.verse.hidden=step===2;
  });
  pearls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.essencia.toUpperCase()===scents[choice-1])));
  chapters.forEach((el,k)=>el.setAttribute('aria-pressed',String(k===step)));
 }
 hero.style.setProperty('--andou',((travel?fractionAt(t):clamp(t/40))*100).toFixed(1)+'%');
 const last=t>=38.1;
 const lead=i===0;
 const focus=document.activeElement;
 if(story.contains(focus)&&(last||!i||focus.closest('[hidden]')))chapters[step].focus({preventScroll:true});
 if(intro.hidden===lead)intro.hidden=!lead;
 if(story.hidden!==(!i||last))story.hidden=!i||last;
 if(i)story.style.opacity=mode==='movie'?String(1-ease(starts[i+1]-(i===4?2.6:.91),starts[i+1]-(i===4?1.92:.2))):'1';
 if(outro.hidden===last)outro.hidden=!last;
 const destination=last?'Ver produtos':'Pular entrada';
 if(skip.textContent!==destination)skip.textContent=destination;
}
function request(){
 if(!raf&&active())raf=requestAnimationFrame(update);
}
function update(now){
 raf=0;
 if(!active()||!loaded)return;
 if(timed()&&!manualPause){
  if(mode==='flame'&&video.currentTime>=flame)video.currentTime=0;
  position=video.currentTime;
  // Keep a user-started screening aligned so the next gesture continues from this frame.
  if(mode==='movie'&&travel&&scrollY>=top&&scrollY<=top+travel)align(position);
  paint(position);
  if(!video.paused)request();
  return;
 }
 // One seek at a time. If a swipe covers several frames, render the newest position next.
 if(video.seeking)return;
 const dt=lastTick?Math.min(.12,(now-lastTick)/1000):1/60;
 lastTick=now;
 if(mode!=='scrub'||Math.abs(target-position)<.045)position=target;
 else position+=(target-position)*(1-Math.exp(-dt*15));
 if(Math.abs(video.currentTime-position)>.014)video.currentTime=position;
 paint(position);
 if(position!==target)request();
 else lastTick=0;
}
// Some hosts return a full 200 even for a byte range. The browser can then
// play the MP4 but cannot seek it. Reuse that response as a seekable Blob.
let pending=null,filmUrl='',warmup=null;
function stopWarmup(){
 if(!warmup)return;
 warmup.pause();warmup.removeAttribute('src');warmup.load();warmup.remove();warmup=null;
}
function showWarmup(){
 if(!pending||!active()||mode!=='flame'||manualPause||warmup)return;
 // The same opening frames, without re-encoding, while the full film loads.
 warmup=document.createElement('video');
 warmup.muted=true;warmup.playsInline=true;warmup.loop=true;
 warmup.setAttribute('aria-hidden','true');
 warmup.src=currentSrc.replace('/rolagem','/chama');
 video.before(warmup);
 warmup.play().catch(()=>{});
}
async function load(){
 const next='/assets/casa/rolagem'+(narrow.matches?'-celular':'')+'.mp4';
 if(currentSrc===next)return;
 pending?.abort();stopWarmup();
 const task=pending=new AbortController();
 currentSrc=next;loaded=false;
 ++action;
 video.pause();video.removeAttribute('src');video.load();
 if(filmUrl){URL.revokeObjectURL(filmUrl);filmUrl=''}
 const timer=setTimeout(showWarmup,350);
 try{
  const response=await fetch(next,{headers:{Range:'bytes=0-1'},signal:task.signal});
  if(response.status===200){
   const file=await response.blob();
   if(pending!==task)return;
   if(file.size)filmUrl=URL.createObjectURL(file);
  }else await response.body?.cancel();
 }catch{
  // Native video remains available if the probe or Blob API is unavailable.
 }finally{clearTimeout(timer)}
 if(pending!==task)return;
 pending=null;
 video.muted=true;video.preload='auto';video.src=filmUrl||next;video.load();
 sync();
}
function sync(){
 const can=active(),run=can&&timed()&&!manualPause;
 video.autoplay=run;
 if(can&&(mode!=='still'||currentSrc))load();
 syncMusic();
 if(!run||mode!=='flame')stopWarmup();
 if(pending){buttons();return}
 if(!run){
  ++action;
  if(!video.paused)video.pause();
  if(!can){cancelAnimationFrame(raf);raf=0}
  else request();
  buttons();return;
 }
 if(!video.paused){buttons();request();return}
 const token=++action;
 video.play().catch(e=>{
  if(action!==token||e.name==='AbortError')return;
  blocked=true;buttons();
 });
 buttons();
}
function setFrame(t){
 target=position=t;lastTick=0;
 if(loaded)video.currentTime=t;
 paint(t);request();
}
// Align chapter shortcuts and opt-in playback without treating their scroll events as gestures.
function align(t){
 if(!travel||isFull())return;
 const y=Math.round(top+travel*fractionAt(t));
 aligned=y;ratio=fractionAt(t);
 if(Math.abs(scrollY-y)>0.5)window.scrollTo({top:y,behavior:'instant'});
}
function followScroll(event){
 if(rail.hidden||isFull())return;
 if(!travel){
  if(event?.isTrusted&&scrollY>top&&soundState==='auto')startMusic();
  return;
 }
 if(aligned!==null&&Math.abs(scrollY-aligned)<1.5)return;
 aligned=null;
 const next=scrollFraction();
 if(next===ratio)return;
 ratio=next;
 const previous=mode;
 blocked=false;
 target=timeAt(next);
 if(next===0){
  mode=manualPause?'still':'flame';
  if(loaded||visible)setFrame(0);
 }else{
  mode=next===1?'end':'scrub';
  if(previous==='movie'||previous==='flame')position=Math.max(flame,video.currentTime);
  if(leaving||!visible||next===1)position=target;
 }
 // Ignore measurements, in-page shortcuts, playback alignment and jumps past the film.
 if(event?.isTrusted&&next>0&&next<1&&soundState==='auto')startMusic();
 if(previous!==mode)sync();
 else request();
}
function measure(){
 measureFrame=0;
 if(rail.hidden||isFull())return;
 const oldTravel=travel,oldTop=top;
 const head=header?.offsetHeight||0,foot=bottom?.offsetHeight||0;
 hero.style.setProperty('--cabeca',head+'px');
 hero.style.setProperty('--atalhos',foot+'px');
 const use=autoAllowed()&&!broken&&CSS.supports('position','sticky')&&innerHeight-head-foot>=parseFloat(getComputedStyle(hero).minHeight)-2;
 rail.classList.toggle('rolavel',use);
 const h=hero.offsetHeight;
 top=Math.max(0,Math.round(rail.getBoundingClientRect().top+scrollY-head));
 travel=use?Math.min(4200,Math.round(h*(narrow.matches?3.65:4.1))):0;
 rail.style.setProperty('--percurso',travel+'px');
 hint.textContent=use?'Role para entrar no universo AMEVURI':originalHint;
 if(oldTravel&&travel&&scrollY>=oldTop&&scrollY<=oldTop+oldTravel&&oldTravel!==travel)align(phaseTime);
 else if(!travel&&mode==='flame')mode='movie';
 else if(travel&&!oldTravel&&mode==='movie'&&phaseTime<flame)mode='flame';
 if(!travel)ratio=0;
 followScroll();
}
function queueMeasure(){if(!measureFrame)measureFrame=requestAnimationFrame(measure)}
window.addEventListener('scroll',followScroll,{passive:true});
window.addEventListener('resize',queueMeasure,{passive:true});
video.addEventListener('loadedmetadata',()=>{
 if(pending)return;
 loaded=true;
 if(mode==='scrub')position=target;
 if(position>0)video.currentTime=position;
 if(!timed())request();
});
video.addEventListener('loadeddata',stopWarmup);
video.addEventListener('playing',()=>{
 if(!active()||!timed()||manualPause){sync();return}
 blocked=false;buttons();request();
});
video.addEventListener('seeked',request);
video.addEventListener('ended',()=>{
 if(!timed())return;
 if(mode==='flame'){setFrame(0);sync();return}
 mode='end';setFrame(end);align(end);sync();
});
video.addEventListener('error',()=>{
 if(pending||!video.src)return;
 if(filmUrl){
  URL.revokeObjectURL(filmUrl);filmUrl='';
  loaded=false;video.src=currentSrc;video.load();sync();return;
 }
 stopWarmup();
 broken=true;video.hidden=true;bar.hidden=true;measure();paint(0);sync();
});
play.onclick=()=>{
 leaving=false;
 if(mode==='end'){
  manualPause=blocked=false;mode='movie';align(0);setFrame(0);sync();return;
 }
 if(timed()&&!manualPause&&!blocked){
  manualPause=true;
  setFrame(video.currentTime);
  if(mode==='movie')align(position);
 }else{
  manualPause=blocked=false;mode='movie';setFrame(position);
 }
 if(!manualPause&&soundState==='blocked')startMusic();
 sync();
};
sound.onclick=()=>{
 const mute=soundState==='on'||soundState==='auto';
 soundState=mute?'off':'on';
 try{if(mute)sessionStorage.setItem(muteKey,'1');else sessionStorage.removeItem(muteKey)}catch{}
 buttons();syncMusic();
};
function returnToFilm(focus){
 rail.hidden=false;visible=true;
 leaving=blocked=false;
 if(!isFull()){
  window.scrollTo({top:0,behavior:'instant'});
  aligned=0;ratio=0;measure();
 }
 mode=!travel||isFull()?'movie':'flame';
 if(!broken)load();
 setFrame(0);sync();
 if(focus)chapters[0].focus({preventScroll:true});
}
const openCollection=typeof criarAberturasColecoes==='function'&&criarAberturasColecoes(returnToFilm);
async function showCollection(i,step){
 if(!openCollection){location.href=rooms[i-1].querySelector('a').href;return}
 leaving=true;sync();
 if(isFull())await closeFull();
 rail.hidden=true;
 openCollection(scents[i-1].toLowerCase(),step);
}
pearls.forEach(b=>b.onclick=()=>showCollection(scents.indexOf(b.dataset.essencia.toUpperCase())+1,1));
chapters.forEach((b,k)=>b.onclick=()=>k?showCollection(choice,k):returnToFilm(true));
function isFull(){return document.fullscreenElement===hero||hero.classList.contains('ampliado')}
function fullState(){label(expand,isFull()?'Sair da tela cheia':'Tela cheia');
 if(isFull()){if(mode==='flame')mode='movie'}
 else{measure();if(!leaving)align(phaseTime)}
 sync()}
function closeFull(){
 if(document.fullscreenElement===hero)return document.exitFullscreen().catch(()=>{});
 hero.classList.remove('ampliado');fullState();
}
expand.onclick=async()=>{
 if(isFull())return closeFull();
 try{await hero.requestFullscreen()}catch{hero.classList.add('ampliado')}
 fullState();
};
document.addEventListener('fullscreenchange',fullState);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&hero.classList.contains('ampliado'))closeFull()});
hero.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',async e=>{
 if(e.metaKey||e.ctrlKey||e.button||e.shiftKey)return;
 const dest=document.querySelector(a.hash);if(!dest)return;
 e.preventDefault();leaving=true;sync();
 if(isFull())await closeFull();
 if(location.hash!==a.hash)history.pushState(null,'',a.hash);
 dest.setAttribute('tabindex','-1');dest.focus({preventScroll:true});dest.scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
 // Scroll events resume the film only once the visitor returns to the opening.
 if(!visible)leaving=false;
}));
function showHash(){
 if(!['#aromas','#rituais','#destaques','#curadoria','#casa'].includes(location.hash))return;
 const hash=location.hash;requestAnimationFrame(()=>{if(location.hash===hash)(hash==='#casa'?rail:document.querySelector(hash))?.scrollIntoView({block:'start',behavior:'instant'})});
}
window.addEventListener('hashchange',showHash);
window.addEventListener('pageshow',e=>{
 if(!e.persisted&&performance.getEntriesByType('navigation')[0]?.type==='navigate')showHash();
 measure();sync()
});
window.addEventListener('pagehide',event=>{
 stopWarmup();video.pause();music.pause();classic.pause();
 if(!event.persisted){
  pending?.abort();pending=null;
  if(filmUrl)URL.revokeObjectURL(filmUrl);
 }
});
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(entries=>{
 const entry=entries[entries.length-1];
 visible=entry.isIntersecting&&entry.intersectionRatio>=(visible ? .15 : .4);
 if(!visible)leaving=false;
 if(visible&&!isFull())followScroll();
 sync()
},{threshold:[0,.15,.4,.5]}).observe(hero);
const resize=new ResizeObserver(queueMeasure);
[header,bottom].filter(Boolean).forEach(x=>resize.observe(x));
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
const dialogs=new MutationObserver(sync);
document.querySelectorAll('dialog').forEach(x=>dialogs.observe(x,{attributes:true,attributeFilter:['open']}));
reduce.addEventListener('change',()=>{
 mode=autoAllowed()&&!manualPause?'flame':'still';target=position=phaseTime;measure();sync();
});
narrow.addEventListener('change',()=>{if(currentSrc){load();sync()}queueMeasure()});
document.querySelector('[data-cinema-filme]').onclick=()=>{
 classic.src='/assets/rituais/quatro-paisagens.mp4';modal.showModal();sync();classic.play().catch(()=>{})
};
modal.querySelector('button').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('close',()=>{classic.pause();classic.removeAttribute('src');classic.load();sync()});
const kit=window.AMEVURI_CART?.PRODUCTS?.['kit-descoberta'];
if(kit)document.querySelector('.descobrir-casa a span').textContent='4 aromas · '+window.AMEVURI_CART.money(kit.price);
bar.hidden=false;choices.hidden=false;video.muted=true;measure();buttons();paint(position);
})();
