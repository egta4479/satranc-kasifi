import {Chess} from './vendor/chessjs/chess.mjs'
export const names8={p:'piyon',b:'fil',n:'at',k:'şah',r:'kale',q:'vezir'}
export function describe(fen,uci){
 const g=new Chess(fen),m=g.move(uci)
 const who=m.from+' karesindeki '+names8[m.piece]
 const what={p:'piyonu',n:'atı',k:'şahı',b:'fili',r:'kaleyi',q:'veziri'}
 let s=m.isKingsideCastle()?'Kısa rok yapıyor':m.isQueensideCastle()?'Uzun rok yapıyor':
 m.isEnPassant()?who+' '+m.to+' karesine geçerek rakip piyonu alıyor':
 m.captured?who+' '+m.to+' karesindeki '+what[m.captured]+' alıyor':who+' '+m.to+' karesine gidiyor'
 if(m.promotion)s+='. Piyon '+({q:'vezire',b:'file',n:'ata',r:'kaleye'})[m.promotion]+' terfi ediyor'
 if(g.isCheckmate())return s+'. Şah mat!'
 if(g.isStalemate())return s+'. Pat! Oyun berabere.'
 if(g.inCheck())s+=' ve şah çekiyor'
 return s+'.'
}
export function idea(fen,uci){
 const g=new Chess(fen),m=g.move(uci),enemy=g.turn(),own=m.color
 if(m.isKingsideCastle()||m.isQueensideCastle())return 'Şah kenara geçiyor. Kalenin önündeki hattı nasıl açarsın?'
 const attacked=g.board().flat().filter(x=>x&&x.color===enemy&&g.attackers(x.square,own).includes(m.to))
 const warnings=g.moves({verbose:true}).filter(q=>q.to===m.to&&q.captured)
 const facts=[]
 if(attacked.length)facts.push(m.to+' karesinden '+attacked.map(x=>x.square+' üzerindeki '+names8[x.type]).join(' ve ')+' hedefte.')
 const center=['d4','d5','e4','e5'].filter(x=>g.attackers(x,own).includes(m.to))
 if(center.length)facts.push('Merkezde '+center.join(' ve ')+' karesini kontrol ediyor.')
 if(warnings.length)facts.push('Rakip bu taşı '+warnings[0].from+' üzerinden alabilir. Sonra ne yaparsın?')
 if(!facts.length)facts.push(m.piece==='p'?'Piyon artık geri dönemez. Arkasında hangi kareler kaldı?':m.piece==='r'?'Kalenin bulunduğu sütunda önünü kapatan taş var mı?':'Taşın ayrıldığı '+m.from+' karesini incele. Hangi taşın yolu açılmış olabilir?')
 return facts.join(' ')
}
export function adapt(rows,bank,start=700){
 const map=new Map(bank.map(p=>[p.id,p])),used=new Set()
 let target=start
 for(const r of rows){if(r.kind!=='real'||r.exam||!map.has(r.id))continue
 const p=map.get(r.id)
 if(!used.has(p.id))target=Math.max(450,Math.min(2700,target+Math.round(95*((r.ok?1:0)-1/(1+10**((p.rating-target)/400))))))
 used.add(p.id)}
 return {target,used}
}
export const tasks8=[
 ['İlk adım',1,r=>r.kind==='real'&&r.ok,'yardımsız bulmaca'],
 ['Keskin göz',5,r=>r.kind==='memory'&&r.ok,'doğru hafıza turu'],
 ['Plan ustası',5,r=>r.kind==='archive8','incelenen usta konumu'],
 ['Final kaşifi',5,r=>r.kind==='tablebase'&&r.ok,'doğru final'],
 ['Taktik kupası',25,r=>r.kind==='real'&&r.ok,'yardımsız bulmaca'],
 ['Açılış ustası',5,r=>r.kind==='opening'&&r.ok,'yardımsız açılış']]
export function medals(rows){return tasks8.map(([title,goal,filter,what])=>({title,goal,what,n:new Set(rows.filter(filter).map(x=>x.id)).size}))}
