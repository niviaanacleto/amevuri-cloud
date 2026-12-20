(()=>{
 const root=document.getElementById('destaques'),cart=window.AMEVURI_CART;
 if(!root||!cart)return;
 const data={"FLOR":{"name":"Flor","line":"Delicadeza que permanece.","bg":"#f9e4f1","art":"/assets/colecoes/tela/7ac3caf5fc09ab90.webp","scent":"Sakura & Musk","products":[[["vela-sakura-100","/assets/colecoes/tela/vela-flor.webp","/vela-aromatica-100g-sakura-musk"],["vela-sakura-120","/assets/colecoes/tela/d3683112d3e46f8f.webp","/vela-aromatica-sakura-musk"],["mini-sakura-20","/assets/colecoes/tela/36275fd0c8685459.webp","/miniatura-vela-sakura-musk"]],[["difusor-sakura-100","/assets/colecoes/tela/difusor-100ml-flor.webp","/difusor-varetas-sakura-musk"],["difusor-sakura-150","/assets/colecoes/tela/70e24881ff5dbf92.webp","/sakura-musk?opcao=1#ritual-6"],["refil-difusor-sakura-100","/assets/colecoes/tela/refil-difusor-sakura-100.webp","/sakura-musk#refil-difusor"]],[["home-sakura-250","/assets/colecoes/49dd6bab8b9ddb1f.webp","/home-parfum-sakura-musk"],["home-sakura-vidro-250",null,"/sakura-musk?opcao=1#ritual-3"],["refil-home-sakura-100","/assets/colecoes/tela/refil-home-sakura-100.webp","/sakura-musk#refil-home"]],[["wax-sakura-60","/assets/colecoes/tela/1750af2e1356bd1e.webp","/wax-melts-sakura-musk"]]],"note":"Floral frutal"},"LUZ":{"name":"Luz","line":"Frescor que ilumina.","bg":"#fcf1be","art":"/assets/colecoes/tela/2745a8e95bfd9ece.webp","scent":"Limão Siciliano & Hortelã","products":[[["vela-luz-100","/assets/colecoes/tela/vela-luz.webp","/limao-siciliano-hortela#ritual-1"],["vela-luz-120","/assets/colecoes/AMEVURI-Luz-Vela-130g.webp","/limao-siciliano-hortela#ritual-2"],["mini-luz-20","/assets/colecoes/AMEVURI-Luz-Miniatura-20g.webp","/limao-siciliano-hortela#ritual-5"]],[["difusor-luz-100","/assets/colecoes/tela/difusor-100ml-luz.webp","/limao-siciliano-hortela#ritual-6"],["difusor-luz-150","/assets/colecoes/9c7a626008670d59.webp","/limao-siciliano-hortela?opcao=1#ritual-6"],["refil-difusor-luz-100","/assets/colecoes/tela/refil-difusor-luz-100.webp","/limao-siciliano-hortela#refil-difusor"]],[["home-luz-250","/assets/colecoes/01f3d38eb15533fb.webp","/limao-siciliano-hortela#ritual-3"],["home-luz-vidro-250","/assets/colecoes/AMEVURI-Luz-Luxe-250ml.webp","/limao-siciliano-hortela?opcao=1#ritual-3"],["refil-home-luz-100","/assets/colecoes/tela/refil-home-luz-100.webp","/limao-siciliano-hortela#refil-home"]],[["wax-luz-60","/assets/colecoes/tela/7fb65e1146396bd9.webp","/limao-siciliano-hortela#ritual-4"]]],"note":"Fougère cítrico"},"PAUSA":{"name":"Pausa","line":"Leveza para o agora.","bg":"#e6efd9","art":"/assets/colecoes/tela/cf2c3d27dd2b0d8a.webp","scent":"Green Tea","products":[[["vela-pausa-100","/assets/colecoes/tela/vela-pausa.webp","/green-tea#ritual-1"],["vela-pausa-120","/assets/colecoes/AMEVURI-Pausa-Vela-130g.webp","/green-tea#ritual-2"],["mini-pausa-20","/assets/colecoes/AMEVURI-Pausa-Miniatura-20g.webp","/green-tea#ritual-5"]],[["difusor-pausa-100","/assets/colecoes/tela/difusor-100ml-pausa.webp","/green-tea#ritual-6"],["difusor-pausa-150","/assets/colecoes/7b12319fb5b51d46.webp","/green-tea?opcao=1#ritual-6"],["refil-difusor-pausa-100","/assets/colecoes/tela/refil-difusor-pausa-100.webp","/green-tea#refil-difusor"]],[["home-pausa-250","/assets/colecoes/AMEVURI-Pausa-PET-250ml.webp","/green-tea#ritual-3"],["home-pausa-vidro-250","/assets/colecoes/AMEVURI-Pausa-Luxe-250ml.webp","/green-tea?opcao=1#ritual-3"],["refil-home-pausa-100","/assets/colecoes/tela/refil-home-pausa-100.webp","/green-tea#refil-home"]],[["wax-pausa-60","/assets/colecoes/AMEVURI-Pausa-Wax-Melts-80g.webp","/green-tea#ritual-4"]]],"note":"Floral cítrico"},"RAIZ":{"name":"Raiz","line":"Profundidade que acolhe.","bg":"#f8e8db","art":"/assets/colecoes/tela/820dc7d39fbca20f.webp","scent":"Cumaru & Sândalo","products":[[["vela-cumaru-100","/assets/colecoes/tela/vela-raiz.webp","/vela-aromatica-100g-cumaru-sandalo"],["vela-cumaru-120","/assets/colecoes/d9bb969cbbbadc10.webp","/vela-aromatica-cumaru-sandalo"],["mini-cumaru-20","/assets/colecoes/tela/aa1dc9e3986a6e98.webp","/miniatura-vela-cumaru-sandalo"]],[["difusor-cumaru-100","/assets/colecoes/tela/difusor-100ml-raiz.webp","/difusor-varetas-cumaru-sandalo"],["difusor-cumaru-150","/assets/colecoes/tela/045dbd71c57b5575.webp","/cumaru-sandalo?opcao=1#ritual-6"],["refil-difusor-cumaru-100","/assets/colecoes/tela/refil-difusor-cumaru-100.webp","/cumaru-sandalo#refil-difusor"]],[["home-cumaru-250","/assets/colecoes/e511d75931f24b2d.webp","/home-parfum-cumaru-sandalo"],["home-cumaru-vidro-250",null,"/cumaru-sandalo?opcao=1#ritual-3"],["refil-home-cumaru-100","/assets/colecoes/tela/refil-home-cumaru-100.webp","/cumaru-sandalo#refil-home"]],[["wax-cumaru-60","/assets/colecoes/7513784f9feba927.webp","/wax-melts-cumaru-sandalo"]]],"note":"Oriental madeira"}}, tags=Object.keys(data), get=k=>root.querySelector(k), all=k=>[...root.querySelectorAll(k)];
 const aroma=get('.escolher-aroma'),format=get('.escolher-ritual'),size=get('.escolher-tamanho'),pic=get('[data-carousel-photo]'),photo=get('[data-carousel-link-photo]'),buy=get('[data-carousel-buy]'),stock=get('[data-stock-sku]'),stage=get('.home-product-stage');
 const opts=[['100 g','130 g','Mini 20 g'],['Difusor 100ml','Difusor 150ml','Refil 100 mL'],['PET 250 mL','Vidro 250 mL','Refil 100 mL'],['80 g']];
 const formatNames=[['Pote patê','Copo whisky','Lata'],['Varetas','Varetas','Sachê'],['PET âmbar','Vidro Luxe','Sachê'],['Cera perfumada']];
 let tag='LUZ',m=1,sizes=[0,0,0,0],sku='',touch=null,lastSwipe=-1000;
 const saveKey='amevuri-esferas-v1';
 try{const last=JSON.parse(sessionStorage.getItem(saveKey));if(last&&tags.includes(last.tag)&&Number.isInteger(last.m)&&opts[last.m]&&Array.isArray(last.sizes)&&last.sizes.length===4&&opts.every((a,j)=>Number.isInteger(last.sizes[j])&&a[last.sizes[j]])){
  tag=last.tag;m=last.m;sizes=last.sizes;
 }}catch{}
 function animate(el,frames,ms){
   if(!el.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   el.getAnimations().forEach(a=>a.cancel());el.animate(frames,{duration:ms,easing:'cubic-bezier(.22,.65,.34,1)'});
 }
 function mark(container,index){[...container.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)))}
 function render(initial=false){
   const c=data[tag], k=sizes[m], row=c.products[m][k], p=cart.PRODUCTS[row[0]];
   if(!initial&&row[0]===sku)return;
   sku=row[0];
   const kit=root.querySelector('[data-bundle]');
   kit.dataset.bundle=sku;
   kit.onclick=()=>cart.addItem(sku,1,true);
   window.amevuriAroma=tag;
   document.dispatchEvent(new CustomEvent('amevuri:aroma',{detail:tag}));
   mark(aroma,tags.indexOf(tag));mark(format,m);
   if(!initial)syncTop();
   if(size.dataset.format!==String(m)){
    size.replaceChildren();size.dataset.format=m;
    opts[m].forEach((name,j)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.dataset.size=j;size.appendChild(b)});
    size.hidden=opts[m].length===1;
   }
   mark(size,k);
   stage.style.setProperty('--cor',c.bg);
   const name=p.name==='Vela aromática em vidro'?'Vela aromática':p.name;
   const qty=p.size.split(' · ')[0].replace('mL','ml');
   get('[data-carousel-family]').textContent=c.name+'  ·  '+c.scent;
   const collectionLink=get('[data-colecao-inteira]');
   if(collectionLink){
    collectionLink.href=window.colecoesLocais.find(collection=>collection.id===tag).url;
    collectionLink.textContent='Ver coleção '+c.name+' ↗';
   }
   get('[data-carousel-name]').textContent=name;
   get('[data-carousel-size]').textContent=(sku.startsWith('difusor-')?[formatNames[m][k],c.note]:[qty,formatNames[m][k],c.note]).join('  ·  ');
   get('[data-carousel-price]').textContent=cart.money(p.price);
   const label=(sku.startsWith('difusor-')?[p.name,c.name]:[p.name,c.name,p.size]).join(' · ');
   photo.href=get('[data-carousel-link]').href=row[2];
   photo.setAttribute('aria-label','Ver '+label);
   get('.nota-foto').hidden=!!row[1];
   pic.src=row[1]||c.art;pic.alt=row[1]?label:'Notas da coleção '+c.name+' · '+c.scent;
   photo.classList.toggle('sem-foto',!row[1]);
   photo.classList.toggle('isolado',(m===0&&k===0)||(m===1&&k===0)||k===2&&m!==0);
   buy.dataset.sku=stock.dataset.stockSku=sku;
   stock.textContent='';cart.showIncluded(root,sku);cart.updateStock();
   get('.anuncio-esfera').textContent=label+' · '+cart.money(p.price);
   if(!initial){
    animate(pic,[{opacity:.25,transform:'translateY(4px) scale(.98)'},{opacity:1,transform:'none'}],380);
    animate(get('.dados-produto'),[{opacity:.48,transform:'translateY(4px)'},{opacity:1,transform:'none'}],270);
    try{sessionStorage.setItem(saveKey,JSON.stringify({tag,m,sizes}))}catch{}
   }
 }
 for(const group of [aroma,format,size]){
  group.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b||!group.contains(b))return;
   if(group===aroma)tag=b.dataset.esfera;
   if(group===format)m=Number(b.dataset.ritual);
   if(group===size)sizes[m]=Number(b.dataset.size);
   render()
  });
  group.addEventListener('keydown',e=>{
   const current=e.target.closest('button');if(!current||e.altKey||e.metaKey||e.ctrlKey)return;
   const buttons=[...group.children],len=buttons.length,i=buttons.indexOf(current);
   const next=({ArrowLeft:(i+len-1)%len,ArrowRight:(i+1)%len,Home:0,End:len-1})[e.key];
   if(!Number.isInteger(next))return;
   e.preventDefault();buttons[next].focus({preventScroll:true});buttons[next].click()
  })
 }
 buy.addEventListener('click',()=>{if(!buy.disabled)cart.addItem(sku)});
 photo.addEventListener('touchstart',e=>{const t=e.touches[0];touch=e.touches.length===1?{x:t.clientX,y:t.clientY}:null},{passive:true});
 photo.addEventListener('touchcancel',()=>{touch=null},{passive:true});
 photo.addEventListener('touchend',e=>{
  if(!touch)return;
  const t=e.changedTouches[0],dx=t.clientX-touch.x,dy=t.clientY-touch.y;touch=null;
  if(Math.abs(dx)<48||Math.abs(dx)<Math.abs(dy)*1.55)return;
  lastSwipe=performance.now();tag=tags[(tags.indexOf(tag)+(dx<0?1:3))%4];render()
 },{passive:true});
 photo.addEventListener('click',e=>{if(performance.now()-lastSwipe<450&&e.detail!==0)e.preventDefault()});
 document.addEventListener('amevuri:selecionar',e=>{
   if(tags.includes(e.detail)&&tag!==e.detail){tag=e.detail;render()}
 });
 function syncTop(){
  const twin=document.querySelector('.mostruario [data-tone="'+tag+'"]')
  if(twin&&twin.getAttribute('aria-pressed')!=='true')twin.click()
 }
 document.addEventListener('DOMContentLoaded',()=>{
  syncTop();
  document.querySelectorAll('.mostruario [data-tone]').forEach(b=>b.addEventListener('click',()=>{
   if(b.dataset.tone!==tag&&tags.includes(b.dataset.tone)){tag=b.dataset.tone;render()}
  }))
 },{once:true})
 render(true)

})();
