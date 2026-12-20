import {Chess} from './vendor/chessjs/chess.mjs'
import {describe,idea} from './mentor8.mjs'
import {explainReply} from './guide14.mjs'
import {tactics} from './transfer15.mjs'
export function frames17(fen,move,reply){
 const g=new Chess(fen),us=g.turn(),m=g.move(move)
 const risk=g.board().flat().filter(x=>x&&x.color===us&&x.type!=='k'&&!g.isAttacked(x.square,us)&&g.isAttacked(x.square,g.turn()))
 const notes=risk.length?' '+risk.map(x=>x.square).join(' ve ')+(risk.length===1?' karesindeki taşın korumasız ve saldırı altında.':' karelerindeki taşların korumasız ve saldırı altında.'):''
 const end=g.isCheckmate()?'Şah mat!':g.isStalemate()?'Pat. Rakip hamle yapamıyor ve şahı tehdit altında değil.':g.isDraw()?'Oyun berabere.':idea(fen,move)+notes
 const frames=[{fen,arrow:move,title:'Hamleyi incele',text:describe(fen,move)},{fen:m.after,last:move,title:'Ne değişti?',text:end,risk:risk.map(x=>x.square)}]
 if(!g.isGameOver()&&reply&&g.moves({verbose:true}).some(x=>x.lan===reply)){
 const r=g.move(reply)
 frames.push({fen:m.after,last:move,arrow:reply,title:'Rakibin olası cevabı',text:describe(m.after,reply)},{fen:r.after,last:reply,title:'Sonuca bak',text:explainReply(fen,move,reply)})
 }
 return frames
}
export function lessons17(reports){
 return reports.flatMap(r=>r.events.flatMap(e=>{
 const types=Object.entries(e.statuses||{[e.type]:e.status}).filter(([k,s])=>s==='miss'&&Object.hasOwn(tactics,k)).map(([k])=>k)
 return types.length?[{...e,types,key:r.id+'-'+e.ply,game:r.id}]:[]
 }))
}
