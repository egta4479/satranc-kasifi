import {islands} from "./islands13.mjs"
import {Chess} from './vendor/chessjs/chess.mjs'
export const chapters=[
 ['Ayışığı Koyu','Tek hamlede mat','Köpük','🐳','07zsM','02O7b','7k/8/6K1/8/8/8/8/1Q6 w - - 0 1','Vezirle şahını yan yana çalıştır. Pat yapmamaya dikkat et.'],
 ['Çatal Ormanı','Çifte tehdit','Fındık','🦊','07roS','0822d','7k/8/8/8/8/8/RR6/4K3 w - - 0 1','Kaleleri sırayla kullan. Rakip şahı kenara doğru sür.'],
 ['Taş Köprü','Açmaz','Kaya','🐢','02J2r','07qTK','6k1/8/8/8/8/8/8/R3K3 w - - 0 1','Kaleyle alanı daralt, sonra şahını yaklaştır.'],
 ['Bulut Kalesi','İki hamlede mat','Poyraz','🦉','0FWat','03BcT','sy9-KPk-4','Geçer piyonu şahınla koru. Son sıraya varınca terfi et.'],
 ['Buz Geçidi','Savunma','Luna','🐺','07YSy','0LB0r','tb-philidor','Kaleyi etkin tut. Beraberlik de geçidi açar!'],
 ['Altın Zirve','Taş fedası','Alev','🐲','03FNc','08xqh','tb-lucena','Rakip kalenin şahlarını engellemek için kendi kalenle köprü kur.'],
 ['Fener Burnu','Son sıra matı','Işık','🐧','0EIfL','014It','sy9-KPkp-1','Piyonların terfiye kaç hamlede ulaşacağını say.'],
 ['Gizli Vadi','Açılan saldırı','Çınar','🐻','03MvE','05vBE','sy9-KBPk-2','Piyonun yolunu açarken filini koru.'],
 ['Mercan Resifi','Saptırma','İnci','🐙','066RW','00O9Z','sy9-KNkp-1','Piyonu durdur. Beraberlik de bu adayı açar.'],
 ['Rüzgâr Kulesi','Şiş taktiği','Yel','🦅','0HzmF','097CY','sy9-KRkp-2','Kalenin uzaktan neleri kontrol ettiğine bak.'],
 ['Sessiz Liman','Sessiz hamle','Pati','🐆','0AOr3','06XlC','sy9-KRkr-8','Rakibin şah çekebileceği kareleri bul. Beraberlik yeterli.'],
 ['Yıldız Sarayı','Üç hamlede mat','Atlas','🦁','0AXpn','0AaUW','sy9-KQkr-1','Vezir ve şahını birlikte kullan. Kaleyi şahından ayırmaya çalış.']
]
chapters.push(...islands)
export function endResult(g,side){
 if(g.isCheckmate())return g.turn()===side?'loss':'win'
 if(g.isStalemate()||g.isInsufficientMaterial()||g.isThreefoldRepetition()||g.isDrawByFiftyMoves())return 'draw'
 return ''
}
const base=new Chess().fen()
export function sample(local,recorded){
 const one=local.filter(x=>x&&['1-0','0-1','1/2-1/2'].includes(x.result)&&Array.isArray(x.moves)).map(x=>({...x,score:x.result==='1/2-1/2'?.5:Number(x.result===(x.side==='w'?'1-0':'0-1'))}))
 const two=recorded.filter(x=>x&&x.moves&&typeof x.moves==='string'&&(!x.start||x.start.split(' ').slice(0,4).join(' ')===base.split(' ').slice(0,4).join(' '))).map(x=>({...x,side:x.color,moves:x.moves.trim().split(/\s+/)}))
 return [...one,...two].filter(x=>['w','b'].includes(x.side)&&[0,.5,1].includes(x.score)&&x.moves.length>=6&&x.moves.length<=500).sort((a,b)=>b.ts-a.ts).slice(0,40)
}
export function openingsIndex(lines){
 const index=new Map()
 for(const l of lines){
 let prefix=''
 for(let i=0;i<l.moves.length;i++){
 prefix+=' '+l.moves[i]
 if(i<3)continue
 if(!index.has(prefix))index.set(prefix,l)
 else if(index.get(prefix)?.family!==l.family)index.set(prefix,null)
 }}
 return index
}
export function inspectGame(x,index){
 const g=new Chess(),side=x.side,decisions=[],counts=[0,0,0],opp=side==='w'?'b':'w'
 let prefix='',opening=null,turns=0,depth=0
 try{
 for(const [i,u] of x.moves.entries()){
 if(typeof u!=='string'||!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(u))return null
 if(g.isCheckmate()||g.isStalemate()||g.isInsufficientMaterial())return null
 const from=u.slice(0,2),own=g.turn()===side,checked=g.inCheck()
 const underFire=own&&g.isAttacked(from,opp)
 const m=g.move({from,to:u.slice(2,4),promotion:u[4]})
 if(i<30){prefix+=' '+u;if(index.get(prefix)){opening=index.get(prefix);depth=i+1}}
 if(!own)continue
 turns++
 if(checked)continue
 const pushes=g.board().flat().some(y=>y&&y.color===opp&&['q','r'].includes(y.type)&&g.attackers(y.square,side).includes(m.to))
 let classId=3
 if(g.inCheck()||pushes)classId=0
 else if(m.isKingsideCastle()||m.isQueensideCastle()||(underFire&&!g.isAttacked(m.to,opp)&&!m.captured))classId=1
 else if(!m.captured&&(['e4','d4','e5','d5'].includes(m.to)||(['n','b'].includes(m.piece)&&m.from[1]===(side==='w'?'1':'8'))||['d4','d5','e4','e5'].some(s=>g.attackers(s,side).includes(m.to))))classId=2
 if(classId<3)counts[classId]++
 decisions.push({fen:m.before,uci:u,classId})
 }
 if((g.isCheckmate()||g.isStalemate()||g.isInsufficientMaterial())&&x.score!==(g.isCheckmate()?Number(g.turn()!==side):.5))return null
 return {decisions,counts,turns,opening,depth,score:x.score,side}
 }catch{return null}
}
export function summarize(games){
 const groups=new Map(),counts=[0,0,0];let turns=0
 for(const g of games){
 turns+=g.turns;g.counts.forEach((n,i)=>counts[i]+=n)
 if(!g.opening)continue
 const key=g.side+g.opening.family
 const r=groups.get(key)||{family:g.opening.family,side:g.side,n:0,points:0,depth:0}
 r.n++;r.points+=g.score
 if(g.depth>r.depth){r.depth=g.depth;r.line=g.opening}
 groups.set(key,r)
 }
 const list=[...groups.values()].map(x=>({...x,pct:Math.round(x.points/x.n*100),rank:(x.points+1)/(x.n+2)})).sort((a,b)=>b.rank-a.rank||b.n-a.n)
 const signals=counts.reduce((a,b)=>a+b,0),sorted=[...counts].sort((a,b)=>b-a)
 const ready=games.length>=5&&turns>=50&&signals>=20
 return {counts,turns,signals,ready,leader:ready&&sorted[0]-sorted[1]>=signals*.1?counts.indexOf(sorted[0]):-1,list}
}
