// Somente no retorno da autorização. Não acessa a sacola nem cria pedidos.
(() => {
  const box = document.querySelector("[data-check-rates]");
  if (!box) return;
  history.replaceState(null, "", "/melhor-envio-conectar");
  const money = new Intl.NumberFormat("pt-BR", {style: "currency", currency: "BRL"});
  const check = async (cep, free) => {
    const response = await fetch("/api/shipping-quote", {
      method: "POST",
      headers: {"content-type": "application/json"},
      body: JSON.stringify({postalCode: cep, items: [{id: "difusor-luz-100", quantity: 1}]}),
      signal: AbortSignal.timeout(35000),
    });
    const data = await response.json();
    if (!response.ok || !data.ok || !Array.isArray(data.quotes))
      return "Cotação indisponível. Verifique a conexão com o Melhor Envio.";
    if (free) {
      const rate = data.quotes.find(q => q.freeShippingPromotion && q.price === 0);
      if (!rate) return "A gratuidade não foi confirmada. Confira o CEP e a regra regional.";
      return rate.regionalDelivery
        ? "Grátis pela AMEVURI. A transportadora está indisponível."
        : "Grátis pela modalidade econômica de " + rate.company + " · " + rate.service + ".";
    }
    const paid = data.quotes.find(q => q.price > 0 && !q.freeShippingPromotion && !q.regionalDelivery);
    return paid && !data.freeShippingEligible
      ? "Frete pago a partir de " + money.format(paid.price) + " · " + paid.company + " · " + paid.service + "."
      : "Frete pago não confirmado. Confira as modalidades disponíveis.";
  };
  box.replaceChildren();
  for (const [region, cep, free] of [
    ["Icaraí, Niterói", "24220000", true],
    ["Copacabana, Rio de Janeiro", "22041001", true],
    ["Bela Vista, São Paulo", "01310100", false],
  ]) {
    const line = document.createElement("p");
    const title = document.createElement("strong");
    const output = document.createElement("span");
    title.textContent = region;
    output.textContent = "Consultando…";
    line.append(title, document.createElement("br"), output);
    box.append(line);
    check(cep, free).then(result => { output.textContent = result; })
      .catch(() => { output.textContent = "A consulta não foi concluída. Confira a conexão e tente novamente no checkout."; });
  }
})();
