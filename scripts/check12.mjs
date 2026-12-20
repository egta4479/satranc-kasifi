import './filmcheck.mjs'
import {agreement,pairs12} from '../public/study12.mjs'
import {clips} from '../public/lessons12.mjs'
import {chapters} from '../public/insight11.mjs'
import {realPuzzles} from '../public/real-puzzles.mjs'
import {readFileSync,statSync} from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const self={}
vm.runInNewContext(readFileSync('public/pack12.js','utf8'),{self})
assert.equal(chapters.length,36)
assert.equal(new Set(chapters.flatMap(x=>x.slice(4,6))).size,72)
for(let i=0;i<clips.length;i++)assert(self.manifest12.includes('tr12/'+i+'.mp3'))
for(const p of self.manifest12)assert(statSync('public/'+p).size>0)
assert.equal(agreement([{a:0,b:0},{a:1,b:1}]).kappa,1)
assert.equal(agreement([{a:1,b:0},{a:0,b:1}]).kappa,-1)
assert.equal(agreement([{a:0,b:0}]).kappa,null)
for(const rating of [450,700,1250,1800,2700]){
 const all=pairs12(realPuzzles,[],rating)
 assert.equal(new Set(all.flat()).size,18)
 for(let j=0;j<6;j++){
 const set=all.map(row=>realPuzzles.find(p=>p.id===row[j]))
 assert.equal(new Set(set.map(p=>p.group+':'+p.line.length)).size,1)
 assert(set.every(p=>!p.exam))
 }
}
global.window={};global.Audio=class{}
const {spoken}=await import('../public/voice12.mjs')
console.log(spoken('Nxf7+ Qd8# e4 O-O-O O-O'))
assert.equal(spoken('Nf3'),'at fe üç karesine gidiyor')
assert.equal(spoken('Nxf7+'),'at fe yedi karesindeki taşı alıyor. Şah!')
assert.equal(spoken('e4 karesinden'),'e dört karesinden')
console.log('OK',clips.length,'clips,',self.manifest12.length,'offline assets')
