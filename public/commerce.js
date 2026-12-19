window.amevuriImagens={"kit-descoberta": "/assets/colecoes/tela/kit-descoberta-catalogo.webp","kit-10-varetas-fibra-preta": "/assets/colecoes/tela/kit-10-varetas-fibra-preta.webp", "vela-sakura-100": "/assets/colecoes/tela/vela-flor.webp", "vela-sakura-120": "/assets/colecoes/tela/d3683112d3e46f8f.webp", "mini-sakura-20": "/assets/colecoes/tela/36275fd0c8685459.webp", "difusor-sakura-100": "/assets/colecoes/tela/difusor-100ml-flor.webp", "difusor-sakura-150": "/assets/colecoes/tela/70e24881ff5dbf92.webp", "refil-difusor-sakura-100": "/assets/colecoes/tela/refil-difusor-sakura-100.webp", "home-sakura-250": "/assets/colecoes/49dd6bab8b9ddb1f.webp", "home-sakura-vidro-250": "/assets/colecoes/tela/7ac3caf5fc09ab90.webp", "refil-home-sakura-100": "/assets/colecoes/tela/refil-home-sakura-100.webp", "wax-sakura-60": "/assets/colecoes/tela/1750af2e1356bd1e.webp", "vela-luz-100": "/assets/colecoes/tela/vela-luz.webp", "vela-luz-120": "/assets/colecoes/AMEVURI-Luz-Vela-130g.webp", "mini-luz-20": "/assets/colecoes/AMEVURI-Luz-Miniatura-20g.webp", "difusor-luz-100": "/assets/colecoes/tela/difusor-100ml-luz.webp", "difusor-luz-150": "/assets/colecoes/9c7a626008670d59.webp", "refil-difusor-luz-100": "/assets/colecoes/tela/refil-difusor-luz-100.webp", "home-luz-250": "/assets/colecoes/01f3d38eb15533fb.webp", "home-luz-vidro-250": "/assets/colecoes/AMEVURI-Luz-Luxe-250ml.webp", "refil-home-luz-100": "/assets/colecoes/tela/refil-home-luz-100.webp", "wax-luz-60": "/assets/colecoes/tela/7fb65e1146396bd9.webp", "vela-pausa-100": "/assets/colecoes/tela/vela-pausa.webp", "vela-pausa-120": "/assets/colecoes/AMEVURI-Pausa-Vela-130g.webp", "mini-pausa-20": "/assets/colecoes/AMEVURI-Pausa-Miniatura-20g.webp", "difusor-pausa-100": "/assets/colecoes/tela/difusor-100ml-pausa.webp", "difusor-pausa-150": "/assets/colecoes/7b12319fb5b51d46.webp", "refil-difusor-pausa-100": "/assets/colecoes/tela/refil-difusor-pausa-100.webp", "home-pausa-250": "/assets/colecoes/AMEVURI-Pausa-PET-250ml.webp", "home-pausa-vidro-250": "/assets/colecoes/AMEVURI-Pausa-Luxe-250ml.webp", "refil-home-pausa-100": "/assets/colecoes/tela/refil-home-pausa-100.webp", "wax-pausa-60": "/assets/colecoes/AMEVURI-Pausa-Wax-Melts-80g.webp", "vela-cumaru-100": "/assets/colecoes/tela/vela-raiz.webp", "vela-cumaru-120": "/assets/colecoes/d9bb969cbbbadc10.webp", "mini-cumaru-20": "/assets/colecoes/tela/aa1dc9e3986a6e98.webp", "difusor-cumaru-100": "/assets/colecoes/tela/difusor-100ml-raiz.webp", "difusor-cumaru-150": "/assets/colecoes/tela/045dbd71c57b5575.webp", "refil-difusor-cumaru-100": "/assets/colecoes/tela/refil-difusor-cumaru-100.webp", "home-cumaru-250": "/assets/colecoes/e511d75931f24b2d.webp", "home-cumaru-vidro-250": "/assets/colecoes/tela/820dc7d39fbca20f.webp", "refil-home-cumaru-100": "/assets/colecoes/tela/refil-home-cumaru-100.webp", "wax-cumaru-60": "/assets/colecoes/7513784f9feba927.webp"};
(() => {
  const CART_KEY = "amevuri-cart-v3";
  const ORDER_KEY = "amevuri-last-order-v3";
  const money = (n) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(Number(n) || 0);
  const PRODUCTS = {
    "kit-descoberta": {"id":"kit-descoberta","name":"Kit Descoberta","fragrance":"Flor, Luz, Pausa e Raiz","size":"4 amostras de 8 ml","price":25},
    "kit-10-varetas-fibra-preta": {"id":"kit-10-varetas-fibra-preta","name":"Kit com 10 varetas de fibra preta","fragrance":"Para difusores","size":"3 mm × 24 cm","price":15},
    "vela-sakura-100": {"id":"vela-sakura-100","name":"Vela aromática em vidro","fragrance":"Árvore de Sakura & Musk","size":"100 g","price":50},
    "difusor-sakura-100": {"id":"difusor-sakura-100","name":"Difusor 100ml","fragrance":"Árvore de Sakura & Musk","size":"100 mL","price":80},
    "difusor-sakura-150": {"id":"difusor-sakura-150","name":"Difusor 150ml","fragrance":"Árvore de Sakura & Musk","size":"150 mL","price":110},
    "vela-sakura-120": {"id":"vela-sakura-120","name":"Vela aromática","fragrance":"Árvore de Sakura & Musk","size":"130 g","price":80},
    "home-sakura-250": {"id":"home-sakura-250","name":"Home Parfum","fragrance":"Árvore de Sakura & Musk","size":"250 mL · PET","price":70},
    "home-sakura-vidro-250": {"id":"home-sakura-vidro-250","name":"Home Parfum","fragrance":"Árvore de Sakura & Musk","size":"250 mL · Vidro","price":90},
    "wax-sakura-60": {"id":"wax-sakura-60","name":"Wax Melts","fragrance":"Árvore de Sakura & Musk","size":"80 g","price":60},
    "mini-sakura-20": {"id":"mini-sakura-20","name":"Miniatura de vela","fragrance":"Árvore de Sakura & Musk","size":"20 g","price":10},
    "refil-difusor-sakura-100": {"id":"refil-difusor-sakura-100","name":"Refil de difusor","fragrance":"Árvore de Sakura & Musk","size":"100 mL","price":40},
    "refil-home-sakura-100": {"id":"refil-home-sakura-100","name":"Refil de Home Parfum","fragrance":"Árvore de Sakura & Musk","size":"100 mL","price":40},
    "vela-luz-100": {"id":"vela-luz-100","name":"Vela aromática em vidro","fragrance":"Limão Siciliano & Hortelã","size":"100 g","price":50},
    "difusor-luz-100": {"id":"difusor-luz-100","name":"Difusor 100ml","fragrance":"Limão Siciliano & Hortelã","size":"100 mL","price":80},
    "difusor-luz-150": {"id":"difusor-luz-150","name":"Difusor 150ml","fragrance":"Limão Siciliano & Hortelã","size":"150 mL","price":110},
    "vela-luz-120": {"id":"vela-luz-120","name":"Vela aromática","fragrance":"Limão Siciliano & Hortelã","size":"130 g","price":80},
    "home-luz-250": {"id":"home-luz-250","name":"Home Parfum","fragrance":"Limão Siciliano & Hortelã","size":"250 mL · PET","price":70},
    "home-luz-vidro-250": {"id":"home-luz-vidro-250","name":"Home Parfum","fragrance":"Limão Siciliano & Hortelã","size":"250 mL · Vidro","price":90},
    "wax-luz-60": {"id":"wax-luz-60","name":"Wax Melts","fragrance":"Limão Siciliano & Hortelã","size":"80 g","price":60},
    "mini-luz-20": {"id":"mini-luz-20","name":"Miniatura de vela","fragrance":"Limão Siciliano & Hortelã","size":"20 g","price":10},
    "refil-difusor-luz-100": {"id":"refil-difusor-luz-100","name":"Refil de difusor","fragrance":"Limão Siciliano & Hortelã","size":"100 mL","price":40},
    "refil-home-luz-100": {"id":"refil-home-luz-100","name":"Refil de Home Parfum","fragrance":"Limão Siciliano & Hortelã","size":"100 mL","price":40},
    "vela-pausa-100": {"id":"vela-pausa-100","name":"Vela aromática em vidro","fragrance":"Green Tea","size":"100 g","price":50},
    "difusor-pausa-100": {"id":"difusor-pausa-100","name":"Difusor 100ml","fragrance":"Green Tea","size":"100 mL","price":80},
    "difusor-pausa-150": {"id":"difusor-pausa-150","name":"Difusor 150ml","fragrance":"Green Tea","size":"150 mL","price":110},
    "vela-pausa-120": {"id":"vela-pausa-120","name":"Vela aromática","fragrance":"Green Tea","size":"130 g","price":80},
    "home-pausa-250": {"id":"home-pausa-250","name":"Home Parfum","fragrance":"Green Tea","size":"250 mL · PET","price":70},
    "home-pausa-vidro-250": {"id":"home-pausa-vidro-250","name":"Home Parfum","fragrance":"Green Tea","size":"250 mL · Vidro","price":90},
    "wax-pausa-60": {"id":"wax-pausa-60","name":"Wax Melts","fragrance":"Green Tea","size":"80 g","price":60},
    "mini-pausa-20": {"id":"mini-pausa-20","name":"Miniatura de vela","fragrance":"Green Tea","size":"20 g","price":10},
    "refil-difusor-pausa-100": {"id":"refil-difusor-pausa-100","name":"Refil de difusor","fragrance":"Green Tea","size":"100 mL","price":40},
    "refil-home-pausa-100": {"id":"refil-home-pausa-100","name":"Refil de Home Parfum","fragrance":"Green Tea","size":"100 mL","price":40},
    "vela-cumaru-100": {"id":"vela-cumaru-100","name":"Vela aromática em vidro","fragrance":"Cumaru & Sândalo","size":"100 g","price":50},
    "difusor-cumaru-100": {"id":"difusor-cumaru-100","name":"Difusor 100ml","fragrance":"Cumaru & Sândalo","size":"100 mL","price":80},
    "difusor-cumaru-150": {"id":"difusor-cumaru-150","name":"Difusor 150ml","fragrance":"Cumaru & Sândalo","size":"150 mL","price":110},
    "vela-cumaru-120": {"id":"vela-cumaru-120","name":"Vela aromática","fragrance":"Cumaru & Sândalo","size":"130 g","price":80},
    "home-cumaru-250": {"id":"home-cumaru-250","name":"Home Parfum","fragrance":"Cumaru & Sândalo","size":"250 mL · PET","price":70},
    "home-cumaru-vidro-250": {"id":"home-cumaru-vidro-250","name":"Home Parfum","fragrance":"Cumaru & Sândalo","size":"250 mL · Vidro","price":90},
    "wax-cumaru-60": {"id":"wax-cumaru-60","name":"Wax Melts","fragrance":"Cumaru & Sândalo","size":"80 g","price":60},
    "mini-cumaru-20": {"id":"mini-cumaru-20","name":"Miniatura de vela","fragrance":"Cumaru & Sândalo","size":"20 g","price":10},
    "refil-difusor-cumaru-100": {"id":"refil-difusor-cumaru-100","name":"Refil de difusor","fragrance":"Cumaru & Sândalo","size":"100 mL","price":40},
    "refil-home-cumaru-100": {"id":"refil-home-cumaru-100","name":"Refil de Home Parfum","fragrance":"Cumaru & Sândalo","size":"100 mL","price":40}
  };
  const escapeHtml = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const liveStock = {};
  let lastControl=null;

  const getCart = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(raw)) return [];
      const grouped = {};
      for (const i of raw) {
        if (
          i &&
          Object.hasOwn(PRODUCTS, i.id) &&
          Number.isInteger(i.quantity) &&
          i.quantity > 0
        )
          grouped[i.id] = Math.min(maxUnits(i.id), (grouped[i.id] || 0) + i.quantity);
      }
      return Object.entries(grouped).filter(([, quantity]) => quantity > 0).map(([id, quantity]) => ({
        id,
        quantity,
      }));
    } catch {
      return [];
    }
  };
  const saveCart = (items) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCart();
  };
  const cartCount = () => getCart().reduce((a, i) => a + i.quantity, 0);

  const refillIds = new Set(["refil-difusor-sakura-100","refil-difusor-luz-100","refil-difusor-pausa-100","refil-difusor-cumaru-100"]);
  const kitId = "kit-10-varetas-fibra-preta";
  const pairPrice = 50;
  const pairSaving = 5;
  const packageBySku = {"difusor-sakura-100":6,"difusor-sakura-150":6,"home-sakura-250":3,"home-sakura-vidro-250":3,"difusor-luz-100":6,"difusor-luz-150":6,"home-luz-250":3,"home-luz-vidro-250":3,"difusor-pausa-100":6,"difusor-pausa-150":6,"home-pausa-250":3,"home-pausa-vidro-250":3,"difusor-cumaru-100":6,"difusor-cumaru-150":6,"home-cumaru-250":3,"home-cumaru-vidro-250":3};
  const packageNotes = {"3":"Inclui caixa premium e sacola AMEVURI com alça de veludo.","6":"Inclui caixa premium, sacola AMEVURI com alça de veludo e 1 kit de varetas."};
  function showIncluded(root, id) {
    const label = root.querySelector("[data-inclusos]");
    if (!label) return;
    label.textContent = packageNotes[packageBySku[id]] || "";
    label.hidden = !label.textContent;
  }
  function appendIncluded(container, id) {
    const text = packageNotes[packageBySku[id]];
    if (!text) return;
    const line = document.createElement("span");
    line.className = "conteudo-compra";
    line.textContent = text;
    container.append(line);
  }
  // Só kits avulsos e refis de difusor participam da promoção, um de cada por par.
  function promotion(cart) {
    const refills = cart.reduce((n, item) => n + (refillIds.has(item.id) ? item.quantity : 0), 0);
    const kits = cart.find(item => item.id === kitId)?.quantity || 0;
    const pairs = Math.min(refills, kits);
    return {pairs, discount: pairs * pairSaving, unpaired: refills - pairs};
  }
  function cartSubtotal() {
    const cart = getCart();
    return cart.reduce((n, item) => n + PRODUCTS[item.id].price * item.quantity, 0) - promotion(cart).discount;
  }
  function renderSavings(line, cart) {
    if (!line) return;
    const {pairs, discount} = promotion(cart);
    line.hidden = pairs === 0;
    line.replaceChildren();
    if (pairs) {
      const text = document.createElement("span"), price = document.createElement("strong");
      text.textContent = "Desconto · Refil + kit" + (pairs > 1 ? " × " + pairs : "");
      price.textContent = "− " + money(discount);
      line.append(text, price);
    }
  }

  // A escolha do aroma é feita no cartão do refil. O kit sempre tem SKU próprio.
  const refillBox = document.getElementById("refil-difusor");
  const pairButton = refillBox?.querySelector("[data-add-pair]");
  const refillId = () => refillBox.querySelector("[data-choice]")?.value ||
    refillBox.querySelector("[data-add-cart]").dataset.sku;
  // Acessórios sem aroma mantêm o limite por pedido já existente na prévia.
  const maxUnits = (id) => Math.min(10, Math.max(0, liveStock[id] ?? 10));
  const hasRoom = (cart, id) =>
    (cart.find(item => item.id === id)?.quantity || 0) < maxUnits(id);

  function updateStock(cart=getCart()) {
    document.querySelectorAll('[data-bundle]').forEach(b=>{
      const id=b.dataset.bundle;
      b.hidden=!refillIds.has(id);
      if(b.hidden)return;
      b.disabled=!hasRoom(cart,id)||!hasRoom(cart,kitId);
      b.textContent=b.disabled?'Conjunto indisponível nesta quantidade':'Adicionar refil + 10 varetas · '+money(pairPrice);
    });
    const quantities = new Map(cart.map(i => [i.id, i.quantity]));
    document.querySelectorAll("[data-stock-sku]").forEach(label => {
      const id = label.dataset.stockSku;
      const stock = liveStock[id];
      if (stock == null) { label.textContent = "Consulte a disponibilidade"; return; }
      const qty = quantities.get(id) || 0;
      const text = stock ? "Em estoque · " + stock + (stock === 1 ? " unidade" : " unidades") +
        (qty ? " · " + qty + " na sacola" : "") : "Esgotado";
      if (label.textContent !== text) label.textContent = text;
    });
    document.querySelectorAll("[data-add-cart][data-sku],[data-carousel-buy][data-sku],[data-collection-buy][data-sku]").forEach(btn => {
      const id = btn.dataset.sku;
      if (!PRODUCTS[id]) return;
      const full = !hasRoom(cart,id);
      if (!btn.dataset.buyLabel) btn.dataset.buyLabel = btn.textContent;
      btn.disabled = full;
      const text = full ? (maxUnits(id) ? "Limite atingido" : "Esgotado") : btn.dataset.buyLabel;
      if (btn.textContent !== text) btn.textContent = text;
    });
  }

  function showKitOffer(cart) {
    const offer = document.querySelector("[data-cart-kit]");
    if (offer) {
      offer.hidden = !promotion(cart).unpaired || !hasRoom(cart,kitId);
    }
    renderSavings(document.querySelector(".cart-panel [data-pair-saving]"), cart);
    if (pairButton) {
      const id = refillId();
      pairButton.disabled = !refillIds.has(id) || !hasRoom(cart, id) || !hasRoom(cart, kitId);
      pairButton.textContent = pairButton.disabled
        ? (!maxUnits(kitId) ? "Kit esgotado" : !maxUnits(id) ? "Refil esgotado" : "Limite da sacola atingido")
        : "Adicionar refil + kit · " + money(pairPrice);
    }
  }

  function addItem(id, quantity = 1, withKit = false) {
    if (!Object.hasOwn(PRODUCTS, id)) return;
    const cart = getCart();
    if (!hasRoom(cart,id)) return;
    // Valida os dois produtos antes de gravar a sacola, sem adicionar um par incompleto.
    if (withKit && (!refillIds.has(id) || !hasRoom(cart, id) || !hasRoom(cart, kitId))) {
      renderCart();
      return;
    }
    for (const sku of withKit ? [id, kitId] : [id]) {
      const found = cart.find(item => item.id === sku);
      const nextQty = Math.min(maxUnits(sku), (found?.quantity || 0) + quantity);
      if (found) found.quantity = nextQty;
      else if (nextQty > 0) cart.push({id: sku, quantity: nextQty});
    }
    saveCart(cart);
    openCart();
  }
  pairButton?.addEventListener("click", () => addItem(refillId(), 1, true));
  refillBox?.querySelector("[data-choice]")?.addEventListener("change", () => showKitOffer(getCart()));

  function setQty(id, quantity) {
    const cart = getCart();
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    const max = maxUnits(id);
    item.quantity = Math.max(0, Math.min(max, quantity));
    saveCart(cart.filter((i) => i.quantity > 0));
  }
  function removeItem(id) {
    saveCart(getCart().filter((i) => i.id !== id));
  }

  function injectCartUI() {
    const nav = document.querySelector(".nav");
    if (nav && !nav.querySelector("[data-cart-open]")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "selection-btn cart-nav-btn";
      btn.setAttribute("data-cart-open", "");
      btn.innerHTML = "Sacola <span data-cart-count>0</span>";
      const cta = nav.querySelector(".nav-cta");
      if (cta) nav.insertBefore(btn, cta);
      else nav.appendChild(btn);
      const menu=document.querySelector('.site-header .menu-btn')
      if(menu){
        const quick=btn.cloneNode(true)
        quick.className='sacola-rapida'
        menu.before(quick)
      }
    }
    if (!document.querySelector(".cart-drawer")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `<aside class="cart-drawer" aria-hidden="true" aria-label="Sacola AMEVURI">
        <div class="cart-backdrop" data-cart-close></div>
        <div class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
          <button class="cart-close" aria-label="Fechar sacola" data-cart-close>×</button>
          <p class="eyebrow">Sua escolha</p><h2 id="cart-title">Sacola AMEVURI</h2>
          <p class="cart-intro">Escolhas para a atmosfera da sua casa, reunidas em um só lugar.</p>
          <div class="cart-items" data-cart-items></div><div class="cart-empty" data-cart-empty>Sua sacola ainda está vazia.</div>
          <aside class="sugestao-varetas" data-cart-kit hidden aria-label="Para acompanhar seu refil">
   <a class="kit-detalhes" href="/kit-10-varetas-fibra-preta"><img width="72" height="72" src="/assets/colecoes/kit-10-varetas-fibra-preta.png" alt="" loading="lazy">
   <span><small>Para acompanhar seu refil</small><strong>Kit com 10 varetas de fibra preta</strong><span class="kit-valor">Kit avulso · R$ 15,00</span></span></a>
   <span class="preco-conjunto">Refil + kit de <s>R$ 55,00</s> por <strong>R$ 50,00</strong></span>
   <button type="button" data-add-cart data-sku="kit-10-varetas-fibra-preta">Adicionar kit por mais R$ 10,00</button></aside><div class="desconto-refil" data-pair-saving hidden></div><div class="cart-summary"><span>Subtotal</span><strong data-cart-subtotal>R$ 0,00</strong></div>
          <p class="cart-shipping-note">Frete calculado no checkout.</p>
          <a class="btn btn-primary cart-checkout" href="/checkout" data-cart-checkout>Continuar para entrega</a>
        </div></aside>`,
      );
    }
    document
      .querySelectorAll("[data-cart-open]")
      .forEach((b) => b.addEventListener("click", openCart));
    document
      .querySelectorAll("[data-cart-close]")
      .forEach((b) => b.addEventListener("click", closeCart));
  }
  function openCart() {
    const d = document.querySelector(".cart-drawer");
    if (d) {
      if(!d.classList.contains('open'))lastControl=document.activeElement;
      if(document.body.classList.contains('menu-open'))document.querySelector('.menu-btn')?.click();
      d.classList.add("open");
      d.setAttribute("aria-hidden", "false");
      document.body.classList.add("cart-open");
      d.querySelector('.cart-close').focus({preventScroll:true});
      renderCart();
    }
  }
  function closeCart() {
    const d = document.querySelector(".cart-drawer");
    if (d) {
      if(!d.classList.contains('open'))return;
      lastControl?.focus({preventScroll:true});d.classList.remove("open");
      d.setAttribute("aria-hidden", "true");
      document.body.classList.remove("cart-open");
    }
  }
  function renderCart() {
    document
      .querySelectorAll("[data-cart-count]")
      .forEach((e) => (e.textContent = cartCount()));
    const box = document.querySelector("[data-cart-items]");
    if (!box) return;
    const cart = getCart();
    box.innerHTML = "";
    const empty = document.querySelector("[data-cart-empty]");
    if (empty) empty.style.display = cart.length ? "none" : "block";
    cart.forEach((item) => {
      const p = PRODUCTS[item.id];
      if (!p) return;
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `<div class="cart-item-copy"><strong>${p.name}${p.id.startsWith('difusor-')?'':' <small>'+p.size+'</small>'}</strong><span>${p.fragrance}</span><em>${money(p.price)}</em></div>
        <div class="cart-qty"><button type="button" aria-label="Diminuir">−</button><span>${item.quantity}</span><button type="button" aria-label="Aumentar">+</button></div>
        <button class="cart-remove" type="button">Remover</button>`;
      const thumb=document.createElement('img');
      thumb.src=window.amevuriImagens[item.id];thumb.alt='';thumb.className='mini-sacola';thumb.loading='lazy';
      row.querySelector('.cart-item-copy').prepend(thumb);
      const q = row.querySelectorAll(".cart-qty button");
      q[0].onclick = () => setQty(item.id, item.quantity - 1);
      q[1].disabled = !hasRoom(cart,item.id);
      if (q[1].disabled) {
        const label = document.createElement('span');
        label.textContent = liveStock[item.id] ? 'Todas as unidades disponíveis estão na sacola.' : 'Limite por pedido atingido.';
        row.querySelector('.cart-item-copy').append(label);
      }
      q[1].onclick = () => setQty(item.id, item.quantity + 1);
      row.querySelector(".cart-remove").onclick = () => removeItem(item.id);
      appendIncluded(row.querySelector(".cart-item-copy"),item.id); box.appendChild(row);
    });
    showKitOffer(cart);
    updateStock(cart);
    const sub = document.querySelector("[data-cart-subtotal]");
    if (sub) sub.textContent = money(cartSubtotal());
    const checkout = document.querySelector("[data-cart-checkout]");
    if (checkout) checkout.classList.toggle("disabled", cart.length === 0);
  }

  function bindBuyButtons() {
    document
      .querySelectorAll("[data-add-cart]")
      .forEach((btn) =>
        btn.addEventListener("click", () => addItem(btn.dataset.sku)),
      );
    document.querySelectorAll("[data-add-cart-radio]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const name = btn.dataset.addCartRadio;
        const checked = document.querySelector(`input[name="${name}"]:checked`);
        if (checked) addItem(checked.value);
      }),
    );
    document
      .querySelectorAll("[data-format-price]")
      .forEach((input) =>
        input.addEventListener("change", () => updateProductFormat(input.name)),
      );
    const names = [
      ...new Set(
        [...document.querySelectorAll("[data-format-price]")].map(
          (i) => i.name,
        ),
      ),
    ];
    names.forEach(updateProductFormat);
  }
  function updateProductFormat(name) {
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    if (!checked) return;
    const p = PRODUCTS[checked.value];
    if (!p) return;
    const scent = p.id.includes("cumaru") ? "cumaru" : "sakura";
    const format = p.id.startsWith("vela-")
      ? "vela"
      : p.id.startsWith("wax-")
        ? "wax-melts"
        : "home";
    const photo = document.querySelector(".real-product-main");
    if (photo) {
      photo.src = p.id.startsWith("mini-") ? `assets/miniaturas/${scent}-20g.png` :
        format === "home"
          ? scent === "cumaru"
            ? "/assets/home-parfum-2026/raiz-principal.webp"
            : "/assets/home-parfum-2026/flor-principal.webp"
          : `assets/catalog-v2/${scent}-${format}.webp`;
      photo.alt = `${p.name}${p.id.startsWith('difusor-')?'':' '+p.size} ${p.fragrance} AMEVURI`;
      photo.classList.remove("img-failed");
      const caption = photo.closest("figure")?.querySelector("figcaption");
      if (caption)
        caption.textContent = `${p.name}${p.id.startsWith('difusor-')?'':' · '+p.size} · ${p.fragrance}`;
    }
    document
      .querySelectorAll(`[data-add-cart-radio="${name}"]`)
      .forEach((btn) => {
        btn.disabled = liveStock[p.id] <= 0;
        btn.textContent = btn.disabled ? "Esgotado" : "Adicionar à sacola";
      });
    document
      .querySelectorAll(`[data-price-for="${name}"]`)
      .forEach((el) => (el.textContent = money(p.price)));
    document.querySelectorAll(`[data-stock-for="${name}"]`).forEach((el) => {
      const n = liveStock[p.id];
      el.textContent = Number.isFinite(n)
        ? n > 0
          ? n <= 3
            ? `Últimas ${n} unidades`
            : "Disponível"
          : "Esgotado"
        : "Consulte a disponibilidade";
    });
  }

  function parseMetaCheckout(search, products) {
    const params = new URLSearchParams(search);
    if (!params.has("products")) return null;
    if (params.getAll("products").length !== 1) throw new Error("Seleção de produtos inválida.");
    if (params.get("coupon")) throw new Error("Este cupom não está disponível no site. Volte à loja para revisar sua seleção.");
    const raw = params.get("products");
    if (!raw || raw.length > 4096) throw new Error("Seleção de produtos inválida.");
    const entries = raw.split(",");
    if (entries.length > 60) throw new Error("Seleção de produtos inválida.");
    const grouped = new Map();
    for (const entry of entries) {
      const parts = entry.split(":");
      if (parts.length !== 2 || !Object.hasOwn(products, parts[0]) || !/^[1-9][0-9]*$/.test(parts[1]))
        throw new Error("Não foi possível reconhecer sua seleção. Volte à loja e escolha os produtos novamente.");
      const quantity = Number(parts[1]) + (grouped.get(parts[0]) || 0);
      if (!Number.isSafeInteger(quantity) || quantity > 10)
        throw new Error("Você pode selecionar até 10 unidades de cada produto.");
      grouped.set(parts[0], quantity);
    }
    return [...grouped].map(([id, quantity]) => ({ id, quantity }));
  }

  function receiveMetaCheckout() {
    const root = document.querySelector("[data-checkout]");
    if (!root) return true;
    try {
      const items = parseMetaCheckout(location.search, PRODUCTS);
      if (items) localStorage.setItem(CART_KEY, JSON.stringify(items));
      return true;
    } catch (error) {
      root.querySelector("[data-checkout-body]").hidden = true;
      const empty = root.querySelector("[data-checkout-empty]");
      empty.hidden = false;
      empty.querySelector("h2").textContent = "Vamos revisar sua seleção.";
      empty.querySelector("p").textContent = error.message || "Não foi possível carregar os produtos. Volte à loja e tente novamente.";
      empty.setAttribute("role", "alert");
      return false;
    }
  }

  async function loadStock() {
    try {
      const res = await fetch("/api/inventory", {cache:"no-store", headers:{accept:"application/json"}, signal:AbortSignal.timeout(8000)});
      if (!res.ok) return;
      const data = await res.json();
      if (!data.ok || !Array.isArray(data.products)) return;
      for (const p of data.products) {
        if (Object.hasOwn(PRODUCTS, p.id) && Number.isInteger(p.stock)) liveStock[p.id] = p.stock;
      }
      renderCart();
    } catch {
      // O servidor volta a validar disponibilidade e preço ao reservar o pedido.
    }
  }

  function checkoutPage() {
    const root = document.querySelector("[data-checkout]");
    if (!root) return;
    const cart = getCart();
    if (!cart.length) {
      root.querySelector("[data-checkout-empty]").hidden = false;
      root.querySelector("[data-checkout-body]").hidden = true;
      return;
    }
    const itemsBox = root.querySelector("[data-checkout-items]");
    cart.forEach((i) => {
      const p = PRODUCTS[i.id];
      if (!p) return;
      const row = document.createElement("div");
      row.className = "checkout-item";
      row.innerHTML = `<div><strong>${p.name}${p.id.startsWith('difusor-')?'':' · '+p.size}</strong><span>${p.fragrance} × ${i.quantity}</span></div><b>${money(p.price * i.quantity)}</b>`;
      appendIncluded(row.firstElementChild,i.id); itemsBox.appendChild(row);
    });
    renderSavings(root.querySelector("[data-pair-saving]"),cart);
    root.querySelector("[data-checkout-subtotal]").textContent =
      money(cartSubtotal());
    root.querySelector("[data-checkout-total]").textContent =
      money(cartSubtotal());


    let selectedShipping = null;
    let selectedCredit = 0;
    const form = root.querySelector("[data-customer-form]");
    const quoteBtn = root.querySelector("[data-shipping-calc]");
    const quoteBox = root.querySelector("[data-shipping-quotes]");
    const shippingStatus = root.querySelector("[data-shipping-status]");
    const shippingValue = root.querySelector("[data-checkout-shipping]");
    const totalValue = root.querySelector("[data-checkout-total]");
    const payBtn = root.querySelector("[data-go-payment]");
    const status = root.querySelector("[data-checkout-status]");
    const postalInput = form?.elements?.namedItem("postalCode");
    const cityInput = form?.elements?.namedItem("city");
    const stateInput = form?.elements?.namedItem("state");
    const streetInput = form?.elements?.namedItem("street");
    const neighborhoodInput = form?.elements?.namedItem("neighborhood");
    const addressReview = form?.querySelector("[data-address-review]");
    const addressReviewDetail = form?.querySelector("[data-address-review-detail]");
    const addressReviewAccept = form?.querySelector("[data-address-review-accept]");
    const addressReviewKeep = form?.querySelector("[data-address-review-keep]");
    const generalAddressNote = form?.querySelector("[data-address-general]");
    let pendingAddress = null;
    let confirmedPostalCode = "";
    let confirmedAddressFields = "";
    const addressSnapshot = () => JSON.stringify({
      postalCode: String(postalInput?.value || "").replace(/\D/g, ""),
      street: streetInput?.value.trim() || "",
      neighborhood: neighborhoodInput?.value.trim() || "",
      city: cityInput?.value.trim() || "",
      state: stateInput?.value.trim() || "",
    });
    const priveBox = root.querySelector("[data-prive-checkout]");
    const priveSelect = root.querySelector("[data-prive-credit]");
    const priveNote = root.querySelector("[data-prive-credit-note]");
    const priveRow = root.querySelector("[data-prive-discount-row]");
    const priveDiscount = root.querySelector("[data-prive-discount]");

    const updateTotal = () => {
      const total = cartSubtotal() + Number(selectedShipping?.price || 0) - selectedCredit;
      totalValue.textContent = money(Math.max(0, total));
      if (priveRow) priveRow.hidden = !selectedCredit;
      if (priveDiscount) priveDiscount.textContent = `− ${money(selectedCredit)}`;
    };
    fetch("/api/prive/account", { headers: { accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const member = data?.account?.member;
        if (!member || !priveBox || !priveSelect) return;
        const max = Math.min(Math.floor(Number(member.creditBalance || 0) / 5) * 5, Math.floor(cartSubtotal() / 5) * 5);
        priveBox.hidden = false;
        priveNote.textContent = `${member.name}, você tem ${money(member.creditBalance)} em crédito. Use o mesmo email da conta Privé.`;
        for (let value = 5; value <= max; value += 5) priveSelect.append(new Option(`Usar ${money(value)}`, String(value)));
      })
      .catch(() => {});
    priveSelect?.addEventListener("change", () => { selectedCredit = Number(priveSelect.value || 0); updateTotal(); });

    const setStatus = (message, type = "") => {
      if (!status) return;
      status.textContent = message;
      status.className = `checkout-status ${type}`;
    };
    function addShippingHelp(box) {
      if (!box) return;
      const contact = document.createElement("a");
      contact.href = "https://wa.me/5521971133616?text=" + encodeURIComponent(
        "Olá, AMEVURI! Preciso de ajuda para consultar o frete da minha sacola.",
      );
      contact.target = "_blank";
      contact.rel = "noopener noreferrer";
      contact.className = "shipping-help";
      contact.textContent = "Consultar a entrega pelo WhatsApp ↗";
      box.append(document.createElement("br"), contact);
    }
    const setShippingStatus = (message, type = "notice", offerHelp = false) => {
      if (!shippingStatus) return;
      shippingStatus.textContent = message;
      shippingStatus.className = `shipping-status ${type}`;
      if (offerHelp) addShippingHelp(shippingStatus);
    };

    const fetchJson = async (url, options = {}, timeoutMs = 15000) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const r = await fetch(url, {
          ...options,
          signal: controller.signal,
          headers: { accept: "application/json", ...(options.headers || {}) },
        });
        const text = await r.text();
        let data = {};
        try {
          data = text ? JSON.parse(text) : {};
        } catch {
          data = {
            ok: false,
            error:
              text?.slice(0, 240) ||
              `Resposta inválida do servidor (${r.status}).`,
          };
        }
        return { r, data };
      } finally {
        clearTimeout(timer);
      }
    };

    const resetAddressConfirmation = () => {
      pendingAddress = null;
      confirmedPostalCode = "";
      confirmedAddressFields = "";
      if (addressReview) addressReview.hidden = true;
      if (generalAddressNote) generalAddressNote.hidden = true;
    };
    const confirmAddress = (applyReference) => {
      if (!pendingAddress) return;
      if (applyReference) {
        if (streetInput && pendingAddress.street) streetInput.value = pendingAddress.street;
        if (neighborhoodInput && pendingAddress.neighborhood)
          neighborhoodInput.value = pendingAddress.neighborhood;
      }
      confirmedPostalCode = pendingAddress.postalCode;
      confirmedAddressFields = addressSnapshot();
      pendingAddress = null;
      if (addressReview) addressReview.hidden = true;
      setShippingStatus("Endereço conferido. Clique em Calcular frete para consultar as opções.");
    };
    addressReviewAccept?.addEventListener("click", () => confirmAddress(true));
    addressReviewKeep?.addEventListener("click", () => confirmAddress(false));

    const resetShipping = () => {
      selectedShipping = null;
      quoteBox.innerHTML = "";
      shippingValue.textContent = "A consultar";
      updateTotal();
    };

    const explainShippingError = (data) => {
      if (data?.code === "INVALID_POSTAL_CODE")
        return ["Informe um CEP válido com 8 números.", "error"];
      if (data?.code === "SHIPPING_SERVICES_UNAVAILABLE")
        return [
          "As transportadoras não ofereceram entrega para este CEP. Podemos consultar outras opções com você.",
          "notice",
          true,
        ];
      return [
        "A cotação das transportadoras está temporariamente indisponível. Tente novamente em instantes ou fale com a AMEVURI.",
        "notice",
        true,
      ];
    };
    let quoteVersion = 0;
    postalInput?.addEventListener("input", () => {
      quoteVersion++;
      resetShipping();
      setShippingStatus("Calcule o frete para o CEP informado.");
      const digits = String(postalInput.value || "")
        .replace(/\D/g, "")
        .slice(0, 8);
      postalInput.value = digits;
      resetAddressConfirmation();
    });

    for (const field of [streetInput, neighborhoodInput, cityInput, stateInput]) {
      field?.addEventListener("input", () => {
        quoteVersion++;
        resetShipping();
        resetAddressConfirmation();
        setShippingStatus("O endereço foi alterado. Confira o CEP e calcule o frete novamente.");
      });
    }
    quoteBtn?.addEventListener("click", async () => {
      const cep = String(postalInput?.value || "").replace(/\D/g, "");
      if (cep.length !== 8) {
        setShippingStatus("Informe um CEP válido com 8 números.", "error");
        postalInput?.focus();
        return;
      }
      const version = ++quoteVersion;
      quoteBtn.disabled = true;
      quoteBtn.textContent = "Calculando…";
      resetShipping();
      setShippingStatus("Consultando transportadoras e prazos…", "notice");
      try {
        const checked = await fetchJson("/api/validate-postal-address", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ postalCode: cep }),
        }, 12000);
        if (version !== quoteVersion || String(postalInput.value).replace(/\D/g, "") !== cep) return;
        if (!checked.r.ok || !checked.data.ok) {
          setShippingStatus(checked.data.error || "Não foi possível confirmar o CEP. Tente novamente.", "error",
            checked.data.code === "POSTAL_LOOKUP_UNAVAILABLE");
          return;
        }
        const verified = checked.data.address;
        const normalizeAddress = (value) => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/\s+/g, " ");
        if (
          (cityInput?.value && normalizeAddress(cityInput.value) !== normalizeAddress(verified.city)) ||
          (stateInput?.value && normalizeAddress(stateInput.value) !== normalizeAddress(verified.state))
        ) {
          cityInput.value = verified.city;
          stateInput.value = verified.state;
          setShippingStatus(
            `O CEP corresponde a ${verified.city}/${verified.state}. Corrigimos cidade e UF. Confira o endereço e clique em Calcular frete novamente.`,
            "notice"
          );
          return;
        }
        if (cityInput && !cityInput.value.trim()) cityInput.value = verified.city;
        if (stateInput && !stateInput.value.trim()) stateInput.value = verified.state;
        if (generalAddressNote)
          generalAddressNote.hidden = Boolean(verified.street && verified.neighborhood);
        if (
          (verified.street || verified.neighborhood) &&
          (confirmedPostalCode !== cep || confirmedAddressFields !== addressSnapshot())
        ) {
          pendingAddress = verified;
          if (addressReviewDetail) {
            const details = [
              verified.street,
              verified.neighborhood,
              `${verified.city}/${verified.state}`,
            ].filter(Boolean);
            addressReviewDetail.textContent = details.join(" · ");
          }
          if (addressReview) addressReview.hidden = false;
          setShippingStatus(
            "Confira a rua e o bairro encontrados pelo CEP e escolha uma das opções acima antes de calcular o frete.",
            "notice",
          );
          return;
        }
        if (addressReview) addressReview.hidden = true;
        const { r, data } = await fetchJson(
          "/api/shipping-quote",
          {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ postalCode: cep, items: cart }),
          },
          32000,
        );
        if (
          version !== quoteVersion ||
          String(postalInput.value).replace(/\D/g, "") !== cep
        )
          return;
        if (!r.ok || !data.ok) {
          setShippingStatus(...explainShippingError(data));
          return;
        }
        if (!Array.isArray(data.quotes) || !data.quotes.length) {
          setShippingStatus(...explainShippingError({code: "SHIPPING_SERVICES_UNAVAILABLE"}));
          return;
        }
        setShippingStatus(
          data.quotes[0].regionalDelivery
            ? "Seu CEP tem entrega regional gratuita. A AMEVURI combinará o prazo com você."
            : data.freeShippingEligible
              ? "A entrega econômica é gratuita para este CEP. Escolha a opção desejada."
              : `${data.quotes.length} ${data.quotes.length === 1 ? "opção encontrada" : "opções encontradas"}. Escolha a entrega desejada.`,
          "success",
          data.quotes[0].regionalDelivery,
        );
        data.quotes.forEach((q, idx) => {
          const label = document.createElement("label");
          label.className = "shipping-option";
          const deadline = q.regionalDelivery
            ? "Prazo a combinar com a AMEVURI"
            : q.deliveryTime != null && Number.isFinite(Number(q.deliveryTime))
              ? `até ${q.deliveryTime} dias úteis após a postagem`
              : "prazo informado pela transportadora";
          label.innerHTML = `<input type="radio" name="shipping" ${idx === 0 ? "checked" : ""}><span><strong>${escapeHtml(q.company)} · ${escapeHtml(q.service)}</strong><small>${deadline}</small></span><b>${q.freeShippingPromotion ? "Grátis" : money(q.price)}</b>`;
          const choose = () => {
            quoteBox
              .querySelectorAll(".shipping-option")
              .forEach((el) => el.classList.remove("is-selected"));
            label.classList.add("is-selected");
            selectedShipping = q;
            shippingValue.textContent = q.freeShippingPromotion ? "Grátis" : money(q.price);
            updateTotal();
          };
          label.querySelector("input").addEventListener("change", choose);
          quoteBox.appendChild(label);
          if (idx === 0) choose();
        });
      } catch (e) {
        if (version !== quoteVersion) return;
        if (e?.name === "AbortError")
          setShippingStatus(
            "A consulta de frete demorou mais que o esperado. Tente novamente ou fale com a AMEVURI.",
            "notice", true,
          );
        else
          setShippingStatus(
            "Não conseguimos consultar o frete agora. Confira sua conexão ou fale com a AMEVURI.",
            "notice", true,
          );
      } finally {
        quoteBtn.disabled = false;
        quoteBtn.textContent = "Calcular frete";
      }
    });

    payBtn?.addEventListener("click", async () => {
      if (!form.reportValidity()) return;
      if (pendingAddress || (addressReview && !addressReview.hidden)) {
        setStatus("Confirme os dados encontrados pelo CEP antes de prosseguir.", "notice");
        addressReview?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (!selectedShipping) {
        setShippingStatus(
          "Calcule e selecione o frete antes de continuar.",
          "error",
        );
        return;
      }
      if (JSON.stringify(cart) !== JSON.stringify(getCart())) {
        location.reload();
        return;
      }
      const customer = Object.fromEntries(new FormData(form).entries());
      payBtn.disabled = true;
      payBtn.textContent = "Abrindo pagamento seguro…";
      setStatus("Validando pedido, frete e disponibilidade…");
      try {
        const payload = {
          items: cart,
          customer,
          shipping: { id: selectedShipping.id, price: selectedShipping.price },
          priveCredit: selectedCredit,
        };
        const hash = [
          ...new Uint8Array(
            await crypto.subtle.digest(
              "SHA-256",
              new TextEncoder().encode(JSON.stringify(payload)),
            ),
          ),
        ]
          .map((n) => n.toString(16).padStart(2, "0"))
          .join("");
        const key = "amevuri-attempt-" + hash;
        let requestId = sessionStorage.getItem(key);
        if (!requestId) {
          requestId = crypto.randomUUID();
          sessionStorage.setItem(key, requestId);
        }
        const { r, data: d } = await fetchJson(
          "/api/create-checkout",
          {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ ...payload, requestId }),
          },
          45000,
        );
        if (!r.ok || !d.ok) {
          if (d.code === "CHECKOUT_CLOSED") {
            sessionStorage.removeItem(key);
            setStatus(d.error, "notice");
          } else if (d.code === "SUMUP_NOT_CONFIGURED")
            setStatus(
              "O pagamento está temporariamente indisponível. Tente novamente mais tarde.",
              "notice",
            );
          else if (d.code === "SHIPPING_SELECTION_EXPIRED") {
            setStatus(
              "O frete mudou ou expirou. Calcule novamente antes de pagar.",
              "notice",
            );
            resetShipping();
          } else if (String(d.code || "").startsWith("POSTAL_")) {
            setStatus(d.error || "Confira o endereço informado e calcule novamente o frete.", "error");
            resetShipping();
            cityInput?.focus();
          } else if (String(d.code || "").startsWith("SHIPPING_")) {
            resetShipping();
            setShippingStatus(...explainShippingError(d));
            setStatus("Calcule novamente o frete antes de pagar ou consulte a equipe da AMEVURI.", "notice");
            addShippingHelp(status);
          } else
            setStatus(
              d.error || "Não foi possível iniciar o pagamento.",
              "error",
            );
          return;
        }
        let paymentUrl;
        try {
          paymentUrl = new URL(d.paymentUrl);
          if (
            paymentUrl.protocol !== "https:" ||
            !(
              paymentUrl.hostname === "sumup.com" ||
              paymentUrl.hostname.endsWith(".sumup.com")
            )
          )
            throw new Error();
        } catch {
          setStatus(
            "A página segura de pagamento não foi disponibilizada pela SumUp. Tente novamente.",
            "error",
          );
          return;
        }
        try {
          localStorage.setItem(
            ORDER_KEY,
            JSON.stringify({
              orderId: d.orderId,
              checkoutId: d.checkoutId,
              expiresAt: d.expiresAt,
              items: cart,
            }),
          );
        } catch {}
        setStatus(
          `Pedido ${d.orderId} reservado por até 30 minutos. Redirecionando para o ambiente seguro da SumUp…`,
          "success",
        );
        payBtn.textContent = "Redirecionando…";
        location.assign(paymentUrl.toString());
      } catch (e) {
        setStatus(
          e?.name === "AbortError"
            ? "O servidor de pagamento demorou para responder. Tente novamente."
            : "Não foi possível iniciar o pagamento agora. Tente novamente em instantes.",
          "error",
        );
      } finally {
        payBtn.disabled = false;
        if (document.contains(payBtn))
          payBtn.textContent = "Continuar para pagamento seguro";
      }
    });
  }

  function orderConfirmation() {
    const box = document.querySelector("[data-order-confirmation]");
    if (!box) return;
    const id = new URLSearchParams(location.search).get("order");
    const orderEl = box.querySelector("[data-order-id]");
    const statusEl = box.querySelector("[data-order-status]");
    if (!id) {
      if (orderEl) orderEl.textContent = "Não informado";
      if (statusEl) statusEl.textContent = "Informe o pedido para consultar";
      return;
    }
    if (orderEl) orderEl.textContent = id;
    const trackLink = box.querySelector("[data-order-track-link]");
    if (trackLink)
      trackLink.href = `/acompanhar-pedido?order=${encodeURIComponent(id)}`;

    let attempts = 0;
    const check = async () => {
      attempts++;
      try {
        const r = await fetch(
          `/api/verify-checkout?orderId=${encodeURIComponent(id)}`,
          { headers: { accept: "application/json" } },
        );
        const d = await r.json();
        if (!d.ok) {
          if (statusEl) statusEl.textContent = "Aguardando confirmação";
          return attempts < 8;
        }
        if (d.order.status === "paid") {
          if (statusEl) statusEl.textContent = "Pagamento confirmado";
          try {
            const last = JSON.parse(localStorage.getItem(ORDER_KEY) || "{}");
            if (
              last.orderId === id &&
              JSON.stringify(last.items) === JSON.stringify(getCart())
            )
              localStorage.removeItem(CART_KEY);
          } catch {}
          renderCart();
          return false;
        }
        if (["failed", "expired", "cancelled"].includes(d.order.status)) {
          if (statusEl) statusEl.textContent = "Pedido não concluído";
          return false;
        }
        if (statusEl) statusEl.textContent = "Pagamento em confirmação";
        return attempts < 8;
      } catch {
        if (statusEl) statusEl.textContent = "Aguardando confirmação";
        return attempts < 8;
      }
    };
    (async () => {
      while (await check()) await new Promise((r) => setTimeout(r, 2500));
    })();
  }

  const checkoutSelectionReady = receiveMetaCheckout();
  injectCartUI();
  renderCart();
  bindBuyButtons();
  loadStock().then(() => {
    if (checkoutSelectionReady) checkoutPage();
    document
      .querySelectorAll("[data-format-price]:checked")
      .forEach((i) => updateProductFormat(i.name));
  });

  orderConfirmation();
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });
  window.addEventListener("pageshow", e => {
    if (e.persisted && !document.querySelector("[data-checkout]")) loadStock();
  });
  window.addEventListener("storage", e => {
    if (e.key === CART_KEY) renderCart();
  });
  window.AMEVURI_CART = { addItem, hasRoom, kitId, promotion, getCart, PRODUCTS, money, showIncluded, updateStock, liveStock };
})();


