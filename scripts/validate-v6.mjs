import {Chess} from '../public/vendor/chessjs/chess.mjs';
import {realPuzzles} from '../public/real-puzzles.mjs';
import {tablebaseCases} from '../public/tablebase-v6.mjs';
import {repertoire} from '../public/mastery-archive.mjs';
import {curriculum} from '../public/coach6-data.mjs';
const assert=(yes,msg)=>{if(!yes)throw Error(msg)},toUci=m=>m.from+m.to+(m.promotion||''),play=(g,m)=>g.move({from:m.slice(0,2),to:m.slice(2,4),...(m[4]?{promotion:m[4]}:{})}),seen=new Set();
const counts=Array.from({length:6},()=>({practice:0,exam:0}));let plies=0;
for(const p of realPuzzles){const k=p.fen.split(' ').slice(0,4).join(' ');assert(!seen.has(k),'Repeated board '+p.id);seen.add(k);counts[p.band][p.exam?'exam':'practice']++;const g=new Chess(p.fen);assert(p.line.length%2===1,p.id+' parity');for(const m of p.line){play(g,m);plies++}if(p.themes.includes('mate'))assert(g.isCheckmate(),p.id+' mate not reached')}
assert(realPuzzles.length===6000,'pool size');assert(counts.every(c=>c.practice===900&&c.exam===100),'separation');let tbMoves=0;
for(const t of tablebaseCases){const g=new Chess(t.fen),legal=g.moves({verbose:true}).map(toUci);assert(t.pieces<=7&&t.pieces>=3,t.id+' piece count');assert(legal.length===t.moves.length&&legal.every(m=>t.moves.some(v=>v.uci===m)),t.id+' legal moves');const v=c=>c==='win'?1:c==='loss'?-1:0;assert(Math.max(...t.moves.map(m=>-v(m.category)))===v(t.category),t.id+' WDL consistency');tbMoves+=legal.length}
for(const r of repertoire){const g=new Chess();for(const m of r.san.split(/\s+/))g.move(m)}
assert(curriculum.length===6&&curriculum.every(c=>c.quiz.length===3&&c.quiz.every(q=>q.correct>=0&&q.correct<q.answers.length)),'curriculum');console.log(JSON.stringify({real:realPuzzles.length,positions:seen.size,plies,counts,tablebase:tablebaseCases.length,tbMoves,tablebaseDraws:tablebaseCases.filter(t=>t.category==='draw').length,repertoire:repertoire.length,curriculum:curriculum.length},null,2))
