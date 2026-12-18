const Olfato=(()=>{
 const families=[
  {t:'Luz',n:'Limão Siciliano & Hortelã',f:'Cítrica e verde',slug:'limao-siciliano-hortela',p:'/assets/colecoes/tela/2745a8e95bfd9ece.webp',short:'Limão e hortelã',idea:'a casca do limão siciliano e as folhas de hortelã dão uma saída viva. O cedro deixa um fundo seco.',tip:'o frescor vivo da hortelã',tone:'#faf0ce'},
  {t:'Pausa',n:'Green Tea',f:'Verde e floral',slug:'green-tea',p:'/assets/colecoes/tela/cf2c3d27dd2b0d8a.webp',short:'Chá verde e flor de laranjeira',idea:'o chá verde abre com um toque de bergamota. A flor de laranjeira e a íris deixam uma impressão mais macia.',tip:'o toque suave de chá e flores',tone:'#e6edda'},
  {t:'Flor',n:'Árvore de Sakura & Musk',f:'Floral frutada',slug:'sakura-musk',p:'/assets/colecoes/tela/7ac3caf5fc09ab90.webp',short:'Cerejeira e maçã',idea:'a maçã e o cassis dão brilho à flor de cerejeira. O musk deixa uma sensação de tecido macio.',tip:'o lado frutado da cerejeira',tone:'#f6e7e4'},
  {t:'Raiz',n:'Cumaru & Sândalo',f:'Amadeirada e quente',slug:'cumaru-sandalo',p:'/assets/colecoes/tela/820dc7d39fbca20f.webp',short:'Cedro, cumaru e sândalo',idea:'o cedro abre com um toque seco. O cumaru, o sândalo e a baunilha trazem calor ao fundo.',tip:'o calor das madeiras',tone:'#f1e1ce'}
 ]
 const avoid=[['Cítricos',[0,1,2]],['Flores',[1,2]],['Hortelã',[0]],['Baunilha',[3]],['Musk',[1,2,3]],['Patchouli',[0]],['Sândalo',[2,3]],['Madeiras',[0,1,2,3]]]
 const mood=[['Leveza','A sensação de abrir as janelas pela manhã',[5,3,2,0],'leveza'],['Refúgio','Um momento de silêncio ao chegar em casa',[1,5,3,2],'refugio'],['Aconchego','A proximidade de uma conversa sem pressa',[0,2,5,4],'aconchego'],['Presença','Um perfume que os convidados vão lembrar',[2,0,2,5],'presenca']]
 const room=[['Sala ou entrada','na sala ou na entrada',[1,0,1,2]],['Quarto','no quarto',[0,2,2,0]],['Lavabo','no lavabo',[2,1,0,0]],['Escritório','no escritório',[2,2,0,0]],['Mais de um espaço','em diferentes espaços',[0,0,0,0]]]
 const familyBias=[[9,2,0,0],[2,9,2,0],[0,2,9,1],[0,0,1,9],[0,0,0,0]]
 const rituals=[
  ['Perfume contínuo','Difusor de varetas, sem chama','Difusor 100ml',80,6,'As varetas perfumam o ambiente aos poucos.'],
  ['Escolher quando perfumar','Home Parfum em spray, sem chama','Home Parfum PET · 250 ml',70,3,'O spray permite escolher o momento de perfumar.'],
  ['Acender uma vela','Uma pausa à luz da chama','Vela aromática · 130 g',80,2,'Para um momento à luz da vela, sempre com supervisão.'],
  ['Experimentar primeiro','Miniatura de vela','Miniatura de vela · 20 g',10,5,'Uma forma de conhecer o aroma antes de escolher o tamanho maior.'],
  ['Aquecer a cera','Wax Melts para usar com aquecedor','Wax Melts · 80 g',60,4,'Para usar com um aquecedor de cera compatível.']
 ]
 const intensity=['Sutil','Equilibrada','Marcante']
 const blocked=(avoids)=>new Set(avoids.flatMap(i=>avoid[i][1]))
 function rank(x){
  const excluded=blocked(x.no)
  return families.map((f,i)=>({i,f,s:mood[x.m][2][i]+familyBias[x.n][i]+room[x.r][2][i]+[[0,2,1,0],[0,0,0,0],[1,0,1,2]][x.it][i]})).filter(el=>!excluded.has(el.i)).sort((a,b)=>b.s-a.s)
 }
 function resolve(x){
  const list=rank(x),close=list.length>1&&list[0].s-list[1].s<=2
  if(close && list[1].i===x.pick)[list[0],list[1]]=[list[1],list[0]]
  return {list,close,tie:close&&![list[0].i,list[1].i].includes(x.pick)}
 }
 function encode(x){return [x.m,x.n,x.r,x.it,x.rit,x.no.reduce((a,i)=>a|(1<<i),0),x.pick??-1].join('.')}
 function decode(s){
  if(!/^[0-3]\.[0-4]\.[0-4]\.[0-2]\.[0-4]\.\d{1,3}\.(?:-1|[0-3])$/.test(s||''))return null
  const [m,n,r,it,rit,bits,pick]=s.split('.').map(Number)
  return bits<=255?{m,n,r,it,rit,no:avoid.map((a,i)=>i).filter(i=>bits&(1<<i)),pick}:null
 }
 function describe(x){
  const {list,tie}=resolve(x)
  return {sensacao:mood[x.m][0],preferencia:families[x.n]?.short||'Em aberto',ambiente:room[x.r][0],intensidade:intensity[x.it],evitar:x.no.map(i=>avoid[i][0]),ritual:rituals[x.rit][0],sugestao:!tie&&list.length?list[0].f.t:'Sem combinação definida'}
 }
 return {families,mood,room,avoid,rituals,intensity,rank,blocked,resolve,encode,decode,describe}
})()
if(typeof module!=='undefined')module.exports=Olfato
