(function(){const C=window.Chess,$=id=>document.getElementById(id),names={K:'şah',Q:'vezir',R:'kale',B:'fil',N:'at',P:'piyon'},glyph={K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞',P:'♟'};
let sf=null,gameId='',gameMode='normal',round=1,tournamentScore=0,tournamentEnded=false,baseTime=0,inc=0,times={w:0,b:0},lastTick=0,result='*';
let b=C.starting(),turn='w',player='w',level=1,selected=null,last=[],highlight=[],flipped=false,over=false,busy=false,worker=null,request=0,history=[],prom=null,reps=new Map();
const title=s=>s==='w'?'Beyaz':'Siyah',decode=m=>[C.idx(m.slice(0,2)),C.idx(m.slice(2,4))];
function say(t){$('feedback').textContent=t}
function position(b){return Object.fromEntries(b.flatMap((p,i)=>p?[[C.coord(i),p]]:[]))}
function clearWorker(){request++;worker?.terminate();worker=null;if(busy&&sf){sf.close();sf=null}busy=false}
function countRep(){const k=C.key(b,turn);reps.set(k,(reps.get(k)||0)+1)}
function rebuildRep(){reps=new Map();for(const h of history){const k=C.key(h.board,h.turn);reps.set(k,(reps.get(k)||0)+1)}countRep()}
function storeGame(){try{const games=JSON.parse((globalThis.skLocal14||localStorage).getItem('sk-games-v4')||'[]');const data={resume19:!baseTime&&gameMode==='normal',adapt19:$('adapt17').value,id:gameId,ts:Date.now(),side:player,level,result,moves:history.map(h=>h.m),mode:gameMode,round:gameMode==='tournament'?round:null};const filtered=games.filter(g=>g.id!==gameId);if(history.length)filtered.unshift(data);(globalThis.skLocal14||localStorage).setItem('sk-games-v4',JSON.stringify(filtered.slice(0,50)))}catch{}}
function endGame(r,message){if(over)return;over=true;$('after15').hidden=!history.length;result=r;say(message);clearWorker();storeGame();if(gameMode==='tournament'&&!tournamentEnded){tournamentEnded=true;const win=player==='w'?'1-0':'0-1';tournamentScore+=r===win?1:r==='1/2-1/2'?.5:0;$('tournament-info').hidden=false;$('tournament-info').textContent='Tur '+round+'/3 • Puan '+tournamentScore+(round===3?' / 3 — Turnuva bitti!':' — Sonraki tur için yeni maç başlat.');$('start').textContent=round===3?'Yeni turnuva':'Sonraki tur'}}
function renderClocks(){const display=x=>{const n=Math.max(0,Math.ceil(x/1000));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};$('clocks').hidden=!baseTime;$('clock-w').textContent=display(times.w);$('clock-b').textContent=display(times.b);$('clock-w').parentElement.classList.toggle('active',turn==='w');$('clock-b').parentElement.classList.toggle('active',turn==='b')}
function tick(){const now=Date.now();if(baseTime&&!over&&lastTick){times[turn]-=now-lastTick;if(times[turn]<=0){times[turn]=0;endGame(turn==='w'?'0-1':'1-0',(turn===player?'Süren doldu.':'Bilgisayarın süresi doldu.'));draw()}}lastTick=now;renderClocks()}
function draw(){const orient=flipped!==(player==='b'),order=Array.from({length:64},(_,i)=>orient?63-i:i),legal=selected===null?[]:C.legal(b,selected);$('board').replaceChildren();
 for(const [view,i] of order.entries()){const sq=document.createElement('button'),p=b[i],pos=C.coord(i);sq.className='sq '+((Math.floor(i/8)+i%8)%2===0?'light':'dark');if(last.includes(i))sq.classList.add('last');if(selected===i)sq.classList.add('sel');if(highlight.includes(i))sq.classList.add('hint');if(legal.includes(i))sq.classList.add(b[i]||p?.toUpperCase()==='P'&&i===b.ep?'capture-target':'target');sq.setAttribute('aria-label',pos+(p?', '+(C.color(p)==='w'?'beyaz ':'siyah ')+names[p.toUpperCase()]:', boş kare')+(legal.includes(i)?', yasal hedef':''));sq.dataset.square=pos;
 if(p){const span=document.createElement('span');span.className='piece '+(C.color(p)==='w'?'white':'black');span.textContent=glyph[p.toUpperCase()];span.setAttribute('aria-hidden','true');sq.append(span)}
 if(view%8===0){const e=document.createElement('span');e.className='rank';e.textContent=pos[1];e.setAttribute('aria-hidden','true');sq.append(e)}if(view>=56){const e=document.createElement('span');e.className='file';e.textContent=pos[0];e.setAttribute('aria-hidden','true');sq.append(e)}sq.onclick=()=>choose(i);$('board').append(sq)}
 $('turn').textContent=title(turn)+'ların sırası';$('turn-dot').className='turn-dot'+(turn==='b'?' black':'');$('status').textContent=over?'Maç bitti':busy?'Bilgisayar düşünüyor':C.check(b,turn)?'Şah çekiliyor!':'Hamle sırası';$('hint').disabled=gameMode==='tournament'||over||busy||turn!==player;$('undo').disabled=history.length===0||gameMode==='tournament';$('history').replaceChildren();if(!history.length)$('history').textContent='Henüz hamle yapılmadı.';else for(const [i,h] of history.entries()){const el=document.createElement('div');el.className='match-item';el.textContent=(Math.floor(i/2)+1)+'. '+title(h.turn)+' · '+h.text;$('history').append(el)}$('history').scrollTop=$('history').scrollHeight;$('analyse-game').disabled=!history.length;renderClocks()}
function finishIf(){const ms=C.fullAll(b,turn);if(!ms.length){endGame(C.check(b,turn)?(turn==='w'?'0-1':'1-0'):'1/2-1/2',C.check(b,turn)?(turn===player?'Şah mat. Bilgisayar kazandı. Yeniden deneyebilirsin!':'Şah mat! Tebrikler, bilgisayarı yendin!'):'Pat! Oyun berabere bitti.');return true}if(C.materialDraw(b)){endGame('1/2-1/2','Mat edecek yeterli taş kalmadı. Berabere!');return true}if(b.half>=100||(reps.get(C.key(b,turn))||0)>=3){endGame('1/2-1/2','Tekrar veya 50 hamle kuralı nedeniyle antrenman berabere bitti.');return true}return false}
function commit(m){tick();if(over)return;const [i,j]=decode(m),p=b[i],castle=p.toUpperCase()==='K'&&Math.abs(j-i)===2,ep=p.toUpperCase()==='P'&&j===b.ep&&!b[j]&&i%8!==j%8;history.push({board:b,turn,m,clock:{...times},text:castle?(j>i?'Kısa rok':'Uzun rok'):names[p.toUpperCase()]+' '+C.coord(i)+(b[j]||ep?' × ':' – ')+C.coord(j)+(m[4]?' = '+names[m[4].toUpperCase()]:'')});b=C.apply(b,m);if(baseTime)times[turn]+=inc;turn=C.enemy(turn);lastTick=Date.now();last=[i,j];selected=null;highlight=[];prom=null;$('promotion').hidden=true;countRep();storeGame();if(!finishIf()){say(turn===player?(C.check(b,turn)?'Şahın tehdit altında! Güvenli hamle yap.':'Sıra sende. Hamleni düşün.'):'Bilgisayar hamlesini düşünüyor.')}draw();if(!over&&turn!==player)bot(false)}
function choose(i){if(over){say('Maç bitti. Yeni maç başlatabilirsin.');return}if(busy||turn!==player)return;if(prom)return;if(b[i]&&C.color(b[i])===player){selected=selected===i?null:i;highlight=[];draw();return}if(selected===null)return;if(!C.legal(b,selected).includes(i)){say('Bu hamle yasal değil. İşaretli kareleri dene.');return}const m=C.coord(selected)+C.coord(i);if(b[selected].toUpperCase()==='P'&&(i<8||i>=56)){prom=m;$('promotion').hidden=false;$('promotions').replaceChildren();for(const t of ['q','r','b','n']){const btn=document.createElement('button');btn.textContent=glyph[t.toUpperCase()];btn.setAttribute('aria-label',names[t.toUpperCase()]+' terfisi');btn.onclick=()=>commit(prom+t);$('promotions').append(btn)}say('Terfi edeceğin taşı seç.');return}commit(m)}
async function bot(hint=false){if(over||busy)return;if(hint&&turn!==player)return;clearWorker();busy=true;const id=++request;draw();if(hint)say('İpucu hesaplanıyor…');else say('Bilgisayar düşünüyor…');
 if(!hint&&history.length<2&&(gameMode==='tournament'||params10.has('bot'))){const first=opening8();if(first){setTimeout(()=>{if(id===request&&!over){busy=false;commit(first)}},420);return}}
 const fallback=()=>{if(id!==request)return;busy=false;const legal=C.fullAll(b,turn);if(!legal.length){finishIf();draw();return}const m=legal.find(x=>b[C.idx(x.slice(2,4))])||legal[0];if(hint){highlight=decode(m);say('İpucu: işaretlenen taşı işaretlenen kareye götür.');draw()}else commit(m)};
 try{if(!sf)sf=new StockfishClient();const evalResult=await sf.evaluate(chessFen(b,turn,Math.floor(history.length/2)+1),{ms:hint?500:level===3?450:level===2?240:120,skill:hint?20:Math.min(20,[0,0,9,20][level]+(gameMode==='tournament'?(round-1)*2:0))});if(id!==request)return;let m=evalResult.move
 if(!hint&&gameMode!=='tournament'&&$('adapt17').value==='yes'){
 const plan=Adapt17.respond(C,history,b,turn)
 let used=plan?.moves.includes(m)
 if(plan&&!used&&evalResult.kind==='cp'&&(!baseTime||times[turn]>5000)){
 const candidate=await sf.evaluate(chessFen(b,turn,Math.floor(history.length/2)+1),{ms:140,skill:20,searchmoves:plan.moves.join(' ')})
 if(id!==request)return
 if(plan.moves.includes(candidate.move)&&Adapt17.acceptable(evalResult,candidate)){m=candidate.move;used=true}
 }
 $('style17').textContent=used?plan.text:''
 }else if(!hint)$('style17').textContent=''
 busy=false;if(m&&C.fullAll(b,turn).includes(m)){$('engine-name').textContent='Stockfish 17.1 Lite';if(hint){highlight=decode(m);say('Stockfish önerisi: '+C.coord(highlight[0])+' → '+C.coord(highlight[1]));draw()}else commit(m);return}throw new Error('Yasal motor hamlesi yok')}catch(err){if(id!==request)return;sf?.close();sf=null;$('engine-name').textContent='Yerel yedek motor';}
 try{worker=new Worker('bot.js');worker.onmessage=e=>{if(id!==request||e.data.request!==id)return;worker.terminate();worker=null;busy=false;const m=e.data.move;if(!m||!C.fullAll(b,turn).includes(m)){fallback();return}if(hint){highlight=decode(m);say('İpucu: '+C.coord(highlight[0])+' karesindeki taşı '+C.coord(highlight[1])+' karesine götürmeyi düşün.');draw()}else commit(m)};worker.onerror=()=>{worker?.terminate();worker=null;fallback()};worker.postMessage({position:position(b),options:{castle:b.castle,ep:b.ep,half:b.half},side:turn,level:hint?3:level,request:id})}catch{fallback()}}
const styles8=['','Merkezci','Gelişimci','Kanat oyuncusu']
function opening8(){
 const legal=C.fullAll(b,turn)
 const style=gameMode==='tournament'?round:level;const target=style===1?['e2e4','d2d4','e7e5','d7d5']:style===2?['g1f3','b1c3','g8f6','b8c6']:['c2c4','c7c5','g2g3','g7g6']
 return target.find(m=>legal.includes(m))
}
function start(){$('style17').textContent='';$('after15').hidden=true;clearWorker();const requested=$('match-mode').value;if(requested==='tournament'&&gameMode==='tournament'&&tournamentEnded&&round<3){round++}else{round=1;tournamentScore=0}gameMode=requested;tournamentEnded=false;result='*';gameId=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);b=C.starting();turn='w';player=$('side').value;if(gameMode==='tournament'&&round%2===0)player=C.enemy(player);level=Number($('level').value);const [bt,it]=($('time-control').value+'+0').split('+').map(Number);baseTime=gameMode==='tournament'&&!bt?600000:bt*1000;inc=it*1000;times={w:baseTime,b:baseTime};lastTick=Date.now();$('tournament-info').hidden=gameMode!=='tournament';$('tournament-info').textContent='Tur '+round+'/3 • '+styles8[round]+' • Puan '+tournamentScore+' • Önce tehdidi gör. Hata yaptıysan bir nefes al ve şu anki konuma bak.';$('start').textContent='Yeni maç başlat';selected=null;last=[];highlight=[];flipped=false;over=false;history=[];prom=null;$('promotion').hidden=true;reps=new Map();countRep();say(player==='w'?'Beyazlarla sen başlıyorsun.':'Bilgisayar beyazlarla başlıyor.');draw();if(turn!==player)bot(false)}
$('start').onclick=()=>{if(history.length&&!over&&!confirm('Yeni bir maç başlatmak istiyor musun?'+(baseTime?' Bu süreli maça geri dönemezsin.':' Şu anki maçın kaydedildi.')))return;start()};$('hint').onclick=()=>bot(true);$('flip').onclick=()=>{flipped=!flipped;draw()};$('undo').onclick=()=>{if(!history.length||gameMode==='tournament')return;$('after15').hidden=true;clearWorker();do{const h=history.pop();b=h.board;turn=h.turn;if(h.clock)times={...h.clock}}while(history.length&&turn!==player);selected=null;last=[];highlight=[];over=false;prom=null;$('promotion').hidden=true;result='*';lastTick=Date.now();storeGame();rebuildRep();say('Hamle geri alındı.');draw();if(turn!==player)bot(false)};$('analyse-game').onclick=()=>{storeGame();location.href='analysis.html?game='+encodeURIComponent(gameId)};setInterval(tick,250);const params10=new URLSearchParams(location.search)
if(params10.get('cup'))$('match-mode').value='tournament'
if(['1','2','3'].includes(params10.get('bot')))$('level').value=params10.get('bot')
if(['300','900'].includes(params10.get('pace')))$('time-control').value=params10.get('pace')==='300'?'300+3':'900+10'
function restore19(id){
 if(!id)return false
 try{
 const game=JSON.parse((globalThis.skLocal14||localStorage).getItem('sk-games-v4')||'[]').find(x=>x.id===id&&x.result==='*'&&x.resume19&&x.mode==='normal')
 if(!game||!game.moves.length||!['w','b'].includes(game.side)||![1,2,3].includes(game.level))return false
 let pos=C.starting(),side='w'
 const past=[]
 for(const m of game.moves){
 if(!C.fullAll(pos,side).includes(m))return false
 const [i,j]=decode(m)
 past.push({board:pos,turn:side,m,text:names[pos[i].toUpperCase()]+' '+C.coord(i)+' → '+C.coord(j)})
 pos=C.apply(pos,m);side=C.enemy(side)
 }
 history=past;b=pos;turn=side;gameId=game.id;last=decode(game.moves.at(-1))
 level=game.level;player=game.side;flipped=false
 $('side').value=player;$('level').value=String(level);$('adapt17').value=game.adapt19==='no'?'no':'yes';$('time-control').value='0'
 rebuildRep();draw()
 if(!finishIf()){say('Maçına kaldığın yerden devam edebilirsin.');if(turn!==player)bot(false)}
 return true
 }catch{return false}
}
if(!restore19(params10.get('resume'))){start();if(params10.has('resume'))say('Kayıt açılamadı. Yeni bir maç hazır.')}
})();
