import assert from 'node:assert/strict'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {plans,retained,equivalent,day,period} from '../public/training7.mjs'
for(const [name,seq,...opts] of plans){const g=new Chess();for(const m of seq.split(' '))g.move(m);for(const o of opts)new Chess(g.fen()).move(o.split('|')[0])}
const data=[0,7,20,30,90].map((d,i)=>({ts:d*day,kind:'real',id:'p',ok:i!==1}))
assert.deepEqual(retained(data,100*day).map(x=>x.correct),[0,1,1])
assert.deepEqual(retained(data.slice(0,1),31*day).map(x=>x.pending.length),[0,1,0])
assert.equal(period(data,91*day,7).total,1)
const v=score=>({depth:15,kind:'cp',score})
assert(equivalent(v(90),v(80)));assert(!equivalent(v(90),v(30)))
const store=new Map()
globalThis.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}
globalThis.window=new EventTarget()
const {getState,mergeV6}=await import('../public/coach6-store.mjs')
const sample={version:1,attempts:[{id:'p',kind:'real',id2:'r',ok:true,ts:123}],matches:[{id:'game',ts:124,color:'b',score:1,moves:''}]}
mergeV6(sample);mergeV6(sample);assert.equal(getState().matches.length,1);assert.equal(getState().attempts.length,1)
console.log('7.0 OK')
