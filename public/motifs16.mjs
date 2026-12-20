import {Chess} from './vendor/chessjs/chess.mjs'
export const extra16={
 backRankMate:['Son sıra matı','Şahın önündeki piyonlara ve son sıraya bak.',11],
 smotheredMate:['Boğmaca matı','Kendi taşlarıyla çevrili şaha atla ulaşabilir misin?',0],
 cornerMate:['Köşede mat','Köşedeki şahın çıkışlarını kapat.',11],
 promotionMate:['Terfiyle mat','Son sırada hangi taşı seçersen şah kaçamaz?',8],
 mateIn2:['İki hamlede mat','Rakibin her cevabına karşı bir mat ara.',37],
 mateIn3:['Üç hamlede mat','Kaçış yollarını daralt ve üç hamle ilerisini düşün.',92],
 discoveredCheck:['Açarak şah','Öndeki taş çekilince arkadaki taş nasıl şah çeker?',7],
 discoveredAttack:['Açılan saldırı','Öndeki taş çekilince hangi hat açılır?',57],
 pin:['Şaha açmaz','Şahın önündeki taşa aynı hat üzerinden baskı kur.',2],
 skewer:['Şiş','Şah çekilince arkasında hangi taş kalacak?',9],
 knightFork:['At çatalı','Atın iki ayrı hedefe saldıracağı bir kare bul.',0],
 pawnFork:['Piyon çatalı','Piyonun iki çaprazındaki hedeflere bak.',3],
 checkFork:['Şahlı çatal','Şah çekerken hangi başka taşı tehdit edebilirsin?',0],
 triple:['Üçlü saldırı','Aynı taşla üç hedefe saldıracağın kareyi ara.',47],
 enPassant:['Geçerken alma','İki kare ilerleyen piyonu hemen alabilir misin?',10],
 underpromotion:['Vezir dışı terfi','At, fil veya kaleye dönüşmek ne kazandırır?',8],
 checkPromotion:['Şahlı terfi','Piyon ilerlerken şah çekebilir mi?',8],
 advancedPawn:['Terfiye bir adım','Terfiye bir adım kalacak şekilde piyonu sürmeyi düşün.',72],
 block:['Araya girme','Şahınla saldıran taş arasına ne koyabilirsin?',6],
 takeChecker:['Şah çeken taşı alma','Şah çeken taşı güvenle alabilir misin?',6],
 kingEscape:['Şahla kaçış','Şahını güvenli bir kareye taşı.',6],
 onlyMove:['Tek yasal cevap','Şah tehdidine tek bir yasal cevap var.',6],
 castleCheck:['Rokla şah','Roktan sonra kalenin önündeki hatta bak.',5],
 captureCheck:['Şah çekerek taş alma','Taş alırken şah çekebileceğin bir kare ara.',0],
 exchangeGain:['Kalite kazanma','Bir at veya fil verip kale alabilir misin?',2],
 winQueen:['Veziri daha ucuz taşla alma','Veziri hangi taşla alabilirsin?',0],
 protect:['Savunmasız taşa destek','Saldırı altındaki savunmasız taşa destek getir.',77],
 rescue:['Saldırıdan kaçış','Tehdit altındaki taşı saldırılmayan bir kareye götür.',77],
 passedPawn:['Geçer piyon sürüşü','Önünde ve komşu sütunlarda rakip piyonu var mı?',72],
 forcing:['Tek cevaplı şah','Şah çektiğinde rakibe tek yasal seçenek bırak.',37],
 recapture:['Geri alma','Rakibin az önce taş aldığı kareyi incele.',3],
 xray:['Vezire açmaz','Vezir ile önündeki taşı aynı hatta sıkıştır.',52]
}
const xy=s=>[s.charCodeAt(0)-97,+s[1]]
function behind(g,from,to){
 const [a,b]=xy(from),[c,d]=xy(to),dx=Math.sign(c-a),dy=Math.sign(d-b)
 for(let x=c+dx,y=d+dy;x>=0&&x<8&&y>0&&y<=8;x+=dx,y+=dy){
 const p=g.get('abcdefgh'[x]+y);if(p)return p
 }
}
export function detect16(fen,u,e={},last){
 const before=new Chess(fen),g=new Chess(fen),m=g.move(u),us=m.color,them=g.turn()
 const pieces=g.board().flat().filter(Boolean),enemy=pieces.filter(p=>p.color===them),king=enemy.find(x=>x.type==='k')
 const checks=g.attackers(king.square,us),results=[]
 const add=(k,b)=>{if(b&&!results.includes(k))results.push(k)}
 const [kx,ky]=xy(king.square)
 if(g.isCheckmate()){
 add('mateIn1',true);add('cornerMate',[0,7].includes(kx)&&[1,8].includes(ky));add('promotionMate',m.promotion)
 add('backRankMate',ky===(them==='w'?1:8)&&checks.some(s=>s[1]===king.square[1]&&'rq'.includes(g.get(s).type))&&[-1,0,1].every(d=>kx+d<0||kx+d>7||g.get('abcdefgh'[kx+d]+(ky===1?2:7))?.color===them))
 const near=enemy.filter(p=>{const [a,b]=xy(p.square);return Math.max(Math.abs(a-kx),Math.abs(b-ky))===1})
 add('smotheredMate',checks.some(s=>g.get(s).type==='n')&&near.length===([0,7].includes(kx)?2:3)*([1,8].includes(ky)?2:3)-1)
 return results
 }
 if(g.isDraw())return []
 const replies=g.moves({verbose:true}),back=replies.some(x=>x.captured&&x.to===m.to)
 const attacked=enemy.filter(x=>g.attackers(x.square,us).includes(m.to)),targets=attacked.filter(x=>x.type!=='p')
 const castle=m.isKingsideCastle()||m.isQueensideCastle()
 add('promotion',m.promotion);add('doubleCheck',checks.length>1)
 if(!back&&targets.length>=2&&targets.some(x=>'kqr'.includes(x.type))){
 add('fork',true);add('knightFork',m.piece==='n');add('pawnFork',m.piece==='p');add('triple',targets.length>=3);add('checkFork',checks.includes(m.to))
 }
 add('hangingPiece',m.captured&&m.captured!=='p'&&!back&&!before.attackers(m.to,them).length)
 add('mateIn2',e.kind==='mate'&&e.score===2);add('mateIn3',e.kind==='mate'&&e.score===3)
 add('discoveredCheck',!castle&&checks.some(s=>s!==m.to))
 add('discoveredAttack',!castle&&enemy.some(p=>'qrbn'.includes(p.type)&&g.attackers(p.square,us).some(s=>s!==m.to&&'brq'.includes(g.get(s).type)&&!before.attackers(p.square,us).includes(s))))
 if('brq'.includes(g.get(m.to).type))for(const t of attacked){
 const b=behind(g,m.to,t.square);if(b?.color!==them)continue
 add('pin',b.type==='k');add('skewer',t.type==='k'&&'qrnb'.includes(b.type))
 add('xray',b.type==='q'&&'prbn'.includes(t.type))
 }
 add('enPassant',m.isEnPassant());add('underpromotion',m.promotion&&m.promotion!=='q');add('checkPromotion',m.promotion&&checks.length)
 if(m.piece==='p'&&!m.promotion){
 const [file,rank]=xy(m.to)
 add('advancedPawn',rank===(us==='w'?7:2))
 add('passedPawn',!m.captured&&(us==='w'?rank>=5:rank<=4)&&!enemy.some(p=>p.type==='p'&&Math.abs(xy(p.square)[0]-file)<=1&&(us==='w'?xy(p.square)[1]>rank:xy(p.square)[1]<rank)))
 }
 if(before.inCheck()){
 const checking=before.attackers(before.board().flat().find(p=>p?.color===us&&p.type==='k').square,them)
 const takes=checking.includes(m.to)||m.isEnPassant()&&checking.includes(m.to[0]+m.from[1])
 add('takeChecker',takes);add('block',!takes&&m.piece!=='k');add('kingEscape',!takes&&m.piece==='k')
 add('onlyMove',before.moves().length===1)
 }
 add('castleCheck',castle&&checks.length);add('captureCheck',m.captured&&checks.length)
 add('exchangeGain',m.captured==='r'&&'bn'.includes(m.piece)&&back)
 add('winQueen',m.captured==='q'&&'prbn'.includes(m.piece))
 add('protect',pieces.some(p=>p.color===us&&p.square!==m.to&&'qrbn'.includes(p.type)&&before.isAttacked(p.square,them)&&!before.isAttacked(p.square,us)&&g.attackers(p.square,us).includes(m.to)))
 add('rescue','qrbn'.includes(m.piece)&&before.isAttacked(m.from,them)&&!g.isAttacked(m.to,them)&&!m.captured)
 add('forcing',checks.length&&replies.length===1)
 add('recapture',last?.captured&&m.captured&&last.to===m.to)
 return results
}
