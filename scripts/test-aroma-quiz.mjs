import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const pub=new URL('../public/',import.meta.url);
const context={window:{}};
vm.runInNewContext(fs.readFileSync(new URL('aroma-quiz.js',pub),'utf8'),context);
const resolve=context.window.AMEVURI_QUIZ.resolve;
const options=['refugio','presenca','leveza','aconchego'];
const mapping={refugio:'/green-tea',leveza:'/limao-siciliano-hortela',presenca:'/cumaru-sandalo',aconchego:'/sakura-musk'};
for(const answer of options)assert.equal(resolve(Array(4).fill(answer)).link,mapping[answer]);
const reached=new Set();
for(const a of options)for(const b of options)for(const c of options)for(const d of options){
 const answers=[a,b,c,d]; const result=resolve(answers);reached.add(result.link);
 const scores={};for(const answer of answers)scores[mapping[answer]]=(scores[mapping[answer]]||0)+1;
 const maximum=Math.max(...Object.values(scores));
 assert.equal(result.link,answers.map(x=>mapping[x]).find(x=>scores[x]===maximum));
 assert(fs.existsSync(new URL('.'+result.link+'.html',pub)));
}
assert.equal(reached.size,4);
assert.throws(()=>resolve([]));
const page=fs.readFileSync(new URL('encontre-seu-aroma.html',pub),'utf8');
assert(page.includes('src="/olfato.js"') && page.includes('src="/perfil.js"'));
const home=fs.readFileSync(new URL('index.html',pub),'utf8');
for(const name of ['FLOR','RAIZ','LUZ','PAUSA'])assert(home.includes('data-tone="'+name+'"'));
for(const mood of options)assert(home.includes('/encontre-seu-aroma?mood='+mood));
const sensory=vm.runInNewContext(fs.readFileSync(new URL('olfato.js',pub),'utf8')+';Olfato');
const results=new Set();
let verified=0;
for(let m=0;m<4;m++)for(let n=0;n<5;n++)for(let r=0;r<5;r++)for(let it=0;it<3;it++)for(let rit=0;rit<5;rit++){
 const x={m,n,r,it,rit,no:[],pick:-1};
 const y=sensory.decode(sensory.encode(x));
 assert.equal(JSON.stringify(x),JSON.stringify(y));
 const {list,tie}=sensory.resolve(y);
 assert.equal(list.length,4);
 results.add('/'+list[0].f.slug);
 if(tie)assert.equal(sensory.resolve({...x,pick:list[1].i}).list[0].i,list[1].i);
 for(let i=0;i<sensory.avoid.length;i++){
   const blocked=sensory.blocked([i]);
   assert(!sensory.resolve({...x,no:[i]}).list.some(z=>blocked.has(z.i)));
 }
 verified++;
}
assert.deepEqual(results,new Set(Object.values(mapping)));
assert.equal(verified,1500);
console.log('PASS: 1500 perfis de cinco etapas, exclusões, desempates e transferência ao atendimento.');
for (const route of Object.values(mapping)) {
 const page=fs.readFileSync(new URL('.'+route+'.html',pub),'utf8');
 assert(page.includes('data-add-cart') && page.includes('id="ritual-2"'));
}
console.log('PASS: 256 combinações do teste, quatro resultados, desempates e quatro coleções na página inicial.');
