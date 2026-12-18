import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CATALOG, validateItems } from "../src/lib/catalog.js";
import { harness, payload } from "./harness.mjs";

const kit = "kit-10-varetas-fibra-preta";
const item = (id,quantity=1) => ({id,quantity});
const scents = ["sakura","pausa","luz","cumaru"];
const h = await harness();
h.memory.set("inventory", {"vela-sakura-100":4,"vela-cumaru-100":3,"home-sakura-250":9});
const stock = await h.store.getInventory();
assert.equal(stock["vela-cumaru-100"],9);
assert.equal(stock["vela-sakura-100"],10);
assert.equal(stock["home-sakura-250"],9);
assert.equal(stock[kit],10);
assert.equal(Object.keys(stock).length,42);
assert.equal((await h.store.getInventory())["vela-cumaru-100"],9);
const browser = readFileSync(new URL("../public/commerce.js", import.meta.url),"utf8");
const front = JSON.parse(browser.split("const PRODUCTS = ")[1].split(";")[0]);
const discovery = "kit-descoberta";
assert.equal(stock[discovery],10);
assert.equal(front[discovery].price,25);
assert.equal(CATALOG[discovery].size,"4 amostras de 8 ml");
assert.deepEqual(CATALOG[discovery].shipping,{weightKg:0.1,widthCm:10,heightCm:14,lengthCm:3});
assert.equal(validateItems([item(discovery,10)]).subtotal,250);
assert.throws(()=>validateItems([item(discovery,10),item(discovery)]));
assert.equal(validateItems([item(discovery),item('refil-difusor-luz-100')]).subtotal,65);
assert.equal(validateItems([item(discovery),item('refil-difusor-luz-100'),item(kit)]).subtotal,75);
const trial = await h.api('/api/create-checkout',{...payload(),items:[item(discovery,2)]});
assert.equal(trial.status,200,JSON.stringify(trial.data));
assert.equal(trial.data.subtotal,50);
assert.equal((await h.store.getInventory())[discovery],8);
assert.equal((await h.store.getInventory())[kit],10);
h.state.checkouts.get(trial.data.checkoutId).status = 'EXPIRED';
await h.api('/api/verify-checkout?orderId='+trial.data.orderId);
assert.equal((await h.store.getInventory())[discovery],10);
const formatPrices = {"vela-*-100":50,"vela-*-120":80,"mini-*-20":10,"wax-*-60":60,
  "home-*-250":70,"home-*-vidro-250":90,"difusor-*-100":80,"difusor-*-150":110,
  "refil-home-*-100":40,"refil-difusor-*-100":40};
for(const scent of scents) {
  for(const [format,price] of Object.entries(formatPrices)){
    const id = format.replace("*",scent);
    const p = CATALOG[id];
    assert.equal(p.price,price,id);
    assert.equal(front[id].price,p.price,id);
    assert.equal(p.initialStock,10,id);
    assert.equal(validateItems([item(id,10)]).subtotal,10*price);
    assert.throws(()=>validateItems([item(id,6),item(id,5)]));
    if(format === "home-*-vidro-250" || format === "difusor-*-150")
      assert.deepEqual(p.shipping,{weightKg:0.7,widthCm:10,heightCm:16,lengthCm:10});
    if(format.startsWith("refil")) {
      assert.ok(readFileSync(new URL("../public/assets/colecoes/"+id+".png",import.meta.url)).length>10000);
    }
  }
  const refill = "refil-difusor-"+scent+"-100";
  for(let a=1;a<=10;a++) for(let b=1;b<=10;b++){
    const cart=[item(refill,a),item(kit,b)];
    assert.equal(validateItems(cart).subtotal,40*a+15*b-5*Math.min(a,b));
  }
  for(const id of ["refil-home-"+scent+"-100","difusor-"+scent+"-100","difusor-"+scent+"-150"]){
    assert.equal(validateItems([item(id),item(kit)]).subtotal,CATALOG[id].price+15);
  }
}
const cart = [item("refil-difusor-pausa-100"),item("refil-difusor-luz-100"),item(kit,2)];
const req = {...payload(),items:cart,discount:999};
const order = await h.api("/api/create-checkout",req);
assert.equal(order.status,200,JSON.stringify(order.data));
assert.equal(order.data.subtotal,100);
assert.equal(order.data.total,112.50);
assert.equal((await h.store.getOrder(order.data.orderId)).bundleDiscount,10);
assert.equal((await h.store.getInventory())[kit],8);
assert.equal((await h.store.getInventory())["refil-home-pausa-100"],10);
assert.equal((await h.store.getInventory())["refil-difusor-pausa-100"],9);
assert.equal((await h.api("/api/create-checkout",{...payload(),items:[item(kit,9)]})).status,409);
h.state.checkouts.get(order.data.checkoutId).status = "EXPIRED";
await h.api("/api/verify-checkout?orderId="+order.data.orderId);
assert.equal((await h.store.getInventory())[kit],10);
assert.equal((await h.store.getInventory())["refil-difusor-luz-100"],10);
await h.drain();
console.log("PASS: 42 produtos, migração, frete, desconto, reserva e estorno dos refis e kits.");
