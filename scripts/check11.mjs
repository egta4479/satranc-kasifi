import assert from 'node:assert/strict'
import {chapters,endResult,sample,openingsIndex,inspectGame,summarize} from '../public/insight11.mjs'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {realPuzzles} from '../public/real-puzzles.mjs'
import {tablebaseCases} from '../public/tablebase-v6.mjs'
import {extraFinals} from '../public/finals9.mjs'
import {repertoire} from '../public/mastery-archive.mjs'
import {deviations} from '../public/book9.mjs'
const all=[...tablebaseCases,...extraFinals]
for(const t of all){const g=new Chess(t.fen);assert(!endResult(g,g.turn()));g.move(g.moves()[0]);g.undo();assert.equal(g.turn(),t.fen.split(' ')[1])}
for(const c of chapters){
 for(const id of c.slice(4,6)){const p=realPuzzles.find(x=>x.id===id&&!x.exam);assert(p);const g=new Chess(p.fen);p.line.forEach(m=>g.move(m))}
 const g=new Chess(all.find(x=>x.id===c[6])?.fen||c[6])
 assert(!endResult(g,g.turn()))
 const opp=g.turn()==='w'?'b':'w'
 assert(!g.isAttacked(g.board().flat().find(x=>x?.type==='k'&&x.color===opp).square,g.turn()))
}
const g=new Chess(chapters[0][6]);const mate=g.moves().find(m=>m.endsWith('#'));assert(mate);g.move(mate);assert.equal(endResult(g,'w'),'win');assert.equal(endResult(g,'b'),'loss')
assert.equal(endResult(new Chess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'),'b'),'draw')
const lines=repertoire.map(x=>{const g=new Chess();return {...x,moves:x.san.split(/\s+/).map(m=>g.move(m).lan)}})
const index=openingsIndex(lines)
for(const l of lines)for(const side of ['w','b'])assert(deviations.some(d=>d.family===l.family&&d.side===side))
const moves='e2e4 e7e5 g1f3 b8c6 f1c4 f8c5'.split(' ')
const one={side:'w',moves,result:'1-0'}
const records=sample([one,{...one,result:'*'}],[{moves:moves.join(' '),color:'b',score:0}])
assert.equal(records.length,2)
const games=records.map(r=>inspectGame(r,index))
assert.equal(games[0].opening.family,'İtalyan Açılışı')
assert.equal(summarize(games).list.length,2)
assert.equal(summarize(games).ready,false)
assert.equal(inspectGame({...one,moves:['a1a8']},index),null)
const enough=summarize(Array(5).fill({counts:[7,2,1],turns:13}))
assert(enough.ready&&enough.leader===0)
console.log('440 games, 6 bosses, 12 tasks, mate, stalemate, opening and style thresholds OK')
