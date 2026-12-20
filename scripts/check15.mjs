import assert from 'node:assert/strict'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {rooms} from '../public/rooms8.mjs'
import {films} from '../public/lessons12.mjs'
import {motif,outcome,summary15,scan15,replay} from '../public/transfer15.mjs'
for(const [i,type] of [[0,'fork'],[7,'doubleCheck'],[8,'promotion'],[11,'mateIn1']])assert.equal(motif(films[i][1],films[i][2].split(' ')[0]),type)
assert.equal(motif('4k3/8/8/8/4r3/8/8/4R1K1 w - - 0 1','e1e4'),'hangingPiece')
assert.equal(motif('4k3/8/8/3p4/4r3/8/8/4R1K1 w - - 0 1','e1e4'),null)
const x={key:'one',side:'w',start:films[0][1],moves:['c4b2']}
const t=replay(x)[0],best={depth:9,move:'c4d6',kind:'cp',score:260},played={...best,move:'c4b2',score:100}
assert.equal(outcome(t,best,played).status,'miss')
assert.equal(outcome(t,best,{...played,score:250}).status,'other')
assert.equal(outcome(t,best,{...played,score:200}).status,'uncertain')
assert.equal(outcome({...t,actual:best.move},best).status,'hit')
const found=await scan15(x,{evaluate:async(f,o)=>o.searchmoves?played:best},()=>{},()=>true)
assert.equal(found.n,1)
assert.equal(found.events[0].status,'miss')
const rows=summary15([found,found],[{id:'p',kind:'real',ok:false,ts:1},{id:'p',kind:'real',ok:true,ts:2}],[{id:'p',themes:['fork']}]).find(x=>x.type==='fork')
assert.equal(rows.ok,0);assert.equal(rows.n,1);assert.equal(rows.repeated,false)
for(const x of rooms){const g=new Chess(x.fen);g.move(x.move);g.move(x.reply)}
console.log('Five motifs, alternatives, first attempts, 200 replies OK')
import {flags15,error15} from '../public/transfer15.mjs'
assert.equal(error15(films[11][1],'a1a2','a1a8'),'checks')
assert.equal(flags15([{id:'a',key:'pat'},{id:'a',key:'pat'}]).length,0)
assert.equal(flags15([{id:'a',key:'pat'},{id:'b',key:'pat'}])[0].n,2)
