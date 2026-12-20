export const normalize19=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/\p{M}/gu,'').trim()
export const matches19=(label,term)=>normalize19(term).split(/\s+/).every(word=>normalize19(label).includes(word))
export function section19(url){
 const key=url.split(':')[0]
 if(['films','curriculum','basics.html','stories','academy.html','mastery.html'].includes(key))return 'Dersler'
 if(['mylesson','predict','insights','review','room'].includes(key))return 'Maçlar'
 if(['progress','errors','adaptive'].includes(key))return 'Tekrar'
 return 'Alıştırmalar'
}
export function cell19(i,k){
 const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8}[k]
 if(!offset)return i
 const n=i+offset
 return n<0||n>63||Math.abs(offset)===1&&(i>>3)!==(n>>3)?i:n
}
export function valid19(s,bank,films,tales,now=Date.now()){
 if(!s||!Number.isInteger(s.step)||s.step<0||!Number.isFinite(s.ts)||now-s.ts>7*86400000)return false
 if(s.kind==='real'){
 const p=bank.get(s.id)
 return !!p&&!p.exam&&s.step%2===0&&s.step<p.line.length
 }
 if(!['tale','film'].includes(s.kind)||!Number.isInteger(s.id))return false
 const lesson=films[s.kind==='tale'?tales[s.id]?.[0]:s.id]
 return !!lesson&&s.step<lesson[2].split(' ').length+(s.trial?0:1)
}
