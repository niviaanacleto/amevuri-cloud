(()=>{
'use strict';
const wrap=document.getElementById('historia-luz');
if(!wrap)return;
const one=s=>wrap.querySelector(s), all=s=>[...wrap.querySelectorAll(s)];
const scene=one('.universo'), stageBox=one('.quadro-luz'), frame=one('#fotograma'), video=one('#universo13');
const fallback=one('.cena-reserva'),toggle=one('#heroSwitch'),notice=one('.aviso-olfativo');
const cards=all('.capitulo'),steps=all('.cortes button'),aromas=all('.essencias button');
const pref=matchMedia('(prefers-reduced-motion: reduce)'), narrow=matchMedia('(max-width:599px), (max-width:760px) and (min-height:496px), (max-aspect-ratio:11/10)');
const header=document.getElementById('topo'),bar=document.querySelector('.mobile-conversion');
const film=document.getElementById('filme-amevuri'),movie=film.querySelector('video');
const notes={
    luz:{nome:'Luz', capítulo:'O frescor', titulo:['Limão siciliano','& hortelã.'], texto:'Na casca do limão, um raio de sol. Nas folhas de hortelã, o frescor de uma janela aberta.',
      fim:['O dia passa.','O perfume fica.'], ritual:'Vareta por vareta, o frescor de Luz se espalha pela casa. E fica à sua espera na volta.'},
    raiz:{nome:'Raiz', capítulo:'O calor', titulo:['Cumaru','& sândalo.'], texto:'O sol aquece a madeira. No ar, a doçura do cumaru se mistura ao toque macio do sândalo.',
      fim:['A tarde cai.','A sala acolhe.'], ritual:'Entre a poltrona e o livro aberto, as varetas deixam no ar o calor das madeiras.'},
    flor:{nome:'Flor', capítulo:'As pétalas', titulo:['Sakura','& musk.'], texto:'A brisa solta as pétalas da cerejeira. O musk guarda na pele da casa a delicadeza da flor.',
      fim:['A brisa passa.','A flor fica.'], ritual:'Pelas varetas, a cerejeira perfuma o quarto com a delicadeza de um lençol recém-estendido.'},
    pausa:{nome:'Pausa', capítulo:'A brisa', titulo:['Green','Tea.'], texto:'Uma gota de orvalho na folha de chá. Pela janela, a manhã entra devagar.',
      fim:['O chá desperta.','O tempo se abre.'], ritual:'Das varetas vem o frescor do chá verde. Entre um gesto e outro, um instante só seu.'}
  };
const catalog=window.colecoesLocais||[],products=window.produtosLocais||[],cart=window.AMEVURI_CART;
const product=k=>products.find(p=>p.tag===k.toUpperCase()&&p.number===6);
const collection=k=>catalog.find(c=>c.id===k.toUpperCase());
if(!aromas.every(b=>collection(b.dataset.essencia)&&product(b.dataset.essencia)))return;
const price=p=>cart?.money?.(cart?.PRODUCTS?.[p.sku]?.price??p.price)??('R$ '+p.price.toFixed(2).replace('.',','));
const kit=cart?.PRODUCTS?.['kit-descoberta'];
if(kit)document.querySelector('.descobrir-casa a span').textContent='4 aromas · '+price({sku:kit.id,price:kit.price});
const ctx=frame.getContext('2d'),canDraw=ctx&&typeof cenasAmevuri==='function';
const makeCanvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const stops=[0,.447,1],limit=n=>Math.max(0,Math.min(n,1));
const chapter=p=>p<.18?0:p<.602?1:2;
const smooth=(a,b,v)=>{const x=limit((v-a)/(b-a));return x*x*(3-2*x)};
let current='luz',active=-1,progress=0,goal=0,lastFrame=0,clock=0,raf=0,lastMove=0;
let top=0,travel=0,raw=0,startY=0,turn=0,view=true,force=false,manual=null,scrollStop=null;
let mouse=0,pan=0,still=pref.matches||!!navigator.connection?.saveData,requestedPlay=false;
let draw=null,previous=null,fade=0,opening=0,loading='',fallbackMode=!canDraw;
let measuring=false;
const pictures=new Map();
function picture(url){
 if(!pictures.has(url))pictures.set(url,new Promise((resolve,reject)=>{
  const img=new Image();img.decoding='async';img.onload=()=>resolve(img);
  img.onerror=()=>{pictures.delete(url);reject(new Error('Imagem indisponível'))};img.src=url;
 }));
 return pictures.get(url)
}
function renderTexts(key){
 const n=notes[key],col=collection(key),p=product(key);
 wrap.dataset.aroma=key;
 for(const b of aromas)b.setAttribute('aria-pressed',String(b.dataset.essencia===key));
 const sign=one('.citrus .grafia');sign.dataset.nome=col.id;sign.textContent=n.nome;
 one('.citrus .acorde').textContent=col.name;
 one('.citrus .desc').textContent=n.texto;
 const link=one('.citrus .escolhas a');link.href=col.url;link.textContent='Conhecer '+n.nome;
 const [first,second]=n.fim,em=document.createElement('em');em.textContent=second;
 one('.aguas h2').replaceChildren(first,document.createElement('br'),em);
 one('.aguas .linha').textContent='Difusor '+n.nome+' · 100 ml · '+price(p);
 one('.aguas .desc').textContent=n.ritual;
 const shop=one('.aguas .escolhas a');
 shop.href=col.url+'#ritual-6';shop.textContent='Ver difusor '+n.nome;
 shop.setAttribute('aria-label','Ver difusor '+n.nome+' de 100 ml por '+price(p));
 fallback.src=p.img;steps[1].textContent='O aroma';
}
function selectShop(key){
 const id=key.toUpperCase();
 const sample=document.querySelector('[data-tone="'+id+'"]');
 if(sample&&sample.getAttribute('aria-pressed')!=='true')sample.click();
 const b=[...document.querySelectorAll('#filmScents button')].find(b=>b.textContent.trim().toUpperCase()===id);
 if(b&&b.getAttribute('aria-pressed')!=='true')b.click();
 else if(window.amevuriAroma!==id)document.dispatchEvent(new CustomEvent('amevuri:selecionar',{detail:id}))
}
function point(i){
 if(active===i)return;
 active=i;wrap.dataset.etapa=i;wrap.classList.toggle('claro',i===1);
 cards.forEach((card,j)=>{const off=j!==i;card.inert=off;card.setAttribute('aria-hidden',String(off));steps[j].setAttribute('aria-pressed',String(!off))});
 if(i>0)notice.textContent='Coleção '+notes[current].nome+' · '+(i===1?collection(current).name:'Difusor 100 ml');
}
function reserve(){
 fallbackMode=true;previous=null;loading='';draw?.liberar();draw=null;
 wrap.classList.add('sem-canvas');frame.hidden=true;fallback.hidden=false;
 progress=stops[chapter(goal)];point(chapter(progress));request(true)
}
async function prepare(k){
 if(!canDraw||fallbackMode)return;
 if(loading===k)return;
 const sequence=++turn;loading=k;
 try{
  const [notas,frasco,lago,bruma,aguas]=await Promise.all([
    picture(collection(k).img),picture(product(k).img),
    k==='luz'?picture('/assets/rituais/lago.webp'):null,
    picture('/assets/rituais/perfume2.webp'),
    k==='luz'?null:picture('/assets/colecoes/aguas.webp')
  ]);
  if(sequence!==turn||k!==current)return;
  const renderer=cenasAmevuri(ctx,{notas,frasco,lago,bruma,aguas,essencia:k},makeCanvas);
  if(draw&&active>0&&!still){
   previous=makeCanvas(frame.width,frame.height);previous.getContext('2d').drawImage(frame,0,0);fade=clock;
   if(active===2&&progress>.85)opening=clock+1.35;
  }
  draw?.liberar();draw=renderer;loading='';request(true)
 }catch(e){if(sequence===turn)reserve()}
}
function choose(k){
 if(k!==current){
   current=k;renderTexts(k);prepare(k);
   notice.textContent='Coleção '+notes[k].nome+' · '+collection(k).name;
   if(active>0&&!still)cards[active].animate?.([{opacity:.45,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:360,easing:'ease-out'})
 }
 selectShop(k);
 if(active===0)go(1);else if(!travel)go(active);else request(true)
}
function visible(){return view&&!document.hidden&&!film.open&&!document.body.classList.contains('cart-open')&&!document.body.classList.contains('menu-open')}
function player(){
 const play=visible()&&!still&&progress<.26;
 if(play){
  if(!video.hasAttribute('src'))video.src='/assets/rituais/chama.mp4';
  if(video.paused&&!requestedPlay){
   requestedPlay=true;
   video.play().catch(err=>{
    if(err.name==='NotAllowedError'&&visible()&&progress<.26){still=true;playIcon()}
   }).finally(()=>requestedPlay=false)
  }
 }else if(!video.paused)video.pause()
}
function playIcon(){
 toggle.setAttribute('aria-label',still?'Animar a cena':'Pausar animação');
 toggle.setAttribute('title',toggle.getAttribute('aria-label'));
 toggle.querySelector('path').setAttribute('d',still?'M7 5L19 12 7 19Z':'M9 5V19M15 5V19')
}
function sync(){
 player();playIcon();
 if(!visible()){cancelAnimationFrame(raf);raf=0;lastFrame=0}
 else request(true)
}
function request(refresh=false){
 if(refresh)force=true;
 if(!raf&&visible())raf=requestAnimationFrame(update)
}
function reveal(){
 if(!previous)return;
 const u=smooth(0,.75,clock-fade);
 if(still||u>=1||previous.width!==frame.width||previous.height!==frame.height){previous=null;return}
 ctx.save();ctx.globalAlpha=1-u;ctx.drawImage(previous,0,0);
 const x=frame.width*(.99-.91*u),y=frame.height*.55;
 const g=ctx.createRadialGradient(x,y,0,x,y,frame.width*.39);
 g.addColorStop(0,'#fff2c443');g.addColorStop(1,'#fff4d000');
 ctx.globalCompositeOperation='screen';ctx.globalAlpha=Math.sin(Math.PI*u);ctx.fillStyle=g;
 ctx.fillRect(0,0,frame.width,frame.height);ctx.restore()
}
function paint(){
 const p=progress;
 point(chapter(p));
 const out=active===0?smooth(.055,.18,p):active===1?smooth(.49,.602,p):0;
 const arrival=active===0?1:active===1?smooth(.18,.27,p):smooth(.602,.7,p);
 const card=cards[active];card.style.opacity=still?'1':String(1-.78*Math.max(out,1-arrival));
 card.style.transform=still?'none':'translateY('+((1-arrival-out)*20)+'px)';
 video.style.transform='scale('+(1+.20*smooth(0,.22,p))+')';
 if(!draw||fallbackMode)return;
 if(still||p<.76)opening=0;
 const phase=opening>clock?Math.min(p,.692+.308*smooth(0,1.35,clock+1.35-opening)):p;
 draw(frame.width,frame.height,phase,clock,pan,narrow.matches);reveal()
}
function update(t){
 raf=0;if(!visible())return;
 if(!force&&t-lastFrame<(narrow.matches?37:30)){request();return}
 const dt=lastFrame?Math.min(.074,(t-lastFrame)/1000):.032;
 lastFrame=t;force=false;
 if(!still){clock+=dt;pan+=(mouse-pan)*Math.min(1,dt*6)}
 if(travel&&manual===null&&t-lastMove>160)goal=stops[chapter(raw)];
 const was=progress<.26;
 const ready=!!draw&&!loading||fallbackMode;
 if(ready||goal===0){
  if(still||fallbackMode)progress=stops[chapter(goal)];
  else if(Math.abs(goal-progress)<.0008)progress=goal;
  else progress+=(goal-progress)*(1-Math.exp(-dt*(manual!==null?5.8:8.2)))
 }
 if(was!==(progress<.26))player();
 try{paint()}catch{reserve();return}
 // Once the candle is visible its own video is enough. Never repaint a hidden tab.
 if(!still&&!fallbackMode&&(progress>.0001||previous||goal>0&&ready))request()
}
function observeScroll(){
 if(!travel)return;
 const next=limit((scrollY-top)/travel);
 if(manual!==null){
   if(Math.abs(scrollY-startY)<2)return;
   manual=null;
 }
 if(Math.abs(next-raw)<.0001)return;
 raw=next;lastMove=performance.now();goal=raw;
 if(goal>0&&!draw)prepare(current);
 request();
 clearTimeout(scrollStop);scrollStop=setTimeout(()=>{if(manual===null&&travel){goal=stops[chapter(raw)];request(true)}},175)
}
function go(i){
 if(i>0){prepareIfNeeded();selectShop(current)}
 goal=stops[i];manual=i;
 // Scrolling inside the pinned opening only changes the shot. No movement of the page content.
 if(travel){
  raw=goal;startY=Math.round(top+travel*goal);
  window.scrollTo({top:startY,behavior:'instant'});
 }else startY=scrollY;
 if(!travel&&scene.getBoundingClientRect().top<header.offsetHeight-6)
  window.scrollTo({top:Math.max(0,top),behavior:'instant'});
 if(still||fallbackMode){progress=goal;point(i)}
 request(true)
}
function prepareIfNeeded(){if(!loading&&!draw)prepare(current)}
function measure(){
 measuring=false;
 const h=header.offsetHeight,foot=bar?.offsetHeight||0;
 wrap.style.setProperty('--cab',h+'px');wrap.style.setProperty('--rodape',foot+'px');
 const zap=document.querySelector('.amevuri-whatsapp');
 const safeRight=(!foot&&zap?.offsetWidth)?Math.max(0,scene.getBoundingClientRect().right-parseFloat(getComputedStyle(scene).paddingRight)-zap.getBoundingClientRect().left+14):0;
 wrap.style.setProperty('--folga-zap',Math.ceil(safeRight)+'px');
 const sh=scene.offsetHeight,room=innerHeight-h-foot;
 const before=travel,oldTop=top;
 top=wrap.getBoundingClientRect().top+scrollY-h;
 const fits=sh<=room+2&&sh>=room-150;
 travel=!pref.matches&&!navigator.connection?.saveData&&fits&&CSS.supports('position','sticky')?Math.round(sh*(narrow.matches?.93:1.34)):0;
 wrap.style.setProperty('--altura-cena',sh+'px');wrap.style.setProperty('--percurso',travel+'px');
 wrap.classList.toggle('fixo',travel>0);
 const w=stageBox.clientWidth,ht=stageBox.clientHeight;
 if(w>0&&ht>0){
  const dpr=Math.min(devicePixelRatio||1,narrow.matches?2:1.5,1800/w,1180/ht);
  const ww=Math.max(1,Math.round(w*dpr)),hh=Math.max(1,Math.round(ht*dpr));
  if(ww!==frame.width||frame.height!==hh){frame.width=ww;frame.height=hh;previous=null}
  if(narrow.matches){
   const vw=Math.max(w,ht*1906/825);
   video.style.objectPosition=limit((.7268*vw-.5*w)/Math.max(1,vw-w))*100+'% 15%';
  }else video.style.objectPosition='';
 }
 if(before&&(travel!==before||Math.abs(oldTop-top)>2)&&scrollY>=oldTop-2&&scrollY<oldTop+before+2){
  goal=raw=progress=stops[Math.max(0,active)];
  startY=Math.max(0,top+travel*goal);window.scrollTo({top:startY,behavior:'instant'});manual=active;
 }else if(!before&&travel&&active>0&&scrollY<=top+4){
  manual=active;startY=top+travel*stops[active];window.scrollTo({top:startY,behavior:'instant'})
 }else if(!travel&&before)goal=progress=stops[Math.max(0,active)];
 if(travel&&manual===null){raw=-1;observeScroll()}
 request(true)
}
function queueMeasure(){if(!measuring){measuring=true;requestAnimationFrame(measure)}}
wrap.classList.add('pronto');renderTexts(current);point(0);
video.muted=true;
if(!canDraw)reserve();
aromas.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.essencia)));
steps.forEach((b,i)=>b.addEventListener('click',()=>go(i)));
one('.citrus a[href="#cena-ritual"]').addEventListener('click',e=>{
 e.preventDefault();go(2);
 if(e.detail===0)steps[2].focus({preventScroll:true})
});
one('.aguas a[href="#rituais"]').addEventListener('click',()=>selectShop(current));
one('.guia-luz').addEventListener('click',()=>selectShop(current));
toggle.addEventListener('click',()=>{
 still=!still;if(still){goal=progress=stops[active];previous=null;opening=0}
 sync()
});
scene.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!still)mouse=e.clientX/innerWidth*2-1},{passive:true});
scene.addEventListener('pointerleave',()=>mouse=0);
pref.addEventListener('change',()=>{still=pref.matches||!!navigator.connection?.saveData;measure();sync()});
document.addEventListener('visibilitychange',sync);
window.addEventListener('scroll',observeScroll,{passive:true});
window.addEventListener('resize',queueMeasure);
// A seção pedida pelo visitante tem prioridade sobre o reenquadramento da abertura.
function showSection(){
 const hash=location.hash;
 if(hash!=='#aromas'&&hash!=='#rituais')return;
 requestAnimationFrame(()=>{
  if(location.hash!==hash)return;
  const target=document.getElementById(hash.slice(1));
  if(!target)return;
  target.scrollIntoView({behavior:'instant',block:'start'});
 })
}
window.addEventListener('hashchange',showSection);
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const link=e.target.closest('a[href]');
 if(link&&link.hash&&link.href===location.href)showSection()
});
window.addEventListener('pageshow',e=>{
 queueMeasure();sync();
 if(!e.persisted&&performance.getEntriesByType('navigation')[0]?.type==='navigate')showSection()
});
window.addEventListener('pagehide',()=>{video.pause();movie.pause()});
const sizes=new ResizeObserver(queueMeasure);
[scene,header,bar].filter(Boolean).forEach(el=>sizes.observe(el));
new IntersectionObserver(([item])=>{view=item.isIntersecting;sync()}).observe(scene);
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
document.fonts.ready.then(queueMeasure);
document.querySelector('[data-cinema-filme]').addEventListener('click',()=>{
 movie.src='/assets/rituais/quatro-paisagens.mp4';film.showModal();sync();movie.play().catch(()=>{})
});
film.querySelector('button').addEventListener('click',()=>film.close());
film.addEventListener('click',e=>{if(e.target===film)film.close()});
film.addEventListener('close',()=>{movie.pause();movie.removeAttribute('src');movie.load();sync()});
measure();sync();
})();
