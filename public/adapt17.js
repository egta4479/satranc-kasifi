;(function(root){
function respond(C,history,b,turn){
 const side=C.enemy(turn),recent=history.filter(x=>x.turn===side).slice(-5)
 if(recent.length<3)return
 const n=recent.map(({board,m})=>{
 const i=C.idx(m.slice(0,2)),j=C.idx(m.slice(2,4)),next=C.apply(board,m)
 return {attack:C.check(next,turn)||!!board[j]||(side==='w'?j<24:j>=40),wing:j%8<2||j%8>5,center:['d4','d5','e4','e5'].includes(m.slice(2,4))}
 })
 const mode=n.filter(x=>x.attack).length>=2?'shield':n.filter(x=>x.wing).length>=2?'center':n.some(x=>x.center)?'pressure':'develop'
 const center=['d4','d5','e4','e5'].map(C.idx)
 const rank=C.fullAll(b,turn).map(m=>{
 const i=C.idx(m.slice(0,2)),j=C.idx(m.slice(2,4)),p=b[i].toUpperCase(),next=C.apply(b,m)
 const control=center.filter(k=>C.pseudo(next,j,true).includes(k))
 const castle=p==='K'&&Math.abs(i-j)===2
 const guarding=next.filter((v,k)=>v&&C.color(v)===turn&&C.attacked(b,k,side)&&C.pseudo(next,j,true).includes(k)).length
 const priority=mode==='shield'?guarding*3+Number(castle)*4+Number(!!b[j])*2:mode==='center'?Number(center.includes(j))*4+control.length:mode==='pressure'?control.filter(k=>b[k]&&C.color(b[k])===side).length*3+Number(center.includes(j)&&!!b[j])*4:Number('NB'.includes(p)&&[0,7].includes(i>>3))*3+Number(castle)*3+control.length
 return {m,priority}
 }).filter(x=>x.priority>0).sort((a,b)=>b.priority-a.priority)
 if(!rank.length)return
 return {mode,moves:rank.slice(0,6).map(x=>x.m),text:{shield:'Saldırılarına karşı taşlarını korumaya çalışıyor.',center:'Kanatta oynadığın için merkeze yöneliyor.',pressure:'Merkezdeki taşlarına baskı kuruyor.',develop:'Taşlarını geliştirip merkezde yer arıyor.'}[mode]}
}
function acceptable(a,b){
 return !!(a.depth&&b.depth&&a.kind==='cp'&&b.kind==='cp'&&b.score>=a.score-40)
}
root.Adapt17={respond,acceptable}
})(typeof window==='undefined'?globalThis:window)
