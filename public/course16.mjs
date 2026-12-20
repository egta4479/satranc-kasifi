import {Chess} from './vendor/chessjs/chess.mjs'
import {describe,names8} from './mentor8.mjs'
export const skills16=['Rakibin tehdidi','Şah güvenliği','Taşların korunması','Rakibin cevabı','Devam hamlesi']
export function challenge(p){
 if(p.exam||!p.last||p.line.length<3)return
 const g=new Chess(p.fen),us=g.turn(),them=us==='w'?'b':'w',to=p.last.slice(2,4)
 const own=g.board().flat().filter(x=>x?.color===us&&x.type!=='k')
 const hit=x=>g.attackers(x.square,them).includes(to)
 const loose=x=>!g.isAttacked(x.square,us)
 const a=own.find(hit),b=own.find(x=>!hit(x)),c=own.find(loose),d=own.find(x=>!loose(x))
 if(!a||!b||!c||!d)return
 const label=x=>x.square+' karesindeki '+names8[x.type]
 const king=g.board().flat().find(x=>x?.color===us&&x.type==='k').square
 const checks=g.attackers(king,them)
 const m=g.move(p.line[0]),reply=g.move(p.line[1]);g.undo()
 const alt=g.moves({verbose:true}).find(x=>x.lan!==reply.lan)
 if(!alt)return
 return [
 [to+' karesine gelen '+names8[gPiece(p,to)]+' hangi taşına saldırıyor?',label(a),label(b),to+' karesinden '+a.square+' karesine bir saldırı var.',to+a.square],
 ['Şu anda şahın tehdit altında mı?',checks.length?'Evet':'Hayır',checks.length?'Hayır':'Evet',checks.length?checks.join(' ve ')+' üzerinden şah çekiliyor. Önce bu tehdidi gider.':'Şahın şu anda güvende. Hamleden sonra yeniden kontrol et.',checks.length?checks[0]+king:''],
 ['Bu iki taştan hangisini başka bir taşın korumuyor?',label(c),label(d),g.attackers(d.square,us)[0]+' karesindeki taşın '+d.square+' karesini koruyor. '+c.square+' karesinin koruyucusu yok.',g.attackers(d.square,us)[0]+d.square],
 ['Örnek hamleni yaptık. '+describe(p.fen,m.lan)+' Sence rakip nasıl karşılık verecek?',describe(m.after,reply.lan),describe(m.after,alt.lan),'Bulmacadaki yanıt şöyle. '+describe(m.after,reply.lan)+' Başka bir yanıt da mümkün.',reply.lan]]
}
function gPiece(p,to){return new Chess(p.fen).get(to).type}
export const paths16=[
 ['Erken vezir saldırısı','e4 e5 Qh5','Nc6 Bc4 g6 Qf3 Nf6 d3 Bg7','Önce e5 piyonunu atla koru.|Veziri uzaklaştır ve f7 yolunu kapat.|Vezir yine f7’yi hedefliyor. Atını araya koy.|Fili uzun çapraza çıkar. Artık kısa rok için yol açık.'],
 ['Kapalı merkez','e4 e6 d4 d5','e5 c5 c3 Nc6 Nf3 Qb6 Be2','Piyonu ileri sürüp alan kazan.|d4 piyonuna bir piyonla destek ver.|Atınla d4’ü bir kez daha koru.|Şimdi fili geliştir ve roka hazırlan.'],
 ['Kanattan genişleyen rakip','d4 Nf6 c4 g6','Nc3 Bg7 e4 d6 Be2 O-O Nf3','Atınla e4 karesini tut.|İki piyonla geniş bir merkez kur.|Fili geliştir. Rakibin uzun çaprazına dikkat et.|Atı çıkar ve kısa rok yolunu aç.'],
 ['Merkeze baskı','d4 d5 c4','e6 Nc3 Nf6 Bg5 Be7 e3 O-O','d5’i piyonla destekle.|Atla hem d5’i hem de şah kanadını koru.|Filini araya koyarak atın üzerindeki açmazı kaldır.|Şahını güvene al. Sonra c5 sürüşünü düşünebilirsin.'],
 ['Taş değişimini seven rakip','e4 c5 Nf3 d6 d4 cxd4','Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3','Piyonu atla geri al.|e4’e saldırı var. Diğer atla koru.|Fili merkeze çıkar ve d4’teki ata destek ver.|Saldırı altındaki atı b3’e çek. Sonra d5 karesine bak.'],
 ['Sağlam savunma','e4 e5 Nf3 Nc6 Bc4 Bc5','c3 Nf6 d3 d6 O-O O-O Re1','İleride d4 sürebilmek için c piyonunu hazırla.|Önce e4’ü koru.|Şahını güvene al.|Kaleni e piyonunun arkasına getir. Merkez açılırsa işe yarayacak.'],
 ['Hızlı merkez değişimi','e4 d5 exd5 Qxd5','Nc3 Qa5 d4 c6 Nf3 Bf5 Bc4','Atı geliştirirken vezire saldır.|Rakip geri çekilirken merkezde alan kazan.|Atınla d4’e destek ver.|Fille f7’yi hedefle. Kısa rok için yolun açıldı.'],
 ['İleri piyonu durdur','e4 c6 d4 d5 e5','Bf5 Nf3 e6 Be2 c5 O-O Nc6','Piyon zincirini kapatmadan önce fili çıkar.|e5’in önünü kapat ve d5’i destekle.|Zincirin tabanındaki d4’e piyonla saldır.|Atınla d4’e bir kez daha yüklen.']
]
export const scenes=[
 ['Maça başlamadan kalbin hızlandı.','Ayaklarımı yere basıp rahatça nefes alırım.','Hemen ilk hamleyi yaparım.','Heyecanlanman çok doğal. Tahtaya dön ve merkezde hangi kareyi tutacağını seç.'],
 ['Rakibin senden daha deneyimli.','İlk hedefim her hamlede bir tehdit aramak.','Mutlaka kazanmalıyım.','Rakibinin puanı senin hamleni belirlemez. Bugün kontrol edebileceğin bir hedef seç.'],
 ['Bir taşını kaybettin.','Durup rakibin yeni tehdidine bakarım.','Hemen bir taş almaya çalışırım.','Bir hata bütün oyunu anlatmaz. Şahını kontrol et ve iki aday hamle bul.'],
 ['Saatinde çok az süre kaldı.','Güvenli bir hamle bulup saatime basarım.','Kusursuz hamleyi bulana kadar düşünürüm.','Önce şah çekişlerine ve alınabilecek taşlara bak. Bir hamle için bütün süreni tüketme.'],
 ['Kazanmaya çok yakınsın.','Rakibin son tehdidini ve pat ihtimalini kontrol ederim.','Nasıl olsa kazandım, hızlanırım.','Rakibin sırası geldiğinde hangi hamleyi yapabilir? Özellikle şahı köşedeyse buna dikkat et.'],
 ['Maçı kaybettin ve üzgünsün.','Biraz dinlenip merak ettiğim tek bir konumu seçerim.','Bütün hatalarımı hemen bulmalıyım.','Üzülmen normal. Hazır olduğunda seçtiğin konumu bir büyüğünle inceleyebilirsin.'],
 ['Yeni tur başlamak üzere. Aklın önceki maçta kaldı.','Bir yudum su içip yeni tahtaya bakarım.','Önceki hatamı düşünmeye devam ederim.','Her oyun başlangıç konumundan başlar. Bu tur için küçük bir hedef koy.'],
 ['Rakip beklemediğin bir hamle yaptı.','Ne değiştiğini bulup planımı yeniden kontrol ederim.','Ezberlediğim sırayı izlerim.','Hangi yol açıldı? Hangi taş korumasız kaldı? Cevabı bulduktan sonra planına dön.']
]
export const deep17=[
 ['Atı şah kanadına taşı','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6','O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7 Nbd2 Bb7 Nf1','Önce kısa rok yap. Merkez açıldığında şahın güvende olsun.|Kaleyi e piyonunun arkasına getir.|Saldırı altındaki fili b3’e çek. f7’ye bakmaya devam etsin.|c piyonuyla d4 sürüşünü hazırla.|h piyonuyla g4’ü denetle. Rakibin fili oraya kolayca gelemesin.|Artık d piyonunu iki kare sürerek merkeze yüklen.|Vezir kanadındaki atı d2’ye çıkar. Hedefin şah kanadı.|Atı f1’e getir. Sonra g3 üzerinden f5’e ulaşmayı düşünebilirsin.'],
 ['Merkezdeki gerilimi yönet','d4 d5 c4 e6 Nc3 Nf6','Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 Bxe7 Qxe7 O-O','Fili g5’e çıkar ve atı vezire bağla.|d4’ü e piyonuyla güçlendir.|Atını f3’e çıkar. Merkez için ikinci bir destek kur.|a1’deki kaleni c hattına getir. Piyonlar değişilince bu hat açılabilir.|Şah kanadındaki filini d3’e çıkar. h7’yi gözetle.|c4 piyonunu fille geri al. c hattı ileride kalen için açılabilir.|Fillerin yolunu açan at hamlesinden sonra e7’deki fili değiş.|Şimdi kısa rok yap. Sıradaki hedefin c hattındaki taşlarını etkinleştirmek.'],
 ['Kanat saldırısına hazırlan','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6','Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Ne5 h4 h5 Kb1','Fili e3’e çıkararak d4’teki atı koru.|f piyonuyla e4’ü destekle ve g4’ü denetle.|Veziri d2’ye getir. Filinle aynı çaprazı paylaşsın.|Fili c4’e getir ve f7’ye baskı yap.|Uzun rok yaparak h piyonunu ilerletmeye hazırlan.|Fili b3’e çek. Kale c hattına geldi.|Rakibin şahına doğru h piyonunu iki kare sür.|Rakip ilerleyişini durdurdu. Şahını b1’e alıp c hattından uzaklaştır.'],
 ['Alan üstünlüğüne karşı oyna','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3','O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5','Önce kısa rok yap. Rakibin geniş merkezini hemen dağıtman gerekmiyor.|e piyonunu iki kare sürerek d4’e saldır.|Vezir kanadındaki atı c6’ya getir. d4 üzerindeki baskın artsın.|Saldırı altındaki atı e7’ye çek. f5 sürüşüne destek verecek.|f6’daki atı d7’ye çekerek f piyonunun yolunu aç.|f piyonunu iki kare sür. Rakibin e4 piyonuna yüklen.|f piyonuyla bir kare daha ilerle ve fili kovala.|g piyonunu iki kare sürerek f4’ü koru. Şahının çevresinde açılan kareleri de kontrol et.']
]
paths16.push(...deep17)
export function planReview(){
 return paths16.map(([name,base,line,tips],i)=>{
 const g=new Chess()
 base.split(' ').forEach(m=>g.move(m))
 return {id:'plan17-'+i,name:'Plan · '+name,position:g.fen(),line,question:'Bu konumda hangi planı seçersin?',answers:[],correct:-1,explanation:tips.split('|').join(' ')}
 })
}
