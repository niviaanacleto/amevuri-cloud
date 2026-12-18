(()=>{
const $=s=>document.querySelector(s),cart=window.AMEVURI_CART,photos={"difusor-pausa-150":"assets/colecoes/7b12319fb5b51d46.webp","difusor-sakura-150":"assets/colecoes/70e24881ff5dbf92.png","difusor-luz-150":"assets/colecoes/9c7a626008670d59.webp","difusor-cumaru-150":"assets/colecoes/045dbd71c57b5575.png","home-pausa-vidro-250":"assets/colecoes/AMEVURI-Pausa-Luxe-250ml.webp","home-luz-vidro-250":"assets/colecoes/AMEVURI-Luz-Luxe-250ml.webp"},scene=$('#scene'),sea=$('#sea'),modal=$('#ficha'),box=$('#ficha article'),pause=$('#pause')
const aroma=['LUZ','FLOR','PAUSA','RAIZ'],videos={FLOR:[9,10,13,11,12,2],RAIZ:[4,5,8,6,7,3],PAUSA:[14,15,16,17,18,19],LUZ:[20,21,22,23,24,25]},types=['Velas','Home Parfum','Difusores','Wax Melts','Miniaturas','Seu aroma'],labels=['130 g','PET · 250 mL','Difusor 100ml','80 g','20 g','100 g','Vidro · 250 mL','Difusor 150ml','Refil · 100 mL','Refil · 100 mL'],nums=[2,3,6,4,5,1,3,6,6,3],groups=[[0,5],[1,6,9],[2,7,8],[3],[4]]
let tag=window.amevuriAroma||'LUZ',category=2,variant=2,still=!!navigator.connection?.saveData||matchMedia('(prefers-reduced-motion:reduce)').matches,width,height,seen=false,clock=0,last=0,touched=-10,point=[.5,.8],renderWater
const prod=(v=variant)=>window.produtosLocais.find(p=>p.tag===tag&&p.number===nums[v])
function key(v){let k=prod(v).sku;return v===6?k.replace('-250','-vidro-250'):v===7?k.replace('-100','-150'):v>7?'refil-'+k.replace('-250','-100'):k}
function switcher(i,what,sel){return '<button data-'+what+'="'+i+'" aria-pressed="'+sel+'">'+(what==='tipo'?(i===6&&photos[key(i)]?'Vidro Luxe · 250 mL':labels[i]):aroma[i][0]+aroma[i].slice(1).toLowerCase())+'</button>'}
const menu=()=>aroma.map((x,i)=>switcher(i,'aroma',tag===x)).join('')
const art=()=>window.colecoesLocais.find(c=>c.id===tag).img
const orbit=$('#orbit'),picker=$('#filmScents')
const campaign={5:'raiz.mp4',8:'guardia.mp4'}
const photo=id=>'/assets/rituais/'+id+'.webp'
const clip=(id,reel=true)=>'/assets/rituais/'+(reel&&campaign[id]?campaign[id]:'f'+id+'.mp4')
const mediaPref=matchMedia('(prefers-reduced-motion: reduce)')
let angle=2.35,focus=null,drag=null,suppress=false,freeze=0,exitTimer=0,filter=0
const data=[
 [1,4,9,'Uma chama acesa, o dia em voz baixa.'],
 [2,5,10,'Um gesto antes de abrir a porta.'],
 [3,13,8,'O perfume que fica entre uma visita e outra.'],
 [4,11,6,'A cera se derrete e o perfume se abre.'],
 [5,7,12,'Leve um pouco para casa e sinta com calma.'],
 [0,9,4,'Seu espaço, seu jeito, suas emoções.']
]

// A cena tem 1672 × 941. Reutiliza a própria luz de cada vareta no plano entre os dois percursos.
function varetas(){
 const fundo=$('#lagoon')
 if(!fundo.naturalWidth)return
 const plano=document.createElement('canvas')
 plano.width=380;plano.height=304;plano.className='varetas';plano.setAttribute('aria-hidden','true')
 const pincel=plano.getContext('2d')
 if(!pincel)return
 pincel.translate(-646,-80)
 const perfis=[
  [657,119,668,113,806,377,791,377],
  [703,103,716,99,816,377,802,377],
  [761,85,775,83,832,377,817,377],
  [828,96,841,95,844,377,830,377],
  [893,87,907,89,855,377,840,377],
  [952,105,965,109,868,377,853,377],
  [1004,114,1015,119,881,377,866,377]
 ]
 pincel.beginPath()
 for(const [a,b,c,d,e,f,g,h] of perfis){
  pincel.moveTo(a,b);pincel.quadraticCurveTo((a+c)/2-1,(b+d)/2-2,c,d)
  pincel.lineTo(e,f);pincel.lineTo(g,h);pincel.closePath()
 }
 pincel.clip()
 pincel.drawImage(fundo,0,0,1672,941)
 orbit.prepend(plano)
}
if($('#lagoon').complete&&$('#lagoon').naturalWidth)varetas()
else $('#lagoon').addEventListener('load',varetas,{once:true})

function cleanup(b){
 const video=b?.querySelector('video')
 if(video){video.pause();video.removeAttribute('src');video.load();video.remove()}
}
function positionHint(b){
 const hint=b.querySelector('.hint'),rect=b.getBoundingClientRect(),sr=scene.getBoundingClientRect()
 const x=rect.left+rect.width/2-sr.left,half=hint.offsetWidth/2

 const gap=rect.width*.075+6,above=rect.top-sr.top
 const right=x<width*.29,side=width>=480&&(right||x>width*.71)
 hint.classList.toggle('lateral',side)
 hint.classList.toggle('paraDireita',side&&right)
 hint.style.setProperty('--passagem',(gap+3)+'px')
 if(side){
  const mid=above+rect.height/2,h=hint.offsetHeight/2
  const y=Math.max(h+8,Math.min(height-h-12,mid))
  hint.style.marginLeft=((rect.width/2+gap)*(right?1:-1)-(right?0:half*2))+'px'
  hint.style.top=(y-above-h)+'px';hint.style.bottom='auto'
  hint.classList.remove('acima')
  return
 }
 const xSafe=Math.max(half+9,Math.min(width-half-9,x))
 hint.style.marginLeft=(xSafe-x-half)+'px'
 const below=sr.bottom-rect.bottom
 const useTop=below<hint.offsetHeight+gap+22&&above>below
 hint.style.top=useTop?'auto':'calc(100% + '+gap+'px)'
 hint.style.bottom=useTop?'calc(100% + '+gap+'px)':'auto'
 hint.classList.toggle('acima',useTop)
}
function setFocus(b){
 clearTimeout(exitTimer)
 if(focus===b)return
 if(focus){
  cleanup(focus);focus.classList.remove('focus');focus.setAttribute('aria-expanded','false')
 }
 focus=b
 if(!b){scene.classList.remove('assistindo');return}
 scene.classList.add('assistindo')
 b.classList.add('focus');b.setAttribute('aria-expanded','true')
 positionHint(b)
 if(!modal.open&&Number(b.dataset.first)>0){
  const id=Number(b.dataset.first),v=document.createElement('video')
  v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true')
  v.onplaying=()=>{if(v.isConnected)v.style.opacity='1'}
  if(b.dataset.cat==='0' && videos[b.dataset.colecao]?.[5]){
   // As duas velas compartilham a esfera. O clique acompanha o tamanho em exibição.
   v.loop=false
   v.dataset.tamanho='0'
   v.onended=()=>{
    if(!v.isConnected||focus!==b)return
    const indice=v.dataset.tamanho==='0'?5:0
    const proximo=videos[b.dataset.colecao][indice]
    v.dataset.tamanho=String(indice)
    v.poster=photo(proximo);v.src=clip(proximo,false)
    v.play().catch(()=>{if(v.isConnected)cleanup(b)})
   }
  }
  v.poster=photo(id);v.preload='auto';v.src=clip(id,false)
  b.querySelector('.glass').append(v)
  v.play().catch(()=>{if(v.isConnected)cleanup(b)})
 }
}
const balls=data.map(([cat,first,second,description],i)=>{
 const b=document.createElement('button'),name=types[i]
 b.className='ball';b.type='button';b.dataset.cat=i;b.dataset.first=first
 b.setAttribute('aria-label',name);b.setAttribute('aria-expanded','false')
 b.setAttribute('aria-describedby','dica-ritual-'+i)
 if(cat)b.setAttribute('aria-haspopup','dialog')
 b.innerHTML='<span class="glass"><img draggable="false" alt=""></span><b>'+name+'</b><span class="hint" id="dica-ritual-'+i+'">'+name+'<em></em><em>'+(cat?'Ver filme e comprar':'Iniciar consultoria')+'</em></span>'
 orbit.appendChild(b)
 b.addEventListener('pointerenter',e=>{if(!drag&&e.pointerType==='mouse'&&!modal.open)setFocus(b)})
 b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&focus===b&&!drag){clearTimeout(exitTimer);exitTimer=setTimeout(()=>{if(focus===b&&!b.matches(':hover')&&!b.matches(':focus-visible'))setFocus(null)},100)}})
 b.addEventListener('focus',()=>{if(b.matches(':focus-visible')&&!modal.open)setFocus(b)})
 b.onblur=()=>{if(focus===b)setFocus(null)}
 b.onclick=e=>{
  if(suppress&&e.detail){suppress=false;return}
  const tamanho=b.querySelector('video')?.dataset.tamanho
  setFocus(null)
  if(!cat){location.href='/encontre-seu-aroma';return}
  category=i;variant=i===0&&tamanho==='5'?5:i;choose(b.dataset.colecao)
  ficha()
 }
 return b
})

const destaques=['Raiz','Raiz','Flor','Pausa','Luz','Flor']
const films=['Todas','Raiz','Flor','Luz','Pausa']
function refresh(){
 ;[...picker.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===filter)))
 const hasVideo=!filter||!!videos[films[filter].toUpperCase()]
 scene.querySelector('.mouseR').textContent=hasVideo?'Passe o mouse para assistir':'Passe o mouse para ampliar'
 scene.querySelector('.toqueR').textContent=hasVideo?'Toque para assistir':'Toque para ver o produto'
 balls.forEach((b,i)=>{
  const [cat,,,description]=data[i]
  const name=filter?films[filter]:destaques[i]
  const scent=name.toUpperCase()
  const n=videos[scent]?.[cat?i:0]||0
  b.dataset.colecao=scent
  b.dataset.first=n
  const img=b.querySelector('img')
  const product=cat&&window.produtosLocais.find(p=>p.tag===scent&&p.number===nums[i])
  const src=n?photo(n):cat?window.amevuriImagens[product.sku]:window.colecoesLocais.find(p=>p.id===scent).img
  img.classList.toggle('foto-fixa',!n)
  if(img.getAttribute('src')!==src)img.src=src
  b.querySelector('.hint em').textContent=(cat?name+' · ':'')+description
  b.querySelector('.hint em:last-child').textContent=cat?(n?'Ver filme e comprar':'Ver produto e comprar'):'Iniciar consultoria'
 })
}
films.forEach((name,i)=>{
 const b=document.createElement('button');b.type='button';b.textContent=name
 b.addEventListener('click',()=>{setFocus(null);filter=i;refresh();if(i)choose(name.toUpperCase());freeze=performance.now()+650
 if(!still)for(const ball of balls)ball.querySelector('.glass').animate?.([{opacity:.48,scale:.92},{opacity:1,scale:1}],{duration:300})})
 picker.append(b)
})
refresh()

function choose(next){
 if(!aroma.includes(next))return
 tag=next
 if(window.amevuriAroma!==next)document.dispatchEvent(new CustomEvent('amevuri:selecionar',{detail:next}))
}
document.addEventListener('amevuri:aroma',e=>{if(!modal.open&&aroma.includes(e.detail))tag=e.detail})
box.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const assistir=!!box.querySelector('.midia video')
 if(b.dataset.aroma!=null){choose(aroma[+b.dataset.aroma]);ficha(assistir)}
 if(b.dataset.tipo!=null){variant=+b.dataset.tipo;ficha(assistir)}
})
$('#fecharR').onclick=()=>modal.close()
modal.onclose=()=>{if(modal.open)return;box.querySelector('video')?.pause();box.replaceChildren();freeze=performance.now()+750}
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
function layout(){
 balls.forEach((b,i)=>{
  const a=angle+i*Math.PI/3,z=Math.sin(a),d=(z+1)/2,m=width<620&&width<height*1.28
  const size=width*(m?.126+.088*d:.095+.07*d)
  const x=width*(.5+(m?.36:.362)*Math.cos(a))
  // Mais espaço nas laterais para os nomes, sem deslocar o centro da roda.
  const y=height*((m?.451:.462)+.271*z+.038*z*(1-z*z)+.004*Math.sin(1.3*clock+2*a))
  const label=b.querySelector('b'),half=b.labelHalf||43
  // Abra espaço para as varetas só enquanto o nome se cruza com elas.
  const distancia=Math.abs(x-width/2)-half
  const visivel=z<-.42?Math.max(0,Math.min(1,(distancia-height*.04)/(height*.09))):1
  label.style.opacity=visivel
  label.style.pointerEvents=visivel<.3?'none':'auto'
  label.style.transform='translateX('+(Math.max(half,Math.min(width-half,x))-x)+'px)'
  b.style.width=Math.max(44,size)+'px'
  b.style.transform='translate3d('+(x-Math.max(44,size)/2)+'px,'+(y-Math.max(44,size)/2)+'px,0)'
  b.style.zIndex=Math.round(1+d*9)
 })
}
function resize(){
 width=scene.clientWidth;height=scene.clientHeight
 if(!width||!height)return
 sea.width=Math.min(width*devicePixelRatio,1600);sea.height=sea.width*height/width
 balls.forEach(b=>b.labelHalf=b.querySelector('b').offsetWidth/2+5)
 layout();if(focus)positionHint(focus);renderWater?.()
}
new ResizeObserver(resize).observe(scene)
let waterStarted=false
function startWater(){
 if(!seen||still||waterStarted)return
 waterStarted=true;$('#lagoon').decode().then(initWater).catch(()=>{})
}
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(!seen)setFocus(null);else startWater()}).observe(scene)
function toggle(){
 scene.classList.toggle('still',still);pause.setAttribute('aria-label',still?'Retomar movimento':'Pausar movimento')
 pause.querySelector('path').setAttribute('d',still?'M7 5L19 12 7 19Z':'M9 6v12M15 6v12')
}
toggle();pause.onclick=()=>{setFocus(null);still=!still;toggle();startWater()}
mediaPref.addEventListener?.('change',e=>{setFocus(null);still=e.matches;toggle()})
scene.onpointerdown=e=>{
 if(e.target.closest('#pause')||!e.isPrimary||e.button!==0)return
 drag={x:e.clientX,y:e.clientY,a:angle,id:e.pointerId};suppress=false
 if(!e.target.closest('.ball'))setFocus(null)
 const r=scene.getBoundingClientRect()
 point=[(e.clientX-r.left)/width,(e.clientY-r.top)/height];touched=clock
}
scene.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(!suppress&&(Math.abs(dx)<7||e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)))return
 if(!suppress){scene.setPointerCapture(e.pointerId);setFocus(null);suppress=true}
 angle=drag.a-dx/width*4.6;layout()
}
function up(e){if(!drag||e.pointerId!==drag.id)return;if(suppress)freeze=performance.now()+1600;drag=null}
window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up)
window.addEventListener('blur',()=>{drag=null;setFocus(null)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')setFocus(null)})
function ficha(auto=true){
 const sku=key(variant),p=cart.PRODUCTS[sku],d=prod(),f=videos[tag]?.[variant],url='/'+d.slug+([6,7].includes(variant)?'?opcao=1':'')+'#'+(variant>7?(variant===8?'refil-difusor':'refil-home'):'ritual-'+d.number)
 const image=window.amevuriImagens[sku]||art()
 const id=[[4,5,8,6,7,3,31,32,33,34],[9,10,13,11,12,2,41,42,43,44]][['RAIZ','FLOR'].indexOf(tag)]?.[variant]??(tag==='LUZ'?51:61)+variant
 box.innerHTML='<div class="visualR"><div class="midia"></div><div>'+(f?'<button data-filme>Ver em uso ▷</button>':'')+(variant===6&&!photos[sku]?'Imagem ilustrativa da coleção · frasco de vidro':!d.img&&!photos[sku]&&variant<8?'Ilustração da coleção · '+tag:'')+'</div></div><div class="textoR"><small>'+(sku.startsWith('difusor-')?p.name:p.name+' · '+p.size)+'</small><h2>'+p.fragrance+'</h2><div class="variantes">'+menu()+'</div><p>'+(variant>7?'Reponha o perfume do seu frasco com a mesma fragrância.':d.copy)+'</p><div class="variantes">'+groups[category].map(i=>switcher(i,'tipo',variant===i)).join('')+'</div><div data-inclusos class="incluidosR" hidden></div><span class="estoqueR" data-stock-sku="'+sku+'" aria-live="polite"></span><button data-collection-buy data-sku="'+sku+'" class="fichaAdd">Adicionar à sacola · '+cart.money(p.price)+'</button><a href="'+url+'">Ver ficha completa ↗</a><a href="/presentes?empresa=1&produto='+id+'">Personalizar para empresas ↗</a></div>'
 const screen=box.querySelector('.midia'),toolbar=box.querySelector('.visualR>div:nth-child(2)');
 if(f){
  toolbar.innerHTML='<button type="button" data-exibir="uso">Em uso</button>'+(campaign[f]?'<button type="button" data-exibir="campanha">Campanha</button>':'')+'<button type="button" data-exibir="foto">Foto</button>'
  toolbar.querySelectorAll('button').forEach(b=>b.onclick=()=>show(b.dataset.exibir))
 }
 function show(mode){
  screen.querySelector('video')?.pause()
  screen.replaceChildren()
  toolbar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.exibir===mode)))
  if(mode==='foto'||!f){
   const img=new Image();img.src=image;img.alt=p.name+' · '+p.fragrance;screen.append(img);return
  }
  const v=document.createElement('video'),note=document.createElement('span')
  note.textContent=mode==='campanha'?'Campanha AMEVURI':'Cena ilustrativa'
  v.setAttribute('aria-label',note.textContent+' · '+p.name+' · '+p.fragrance)
  v.setAttribute('playsinline','');v.playsInline=true;v.muted=true;v.defaultMuted=true;v.autoplay=true;v.loop=true;v.controls=true;v.poster=photo(f);v.src=clip(f,mode==='campanha')
  screen.append(v,note);v.play().catch(()=>{if(v.isConnected)note.textContent='Toque em reproduzir para assistir.'})
 }
 cart.showIncluded(box,sku)
 const buy=$('.fichaAdd')
 if(variant===8){
   const combo=document.createElement('button')
   combo.className='oferta-extra';combo.type='button';combo.dataset.bundle=sku
   combo.onclick=()=>{modal.close();cart.addItem(sku,1,true)}
   buy.after(combo)
 }
 buy.onclick=()=>{modal.close();cart.addItem(sku)}
 cart.updateStock()
 if(!modal.open)modal.showModal();show(auto&&f&&!mediaPref.matches?'uso':'foto')
 modal.scrollTop=0
}
function initWater(){
 const gl=sea.getContext('webgl',{alpha:false,antialias:false})
 if(!gl)return
 const p=gl.createProgram()
 function shader(kind,src){const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(p,s)}
 shader(gl.VERTEX_SHADER,'attribute vec2 pos; varying vec2 uv; void main(){uv=vec2(pos.x,-pos.y)*.5+.5; gl_Position=vec4(pos,0.,1.);}')
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 varying vec2 uv; uniform sampler2D photo;uniform float aspect,time,age;uniform vec2 touch;
 void main(){
 vec2 q=uv; q.x=(q.x-.5)*aspect/1.77683+.5;
 vec2 c=q-vec2(.5,.735);
 float r=length(c*vec2(1.,4.6));
 float wave=sin(84.*r-time*2.4)*.0019+sin(170.*q.y+sin(45.*q.x+time)*2.+time)*.0012;
 float k=smoothstep(.53,.86,q.y)*smoothstep(.108,.145,max(abs(c.x),c.y*3.));
 float l=length((uv-touch)*vec2(aspect,3.));
 float pulse=sin(95.*l-age*14.)*exp(-22.*abs(l-age*.15))*max(0.,1.-age*.32);
 q.y+=k*(wave+pulse*.024);
 q.x+=k*sin(q.y*110.+time)*.0009;

 gl_FragColor=texture2D(photo,q)+vec4(vec3(.09,.12,.11)*k*pulse,0.);
 }`)
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return
 gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
 const i=gl.getAttribLocation(p,'pos');gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,2,gl.FLOAT,false,0,0)
 const t=gl.TEXTURE_2D;gl.bindTexture(t,gl.createTexture());gl.texImage2D(t,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,$('#lagoon'))
 gl.texParameteri(t,gl.TEXTURE_MIN_FILTER,gl.LINEAR);for(const tag of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(t,tag,gl.CLAMP_TO_EDGE)
 const loc=['aspect','time','age','touch'].map(n=>gl.getUniformLocation(p,n))
 renderWater=()=>{gl.viewport(0,0,sea.width,sea.height);gl.uniform1f(loc[0],width/height);gl.uniform1f(loc[1],clock);gl.uniform1f(loc[2],clock-touched);gl.uniform2f(loc[3],...point);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 renderWater();sea.style.visibility='visible'
 sea.onwebglcontextlost=()=>sea.style.visibility='hidden'
}
sea.style.visibility='hidden';resize()

function frame(t){
 requestAnimationFrame(frame)
 if(!seen||document.hidden||modal.open||still||t-last<(width<640?55:40)||!width)return
 const delta=Math.min(.06,(t-last)/1000);last=t;clock+=delta
 if(!focus&&!drag&&t>freeze){angle+=delta*.092;layout()}
 renderWater?.()
}
requestAnimationFrame(frame)
})()
