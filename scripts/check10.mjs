import assert from 'node:assert/strict'
import {program,daily,stats,localDay} from '../public/path10.mjs'
import {readiness} from '../public/coach6-store.mjs'
import {curriculum} from '../public/coach6-data.mjs'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const day=86400000,t=Date.now(),rows=Array.from({length:12},(_,i)=>({kind:'real',id:String(i),ok:true,group:'tactic',band:0,ts:t}))
const state={attempts:rows,theory:[{score:3}],exams:[]}
assert(!readiness(state,curriculum[0]).eligible)
rows.push(...rows.slice(0,2).map(x=>({...x,ts:t+day})))
assert(readiness(state,curriculum[0]).eligible)
assert.equal(daily([...rows,{kind:'deviation',id:'dev9',ts:t}]).length,13)
assert.equal(stats(rows).find(x=>x.k==='tactic').n,12)
const all=program('2026-01-31',t,rows,[]).flatMap(x=>x.weeks)
assert.equal(all.length,48)
for(let i=1;i<all.length;i++)assert.equal(all[i].from,all[i-1].to)
const map=new Map(),window={}
vm.runInNewContext(readFileSync('public/srs-v5.js','utf-8'),{window,localStorage:{getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)}})
const S=window.SKReview
for(const [i,j] of [[0,1],[.4,1],[1,3],[3,7],[7,14],[14,30]])assert.equal(S.update('real','p','a',true,t+i*day).due,t+j*day)
assert.equal(S.update('real','p','a',false,t+31*day).due,t+31*day+600000)
console.log('Readiness, review schedule, skill metrics, goal count and 48 weekly targets OK')
