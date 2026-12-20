import {trend} from '../public/trends13.mjs'
import {films,clips} from '../public/lessons12.mjs'
import {lessons,lessonFen} from '../public/mastery-lessons.mjs'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {chapters} from '../public/insight11.mjs'
import {refs} from '../public/courses13.mjs'
import {statSync} from 'node:fs'
import assert from 'node:assert/strict'
assert.equal(new Set(films.map(x=>x[1]+x[2])).size,103)
assert.equal(new Set(chapters.map(x=>x[6])).size,36)
assert.equal(refs.filter(x=>x[0]==='Usta oyunu').length,6)
for(const f of films)for(const t of f.slice(3))assert(clips.includes(t))
for(const x of lessons){assert(clips.includes(x.question)&&clips.includes(x.explanation));if(lessonFen(x))new Chess(lessonFen(x))}
clips.forEach((s,i)=>assert(statSync('public/tr12/'+i+'.mp3').size>1200))
const now=Date.now(),bank=Array.from({length:24},(_,i)=>({id:String(i),rating:1200})),a=bank.map(({id},i)=>({id,ts:now-i,ok:i%2===0,kind:'real'}))
const test=trend([...a,...a],bank,now)
assert.equal(test.count,24)
assert.equal(test.recent.level,1200)
assert.equal(trend(a.map(x=>({...x,exam:true})),bank).count,0)
assert.equal(trend(a,bank,now+86400000*28).prior.n,24)
console.log(films.length,clips.length,lessons.length,chapters.length,'OK')
