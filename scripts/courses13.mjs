import {archive,repertoire} from '../public/mastery-archive.mjs'
import {realPuzzles} from '../public/real-puzzles.mjs'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {describe,names8} from '../public/mentor8.mjs'
import {writeFileSync} from 'node:fs'
const courses=[],refs=[],ids=[]
const prompts=["İki taraf da merkeze birer piyon sürdü. Şimdi atların ve fillerin hangi kareleri seçtiğine bak.", "Beyaz fil siyah atı hedef alacak. Bu atın hangi piyonu koruduğunu bulabilir misin?", "Merkezin tam ortasındaki piyonu oynatalım. Bakalım hangi taşların yolu açılacak.", "Beyaz önce vezirin yanındaki atı geliştirecek. Sonra merkez için mücadele başlayacak.", "Tahtada dört at var. Merkeze hangisi sıçrayacak? Rakip hangi piyonu alabilir?", "Beyaz bir piyon verdi ve şahını oynadı. Şimdi oyuna katılmayan taşları bul.", "Siyah merkezdeki piyona saldırıyor. Bu piyonu bir atla nasıl koruyabiliriz?", "Siyah ilk piyonunu bir kare sürdü. Beyaz iki piyonla merkezi tutmak istiyor.", "Siyahın açık renkli filine bak. Kendi piyonlarının arasından hangi yolla çıkabilir?", "Siyah bir piyon verdi. Beyaz şimdi yan yana iki piyonla merkeze yerleşmeyi deneyecek.", "Beyazın iki piyonu ortada. Siyah filin köşeye yakın bir kareden merkeze nasıl baktığını izle.", "Siyah vezirin beyaz piyonlara ulaşabileceği bir yol ara. Erken çıkan veziri korumak kolay mı?", "Siyah merkezi sağlam tutuyor. Bakalım beyaz fil hangi ata saldırabilecek?", "Siyah bir piyon aldı. Beyaz bu piyonu geri alırken bir taşını da oyuna sokabilir mi?", "Beyazın ortada üç piyonu var. Siyah önce şahını koruyacak, sonra merkeze saldıracak.", "Siyahın vezir kanadındaki piyonlar birbirini koruyor. Filin çıkış yoluna dikkat et.", "Beyaz ortadan başlamak yerine yandan bir piyon sürdü. Şimdi merkezi nasıl kontrol edecek?", "Beyazın fili uzun çapraza çoktan yerleşti. Şimdi piyonlar ona nasıl yardım edebilir?", "Beyaz at merkeze çıkacak. Siyah bir fille bu atı nasıl kıpırdayamaz hâle getirebilir?", "Beyaz merkezde alan kazanıyor. Siyah bir piyon sürerek hemen karşılık verecek.", "Siyah bir piyon aldı. Beyaz vezirin şah çekerek nasıl zaman kazandığına bak.", "Siyah ilk hamlesinde şahının yanındaki piyonu iki kare sürdü. Şimdi iki tarafın da fillerine bak.", "İki at da rakibin merkez piyonuna saldırdı. Beyaz bir piyon aldı bile. Şimdi sıra kimde?", "Siyahın üç piyonu bir üçgen oluşturdu. Beyaz filin nereye çıkacağını tahmin et.", "Beyazın ilerideki piyonu siyahın alanını daraltıyor. Siyah filini nereden oyuna sokabilir?"]
const notes=[
'İki fil de rakip şahın yanındaki zayıf piyona bakıyor. Şimdi şahımızı nasıl koruyabiliriz?',
'Fil atı sıkıştırıyor. Beyaz, şahını güvene almak için kısa rok yaptı.',
'Merkez açıldı. Siyah fil merkeze gelen ata saldırdı. Atı hangi taş koruyor?',
'Siyah hemen merkezden karşılık verdi. Şimdi iki tarafın da alabileceği piyonları say.',
'Merkezde taşlar birbirine girdi. Önce iki tarafın da tehdit altındaki atlarını bul.',
'Şah kanadı açılınca beyaz şah yerinden oynamak zorunda kaldı. Artık rok hakkı yok.',
'Siyahın son oynadığı piyon hem merkezdeki kareyi tutuyor hem de filin yolunu açıyor.',
'Siyah fil atı şaha bağladı. At şimdi neden oynayamıyor?',
'Beyaz kanatta alan kazanıyor. Siyah ise piyon zincirini kapatmadan önce filini dışarı çıkardı.',
'Siyah bir piyon daha vererek çizgileri açmaya çalışıyor. Beyaz bu piyonu almadan önce neyi hesaplamalı?',
'Siyah fil uzun çapraza yerleşti. Önündeki at çekilirse merkezde hangi piyonu görebilir?',
'Siyah vezir bir piyon kazandı. Şimdi beyaz veziri kovalayarak taşlarını geliştirebilir mi?',
'Siyah piyonu almak yerine merkezi destekledi. Şimdi iki tarafın da oyuna girmeyen taşlarını say.',
'Beyaz verdiği piyonu filiyle geri aldı ve rok yaptı. Siyah da vezir kanadında alan kazanmak istiyor.',
'Beyazın güçlü bir piyon merkezi var. Siyah son hamlesiyle bu merkeze saldırdı.',
'Siyah fil piyon zincirinin dışına çıktı. Beyazın kenar piyonu siyahın ilerleyişini sınırlıyor.',
'Beyaz iki piyonla ortadaki aynı kareyi kontrol ediyor. Bakalım o kareyi bulabilecek misin?',
'Beyaz önce atını ve filini geliştirdi. Şimdi yandan siyahın merkezine saldırabilir.',
'Beyaz vezir atı koruyor. Fil atı alırsa vezirle geri almak piyonların üst üste gelmesini önler.',
'Siyah, beyazın merkez kurmasına izin verdi. Şimdi merkezi uzaktan hedef alacak.',
'Beyaz vezir şah çekerek zaman kazandı ve verdiği piyonu geri aldı.',
'İki fil karşılıklı uzun çaprazda. Aralarındaki taşlar çekilirse ne olacağını düşün.',
'İki taraf da birer merkez piyonu aldı. Beyaz şimdi merkezde yeniden yer kazanıyor.',
'Siyah, beyaz fili geri çekilmeye zorluyor. Filin gidebileceği güvenli kareleri bul.',
'Beyazın ilerideki piyonu alan kazandırıyor. Siyah bu piyona yandan nasıl saldırabilir?']
function build(name,fen,line,intro,ending,ref,custom){
 const g=new Chess(fen),texts=[intro],moves=[]
 for(const [i,u] of line.entries()){
 const before=g.fen(),m=g.move(u);moves.push(m.lan)
 let t=describe(before,m.lan)
 const targets=g.board().flat().filter(x=>x&&x.color===g.turn()&&'qrbn'.includes(x.type)&&g.attackers(x.square,m.color).includes(m.to))
 if(custom)t=custom[i]
 else if(!g.isCheckmate()){
 if(g.inCheck()&&g.moves().length===1)t+=' Tek bir cevap var.'
 else if(targets.length&&g.inCheck())t+=' Bir de '+targets[0].square+' karesine bak. Aynı taş oraya da saldırıyor.'
 else if(targets.length>=2)t+=' Şimdi hem '+targets[0].square+' hem de '+targets[1].square+' tehdit altında.'
 else if(i<line.length-1&&targets.length)t+=' Şimdi '+targets[0].square+' karesindeki taş tehdit altında.'
 if(i===line.length-1)t+=' '+ending
 }
 texts.push(t)
 }
 courses.push([name,fen,moves.join(' '),...texts]);refs.push(ref)
}
for(const [i,f] of [...new Set(repertoire.map(x=>x.family))].entries()){
 const r=repertoire.find(x=>x.family===f),g=new Chess(),line=r.san.split(' '),tail=line.splice(-(line.length%2?3:4))
 line.forEach(m=>g.move(m))
 build(f,g.fen(),tail,prompts[i],notes[i],['Açılış',r.eco,r.san,r.id])
}
const themes=[
 ['mateIn2','İki hamlede mat','Şahı önce dar bir alana sür. Sonra hangi taşın son şahı çekeceğini bul.'],
 ['backRankMate','Arka sıra','Şahın önündeki piyonlara bak. Şah kendi taşlarının arasında sıkışmış olabilir mi?'],
 ['fork','Çatal','İki değerli hedef bul. Bir taşınla iki hedefe aynı anda saldırmayı dene.'],
 ['pin','Açmaz','Aynı çizgide duran taşlara bak. Öndeki taş çekilirse arkadaki taş güvende kalır mı?'],
 ['discoveredAttack','Açılan saldırı','Öndeki taş çekilince arkasındaki taşın yolu açılır. Hangi çizgi açılacak?'],
 ['deflection','Saptırma','Rakibin önemli bir kareyi koruyan taşını bul. Onu başka bir yere çekebilir misin?'],
 ['capturingDefender','Savunucuyu al','Almak istediğin taşı kim koruyor? Önce o savunucuyu ortadan kaldırmayı düşün.'],
 ['advancedPawn','İleri piyon','Son sıraya yaklaşan piyona bak. Önünde kaç kare kaldı?'],
 ['defensiveMove','Savunma','Bir an için rakibin yerine geç. Planını bulduktan sonra onu nasıl durduracağını düşün.'],
 ['quietMove','Sessiz hamle','Her güçlü hamle şah çekmez. Tehdit yaratan sakin bir hamle de ara.'],
 ['sacrifice','Feda','Bir taş vermek bazen daha büyük bir kazanç getirir. Son hamleye kadar hesapla.'],
 ['mateIn3','Üç hamlede mat','Rakibin kaçabileceği kareleri say. Her şahtan sonra hangi kareler kapanıyor?']
]
const sorted=realPuzzles.filter(p=>!p.exam&&[3,5].includes(p.line.length)&&!p.line.some(u=>u.length>4)).sort((a,b)=>a.rating-b.rating)
for(const [j,[theme,title,prompt]] of themes.entries()){
 let pool=sorted.filter(p=>p.themes.includes(theme)&&!ids.includes(p.id))
 if(pool.length<5)throw Error(theme+pool.length)
 for(let k=0;k<5;k++){
 const p=pool[Math.floor((pool.length-1)*(.06+k*.17))]
 ids.push(p.id)
 build(title+' · '+(k+1),p.fen,p.line,prompt,p.themes.includes('equality')?'Dengeyi koruduk. Rakibin ilk tehdidi nasıl durdu?':p.themes.includes('promotion')?'Şimdi terfi eden taşın etkisine bak.':'Başlangıçla karşılaştır. Kim hangi taşı kazandı? Şimdi hangi taşlar tehlikede?',['Taktik',p.rating,p.url,p.id])
 }}
const masters=[
 [10,'Morphy ve piyonların gücü','Şaha yakın iki beyaz piyonu bul. Bakalım kaleye karşı ne yapacaklar.','Beyaz şah yaklaşıyor. Şimdi kendi piyonlarını destekliyor.','Siyah kale açık sütuna geldi. Önünde beyaz bir piyon var.','Piyon bir adım atıp şah çekiyor. Şahın kaçabileceği bir kare var mı?','Kale piyonu aldı. Ama şimdi öteki beyaz piyon kaleyi görebiliyor.','Piyon kaleyi aldı ve mat etti. Küçücük bir piyon maçı bitirdi!'],
 [30,'Anderssen ve iki at','İki beyaz at da aynı piyonu alabilir. Hangi atın yerinden ayrıldığını izle.','Şaha yakın olan at piyonu alıp şah çekti. Öteki at yerinde bekliyor.','Kale atı aldı. Beyaz şimdi veziriyle şah çekmeye devam edebilir.','Vezir atı alıp şah çekti. Arkadaki kalenin veziri nasıl koruduğuna bak.','Şah merkeze çıktı. Şimdi öteki atı hatırla.','At merkeze sıçradı. Şah mat! İki at bu saldırıda sırayla görev aldı.'],
 [38,'Anderssen ve açılan yol','Siyah vezir beyaz şaha yaklaşmak istiyor. Önce şahı köşeye gönderelim.','Fil çaprazdan şah çekiyor. Beyaz şah köşeye gidecek.','Şah köşede. Önündeki piyon hâlâ yolumuzu kapatıyor.','Kale rakip kaleyi aldı. Beyazın kenar piyonu kaleyi alırsa ne değişir?','Piyon yana gitti ve şahın önündeki sütun açıldı.','Vezir açık sütundan mat etti. Kaleyi vermenin amacı bu yolu açmaktı.'],
 [41,'Vezir ile filin iş birliği','Siyah filin baktığı kareleri bul. Vezir sonunda bu karelerden birini kullanacak.','Siyah vezir çaprazdan şah çekti. Beyaz şahın cevabını izle.','Şah yana kaçtı. Vezir bir taşı alırken yeniden şah çekebilir mi?','Vezir atı alıp şah çekti. Şimdi şahın gideceği kareye bak.','Beyaz şah geri döndü. Siyah filin koruduğu kareyi hatırlıyor musun?','Vezir şahın yanına geldi. Fil veziri koruduğu için şah onu alamıyor. Mat!'],
 [49,'Kaleye yer aç','Beyaz kalenin sağındaki boş kareye bak. Şahı bu sütuna nasıl çekebiliriz?','Fil şah çekti. Siyah şah fili alacak. Ardından kaleye bak.','Şah kenara geldi. Kale şimdi aynı sütuna geçebilir.','Kale aşağıdan şah çekiyor. Siyah şah köşeden uzaklaşacak.','Şah geri döndü. Son sıradaki boş kareyi beyaz piyon koruyor.','Kale son sıraya ulaştı. Piyonun koruduğu kaleyi şah alamıyor. Şah mat!'],
 [190,'Kasparov ve gizli kale','Beyaz vezirin arkasında bir kale var. Vezir hareket edince kalenin yolu açılacak.','Fil kenardaki piyonu alıp şah çekti. Siyah şah köşeye kaçıyor.','Şah köşeye geldi. Şimdi beyaz fil çekilirse hangi taş şah çeker?','Fil çekildi ve vezirin yolu açıldı. Bu bir açarak şah çekme örneği.','Şah geri döndü. Vezir köşeye giderse onu kim korur?','Şah mat! En başta gördüğümüz kale şimdi veziri koruyor.']]
for(const [id,title,intro,...custom] of masters){
 const x=archive.find(x=>x.id==='gm-'+id),g=new Chess(),line=x.san.split(' '),tail=line.splice(-5);line.forEach(m=>g.move(m))
 build(title,g.fen(),tail,intro,'',['Usta oyunu',x.name+' · '+x.year,x.san,x.id],custom)
}
writeFileSync('public/courses13.mjs','export const extensions='+JSON.stringify(courses)+'\nexport const refs='+JSON.stringify(refs)+'\n')
