import { validateItems } from "./catalog.js";
import { REFRESH_WINDOW_MS } from "../providers/melhor-envio.js";
import { activationReceipt, deliver } from "../providers/email.js";

const cases = [
  ["sp", "São Paulo · Bela Vista", "01310100", "difusor-luz-100", 80, false],
  ["icarai", "Niterói · Icaraí", "24220000", "home-luz-250", 70, true],
  ["copa", "Rio · Copacabana", "22041001", "difusor-luz-100", 80, true],
  ["minimum", "Icaraí · abaixo do mínimo", "24220000", "kit-descoberta", 25, false],
];
const hour = 3600000;
const money = n => "R$ " + n.toFixed(2).replace(".", ",");
const date = at => new Date(at).toLocaleString("pt-BR", {timeZone: "America/Sao_Paulo"});
export const activationKey = "freight-monitor-activation-v1";
const titles = {
  activation: "Teste de ativação do monitoramento de frete",
  alert: "Atenção ao frete da loja",
  renewal: "Renovação do Melhor Envio pendente",
  recovery: "Frete normalizado",
  update: "Atualização do frete",
};
const labels = Object.fromEntries(cases.map(([id, name]) => [id, name]));
labels.auth = "Autorização do Melhor Envio";

async function check([id, name, cep, sku, total, free], quote) {
  const row = {id, name, cep, total, free, ok: false};
  const fail = detail => ({ ...row, detail });
  try {
    const cart = validateItems([{id:sku, quantity:1}]);
    if (cart.subtotal !== total) return fail("Revisar o produto de teste. O preço do catálogo mudou.");
    const result = await quote(cep, cart);
    const rates = result.quotes;
    if (!rates?.length) return fail("Sem opções de entrega.");
    if (rates.some(q => q.regionalDelivery))
      return fail("Entrega regional de contingência disponível. Transportadora sem cotação.");
    if (!rates.every(q => Number.isFinite(q.price) && q.price >= 0))
      return fail("Valor de frete inválido.");
    const zero = rates.filter(q => q.price === 0);
    if (free) {
      if (!result.freeShippingEligible || result.promotionVerification !== "verified" ||
          zero.length !== 1 || !zero[0].freeShippingPromotion || !(zero[0].originalPrice > 0) ||
          rates.some(q => q.price > 0 && q.price < zero[0].originalPrice))
        return fail("A gratuidade da modalidade mais econômica não foi confirmada.");
    } else if (result.freeShippingEligible || zero.length || rates.some(q => q.freeShippingPromotion)) {
      return fail("Gratuidade indevida. Esta compra deveria pagar o frete.");
    }
    const cheapest = Math.min(...rates.map(q => q.price));
    return { ...row, ok:true, detail: free ? "Grátis" : "A partir de " + money(cheapest) };
  } catch (e) {
    if (["SHIPPING_TOKEN_INVALID","SHIPPING_NOT_AUTHORIZED","SHIPPING_PERMISSION_DENIED"].includes(e.code))
      return fail("Acesso ao Melhor Envio não confirmado.");
    if (e.code === "SHIPPING_SERVICES_UNAVAILABLE") return fail("Nenhuma modalidade disponível.");
    return fail("Não foi possível concluir a cotação.");
  }
}

export function needsCheck(state, tick) {
  if (!state) return true;
  if (tick <= state.at) return false;
  // A primeira falha é reconferida no próximo disparo. Durante um incidente, a cada 15 min.
  return Math.floor(tick/hour) > Math.floor(state.at/hour) ||
    state.pending.length > 0 || (state.open.length > 0 && tick - state.at >= hour/4);
}

function authorization(auth, fixed, now) {
  if (fixed) return {ok:true, detail:"Acesso fixo. Validade não monitorada."};
  if (!auth?.access_token || !auth.refresh_token || !Number.isFinite(auth.expires_at))
    return {ok:false, detail:"Não há autorização renovável. Verifique a conexão."};
  const left = auth.expires_at - now;
  if (left <= 0) return {ok:false, expired:true, detail:"Autorização vencida. Reconecte a loja."};
  if (left <= REFRESH_WINDOW_MS && auth.retry_after)
    return {ok:false, detail:"A renovação falhou. O acesso atual vence em " + date(auth.expires_at) + "."};
  return {ok:true, detail:"O acesso atual vence em " + date(auth.expires_at) + ". Renovação automática programada."};
}

// Os avisos são decididos por cenário. Uma recuperação parcial nunca encerra os demais.
export function nextMonitor(previous, at, rows, auth, fixed, now) {
  const access = authorization(auth, fixed, now);
  const failed = rows.filter(r => !r.ok).map(r => r.id);
  if (!access.ok) failed.push("auth");
  const before = previous?.open || [];
  const open = failed.filter(id => id === "auth" || before.includes(id) || previous?.pending.includes(id));
  const pending = failed.filter(id => !open.includes(id));
  const started = open.filter(id => !before.includes(id));
  const resolved = before.filter(id => !failed.includes(id));
  const expired = access.expired && !previous?.access.expired;
  let kind;
  if (!previous && !open.length) kind = "activation";
  else if (expired || started.length) kind = started.length === 1 && started[0] === "auth" && !expired ? "renewal" : "alert";
  else if (resolved.length) kind = failed.length ? "update" : "recovery";
  else if (!failed.length && previous?.partial) kind = "recovery";
  const partial = !!(failed.length && (resolved.length || previous?.partial));
  const events = previous?.events || [];
  const state = {at, rows, access, open, pending, partial, events};
  if (!kind) return {state};
  const key = kind === "activation" ? activationKey : "freight-" + at;
  const title = titles[kind];
  const lines = [];
  if (kind === "activation") lines.push("Este é o teste único de ativação da AMEVURI. As consultas são automáticas e não geram pedidos ou cobranças.");
  if (resolved.length) lines.push("Voltaram ao normal · " + resolved.map(id => labels[id]).join(", ") + ".");
  if (open.length) lines.push("Precisam de atenção · " + open.map(id => labels[id]).join(", ") + ".");
  if (pending.length) lines.push("Em nova verificação · " + pending.map(id => labels[id]).join(", ") + ".");
  if (kind === "recovery") lines.push("Todas as verificações de frete e de autorização passaram.");
  if (open.includes("auth")) lines.push("Confira a autorização na página privada da loja. Se necessário, reconecte o Melhor Envio.");
  if (open.some(id => id !== "auth")) lines.push("Confira as cotações no checkout. Se a falha continuar, verifique a conexão com o Melhor Envio.");
  const problems = rows.filter(r => !r.ok).map(r => r.name + " · " + r.detail);
  if (!access.ok) problems.push(access.detail);
  const event = {at, key, title, description:[...lines,...problems].join(" ")};
  state.events = [event, ...events].slice(0,50);
  // Somente descrições locais e números validados. Nunca incluir respostas externas ou credenciais.
  const html = `<div lang="pt-BR" style="max-width:600px;margin:auto;padding:24px;background:#fbf8f2;color:#103c32;font:16px/1.55 Arial,sans-serif">
    <strong style="letter-spacing:4px">AMEVURI</strong>
    <h1 style="font:normal 29px Georgia,serif">${title}</h1>
    <p>${date(at)} · Horário de Brasília</p>
    ${lines.map(s => "<p>" + s + "</p>").join("")}
    ${rows.map(r => `<p style="border-top:1px solid #dbd0be;padding-top:12px"><b>${r.name} · ${money(r.total)}</b><br>CEP ${r.cep.slice(0,5)}-${r.cep.slice(5)} · ${r.detail}</p>`).join("")}
    <p><b>Melhor Envio</b><br>${access.detail}</p>
    <p><a href="https://amevuri.com.br/admin-frete">Ver histórico privado</a> · <a href="https://amevuri.com.br/melhor-envio-conectar">Conferir conexão</a></p>
    <small>Nunca envie chaves ou senhas por e-mail.</small></div>`;
  return {state, key, payload:{to:"amevuri@amevuri.com.br", subject:"AMEVURI · " + title, html}};
}

export async function monitorShipping(env, store, tick, quote) {
  let activated = false;
  if (await store.claimShippingCheck(tick)) {
    const results = await Promise.all(cases.map(c => check(c, quote)));
    const notification = await store.finishShippingCheck(tick, results);
    if (notification) {
      // A fila persistente repete o envio em caso de indisponibilidade do e-mail.
      try {
        const sent = await deliver(env, store, notification.key, notification.entry);
        activated = notification.key === activationKey && sent.ok;
      }
      catch { console.warn("Frete: aviso aguardando nova tentativa de envio."); }
    }
  }
  const receipt = await store.activationToCheck();
  if (receipt) {
    // O recibo assíncrono chega depois do aceite. A espera só ocorre na ativação, fora do checkout.
    if (activated) await new Promise(resolve => setTimeout(resolve, 5000));
    const result = await activationReceipt(env, receipt).catch(() => "pending");
    await store.recordActivationReceipt(result);
  }
}
