import {repertoire} from '../public/mastery-archive.mjs'
import {Chess} from '../public/vendor/chessjs/chess.mjs'
import {spawn} from 'node:child_process'
import {createInterface} from 'node:readline'
import {writeFileSync} from 'node:fs'
const sf=spawn(process.execPath,['public/vendor/stockfish/stockfish-17.1-lite-single-03e3232.js'],{stdio:['pipe','pipe','inherit']})
const send=s=>sf.stdin.write(s+'\n')
let ready
const rl=createInterface({input:sf.stdout})
const rooms=[],seen=new Set()
rl.on('line',s=>{if(s==='readyok'||s.startsWith('bestmove '))ready(s.split(' ')[1])})
const ask=s=>new Promise(r=>{ready=r;send(s)})
send('uci');await ask('isready')
const key=g=>g.fen().split(' ').slice(0,4).join(' ')
const data=repertoire.map(a=>{const g=new Chess();return {...a,path:a.san.split(/\s+/).map(s=>{g.move(s);seen.add(key(g));return g.fen()})}})
for(const family of new Set(data.map(a=>a.family)))for(const side of ['w','b']){
 let count=0
 outer:for(let i=10;i>=2;i--)for(const a of data.filter(a=>a.family===family&&a.path[i+1])){
 const g=new Chess(a.path[i]);if(g.turn()===side||rooms.some(x=>x.before===g.fen()))continue
 const allowed=g.moves({verbose:true}).filter(m=>!seen.has(key(new Chess(m.after)))).map(m=>m.lan)
 if(!allowed.length)continue
 send('position fen '+g.fen());const last=await ask('go depth 9 searchmoves '+allowed.join(' '))
 if(!allowed.includes(last))continue
 const move=g.move(last)
 seen.add(key(g));rooms.push({id:'dev9-'+rooms.length,family,side,before:a.path[i],last,fen:g.fen(),history:a.san.split(/\s+/).slice(0,i+1).join(' ')+' '+move.san})
 if(++count===4)break outer
}}
send('quit');console.log(rooms.length);writeFileSync('public/book9.mjs','export const deviations='+JSON.stringify(rooms))
