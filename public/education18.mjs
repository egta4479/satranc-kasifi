import {Chess} from './vendor/chessjs/chess.mjs'
export const tales=[
 [0,'Yırtık harita','Kıvılcım iki harita parçasını birden gördü. Atımız tek sıçrayışla iki hedefi bulabilir mi?','At öyle bir yere kondu ki hem şaha hem vezire saldırıyor.','Şah kaçtı. İkinci hedef hâlâ yerinde.','Harita tamam! Atın aynı anda iki taşa saldırmasına çatal diyoruz.'],
 [1,'Fenerin ışığı','Mercan fenerinden dümdüz bir ışık yayılıyor. Kaleyi altıncı sıraya çıkar ve ışığın yolunu izle.','Siyah şah ışığı geçemez. Kale altıncı sırayı tutuyor.','Şah yana çekildi. Işığı bir sıra daha yukarı taşıyalım.','Şah son sırada kaldı. Artık kendi şahını yaklaştırabilirsin.'],
 [2,'Duran saat','Kum saatinin yanında bir at, arkasında da şah var. İkisini aynı çaprazda yakalayabilir misin?','At kıpırdarsa şahı tehlikede kalır. Saat gibi o da durdu.','Şah çaprazdan çıkınca açmaz bitti. Peki atı kim koruyor?','Fil korumasız atı aldı. Kumlar yeniden akıyor.'],
 [5,'Gökyüzü köprüsü','Köprüyü iki arkadaş geçecek. Şah ile kalenin arası boş ve şahın yolu güvenli.','Şah iki kare ilerledi. Kale de yanına geçti. İşte kısa rok!','Rakip piyonunu sürdü. Şimdi kaleye açık bir yol bulalım.','Kalen şah çekti. Köprünün iki ucunu da koruduk.'],
 [8,'Ayın anahtarı','Küçük piyon sandığa bir adım uzaklıkta. Son sıraya gelince hangi taşa dönüşsün?','Veziri seçtin ve şah çektin. Anahtar artık sende.','Şah kaçtı. Vezirle çaprazdan nasıl şah çekersin?','Sandık açıldı! Vezir hem düz hem çapraz gidiyor.'],
 [9,'Buzun ardındaki yıldız','Buzun üzerinde bir şah, arkasında vezir var. Filinle aynı çaprazı bul.','Fil şah çekti. Şah uzaklaşınca arkasındaki veziri göreceksin.','Yol açıldı. Filin şimdi hangi taşın yanına gidebilir?','Veziri aldın ve son yıldızı buldun. Bu taktiğin adı şiş.']
]
export function focusMatch(state,now=Date.now()){
 const scores=new Map()
 for(const m of state.matches.filter(m=>m.ts<=now&&now-m.ts<28*86400000).sort((a,b)=>b.ts-a.ts).slice(0,8)){
 const r=scores.get(m.topic)||{topic:m.topic,weight:0,count:0,last:m.ts}
 r.weight+=3-2*m.score;r.count++;scores.set(m.topic,r)
 }
 return [...scores.values()].sort((a,b)=>b.weight-a.weight||b.last-a.last)[0]
}
export function focusTask(state,bank,excluded,target,now=Date.now()){
 const r=focusMatch(state,now)
 if(!r)return
 const rows=state.attempts.filter(a=>a.kind==='real'&&!a.exam&&a.group===r.topic&&a.ts>r.last)
 const goal=Math.min(6,Math.ceil(r.weight))
 const done=new Set(rows.map(x=>x.id)).size
 const used=new Set(state.attempts.map(a=>a.id))
 const p=bank.filter(x=>!x.exam&&x.group===r.topic&&!excluded.has(x.id)&&!rows.some(a=>a.id===x.id)).sort((a,b)=>Number(used.has(a.id))-Number(used.has(b.id))||Math.abs(a.rating-target)-Math.abs(b.rating-target))[0]
 return {...r,goal,done,next:done<goal?p?.id:null}
}
export function week18(rows,now=Date.now()){
 const cutoff=new Date(now);cutoff.setHours(0,0,0,0);cutoff.setDate(cutoff.getDate()-6)
 const recent=rows.filter(x=>x.ts>=+cutoff&&x.ts<=now&&!x.exam)
 const first=new Map()
 for(const x of recent.filter(a=>a.kind==='real').sort((a,b)=>a.ts-b.ts))if(!first.has(x.id))first.set(x.id,x)
 const groups=new Map()
 for(const a of first.values()){
 const r=groups.get(a.group)||{group:a.group,n:0,ok:0}
 r.n++;r.ok+=Number(!!a.ok);groups.set(a.group,r)
 }
 return {days:new Set(recent.map(a=>new Date(a.ts).toDateString())).size,n:first.size,ok:[...first.values()].filter(a=>a.ok).length,topics:[...groups.values()].sort((a,b)=>a.ok/a.n-b.ok/b.n)}
}
export function blindLine(p,depth){
 const g=new Chess(p.fen),steps=[]
 for(const u of p.line.slice(0,2*depth-1)){
 const m=g.move(u)
 steps.push({u,fen:m.before,after:m.after})
 }
 return steps
}
export function closeMove(best,alt,m){
 if(alt.move!==m||!best.depth||!alt.depth||Math.min(best.depth,alt.depth)<8)return 'unknown'
 if(best.kind==='mate')return best.score>0&&alt.kind==='mate'&&alt.score>0?'near':'different'
 if(alt.kind==='mate')return alt.score>0?'near':'different'
 return best.score-alt.score<=35?'near':'different'
}
