(() => {
  const byId = id => document.getElementById(id);
  const date = at => new Date(at).toLocaleString("pt-BR", {timeZone:"America/Sao_Paulo"});
  const form = byId("access"), status = byId("status"), key = byId("key");
  function element(tag, value) {
    const el = document.createElement(tag);
    el.textContent = value;
    return el;
  }
  function card(target, title, message, note, ok) {
    const item = document.createElement("article");
    if (!ok) item.className = "warning";
    item.append(element("strong", title), element("p", message), element("small", note));
    byId(target).append(item);
  }
  function hide() {
    key.value = "";
    byId("report").hidden = true;
    for (const id of ["status","results","events","receipt","updated"]) byId(id).replaceChildren();
    form.hidden = false;
  }
  byId("lock").onclick = () => { hide(); key.focus(); };
  addEventListener("pagehide", hide);
  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "Consultando as verificações…";
    try {
      const request = fetch("/api/admin-shipping-monitor", {
        headers:{"x-amevuri-setup-key":key.value}, cache:"no-store", redirect:"error", signal:AbortSignal.timeout(12000)
      });
      key.value = "";
      const response = await request;
      if (response.status === 401) { status.textContent = "Confira a chave privada e tente novamente."; return; }
      if (!response.ok) throw new Error();
      const {report} = await response.json();
      if (!report) { status.textContent = "A primeira verificação está agendada."; return; }
      hide();
      byId("updated").textContent = date(report.at);
      const stale = Date.now() - report.at > 75*60000;
      status.textContent = stale ? "Verificação atrasada. Confira o agendamento na Cloudflare." :
        report.open.length ? "Há ocorrências em acompanhamento." :
        report.pending.length ? "Resultado em nova verificação." : "As cotações passaram nos testes.";
      status.className = stale || !report.summary.ok ? "warning" : "";
      for (const r of report.rows) {
        const condition = r.ok ? "Conferido" : report.pending.includes(r.id) ? "A confirmar" : "Atenção";
        card("results", r.name, condition + " · " + r.detail,
          "CEP " + r.cep.slice(0,5) + "-" + r.cep.slice(5) + " · Sacola de R$ " + r.total + ",00 · Frete esperado " + (r.free ? "grátis" : "pago"), r.ok);
      }
      card("results", "Melhor Envio", report.access.detail, "Validade da autorização", report.access.ok);
      byId("receipt").textContent = ({
        delivered:"O servidor de destino recebeu o e-mail de teste.",
        failed:"A entrega do e-mail de teste falhou. Confira a conta de envio.",
        accepted:"O provedor aceitou o e-mail de teste. Entrega ainda sem confirmação.",
        queued:"O e-mail de teste aguarda envio.", skipped:""
      })[report.summary.activation];
      for (const e of report.events)
        card("events", e.title, e.description, date(e.at) + " · " + (e.sentAt ? "Aceito para envio em " + date(e.sentAt) : "Envio pendente"), !!e.sentAt);
      form.hidden = true;
      byId("report").hidden = false;
    } catch {
      hide();
      status.textContent = "Não foi possível consultar o histórico agora. Tente novamente.";
    } finally {
      key.value = "";
      button.disabled = false;
    }
  };
})();
