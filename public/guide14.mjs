import {Chess} from './vendor/chessjs/chess.mjs'
import {names8,describe,idea} from './mentor8.mjs'
import {localDay} from './path10.mjs'
export function plan14(rows,films,saved,mode='normal',now=Date.now()){
 const recent=rows.filter(x=>!x.exam&&['film','real','memory','basic'].includes(x.kind)).slice(-12)
 const streak=recent.slice(-3)
 const struggles=streak.length>=2&&streak.filter(x=>!x.ok).length>=2
 const wins=recent.slice(-5).filter(a=>a.ok).length
 const slow=streak.length===3&&streak.filter(x=>x.sec>=90).length>=2
 const long=recent.filter(x=>now-x.ts<20*60000&&localDay(x.ts)===localDay(now)).length>=8
 const ease=mode==='easy'||mode==='normal'&&(struggles||slow)
 const harder=mode==='hard'||mode==='normal'&&!ease&&wins>=4
 const order=[1,3,4,5,0,2,6,8,11,9,7,10]
 const seen=i=>!!saved['film:'+i]?.ok
 const pending=order.filter(i=>!seen(i))
 const weak=recent.filter(x=>!x.ok&&x.kind==='real').reverse()[0]
 const key=weak?.group
 const paths={mate:[11,37,42],tactic:[0,2,9,47,52],defense:[6,77],endgame:[8,72],attack:[7,87],quiet:[82],mixed:[4,57]}
 const suggested=(paths[key]||[]).find(i=>!seen(i))
 let lesson=(ease&&suggested!=null?suggested:pending[0])??films.findIndex((x,i)=>!seen(i))
 if(lesson<0)lesson=order[localDay(now)%12]
 if(harder&&pending.length<=6)lesson=films.findIndex((x,i)=>i>=37&&!seen(i))
 if(lesson<0)lesson=order[0]
 const last=recent.at(-1)
 const drill=mode==='hard'||(!ease&&last?.kind==='film'&&last.ok)
 const reason=mode==='easy'?'Daha kısa bir örnek seçtin.':mode==='hard'?'Biraz daha zor bir bulmaca seçtin.':struggles?'Son denemelerde yardıma ihtiyaç duydun. Bir örnek izleyelim.':slow?'Son sorular zaman aldı. Kısa bir örnekle devam edelim.':harder?'Son beş denemenin en az dördünü yardımsız tamamladın.':drill?'Şimdi öğrendiklerini başka bir konumda dene.':'Önce izle, sonra aynı hamleleri sen yap.'
 return {lesson,drill,reason,rest:long||slow||struggles,delta:ease?-140:harder?120:0,group:!harder?key:null}
}
export function feedback14(fen,move,expected,lessonText){
 const g=new Chess(fen),m=g.move(move)
 if(g.isCheckmate())return 'Sen de mat buldun! Dersteki yolu görmek için bir de işaretli hamleyi dene.'
 if(g.isStalemate())return 'Pat oldu. Rakibin şahı tehdit altında değil ama oynayacak hamlesi kalmadı. Oyun berabere biter.'
 const take=g.moves({verbose:true}).find(x=>x.to===m.to&&x.captured)
 let danger=''
 if(take){
 const q=new Chess(g.fen());q.move(take.lan)
 const recover=q.moves({verbose:true}).some(x=>x.to===take.to&&x.captured)
 danger='Rakip '+take.from+' karesindeki taşla '+take.to+' karesindeki taşını alabilir. '+(recover?'Geri alırsan hangi taşlar değişilir?':'Hemen geri alabileceğin bir taş yok.')
 }else if(g.inCheck())danger='Şah çektin. Rakibin '+g.moves().length+' farklı cevabı var.'
 else danger=m.from===expected.slice(0,2)?'Doğru taşı seçtin. '+m.to+' yerine '+expected.slice(2,4)+' karesini dene.':'Bu kez '+expected.slice(0,2)+' karesindeki taşla başla.'
 const right=new Chess(fen),r=right.move(expected)
 const targets=right.board().flat().filter(x=>x&&x.color===right.turn()&&right.attackers(x.square,r.color).includes(r.to))
 const why=right.isCheckmate()?'Örnekte rakip şahın kaçış yolu kalmıyor.':targets.length>=2?'Örnekte aynı taş hem '+targets[0].square+' hem de '+targets[1].square+' karesine saldırıyor.':right.inCheck()?'Örnekte önce şah çekiyoruz.':r.captured?'Örnekte önce '+r.to+' karesindeki taşı alıyoruz.':'Derste '+r.from+' karesindeki taşla başlayan yolu deniyoruz.'
 return danger+' '+(lessonText?'Örnekte ne oluyor? '+lessonText:why)
}
export function explainReply(fen,move,answer){
 const g=new Chess(fen),m=g.move(move),reply=g.move(answer)
 const target=reply.captured?reply.to===m.to?'Oynadığın taşı alıyor.':'Başka bir taşın hedefte.':''
 const back=g.moves({verbose:true}).find(x=>x.captured&&x.to===reply.to)
 return g.isCheckmate()?'Bu hamleden sonra rakibin matı var. Şahı kaçırmak, araya girmek ve saldıran taşı almak mümkün olmuyor.':g.inCheck()?'Şimdi şahın tehdit altında. '+(g.moves().length===1?'Tek bir yasal cevabın kaldı.':'Şahını kurtarmak için hangi taşı oynayabilirsin?'):reply.captured?target+' '+(back?'Sen de '+back.from+' karesindeki '+names8[back.piece]+' ile geri alabilirsin. Değişim sana yarıyor mu?':'Bu taşı hemen geri alamıyorsun. Önce onu korumayı düşün.'):idea(reply.before,answer)
}
