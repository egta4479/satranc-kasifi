import fs from 'node:fs';
import {Chess} from '../public/vendor/chessjs/chess.mjs';
import {masters} from '../public/pro-data.mjs';
const families=[
['Italian Game','İtalyan Açılışı','Filleri ve atları geliştir, f7 üzerindeki baskıyı izle, rok at ve merkezi piyonlarla destekle.'],
['Ruy Lopez','İspanyol Açılışı','c6 atı ve e5 piyonu üzerindeki dolaylı baskıyı, gelişim temposunu ve merkez kırışlarını incele.'],
['Scotch Game','İskoç Açılışı','d4 ile merkezi aç; açık hatlarda taş etkinliği ve vezirin güvenliği önemlidir.'],
['Vienna Game','Viyana Açılışı','At c3’ten merkezi denetler. f4 oynanırsa şah güvenliğini yeniden değerlendir.'],
['Four Knights Game','Dört At Açılışı','Merkezi dört atla çevreleyen simetrik gelişim ve uygun piyon kırışları.'],
["King's Gambit Accepted",'Kabul Edilmiş Şah Gambiti','Beyaz f-piyonuyla materyal riski alır; gelişim temposu ve şah güvenliğini birlikte değerlendir.'],
['Sicilian Defense','Sicilya Savunması','Asimetrik piyon merkezinde d4 ve c-sütununa dikkat et; rakibin kanat oyununu gözle.'],
['French Defense','Fransız Savunması','e6-d5 yapısı ile merkeze baskı; c5 veya f6 kırışları ve c8 filinin gelişimi.'],
['Caro-Kann Defense','Caro-Kann Savunması','c6-d5 sağlam merkezi, açık renkli filin piyon zinciri dışındaki gelişimi.'],
['Scandinavian Defense','İskandinav Savunması','d5 ile doğrudan merkez mücadelesi; vezir erken çıkarsa tempoyu kaybetmemeye çalış.'],
['Pirc Defense','Pirc Savunması','Rakibin geniş merkezine g7 fili ve zamanlanmış piyon kırışları ile baskı.'],
['Modern Defense','Modern Savunma','Fianchetto ile merkezi uzaktan denetle; merkezde aşırı alan kaybetme.'],
["Queen's Gambit Declined",'Reddedilmiş Vezir Gambiti','d5 piyonunu destekle, c-sütunu ve merkezdeki taş değişimlerini izle.'],
["Queen's Gambit Accepted",'Kabul Edilmiş Vezir Gambiti','c4 piyonunu almak geçici materyal kazancı olabilir; gelişimi aksatma.'],
["King's Indian Defense",'Şah Hint Savunması','Beyazın merkezine e5 veya c5 ile meydan oku; kanat planlarını merkez durumuna göre kur.'],
['Slav Defense','Slav Savunması','c6 ile d5’i desteklerken fil gelişimi ve vezir kanadını düşün.'],
['English Opening','İngiliz Açılışı','c4 ve çoğu zaman g2 filinin merkezdeki d5 karesine etkisi.'],
['Réti Opening','Réti Açılışı','Nf3 ile esnek gelişim ve c4/d4 ile merkezi daha sonra sorgulama.'],
['Nimzo-Indian Defense','Nimzo-Hint Savunması','Bb4 ile c3 atına baskı; çift piyon ve fil çifti arasındaki stratejik denge.'],
['Grünfeld Defense','Grünfeld Savunması','d5 ile merkez mücadelesi; g7 fili ile beyaz piyon merkezine baskı.'],
['Catalan Opening','Katalan Açılışı','g2 filinin uzun çaprazını ve c-piyonunun geçici fedasını izle.'],
['Dutch Defense','Hollanda Savunması','f5 ile e4 kontrolü; şah kanadındaki zayıflıkları gözden geçir.'],
["Petrov's Defense",'Petrov Savunması','Simetrik merkezden tempo kaybetmeden gelişim ve karşı saldırı.'],
['Semi-Slav Defense','Yarı Slav Savunması','c6-e6-d5 piyon üçgeni ve c8 fili için çıkış planı.'],
['Benoni Defense','Benoni Savunması','Asimetrik piyon zincirinde beyaz alan üstünlüğü ile siyah karşı oyunu karşılaştır.']
];
const rows=[];for(const v of 'abcde'){const raw=fs.readFileSync('data/source/'+v+'.tsv','utf8').trim().split(/\r?\n/).slice(1);for(const l of raw){const [eco,name,pgn]=l.split('\t');if(!pgn)continue;try{let g=new Chess();g.loadPgn(pgn,{strict:false});const san=g.history();if(san.length>=5&&san.length<=30)rows.push({eco,name,san:san.join(' '),moves:san.length})}catch{}}}
const priorities={
 'Italian Game':['Giuoco Piano','Giuoco Pianissimo','Two Knights Defense','Evans Gambit','Hungarian Defense','Anti-Fried Liver','Scotch Gambit','Classical Variation'],
 'Ruy Lopez':['Berlin Defense','Exchange Variation','Marshall Attack','Closed','Open','Breyer','Chigorin','Archangel','Morphy Defense'],
 'Scotch Game':['Classical Variation','Mieses Variation','Four Knights','Scotch Gambit','Schmidt Variation'],
 'Vienna Game':['Vienna Gambit','Falkbeer','Max Lange','Stanley','Copycat','Mieses'],
 'Sicilian Defense':['Najdorf Variation','Dragon Variation','Scheveningen Variation','Sveshnikov Variation','Taimanov Variation','Alapin Variation','Closed','Classical Variation'],
 'French Defense':['Winawer Variation','Advance Variation','Tarrasch Variation','Exchange Variation','Classical Variation','Rubinstein Variation','Steinitz','MacCutcheon Variation'],
 'Caro-Kann Defense':['Advance Variation','Classical Variation','Exchange Variation','Panov Attack','Two Knights','Fantasy Variation','Karpov Variation','Tal Variation'],
 "Queen's Gambit Declined":['Orthodox Defense','Exchange Variation','Tartakower','Lasker Defense','Cambridge Springs','Ragozin','Harrwitz Attack','Tarrasch'],
 "King's Indian Defense":['Orthodox Variation','Sämisch Variation','Fianchetto Variation','Four Pawns Attack','Averbakh Variation','Petrosian Variation','Makogonov Variation','Exchange Variation'],
 'Slav Defense':['Czech Variation','Exchange Variation','Chebanenko Variation','Three Knights Variation','Modern Line','Schlechter Variation','Two Knights Attack','Geller Gambit'],
 'Nimzo-Indian Defense':['Classical Variation','Rubinstein System','Sämisch Variation','Leningrad Variation','Three Knights Variation','Reshevsky Variation','Romanishin Variation','Kmoch Variation'],
 'English Opening':['Four Knights System',"King's English",'Symmetrical','Reversed Sicilian','Anglo-Indian','Mikenas-Carls','Botvinnik','Carls-Bremen'],
 'Semi-Slav Defense':['Meran Variation','Anti-Meran','Botvinnik Variation','Moscow Variation','Cambridge Springs','Accelerated Meran'],
 'Grünfeld Defense':['Exchange Variation','Russian Variation','Three Knights Variation','Fianchetto Variation','Stockholm Variation','Neo-Grünfeld'],
 'Dutch Defense':['Leningrad Variation','Stonewall Variation','Classical Variation','Staunton Gambit','Ilyin-Zhenevsky','Hopton Attack'],
 'Catalan Opening':['Open Defense','Closed','Open Variation','Closed Variation'],
 'Petrov\'s Defense':['Classical Attack','Modern Attack','Cochrane Gambit','Three Knights','Steinitz Attack'],
 'Pirc Defense':['Classical Variation','Austrian Attack','150 Attack','Fianchetto Defense','Sämisch System'],
 'Scandinavian Defense':['Mieses-Kotroc Variation','Modern Variation','Icelandic-Palme Gambit','Portuguese Variation'],
 };
const openings=[],seen=new Set();for(const [prefix,label,plan] of families){let options=rows.filter(x=>x.name===prefix||x.name.startsWith(prefix+':')).filter(x=>x.moves>=6&&x.moves<=24);let chosen=[],sub=new Set();
 // Pick representative distinct named subfamilies first, then different lengths.
 options.sort((a,b)=>Math.abs(a.moves-12)-Math.abs(b.moves-12)||a.name.localeCompare(b.name));
 for(const term of priorities[prefix]||[]){const choices=options.filter(x=>x.name.toLowerCase().includes(term.toLowerCase())&&!seen.has(x.san)).sort((a,b)=>a.name.length-b.name.length||Math.abs(a.moves-12)-Math.abs(b.moves-12));const o=choices[0];if(!o)continue;const variation=o.name.split(': ')[1]?.split(',')[0]||'Ana hat';sub.add(variation);chosen.push(o);seen.add(o.san);if(chosen.length===8)break}
 if(chosen.length<8)for(const o of options){const variation=o.name.split(': ')[1]?.split(',')[0]||'Ana hat';if(sub.has(variation)||seen.has(o.san))continue;sub.add(variation);chosen.push(o);seen.add(o.san);if(chosen.length===8)break}
 if(chosen.length<8)for(const o of options){if(seen.has(o.san))continue;chosen.push(o);seen.add(o.san);if(chosen.length===8)break}
 for(const o of chosen)openings.push({id:'op-'+openings.length,family:label,name:o.name,eco:o.eco,san:o.san,plan})
}
const turnName=c=>c==='w'?'Beyaz':'Siyah';
const pieceName={p:'piyon',n:'at',b:'fil',r:'kale',q:'vezir',k:'şah'};
function note(m){const color=turnName(m.color);if(m.san.includes('#'))return color+' '+m.san+' ile mat ediyor. Kaçış karelerini ve mat eden taşı koruyan taşları bul.';if(m.san.startsWith('O-O'))return color+' rok yapıyor. Şahın yeni güvenliğini ve kalenin merkeze hangi yoldan katılabileceğini incele.';if(m.promotion)return color+' piyonunu '+pieceName[m.promotion]+' yaparak terfi ediyor. Piyonun ilerleme yolunu ve rakibin engelleme seçeneklerini incele.';if(m.san.includes('+'))return color+' '+pieceName[m.piece]+' ile şah çekiyor. Rakibin yasal kaçış, araya girme ve alma seçeneklerini hesapla.';if(m.captured)return color+' '+pieceName[m.piece]+' ile rakip '+pieceName[m.captured]+' taşını alıyor. Değişimden sonraki materyali, savunucuları ve olası karşı alışı kontrol et.';if(m.piece==='p')return color+' '+m.from+' piyonunu '+m.to+' karesine sürüyor. Açılan hatları, yeni zayıf kareleri ve merkeze etkisini değerlendir.';return color+' '+pieceName[m.piece]+' taşını '+m.to+' karesine getiriyor. Taşın etkinliğini, rakip tehditleri ve başka aday hamleleri karşılaştır.'}
if(process.argv.includes('--openings-only')){const {archive}=await import('../public/mastery-archive.mjs');fs.writeFileSync('public/mastery-archive.mjs','// Opening data: Lichess chess-openings, CC0. Historical game move facts: PGN Mentor. Notes generated for this academy.\nexport const repertoire='+JSON.stringify(openings)+';\nexport const archive='+JSON.stringify(archive)+';\n');console.log('opening variations:',openings.length,'games:',archive.length);process.exit(openings.length===200?0:1)}
const players=[['morphy','Morphy'],['Anderssen','Anderssen'],['Capablanca','Capablanca'],['Fischer','Fischer'],['Petrosian','Petrosian'],['Karpov','Karpov'],['Kasparov','Kasparov']];
const games=[],gameSeen=new Set(masters.map(m=>m.san));for(let pi=0;pi<players.length;pi++){const [file,player]=players[pi],raw=fs.readFileSync('/tmp/'+file+'-master.pgn','utf8').replace(/\r/g,''),all=[];for(const pgn of raw.split(/(?=^\[Event ")/m)){if(!pgn.startsWith('[Event'))continue;try{const g=new Chess();g.loadPgn(pgn,{strict:false});const h=g.history({verbose:true}),header=g.getHeaders(),y=Number(header.Date?.slice(0,4));if(h.length<35||h.length>180||!y||!header.White||!header.Black||!['1-0','0-1','1/2-1/2'].includes(header.Result)||h[0].before!==new Chess().fen())continue;const san=h.map(m=>m.san).join(' ');if(gameSeen.has(san))continue;const winner=header.Result==='1-0'?header.White:header.Black;if(header.Result!=='1/2-1/2'&&!winner.includes(player))continue;all.push({h,header,y,san})}catch{}}
 all.sort((a,b)=>a.y-b.y||a.h.length-b.h.length||a.san.localeCompare(b.san));const count=pi===6?32:28,n=all.length;let added=0;for(let k=0;k<count&&n;k++){let idx=Math.min(n-1,Math.floor((k+.5)*n/count));let x=all[idx];if(gameSeen.has(x.san))x=all.find(x=>!gameSeen.has(x.san));if(!x)continue;gameSeen.add(x.san);const {h,header,y,san}=x;const milestones=[];const ranges=[[Math.min(5,h.length-1),Math.min(19,h.length-1)],[Math.floor(h.length*.3),Math.floor(h.length*.65)],[Math.floor(h.length*.65),h.length-1]];for(const [a,b] of ranges){let best=a,bestscore=-1;for(let j=a;j<=b;j++){const m=h[j];const score=(m.san.includes('#')?12:0)+(m.promotion?10:0)+(m.san.includes('+')?4:0)+(m.san.startsWith('O-O')?5:0)+(m.captured?3:0)+(m.piece==='p'?1:0);if(score>bestscore){bestscore=score;best=j}}milestones.push({ply:best+1,note:note(h[best])})}games.push({id:'gm-'+games.length,name:header.White+' – '+header.Black,white:header.White,black:header.Black,event:header.Event,date:header.Date,year:y,result:header.Result,eco:header.ECO||'',player,san,checkpoints:milestones,source:'https://pgnmentor.com/players/'+player+'.zip'});added++}console.log(player,n,added)}
fs.writeFileSync('public/mastery-archive.mjs','// Opening data: Lichess chess-openings, CC0. Historical game move facts: PGN Mentor. Notes generated for this academy.\nexport const repertoire='+JSON.stringify(openings)+';\nexport const archive='+JSON.stringify(games)+';\n');
console.log('opening variations:',openings.length,'games:',games.length,'distinct:',new Set(games.map(g=>g.san)).size)
if(openings.length<180||games.length!==200)process.exit(1)
