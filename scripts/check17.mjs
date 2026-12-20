import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {frames17,lessons17} from '../public/lesson17.mjs'
import {spoken} from '../public/speech17.mjs'
import {pairs12} from '../public/study12.mjs'
import {realPuzzles} from '../public/real-puzzles.mjs'
import {planReview} from '../public/course16.mjs'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {scan15} from '../public/transfer15.mjs'
import {films} from '../public/lessons12.mjs'
const ctx={window:{}}
for(const f of ['engine','adapt17'])vm.runInNewContext(readFileSync('public/'+f+'.js','utf8'),ctx)
const {Chess:C,Adapt17:A}=ctx.window
for(const [line,mode] of [['a2a3 e7e5 h2h3 d7d5 g2g3','center'],['e2e4 e7e5 g1f3 b8c6 f1c4','pressure'],['e2e4 d7d5 e4d5 d8d5 f1b5','shield']]){
 let b=C.starting(),turn='w',history=[]
 for(const m of line.split(' ')){
 assert(C.fullAll(b,turn).includes(m));history.push({turn,board:b,m});b=C.apply(b,m);turn=C.enemy(turn)
 }
 const r=A.respond(C,history,b,turn)
 assert.equal(r.mode,mode);assert(r.moves.every(m=>C.fullAll(b,turn).includes(m)))
}
const cp=score=>({depth:10,score,kind:'cp'})
assert(!A.acceptable(cp(99),cp(5)));assert(A.acceptable(cp(99),cp(66)))
assert.equal(spoken('f7’ye bak. d4’teki at.'),'fe yedi karesine bak. de dört karesindeki at.')
assert.equal(planReview().length,12)
for(const r of planReview()){const g=new Chess(r.position);for(const m of r.line.split(' '))g.move(m)}
for(const r of [450,700,1200,1800,2700]){
 const sets=pairs12(realPuzzles,[],r,5);assert.equal(new Set(sets.flat()).size,30)
}
for(const p of realPuzzles.filter(p=>p.line.length>=3).slice(0,80)){
 const a=frames17(p.fen,...p.line);assert.equal(a.length,4)
 const g=new Chess(p.fen);g.move(p.line[0]);g.move(p.line[1]);assert.equal(a[3].fen,g.fen())
}
const x={key:'one',side:'w',start:films[0][1],moves:['c4b2']}
const report=await scan15(x,{evaluate:async(fen,{searchmoves})=>{
 const move=searchmoves||'c4d6',g=new Chess(fen);g.move(move)
 return {depth:9,move,kind:'cp',score:searchmoves?0:400,pv:[move,g.moves({verbose:true})[0].lan]}
}},()=>{},()=>true)
const list=lessons17([report]);assert.equal(list.length,1);assert(list[0].types.length>=2)
assert.equal(frames17(x.start,list[0].actual,list[0].counter).length,4)
console.log('Personal lesson, 80 replies, adaptive opponent, Turkish, 12 plans, five measurement rounds OK')
