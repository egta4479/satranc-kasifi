import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {tablebaseCases} from '../public/tablebase-v6.mjs'
import {extraFinals} from '../public/finals9.mjs'
import {deviations} from '../public/book9.mjs'
import {repertoire} from '../public/mastery-archive.mjs'
import {lessons,lessonFen} from '../public/mastery-lessons.mjs'
import assert from 'node:assert/strict'
const val=c=>({win:1,loss:-1,draw:0}[c]??0)
let n=0
function verify(x){
 const g=new Chess(x.fen);n++
 assert.deepEqual(g.moves({verbose:true}).map(m=>m.lan).sort(),x.moves.map(m=>m.uci).sort(),x.fen)
 assert(Math.max(...x.moves.map(m=>-val(m.category)))===val(x.category),x.fen)
 for(const m of x.moves)if(m.next){
 g.move(m.uci);g.move(m.reply);assert.equal(g.fen(),m.next.fen);assert.equal(x.category,m.next.category);verify(m.next);g.undo();g.undo()
 }
}
const pool=[...tablebaseCases,...extraFinals]
pool.forEach(verify)
const seen=new Set(),key=g=>g.fen().split(' ').slice(0,4).join(' ')
for(const a of repertoire){const g=new Chess();for(const m of a.san.split(/\s+/)){g.move(m);seen.add(key(g))}}
for(const d of deviations){const g=new Chess(d.before);g.move(d.last);assert.equal(g.fen(),d.fen);assert(!seen.has(key(g)));assert.equal(g.turn(),d.side)}
for(const l of lessons)if(lessonFen(l))new Chess(lessonFen(l))
console.log(pool.length,new Set(pool.map(x=>key(new Chess(x.fen)))).size,n,deviations.length,new Set(deviations.map(x=>key(new Chess(x.fen)))).size,lessons.length)
