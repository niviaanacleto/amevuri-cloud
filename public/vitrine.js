(()=>{
 const one=(s,e=document)=>e.querySelector(s), all=(s,e=document)=>[...e.querySelectorAll(s)]
 const el=one('.mostruario')
 if(el) {
   const sel=t=>{
     const d=window.colecoesLocais.find(x=>x.id===t), k=t.toLowerCase()
     el.style.setProperty('--tom',d.tone)
     one('.nome-aroma a',el).href=d.url
     one('.nome-aroma small',el).textContent='Coleção '+t
     one('.nome-aroma strong',el).textContent=d.name
     all('.dupla a',el).forEach((a,i)=>{
       a.href=d.url+'#ritual-'+(i?6:1)
       let img=one('img',a)
       img.src = `/assets/colecoes/${i?'picolo':'vela'}-${k}.png`
       img.alt=(i?'Difusor Picolo de 100 mL':'Vela de 100 g')+' · '+d.real
     })
     all('[data-tone]',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.tone===t))
   }
   all('[data-tone]',el).forEach(b=>b.addEventListener('click',()=>sel(b.dataset.tone)))
 }
 const params=new URLSearchParams(location.search)
 const showStock=(cont,id)=>{
   const label=one('[data-stock-sku]',cont)
   if(label)label.dataset.stockSku=id
   window.AMEVURI_CART?.updateStock()
 }
 const selected=params.get('opcao')
 all('[data-variant]').forEach(btn=>{
   const original=btn.dataset.sku, nodes=all('input[name='+btn.dataset.variant+']')
   const link=one('[data-variant-link]',btn.parentElement)
   const update=()=>{
     let segundo=nodes[1].checked
     btn.dataset.sku=segundo?btn.dataset.altSku:original
     showStock(btn.parentElement,btn.dataset.sku)
     if(link)link.hidden=segundo
   }
   nodes.forEach(i=>i.addEventListener('change',update))
   if(selected==='1'&&location.hash&&document.getElementById(location.hash.substring(1))?.contains(btn)){
      nodes[1].checked=true
      nodes[1].dispatchEvent(new Event('change',{bubbles:true}))
   }
   update()
   window.addEventListener('pageshow',update)
 })
 all('[data-choice]').forEach(field=>{
    const cont=field.closest('.shop-card,.item-info')
    const btn=one('[data-add-cart]',cont), sum=one('.commerce-price strong,.item-price',cont)
    const pic=one('.shop-photo img',cont)||one('.item-figure .vista img')
    const legend=one('.item-figure figcaption'), src=pic?.getAttribute('src'),alt=pic?.alt
    if(params.get('frasco')==='arcos' && field.options[0].value.startsWith('difusor-')) field.selectedIndex=1
    const update=()=>{
      const opt=field.selectedOptions[0], v=opt.dataset
      if(btn)btn.dataset.sku=opt.value
      showStock(cont,opt.value)
      sum.textContent=v.price
      if(pic && (opt.value.startsWith('difusor-')||opt.value.startsWith('refil-'))){
        pic.setAttribute('src',v.photo||src)
        pic.alt=v.desc||alt
        const zoom=pic.closest('.vista')
        if(zoom)zoom.setAttribute('aria-label','Ampliar imagem. '+pic.alt)
        if(legend)legend.textContent='Difusor '+opt.textContent
      }
      all('.text-link,.shop-photo',cont).forEach(a=>a.href=v.href)
    }
    field.addEventListener('change',update)
    window.addEventListener('pageshow',update)
    update()
 })
 const modal=document.createElement('dialog')
 modal.className='modal-local'
 document.body.appendChild(modal)
 function show(img){
   modal.innerHTML='<button type="button" aria-label="Fechar">×</button>'
   if (img) modal.appendChild(img.cloneNode())
   one('button',modal).onclick=()=>modal.close()
   modal.showModal()
 }
 modal.onclick=e=>{if(e.target===modal)modal.close()}
 document.addEventListener('click',e=>{
   const b=e.target.closest('.vista')
   if(b)show(one('img',b))
 },true)
 const cart=one('.cart-drawer')
 if(cart){
   const refresh=()=>{cart.inert=!cart.classList.contains('open')}
   new MutationObserver(refresh).observe(cart,{attributeFilter:['class']})
   refresh()
   cart.addEventListener('keydown',e=>{
    if(e.key!=='Tab')return
    const controls=all('button,a[href]',cart).filter(a=>a.getClientRects().length)
    if(e.shiftKey&&controls[0]===e.target){e.preventDefault();controls.at(-1).focus()}
    if(!e.shiftKey&&controls.at(-1)===e.target){e.preventDefault();controls[0].focus()}
   })
 }
})()
