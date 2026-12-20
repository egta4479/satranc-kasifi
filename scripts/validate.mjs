import {createRequire} from 'node:module';const require=createRequire(import.meta.url);
const {Chess:C}=require('../public/engine.js'),{PuzzleData:D}=require('../public/puzzles.js'),{GeneratedPuzzles:G}=require('../public/generated.js');
const all=[...D.puzzles,...G],ids=new Set(),positions=new Set(),counts={},errors=[];let branches=0;
const decode=m=>[C.idx(m.slice(0,2)),C.idx(m.slice(2))]; const check=(cond,msg)=>{if(!cond)errors.push(msg)};
for(const p of all){
 counts[p.cat]=(counts[p.cat]||0)+1;check(!ids.has(p.id),p.id+' duplicate ID');ids.add(p.id);
 const b=C.board(p.position),key=b.map(x=>x||'.').join('')+p.side;check(!positions.has(key),p.id+' duplicate position');positions.add(key);
 check(b.filter(x=>x==='K').length===1&&b.filter(x=>x==='k').length===1,p.id+' king count');check(!C.check(b,C.enemy(p.side)),p.id+' opponent starts in check');check(p.cat==='defend'?C.check(b,p.side):!C.check(b,p.side),p.id+' check state');
 check(p.solution.length>0,p.id+' no solution');
 for(const m of p.solution){const [i,j]=decode(m);check(C.color(b[i])===p.side&&C.legal(b,i).includes(j),p.id+' illegal solution '+m);const next=C.move(b,i,j);
 if(p.cat==='mate')check(C.mate(next,C.enemy(p.side)),p.id+' not mate');
 if(p.cat==='promotion')check(next[j]?.toUpperCase()==='Q'&&b[i]?.toUpperCase()==='P',p.id+' not promotion');
 if(p.multi){const reply=C.all(next,C.enemy(p.side));check(reply.length>0,p.id+' no opponent reply');for(const r of reply){branches++;const n=C.move(next,...decode(r));const wins=C.all(n,p.side).filter(z=>{const [a,b]=decode(z);return p.multi==='mate2'?C.mate(C.move(n,a,b),C.enemy(p.side)):z.slice(2)===p.target&&n[a]?.toUpperCase()==='N'&&n[b]?.toUpperCase()==='Q'});check(wins.length>0,p.id+' no solution after '+r)}}
 }
 if(p.cat==='mate2')check(!C.all(b,p.side).some(m=>C.mate(C.move(b,...decode(m)),C.enemy(p.side))),p.id+' already mate in 1');
}
console.log(JSON.stringify({total:all.length,unique:positions.size,counts,verifiedReplyBranches:branches,errors:errors.slice(0,30)},null,2));check(all.length===600&&Object.values(counts).every(n=>n===60),'count mismatch');if(errors.length)process.exit(1);
