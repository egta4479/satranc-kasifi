import {createRequire} from 'node:module';
import fs from 'node:fs';
const require=createRequire(import.meta.url);
const {Chess:C}=require('../dist/engine.js'),{PuzzleData:D}=require('../dist/puzzles.js');
const {GeneratedPuzzles:G}=require('../dist/generated.js'),{AcademyPuzzles:A}=require('../dist/academy.js');
const prior=[...D.puzzles,...G,...A];
const vals={P:1,N:3,B:3,R:5,Q:9,K:0},names={P:'piyon',N:'at',B:'fil',R:'kale',Q:'vezir',K:'şah'};
const sides=['w','b'], colorName=s=>s==='w'?'beyaz':'siyah', sideName=s=>s==='w'?'Beyaz':'Siyah', piece=(p,s)=>s==='w'?p:p.toLowerCase();
let seed=2383911;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}const pick=a=>a[Math.floor(rnd()*a.length)], seq=n=>Array.from({length:n},(_,i)=>i), sq=seq(64), edge=sq.filter(i=>i%8===0||i%8===7||i<8||i>=56), corner=[0,7,56,63];
const mv=(b,s)=>C.all(b,s).map(m=>[C.idx(m.slice(0,2)),C.idx(m.slice(2))]);const uci=([i,j])=>C.coord(i)+C.coord(j), isEnemy=(p,s)=>p&&C.color(p)!==s;const own=(p,s)=>p&&C.color(p)===s;const safe=(b,s)=>!C.check(b,s)&&!C.check(b,C.enemy(s));const kingSafe=(b,s)=>!C.check(b,C.enemy(s));
function put(b,p,choices=sq){const valid=choices.filter(i=>!b[i]&&(p.toUpperCase()!=='P'||i>=8&&i<56));if(!valid.length)return -1;const i=pick(valid);b[i]=p;return i}
function kings(s,{edgeEnemy=false,cornerEnemy=false,near=false}={}){let b=Array(64).fill(null),e=put(b,piece('K',C.enemy(s)),cornerEnemy?corner:edgeEnemy?edge:sq);let cand=sq.filter(i=>Math.max(Math.abs(i%8-e%8),Math.abs((i>>3)-(e>>3)))>=2);if(near)cand=cand.filter(i=>Math.max(Math.abs(i%8-e%8),Math.abs((i>>3)-(e>>3)))<=4);put(b,piece('K',s),cand);return b}
function add(b,s,types){for(const t of types)put(b,piece(t,s))}
function attack(b,i,j){return C.pseudo(b,i,true).includes(j)}
function canCapture(b,side,j){return mv(b,side).some(([i,k])=>k===j)}
function boardData(b){return Object.fromEntries(b.flatMap((p,i)=>p?[[C.coord(i),p]]:[]))}
const shape=b=>b.map(x=>x||'.').join('');
const seen=new Set(prior.map(p=>shape(C.board(p.position))+p.side));
const result={},generated=[];
function emit(cat,s,b,solutions,title,task,hint,explain,extra={}){
 if(!solutions.length||!kingSafe(b,s))return false;
 const key=shape(b)+s;if(seen.has(key))return false;seen.add(key);
 const list=result[cat]||(result[cat]=[]);const id=cat+'-p'+(list.length+1);
 const p={id,cat,title,side:s,position:boardData(b),solution:solutions.map(uci),task,hint,explain,...extra};list.push(p);generated.push(p);return true
}
function testGen(cat,target,fn){let n=0;const goal=100;while((result[cat]?.length||0)<goal&&n++<700000){const current=(result[cat]?.length||0)%60;fn(pick(sides),current)}console.log(cat,result[cat]?.length,'attempts',n);if((result[cat]?.length||0)!==goal)throw Error('not enough '+cat)}
const pieceHints={N:'At L şeklinde sıçrar; aradaki taşlar engel değildir.',B:'Fil çapraz hareket eder.',R:'Kale yatay ya da dikey hareket eder.',Q:'Vezir düz ve çapraz hareket eder.',P:'Piyon çaprazdaki rakip taşı alır.',K:'Şah güvenli komşu kareye hareket eder.'};
testGen('moves',60,(s,k)=>{
 const type=['N','B','R','Q','P','K'][Math.floor(k/10)%6];const b=kings(s);const from=type==='K'?b.indexOf(piece('K',s)):put(b,piece(type,s));if(from<0)return;
 const dests=C.pseudo(b,from,true).filter(i=>!b[i]&&i>=8&&i<56);if(!dests.length)return;const to=pick(dests);b[to]=piece('P',C.enemy(s));if(k>=30&&rnd()<.7)add(b,s,[pick(['P','B','N'])]);if(!safe(b,s)||!C.legal(b,from).includes(to))return;
 const sol=mv(b,s).filter(([i,j])=>b[i].toUpperCase()===type&&j===to);if(!sol.length)return;emit('moves',s,b,sol, names[type][0].toUpperCase()+names[type].slice(1)+' alıştırması',sideName(s)+' '+names[type]+' ile rakip piyonu al.',pieceHints[type],names[type][0].toUpperCase()+names[type].slice(1)+' '+C.coord(to)+' karesindeki piyonu aldı. '+pieceHints[type]);
});
testGen('capture',60,(s,k)=>{
 const b=kings(s);add(b,s,Array.from({length:2+Math.floor(k/20)},()=>pick(['N','B','R','Q','P'])));add(b,C.enemy(s),Array.from({length:2+Math.floor(k/20)},()=>pick(['P','N','B','R','Q'])));if(!safe(b,s))return;
 const choices=mv(b,s).filter(([i,j])=>b[j]&&!canCapture(C.move(b,i,j),C.enemy(s),j));
 if(!choices.length)return;const best=Math.max(...choices.map(([i,j])=>vals[b[j].toUpperCase()]));if(best<3)return;
 const sol=choices.filter(([i,j])=>vals[b[j].toUpperCase()]===best);if(sol.length!==1)return;const [i,j]=sol[0];
 emit('capture',s,b,sol,'Güvenli taş kazanımı', 'Rakibin alabileceğin en değerli savunmasız taşını al.','Rakip hemen karşılık olarak taşını alabiliyor mu? Değerleri de karşılaştır.',names[b[i].toUpperCase()]+' ile '+C.coord(j)+' karesindeki '+names[b[j].toUpperCase()]+' güvenle alındı. Kazancın '+best+' taş puanı.');
});
testGen('defend',60,(s,k)=>{
 const b=kings(s);const king=b.indexOf(piece('K',s));const t=pick(['Q','R','B']), enemyType=piece(t,C.enemy(s));let opts=sq.filter(i=>!b[i]&&Math.max(Math.abs(i%8-king%8),Math.abs((i>>3)-(king>>3)))>=2);
 let from=pick(opts);b[from]=enemyType;if(!attack(b,from,king))return;add(b,s,Array.from({length:2+Math.floor(k/20)},()=>pick(['P','R','B','N','Q'])));if(k>15)add(b,C.enemy(s),[pick(['P','N','B'])]);if(!C.check(b,s)||!kingSafe(b,s)||!attack(b,from,king))return;
 const all=mv(b,s);if(!all.length)return;const block=all.filter(([i,j])=>i!==king&&!b[j]),take=all.filter(([i,j])=>j===from),kingmoves=all.filter(([i,j])=>i===king);
 let sol,task,title,explain,hint;if(k%3===0&&take.length){sol=take;title='Saldıranı etkisizleştir';task='Şah çeken '+names[t]+' taşını al.';hint='Şahını tehlikeden kurtarırken saldıran taşı alabilecek misin?';explain='Saldıran '+names[t]+' alındı ve şah kurtuldu.'}else if(block.length){sol=block;title='Saldırının yolunu kes';task='Şah çekiliyor! Bir taşla saldırının önünü kapat.';hint='Şah ile saldıran '+names[t]+' arasındaki karelere bak.';explain='Taş, saldırı hattına girerek şahı korudu.'}else if(kingmoves.length){sol=kingmoves;title='Güvenli kare';task='Şahını tehdit edilmeyen bir kareye götür.';hint='Şahı rakip taşların ulaşamayacağı komşu kareye götür.';explain='Şah güvenli bir kareye geçerek tehdidi önledi.'}else return;
 emit('defend',s,b,sol,title,task,hint,explain);
});
testGen('promotion',60,(s,k)=>{
 const b=kings(s),row=s==='w'?1:6;const from=put(b,piece('P',s),sq.filter(i=>(i>>3)===row));if(from<0)return;
 if(k>=15)add(b,s,[pick(['R','N','B','P'])]);if(k>=25)add(b,C.enemy(s),[pick(['R','N','B','P'])]);if(k>=45){add(b,s,['N','P']);add(b,C.enemy(s),['R','P'])}
 if(!safe(b,s))return;const dest=s==='w'?0:7;const choices=mv(b,s).filter(([i,j])=>i===from&&(j>>3)===dest&&!canCapture(C.move(b,i,j),C.enemy(s),j));if(!choices.length)return;
 emit('promotion',s,b,choices,'Piyon vezir oluyor','Piyonunu son sıraya güvenle ulaştır ve vezire terfi ettir.','Son sıraya varan piyon vezir olabilir; vezirin hemen alınmamasına dikkat et.','Piyon son sıraya ulaştı ve vezire dönüştü. Bu hamleye terfi denir.');
});
function mateMoves(b,s){return mv(b,s).filter(([i,j])=>C.mate(C.move(b,i,j),C.enemy(s)))}
testGen('mate',60,(s,k)=>{
 const b=kings(s,{edgeEnemy:true,near:true});add(b,s,k<20?[pick(['Q','R'])]:k<40?[pick(['Q','R']),pick(['N','B','R'])]:[pick(['Q','R']),pick(['N','B','R','P']),pick(['P','N','B'])]);if(k>=30)add(b,C.enemy(s),[pick(['P','N','B','R'])]);if(k>=48)add(b,C.enemy(s),[pick(['P','N','B'])]);if(!safe(b,s))return;const sol=mateMoves(b,s);if(sol.length!==1)return;
 emit('mate',s,b,sol,'Bir hamlede mat',sideName(s)+'larla tek hamlede mat yap.','Şah çekebilen hamleleri düşün, ardından şahın kaçış karelerini kontrol et.','Şah tehdit altında ve rakibin tehdidi giderebilecek hiçbir yasal hamlesi kalmadı. Şah mat!');
});
function forks(b,s){return mv(b,s).flatMap(([i,j])=>{if(b[i].toUpperCase()!=='N'||b[j])return [];const n=C.move(b,i,j), targets=C.pseudo(n,j,true).filter(t=>isEnemy(n[t],s)&&['K','Q','R'].includes(n[t].toUpperCase()));if(targets.length<2||canCapture(n,C.enemy(s),j))return [];return [{m:[i,j],targets,n}]})}
testGen('fork',60,(s,k)=>{
 const b=kings(s);add(b,s,['N',...(k>25?[pick(['B','R','P'])]:[])]);add(b,C.enemy(s),[pick(['Q','R']),pick(['Q','R']),...(k>35?[pick(['P','N','B'])]:[])]);if(!safe(b,s))return;
 const candidates=forks(b,s);if(!candidates.length)return;const a=pick(candidates),t=a.targets.slice(0,2).sort((i,j)=>vals[b[j].toUpperCase()]-vals[b[i].toUpperCase()]);const sol=candidates.filter(x=>t.every(i=>x.targets.includes(i))).map(x=>x.m);if(sol.length!==1)return;
 const desc=t.map(i=>C.coord(i)+' karesindeki '+names[b[i].toUpperCase()]).join(' ve ');
 emit('fork',s,b,sol,'At çatalı','Atla '+desc+' taşlarına aynı anda saldır.','Atın L şeklindeki saldırılarını düşün. İki hedefi birden gören ortak kareyi bul.','At iki değerli taşı aynı anda tehdit ediyor: '+desc+'. Rakip ikisini birden kurtarmakta zorlanır.');
});
function ray(a,b){const dx=b%8-a%8,dy=(b>>3)-(a>>3);if(dx!==0&&dy!==0&&Math.abs(dx)!==Math.abs(dy))return null;if(!dx&&!dy)return null;return [Math.sign(dx),Math.sign(dy)]}
function line(b,i,j){const d=ray(i,j);if(!d)return [];const out=[];let x=i%8+d[0],y=(i>>3)+d[1];while(x>=0&&x<8&&y>=0&&y<8){const k=y*8+x;out.push(k);if(k===j)return out;x+=d[0];y+=d[1]}return []}
function compatible(p,a,z){const d=ray(a,z);return d&&(p==='Q'||(p==='R'&&(!d[0]||!d[1]))||(p==='B'&&d[0]&&d[1]))}
function pins(b,s){const ek=b.indexOf(piece('K',C.enemy(s)));return mv(b,s).flatMap(([i,j])=>{const t=b[i].toUpperCase();if(!'RBQ'.includes(t)||b[j]||!compatible(t,j,ek))return [];const n=C.move(b,i,j);const between=line(n,j,ek).slice(0,-1).filter(z=>n[z]);if(between.length!==1||!isEnemy(n[between[0]],s)||canCapture(n,C.enemy(s),j))return [];return [{m:[i,j],target:between[0]}]})}
testGen('pin',60,(s,k)=>{
 const b=kings(s);add(b,s,[pick(['B','R','Q']),...(k>25?[pick(['B','R','N','P'])]:[])]);add(b,C.enemy(s),[pick(['N','B','R','Q']),...(k>25?[pick(['N','B','R','P'])]:[])]);if(!safe(b,s))return;
 const candidates=pins(b,s);if(!candidates.length)return;const a=pick(candidates);const sol=candidates.filter(x=>x.target===a.target).map(x=>x.m);if(sol.length!==1)return;const t=b[a.target].toUpperCase();
 emit('pin',s,b,sol,'Şaha açmaz',C.coord(a.target)+' karesindeki '+names[t]+' taşını şahına bağla.','Kale, fil veya vezirle rakip taşı ve şahı aynı saldırı hattına al.','Rakip '+names[t]+' yerinden oynarsa şahı açıkta kalır. Bu nedenle taş açmazda.');
});
function skewers(b,s){const ek=b.indexOf(piece('K',C.enemy(s)));return mv(b,s).flatMap(([i,j])=>{const t=b[i].toUpperCase();if(!'RBQ'.includes(t)||b[j]||!compatible(t,j,ek))return [];const n=C.move(b,i,j);if(!attack(n,j,ek))return [];const d=ray(j,ek);let x=ek%8+d[0],y=(ek>>3)+d[1],target=-1;while(x>=0&&x<8&&y>=0&&y<8){const q=y*8+x;if(n[q]){if(isEnemy(n[q],s)&&['Q','R','B','N'].includes(n[q].toUpperCase()))target=q;break}x+=d[0];y+=d[1]}if(target<0)return [];const replies=mv(n,C.enemy(s));if(!replies.length||replies.some(([a,z])=>a!==ek||z===j))return [];if(!replies.every(([a,z])=>C.legal(C.move(n,a,z),j).includes(target)))return [];return [{m:[i,j],target}]})}
testGen('skewer',60,(s,k)=>{
 const b=kings(s);add(b,s,[pick(['R','B','Q']),...(k>30?[pick(['N','P','B'])]:[])]);add(b,C.enemy(s),[pick(['Q','R','B','N']),...(k>35?[pick(['P','N'])]:[])]);if(!safe(b,s))return;const cand=skewers(b,s);if(!cand.length)return;const a=pick(cand),sol=cand.filter(x=>x.target===a.target).map(x=>x.m);if(sol.length!==1)return;
 emit('skewer',s,b,sol,'Şiş taktiği','Şah çekerek şahın arkasındaki '+C.coord(a.target)+' karesindeki '+names[b[a.target].toUpperCase()]+' taşını hedefle.','Şah önde, değerli rakip taş arkada. İkisini aynı çizgide yakalayan taşı bul.','Rakip şah kaçmak zorunda. Arkasındaki taş artık alınabilir: bu şiş taktiğidir.');
});
testGen('combo',60,(s,k)=>{
 const b=kings(s);add(b,s,['N',...(k>20?[pick(['P','B','R'])]:[])]);add(b,C.enemy(s),['Q',...(k>40?[pick(['P','R','N'])]:[])]);if(!safe(b,s))return;const ek=b.indexOf(piece('K',C.enemy(s))),q=b.indexOf(piece('Q',C.enemy(s)));
 const cand=forks(b,s).filter(x=>x.targets.includes(ek)&&x.targets.includes(q)).filter(x=>{const replies=mv(x.n,C.enemy(s));return replies.length&&replies.every(([a,z])=>C.legal(C.move(x.n,a,z),x.m[1]).includes(q))});if(cand.length!==1)return;
 const a=cand[0];emit('combo',s,b,[a.m],'Çatalı kazanca çevir','Atla şah çek ve sonraki hamlede rakip veziri al.','Bir at çatalı kur. Rakip şahla kaçınca veziri alabilirsin.','At çatalıyla rakip veziri kazandın. Şah tehdidi rakibi önce şahını kurtarmaya zorladı.',{multi:'fork-win',target:C.coord(q)});
});
function mateTwo(b,s){const e=C.enemy(s),all=mv(b,s),out=[];for(const m of all){const n=C.move(b,...m),replies=mv(n,e);if(!replies.length)continue;let yes=true;for(const rep of replies){const n2=C.move(n,...rep);if(!mateMoves(n2,s).length){yes=false;break}}if(yes)out.push(m);if(out.length>1)break}return out}
testGen('mate2',60,(s,k)=>{
 const b=kings(s,{edgeEnemy:true,near:true});add(b,s,k<22?[pick(['Q','R'])]:[pick(['Q','R']),pick(['B','N','R','P'])]);if(k>=42)add(b,C.enemy(s),[pick(['P','N','B'])]);if(k>=54)add(b,s,[pick(['N','P','B'])]);if(!safe(b,s)||mateMoves(b,s).length)return;const sol=mateTwo(b,s);if(sol.length!==1)return;
 emit('mate2',s,b,sol,'İki hamlede mat',sideName(s)+'larla iki hamlede kesin mat yap. Rakibin cevabına dikkat et.','İlk hamlen hemen mat etmeyebilir. Rakibin bütün kaçışlarına bir sonraki hamlende mat cevabı olmalı.','İki hamlede zorunlu mat! İlk hamlen rakibin seçeneklerini daralttı, ikinci hamlen mat etti.',{multi:'mate2'});
});
const data=JSON.stringify(generated);fs.writeFileSync('dist/pro-base.js','(function(root){root.ProBasePuzzles='+data+';})(typeof module==="object"?module.exports:window);\n');
console.log('Generated',generated.length,'original',D.puzzles.length,'total',generated.length+D.puzzles.length,'bytes',data.length);
