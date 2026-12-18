function classificar(t,idx=0){
 const {b,c,v}=treino[idx],words=t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]+/g)||[]
 let cnt=new Map()
 for(const word of words){
  const w=' '+word+' '
  for(let n=3;n<=5;n++){
   for(let i=0;i+n<=w.length;i++){
    const key=w.slice(i,i+n);if(Object.hasOwn(v,key))cnt.set(key,(cnt.get(key)||0)+1)
   }
   if(w.length<=n)break
  }
 }
 let sums=c.map(()=>0),len=0
 for(const [k,f] of cnt){
  let data=v[k],x=(1+Math.log(f))*data[0];len+=x*x
  sums.forEach((_,i)=>sums[i]+=data[i+1]*x)
 }
 const ranking=sums.map((s,j)=>({name:c[j],score:b[j]+s/Math.sqrt(len||1)})).sort((a,b)=>b.score-a.score)
 return {name:ranking[0].name,score:ranking[0].score,gap:ranking[0].score-ranking[1].score,ranking}
}
