import assert from 'node:assert/strict'
import {compress,unpack,snapshot,restore} from '../public/family18.mjs'
import {tales,focusTask,week18,blindLine,closeMove} from '../public/education18.mjs'
import {realPuzzles} from '../public/real-puzzles.mjs'
import {films} from '../public/lessons12.mjs'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
const f={active:'main',list:[{id:'main',name:'A'},{id:'abc',name:'B'}]}
const m=new Map([['sk-coach6-v1','{}'],['student14:abc:sk-games-v4','[]'],['sk-srs-v5','{}'],['student14:abc:sk-measure12','{}'],['sk-sync7','on'],['private','x']])
const store={get length(){return m.size},key:i=>[...m.keys()][i],getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}
const s=snapshot(f,store),data=await compress(s)
assert.deepEqual(await unpack(data),s)
assert.deepEqual(s.profiles.map(p=>p.entries.length),[2,2])
const orig=new Map(m)
assert.throws(()=>restore(s,f,{...store,setItem(k,v){if(k.endsWith('sk-measure12'))throw Error();m.set(k,v)}}))
assert.deepEqual(m,orig)
restore(s,f,store)
assert.equal(JSON.parse(m.get('sk-family14')).list.length,4)
for(const [i,title,...lines] of tales){
 const [,fen,moves]=films[i],g=new Chess(fen==='start'?undefined:fen)
 assert.equal(lines.length,moves.split(' ').length+1)
 for(const u of moves.split(' '))g.move(u)
}
const now=Date.now(),a={ts:now,id:'foo',kind:'real',ok:false,group:'mate'}
assert.equal(week18([a,{...a,ok:true}],now).ok,0)
const state={attempts:[],matches:[{topic:'tactic',score:0,ts:now-500},{topic:'mate',score:1,ts:now-600}]}
const r=focusTask(state,realPuzzles,new Set(),800,now)
assert.equal(r.goal,3);assert.equal(r.topic,'tactic');assert(r.next)
assert.notEqual(focusTask(state,realPuzzles,new Set([r.next]),800,now).next,r.next)
for(let d=1;d<=4;d++)for(const p of realPuzzles.filter(p=>!p.exam&&p.line.length>=2*d-1).slice(0,25))assert.equal(blindLine(p,d).length,2*d-1)
const cp=score=>({kind:'cp',score,depth:10,move:'a2a4'})
assert.equal(closeMove(cp(65),cp(30),'a2a4'),'near')
assert.equal(closeMove(cp(65),cp(29),'a2a4'),'different')
assert.equal(closeMove(cp(65),{...cp(30),depth:7},'a2a4'),'unknown')
const port=22000+Math.floor(Math.random()*15000)
const child=spawn(process.execPath,['scripts/standalone18.mjs'],{env:{PATH:process.env.PATH,PORT:String(port),DB_PATH:':memory:'}})
try{
 const [chunk]=await once(child.stdout,'data'),base=String(chunk).trim()
 const endpoint=base+'/api/family'
 const put=origin=>fetch(endpoint,{method:'PUT',headers:{origin,'content-type':'application/json'},body:JSON.stringify({revision:0,data})})
 assert.equal((await fetch(base)).status,200)
 assert.equal((await put('https://example.org')).status,403)
 assert.equal((await put(base)).status,200)
 assert.equal((await put(base)).status,409)
 assert.deepEqual(await unpack((await (await fetch(endpoint)).json()).data),s)
}finally{child.kill()}
console.log('Backup, restore, standalone, conflict, stories, focus, 100 lines, alternatives and weekly counts OK')
const {readFileSync}=await import('node:fs')
const {stripTypeScriptTypes}=await import('node:module')
const {DatabaseSync}=await import('node:sqlite')
const sql=new DatabaseSync(':memory:')
sql.exec(readFileSync('drizzle/0000_progress.sql','utf8'))
globalThis.testD1={DB:{prepare:q=>({bind:(...args)=>({first:()=>sql.prepare(q).get(...args),run:()=>({meta:sql.prepare(q).run(...args)})})})}}
const code=stripTypeScriptTypes(readFileSync('app/api/family/route.ts','utf8').replace("import {env} from 'cloudflare:workers'","const env=globalThis.testD1"))
const route=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))
const req=(who,revision=0)=>new Request('https://local.test/api/family',{method:'PUT',headers:{'oai-authenticated-user-id':who,'sec-fetch-site':'same-origin','content-type':'application/json'},body:JSON.stringify({revision,data})})
assert.equal((await route.GET(new Request('https://local.test'))).status,401)
assert.equal((await route.PUT(req('test-one'))).status,200)
assert.equal((await route.PUT(req('test-one'))).status,409)
assert.equal((await route.PUT(req('test-one',1))).status,200)
assert.deepEqual(await (await route.GET(req('test-two'))).json(),{revision:0})
assert.deepEqual(await unpack((await (await route.GET(req('test-one'))).json()).data),s)
sql.close()
console.log('Account isolation, hosted API and conflict handling OK')
