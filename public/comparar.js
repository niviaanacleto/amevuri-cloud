(() => {
  const loja = window.AMEVURI_CART;
  if (!loja || !window.amevuriImagens) return;
  const escolhas = document.querySelector('.escolha');
  const rituais = [...escolhas.querySelectorAll('[data-ritual]')];
  const formatos = [...escolhas.querySelectorAll('[data-tipo]')];
  const cartoes = [...document.querySelectorAll('.perfume')];
  const status = document.querySelector('[role=status]');
  const ultimo = new Map();

  function mostrar(opcao) {
    const tipo = opcao.dataset.tipo;
    const ritual = rituais.find(botao => botao.dataset.ritual === tipo);
    const nome = ritual.textContent;
    const texto = opcao.textContent;
    const titulo = tipo === 'wax' ? nome : tipo === 'home' && !texto.startsWith('Refil') ?
      nome + ' · ' + texto : tipo === 'vela' && !texto.startsWith('Miniatura') ?
      'Vela · ' + texto : texto;
    const itens = cartoes.map(cartao => {
      const sku = opcao.dataset.sku.replace('@', cartao.dataset.codigo);
      return { cartao, foto: window.amevuriImagens[sku], item: loja.PRODUCTS[sku] };
    });
    if (itens.some(({item, foto}) => !item || !foto)) {
      status.textContent = 'Não foi possível carregar este formato.';
      return;
    }
    ultimo.set(tipo, opcao);
    history.replaceState({ ...history.state, formato: opcao.dataset.sku }, '');
    for (const botao of [...rituais, ...formatos]) {
      botao.setAttribute('aria-pressed', String(botao === ritual || botao === opcao));
    }
    for (const { cartao, foto, item } of itens) {
      const link = cartao.querySelector('.produto');
      const imagem = link.querySelector('img');
      const aroma = cartao.querySelector('h2').textContent;
      link.href = cartao.querySelector('.essencia').getAttribute('href') + opcao.dataset.destino;
      imagem.alt = titulo + ' · ' + aroma;
      imagem.src = foto;
      const escolhido = opcao.dataset.sku;
      const rotulo = escolhido.startsWith('refil-') ? 'Refil de ' + nome :
        escolhido.startsWith('mini-') ? 'Miniatura' :
        escolhido === 'vela-@-120' ? 'Vela em copo whisky' :
        escolhido === 'difusor-@-150' ? 'Difusor 150 ml' :
        escolhido === 'home-@-vidro-250' ? 'Home Parfum em vidro' : nome;
      link.querySelector('.compra span').textContent = rotulo;
      link.querySelector('b').textContent = loja.money(item.price);
      link.setAttribute('aria-label', [aroma, titulo, loja.money(item.price)].join(' · '));
    }
    status.textContent = titulo + ' em Flor, Luz, Pausa e Raiz.';
  }

  for (const ritual of rituais) {
    const tipo = ritual.dataset.ritual;
    ritual.addEventListener('click', () => mostrar(ultimo.get(tipo) || formatos.find(f => f.dataset.tipo === tipo)));
  }
  for (const opcao of formatos) {
    opcao.addEventListener('click', () => mostrar(opcao));
  }
  const inicial = formatos.find(opcao => opcao.dataset.sku === history.state?.formato);
  mostrar(inicial || formatos[0]);
  escolhas.hidden = false;
})();
