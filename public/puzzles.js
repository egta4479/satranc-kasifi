(function(root){
const categories=[
 {id:'moves',name:'Taşları tanı',icon:'♞',desc:'Taşların nasıl hareket ettiğini öğren.',level:'Başlangıç',color:'#27666a'},
 {id:'capture',name:'Taş kazan',icon:'♜',desc:'Rakibin boşta kalan taşını bul.',level:'Başlangıç',color:'#27666a'},
 {id:'mate',name:'Tek hamlede mat',icon:'♚',desc:'Şahın hiçbir kaçış yolu kalmasın.',level:'Orta',color:'#c07435'},
 {id:'fork',name:'Çatal',icon:'♞',desc:'Bir taşla iki hedefe saldır.',level:'Orta',color:'#c07435'},
 {id:'pin',name:'Açmaz',icon:'♝',desc:'Rakibin taşını şahına bağla.',level:'İleri',color:'#79599c'},
 {id:'defend',name:'Şahını koru',icon:'♟',desc:'Şah tehdidini doğru hamleyle durdur.',level:'Orta',color:'#c07435'}];
const puzzles=[];
function add(cat,title,side,position,solution,task,hint,explain){puzzles.push({id:cat+'-'+(puzzles.filter(p=>p.cat===cat).length+1),cat,title,side,position,solution:Array.isArray(solution)?solution:[solution],task,hint,explain})}
add('moves','Atın sıçrayışı','w',{a1:'K',h8:'k',d4:'N',f5:'p'},'d4f5','Beyaz atla siyah piyonu al.','At, L şeklinde gider: iki kare bir yönde, bir kare yana.','At d4’ten f5’e L şeklinde sıçradı ve piyonu aldı.');
add('moves','Filin yolu','w',{a1:'K',h8:'k',c2:'B',f5:'p'},'c2f5','Beyaz fille siyah piyonu al.','Fil çapraz hareket eder.','Fil c2’den f5’e çapraz giderek piyonu aldı.');
add('moves','Kalenin yolu','w',{a1:'K',h8:'k',b2:'R',b6:'p'},'b2b6','Beyaz kaleyle siyah piyonu al.','Kale aynı sütunda veya sırada ilerler.','Kale b sütununda düz ilerleyerek piyonu aldı.');
add('moves','Vezirin gücü','w',{a1:'K',h8:'k',c3:'Q',f6:'p'},'c3f6','Beyaz vezirle siyah piyonu al.','Vezir hem düz hem çapraz hareket eder.','Vezir c3’ten f6’ya çapraz giderek piyonu aldı.');
add('moves','Piyonun çaprazı','w',{a1:'K',h8:'k',d4:'P',e5:'p'},'d4e5','Beyaz piyonla siyah piyonu al.','Piyon düz ilerler ama bir kare çaprazındaki taşı alır.','Piyon çaprazdaki piyonu alarak e5’e geçti.');
add('moves','Şahın adımı','w',{d4:'K',h8:'k',e4:'p'},'d4e4','Beyaz şahla siyah piyonu güvenle al.','Şah her yöne yalnızca bir kare gider.','Şah e4’e bir kare yana giderek piyonu aldı.');
add('capture','Boştaki kale','w',{a1:'K',h8:'k',c4:'B',f7:'r'},'c4f7','Savunmasız siyah kaleyi al.','Filin çaprazındaki değerli taşı ara.','Fil, kaleyi aldı. Kale filden daha değerlidir.');
add('capture','Veziri yakala','w',{g1:'K',h8:'k',d1:'R',d6:'q'},'d1d6','Boştaki siyah veziri al.','Beyaz kale d sütununu kontrol ediyor.','Kale düz giderek d6’daki veziri kazandı.');
add('capture','Atın fırsatı','w',{g1:'K',h8:'k',e4:'N',f6:'q'},'e4f6','Beyaz atla veziri kazan.','L şeklinde hareket eden taşı kullan.','At f6’ya sıçrayarak veziri aldı.');
add('capture','Siyahların sırası','b',{h1:'K',g8:'k',d8:'r',d3:'Q'},'d8d3','Siyah kaleyle beyaz veziri al.','Siyah kale aynı sütunda vezire bakıyor.','Kale d3’e ilerleyip beyaz veziri aldı.');
add('capture','En değerli hedef','w',{a1:'K',h8:'k',b2:'Q',b5:'p',e5:'r'},'b2e5','Vezirle alabileceğin en değerli taşı al.','Piyon 1, kale 5 puan değerindedir.','Vezir çaprazdaki kaleyi alarak piyondan daha değerli bir taş kazandı.');
add('mate','Köşedeki şah','w',{f6:'K',h8:'k',g6:'Q'},'g6g7','Beyazlarla tek hamlede mat yap!','Veziri şahının koruduğu g7 karesine düşün.','Vezir şah çekiyor. Beyaz şah veziri koruyor ve siyah şahın güvenli karesi yok.');
add('mate','Son sıra matı','w',{g1:'K',g8:'k',f7:'p',g7:'p',h7:'p',a1:'R'},'a1a8','Siyah şahı tek hamlede mat et.','Siyah şah kendi piyonlarının arkasında sıkışmış.','Kale son sıraya ulaştı. Siyah şah piyonları yüzünden kaçamıyor.');
add('mate','Vezir ve şah el ele','w',{c6:'K',a8:'k',b6:'Q'},'b6b7','Vezirle tek hamlede mat yap.','Veziri kendi şahının koruduğu bir kareye götür.','b7’deki vezir tüm kaçış karelerini tutuyor ve beyaz şah veziri koruyor.');
add('mate','Siyah kale matı','b',{g1:'K',g8:'k',f2:'P',g2:'P',h2:'P',a8:'r'},'a8a1','Siyahlarla tek hamlede mat yap.','Beyaz şahın arkasındaki sıraya ulaş.','Kale a1’de şah çekti, beyaz şah piyonlarının arasından kaçamadı.');
add('mate','Duvarın arkasında','w',{a1:'K',e8:'k',d7:'p',e7:'p',f7:'p',h1:'R'},'h1h8','Kaleyle tek hamlede mat yap.','Siyah şahın önünde piyon duvarı var.','Kale sekizinci sırayı kontrol ederek mat etti.');
add('mate','Şah ve kale','w',{h6:'K',h8:'k',a7:'R'},'a7a8','Kaleyle köşedeki şahı mat et.','Kendi şahın kaçış karelerini zaten kontrol ediyor.','Kale son sırada şah çekti; beyaz şah g7 ve h7’yi kapattı.');
add('fork','Atın ikili saldırısı','w',{g1:'K',h8:'k',e5:'N',d8:'q'},'e5f7','Atla hem şaha hem vezire saldır.','f7 karesinden atın hangi taşlara erişebileceğini düşün.','At f7’de şah ve vezire aynı anda saldırıyor. Buna çatal denir.');
add('fork','İki hedef bir hamle','w',{h1:'K',e7:'k',c3:'N',b6:'q'},'c3d5','Atla şah ve vezire aynı anda saldır.','Atı tahtanın merkezine götür.','At d5’ten e7’deki şaha ve b6’daki vezire saldırıyor.');
add('fork','Vezir ve kale','w',{g1:'K',h8:'k',f3:'N',d7:'q',f7:'r'},'f3e5','Atla hem veziri hem kaleyi tehdit et.','At için e5 karesini düşün.','At e5’ten iki değerli taşı aynı anda tehdit ediyor.');
add('fork','Siyah atın çatalı','b',{h1:'K',h8:'k',e4:'n',d1:'Q'},'e4f2','Siyah atla şah ve vezire saldır.','f2 karesini incele.','At f2’den h1’deki şaha ve d1’deki vezire saldırıyor.');
add('pin','Filin açmazı','w',{h1:'K',d8:'k',c1:'B',f6:'n'},'c1g5','Fille siyah atı şahına bağla.','Fil, at ve siyah şah aynı çaprazda olmalı.','Fil g5’te, f6’daki atın arkasındaki şahı hedefliyor. At hareket edemez.');
add('pin','Kalenin açmazı','w',{h1:'K',e8:'k',a2:'R',e5:'n'},'a2e2','Kaleyle siyah atı açmaza al.','Kale e sütununa gelmeli.','Kale e2’de, at ile siyah şah aynı sütunda. At şahını açıkta bırakamaz.');
add('pin','Siyah filin açmazı','b',{d1:'K',h8:'k',c8:'b',f3:'N'},'c8g4','Siyah fille beyaz atı şahına bağla.','g4-f3-e2-d1 çaprazını incele.','Fil g4’e gelince beyaz at şahının önünde açmaza girdi.');
add('defend','Filin yardımı','w',{e1:'K',a8:'k',c3:'B',e8:'r'},'c3e5','Şah çekiliyor! Fille saldırının önünü kapat.','Fili e sütununa, kale ile şahın arasına getir.','Fil e5’te kale ile şah arasına girerek şah tehdidini önledi.');
add('defend','Kale kalkanı','w',{e1:'K',h8:'k',a2:'R',e8:'r'},'a2e2','Beyaz kaleyle şah tehdidini durdur.','Kaleyi şahının önüne getir.','Kale e2’ye gelerek siyah kalenin şahı görmesini engelledi.');
add('defend','Piyon kalkanı','w',{e1:'K',a8:'k',h4:'q',g2:'P',h2:'P'},'g2g3','Piyonla vezirin şah tehdidini durdur.','Vezirin çapraz saldırısına bir piyonla engel ol.','g3’teki piyon, vezirin şahına uzanan çapraz yolunu kapattı.');
add('defend','Siyah fil savunması','b',{a1:'K',e8:'k',c6:'b',e1:'R'},'c6e4','Siyah şahı fille koru.','Fili kalenin saldırdığı e sütununa yerleştir.','Fil e4’te beyaz kalenin saldırısını kesti.');
root.PuzzleData={categories,puzzles};})(typeof module==='object'?module.exports:window);
