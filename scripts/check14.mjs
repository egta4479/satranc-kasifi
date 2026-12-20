import {plan14,feedback14,explainReply} from '../public/guide14.mjs'
import {films} from '../public/lessons12.mjs'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {randomUUID} from 'node:crypto'
const map=new Map([['sk-coach6-v1','old']]),localStorage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)}
function start(){const window={localStorage,addEventListener(){}}
vm.runInNewContext(readFileSync('public/profiles14.js','utf8'),{window,localStorage,crypto:{randomUUID},location:{replace(){},reload(){}}});return window}
const a=start();assert.equal(a.skLocal14.getItem('sk-coach6-v1'),'old');a.family14.choose(null,'Deniz')
const b=start();assert.equal(b.skLocal14.getItem('sk-coach6-v1'),undefined);b.skLocal14.setItem('sk-coach6-v1','new');assert.throws(()=>b.family14.choose(null,'DENİZ'))
b.family14.choose('main');assert.equal(start().skLocal14.getItem('sk-coach6-v1'),'old')
assert.equal(b.skLocal14.getItem('sk-coach6-v1'),'new')
const data=Array.from({length:5},(_,id)=>({id,ts:Date.now(),ok:false,kind:'real',group:'tactic'}))
assert(plan14(data,films,{}).rest);assert.equal(plan14(data,films,{}).lesson,0)
assert(plan14(data.map(x=>({...x,ok:true})),films,{}).delta>0)
assert(!plan14([],films,{}).drill);assert(plan14([],films,{},'hard').drill)
for(const [title,f,line] of films){
 const g=new Chess(f==='start'?undefined:f)
 for(const u of line.split(' ')){
 const alt=g.moves({verbose:true}).find(m=>m.lan!==u)
 if(alt){
 assert(feedback14(g.fen(),alt.lan,u).length>10)
 const next=new Chess(alt.after),reply=next.moves()[0]
 if(reply)assert(explainReply(g.fen(),alt.lan,reply))
 }
 g.move(u)
 }
}
console.log('Profiles, preferences, pacing, explanations for 103 lessons OK')
