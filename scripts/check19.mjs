import assert from 'node:assert/strict'
import {valid19,matches19,section19,cell19} from '../public/ease19.mjs'
import {realPuzzles} from '../public/real-puzzles.mjs'
import {films} from '../public/lessons12.mjs'
import {tales} from '../public/education18.mjs'
const ts=Date.now(),bank=new Map(realPuzzles.map(p=>[p.id,p]))
const ok=x=>valid19({ts,...x},bank,films,tales,ts)
assert(matches19('Açılışlar','ACILIS'))
assert(matches19('Zihin tahtası','tahtasi zihin'))
assert(!matches19('Hafıza','kale'))
assert.equal(section19('films:usta'),'Dersler')
assert.equal(section19('predict'),'Maçlar')
for(let i=0;i<64;i++){
 assert.equal(cell19(i,'ArrowUp'),i>=8?i-8:i)
 assert.equal(cell19(i,'ArrowRight'),i%8===7?i:i+1)
}
assert(ok({kind:'film',id:0,step:2}))
assert(!ok({kind:'film',id:0,step:3,trial:true}))
assert(!ok({kind:'film',id:0,step:1,ts:ts-8*86400000}))
for(let j=0;j<tales.length;j++)assert(ok({kind:'tale',id:j,step:1}))
for(const p of realPuzzles.slice(0,200))assert.equal(ok({kind:'real',id:p.id,step:0}),!p.exam)
console.log('Search, filtering, keyboard, 200 training entries, protected exams and lesson resume OK')
