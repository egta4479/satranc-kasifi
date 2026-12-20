import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {Chess} from '../public/vendor/chessjs/chess.mjs';
import {realPuzzles} from '../public/real-puzzles.mjs';
import {lessons,lessonFen} from '../public/mastery-lessons.mjs';
const count=fen=>fen.split(' ')[0].replace(/[^a-zA-Z]/g,'').length;
const candidates=[],seen=new Set();function add(p){if(!p.fen||count(p.fen)>7||count(p.fen)<3||p.fen.split(' ')[2]!=='-')return;const key=p.fen.split(' ').slice(0,4).join(' ');if(seen.has(key))return;try{const g=new Chess(p.fen);if(!g.moves().length)return;seen.add(key);candidates.push(p)}catch{}}
for(const l of lessons.filter(x=>x.group==='final'))add({id:'tb-'+l.id,name:l.name,fen:lessonFen(l),source:l.source||'',group:'lesson'});
const pool=realPuzzles.filter(x=>!x.exam&&count(x.fen)<=7&&x.themes.includes('endgame'));
const groups=['pawnEndgame','rookEndgame','bishopEndgame','knightEndgame','queenEndgame','defensiveMove','zugzwang','promotion'];
for(let i=0;i<12;i++)for(const k of groups){const matches=pool.filter(x=>x.themes.includes(k));const p=matches[i];if(p)add({id:'tb-'+p.id,name:k,fen:p.fen,source:p.url,group:k})}
for(const p of pool)add({id:'tb-'+p.id,name:p.group,fen:p.fen,source:p.url,group:'endgame'});
const out=[],valid=['win','draw','loss','cursed-win','blessed-loss'];
for(const p of candidates){if(out.length===60)break;try{const url='https://tablebase.lichess.ovh/standard?fen='+encodeURIComponent(p.fen),data=JSON.parse(execFileSync('curl',['-fLsS','--max-time','12',url],{encoding:'utf8',maxBuffer:1024*1024}));if(!valid.includes(data.category)||!Array.isArray(data.moves)||!data.moves.length)continue;const g=new Chess(p.fen),moves=g.moves({verbose:true}),uci=m=>m.from+m.to+(m.promotion||'');const stored=data.moves.filter(m=>valid.includes(m.category)&&moves.some(x=>uci(x)===m.uci)).map(m=>({uci:m.uci,san:m.san,category:m.category,dtz:m.precise_dtz??m.dtz??null}));if(stored.length!==moves.length)continue;out.push({...p,category:data.category,dtz:data.precise_dtz??data.dtz??null,dtm:data.dtm??null,moves:stored,pieces:count(p.fen)});if(out.length%10===0)console.log('Tablebase ',out.length);fs.writeFileSync('public/tablebase-v6.mjs','// Lichess Syzygy tablebase API snapshots, board positions and WDL outcomes.\nexport const tablebaseCases='+JSON.stringify(out)+';\n');await new Promise(r=>setTimeout(r,90))}catch(e){console.log('Tablebase unavailable',p.id,String(e.message).slice(0,80));await new Promise(r=>setTimeout(r,300))}}
console.log('Tablebase total',out.length);if(out.length<20)process.exit(1)
