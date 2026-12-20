import {archive} from '../public/mastery-archive.mjs'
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
for(const a of archive){
 const g=new Chess(),hist=a.san.split(' '),choices=[]
 for(let j=0;j<Math.min(hist.length-1,48);j++){
 const fen=g.fen(),check=g.inCheck(),m=g.move(hist[j])
 if(j>=8&&!check&&!m.captured&&!m.san.includes('+')&&!seen.has(fen.split(' ').slice(0,4).join(' ')))choices.push({j,fen,move:m.lan,reply:hist[j+1]})
 }
 const pick=choices[Math.floor(choices.length*.55)]||{j:8,fen:g.history({verbose:true})[8].before,move:g.history({verbose:true})[8].lan,reply:hist[9]}
 seen.add(pick.fen.split(' ').slice(0,4).join(' '))
 const alt=new Chess(pick.fen).moves({verbose:true}).map(m=>m.lan).filter(m=>m!==pick.move)
 send('position fen '+pick.fen)
 const other=await ask('go depth 10 searchmoves '+alt.join(' '))
 if(!alt.includes(other))throw Error(a.id)
 rooms.push({...pick,name:a.name+' · '+a.year,id:a.id,other})
 if(rooms.length%25===0)console.log(rooms.length)
}
writeFileSync('public/rooms8.mjs','export const rooms='+JSON.stringify(rooms))
console.log(seen.size);send('quit')
