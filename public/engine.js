(function(root){
const files='abcdefgh', coord=i=>files[i%8]+(8-Math.floor(i/8)), idx=s=>files.indexOf(s[0])+(8-Number(s[1]))*8;
const color=p=>p===p?.toUpperCase()?'w':'b', enemy=s=>s==='w'?'b':'w';
function board(pieces,opts={}){const b=Array(64).fill(null);for(const [s,p] of Object.entries(pieces))b[idx(s)]=p;b.castle=opts.castle||'';b.ep=typeof opts.ep==='string'?idx(opts.ep):Number.isInteger(opts.ep)?opts.ep:-1;b.half=opts.half||0;return b}
const dirs={B:[[1,1],[-1,1],[1,-1],[-1,-1]],R:[[1,0],[-1,0],[0,1],[0,-1]],N:[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]};dirs.Q=[...dirs.B,...dirs.R];dirs.K=dirs.Q;
function pseudo(b,i,attack=false){const p=b[i];if(!p)return [];const side=color(p),t=p.toUpperCase(),x=i%8,y=Math.floor(i/8),out=[];const valid=(a,c)=>a>=0&&a<8&&c>=0&&c<8;
if(t==='P'){let dy=side==='w'?-1:1;for (const dx of [-1,1]){let a=x+dx,c=y+dy;if(valid(a,c)){const j=c*8+a,v=y*8+a;if(attack||(b[j]&&color(b[j])!==side)||(!b[j]&&j===b.ep&&b[v]===(side==='w'?'p':'P')))out.push(j)}}if(!attack&&valid(x,y+dy)&&!b[(y+dy)*8+x]){out.push((y+dy)*8+x);if(y===(side==='w'?6:1)&&!b[(y+dy*2)*8+x])out.push((y+dy*2)*8+x)}return out}
for(const [dx,dy] of dirs[t]||[]){for(let step=1;step<=(t==='N'||t==='K'?1:7);step++){let a=x+dx*step,c=y+dy*step;if(!valid(a,c))break;const j=c*8+a,q=b[j];if(!q||attack||color(q)!==side)out.push(j);if(q)break}}
if(t==='K'&&!attack&&b.castle&&i===(side==='w'?60:4)&&!attacked(b,i,enemy(side))){
 const rook=side==='w'?'R':'r',ks=side==='w'?'K':'k',qs=side==='w'?'Q':'q';
 if(b.castle.includes(ks)&&b[i+3]===rook&&!b[i+1]&&!b[i+2]&&!attacked(b,i+1,enemy(side))&&!attacked(b,i+2,enemy(side)))out.push(i+2);
 if(b.castle.includes(qs)&&b[i-4]===rook&&!b[i-1]&&!b[i-2]&&!b[i-3]&&!attacked(b,i-1,enemy(side))&&!attacked(b,i-2,enemy(side)))out.push(i-2)
}
return out}
function attacked(b,i,by){return b.some((p,j)=>p&&color(p)===by&&pseudo(b,j,true).includes(i))}
function check(b,side){const k=b.indexOf(side==='w'?'K':'k');return k<0||attacked(b,k,enemy(side))}
function move(b,i,j,prom='Q'){const n=b.slice(),p=n[i],target=n[j];n.castle=b.castle||'';n.ep=-1;n.half=p?.toUpperCase()==='P'||target?0:(b.half||0)+1;n[j]=p;n[i]=null;
 if(p?.toUpperCase()==='P'){if(j===b.ep&&!target&&i%8!==j%8)n[(i>>3)*8+j%8]=null;if(Math.abs(j-i)===16)n.ep=(i+j)/2;if(j<8||j>=56){const t='QRBN'.includes(prom.toUpperCase())?prom.toUpperCase():'Q';n[j]=color(p)==='w'?t:t.toLowerCase()}}
 if(p?.toUpperCase()==='K'){n.castle=n.castle.replace(color(p)==='w'?/[KQ]/g:/[kq]/g,'');if(Math.abs(j-i)===2){const [r,k]=j>i?[i+3,i+1]:[i-4,i-1];n[k]=n[r];n[r]=null}}
 for(const [square,right] of [[0,'q'],[7,'k'],[56,'Q'],[63,'K']])if(i===square||j===square)n.castle=n.castle.replace(right,'');
 return n}
function legal(b,i){const p=b[i];return p?pseudo(b,i).filter(j=>b[j]?.toUpperCase()!=='K'&&!check(move(b,i,j),color(p))):[]}
function mate(b,side){return check(b,side)&&!b.some((p,i)=>p&&color(p)===side&&legal(b,i).length)}
function all(b,side){return b.flatMap((p,i)=>p&&color(p)===side?legal(b,i).map(j=>coord(i)+coord(j)):[])}
function fullAll(b,side){return all(b,side).flatMap(m=>{const i=idx(m.slice(0,2)),j=idx(m.slice(2));return b[i]?.toUpperCase()==='P'&&(j<8||j>=56)?['q','r','b','n'].map(t=>m+t):[m]})}
function apply(b,m){return move(b,idx(m.slice(0,2)),idx(m.slice(2,4)),m[4]||'q')}
function starting(){return board(Object.fromEntries([...Array(8)].flatMap((_,i)=>[[files[i]+'8','rnbqkbnr'[i]],[files[i]+'7','p'],[files[i]+'2','P'],[files[i]+'1','RNBQKBNR'[i]]])),{castle:'KQkq'})}
function materialDraw(b){const p=b.filter(x=>x&&x.toUpperCase()!=='K');if(p.length===0)return true;if(p.length===1&&['B','N'].includes(p[0].toUpperCase()))return true;if(p.every(x=>x.toUpperCase()==='B')){const colors=b.flatMap((x,i)=>x?.toUpperCase()==='B'?[(i%8+(i>>3))%2]:[]);return colors.every(x=>x===colors[0])}return false}
function key(b,s){return b.map(x=>x||'.').join('')+s+(b.castle||'')+':'+(b.ep??-1)}
root.Chess={board,coord,idx,color,enemy,pseudo,attacked,check,move,legal,mate,all,fullAll,apply,starting,materialDraw,key};
})(typeof module==='object'?module.exports:(typeof window==='object'?window:self));
