export function pairs12(bank,used,target,rounds=3){
 const sets=Array.from({length:rounds},()=>[]),avoid=new Set(used)
 for(const k of ['mate','tactic','mixed','endgame','mate','tactic']){
 const pool=bank.filter(x=>x.group===k&&!x.exam&&!avoid.has(x.id)).sort((a,b)=>Math.abs(a.rating-target)-Math.abs(b.rating-target))
 let triple
 for(const x of pool){
 const near=pool.filter(t=>t.line.length===x.line.length&&Math.abs(t.rating-x.rating)<=40&&t.fen.split(' ')[1]===x.fen.split(' ')[1])
 if(near.length>=rounds){triple=near.slice(0,rounds);break}
 }
 if(!triple)return null
 for(const set of sets){
 const x=triple.splice(Math.floor(Math.random()*triple.length),1)[0]
 avoid.add(x.id);set.push(x.id)
 }
 }
 return sets
}
export function agreement(rows){
 if(!rows.length)return null
 const labels=[0,1,2,3],n=rows.length,observed=rows.filter(x=>x.a===x.b).length/n
 const expected=labels.reduce((s,i)=>s+rows.filter(x=>x.a===i).length*rows.filter(x=>x.b===i).length,0)/(n*n)
 return {observed,kappa:expected===1?null:(observed-expected)/(1-expected),n}
}
