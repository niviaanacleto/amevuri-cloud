(()=>{
 const one=(s,e=document)=>e.querySelector(s), all=(s,e=document)=>[...e.querySelectorAll(s)]
 const el=one('.mostruario')
 if(el) {
   const sel=t=>{
     const d=window.colecoesLocais.find(x=>x.id===t), k=t.toLowerCase()
     el.style.setProperty('--tom',d.tone)
     one('.nome-aroma a',el).href=d.url
     const assinatura=one('.nome-aroma .grafia',el)
     assinatura.dataset.nome=t
     assinatura.textContent=t.charAt(0)+k.slice(1)
     one('.nome-aroma strong',el).textContent=d.name
     all('.dupla a',el).forEach((a,i)=>{
       a.href=d.url+'#ritual-'+(i?6:1)
       let img=one('img',a)
       img.src=window.amevuriImagens[(i?'difusor-':'vela-')+({flor:'sakura',raiz:'cumaru'}[k]||k)+'-100']
       img.alt=(i?'Difusor 100ml':'Vela de 100 g')+' · '+d.real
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
     if(link)link.hidden=segundo;const nota=one('.nota-vidro',btn.closest('article')||btn.parentElement);if(nota)nota.hidden=!segundo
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
    if(['150','150ml','arcos'].includes(params.get('frasco')) && field.options[0].value.startsWith('difusor-')) field.selectedIndex=1
    const update=()=>{
      const opt=field.selectedOptions[0], v=opt.dataset
      if(btn)btn.dataset.sku=opt.value
      showStock(cont,opt.value);if(opt.value.startsWith('difusor-')){const h=one('h1,h2',cont);if(h)h.textContent=opt.value.endsWith('-150')?'Difusor 150ml':'Difusor 100ml'}
      sum.textContent=v.price
      if(pic && (opt.value.startsWith('difusor-')||opt.value.startsWith('refil-')||opt.value.startsWith('home-'))){
        pic.setAttribute('src',v.photo||src)
        pic.alt=v.desc||alt
        const zoom=pic.closest('.vista')
        if(zoom)zoom.setAttribute('aria-label','Ampliar imagem. '+pic.alt)
        if(legend)legend.textContent=opt.textContent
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
;document.querySelectorAll('[data-choice]').forEach(field=>{
 if(!field.options[0].value.startsWith('home-')||field.options[1]?.dataset.photo)return
 const txt=document.createElement('small');txt.style.cssText="display:block;font-size:12px;color:#435444;margin:8px 0"
 field.after(txt)
 const refresh=()=>txt.textContent=field.value.includes('vidro')?'Imagem ilustrativa da coleção. Frasco escolhido em vidro.':''
 field.addEventListener('change',refresh);window.addEventListener('pageshow',refresh);refresh()
})
;(()=>{
 const pic=document.querySelector('img[data-glass]')
 if(!pic)return
 const pet=pic.getAttribute('src'),alt=pic.alt
 function syncPhoto(){
  const glass=document.querySelector('input[name=material]:checked').value==='1'
  pic.src=glass?pic.dataset.glass:pet
  pic.alt=glass?pic.dataset.glassAlt:alt
  pic.closest('button').setAttribute('aria-label','Ampliar imagem de '+pic.alt)
 }
 document.querySelectorAll('input[name=material]').forEach(r=>r.addEventListener('change',syncPhoto))
 window.addEventListener('pageshow',syncPhoto)
 syncPhoto()
})()

;(() => {
 const voltar = document.querySelector('.voltar-aroma')
 if (!voltar) return
 // Voltar ignora as âncoras da página atual. Um acesso direto leva à comparação.
 const nav = window.navigation
 const anterior = nav?.entries().reverse().find(e => e.index < nav.currentEntry.index && !e.sameDocument)
 const origem = anterior?.url || document.referrer
 if (!origem) return
 const url = new URL(origem)
 if (url.origin !== location.origin || url.pathname === location.pathname) return
 if (!url.hash && Array.from(document.querySelectorAll('.descobrir-aroma')).some(a => a.pathname === url.pathname)) {
   url.hash = 'outros-aromas'
 }
 voltar.href = url.href
 if (!anterior) return
 voltar.addEventListener('click', event => {
   if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
   if (!nav.entries().some(e => e.key === anterior.key)) return
   event.preventDefault()
   nav.traverseTo(anterior.key).committed.catch(() => location.assign(voltar.href))
 })
})()
