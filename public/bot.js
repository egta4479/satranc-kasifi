importScripts('engine.js');
const C=self.Chess||self.window?.Chess,values={P:100,N:320,B:330,R:500,Q:900,K:0};
let deadline=0;const abort={};
function boardScore(b,s){let v=0,material=0;for(let i=0;i<64;i++){const p=b[i];if(!p)continue;const t=p.toUpperCase();if(t!=='K')material+=values[t]}
 for(let i=0;i<64;i++){const p=b[i];if(!p)continue;const t=p.toUpperCase(),side=C.color(p),x=i%8,y=i>>3,advance=side==='w'?6-y:y-1,center=3.5-Math.max(Math.abs(x-3.5),Math.abs(y-3.5));let bonus=0;if(t==='P')bonus=advance*9+center*5;if(t==='N'||t==='B')bonus=center*17;if(t==='R')bonus=center*5;if(t==='Q')bonus=center*3;if(t==='K')bonus=material<1700?center*12:((side==='w'?y===7:y===0)?18:0)+(x===6||x===2?18:0);v+=(side===s?1:-1)*(values[t]+bonus)}
 return v
}
function priority(b,m){const i=C.idx(m.slice(0,2)),j=C.idx(m.slice(2,4));return (b[j]?10*values[b[j].toUpperCase()]-values[b[i].toUpperCase()]:0)+(m[4]?values[m[4].toUpperCase()]:0)}
function ordered(b,s){return C.fullAll(b,s).sort((a,c)=>priority(b,c)-priority(b,a))}
function search(b,turn,root,depth,alpha,beta,ply){if(Date.now()>deadline)throw abort;const legal=ordered(b,turn);if(!legal.length)return C.check(b,turn)?(turn===root?-100000+ply:100000-ply):0;if(C.materialDraw(b)||b.half>=100)return 0;if(depth===0)return boardScore(b,root);
 const max=turn===root;let best=max?-Infinity:Infinity;for(const m of legal){const v=search(C.apply(b,m),C.enemy(turn),root,depth-1,alpha,beta,ply+1);best=max?Math.max(best,v):Math.min(best,v);if(max)alpha=Math.max(alpha,best);else beta=Math.min(beta,best);if(beta<=alpha)break}return best}
self.onmessage=e=>{const {position,options,side,level,request}=e.data,b=C.board(position,options),legal=ordered(b,side);if(!legal.length){self.postMessage({request,move:null});return}deadline=Date.now()+(level===3?1800:level===2?850:400);let ranked=legal.map(m=>({m,v:boardScore(C.apply(b,m),side)})).sort((a,b)=>b.v-a.v),maxDepth=level===3?3:level===2?2:1;
 for(let d=1;d<=maxDepth;d++){try{const scores=[];let best=-Infinity;for(const {m} of ranked){const n=C.apply(b,m),v=search(n,C.enemy(side),side,d-1,-Infinity,Infinity,1);scores.push({m,v});best=Math.max(v,best)}ranked=scores.sort((a,b)=>b.v-a.v)}catch(err){break}}
 const top=level===1?ranked.filter(x=>x.v>=ranked[0].v-80).slice(0,5):ranked.slice(0,1);self.postMessage({request,move:top[Math.floor(Math.random()*top.length)].m})};
