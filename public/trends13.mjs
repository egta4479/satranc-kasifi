const day=86400000
export function trend(rows,bank,now=Date.now()){
 const map=new Map(bank.map(p=>[p.id,p])),seen=new Set(),bins=Array.from({length:13},()=>[])
 const fresh=[]
 for(const a of [...rows].sort((a,b)=>a.ts-b.ts)){
 const p=map.get(a.id)
 if(!p||a.kind!=='real'||a.exam||seen.has(a.id)||a.ts>now)continue
 seen.add(a.id)
 const i=Math.floor((now-a.ts)/(7*day))
 if(i>=13)continue
 const x={...a,rating:p.rating};bins[12-i].push(x);fresh.push(x)
 }
 function summary(items){
 const n=items.length,ok=items.filter(x=>x.ok).length
 if(!n)return {n}
 const avg=Math.round(items.reduce((s,x)=>s+x.rating,0)/n)
 const pct=Math.round(100*ok/n)
 // Smooth small samples and find a difficulty giving roughly even odds.
 let lo=0,hi=3200
 for(let i=0;i<20;i++){
 const mid=(lo+hi)/2
 const expected=items.reduce((s,x)=>s+1/(1+10**((x.rating-mid)/400)),0)
 if(expected<n*(ok+2)/(n+4))lo=mid;else hi=mid
 }
 return {n,ok,pct,avg,level:Math.round((hi+lo)/20)*10}
 }
 const period=j=>summary(bins.slice(j,j+4).flat())
 return {weeks:bins.map(summary),recent:period(9),prior:period(5),count:fresh.length}
}
