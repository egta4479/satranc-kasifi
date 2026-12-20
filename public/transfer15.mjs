import {extra16,detect16} from './motifs16.mjs'
import {Chess} from './vendor/chessjs/chess.mjs'
export const tactics={
 mateIn1:['Tek hamlede mat','Şah çekince rakip kaçabilir, araya girebilir veya taşını alabilir mi?',11],
 fork:['Çatal','Bir taşınla iki hedefe birden saldırabileceğin bir kare ara.',0],
 doubleCheck:['Çifte şah','Bir taş çekilince arkadaki taş da şah çekebilir mi?',7],
 hangingPiece:['Korumasız taş','Rakibin hangi taşını hemen geri alınmadan alabilirsin?',2],
 promotion:['Terfi','Son sıraya ulaşabilecek bir piyonun var mı?',8]
}
Object.assign(tactics,extra16)
export function motif(fen,move){return detect16(fen,move).find(x=>!extra16[x])||null}
export function replay(x){
 const g=new Chess(x.start||x.startFen||undefined),turns=[]
 let last
 for(const u of x.moves){
 if(g.isGameOver())throw Error('Oyun bittikten sonra hamle var.')
 const m=g.move(u)
 if(m.color===x.side)turns.push({fen:m.before,actual:m.lan,ply:turns.length,last})
 last={captured:m.captured,to:m.to}
 }
 return turns
}
export function outcome(turn,best,played){
 const {fen,actual}=turn
 if(!best?.move||!best.depth)return
 const types=detect16(fen,best.move,best,turn.last),type=types[0]
 if(!type)return
 const same=actual===best.move
 if(!same&&(!played?.depth||played.move!==actual))return
 const score=e=>e.kind==='mate'?Math.sign(e.score)*(100000-Math.abs(e.score)):e.score
 const gap=same?0:score(best)-score(played)
 const equivalent=same||gap<=45||best.kind==='mate'&&best.score>0&&played.kind==='mate'&&played.score>0
 const actualTypes=same?types:detect16(fen,actual,played,turn.last)
 const statuses=Object.fromEntries(types.map(k=>[k,same||equivalent&&actualTypes.includes(k)?'hit':equivalent?'other':gap>=110?'miss':'uncertain']))
 const status=statuses[type]
 return {...turn,counter:played?.pv?.[0]===actual?played.pv[1]:null,type,statuses,best:best.move,status,reply:best.pv?.[0]===best.move?best.pv[1]:null}
}
export async function scan15(x,engine,notify,alive){
 const turns=replay(x),events=[]
 for(const t of turns){
 if(!alive())throw Error('Durduruldu.')
 const best=await engine.evaluate(t.fen,{ms:190})
 if(!best.depth||!best.move)throw Error('Motor bu konum için sonuç vermedi.')
 if(detect16(t.fen,best.move,best,t.last).length){
 const played=best.move===t.actual?best:await engine.evaluate(t.fen,{ms:190,searchmoves:t.actual})
 const item=outcome(t,best,played)
 if(item)events.push(item)
 }
 notify(t.ply+1,turns.length)
 }
 return {version:17,id:x.key,ts:x.ts,events,n:turns.length}
}
export function summary15(reports,attempts,bank){
 const seen=new Map()
 for(const r of [...attempts].sort((a,b)=>a.ts-b.ts))if(r.kind==='real'&&!r.exam&&!seen.has(r.id))seen.set(r.id,r.ok)
 const tried=bank.filter(p=>seen.has(p.id))
 const items=reports.flatMap(r=>r.events.map(e=>({...e,key:r.id+'-'+e.ply})))
 return Object.keys(tactics).map(type=>{
 const filtered=items.filter(e=>e.statuses?.[type]||e.type===type).map(e=>({...e,type,status:e.statuses?.[type]||e.status}))
 const puzzles=tried.filter(p=>p.themes.includes(type))
 const misses=filtered.filter(x=>x.status==='miss')
 const unique=new Set(misses.map(x=>x.fen.split(' ').slice(0,4).join(' '))).size
 const wrong=puzzles.filter(p=>!seen.get(p.id)).length
 return {type,misses,hits:filtered.filter(x=>x.status==='hit').length,other:filtered.filter(x=>x.status==='other').length,uncertain:filtered.filter(x=>x.status==='uncertain').length,n:puzzles.length,ok:puzzles.length-wrong,repeated:unique>=2||puzzles.length>=4&&wrong>=3&&wrong/puzzles.length>=.5}
 })
}
export function error15(fen,move,expected){
 const g=new Chess(fen),m=g.move(move)
 if(g.isStalemate())return 'pat'
 if(g.isGameOver())return ''
 const replies=g.moves({verbose:true})
 if(replies.some(x=>x.san.endsWith('#')))return 'mate'
 if(replies.some(x=>x.captured&&x.to===m.to&&!new Chess(x.after).moves({verbose:true}).some(y=>y.captured&&y.to===x.to)))return 'loose'
 if(motif(fen,expected)==='mateIn1'&&!g.inCheck())return 'checks'
 return ''
}
export const warnings15={
 pat:['Pat riski','Mat için şah tehdit altında olmalı. Rakibin hamlesi yoksa ama şah çekmediysen oyun berabere biter.','listen:stalemate'],
 mate:['Rakibin mat tehdidi','Taşını bırakmadan önce rakibin şah çekebileceği bütün karelere bak.','film:6'],
 loose:['Savunmasız kalan taş','Taşını götüreceğin kareye kim saldırıyor? Rakip alırsa hangi taşınla geri alabilirsin? Bazen taş vermek bilinçli bir fedadır.','film:2'],
 checks:['Kaçan mat','Önce şah çekebildiğin hamleleri düşün. Sonra kaçış karelerini say.','film:11']
}
export function flags15(log){
 return Object.entries(warnings15).map(([key,values])=>({key,values,n:new Set(log.slice(-30).filter(x=>x.key===key).map(x=>x.id)).size})).filter(x=>x.n>=2).sort((a,b)=>b.n-a.n)
}
