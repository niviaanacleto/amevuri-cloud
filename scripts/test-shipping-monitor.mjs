import assert from "node:assert/strict";
import { harness } from "./harness.mjs";

const time = Date.UTC(2026,11,20,15,0);
const day = 86400000;
const sendCalls = h => h.state.calls.filter(c => c.url === "https://api.resend.com/emails" && c.method === "POST");
const quotes = h => h.state.calls.filter(c => c.url.endsWith("/calculate"));
const setup = async () => {
  const h = await harness();
  h.state.fastTimers = true;
  Object.assign(h.env, {AMEVURI_FREIGHT_MONITOR:"production", MELHOR_ENVIO_ENV:"production",
    AMEVURI_SITE_URL:"https://amevuri.com.br"});
  delete h.env.MELHOR_ENVIO_TOKEN;
  await h.store.putAuth("oauth-token", {access_token:"demo-private",refresh_token:"demo-private-2",expires_at:Date.now()+10*day});
  h.state.postalCodes = {
    "24220000":{cep:"24220-000",bairro:"Icaraí",localidade:"Niterói",uf:"RJ"},
    "22041001":{cep:"22041-001",bairro:"Copacabana",localidade:"Rio de Janeiro",uf:"RJ"},
    "01310100":{cep:"01310-100",bairro:"Bela Vista",localidade:"São Paulo",uf:"SP"},
  };
  h.tick = async minutes => {
    await h.worker.scheduled({scheduledTime:time+minutes*60000},h.env,h.ctx);
    await h.drain();
  };
  return h;
};

export function registerShippingTests(test) {
  test("Frete monitorado apenas em produção, nas duas regiões e abaixo do mínimo", async () => {
    const h = await setup();
    h.env.MELHOR_ENVIO_ENV = "sandbox";
    await h.tick(0);
    assert.equal(quotes(h).length, 0);
    h.env.MELHOR_ENVIO_ENV = "production";
    await Promise.all([h.tick(5), h.tick(5)]);
    await h.tick(10);
    await h.tick(55);
    assert.equal(quotes(h).length,4);
    assert.deepEqual(quotes(h).map(q=>q.body.to.postal_code).sort(),["01310100","22041001","24220000","24220000"]);
    await h.tick(60);
    assert.equal(quotes(h).length,8);
    assert.equal(h.state.checkouts.size,0);
    assert.ok(!h.memory.has("inventory"));
    assert.equal(sendCalls(h).length,1);
    const mail = sendCalls(h)[0];
    assert.deepEqual(Array.from(mail.body.to),["amevuri@amevuri.com.br"]);
    assert.match(mail.body.subject,/Teste de ativação/);
    assert.match(mail.body.html,/Copacabana/);
    assert.doesNotMatch(mail.body.html,/demo-private|test-admin|test-secret/);
    const summary = (await h.api("/api/health")).data.freightMonitor;
    assert.equal(summary.passed,4);
    assert.equal(summary.activation,"delivered");
    assert.equal(summary.ok,true);
    assert.equal(summary.checkedAt,new Date(time+3600000).toISOString());
  });
  test("Falha isolada é conferida após 5 minutos sem alarme indevido", async () => {
    const h = await setup();
    await h.tick(0);
    h.state.failedDestinations = ["01310100"];
    await h.tick(60);
    assert.equal((await h.store.freightReport()).pending[0],"sp");
    h.state.failedDestinations = [];
    await h.tick(65);
    await h.tick(70);
    assert.equal(quotes(h).length,12);
    assert.equal(sendCalls(h).length,1);
    assert.equal((await h.store.freightSummary()).ok,true);
  });
  test("Falha persistente agrega avisos, separa a contingência e informa cada recuperação", async () => {
    const h = await setup();
    await h.tick(0);
    h.state.carrierFailure = 503;
    await h.tick(60);
    await h.tick(65);
    await h.tick(70);
    await h.tick(80);
    await h.tick(120);
    assert.equal(sendCalls(h).length,2);
    assert.match(sendCalls(h)[1].body.subject,/Atenção/);
    assert.match(sendCalls(h)[1].body.html,/contingência/);
    h.state.carrierFailure = null;
    h.state.failedDestinations = ["01310100"];
    await h.tick(135);
    assert.match(sendCalls(h)[2].body.subject,/Atualização/);
    assert.equal((await h.store.freightReport()).open.length,1);
    h.state.failedDestinations = [];
    await h.tick(150);
    await h.tick(180);
    assert.equal(sendCalls(h).length,4);
    assert.match(sendCalls(h)[3].body.subject,/normalizado/);
    assert.equal((await h.store.freightSummary()).passed,4);
    for (const {body} of sendCalls(h)) assert.deepEqual(Array.from(body.to),["amevuri@amevuri.com.br"]);
  });
  test("Falha na renovação alerta antes de vencer mesmo com quatro tarifas corretas", async () => {
    const h = await setup();
    await h.tick(0);
    await h.store.putAuth("oauth-token",{access_token:"demo-private",refresh_token:"demo-private-2",expires_at:Date.now()+3600000});
    h.state.refreshFailure = 503;
    await h.tick(60);
    await h.tick(75);
    assert.equal(sendCalls(h).length,2);
    assert.equal((await h.store.freightSummary()).passed,4);
    assert.match(sendCalls(h)[1].body.subject,/Renovação/);
    assert.match(sendCalls(h)[1].body.html,/vence em/);
    h.state.refreshFailure = null;
    const rec = await h.store.getAuth("oauth-token");
    await h.store.putAuth("oauth-token",{...rec,retry_after:0});
    await h.tick(90);
    assert.equal(sendCalls(h).length,3);
    assert.match(sendCalls(h)[2].body.subject,/normalizado/);
    assert.equal((await h.store.freightSummary()).ok,true);
  });
  test("Histórico privado bloqueia acessos públicos, sem segredos no relatório ou na consulta de saúde",async()=>{
    const h = await setup();
    await h.tick(0);
    const route = "/api/admin-shipping-monitor";
    assert.equal((await h.api(route)).status,401);
    assert.equal((await h.api(route,undefined,{"x-amevuri-setup-key":"wrong"})).status,401);
    const headers = {"x-amevuri-setup-key":h.env.AMEVURI_SETUP_KEY};
    assert.equal((await h.api(route,{},headers)).status,405);
    const response = await h.api(route,undefined,headers);
    assert.equal(response.data.report.events.length,1);
    assert.ok(response.data.report.events[0].sentAt);
    assert.equal(response.headers["cache-control"],"no-store");
    assert.doesNotMatch(JSON.stringify(response.data),/demo-private|test-admin|test-secret|providerId|apiKey|refresh_token/);
    assert.doesNotMatch(JSON.stringify((await h.api("/api/health")).data),/demo-private|Copacabana|@|expires_at|01310|events/);
    assert.equal(sendCalls(h).length,1);
  });
  test("Fila de alertas recupera envio com a mesma chave, sem confundir aceite e entrega",async()=>{
    const h = await setup();
    h.state.emailFail = true;
    await h.tick(0);
    assert.equal((await h.store.freightSummary()).activation,"queued");
    const [id,mail] = [...h.memory].find(([k])=>k.startsWith("notify:freight"));
    assert.equal(mail.state,"pending");
    h.memory.set(id,{...mail,nextAttemptAt:0});
    h.state.emailFail = false;
    h.state.receiptStatus = 403;
    await h.tick(5);
    await h.tick(10);
    assert.equal((await h.store.freightSummary()).activation,"accepted");
    assert.equal(sendCalls(h).length,2);
    assert.equal(sendCalls(h)[0].headers["Idempotency-Key"],sendCalls(h)[1].headers["Idempotency-Key"]);
    assert.equal(h.state.calls.filter(c=>c.method==="GET" && c.url.includes("api.resend.com")).length,1);
  });
  test("Valor zero indevido, falha de CEP e recuperação posterior são detectados",async()=>{
    const h = await setup();
    await h.tick(0);
    h.state.quotePrice=0;
    await h.tick(60);
    await h.tick(65);
    assert.equal((await h.store.freightSummary()).passed,0);
    assert.match(sendCalls(h)[1].body.html,/Gratuidade indevida/);
    h.state.quotePrice=11;
    h.state.postalCodes["22041001"]={erro:true};
    await h.tick(80);
    assert.equal((await h.store.freightSummary()).passed,3);
    assert.match(sendCalls(h)[2].body.html,/gratuidade da modalidade/);
  });
  test("Ativação sem entrega comprovada não aparece como entregue",async()=>{
    const h = await setup();
    h.state.deliveryEvent = "sent";
    await h.tick(0);
    assert.equal((await h.store.freightSummary()).activation,"accepted");
    h.state.deliveryEvent = "bounced";
    await h.tick(5);
    assert.equal((await h.store.freightSummary()).activation,"failed");
    assert.equal(sendCalls(h).length,1);
  });
}
