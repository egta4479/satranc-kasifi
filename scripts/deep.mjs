import {createRequire} from 'node:module';import fs from 'node:fs';
const require=createRequire(import.meta.url),{Chess:C}=require('../dist/engine.js'),{PuzzleData:D}=require('../dist/puzzles.js'),{GeneratedPuzzles:G}=require('../dist/generated.js');
const {AcademyPuzzles:A}=require('../dist/academy.js'),{ProBasePuzzles:P}=require('../dist/pro-base.js');
const {ProAcademyPuzzles:X}=require('../dist/pro-academy.js');
const old=[...D.puzzles,...G,...A,...P,...X],vals={P:1,N:3,B:3,R:5,Q:9,K:0},names={P:'piyon',N:'at',B:'fil',R:'kale',Q:'vezir',K:'şah'};
const S=['w','b'],sideName=s=>s==='w'?'Beyaz':'Siyah',piece=(t,s)=>s==='w'?t:t.toLowerCase(),opp=C.enemy;
let seed=7241180;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}const pick=a=>a[Math.floor(rnd()*a.length)],range=n=>Array.from({length:n},(_,i)=>i),sq=range(64),edge=sq.filter(i=>i<8||i>=56||i%8===0||i%8===7),corners=[0,7,56,63],centers=['d4','e4','d5','e5'].map(C.idx);
const decode=m=>[C.idx(m.slice(0,2)),C.idx(m.slice(2,4))],moves=(b,s)=>C.all(b,s),apply=C.apply,king=(b,s)=>b.indexOf(piece('K',s)),own=(p,s)=>p&&C.color(p)===s,en=(p,s)=>p&&C.color(p)!==s,attack=(b,a,z)=>C.pseudo(b,a,true).includes(z),safe=(b,s)=>!C.check(b,s)&&!C.check(b,opp(s)),attacked=(b,j,s)=>C.attacked(b,j,s);
const captures=(b,s,j)=>moves(b,s).some(m=>C.idx(m.slice(2,4))===j),mate1=(b,s)=>moves(b,s).filter(m=>C.mate(apply(b,m),opp(s)));
const boardData=b=>Object.fromEntries(b.flatMap((p,i)=>p?[[C.coord(i),p]]:[])),opts=b=>({castle:b.castle||'',ep:b.ep>=0?C.coord(b.ep):null}),signature=(b,s)=>b.map(x=>x||'.').join('')+s;
const seen=new Set(old.map(p=>signature(C.board(p.position),p.side))),data=[],counts={};
function put(b,p,choices=sq){const a=choices.filter(i=>!b[i]&&(p.toUpperCase()!=='P'||i>=8&&i<56));if(!a.length)return -1;const i=pick(a);b[i]=p;return i}
function kings(s,{edgeEnemy=false,near=false,corner=false}={}){const b=C.board({});const e=put(b,piece('K',opp(s)),corner?corners:edgeEnemy?edge:sq);const dist=i=>Math.max(Math.abs(i%8-e%8),Math.abs((i>>3)-(e>>3)));put(b,piece('K',s),sq.filter(i=>dist(i)>=2&&(!near||dist(i)<=4)));return b}
function add(b,s,types){for(const t of types)put(b,piece(t,s))}
function emit(cat,s,b,solutions,title,task,hint,explain,extra={}){if(!solutions.length||C.check(b,opp(s)))return false;const key=signature(b,s);if(seen.has(key))return false;seen.add(key);counts[cat]=(counts[cat]||0)+1;data.push({id:cat+'-p'+counts[cat],cat,side:s,position:boardData(b),...((b.ep>=0||b.castle)?{options:opts(b)}:{}),solution:solutions,title,task,hint,explain,...extra});return true}
function gen(cat,fn,target=300){let i=0;while((counts[cat]||0)<target&&i++<500000)fn(pick(S),(counts[cat]||0)%120);console.log(cat,counts[cat],i);if(counts[cat]!==target)throw Error('not enough '+cat)}
function emitShort(cat,s,b,sol,title,task,hint,explain){return emit(cat,s,b,sol,title,task,hint,explain)}
// Tam derinlikte mat araması (sadece şah + ağır taş vs şah). Her savunma dalı incelenir.
// Kayıpsız mat araması için simetrik konumları ortak önbelleğe al, renkleri normalleştir.
const memo=new Map();let tested=0;
const transformations=[(x,y)=>[x,y],(x,y)=>[7-x,y],(x,y)=>[x,7-y],(x,y)=>[7-x,7-y],(x,y)=>[y,x],(x,y)=>[7-y,x],(x,y)=>[y,7-x],(x,y)=>[7-y,7-x]];
const trans=(i,f)=>{const [x,y]=f(i%8,i>>3);return y*8+x};
function compact(b,s,turn,n){const a=king(b,s),e=king(b,opp(s)),p=b.findIndex(x=>own(x,s)&&['Q','R'].includes(x.toUpperCase()));if(p<0)return null;let min=Infinity;for(const f of transformations)min=Math.min(min,trans(a,f)*4096+trans(p,f)*64+trans(e,f));return (((min*2+(b[p].toUpperCase()==='Q'?0:1))*2+(turn===s?0:1))*8+n)}
function canMate(b,s,turn,n){const key=compact(b,s,turn,n);if(key===null)return false;if(memo.has(key))return memo.get(key);
 let res=false;
 if(turn===s){if(n>0){for(const m of moves(b,s)){if(canMate(apply(b,m),s,opp(s),n-1)){res=true;break}}}}
 else{const replies=moves(b,turn);if(!replies.length)res=C.check(b,turn);else if(n>0){res=true;for(const m of replies){if(!canMate(apply(b,m),s,s,n)){res=false;break}}}}
 memo.set(key,res);return res}
function buildMateTree(b,s,n){const tree={};for(const m of moves(b,s)){const p=apply(b,m);if(!canMate(p,s,opp(s),n-1))continue;const replies=moves(p,opp(s));if(!replies.length){tree[m]=null;continue}
 let reply=replies[0],hard=-1;for(const r of replies){const q=apply(p,r);let count=0;for(const x of moves(q,s))if(canMate(apply(q,x),s,opp(s),n-2))count++;const distance=canMate(q,s,s,n-2)?0:1;const score=distance*1000-count;if(score>hard){hard=score;reply=r}}
 tree[m]={reply,next:buildMateTree(apply(p,reply),s,n-1)};
 }return tree}
function mapBoard(b,s,f,flip){const n=C.board({});b.forEach((p,i)=>{if(p)n[trans(i,f)]=flip?(p===p.toUpperCase()?p.toLowerCase():p.toUpperCase()):p});return n}
function mapMove(m,f){const [a,b]=decode(m);return C.coord(trans(a,f))+C.coord(trans(b,f))}
function mapTree(tree,f){return Object.fromEntries(Object.entries(tree).map(([m,v])=>[mapMove(m,f),v?{reply:mapMove(v.reply,f),next:mapTree(v.next,f)}:null]))}
for(const n of [5,6]){
 const cat='mate'+n;let attempts=0;while((counts[cat]||0)<60&&attempts++<20000){const s='w',b=kings(s,{edgeEnemy:true,near:true});add(b,s,[pick(['Q','R'])]);if(!safe(b,s)||!canMate(b,s,s,n)||canMate(b,s,s,n-1))continue;const tree=buildMateTree(b,s,n);if(!Object.keys(tree).length)continue;for(const f of transformations){for(const flip of [false,true]){if((counts[cat]||0)>=60)break;const out=mapBoard(b,s,f,flip),t=mapTree(tree,f);emit(cat,flip?'b':'w',out,Object.keys(t),n+' hamlede mat',sideName(flip?'b':'w')+'larla '+n+' hamlede zorunlu mat yap.','İlk hamlede rakibin kaçış alanını daralt; her karşı hamleye karşı devam planı kur.','Rakibin bütün yasal savunmalarına rağmen şah matı tamamladın.',{multi:'tree',tree:t,plies:n,follow:'Rakibin cevabına göre mat planını sürdür.'})}}}console.log(cat,counts[cat],attempts,'cache',memo.size);if(counts[cat]!==60)throw Error('missing '+cat)
}
fs.writeFileSync('dist/deep.js','(function(root){root.DeepPuzzles='+JSON.stringify(data)+';})(typeof module==="object"?module.exports:window);\n');console.log('Added',data.length,'total',old.length+data.length);
