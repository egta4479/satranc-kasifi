const files={a:'a',b:'be',c:'ce',d:'de',e:'e',f:'fe',g:'ge',h:'ha'}
const ranks=['','bir','iki','üç','dört','beş','altı','yedi','sekiz']
const pieces={K:'şah',Q:'vezir',B:'fil',R:'kale',N:'at'}
export function spoken(t){
 return t.replace(/\bO-O-O\b/g,'uzun rok').replace(/\bO-O\b/g,'kısa rok')
 .replace(/\b([a-h])([1-8])[’'](deki|daki|teki|taki|den|dan|ten|tan|ye|ya|de|da|te|ta|yı|yi|yu|yü|ı|i|u|ü|a|e)(?![a-zçğıöşü])/gi,(_,c,n,end)=>{
 const suffix=end.endsWith('ki')?'karesindeki':end.endsWith('n')?'karesinden':end.length===2&&/^[dt]/.test(end)?'karesinde':/[ae]$/.test(end)?'karesine':'karesini'
 return files[c.toLowerCase()]+' '+ranks[n]+' '+suffix
 })
 .replace(/\b([KQBRN])?([a-h])?(x)?([a-h])([1-8])(?:=([QRBN]))?([+#])?(?![a-zA-Z0-9])/g,(_,p,f,x,c,n,prom,end)=>{
 const square=files[c]+' '+ranks[n],who=(f?files[f]+' sütunundaki ':'')+(pieces[p]||'piyon')
 const move=x?who+' '+square+' karesindeki taşı alıyor':p||prom||end?who+' '+square+' karesine gidiyor':square
 return move+(prom?' ve '+({Q:'vezire',B:'file',N:'ata',R:'kaleye'})[prom]+' terfi ediyor':'')+(end==='#'?'. Şah mat!':end==='+'?'. Şah!':'')
 })
 .replace(/Stockfish/gi,'satranç motoru').replace(/\bPGN\b/g,'maç kaydı').replace(/→/g,', ardından ').replace(/[·•|]/g,'. ').replace(/\s+/g,' ').replace(/\.\s*\./g,'.').trim()
}
