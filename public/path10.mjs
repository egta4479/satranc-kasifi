export const months=[
['Tahtayı tanı','Kareleri bul|Taşları hareket ettir|Güvenli kare seç|Şahı koru','memory','vision'],
['Mat avı','Kaçış karelerini say|Kaleyle şah çek|Veziri destekle|Tek hamlede mat bul','mate','skill:mate'],
['Çifte tehdit','Korumasız taşı bul|At çatalını kur|Açmazı fark et|Şiş ile taş kazan','tactic','skill:tactic'],
['Sağlam başlangıç','Merkezi kontrol et|Hafif taşları geliştir|Rok yap|Beklenmedik cevabı incele','opening','repertoire'],
['Savunma','Tehdidi adlandır|Araya gir|Taşı koru|Karşı tehdit bul','defense','skill:defense'],
['Piyon finalleri','Şahı merkeze getir|Karşı karşıya gel|Geçer piyon oluştur|Terfi yarışını hesapla','tablebase','finals'],
['Saldırı','Şah çevresini say|Hat aç|Feda sonrası hesapla|Mat ağını tamamla','attack','skill:attack'],
['Plan kurma','En kötü taşını seç|Açık hattı kullan|Zayıf kareyi işgal et|Değişime karar ver','strategy','strategy'],
['Sessiz hamleler','Acele etme|Ara hamleyi bul|Kaçış karesini kapat|Tehdidi önle','quiet','skill:quiet'],
['Hesaplama','İki aday belirle|Zorlayıcı hamleleri sırala|Rakibin cevabını bul|Son konumu değerlendir','mixed','skill:mixed'],
['Ustaları izle','Açılış kararını incele|Taşların uyumunu ara|Rakibin planını bul|Kendi planını karşılaştır','archive8','room'],
['Turnuvaya hazırlık','Süre tut|Rengini değiştir|Üç tur oyna|Hatalarını çöz','cup','camp']]
export const names={depth18:'Zihin tahtası',think16:"Hamleden önce",plan16:"Oyun planı",match15:'Maç taktikleri',predict15:'Hamle tahmini',film:'Sesli dersler',basic:'Temel kurallar',mate:'Mat',tactic:'Taktik',defense:'Savunma',quiet:'Ara hamle',attack:'Saldırı',mixed:'Hesaplama',endgame:'Oyun sonu',tablebase:'Kesin finaller',opening:'Açılış',memory:'Hafıza',strategy:'Planlama',archive8:'Usta kararları',error:'Maç hataları'}
export const topic=a=>a.kind==='real'?a.group:a.kind==='deviation'?'opening':a.kind
export const eligible=a=>!a.exam&&Object.hasOwn(names,topic(a))
export const localDay=t=>{const d=new Date(t);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
export function stats(rows){
 return Object.keys(names).map(k=>{
 const a=rows.filter(x=>eligible(x)&&topic(x)===k),last=[...new Map(a.map(x=>[x.id,x])).values()],ok=last.filter(x=>x.ok).length
 return {k,n:last.length,ok,pct:last.length?Math.round(100*ok/last.length):0}
 })
}
export function daily(rows,t=Date.now()){
 return [...new Map(rows.filter(a=>eligible(a)&&localDay(a.ts)===localDay(t)).map(a=>[a.kind+':'+a.id,a])).values()]
}
export function topicsDue(rows,bank){
 const st=stats(rows).filter(x=>bank.some(p=>p.group===x.k)&&x.n>=3).sort((a,b)=>a.pct-b.pct)
 return st.find(x=>x.pct<75)?.k
}
export function program(start,now,rows,games){
 const d=new Date(start+'T12:00:00'),today=localDay(now)
 const boundary=i=>{const v=new Date(d.getFullYear(),d.getMonth()+i,1);v.setDate(Math.min(d.getDate(),new Date(v.getFullYear(),v.getMonth()+1,0).getDate()));return localDay(v)}
 return months.map(([title,raw,key,url],i)=>{
 const lo=boundary(i),hi=boundary(i+1)
 return {title,key,url,lo,hi,weeks:raw.split('|').map((name,j)=>{
 const from=lo+j*7,to=j===3?hi:from+7
 const data=key==='cup'?games.filter(g=>g.mode==='tournament'&&['0-1','1-0','1/2-1/2'].includes(g.result)):rows.filter(a=>eligible(a)&&(topic(a)===key||(key==='memory'&&a.kind==='basic')))
 const n=new Set(data.filter(x=>localDay(x.ts)>=from&&localDay(x.ts)<to).map(x=>x.id)).size
 return {name,from,to,n,goal:key==='cup'?1:3+j,current:today>=from&&today<to}
 })}
 })
}
