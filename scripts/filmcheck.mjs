import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {films,clips} from '../public/lessons12.mjs'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
for(const [title,fen,line,...words] of films){
 const g=new Chess(fen==='start'?undefined:fen)
 const enemy=g.turn()==='w'?'b':'w'
 assert(!g.isAttacked(g.board().flat().find(x=>x?.type==='k'&&x.color===enemy).square,g.turn()),title)
 assert.equal(line.split(' ').length+1,words.length)
 for(const m of line.split(' '))g.move(m)
 console.log(title,g.history().join(' '))
}
if(process.argv[2])writeFileSync(process.argv[2],JSON.stringify(clips))
