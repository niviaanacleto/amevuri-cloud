(()=>{
const {families,mood,room,avoid,rituals,intensity,resolve,encode,decode}=Olfato
const q=document.getElementById('flow'),cover=document.getElementById('cover'),stage=document.querySelector('main'),params=new URLSearchParams(location.search)
const first=mood.findIndex(m=>m[3]===params.get('mood'))
const clean=()=>({m:-1,n:-1,r:-1,it:1,rit:-1,no:[],pick:-1})
let a=decode(params.get('perfil'))||clean()
let page=a.rit>=0?6:first<0?0:1
if(page===1)a.m=first
const pages=[
 ['Sensação','Como você quer se sentir ao abrir a porta?','Escolha o que combina com o seu momento.','m',mood],
 ['Notas','Qual destes aromas você gostaria de sentir?','Imagine o perfume bem de perto.','n',[...families.map(f=>[f.short,f.f]),['Quero descobrir','Ainda não tenho uma preferência']]],
 ['Ambiente','Onde você quer usar o perfume?','Pense no espaço em que vai sentir o aroma com mais frequência.','r',room.map(r=>[r[0]])],
 ['Preferências','Há notas que você prefere evitar?','Marque quantas quiser. Consideramos também as notas de fundo.','no',avoid.map(v=>[v[0]])],
 ['Ritual','Como você quer perfumar a casa?','Escolha o formato que faz sentido para sua rotina.','rit',rituals]
]
const on=v=>'aria-pressed="'+Boolean(v)+'"'
const cap=s=>s[0].toUpperCase()+s.slice(1)
const format=v=>'R$ '+v+',00'
const press=(k,i,label,desc,sel,p)=>'<button type="button" class="opt" data-k="'+k+'" data-i="'+i+'" '+on(sel)+'>'+(p?'<img src="'+p+'" alt="">':'')+'<span><b>'+label+'</b>'+(desc?'<small>'+desc+'</small>':'')+'</span><i aria-hidden="true"></i></button>'
function draw(focus=false){
 let {list,close,tie}=a.rit<0?{list:[]}:resolve(a)
 if(page===6&&tie)page=5
 const f=page===6?list[0]?.f:null
 stage.classList.toggle('result',page===6)
 cover.src=f?.p||'/assets/rituais/universo.webp'
 cover.alt=f?f.short:'Universo AMEVURI, uma vela à luz do entardecer'
 document.getElementById('legend').textContent=f?f.t:'Encontre seu aroma'
 document.getElementById('subtitle').textContent=f?f.f:'Curadoria olfativa'
 const reset='<button class="bare" data-act="reset">Recomeçar</button>'
 const prev='<button class="bare" data-act="prev">Voltar</button>'
 const meter='<div class="progress"><span style="width:'+Math.min((page+1)*20,100)+'%"></span></div>'
 if(page<5){
  const [tag,title,hint,key,opts]=pages[page]
  const before=page===1&&a.m>=0?'Você escolheu '+mood[a.m][0].toLowerCase()+'. ':''
  const multi=key==='no'
  let buttons=opts.map(([label,desc],i)=>press(key,i,label,desc,multi?a.no.includes(i):a[key]===i,key==='n'?families[i]?.p:null)).join('')
  if(multi)buttons+=press('no',-1,'Sem restrições','',a.no.length===0)
  let detail=page===2?'<div class="extra"><b>Que presença você prefere?</b><div class="chips">'+intensity.map((t,i)=>'<button data-k="it" data-i="'+i+'" '+on(i===a.it)+'>'+t+'</button>').join('')+'</div></div>':multi?'<small class="care">Esta seleção considera o seu gosto. Em caso de alergia, confirme a composição com a AMEVURI.</small>':''
  q.innerHTML='<div class="bar"><span>'+tag+'</span><span>Etapa '+(page+1)+' de 5</span></div>'+meter+'<h1 tabindex="-1">'+title+'</h1><p>'+before+hint+'</p><div class="opts '+key+'">'+buttons+'</div>'+detail+'<div class="actions">'+(page?prev:'<a class="bare" href="/">Início</a>')+'<button class="primary" data-act="next" '+(!multi&&a[key]<0?'disabled':'')+'>'+(page===4?'Ver minha combinação':'Continuar')+'</button></div>'
 }else if(page===5){
  q.innerHTML='<div class="bar">Duas combinações próximas</div>'+meter+'<h1 tabindex="-1">Qual detalhe faz a diferença?</h1><p>As duas coleções combinam com as suas escolhas. Selecione a que mais desperta sua curiosidade.</p><div class="opts n">'+list.slice(0,2).map(({i,f})=>press('pick',i,f.short,cap(f.tip),a.pick===i,f.p)).join('')+'</div><div class="actions">'+prev+reset+'</div>'
 }else{
  let href='/presentes?perfil='+encode(a)
  const consult='<a class="primary" href="'+href+'">Conversar com a concierge</a>'
  const footer='<div class="actions">'+prev+reset+'</div>'
  const no=a.no.map(i=>avoid[i][0].toLowerCase()).join(', ')
  if(!f){
   q.innerHTML='<div class="bar">Suas preferências</div><h1 tabindex="-1">Vamos rever as notas?</h1><p>Com a sua seleção de notas a evitar ('+no+'), as quatro coleções ficam de fora. Até Luz e Pausa têm madeira nas notas de fundo.</p><p>Você pode manter suas escolhas e conversar com a concierge ou rever as notas.</p><div class="links"><button class="primary" data-act="edit">Rever as notas</button>'+consult+'</div>'+footer
  }else{
   const r=rituals[a.rit],alt=list[1]?.f
   const moodWord=mood[a.m][0].toLowerCase()
   const copy=(a.n<4&&list[0].i!==a.n?'Entre as opções compatíveis, eu escolheria '+f.t+' para trazer '+moodWord+' '+room[a.r][1]+'. ':'Para trazer '+moodWord+' '+room[a.r][1]+', minha escolha é '+f.t+'. ')+cap(f.idea)
   const excl=no?'<p class="fine">Notas que você preferiu evitar • '+no+'.</p>':''
   q.innerHTML='<div class="bar">Sua coleção · '+f.t+'</div><h1 tabindex="-1">'+f.n+'</h1><p>'+copy+'</p>'+excl+'<div class="chosen"><b>'+r[2]+'</b><strong>'+format(r[3])+'</strong><small>'+r[5]+'</small></div><div class="links"><a class="primary" href="'+f.slug+'#ritual-'+r[4]+'">Ver o produto</a>'+consult+'</div>'+(alt&&close?'<p class="fine">Outra opção, se preferir '+alt.tip+' — <a href="'+alt.slug+'">'+alt.t+'</a>.</p>':'')+footer
  }
 }
 if(focus){q.querySelector('h1').focus({preventScroll:true});if(window.scrollY>50)window.scrollTo(0,0)}
}
q.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 let {act,k,i}=b.dataset;i=Number(i)
 if(k){
  if(k==='no'){
   if(i===-1)a.no=[];else if(a.no.includes(i))a.no=a.no.filter(v=>v!==i);else a.no.push(i)
  }else a[k]=i
  if(k==='pick'){page=6;draw(true);return}
  a.pick=-1
  q.querySelectorAll('[data-k="'+k+'"]').forEach(el=>{const n=Number(el.dataset.i);el.setAttribute('aria-pressed',k==='no'?(n===-1?!a.no.length:a.no.includes(n)):a[k]===n)})
  q.querySelector('[data-act="next"]').disabled=false;return
 }
 if(act==='reset'){page=0;a=clean()}
 if(act==='edit'){page=3;a.pick=-1}
 if(act==='prev')page=page===6?(resolve(a).close?5:4):page-1
 if(act==='next')page=page===4?6:page+1
 draw(true)
})
draw()
})()
