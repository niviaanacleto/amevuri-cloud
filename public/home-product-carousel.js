/* Carrossel AMEVURI: usa as coleções e os produtos de 100 g cadastrados na sacola. */
(() => {
  const root = document.querySelector('[data-home-product-carousel]');
  const collections = window.AMEVURI_COLLECTIONS;
  if (!root || !Array.isArray(collections)) return;


  const products = window.produtosLocais.filter(p=>p.price!=null&&p.img).sort((a,b)=>[6,1,2,3,4,5].indexOf(a.number)-[6,1,2,3,4,5].indexOf(b.number)||['PAUSA','FLOR','LUZ','RAIZ'].indexOf(a.tag)-['PAUSA','FLOR','LUZ','RAIZ'].indexOf(b.tag)).map(p=>({...p,size:p.number===3?"250 mL · PET":p.size,image:p.img,name:p.title,fragrance:p.aroma}));
  if (!products.length) return;

  const picture = root.querySelector('[data-carousel-photo]');
  const photoLink = root.querySelector('[data-carousel-link-photo]');
  const family = root.querySelector('[data-carousel-family]');
  const title = root.querySelector('[data-carousel-name]');
  const size = root.querySelector('[data-carousel-size]');
  const price = root.querySelector('[data-carousel-price]');
  const link = root.querySelector('[data-carousel-link]');
  const buy = root.querySelector('[data-carousel-buy]');
  const current = root.querySelector('[data-carousel-current]');
  const total = root.querySelector('[data-carousel-total]');
  const prev = root.querySelector('[data-carousel-prev]');
  const next = root.querySelector('[data-carousel-next]');
  if ([picture, photoLink, family, title, size, price, link, buy, current, total, prev, next].some(v => !v)) return;

  let index = 0;
  const money = value => new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL'}).format(value);

  function render() {
    const item = products[index];
    const registered = item.sku && window.AMEVURI_CART?.PRODUCTS?.[item.sku];
    picture.src = item.image;
    picture.alt = item.name + ' ' + item.size + ' ' + item.fragrance + ' AMEVURI';
    family.textContent = item.fragrance;
    title.textContent = item.name;
    size.textContent = item.size + ' · ' + item.family;
    price.textContent = money(registered?.price ?? item.price);
    link.href = item.href;
    photoLink.href = item.href;
    buy.dataset.sku = item.sku || '';
    buy.disabled = !registered;
    buy.hidden = !registered;
    window.AMEVURI_CART.showIncluded(root, item.sku);
    root.querySelector('[data-stock-sku]').dataset.stockSku = item.sku;
    window.AMEVURI_CART.updateStock();
    current.textContent = String(index + 1).padStart(2, '0');
    total.textContent = String(products.length).padStart(2, '0');
  }

  function move(offset) {
    index = (index + offset + products.length) % products.length;
    render();
  }

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  buy.addEventListener('click', () => {
    const item = products[index];
    if (item.sku && window.AMEVURI_CART?.PRODUCTS?.[item.sku]) {
      window.AMEVURI_CART.addItem(item.sku);
    }
  });
  render();
})();
