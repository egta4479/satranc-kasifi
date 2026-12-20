import {rooms} from '../public/rooms8.mjs'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {idea,describe,medals,adapt} from '../public/mentor8.mjs'
import {realPuzzles} from '../public/real-puzzles.mjs'
import assert from 'node:assert/strict'
assert.equal(new Set(rooms.map(r=>r.fen.split(' ')[0])).size,200)
for(const r of rooms){
 assert.notEqual(r.move,r.other)
 for(const m of [r.move,r.other]){assert(idea(r.fen,m));assert(describe(r.fen,m))}
 const g=new Chess(r.fen);g.move(r.move);const fen=g.fen(),reply=g.move(r.reply);assert(idea(fen,reply.lan))
}
const bank=realPuzzles.filter(p=>!p.exam),test={id:bank.find(x=>x.rating>660&&x.rating<720).id,kind:'real',ok:true}
assert(adapt([test],bank).target>700);assert(adapt([{...test,ok:false}],bank).target<700)
assert.equal(medals([test,test])[0].n,1)
console.log('200 positions, 400 candidate moves, 200 replies, adaptation and medals OK')
