import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { harness } from "./harness.mjs";

const h = await harness();
const quote = postalCode => h.api("/api/shipping-quote", {
  postalCode, items: [{id:"difusor-luz-100",quantity:2}],
});
const invalid = [{price:0},{price:-2},{price:"0.00"},{price:20,custom_price:"0.00"},
  {price:0.001},{price:null},{price:14,error:"Indisponível"},{price:"?"}];
h.state.carrierRates = invalid;
for (const cep of ["24220000","22041001","01310100"]) {
  const result = await quote(cep);
  assert.equal(result.data.code,"SHIPPING_SERVICES_UNAVAILABLE");
  assert.equal(result.status,422);
}
h.state.carrierRates = [...invalid,...[36,7,20,13,10,9].map((price,id)=>({
  price,id:id+1,name:"Serviço "+id,company:{name:id%2?"Correios":"Jadlog"},
}))];
const {data} = await quote("22041001");
assert.deepEqual(Array.from(data.quotes,q=>q.price),[7,9,10,13,20]);
assert.equal(new Set(data.quotes.map(q=>q.company)).size,2);
for (const file of ["index.html","checkout.html","commerce.js","trio-home.js"]) {
  const source = readFileSync(new URL("../public/"+file,import.meta.url),"utf8");
  assert.doesNotMatch(source,/(frete|entrega)( padrão)? (é )?gr[áa](tis|tuit[oa])|amevuri-regional|frete-local/i);
}
console.log("PASS Frete pago em todos os destinos, cinco menores tarifas válidas e fim da campanha na vitrine");
