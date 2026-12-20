export const day=86400000
export const plans=[
['Merkezde yer aç','e4 e5 Nf3 Nc6 Bc4 Bc5','c3|Bir sonraki d4 sürüşünü piyonla destekler.','O-O|Şahı güvene alır ve kaleyi oyuna yaklaştırır.','Qe2|Vezir e4’ü korur ama filin geri dönüş yolunu daraltır.'],
['Gelişimi tamamla','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6','O-O|Şah güvene girer. e4 alınırsa kaleyi e1’e getirme imkânın var.','d3|e4 piyonunu korur ve c1 filinin yolunu açar.','Bxc6|Atı kaldırırsın ama rakibe fil çiftini bırakırsın.'],
['Merkeze baskı','d4 d5 c4 e6 Nc3 Nf6','Bg5|Atı vezire bağlayarak d5 üzerindeki baskıyı artırır.','Nf3|At merkezde d4’ü destekler ve rok hazırlığına katılır.','a4|Kanatta alan kazanır ama henüz şah kanadındaki taşların çıkmadı.'],
['Siyahla karşı oyun','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3','a6|b5 karesini kontrol eder ve vezir kanadında genişlemeyi hazırlar.','g6|Fili g7’ye getirip uzun çapraza yerleşmeyi planlarsın.','Nc6|Yeni bir taş geliştirir ve d4 atına baskı yaparsın.'],
['Piyon zincirini zorla','e4 e6 d4 d5 e5 c5 c3','Nc6|At d4’e saldırarak zincirin tabanına baskı yapar.','Qb6|Vezir d4 ve b2 üzerindeki baskıyı artırır.','h6|Bir kaçış karesi açar ama merkezde henüz baskı kurmadın.'],
['Uzun çapraz','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6','Nf3|e5’i kontrol eder ve şah kanadını geliştirir.','f3|e4’ü sağlamlaştırır. g1 atı için başka yol bulmalısın.','Be2|Fili çıkararak rok için ilk adımı atarsın.'],
['Merkezde değişim','d4 d5 c4 c6 Nf3 Nf6 Nc3','dxc4|Piyonu alarak beyazı onu geri kazanmak için zaman harcamaya zorlarsın.','e6|d5’i sağlamlaştırır ama c8 filine yol bulman gerekecek.','a6|b5 sürüşünü hazırlar ve beyazın b5 karesine girişini sınırlar.'],
['Açık hatlar','e4 e5 Nf3 Nc6 d4 exd4 Nxd4','Bc5|Fili geliştirip d4 atına baskı yaparsın.','Nf6|e4 piyonuna saldırıp rok hazırlarsın.','Nxd4|Merkez atını değişirsin ama beyaz vezir d4’te etkinleşebilir.'],
['Filin geleceği','d4 Nf6 c4 e6 Nc3 Bb4','e3|d4’ü korur ve f1 filine yol açar.','Qc2|c3’te at alınırsa vezirle geri alarak piyon yapını koruyabilirsin.','a3|Fili karar vermeye zorlarsın. c3’te çift piyona hazır ol.'],
['Siyahın merkez kararı','e4 c6 d4 d5 Nc3 dxe4 Nxe4','Bf5|e6 sürmeden önce fili zincirin dışına çıkarıp ata saldırırsın.','Nd7|f6’ya ikinci atını getirirsen değişim sonrası öbür atla geri alabilirsin.','Nf6|e4 atına hemen saldırırsın. Değişimde piyon yapın değişebilir.'],
['İki kanatta gelişim','c4 e5 Nc3 Nf6','g3|g2 filinin uzun çaprazdan merkeze bakmasını hazırlarsın.','Nf3|e5’e baskı kurarsın. e4 sürüşüne karşı atın yolunu hesapla.','d3|c4’ü destekler ve c1 filinin yolunu açar.'],
['Rok yönünü seç','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6','Be3|Vezire d2 yolunu açar, uzun rok planına uyum sağlar.','Be2|Kısa rok için hazırlanıp şah kanadını sağlam tutarsın.','f3|e4’ü korur ve g4’ü kontrol eder. Şahı merkezde fazla tutma.']
]
export function retained(list,now=Date.now()){
 const all=new Map()
 for(const x of list.filter(x=>x.kind==='real'&&!x.exam).sort((a,b)=>a.ts-b.ts)){
 if(!all.has(x.id))all.set(x.id,[])
 all.get(x.id).push(x)}
 return [7,30,90].map((n,i)=>{
 const pending=[],tested=[]
 for(const [id,rows] of all){const first=rows.find(x=>x.ok);if(!first)continue
 const start=first.ts+n*day,end=first.ts+([30,90,Infinity][i])*day
 const test=rows.find(x=>x.ts>=start&&x.ts<end)
 if(test)tested.push(test)
 else if(now>=start&&now<end)pending.push(id)}
 return {n,pending,tested,correct:tested.filter(x=>x.ok).length}})
}
export function period(list,now,days){
 const rows=list.filter(x=>x.ts>now-days*day&&x.ts<=now)
 return {total:rows.length,correct:rows.filter(x=>x.ok).length,days:new Set(rows.map(x=>new Date(x.ts).toLocaleDateString('tr-TR'))).size}
}
export function equivalent(a,b){
 if(!a||!b||Math.min(a.depth,b.depth)<8)return false
 if(a.kind==='mate')return a.score>0&&b.kind==='mate'&&b.score>0&&b.score<=a.score
 if(b.kind==='mate')return b.score>0
 return a.kind==='cp'&&b.kind==='cp'&&a.score>=-35&&b.score>=-35&&b.score>=a.score-25
}
