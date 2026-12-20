import assert from 'node:assert/strict'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {realPuzzles} from '../public/real-puzzles.mjs'
import {paths16,challenge} from '../public/course16.mjs'
import {tactics,summary15,outcome} from '../public/transfer15.mjs'
import {films} from '../public/lessons12.mjs'
for(const [name,start,line,tips] of paths16){
 const g=new Chess()
 for(const m of (start+' '+line).split(' '))g.move(m)
 assert.equal(Math.ceil(line.split(' ').length/2),tips.split('|').length,name)
}
const p=realPuzzles.slice(0,650).filter(x=>challenge(x))
assert(p.length>10)
for(const x of p)for(const q of challenge(x))assert.notEqual(q[1],q[2])
assert.equal(Object.keys(tactics).length,37)
const e=outcome({fen:films[0][1],actual:'c4d6'},{depth:9,move:'c4d6',score:50})
assert.equal(e.statuses.knightFork,'hit')
assert.equal(summary15([{id:'a',events:[e]}],[],[]).find(x=>x.type==='fork').hits,1)
console.log(p.length,'exercises',paths16.length,'plans',e.statuses)
