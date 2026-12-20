import {valid19,matches19,section19,cell19} from './ease19.mjs'
import {remote,saveFamily,unpack,restore} from './family18.mjs'
import {focusMatch,focusTask,tales,week18,blindLine,closeMove} from './education18.mjs'
import {frames17,lessons17} from './lesson17.mjs'
import {planReview,challenge,paths16,skills16,scenes} from './course16.mjs'
import {scan15,summary15,tactics,error15,flags15,warnings15} from './transfer15.mjs'
import {story15} from './story15.mjs'
import {plan14,feedback14,explainReply} from './guide14.mjs'
import {studio14} from './studio14.mjs'
import {reviewForm} from './review13.mjs'
import {refs} from './courses13.mjs'
import {trend} from './trends13.mjs'
import {films,sayings} from './lessons12.mjs'
import {narrate,quiet,voiceOptions} from './voice12.mjs'
import {agreement,pairs12} from './study12.mjs'
import {chapters,endResult,sample,openingsIndex,inspectGame,summarize} from './insight11.mjs'
import {stats,names,daily,eligible,localDay,topicsDue,program} from './path10.mjs'
import {rooms} from './rooms8.mjs'
import {names8,describe,idea,adapt,medals} from './mentor8.mjs'
import {plans,day,retained,equivalent,period} from './training7.mjs';
import {Chess} from './vendor/chessjs/chess.mjs';
import {realPuzzles} from './real-puzzles.mjs';
import {tablebaseCases as oldCases} from './tablebase-v6.mjs';
import {extraFinals} from './finals9.mjs'
import {lessons,lessonFen} from './mastery-lessons.mjs'
import {deviations} from './book9.mjs'
const tablebaseCases=[...oldCases,...extraFinals]
import {repertoire} from './mastery-archive.mjs';
import {bandNames,bandRanges,groups,themeNames,curriculum} from './coach6-data.mjs';
import {getState,change,attempt,storeError,statistics,readiness,unlocked,idHash,mergeV6} from './coach6-store.mjs';
const S=window.SKReview,V=document.querySelector('#view'),tabs=document.querySelector('#tabs');
const practice=realPuzzles.filter(p=>!p.exam),reserved=realPuzzles.filter(p=>p.exam),byId=new Map(realPuzzles.map(p=>[p.id,p]));
const $=(tag,cls='',txt='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
const add=(parent,...items)=>{for(const e of items)if(e)parent.append(e);return parent};
const txt=(t,c='')=>$('p',c,t),h=(t,l=2)=>$('h'+l,'',t),row=(...els)=>add($('div','row'),...els);
const btn=(t,fn,cls='btn')=>{const n=$('button',cls,t);n.type='button';n.addEventListener('click',fn);return n};
const link=(t,href,cls='btn')=>{const a=$('a',cls,t);a.href=href;return a};
const outLink=(t,href)=>{const a=link(t,href,'coach6-link');a.target='_blank';a.rel='noopener noreferrer';return a};
const card=(title,desc)=>add($('div','card'),title&&h(title,3),desc&&txt(desc,'muted'));
const route=s=>{if(location.hash==='#'+s)render();else location.hash=s};
const go=(t,s,primary=false)=>btn(t,()=>route(s),'btn'+(primary?' primary':''));
const intro=(title,desc)=>add(V,h(title,1),txt(desc,'muted'));
const stat=(a,b)=>add($('div','stat'),$('strong','',String(a)),$('span','',b));
const progress=(v)=>{const b=$('div','coach6-progress'),i=$('i');i.style.width=Math.max(0,Math.min(100,v))+'%';return add(b,i)};
const result=(node,t,type='')=>{node.className='feedback '+type;node.textContent=t;node.hidden=false;node.setAttribute('role','status');if(voiceOn)read8(t)};
const sel=(options,initial,fn)=>{const n=$('select');for(const [v,t] of options){const o=$('option','',t);o.value=v;n.append(o)}n.value=String(initial);if(fn)n.onchange=()=>fn(n.value);return n};
const field=(label,control)=>{const l=$('label','',label);l.append(control);return l};
const choose=a=>a[Math.floor(Math.random()*a.length)];
const uci=m=>m.from+m.to+(m.promotion||'');
const play=(g,m)=>g.move({from:m.slice(0,2),to:m.slice(2,4),...(m[4]?{promotion:m[4]}:{})});
const san=(fen,m)=>{try{return play(new Chess(fen),m).san}catch{return m}};
const pvSan=(fen,line)=>{const g=new Chess(fen),a=[];for(const m of line||[]){try{a.push(play(g,m).san)}catch{break}}return a.join(' ')};
const tur=c=>c==='w'?'Beyaz':'Siyah';
const fmt=n=>n.toLocaleString('tr-TR');
const date=t=>new Date(t).toLocaleDateString('tr-TR');
let token=0,activeEngine=null,filters={band:0,group:'all',master:false};
const tabsData=[['home','Antrenör'],['deviation','Sürpriz hamle'],['audit','Ders inceleme'],['adaptive','Bana özel'],['vision','Hafıza'],['room','Usta kararları'],['badges','Rozetler'],['week','Haftam'],['strategy','Plan atölyesi'],['tournament','Turnuva'],['calm','Sakin kal'],['report','Veli raporu'],['sync','Cihazlar'],['curriculum','6 seviye'],['real','Gerçek maçlar'],['review','Maç analizi'],['errors','Hata kartları'],['finals','Kesin finaller'],['repertoire','Repertuvar'],['progress','Gelişim']];
const pieces={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'},pieceNames={k:'şah',q:'vezir',r:'kale',b:'fil',n:'at',p:'piyon'};
function boardUI(game,onMove,{last='',orientation=game.turn()}={}){
 const shell=$('div','board-shell coach6-board'),cap=$('div','board-caption'),board=$('div','board'),promo=$('div','promo'),flip=btn('Tahtayı çevir',()=>{orientation=orientation==='w'?'b':'w';draw()});
 let selected=null,locked=false,highlight=last,forced=null,arrow=''
 const reset=()=>{selected=null;forced=null;draw()}
 const refresh=keys19(board,cap,reset)
 function paint(){
 refresh();clear.hidden=!selected||locked
 if(!arrow)return
 const xy=s=>{const x=s.charCodeAt(0)-97,y=8-Number(s[1]);return orientation==='w'?[x*10+5,y*10+5]:[75-x*10,75-y*10]}
 const [x,y]=xy(arrow),[u,v]=xy(arrow.slice(2)),angle=Math.atan2(v-y,u-x)*180/Math.PI,len=Math.hypot(u-x,v-y)
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 80 80');svg.setAttribute('class','arrow10');svg.setAttribute('aria-hidden','true')
 svg.innerHTML='<g transform="translate('+x+' '+y+') rotate('+angle+')"><path d="M0 0H'+(len-3)+'" stroke="white" stroke-width="2.6"/><path d="M0 0H'+(len-3)+'" stroke="#dc3156" stroke-width="1.7"/><path d="M'+len+' 0l-5 -3v6Z" fill="#dc3156" stroke="white" stroke-width=".45"/></g>'
 board.append(svg)
 }
 function draw(){cap.textContent=game.isCheckmate()?'Şah mat!':game.isStalemate()?'Pat! Oyun berabere.':tur(game.turn())+' hamle yapacak';board.replaceChildren();promo.replaceChildren();const files=orientation==='w'?'abcdefgh':'hgfedcba',ranks=orientation==='w'?'87654321':'12345678';let targets=[];if(selected&&!locked)try{targets=game.moves({square:selected,verbose:true})}catch{}
 if(selected&&!locked)cap.textContent=selected+' · '+pieceNames[game.get(selected)?.type]+(targets.length?' seçildi. Hedefi seç.':' şu anda oynayamıyor. Başka bir taş seç.')
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){const sq=files[x]+ranks[y],p=game.get(sq),isTarget=targets.some(m=>m.to===sq);const n=$('button','sq '+((x+y)%2?'dark':'light')+(selected===sq?' sel':'')+((highlight.slice(0,2)===sq||highlight.slice(2,4)===sq||forced===sq)?' last':'')+(isTarget?(p?' capture':' target'):''));n.type='button';n.setAttribute('aria-label',sq+(p?' '+tur(p.color)+' '+pieceNames[p.type]:''));if(isTarget)n.setAttribute('aria-label',n.getAttribute('aria-label')+(p?' · alınabilir':' · gidilebilir'));if(selected===sq)n.setAttribute('aria-pressed','true');n.disabled=locked;n.onclick=()=>handle(sq);if(p)n.append($('span','piece '+(p.color==='w'?'white':'black'),pieces[p.type]));if(x===0)n.append($('span','rank',ranks[y]));if(y===7)n.append($('span','file',files[x]));board.append(n)}paint()}
 function handle(sq){if(locked)return;const p=game.get(sq);if(selected){let ms=[];try{ms=game.moves({square:selected,verbose:true}).filter(m=>m.to===sq)}catch{}if(ms.length){if(ms.length>1){promo.replaceChildren(txt('Terfi taşı:','board-caption'));for(const m of ms)promo.append(btn(pieceNames[m.promotion],()=>{selected=null;promo.replaceChildren();onMove(uci(m))}));return}selected=null;onMove(uci(ms[0]));return}}
 if(p?.color!==game.turn()){
 if(selected)cap.textContent='Buraya gidemezsin. İşaretli bir kare seç veya seçimi kaldır.'
 else cap.textContent='Önce '+tur(game.turn()).toLocaleLowerCase('tr')+' bir taş seç.'
 return
 }
 selected=selected===sq?null:sq;forced=null;draw()}
 const clear=btn('Seçimi kaldır',reset,'btn clear19')
 add(shell,cap,board,promo,row(flip,clear));draw();return {shell,draw,arrow(m){arrow=m;draw()},lock(v=true){locked=v;selected=null;draw()},last(v){highlight=v;forced=null;draw()},hint(v){selected=v;forced=v;draw()}};
}
function record(kind,id,ok,{band,group,started=Date.now(),exam=false,label=id,type}={}){attempt({kind,id,ok,band,group,sec:Math.min(3600,Math.round((Date.now()-started)/1000)),exam});if(!exam&&type)S.update(type,id,label,ok)}
function reviewRoute(r){return ({real:'real:',error6:'errors:',tb6:'finals:',film:'film:',dev10:'deviation:',opening6:'repertoire:'})[r.type]+r.id}
function due(){return S.due().filter(r=>['real','error6','tb6','opening6','dev10','film'].includes(r.type)&&(r.type!=='real'||byId.get(r.id)&&!byId.get(r.id).exam))}
function pickPuzzle(band=filters.band,group=filters.group,master=filters.master,exclude=''){const state=getState(),solved=new Set(state.attempts.filter(x=>x.kind==='real'&&x.ok&&!x.exam).map(x=>x.id));const held=new Set(S.read('sk-measure12',{})?.sets?.flat()||[]);let list=practice.filter(p=>!held.has(p.id)&&p.band===band&&(group==='all'||p.group===group)&&(!master||p.themes.includes('master'))&&p.id!==exclude);let fresh=list.filter(p=>!solved.has(p.id));return choose(fresh.length?fresh:list)}
function nextStage(){const st=getState();return curriculum.find(c=>!readiness(st,c).passed)||curriculum[5]}
function errorGroup(theme){return theme==='Kaçırılan mat'?'mate':theme==='Mat savunması'?'defense':theme==='Taş güvenliği'?'tactic':theme==='Taktik fırsatı'?'tactic':'mixed'}
function similar(e){filters.band=nextStage().id;filters.group=errorGroup(e.theme);filters.master=false;const p=pickPuzzle(filters.band,filters.group,false);if(p)route('real:'+p.id);else route('real:band-'+filters.band)}
function groupStats(){const a=getState().attempts.filter(x=>x.kind==='real'&&!x.exam&&x.ts>Date.now()-30*day);return Object.keys(groups).map(k=>{const list=a.filter(x=>x.group===k);return {k,n:list.length,ok:list.filter(x=>x.ok).length}}).filter(g=>g.n>0)}
function home(){V.append(row(...tabsData.map(([p,t])=>go(t,p))));const s=getState(),c=nextStage(),d=due(),weak=groupStats().filter(x=>x.n>=3).sort((a,b)=>a.ok/a.n-b.ok/b.n)[0];const pending=s.errors.filter(e=>!e.demo&&!s.attempts.some(a=>a.kind==='error'&&a.id===e.id&&a.ok));const hero=$('div','coach-hero'),main=add($('div'),$('div','coach6-kicker','METE’NİN SATRANÇ AKADEMİSİ'),h('Bugün hangi hamleyi bulacaksın?',1),txt('Önce rakibin ne istediğine bak. Sonra iki hamle düşün ve birini dene.'),row(go('Bana özel başla','adaptive',true),go('Maçımı incele','review')));add(hero,main,add($('div','coach-compass'),$('strong','',c.name),txt('Sıradaki öğrenme seviyesi'),go('Öğrenme yolunu gör','curriculum')));add(V,hero,earned8(),add($('div','quick7'),go('Sürpriz hamle','deviation',true),go('Oyun sonları','finals'),go('Hafıza oyunu','vision'),go('Ustaların kararları','room'),go('Maçta sakin kal','calm'),link('Üç turlu kupa','play.html?cup=1'),go('Haftalık planım','week',true),go('Plan atölyesi','strategy'),go('Turnuva günlüğü','tournament'),go('Veli raporu','report')),add($('div','topstats'),stat(fmt(practice.length),'Gerçek maç alıştırması'),stat(fmt(reserved.length),'Ayrı sınav konumu'),stat(tablebaseCases.length,'Kesin oyun sonu'),stat(s.errors.filter(x=>!x.demo).length,'Kendi maç hata kartı')));
 const routine=card('Bugünkü antrenman','Önce tekrar, sonra zayıf konu, en son serbest uygulama.');const time=sel([[10,'10 dakika'],[15,'15 dakika'],[20,'20 dakika'],[25,'25 dakika']],s.preferences.minutes,v=>{change(q=>q.preferences.minutes=+v);homeRefresh()});add(routine,field('Antrenman süresi',time),txt((Math.round(s.preferences.minutes*.3))+' dk tekrar · '+Math.round(s.preferences.minutes*.4)+' dk yeni konum · '+(s.preferences.minutes-Math.round(s.preferences.minutes*.3)-Math.round(s.preferences.minutes*.4))+' dk maç / final','small muted'),row(d.length?go(d.length+' tekrar hazır',reviewRoute(d[0]),true):go('Tekrar listesi','progress'),pending.length?go('Kendi hata kartım','errors:'+pending[0].id):go('Gerçek maç çöz','real:band-'+c.id),weak?btn(groups[weak.k]+' çalış',()=>{filters.group=weak.k;route('real:band-'+c.id)}):go('Oyun sonu','finals')));
 add(V,routine,h('Antrenman alanları'),add($('div','mast-grid'),...[
 ['♟','Kendi maçlarının antrenörü','Kayıtlı maçını veya PGN dosyanı incele; motorla doğrulanan kritik konumları yeniden çöz.','review'],['♞','Gerçek maç bulmacaları','Farklı zorluk, taktik ve savunma temalarından seçilmiş konumlar.','real'],['♜','Kesin finaller','7 veya daha az taşlı konumlarda Syzygy sonuçlarına göre karar ver.','finals'],['♝','Açılış repertuvarı','Birden fazla geçerli devamı seçerek rakibin farklı cevaplarına karşı çalış.','repertoire'],['♚','Seviye sınavları','Teori ve pratik hedeflerini tamamla, daha önce çalıştırılmamış konumlarla ilerle.','curriculum'],['♛','Önceki akademi','10.120 konum, ustaların oyunları, dersler ve kör hesaplama araçları.','mastery.html']].map(([icon,t,d,u])=>add($('div','mast-card'),$('span','mark',icon),h(t,3),txt(d,'muted small'),u.endsWith('.html')?link('Aç',u):go('Aç',u)))));
}
function homeRefresh(){V.replaceChildren();home()}
function levels(){intro('Altı aşamalı öğrenme yolu','Her aşamada ders, teori, temiz çözülen farklı gerçek konumlar ve beş soruluk seviye sınavı. Serbest antrenman tüm seviyelerde açıktır.');const s=getState(),list=$('div','coach6-list');for(const c of curriculum){const r=readiness(s,c),el=$('div','card coach6-stage'+(!r.unlocked?' coach6-locked':'')),b=add($('div'),h(c.name,2),txt('Bulmaca zorluğu: '+bandRanges[c.id],'muted small'),add($('ul'),...c.goals.map(t=>$('li','',t))),row(...c.links.map(([t,u])=>link(t,u,'btn'))),row(go('Teori testi','theory:'+c.id),go('Pratik yap','real:band-'+c.id)));const status=add($('div','status'),h(r.passed?'✓ Seviye geçildi':r.unlocked?'Seviye hedefleri':'Önceki sınav gerekli',3),txt('Teori: '+(s.theory[c.id]?.score||0)+'/3 (en az 2) '),txt('Temiz çözüm: '+Math.min(r.correct,c.min)+'/'+c.min),progress(r.correct/c.min*100),txt('En az 24 saat sonra yeniden yardımsız çözülmüş konumlar · '+Math.min(2,r.remembered)+'/2'),go('Tekrar kartlarım','progress'));const t=go(r.passed?'Yeniden sınava gir':'Seviye sınavı','exam:'+c.id,true);t.disabled=!r.eligible;add(status,t);add(el,$('div','stage-num',String(c.id+1)),b,status);list.append(el)}V.append(list)}
function theory(id){const c=curriculum[id]||curriculum[0];intro(c.name+' · Teori','3 soru. Her cevap sonrasında açıklama gösterilir. Sınav için en az 2 doğru gerekir.');const panel=card(),started=Date.now();let i=0,score=0;V.append(panel);function draw(){panel.replaceChildren();if(i===3){change(s=>{const old=s.theory[c.id];if(!old||old.score<=score)s.theory[c.id]={score,ts:Date.now()}});add(panel,h(score+'/3 doğru'),txt(score>=2?'Teori hedefini tamamladın.':'Derslerini tekrar et, sonra yeniden dene.'),row(go('Seviyeler','curriculum',true),go('Pratik yap','real:band-'+c.id),btn('Tekrar',()=>theoryReset())));return}const q=c.quiz[i],fb=$('div','feedback');fb.hidden=true;add(panel,$('div','coach6-kicker','Soru '+(i+1)+' / 3'),h(q.text),btn('Soruyu dinle',()=>narrate(q.text)));let buttons=q.answers.map((a,j)=>btn(a,()=>{if(j===q.correct)score++;buttons.forEach((b,k)=>{b.disabled=true;if(k===q.correct)b.classList.add('correct');else if(j===k)b.classList.add('wrong')});result(fb,(j===q.correct?'Doğru! ':'Bir daha düşün. ')+q.explain,j===q.correct?'good':'bad');panel.append(btn('Açıklamayı dinle',()=>narrate(q.explain)),btn(i===2?'Sonucu gör':'Sonraki soru',()=>{i++;draw()},'btn primary'))},'answer'));add(panel,...buttons,fb)}function theoryReset(){V.replaceChildren();theory(id)}draw()}
function puzzle(id,exam=null,auto=false,after=null,resume=null){const p=typeof id==='object'?id:byId.get(id);if(!exam&&p&&S.read('sk-measure12',{})?.sets?.flat().includes(p.id))return puzzle(pickPuzzle(p.band,'all',false,p.id),null,auto,after);if(!p||(!exam&&p.exam)){intro('Konum bulunamadı','Sınav konumları normal antrenmanda açılmaz.');V.append(go('Alıştırmalara dön','real',true));return}const g=new Chess(p.fen),start=Date.now(),layout=$('div','game-layout'),side=card(),fb=$('div','feedback'),moves=$('p','coach6-move-log'),controls=$('div','row coach6-controls'),info=$('div');let i=0,miss=0,hints=0,done=false;const solver=g.turn();const board=boardUI(g,handle,{last:p.last,orientation:solver});
 function save19(){if(!exam&&!after&&i<p.line.length)mark19({kind:'real',id:p.id,step:i,miss,hints})}
 if(resume){miss=resume.miss||0;hints=resume.hints||0;while(i<resume.step)play(g,p.line[i++]);if(i){board.last(p.line[i-1]);moves.textContent=g.history().join(' ')}}
 save19()

 if(auto){intro('Sıra sende!',tur(solver)+' oynar. Bir taş seç ve gideceği kareye dokun.')}else if(exam){intro(exam.study?'Öğrenme ölçümü':'Seviye sınavı · '+bandNames[p.band],'Konum '+(exam.index+1)+' / '+(exam.study?6:5)+' · İpucu olmadan en iyi devamı bul.');V.append(progress(exam.index/(exam.study?6:5)*100))}else{intro('Gerçek maç konumu',tur(solver)+' oynar. Rakibin en güçlü tehdidini ve aday hamlelerini düşün.');const f=$('div','coach6-filters'),b=sel(bandNames.map((n,i)=>[i,n+' · '+bandRanges[i]]),p.band,v=>{filters.band=+v;filters.group='all';route('real:band-'+v)}),gr=sel([['all','Tüm konular'],...Object.entries(groups).slice(0,7)],filters.group,v=>{filters.group=v;const n=pickPuzzle(p.band,v,filters.master,p.id);if(n)route('real:'+n.id);else result(fb,'Bu filtrede konum bulunamadı. Başka konu seç.','bad')});add(f,field('Zorluk',b),field('Konu',gr));const ck=$('input');ck.type='checkbox';ck.checked=filters.master;ck.onchange=()=>{filters.master=ck.checked;const n=pickPuzzle(p.band,filters.group,filters.master,p.id);if(n)route('real:'+n.id);else{ck.checked=false;filters.master=false;result(fb,'Bu filtrede usta oyunu yok.','bad')}};add(V,add($('details','filters19'),$('summary','','Konu ve zorluk seç'),f,add($('label','coach6-check row'),ck,$('span','','Usta etiketli oyunlar'))))}
 side.classList.add('task19')
 add(side,fb,controls,info,add($('details','filters19'),$('summary','','Konum bilgisi'),txt('Bulmaca zorluğu · '+p.rating+' · '+tur(solver),'muted small'),moves))
 result(fb,resume?'Kaldığın yerden devam et. Sıra sende.':'Önce taşına, sonra gideceği kareye dokun.');add(layout,board.shell,side);V.append(layout);
 if(!exam){controls.append(btn('İpucu',()=>{if(done)return;hints++;save19();board.hint(p.line[i].slice(0,2));result(fb,'İşaretlenen taşın en güçlü hamlesini ara.','')} ,'btn primary'),btn('Hamleyi göster',()=>{if(done)return;hints++;accept(p.line[i])}),btn(after?'Haritaya dön':'Başka konum',()=>{if(auto&&!after){clear19('real',p.id);const n=pickPuzzle(p.band,'all',false,p.id);if(n)route('real:'+n.id);else route('home');return}if(after){route('adventure');return}const n=pickPuzzle(p.band,filters.group,filters.master,p.id);if(n)route('real:'+n.id);else result(fb,'Başka konum yok. Filtreyi değiştir.','bad')}))}
 async function handle(m){if(done)return;board.arrow('');if(m!==p.line[i]){
 const test=new Chess(g.fen());play(test,m)
 if(test.isCheckmate()){play(g,m);board.last(m);finish(!miss&&!hints);if(!exam)result(fb,'Şah mat! Farklı bir mat yolu buldun.','good');return}
 if(i===p.line.length-1&&!p.themes.includes('mate')&&!test.isGameOver()){
 const current=token;let sf;board.lock();controls.hidden=true;result(fb,'Alternatif son hamlen kontrol ediliyor…')
 try{sf=new window.StockfishClient();activeEngine=sf
 const ref=await sf.evaluate(g.fen(),{ms:800,searchmoves:p.line[i]})
 const alt=await sf.evaluate(g.fen(),{ms:800,searchmoves:m})
 if(current!==token)return
 if(ref.move===p.line[i]&&alt.move===m&&equivalent(ref,alt)){
 play(g,m);board.last(m);finish(!miss&&!hints);if(!exam)result(fb,'Motor bu son hamleyi de yeterli buldu. Aşağıda kayıtlı çözümü görebilirsin.','good');return}
 }catch{if(current===token){result(fb,'Motor yanıt vermedi. Tekrar dene veya kayıtlı devamı bul.');board.lock(false)}return}
 finally{if(activeEngine===sf){sf?.close();activeEngine=null}controls.hidden=false;if(!done)board.lock(false)}
 }
 miss++;save19();board.draw();if(exam){finish(false);return}
 const key=error15(g.fen(),m,p.line[i])
 S.write('errors15',[...S.read('errors15',[]),{key,id:p.id,ts:Date.now()}].slice(-30))
 await explain8(g.fen(),m,fb,board,controls,info,p,p.line[i],miss,p.line[i+1]);return}accept(m)}
 function accept(m){info.replaceChildren();try{play(g,m);i++;board.last(m);if(i<p.line.length){const opp=p.line[i++];play(g,opp);board.last(opp)}save19();moves.textContent=g.history().join(' ');if(i>=p.line.length)finish(miss===0&&hints===0);else result(fb,'Doğru devam. Rakip '+describe(g.history({verbose:true}).at(-1).before,p.line[i-1])+' Sırada ne var?','good')}catch(e){result(fb,'Konum yüklenemedi.','bad');board.lock()}}
 function finish(ok){if(done)return;done=true;if(!exam&&!after)clear19('real',p.id);board.lock();controls.replaceChildren();info.replaceChildren();if(exam?.study)exam.save(ok);else record('real',p.id,ok,{band:p.band,group:p.group,started:start,exam:!!exam,type:'real',label:bandNames[p.band]+' · '+groups[p.group]});if(exam){result(fb,ok?'Konum tamamlandı.':'Konum tamamlanamadı.',ok?'good':'bad');controls.append(btn('Sonraki',()=>exam.advance(ok),'btn primary'));return}result(fb,ok?'Harika! Yardımsız ve hatasız çözdün.':'Çözüm tamamlandı. Bu konumu tekrar listesine ekledim.',ok?'good':'bad');add(info,txt('Temalar: '+p.themes.map(t=>themeNames[t]||({epauletteMate:'Apolet matı',backRankMate:'Arka sıra matı',smotheredMate:'Boğmaca matı'})[t]||(after?'':t)).filter(Boolean).join(' · '),'small muted'),txt('Kayıtlı devam: '+pvSan(p.fen,p.line),'coach6-move-log'),outLink('Orijinal maçı incele',p.url));if(after){after();return}if(auto)add(controls,go('Bugünkü görevim','home'),pick14().rest&&go('Mola ver','break14'));add(controls,btn('Sonraki konum',()=>{if(auto){if(resume)route('focus14');else render();return}const n=pickPuzzle(p.band,filters.group,filters.master,p.id);if(n)route('real:'+n.id);else route('home')},'btn primary'),go('Adayları karşılaştır','compare:'+p.id),go('Seviyeler','curriculum'))}
}
function real(param){if(param?.startsWith('band-')){filters.band=Math.min(5,Math.max(0,Number(param.slice(5))||0))}else if(param){const p=byId.get(param);if(p){filters.band=p.band;puzzle(p);return}}const p=pickPuzzle();if(p)puzzle(p);else{filters.group='all';filters.master=false;puzzle(pickPuzzle())}}
function exam(id){const c=curriculum[id]||curriculum[0],s=getState(),r=readiness(s,c);if(!r.eligible){intro('Sınav henüz açılmadı','Teori, yardımsız çözüm ve en az 24 saat sonra iki konumu hatırlama hedeflerini tamamla.');V.append(go('Hedeflere dön','curriculum',true));return}const used=new Set([...s.examSeen,...s.attempts.filter(x=>x.exam).map(x=>x.id)]);let pool=reserved.filter(p=>p.band===c.id&&!used.has(p.id));if(pool.length<5){pool=reserved.filter(p=>p.band===c.id);V.append(txt('Yeni sınav konumları tükendi. Bu sınavda önceki konumlar tekrar gelebilir.'))}const ids=[];for(let i=0;i<5;i++){const j=Math.floor(Math.random()*pool.length);ids.push(pool.splice(j,1)[0])}intro(c.name+' · Sınav','5 farklı sınav konumu. Geçmek için en az 4 doğru. Çözüm sırasında ipucu ve tema gösterilmez.');V.append(btn('Sınavı başlat',()=>show(0,[]),'btn primary'));function show(index,results){V.replaceChildren();if(index<5)change(q=>{if(!q.examSeen.includes(ids[index].id))q.examSeen.push(ids[index].id)});if(index===5){const score=results.filter(Boolean).length;change(q=>q.exams.push({id:'exam-'+Date.now().toString(36),band:c.id,ids:ids.map(p=>p.id),score,passed:score>=4,ts:Date.now()}));intro(score+'/5 · '+(score>=4?'Seviye geçildi!':'Biraz daha antrenman'),score>=4?'Bir sonraki aşama açıldı.':'Hedeflere dön, zayıf konularını çalış ve yeni konumlarla tekrar dene.');V.append(row(go('Seviyeler','curriculum',true),go('Antrenman','real:band-'+c.id)));return}puzzle(ids[index],{index,advance:ok=>show(index+1,[...results,ok])})}}
const loss=(a,b)=>{if(!a||!b||!a.depth||!b.depth)return 0;if(a.kind==='mate'&&a.score>0&&!(b.kind==='mate'&&b.score>0))return 10000;if(b.kind==='mate'&&b.score<0&&!(a.kind==='mate'&&a.score<0))return 10000;if(a.kind==='cp'&&b.kind==='cp')return Math.max(0,a.score-b.score);return 0};
const scoreText=e=>e.kind==='mate'?(e.score>0?'Mat '+e.score:e.score<0?'Mat tehdidi '+Math.abs(e.score):'Mat'):(e.score/100>=0?'+':'')+(e.score/100).toFixed(2);
function loadRecord(rec){const g=new Chess(rec.startFen||undefined);for(const m of rec.moves||[])play(g,m);return g}
const demo={id:'demo-scholar',title:'Örnek eğitim maçı (örnek veri)',side:'b',moves:['e2e4','e7e5','d1h5','b8c6','f1c4','g8f6','h5f7'],demo:true};
function review(){intro('Kendi maçının antrenörü','Maç kaydını seç veya PGN yapıştır. Stockfish kritik hamleleri aynı başlangıç konumunda alternatifleriyle karşılaştırır; önemli hataları yeniden çalışılabilir kartlara dönüştürür.');const saved=S.read('sk-games-v4',[]).filter(x=>Array.isArray(x.moves)&&x.moves.length);const names=r=>r.title||('Maç · '+date(r.ts)+' · '+(r.result||'Devam ediyor'));const records=[...saved,demo];const source=sel([['pgn','PGN yapıştır / dosya seç'],...records.map(r=>[r.id,names(r)])],saved.find(r=>r.id===new URLSearchParams(location.search).get('game'))?.id||saved[0]?.id||'demo-scholar',()=>setSide()),side=sel([['w','Beyazın hamleleri'],['b','Siyahın hamleleri'],['both','İki taraf']],saved[0]?.side||'b'),range=sel([[12,'İlk 12 oyuncu hamlesi (hızlı)'],[40,'İlk 40 oyuncu hamlesi'],[400,'Maçın tamamı']],40),area=$('textarea'),file=$('input'),pg=card('PGN (isteğe bağlı)'),panel=card('Maç seçimi'),status=$('div','feedback'),track=progress(0),found=$('div','coach6-results'),startBtn=btn('Hataları bul ve kart oluştur',scan,'btn primary'),stopBtn=btn('Durdur',()=>{if(activeEngine){activeEngine.close();activeEngine=null;result(status,'Analiz durduruldu. Bulunan kartlar saklandı.','bad')}});stopBtn.disabled=true;area.placeholder='1. e4 e5 2. Nf3 Nc6 …';file.type='file';file.accept='.pgn,.txt';file.onchange=async()=>{if(file.files[0]){area.value=await file.files[0].text();source.value='pgn';setSide()}};pg.append(area,file);function setSide(){let r=records.find(r=>r.id===source.value);side.value=r?.side||'both';pg.hidden=source.value!=='pgn'}setSide();try{const p=JSON.parse((globalThis.skSession14||sessionStorage).getItem('sk-coach6-pgn')||'null');if(p?.pgn){area.value=p.pgn;source.value='pgn';setSide();side.value=['w','b','both'].includes(p.side)?p.side:'both';(globalThis.skSession14||sessionStorage).removeItem('sk-coach6-pgn')}}catch{}
 add(panel,add($('div','coach6-filters'),field('Kayıt',source),field('İncelenecek taraf',side),field('Kapsam',range)),pg,row(startBtn,stopBtn),status,track,found);result(status,'Motor cihazında çalışır. Maçın tamamı birkaç dakika sürebilir.');V.append(panel);let here=token;
 async function scan(){if(activeEngine)return;let rec=records.find(r=>r.id===source.value),game;try{if(source.value==='pgn'){game=new Chess();if(area.value.length>160000)throw Error('PGN çok uzun');game.loadPgn(area.value.trim());if(game.history().length>400)throw Error('Maç çok uzun');if(!game.history().length)throw Error('Boş PGN');rec={id:'pgn-'+idHash(game.pgn()),title:'İçe aktarılan PGN',side:side.value,demo:false};const hist=game.history({verbose:true});rec.matchId=getState().matches.find(x=>x.id===new URLSearchParams(location.search).get('match')&&x.moves===hist.map(uci).join(' ')&&x.start===hist[0].before&&x.color===side.value)?.id}else game=loadRecord(rec);if(!game.history().length)throw Error('Boş maç')}catch{result(status,'PGN veya maç kaydı okunamadı. Geçerli bir maç seç.','bad');return}const moves=game.history({verbose:true}).filter(m=>side.value==='both'||m.color===side.value).slice(0,+range.value);if(!moves.length){result(status,'Bu tarafın kayıtlı hamlesi yok.','bad');return}startBtn.disabled=true;stopBtn.disabled=false;source.disabled=true;side.disabled=true;range.disabled=true;found.replaceChildren();let confirmed=0,scanned=0;track.firstChild.style.width='0%';result(status,'Stockfish hazırlanıyor…');let engine;try{engine=new window.StockfishClient();activeEngine=engine;for(const m of moves){if(here!==token||activeEngine!==engine)break;const actual=uci(m),fen=m.before;if(new Chess(fen).moves().length<2){scanned++;continue}let best=await engine.evaluate(fen,{ms:150});if(best.move&&best.move!==actual){let played=await engine.evaluate(fen,{ms:150,searchmoves:actual});if(loss(best,played)>=105){best=await engine.evaluate(fen,{ms:650});if(best.move&&best.move!==actual){played=await engine.evaluate(fen,{ms:650,searchmoves:actual});const delta=loss(best,played);if(delta>=140&&best.depth>=6&&played.depth>=6&&played.move===actual){let theme='Hesaplama ve karar';if(best.kind==='mate'&&best.score>0)theme='Kaçırılan mat';else if(played.kind==='mate'&&played.score<0)theme='Mat savunması';else{try{const q=new Chess(fen),b=play(q,best.move);if(b.captured)theme='Taktik fırsatı';const k=new Chess(fen);play(k,actual);if(played.pv[1]&&play(k,played.pv[1]).captured)theme='Taş güvenliği'}catch{}}const e={id:'er-'+idHash(rec.id+'|'+fen+'|'+actual),gameId:rec.id,name:names(rec),fen,actual,best:best.move,pv:best.pv.slice(0,12),bestKind:best.kind,bestScore:best.score,actualKind:played.kind,actualScore:played.score,depth:Math.min(best.depth,played.depth),loss:delta,theme,ply:(game.history({verbose:true}).findIndex(x=>x.before===fen)+1)||1,ts:Date.now(),demo:!!rec.demo};storeError(e);confirmed++;found.append(add($('div'),h(theme,3),txt('Hamle '+e.ply+' · '+san(fen,actual)+' → '+san(fen,best.move)+' · '+(delta===10000?'mat farkı':(delta/100).toFixed(2)+' piyon birimi yaklaşık fark'),'small muted'),go('Hata kartını çöz','errors:'+e.id),btn('Benzer konum çalış',()=>similar(e))))}}}}scanned++;if(here!==token||activeEngine!==engine)break;track.firstChild.style.width=100*scanned/moves.length+'%';result(status,scanned+'/'+moves.length+' hamle · '+confirmed+' önemli hata kartı') }if(here===token&&activeEngine===engine){change(s=>{s.diagnoses.push({id:'scan-'+Date.now().toString(36),name:names(rec),ts:Date.now(),scanned,confirmed,matchId:rec.matchId,demo:!!rec.demo});s.diagnoses=s.diagnoses.slice(-100)});result(status,scanned+' hamle incelendi. '+confirmed+' önemli hata kartı oluşturuldu. '+(confirmed?'Kartları tekrar çöz.':'Bu kısa taramada belirgin hata doğrulanmadı; bu kusursuz oyun anlamına gelmez.'),'good');found.append(go('Hata kartlarım','errors',true))}}catch(e){if(here===token&&activeEngine===engine)result(status,'Motor analizi tamamlanamadı. '+e.message,'bad')}finally{if(activeEngine===engine){engine?.close();activeEngine=null}if(here===token){startBtn.disabled=false;stopBtn.disabled=true;source.disabled=false;side.disabled=false;range.disabled=false}}}
}
function errors(param){const all=getState().errors;if(param){const e=all.find(x=>x.id===param);if(e){compare(e,true);return}}intro('Hata kartlarım','Motorla doğrulanan kendi maç hatalarını tekrar çöz. İki aday hamle düşün, sonra motor değerlendirmesiyle karşılaştır.');if(!all.length){V.append(add(card('Henüz hata kartın yok','Kayıtlı bir maçını veya örnek eğitim maçını incele.'),go('Maç analizi','review',true)));return}const a=getState().attempts,list=$('div','coach6-list');for(const e of [...all].reverse()){const last=a.filter(x=>x.kind==='error'&&x.id===e.id).at(-1);list.append(add(card(e.theme,(e.demo?'Örnek eğitim maçı · ':'')+e.name+' · '+date(e.ts)+' · Hamle '+e.ply),row($('span','tag',!last?'Yeni kart':last.ok?'Son çözüm doğru':'Tekrar gerekli'),go('Adayları hesapla','errors:'+e.id,true),btn('Benzer konum çalış',()=>similar(e)))))}V.append(list)}
function compare(item,isError=false){if(!item||item.exam){intro('Konum bulunamadı','Normal pratik konumu veya hata kartı seç.');V.append(go('Hata kartları','errors'));return}const g=new Chess(item.fen),start=Date.now(),solver=g.turn(),target=Math.min(2,g.moves().length);const cand=[],layout=$('div','game-layout'),panel=card(),board=boardUI(g,select,{orientation:solver}),list=$('div','coach6-candidate'),fb=$('div','feedback'),results=$('div','coach6-results'),buttons=$('div','row'),here=token;let chosen=null,busy=false,completed=false;intro(isError?'Hata kartı · Aday hamleler':'Aday hamle laboratuvarı',isError?'Bu konum '+(item.demo?'örnek eğitim maçından':'kendi maçından')+' geldi. İlk hatanı görmeden en iyi hamleyi düşün.':'Aynı konum için farklı aday hamleleri karşılaştır.');const engineBtn=btn('Motorla karşılaştır',run,'btn primary'),reset=btn('Adayları sıfırla',()=>{if(busy)return;cand.length=0;chosen=null;completed=false;results.replaceChildren();result(fb,'Tahtadan ilk aday hamleyi seç.');board.lock(false);draw()});add(panel,h(tur(solver)+' oynar',2),txt('Tahtadan '+target+' farklı yasal aday seç. Sonra hangisinin daha iyi olduğunu tahmin et. Taşlar aday seçerken yer değiştirmez.'),list,fb,row(engineBtn,reset),results,buttons);add(layout,board.shell,panel);V.append(layout);result(fb,'İlk aday hamleni seç.');draw();
 function select(m){if(busy||completed||cand.length===target){board.draw();return}if(cand.includes(m)){result(fb,'Farklı bir aday hamle seç.','bad');board.draw();return}cand.push(m);if(cand.length===target){chosen=target===1?0:null;board.lock();result(fb,target===1?'Tek yasal hamle var.':'Sence A mı, B mi daha güçlü? Adaya dokun.')}else{board.draw();result(fb,'Şimdi ikinci aday hamleni seç.')}draw()}
 function draw(){list.replaceChildren();cand.forEach((m,i)=>{const b=btn('',()=>{if(!busy&&!completed){chosen=i;draw()}},'btn '+(chosen===i?'active':''));add(b,$('span','small','Aday '+String.fromCharCode(65+i)),$('b','',san(item.fen,m)));list.append(b)});engineBtn.disabled=busy||completed||cand.length!==target||chosen===null;reset.disabled=busy}
 async function run(){if(busy||completed||chosen===null)return;busy=true;draw();result(fb,'Stockfish adayları aynı konumda karşılaştırıyor…');let engine;try{engine=new window.StockfishClient();activeEngine=engine;const best=await engine.evaluate(item.fen,{ms:1000}),values=[];for(const m of cand)values.push(await engine.evaluate(item.fen,{ms:850,searchmoves:m}));if(here!==token||activeEngine!==engine)return;if(best.depth<6||values.some((v,i)=>v.depth<6||v.move!==cand[i]))throw Error('Motor yeterli derinliğe ulaşamadı. Yeniden dene.');const value=values[chosen],gap=Math.max(loss(best,value),...values.map(x=>loss(x,value))),ok=gap<=65;
 const chosenLabel=chosen===0?'A':'B';result(fb,ok?'İyi karar! '+chosenLabel+' adayı, kısa motor analizinde en iyi hamleye yakın.':chosenLabel+' adayı daha zayıf görünüyor. Rakibin karşılığını incele.',ok?'good':'bad');values.forEach((v,i)=>results.append(add($('div'),h(String.fromCharCode(65+i)+' · '+san(item.fen,cand[i])+' · '+scoreText(v),3),txt('Devam: '+pvSan(item.fen,v.pv),'coach6-move-log'),txt('Derinlik '+v.depth,'small muted'))));results.append(add($('div'),h('Motorun tercihi · '+san(item.fen,best.move)+' · '+scoreText(best),3),txt(pvSan(item.fen,best.pv),'coach6-move-log'),txt('Derinlik '+best.depth+' · '+tur(solver)+' açısından. Piyon birimi veya mat; kesin sonuç değil.','small muted')));if(isError)results.append(add($('div'),h('Maçta oynanan hamle: '+san(item.fen,item.actual),3),txt('Önceki tarama: '+scoreText({kind:item.actualKind,score:item.actualScore})+' → '+scoreText({kind:item.bestKind,score:item.bestScore})+' · '+item.theme,'small muted')));
 record(isError?'error':'compare',item.id,ok,{band:item.band,group:isError?'error':item.group,started:start,type:isError?'error6':null,label:isError?item.theme:'Aday hamle'});completed=true;buttons.replaceChildren(isError?btn('Benzer konum çalış',()=>similar(item),'btn primary'):$('span'),go(isError?'Diğer hata kartları':'Gerçek maçlara dön',isError?'errors':'real',true))}catch(e){if(here===token)result(fb,'Karşılaştırma yapılamadı: '+e.message,'bad')}finally{if(activeEngine===engine){engine?.close();activeEngine=null}busy=false;if(here===token)draw()}}
}
function wdl(c){return c==='win'?1:c==='loss'?-1:0}
const wdlText=n=>n===1?'Kazanç':n===-1?'Kayıp':'Beraberlik';
function finals(param){
 const pool=tablebaseCases, seen=new Set(getState().attempts.filter(a=>a.kind==='tablebase'&&a.ok).map(a=>a.id))
 const pick=a=>choose(a.some(x=>!seen.has(x.id))?a.filter(x=>!seen.has(x.id)):a)
 const t=pool.find(x=>x.id===param)||pick(extraFinals.filter(x=>x.group==='Şah ve piyon'))
 const group=x=>x.id.startsWith('sy9-')?x.group:'Klasik konumlar'
 const options=pool.filter(x=>group(x)===group(t)),started=Date.now(),g=new Chess(t.fen),value=wdl(t.category)
 const board=boardUI(g,handle),fb=$('div'),answer=$('div'),panel=card(t.name,t.pieces+' taş · '+tur(g.turn())+' oynar')
 let current=t,done=false
 const inProgress=pool.filter(x=>S.read('sk-end11-'+x.id,null)?.moves?.length)
 if(inProgress.length)add(V,row(...inProgress.map(x=>go('Devam · '+x.name,'duel:'+x.id))))
 intro('Kesin oyun sonları',pool.length+' başlangıç konumu · '+seen.size+' çözüldü. Önce hedefi bul, rakip cevap verirse sonucu bir kez daha koru.')
 add(V,row(field('Konu',sel([...new Set(pool.map(group))].map(k=>[k,k]),group(t),k=>route('finals:'+pick(pool.filter(x=>group(x)===k)).id))),
 field('Konum',sel(options.map(x=>[x.id,x.name+' · '+wdlText(wdl(x.category))]),t.id,id=>route('finals:'+id)))))
 const finished=S.read('sk-complete11',{})[t.id]
 add(panel,finished&&txt('Son serbest maç · '+wdlText(wdl(finished.outcome)),'small muted'),go(S.read('sk-end11-'+t.id,null)?.moves?.length?'Yarım kalan maça dön':'Sonuna kadar oyna','duel:'+t.id,true),fb,answer,row(btn('Başka konum',()=>route('finals:'+pick(options.filter(x=>x!==t)).id),'btn primary'),go('Tekrar dene','finals:'+t.id),go('Seviyeler','curriculum')))
 result(fb,value>0?'Kazancı koru. Hangi hamleyi oynarsın?':value===0?'Beraberliği kurtar. Hangi hamle seni oyunda tutar?':'En iyi oyunda kayıp. Hamleleri puansız incele.')
 add(V,add($('div','game-layout'),board.shell,panel))
 function handle(m){
 if(done)return
 const r=current.moves.find(x=>x.uci===m),after=-wdl(r.category),ok=after===value
 play(g,m);board.last(m)
 if(ok&&r.next&&new Set(r.next.moves.map(a=>a.category)).size>1){play(g,r.reply);board.last(r.reply);current=r.next;result(fb,'İlk adım doğru! Rakip '+describe(g.history({verbose:true}).at(-1).before,r.reply)+' Şimdi '+(value?'kazancı':'beraberliği')+' koru.','good');return}
 done=true;board.lock()
 result(fb,r.san+' → '+wdlText(after)+'. '+(value<0?'İnceleme tamamlandı.':ok?'Hedefi korudun!':'Sonuç değişti. Tekrar dene.'),ok?'good':'bad')
 if(ok&&r.next&&new Set(r.next.moves.map(a=>a.category)).size===1)answer.append(txt('Rakip '+san(g.fen(),r.reply)+' oynarsa her yasal cevabın sonucu korur. Bu adım puansız.'))
 if(value>=0)record('tablebase',t.id,ok,{group:'tablebase',started,type:'tb6',label:t.name})
 const best=current.moves.filter(x=>-wdl(x.category)===value)
 add(answer,h('Sonucu koruyan hamleler',3),txt(best.map(x=>x.san).join(' · '),'coach6-move-log'),txt('Örnek hamle ile '+describe(current.fen,best[0].uci)),txt('Syzygy sonuçları en iyi karşı oyunu ve 50 hamle kuralını esas alır.','small muted'),outLink('Konumu incele','https://tablebase.lichess.ovh/standard?fen='+encodeURIComponent(current.fen)))
 if(t.source?.startsWith('https://'))answer.append(outLink('Veri kaynağı',t.source))
 }
}
function deviation(param){
 const t=deviations.find(x=>x.id===param)||deviations.find(x=>x.family===param)||deviations[0]
 const same=deviations.filter(x=>x.family===t.family&&x.side===t.side),g=new Chess(t.fen),here=token,started=Date.now()
 const board=boardUI(g,handle,{last:t.last}),panel=card('Sıra sende · '+tur(t.side),t.history),fb=$('div')
 intro('Beklenmedik açılış hamlesi','Rakip, uygulamadaki 200 açılış dizisinin dışına çıktı. Bu hamle başka bir açılışta biliniyor olabilir.')
 const jump=(family,side)=>route('deviation:'+deviations.find(x=>x.family===family&&x.side===side).id)
 add(V,row(field('Çalışılan açılış',sel([...new Set(deviations.map(x=>x.family))].map(k=>[k,k]),t.family,v=>jump(v,t.side))),field('Rengim',sel([['w','Beyaz'],['b','Siyah']],t.side,v=>jump(t.family,v))),field('Konum',sel(same.map((x,i)=>[x.id,String(i+1)]),t.id,v=>route('deviation:'+v)))))
 add(panel,txt('Rakip '+describe(t.before,t.last)),txt('Neyi tehdit ediyor? Önce kendi taşlarının güvende olup olmadığına bak. Sonra tahtada cevabını oyna.'),fb,row(go('Sıradaki konum','deviation:'+same[(same.indexOf(t)+1)%same.length].id,true),go('Yeniden dene','deviation:'+t.id),go('Repertuvar','repertoire:'+encodeURIComponent(t.family))))
 add(V,add($('div','game-layout'),board.shell,panel))
 async function handle(m){
 if(activeEngine)return
 board.lock();play(g,m);board.last(m);result(fb,'Stockfish cevabını karşılaştırıyor…')
 let sf
 try{
 sf=activeEngine=new window.StockfishClient()
 const best=await sf.evaluate(t.fen,{ms:850}),actual=best.move===m?best:await sf.evaluate(t.fen,{ms:850,searchmoves:m})
 if(token!==here)return
 if(!best.move||!best.depth||!actual.depth||actual.move!==m)throw Error()
 const ok=loss(best,actual)<=65
 record('deviation',t.id,ok,{group:'opening',started,type:'dev10',label:t.family+' · Sürpriz hamle'})
 result(fb,ok?'İyi cevap! Şimdi rakibin devamını düşün.':'Daha güçlü bir cevap var. Aşağıdaki devamları karşılaştır.',ok?'good':'bad')
 add(panel,h('Senin hamlen · '+san(t.fen,m)+' ('+scoreText(actual)+')',3),txt(pvSan(t.fen,actual.pv?.slice(0,6)),'coach6-move-log'),h('Motorun seçimi · '+san(t.fen,best.move)+' ('+scoreText(best)+')',3),txt(idea(t.fen,best.move)),txt(pvSan(t.fen,best.pv?.slice(0,6)),'coach6-move-log'),txt(tur(t.side)+' açısından kısa analiz. Piyon cinsinden en çok 0,65 fark kabul edilir. Motorun önerisi daha uzun analizde değişebilir.','small muted'))
 }catch{if(token===here){g.undo();board.last(t.last);board.lock(false);result(fb,'Analiz tamamlanamadı. Hamleni tekrar oyna. Puan değişmedi.','bad')}}
 finally{if(sf&&activeEngine===sf){sf.close();activeEngine=null}}
 }
}
const lines=repertoire.map(r=>{const g=new Chess();try{for(const m of r.san.split(/\s+/))g.move(m);return {...r,moves:g.history({verbose:true}).map(uci)}}catch{return null}}).filter(Boolean);
function opening(param,personal=''){V.append(go('Maçlarıma göre öner','insights'),go('Beklenmedik hamlelere çalış','deviation:'+encodeURIComponent(lines.find(l=>l.id===param)?.family||param||''),true));const families=[...new Set(lines.map(x=>x.family))],specific=lines.find(l=>l.id===param),family=specific?.family||families.includes(param)&&param||families[0],all=lines.filter(x=>x.family===family),pref=getState().preferences.branches[family];let selected=new Set(pref?.filter(id=>all.some(a=>a.id===id))||all.map(x=>x.id));if(specific)selected=new Set([specific.id]);intro('Kişisel açılış repertuvarı','200 açılış varyantından kendi oynayacaklarını seç. Aynı konumda repertuvarına dahil farklı hamleler kabul edilir; rakibin cevabı seçilen dallardan gelir.');const p=card('Açılış ailesi'),familySel=sel(families.map(f=>[f,f]),family,f=>route('repertoire:'+encodeURIComponent(f))),variants=$('div','coach6-scroll'),side=sel([['w','Beyazla çalış'],['b','Siyahla çalış']],personal||'w'),start=btn('Dalları antrenmana al',()=>drill(all.filter(x=>selected.has(x.id)),side.value),'btn primary');function save(){change(s=>s.preferences.branches[family]=[...selected]);start.disabled=!selected.size}for(const r of all){const ck=$('input');ck.type='checkbox';ck.checked=selected.has(r.id);ck.onchange=()=>{ck.checked?selected.add(r.id):selected.delete(r.id);save()};variants.append(add($('label','coach6-branch'),ck,add($('span'),$('strong','',r.name),$('div','muted small',r.eco+' · '+r.san))))}add(p,field('Aile',familySel),variants,field('Taraf',side),row(start,btn('Seçilenleri listeme ekle',()=>{
 const saved=S.read('sk-lines11',{})
 for(const id of selected)saved[side.value+'-'+id]=side.value
 if(S.write('sk-lines11',saved))route('insights')
 else p.append(txt('Liste kaydedilemedi.'))
})));start.disabled=!selected.size;V.append(p);if(personal&&specific){drill([specific],personal);V.prepend(go('Repertuvarıma dön','insights'))}
 function drill(remaining,player){if(!remaining.length)return;V.replaceChildren();intro(family,'Seçilen '+remaining.length+' dal · '+tur(player)+' ile çalış');const game=new Chess(),startTime=Date.now(),panel=card('Repertuvar hamlesi'),fb=$('div','feedback'),status=$('p','muted'),log=$('p','coach6-move-log'),controls=$('div','row'),board=boardUI(game,handle,{orientation:player});let i=0,miss=0,assist=0,done=false;const layout=add($('div','game-layout'),board.shell,add(panel,status,log,fb,controls));V.append(layout);add(controls,btn('Repertuvar ipucu',()=>{if(done)return;assist++;const moves=next();result(fb,'Seçili devamlar: '+moves.map(m=>san(game.fen(),m)).join(' · '),'bad');board.hint(moves[0]?.slice(0,2)||'')}),go('Dalları değiştir','repertoire:'+encodeURIComponent(family)));function next(){return [...new Set(remaining.map(r=>r.moves[i]).filter(Boolean))]}function step(m){play(game,m);remaining=remaining.filter(r=>r.moves[i]===m);i++;board.last(m);log.textContent=game.history().join(' ')}function update(){status.textContent=remaining.length+' uyumlu dal · '+i+' yarım hamle';if(!next().length){done=true;board.lock();const r=remaining[0];record('opening',r.id,miss===0&&assist===0,{group:'opening',started:startTime,label:r.name,type:'opening6'});result(fb,(miss===0&&assist===0?'Yardımsız tamamlandı. ':'Varyant tamamlandı. Tekrar çalış. ')+r.name+' · '+r.plan,miss||assist?'bad':'good');controls.replaceChildren(go('Tekrar repertuvar','repertoire:'+encodeURIComponent(family),true));return}if(game.turn()!==player){step(choose(next()));update()}else result(fb,'Repertuvarındaki bir sonraki hamleyi seç.')}function handle(m){if(done)return;if(!next().includes(m)){miss++;board.draw();result(fb,'Bu hamle seçtiğin repertuvarın dışında. Satranç açısından yanlış olması gerekmez.','bad');return}step(m);update()}update()}
}
function dashboard(){intro('Gelişim ve tekrar','Yalnızca gerçekten tamamladığın çalışmalara dayalı ilerleme. Bu ölçümler resmî satranç derecesi değildir.');const s=getState(),a=s.attempts.filter(x=>!x.exam&&!['strategy','archive8','predict15'].includes(x.kind)&&!s.errors.some(e=>e.demo&&e.id===x.id)),d=due(),g=groupStats(),games=s.diagnoses.filter(x=>!x.demo);add(V,add($('div','topstats'),stat(a.length,'Tamamlanan deneme'),stat(a.length?Math.round(a.filter(x=>x.ok).length/a.length*100)+'%':'—','Yardımsız başarı'),stat(s.exams.filter(e=>e.passed).map(e=>e.band).filter((v,i,l)=>l.indexOf(v)===i).length+'/6','Geçilen seviye'),stat(games.length,'Kendi maç taraması')));const summary=$('div','coach6-summary'),topics=card('Konu bazında başarı','En az 3 denemeden sonra zayıf konu önerisi oluşur.'),repeat=card('Bugünkü aralıklı tekrar',d.length?d.length+' kart hazır.':'Bugün bekleyen yeni tekrar kartı yok.');for(const x of g){const pct=Math.round(x.ok/x.n*100);add(topics,txt(groups[x.k]+' · '+x.ok+'/'+x.n+' (%'+pct+')'),progress(pct))}if(!g.length)topics.append(txt('Henüz gerçek maç çözüm kaydı yok.','muted'));for(const r of d.slice(0,20))repeat.append(add($('div','review-row'),$('span','',r.label||r.id),go('Çöz',reviewRoute(r))));for(const e of s.errors.filter(e=>!a.some(x=>x.kind==='error'&&x.id===e.id)).slice(0,10))repeat.append(add($('div','review-row'),$('span','',e.theme+' · Yeni hata'),go('Çöz','errors:'+e.id)));add(summary,topics,repeat);V.append(summary);const level=card('Seviye yeterlilikleri');for(const c of curriculum){const t=readiness(s,c);level.append(add($('div','review-row'),add($('div'),h(c.name,3),txt('Temiz farklı konum: '+t.correct+'/'+c.min+' · '+(t.accuracy===null?'Henüz veri yok':'%'+t.accuracy+' doğru'),'small muted')),go(t.passed?'Geçildi':'Hedefleri gör','curriculum')))}V.append(add($('div','section'),level));const backup=card('İlerlemeyi yedekle','Antrenör kayıtları bu tarayıcıda saklanır. İsteğe bağlı eşitleme için Cihazlar bölümüne git. Eski akademi, maç kayıtları ve aralıklı tekrar tarihleri için ayrıca Ustalık 5.0 yedeğini kullan.');const file=$('input');file.type='file';file.accept='.json';file.hidden=true;const feedback=$('div','feedback');feedback.hidden=true;file.onchange=async()=>{try{const data=JSON.parse(await file.files[0].text());if(data.format!=='satranc-kasifi-v6')throw Error('Geçersiz yedek');mergeV6(data.data);result(feedback,'Yedek birleştirildi. Sayfayı yenileyerek sonuçları gör.','good')}catch(e){result(feedback,'Yedek yüklenemedi: '+e.message,'bad')}};add(backup,row(btn('Antrenör JSON yedeği indir',()=>{const blob=new Blob([JSON.stringify({format:'satranc-kasifi-v6',data:getState()},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=$('a');a.href=url;a.download='satranc-kasifi-6-yedek.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},'btn primary'),btn('Antrenör JSON yedeği yükle',()=>file.click()),link('Önceki akademi','mastery.html')),file,feedback);V.append(add($('div','section'),backup))}
function render(){clearInterval(visionTimer);quiet();token++;if(activeEngine){activeEngine.close();activeEngine=null}V.replaceChildren();let [page,...tail]=(location.hash.slice(1)||'home').split(':'),param;try{param=decodeURIComponent(tail.join(':'))}catch{param=''}nav10(page);window.scrollTo(0,0);try{if(page==='continue19')continue19();else if(page==='vault')vault18();else if(page==='weekly')weekly18();else if(page==='depth')depth18(param);else if(page==='stories')stories18();else if(page==='tale'&&/^\d$/.test(param)&&tales[param])movie12(tales[param][0],+param);else if(page==='mylesson')myLesson17(param);else if(page==='think')think16();else if(page==='plans16')plan16(param);else if(page==='mind')mind16();else if(page==='tracking')track16();else if(page==='device')device16();else if(page==='predict')predict15(param);else if(page==='transfer')transfer15();else if(page==='recover')recover15(param);else if(page==='profiles')profiles14();else if(page==='studio')studio14(V);else if(page==='pace')coach14();else if(page==='break14')break14();else if(page==='focus14')drill14();else if(page==='film')movie12(+param);else if(page==='films')library12(param);else if(page==='listen')listen13(param);else if(page==='trends')trends13();else if(page==='measure')measure12(param==='run');else if(page==='validate')validation12();else if(page==='offline')offline12();else if(page==='adventure')adventure11(param===''?undefined:+param);else if(page==='quest')quest11(param);else if(page==='boss'||page==='duel')finishBoard11(param,page==='boss');else if(page==='insights')insights11().catch(()=>{if(location.hash==='#insights')V.append(txt('Kayıtları okuyamadım. Maç günlüğünü kontrol et.'))});else if(page==='personal')opening(param.slice(2),param[0]==='b'?'b':'w');else if(page==='home')today10();else if(page==='learn')learn10();else if(page==='camp')camp10();else if(page==='parent')parent10();else if(page==='year')year10();else if(page==='skills')skills10();else if(page==='skill')skill10(param);else if(page==='audit')audit9(param);else if(page==='deviation')deviation(param);else if(page==='calm')calm8();else if(page==='adaptive')adaptive8();else if(page==='vision')vision8();else if(page==='room')room8(Math.max(0,Math.min(199,+param||0)));else if(page==='badges')badges8();else if(page==='week')week();else if(page==='strategy')strategy(+param||0);else if(page==='tournament')tournament();else if(page==='report')report([7,30,90].includes(+param)?+param:30);else if(page==='sync')cloud();else if(page==='curriculum')levels();else if(page==='theory')theory(+param);else if(page==='exam')exam(+param);else if(page==='real')real(param);else if(page==='review')review();else if(page==='errors')errors(param);else if(page==='compare')compare(byId.get(param));else if(page==='finals')finals(param);else if(page==='repertoire')opening(param);else if(page==='progress')dashboard();else home()}catch(e){console.error(e);V.replaceChildren(h('Bir sorun oluştu',1),txt(e.message),go('Antrenöre dön','home',true))}}
window.addEventListener('hashchange',render);

function strategy(index=0){
 const [title,seq,...opts]=plans[index]||plans[0],g=new Chess()
 for(const m of seq.split(' '))g.move(m)
 const fen=g.fen(),turn=g.turn(),panel=card('Bir plan seç'),feedback=$('div','feedback'),options=$('div'),board=boardUI(g,move)
 V.append(go('200 usta konumunu incele','room'));intro('Plan atölyesi','Aynı konumda birkaç iyi fikir olabilir. Önce rakibin tehdidini bul. Sonra bir planı tahtada dene.')
 const select=sel(plans.map(([t],i)=>[i,t]),index,v=>route('strategy:'+v))
 add(V,field('Konum',select),add($('div','game-layout'),board.shell,panel))
 add(panel,h(title),txt(tur(turn)+' oynar. Hamleni seç veya aşağıdaki örneklerden birine dokun.'),options,feedback)
 result(feedback,'Hamlen hangi taşını daha etkin yapacak?')
 const choices=opts.map(o=>o.split('|'))
 const follow=$('div','coach6-explain');follow.hidden=true;panel.append(follow)
 for(const [m] of choices)options.append(btn(m,()=>move(uci(new Chess(fen).move(m))),'answer'))
 let first=true,checking=false
 async function move(m){
 if(checking)return
 g.load(fen);const played=play(g,m),ex=choices.find(x=>x[0]===played.san)
 board.last(m);board.lock()
 let verdict=ex?'near':'unknown'
 if(!ex){
 const here=token;checking=true
 result(feedback,'Fikrini motorla kontrol ediyorum…')
 verdict=await assess18(fen,m);checking=false
 if(token!==here||g.fen()!==played.after)return
 }
 result(feedback,played.san+' · '+(ex?.[1]||((verdict==='near'?'Bu da güçlü bir seçenek. ':verdict==='different'?'Kısa incelemede motor başka bir hamleyi tercih etti. ':'Motor kesin bir sonuca ulaşamadı. Bu deneme puanlanmadı. ')+idea(fen,m))))
 follow.hidden=false;follow.replaceChildren(txt('Şimdi rakibin en güçlü cevabını düşün. Sonraki hamlede hangi taşını iyileştireceksin?'),btn('Planı üç hamle boyunca izle',async e=>{
 const here=token,position=g.fen();if(activeEngine)return;e.currentTarget.disabled=true
 let sf
 try{sf=activeEngine=new window.StockfishClient();const ev=await sf.evaluate(position,{ms:1200})
 if(token!==here||position!==g.fen())return
 const steps=(ev.pv||[]).slice(0,6);if(!steps.length)throw Error()
 const next=btn('Sonraki hamle',()=>{const m=steps.shift(),before=g.fen();play(g,m);board.last(m);follow.insertBefore(txt(tur(new Chess(before).turn())+' · '+describe(before,m)),next)
 if(!steps.length){next.disabled=true;follow.append(txt('İlk amacına ulaştın mı? Şimdi en az çalışan taşı bul.'))}})
 follow.replaceChildren(txt('Motorun örnek devamı. Her adımda önce kendi tahminini yap.'),next)
 }catch{if(here===token)follow.textContent='Devam hesaplanamadı. Konumu geri alıp yeniden dene.'}
 finally{if(sf&&activeEngine===sf){sf.close();activeEngine=null}}
 }))
 if(first&&verdict!=='unknown'){first=false;attempt({kind:'strategy',id:'plan-'+index,group:'strategy',ok:verdict==='near',sec:0})}
 }
 add(panel,row(btn('Konumu geri al',()=>{follow.hidden=true;follow.replaceChildren();g.load(fen);board.last('');board.lock(false);result(feedback,'Başka bir plan dene.')}),btn('İki hamleyi karşılaştır',()=>{V.replaceChildren();compare({id:'plan-'+index,fen,group:'strategy'})}),go('Sonraki konum','strategy:'+((index+1)%plans.length),true)))
}
function week(){V.append(row(go('Hafıza oyunu','vision'),go('Uyarlamalı antrenman','adaptive',true)));
 const state=getState(),level=nextStage().id,tests=retained(state.attempts),weak=groupStats().filter(x=>x.n>=3).sort((a,b)=>a.ok/a.n-b.ok/b.n)[0]
 const group=weak?.k||'mate',remaining=tests.flatMap(x=>x.pending),err=state.errors.filter(x=>!x.demo).reverse().find(e=>!state.attempts.some(x=>x.id===e.id&&x.ok&&x.ts>e.ts))
 intro('Haftalık çalışma planım',state.preferences.minutes+' dakikalık çalışmalar için öneriler. Konular son sonuçlarına göre güncellenir.')
 const today=new Date(),dayIndex=(today.getDay()+6)%7
 const daily=[['Taktik',groups[group],()=>{filters.group=group;filters.master=false;route('real:band-'+level)},'real'],['Plan kur','İki farklı planı tahtada dene.',()=>route('strategy:'+level*2),'strategy'],['Açılış','Seçtiğin bir varyantı tamamla.',()=>route('repertoire'),'opening'],['Oyun sonu','Kazancı veya beraberliği koru.',()=>route('finals'),'tablebase'],['Hataları incele',err?err.theme:'Bir maçını analiz et.',()=>route(err?'errors:'+err.id:'review'),'error'],['Yeni konum','Seviyende bir maç bulmacası çöz.',()=>{filters.group='all';route('real:band-'+level)},'real'],['Tekrar',remaining.length?'Hatırlama çalışması':'Bir plan daha dene.',()=>route(remaining.length?'real:'+remaining[0]:'strategy:1'),remaining.length?'real':'strategy']]
 const list=$('div','coach6-list')
 daily.forEach(([name,desc,fn,kind],i)=>{
 const dt=new Date(today);dt.setDate(dt.getDate()+i-dayIndex)
 const same=x=>new Date(x.ts).toDateString()===dt.toDateString()
 const done=state.attempts.some(x=>x.kind===kind&&same(x)&&!x.exam)||(kind==='error'&&state.diagnoses.some(x=>!x.demo&&same(x)))
 const el=card(dt.toLocaleDateString('tr-TR',{weekday:'long',day:'numeric',month:'short'})+' · '+name,desc)
 if(i===dayIndex)el.classList.add('today7')
 add(el,row(btn(done?'Yeniden çalış':'Başla',fn,'btn primary'),$('span','muted',done?'Bu alanda çalışma var':i===dayIndex?'Bugün':'')));list.append(el)})
 add(V,list,h('Hatırlama kontrolleri'),txt('İlk yardımsız çözümden sonraki 7–29, 30–89 ve 90+ gün aralıklarında aynı konumdaki ilk tamamlanan deneme ölçülür.'))
 for(const x of tests){const el=card(x.n+'. gün',x.tested.length?x.correct+' / '+x.tested.length+' yardımsız doğru':'Henüz sonuç yok.');if(x.pending.length)el.append(go(x.pending.length+' konum hazır','real:'+x.pending[0],true));V.append(el)}
}
function tournament(){V.append(link('Üç turlu antrenman kupası','play.html?cup=1','btn primary'));
 intro('Turnuva günlüğü','Gerçek maçın sonucunu kendi rengin açısından kaydet. Rakibin adını yazmana gerek yok.')
 const form=$('form','card'),when=$('input'),pgn=$('textarea'),note=$('input'),color=sel([['w','Beyaz'],['b','Siyah']],'w'),score=sel([['1','Kazandım'],['0.5','Berabere'],['0','Kaybettim']],'1'),topic=sel(Object.entries(groups).slice(0,7),'tactic'),fb=$('div'),dateNow=new Date()
 when.type='date';when.required=true;when.max=when.value=new Date(+dateNow-dateNow.getTimezoneOffset()*60000).toISOString().slice(0,10)
 note.maxLength=120;pgn.maxLength=100000;pgn.rows=4
 const save=$('button','btn primary','Maçı kaydet');save.type='submit'
 for(const [n,f] of [['Tarih',when],['Rengim',color],['Sonuç',score],['En çok zorlandığım konu',topic],['Bir sonraki maçta ne yapacağım? (isteğe bağlı)',note],['PGN hamleleri (isteğe bağlı)',pgn]])form.append(add($('div','field'),field(n,f)))
 add(form,save,fb);V.append(form)
 form.onsubmit=e=>{e.preventDefault();try{
 let moves='',start=''
 if(pgn.value.trim()){const game=new Chess();game.loadPgn(pgn.value.trim());const hist=game.history({verbose:true});if(!hist.length||hist.length>400)throw Error('1–400 yarım hamleli bir maç gir.');moves=hist.map(uci).join(' ');start=hist[0].before
 const res=game.getHeaders().Result
 if(['1-0','0-1','1/2-1/2'].includes(res)&&+score.value!==(res==='1/2-1/2'?0.5:Number(res===(color.value==='w'?'1-0':'0-1'))))throw Error('PGN sonucu ile seçilen renk ve puanı kontrol et.')
 if(getState().matches.some(r=>r.date===when.value&&r.moves===moves&&r.color===color.value&&r.start===start)&&!confirm('Aynı tarih ve hamlelerle kayıt var. Ayrı bir maç olarak kaydedilsin mi?'))return}
 change(s=>{s.matches=[{id:crypto.randomUUID(),date:when.value,ts:Date.now(),color:color.value,score:+score.value,topic:topic.value,note:note.value,moves,start},...(s.matches||[])].slice(0,150)});route('tournament')
 }catch(err){result(fb,'Kayıt yapılamadı. '+err.message,'bad')}}
 V.append(focusBox18());const history=getState().matches||[]
 if(history.some(x=>x.moves))V.append(go('Maçlarımda taktik ara','transfer',true))
 for(const r of history){const el=card(r.date+' · '+tur(r.color)+' · '+(r.score===1?'Galibiyet':r.score===0?'Mağlubiyet':'Beraberlik'),groups[r.topic]+' · '+r.note)
 if(r.moves)el.append(btn('Stockfish ile incele',()=>{const game=new Chess(r.start);for(const m of r.moves.split(' '))play(game,m);(globalThis.skSession14||sessionStorage).setItem('sk-coach6-pgn',JSON.stringify({pgn:game.pgn(),side:r.color}));location.href='coach6.html?match='+r.id+'#review'}))
 el.append(btn('Bu konuyu çalış',()=>{filters.group=r.topic;filters.master=false;route('real:band-'+nextStage().id)}));V.append(el)}
}
function report(days=30){
 intro('Veli ve antrenör raporu','Sadece bu antrenör bölümündeki tamamlanmış çalışmalar kullanılır. Sonuçlar resmî derece veya başarı tahmini değildir.')
 const s=getState(),now=Date.now(),list=s.attempts.filter(x=>x.kind==='real'&&!x.exam),current=period(list,now,days),past=period(list,now-days*day,days),rate=x=>x.total?Math.round(100*x.correct/x.total)+'%':'Veri yok'
 add(V,row(...[7,30,90].map(n=>go(n+' gün','report:'+n,n===days)),btn('Yazdır / PDF',()=>window.print())),add($('div','topstats'),stat(current.days,'Bulmaca çalışılan gün'),stat(current.total,'Bulmaca denemesi'),stat(rate(current),'Yardımsız doğru'),stat(rate(past),'Önceki '+days+' gün · '+past.total+' deneme')))
 performance9(s,days)
 const transfer=results15(),rollup=card('Maçta uygulama · Son 10 kayıt',transfer.reports.length+' maç tarandı. Bulmaca ve maç zorlukları farklı olabilir.')
 for(const r of transfer.stats){
 const n=r.hits+r.misses.length
 if(n)add(rollup,txt(tactics[r.type][0]+' · Maçta '+r.hits+'/'+n+' · İlk denemede bulmaca '+(r.n?r.ok+'/'+r.n:'verisi yok')))
 }
 add(rollup,go('Taktik raporunu aç','transfer'));V.append(rollup)
 const recent=list.filter(x=>x.ts>now-days*day),games=(s.matches||[]).filter(r=>Date.parse(r.date+'T23:59:59')>now-days*day),topics=Object.entries(groups).slice(0,7).map(([k,name])=>({k,name,...period(recent.filter(a=>a.group===k),now,days),games:games.filter(r=>r.topic===k).length})).filter(x=>x.total||x.games)
 const weak=topics.filter(x=>x.total>=3).sort((a,b)=>a.correct/a.total-b.correct/b.total)[0]
 add(V,card('Birlikte çalışılacak konu',weak?weak.name+' alanında '+weak.total+' denemenin '+weak.correct+' tanesi yardımsız. Yeni bir konum açın ve “Rakip ne yapmak istiyor?” diye sorun.':'Öneri için aynı konuda en az üç tamamlanmış deneme gerekiyor.'),h('Antrenman ve turnuva'))
 V.append(txt(games.length?games.length+' maç · '+games.reduce((n,r)=>n+r.score,0)+' puan. Zorlanılan konular oyuncunun kendi değerlendirmesidir.':'Bu dönemde kaydedilmiş turnuva maçı yok.'))
 for(const t of topics){const el=card(t.name,(t.total?t.correct+'/'+t.total+' yardımsız doğru':'Henüz bulmaca yok')+' · '+t.games+' maçta zorlanıldı');if(t.total)el.append(progress(t.correct/t.total*100));V.append(el)}
 add(V,h('Kalıcı öğrenme · tüm dönemler'))
 for(const x of retained(list))V.append(txt(x.n+'. gün · '+(x.tested.length?x.correct+'/'+x.tested.length+' yardımsız doğru':'Henüz ölçülmedi')+' · '+x.pending.length+' bekleyen konum'))
 const mem=s.attempts.filter(x=>x.kind==='memory'&&x.ts>now-days*day),study=s.attempts.filter(x=>x.kind==='archive8'&&x.ts>now-days*day)
 V.append(card('Hafıza ve strateji',(mem.length?mem.filter(x=>x.ok).length+' / '+mem.length+' doğru hafıza turu':'Henüz hafıza turu yok')+' · '+new Set(study.map(x=>x.id)).size+' farklı usta konumu incelendi.'))
 const exams=s.exams.filter(x=>x.ts>now-days*day)
 add(V,card('Sınav ve maç değerlendirmesi',exams.length+' sınavdan '+exams.filter(x=>x.passed).length+' tanesi geçildi. '+s.diagnoses.filter(x=>!x.demo&&x.ts>now-days*day).length+' kişisel maç taraması yapıldı.'),row(go('Haftalık plan','week',true),go('Turnuva kaydet','tournament'),go('Cihazlar','sync')))
}
let syncing=false
async function syncNow(){
 if(family14.current.id!=="main")return
 if(syncing)return
 syncing=true
 const status=t=>{const el=document.getElementById('syncStatus');if(el)el.textContent=t}
 status('Kayıtlar birleştiriliyor…')
 try{
 for(let i=0;i<3;i++){
 const res=await fetch('/api/progress',{cache:'no-store'})
 if(!res.ok)throw Error('Hesaba erişilemedi.')
 const {revision,data}=await res.json()
 if(data)mergeV6(data)
 const state=getState()
 const saved=await fetch('/api/progress',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision,data:state})})
 if(saved.status===409)continue
 if(!saved.ok)throw Error(saved.status===413?'Yedek boyutu sınırı aşıldı.':'Sunucuya kayıt yapılamadı.')
 ;(globalThis.skLocal14||localStorage).setItem('sk-last7',new Date().toLocaleString('tr-TR'));status('Eşitlendi · '+(globalThis.skLocal14||localStorage).getItem('sk-last7'));return
 }
 throw Error('Başka cihazda değişiklik var. Yeniden dene.')
 }catch(e){status('Eşitleme tamamlanamadı. '+e.message+' Yerel kayıtlar korunuyor.')}
 finally{syncing=false}
}
function cloud(){
 V.append(go('Tüm profiller için aile yedeği','vault',true))
 if(family14.current.id!=='main'){intro('Yerel profil','Ana profil eşitlemesi bu profili kapsamaz. Aile yedeği ile tüm profilleri kaydedebilirsin.');return V.append(go('Profiller','profiles'))}
 intro('Cihazlar arası eşitleme','Aynı hesapla kullandığın her cihazda açabilirsin. Varsayılan olarak kapalıdır.')
 const box=card('Hesabımda sakla','Antrenör denemeleri, sınavlar, hata kartları, maç tarama özetleri ve turnuva günlüğündeki notlar ile hamleler özel site veritabanına kaydedilir. Eski akademi, tekrar tarihleri ve bilgisayara karşı oynanan maç arşivi cihazda kalır.')
 const status=txt('Son başarılı eşitleme · '+((globalThis.skLocal14||localStorage).getItem('sk-last7')||'Henüz yok'));status.id='syncStatus'
 const toggle=btn('',()=>{const enable=(globalThis.skLocal14||localStorage).getItem('sk-sync7')!=='on';(globalThis.skLocal14||localStorage).setItem('sk-sync7',enable?'on':'off');label();if(enable)syncNow();else status.textContent='Bu cihazda kapalı. Önceki bulut kaydı korunur.'},'btn primary')
 const manual=btn('Şimdi eşitle',syncNow)
 function label(){const on=(globalThis.skLocal14||localStorage).getItem('sk-sync7')==='on';toggle.textContent=on?'Bu cihazda kapat':'Aç ve eşitle';manual.disabled=!on}
 label();add(box,row(toggle,manual),status,txt('Açıkken bu sayfa yüklenince ve kayıtlar değişince eşitlenir. Sonuçları görmek için raporu yeniden aç.','small muted'));V.append(box)
}
let syncTimer
window.addEventListener('coach-saved',()=>{if(!syncing&&(globalThis.skLocal14||localStorage).getItem('sk-sync7')==='on'){clearTimeout(syncTimer);syncTimer=setTimeout(syncNow,1200)}})
if((globalThis.skLocal14||localStorage).getItem('sk-sync7')==='on')syncNow()

let visionTimer,voiceOn=S.read('sk-audio12',false)
function read8(t){narrate(t)}
function talk8(){
 const bar=$('div','voice8'),msg=$('span','small muted');msg.id='voiceStatus'
 const current=()=>V.querySelector('.caption12,.feedback:not([hidden])')?.innerText||V.querySelector('p')?.innerText||V.innerText.slice(0,240)
 bar.addEventListener('click',e=>{if(e.target.closest('button'))V.querySelector('[data-pause-film]')?.click()},true)
 bar.addEventListener('change',e=>{if(e.target===bar.querySelector('select'))V.querySelector('[data-pause-film]')?.click()},true)
 const toggle=btn('',()=>{voiceOn=!voiceOn;S.write('sk-audio12',voiceOn);update();if(voiceOn)read8(current());else quiet()})
 function update(){toggle.textContent=voiceOn?'Sesli koç açık':'Sesli koç kapalı';toggle.setAttribute('aria-pressed',voiceOn)}
 const settings=voiceOptions()
 settings.querySelector('summary').textContent='Ses seçenekleri'
 settings.querySelector('summary').after(row(btn('Tekrar dinle',()=>read8(current())),btn('Sesi durdur',quiet)))
 update();add(bar,toggle,settings,msg);V.before(bar)
}
function adaptive8(){
 const weak=topicsDue(getState().attempts,practice)
 if(weak&&getState().attempts.at(-1)?.group!==weak)return skill10(weak)
 const s=getState(),{target,used}=adapt(s.attempts,practice),fresh=practice.filter(p=>!used.has(p.id))
 const a=(fresh.length?fresh:practice).slice().sort((x,y)=>Math.abs(x.rating-target)-Math.abs(y.rating-target))
 const p=choose(a.slice(0,14))
 filters={band:p.band,master:false,group:'all'}
 puzzle(p,null,true)
 V.prepend(txt('Kişisel çalışma · Hedef zorluk '+target+' · Bulmaca puanı, oyuncu derecesi değildir.','tag'))
}
function earned8(){
 const a=getState().attempts,goal=Number((globalThis.skLocal14||localStorage).getItem('sk-goal8'))||3,today=new Date().toDateString()
 const n=daily(history10()).length
 const el=card(n>=goal?'Bugünkü hedef tamam!':'Günlük hedefim',n+' / '+goal+' farklı çalışma')
 add(el,progress(n/goal*100),row(go('Sıradaki bulmaca','adaptive',true),go('Rozetlerim','badges')))
 return el
}
function badges8(){
 intro('Rozetlerim','Her farklı konum bir kez sayılır. Rozetler son 5.000 antrenör kaydından hesaplanır.')
 const select=sel([1,2,3,4,5,6,8,10].map(n=>[n,n+' çalışma']),(globalThis.skLocal14||localStorage).getItem('sk-goal8')||3,v=>{(globalThis.skLocal14||localStorage).setItem('sk-goal8',v);render()})
 add(V,field('Günlük hedef',select),earned8())
 const grid=$('div','mast-grid')
 for(const x of medals(getState().attempts)){const b=card((x.n>=x.goal?'★ ':'')+x.title,x.n+' / '+x.goal+' '+x.what);if(x.n>=x.goal)b.classList.add('won8');add(b,progress(x.n/x.goal*100));grid.append(b)}
 V.append(grid)
}
function vision8(){
 const a=getState().attempts.filter(x=>x.kind==='memory').slice(-5),lvl=a.length>=4&&a.filter(x=>x.ok).length>=4?2:a.filter(x=>x.ok).length>=2?1:0
 intro('Hafıza oyunu','Taşların yerlerine dikkat et. Tahta kapanınca sorulan taşın karesine dokun.')
 const level=sel([[0,'Kolay · 4 taş · 10 saniye'],[1,'Orta · 6 taş · 8 saniye'],[2,'Zor · 9 taş · 6 saniye']],lvl)
 const panel=card('Hazır mısın?'),layout=$('div','game-layout'),shell=$('div','board-shell coach6-board'),board=$('div','board'),caption=$('div','board-caption','Beyazlar aşağıda'),fb=$('div','feedback'),actions=row()
 let mode='idle',target,tiles=[],question,start,limit,roundId
 const squares=Array.from({length:64},(_,j)=>'abcdefgh'[j%8]+(8-(j>>3)))
 function draw(){board.replaceChildren();squares.forEach((sq,j)=>{
 const p=tiles.find(x=>x.square===sq),show=mode==='look'||mode==='end'
 const b=btn('',()=>answer(sq),'sq '+((j+(j>>3))%2?'dark':'light')+(mode==='end'&&sq===target.square?' sel':''))
 b.disabled=mode!=='ask';b.setAttribute('aria-label',sq+(p&&show?' '+tur(p.color)+' '+names8[p.type]:''))
 if(p&&show)b.append($('span','piece '+(p.color==='w'?'white':'black'),pieces[p.type]))
 if(j%8===0)b.append($('span','rank',sq[1]));if(j>=56)b.append($('span','file',sq[0]));board.append(b)
 })}
 function begin(){
 mode='look';level.disabled=true;const l=+level.value;limit=10-2*l
 const r=choose(rooms),pool=new Chess(r.fen).board().flat().filter(Boolean)
 const distinct=[...new Map(pool.map(p=>[p.color+p.type,p])).values()]
 if(distinct.length<[4,6,9][l]){begin();return}
 tiles=[];while(tiles.length<[4,6,9][l])tiles.push(distinct.splice(Math.floor(Math.random()*distinct.length),1)[0])
 target=choose(tiles);question=tur(target.color)+' '+names8[target.type]+' hangi karedeydi?'
 roundId='mem-'+tiles.map(t=>t.square+t.color+t.type).join('')+target.square
 draw();actions.replaceChildren(btn('Hazırım, gizle',hide));result(fb,'Taşlara bak. Renklerini ve karelerini hatırla.')
 caption.textContent=limit+' saniye';const end=Date.now()+limit*1000
 visionTimer=setInterval(()=>{const left=Math.ceil((end-Date.now())/1000);if(left<=0)hide();else caption.textContent=left+' saniye'},200)
 }
 function hide(){clearInterval(visionTimer);mode='ask';start=Date.now();draw();caption.textContent=question;result(fb,question);actions.replaceChildren()}
 function answer(sq){if(mode!=='ask')return;mode='end';level.disabled=false;const ok=sq===target.square
 record('memory',roundId,ok,{started:start,group:'memory'});draw();caption.textContent='Doğru kare · '+target.square
 result(fb,(ok?'Harika! ':'Sen '+sq+' seçtin. ')+tur(target.color)+' '+names8[target.type]+' '+target.square+' karesindeydi.',ok?'good':'bad')
 actions.replaceChildren(btn('Yeni tur',begin,'btn primary'),go('Rozetlerim','badges'))}
 draw();add(actions,btn('Oyunu başlat',begin,'btn primary'));add(shell,caption,board);add(panel,field('Zorluk',level),fb,actions);result(fb,'Bu bir hafıza çalışması. Taşlar bir maç konumunun parçası.');add(V,add(layout,shell,panel))
}
function room8(i){
 const r=rooms[i]||rooms[0],g=new Chess(r.fen),panel=card('Sen nasıl oynardın?'),fb=$('div','feedback'),opts=row(),board=boardUI(g,show),after=row()
 intro('Ustaların kararları','Önce tahtada kendi hamleni dene. Ardından maçtaki kararı ve motorun farklı bir önerisini incele.')
 const pick=sel(rooms.map((x,j)=>[j,(j+1)+' · '+x.name]),i,v=>route('room:'+v))
 let counted=false
 function show(m){
 g.load(r.fen);play(g,m);board.last(m);board.lock()
 const source=m===r.move?'Maçta oynanan hamle':m===r.other?'Motorun alternatif hamlesi':'Senin hamlen'
 result(fb,source+' · '+describe(r.fen,m)+' '+idea(r.fen,m))
 if(!counted){counted=true;attempt({kind:'archive8',id:r.id,group:'strategy',ok:true,sec:0})}
 after.replaceChildren(btn('Geri al',()=>{g.load(r.fen);board.last('');board.lock(false);after.replaceChildren();result(fb,'Şimdi farklı bir hamle dene.')}))
 if(m===r.move)after.append(btn('Maçtaki cevabı göster',()=>{const fen=g.fen(),reply=g.move(r.reply);board.last(reply.lan);result(fb,'Rakibin cevabı · '+describe(fen,reply.lan)+' '+idea(fen,reply.lan));after.lastChild.remove()}))
 }
 add(opts,btn('Maçtaki hamle',()=>show(r.move)),btn('Başka bir fikir',()=>show(r.other)))
 add(panel,h(r.name,3),txt(tur(g.turn())+' oynar. Önce hangi taşın tehlikede olduğuna bak.'),fb,opts,after,txt('Alternatif, maçtaki hamle hariç tutularak Stockfish ile 10 derinlikte seçildi. İki hamlenin gücü farklı olabilir.','small muted'),row(btn('Adayları motorla ölç',()=>{V.replaceChildren();compare({id:r.id,fen:r.fen,group:'strategy'})}),go('Sonraki maç','room:'+((i+1)%rooms.length),true)))
 result(fb,'Bir taş ve gideceği kareyi seç.');add(V,field('Usta maçı',pick),add($('div','game-layout'),board.shell,panel))
}
async function explain8(fen,m,fb,board,controls,info,p,expected,miss,continuation){
 const id=token,g=new Chess(fen);play(g,m);board.lock();controls.hidden=true;info.replaceChildren()
 let sf,counter17
 try{
 if(g.isGameOver()){result(fb,feedback14(fen,m,expected));return}
 result(fb,'Rakibin cevabını inceliyorum…')
 sf=new window.StockfishClient();activeEngine=sf
 const ev=await sf.evaluate(g.fen(),{ms:550})
 if(id!==token||!ev.move)return
 counter17=ev.move;const reply=play(g,ev.move)
 const line='Rakip şöyle oynayabilir. '+describe(reply.before,ev.move)+' '+explainReply(fen,m,ev.move)
 result(fb,line,'bad')
 info.append(btn('Tehdidi okla göster',()=>{
 const demo=new Chess(fen);play(demo,m);const b=boardUI(demo,()=>{},{orientation:new Chess(fen).turn(),last:m});b.lock()
 b.arrow(ev.move)

 const exposed=demo.board().flat().filter(x=>x&&x.type!=='k'&&x.color!==demo.turn()&&demo.attackers(x.square,demo.turn()).length&&!demo.attackers(x.square,x.color).length)
 const close=()=>{b.shell.replaceWith(board.shell);controls.hidden=false;info.replaceChildren();result(fb,'Şimdi yeniden dene. Önce rakibin en güçlü cevabını düşün.')}
 board.shell.replaceWith(b.shell);controls.hidden=true
 info.replaceChildren(txt('Kırmızı ok rakibin olası cevabını gösteriyor.'+(exposed.length?' Saldırı altında ve korumasız olan taşlar · '+exposed.map(x=>x.square+' '+names8[x.type]).join(', '):'')),btn('Rakibin cevabı',e=>{b.arrow('');play(demo,ev.move);b.last(ev.move);e.currentTarget.disabled=true}),btn('Geri dön ve dene',close,'btn primary'))
 }),go('İki adayı karşılaştır','compare:'+p.id))
 }catch{if(id===token)result(fb,feedback14(fen,m,expected))}
 finally{if(activeEngine===sf){sf?.close();activeEngine=null}if(id===token){board.lock(false);controls.hidden=false
 info.prepend(btn('İki yolu izle',()=>compare17(fen,m,expected,counter17,continuation),'btn primary'))
 info.append(btn('Örnekteki fikri göster',()=>{board.arrow(expected);result(fb,describe(fen,expected)+' '+idea(fen,expected))}))
 if(miss>=2)add(info,txt('İstersen daha kısa bir örnek deneyelim.'),btn('Kolay bir ders',()=>{S.write('pace14',{mode:'easy',until:Date.now()+1200000});route(pick14().target)}),go('Mola ver','break14'))
 }}}

talk8();render();
function calm8(){
 const list=[
 ['Taşını kaybettin. Şimdi ne yaparsın?','Hemen bir taş almaya çalışırım.','Bir nefes alıp rakibin sıradaki tehdidini ararım.',1,'Son hamleyi değiştiremezsin. Şimdi şahının güvende olup olmadığına bak ve iki seçenek bul.'],
 ['Saatinde çok az zaman kaldı.','Önce şah tehdidine bakar, güvenli bir hamle seçerim.','Her seçeneği sonuna kadar hesaplarım.',0,'Süreni koru. Şah çekme, taş alma ve doğrudan tehditleri sırayla kontrol et.'],
 ['Rakibin çok hızlı oynuyor.','Ben de aynı hızda oynarım.','Kendi saatime bakıp kendi hızımda düşünürüm.',1,'Rakibin hızını taklit etmek zorunda değilsin. Hamleden önce bir kez daha tahtaya bak.'],
 ['Bir maç kaybettin. Sonraki tura nasıl hazırlanırsın?','Bir ders çıkarır, biraz dinlenip yeni maça odaklanırım.','Kaybettiğim hamleyi tur boyunca tekrar düşünürüm.',0,'Kendine bir hedef koy. Örneğin her hamleden önce rakibin tehdidini bul.'],
 ['Kazanmaya çok yakınsın.','Rakibin son tuzaklarına ve pat ihtimaline bakarım.','Hiç düşünmeden şah çekerim.',0,'Rakibin yasal hamlesi kalmaz ve şahı tehdit altında olmazsa oyun pat olur.'],
 ['Hiçbir iyi hamle göremiyorsun.','İlk gördüğüm piyonu sürerim.','Rakibin tehdidini ve en az çalışan taşımı bulurum.',1,'Önce tehdidi durdur. Acil tehlike yoksa oyuna katılmayan taşını daha iyi bir kareye getirmeyi düşün.']]
 intro('Maçta sakin kal','Altı kısa durumda ne yapacağını seç. Her denemeden sonra bir ipucu al.')
 let i=0,n=0;const el=card();V.append(el)
 function draw(){el.replaceChildren()
 if(i===list.length){add(el,h(n+' / 6 karar'),txt('Şimdi bir maçta şu soruyu dene. Rakibim son hamlesiyle neyi değiştirdi?'),row(link('Kupaya başla','play.html?cup=1','btn primary'),go('Tekrar çalış','calm')));return}
 const [q,a,b,k,t]=list[i],fb=$('div')
 add(el,txt((i+1)+' / 6','muted'),h(q))
 for(const [j,v] of [a,b].entries())el.append(btn(v,()=>{for(const button of el.querySelectorAll('button'))button.disabled=true;if(j===k)n++;result(fb,t,j===k?'good':'bad');el.append(btn(i===5?'Sonucu gör':'Devam',()=>{i++;draw()},'btn primary'))},'answer'))
 el.append(fb);if(voiceOn)read8(q+' '+a+' '+b)}
 draw()
}

function audit9(id){
 const key='sk-audit9',items=[...films.map(([name,f,line,...texts],i)=>({id:'movie-'+i,name:'Sesli ders · '+name,position:f==='start'?new Chess().fen():f,question:texts[0],answers:[],correct:-1,explanation:texts.slice(1).join(' '),line:pvSan(f==='start'?new Chess().fen():f,line.split(' '))})),...lessons,...planReview(),...tales.map(([i,name,q,...parts],j)=>({id:'tale18-'+j,name:'Öykü · '+name,position:films[i][1]==='start'?new Chess().fen():films[i][1],line:films[i][2],question:q,answers:[],correct:-1,explanation:parts.join(' ')}))],all=JSON.parse((globalThis.skLocal14||localStorage).getItem(key)||'[]'),find=x=>all.find(a=>a.id===x.id)
 const x=items.find(l=>l.id===id)||items.find(l=>!find(l))||items[0],old=find(x)
 const labels=['Satranç doğruluğu','Çocuk için anlaşılır dil','Zorluk düzeyi'],decisions=['Uygun','Düzeltme gerekli','Kararsızım']
 intro('Ders inceleme defteri','Uzman ve veli için · '+all.length+' / '+items.length+' ders incelendi. '+all.filter(a=>a.values.includes(decisions[1])).length+' derste düzeltme istendi. Kayıtlar bu tarayıcıda kalır. İnceleyen kişinin uzmanlığı doğrulanmaz.')
 const exportForm=btn('Antrenör inceleme formunu indir',()=>{
 const doc=reviewForm(items.map(l=>({...l,fen:lessonFen(l)})))
 const url=URL.createObjectURL(new Blob([doc],{type:'text/html;charset=utf-8'})),a=link('',url)
 a.download='Satranc-Ders-Inceleme.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
 })
 add(V,exportForm,txt('Form öğrenci verisi içermez. Antrenör dosyayı tarayıcıda açabilir. Geri gönderdiği JSON dosyasını aşağıdan yükleyin.','small muted'))
 const needs=items.filter(l=>find(l)?.values.includes(decisions[1]))
 if(needs.length){
 const todo=card('Düzeltme bekleyen dersler','Antrenör veya velinin işaretlediği dersleri yeniden inceleyebilirsin.')
 for(const l of needs)todo.append(go(l.name,'audit:'+l.id))
 V.append(todo)
 }
 const panel=card(x.name,x.question),layout=$('div','game-layout'),fen=lessonFen(x)
 if(fen){const b=boardUI(new Chess(fen),()=>{});b.lock();layout.append(b.shell)}
 add(V,field('Ders',sel(items.map(l=>[l.id,(find(l)?find(l).values.includes(decisions[1])?'⚠ ':'✓ ':'')+l.name]),x.id,v=>route('audit:'+v))),layout);layout.append(panel)
 x.answers.forEach((a,i)=>panel.append(txt((i===x.correct?'✓ ':'')+a)))
 if(x.id.startsWith('tale18-'))panel.append(go('Öyküyü izle','tale:'+x.id.slice(7)))
 if(x.id.startsWith('plan17-'))panel.append(go('Planı dene','plans16:'+x.id.slice(7)))
 if(x.id.startsWith('movie-'))panel.append(go('Dersi izle ve dinle','film:'+x.id.slice(6)))
 add(panel,txt(x.explanation,'coach6-explain'),x.line&&txt(x.line,'coach6-move-log'))
 const form=$('form','card'),name=$('input'),note=$('textarea'),fb=$('div'),controls=labels.map((l,i)=>sel([['','Seçiniz'],...decisions.map(k=>[k,k])],old?.values[i]||''))
 name.maxLength=48;name.value=old?.name||'';note.maxLength=1200;note.rows=3;note.value=old?.note||''
 for(const n of [name,note,...controls])n.required=true
 add(form,h(old?'Son değerlendirme · '+date(old.ts):'Yeni değerlendirme',3),field('İnceleyen (baş harfler yeterli)',name),row(...controls.map((c,i)=>field(labels[i],c))),field('Gerekçe ve varsa düzeltme önerisi',note),$('button','btn primary',old?'Değerlendirmeyi güncelle':'Kaydet'),fb)
 const write=a=>(globalThis.skLocal14||localStorage).setItem(key,JSON.stringify(a))
 form.onsubmit=e=>{e.preventDefault();if(!name.value.trim()||!note.value.trim())return result(fb,'İsim ve gerekçe girin.','bad')
 try{write([...all.filter(a=>a.id!==x.id),{id:x.id,name:name.value.trim(),note:note.value.trim(),values:controls.map(c=>c.value),ts:Date.now()}]);route('audit:'+x.id)}catch{result(fb,'Tarayıcıya kaydedilemedi.','bad')}}
 const file=$('input');file.type='file';file.accept='.json';file.hidden=true
 file.onchange=async()=>{try{
 const f=file.files[0];if(!f||f.size>500000)throw Error()
 const data=JSON.parse(await f.text());if(data.version!==9||!Array.isArray(data.rows)||!data.rows.length||data.rows.length>items.length)throw Error()
 const combined=new Map(all.map(a=>[a.id,a]))
 for(const {id,name,note,values,ts} of data.rows){
 if(!items.some(l=>l.id===id)||![name,note].every(v=>typeof v==='string'&&v.trim())||name.length>48||note.length>1200||!Number.isSafeInteger(ts)||ts<=0||ts>Date.now()+60000||!Array.isArray(values)||values.length!==3||!values.every(v=>decisions.includes(v)))throw Error()
 if(!combined.has(id)||combined.get(id).ts<ts)combined.set(id,{id,name,note,values,ts})}
 if(confirm('Daha yeni incelemeler önceki notların yerini alacak. Devam edilsin mi?')){write([...combined.values()]);render()}
 }catch{result(fb,'İnceleme dosyası okunamadı.','bad')}}
 add(V,form,row(btn('Sıradaki ders',()=>route('audit:'+items[(items.indexOf(x)+1)%items.length].id)),btn('Yazdır / PDF',()=>window.print()),btn('Notları indir',()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify({version:9,criteria:labels,rows:all})],{type:'application/json'})),a=link('',url);a.download='ders-inceleme.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
 }),file,btn('Notları yükle',()=>file.click())),txt('İndirilen dosya inceleyen adlarını ve notları içerir. Çocuğun bilgilerini notlara yazmayın.','small muted'))
}
function performance9(s,days){
 const matches=s.matches||[],end=new Date();end.setHours(0,0,0,0);end.setDate(end.getDate()+1)
 const box=card('Turnuvada gelişim','Günlüğe kaydettiğiniz maçlar esas alınır. Beraberlik yarım puandır. Her maçın son tamamlanan taraması kullanılır.')
 function window9(index){
 const from=new Date(end),to=new Date(end);from.setDate(from.getDate()-(index+1)*days);to.setDate(to.getDate()-index*days)
 const games=matches.filter(m=>{const d=new Date(m.date+'T00:00:00');return d>=from&&d<to})
 const scans=games.map(m=>s.diagnoses.filter(d=>d.matchId===m.id&&!d.demo&&d.scanned).sort((a,b)=>b.ts-a.ts)[0]).filter(Boolean)
 const total=scans.reduce((a,d)=>a+d.scanned,0),errors=scans.reduce((a,d)=>a+d.confirmed,0)
 const score=a=>a.length?Math.round(100*a.reduce((n,m)=>n+m.score,0)/a.length):null
 const pct=a=>a.length?'%'+score(a)+' ('+a.length+' maç)':'veri yok'
 add(box,h((index?'Önceki ':'Son ')+days+' gün · '+pct(games),3),txt(['w','b'].map(c=>tur(c)+' '+pct(games.filter(m=>m.color===c))).join(' · ')),txt(total?scans.length+' maçta '+total+' hamle tarandı. 100 hamlede '+(100*errors/total).toFixed(1)+' belirgin hata.':'Bu dönemde maçla eşleşen tarama yok.'))
 return {n:games.length,p:score(games)}
 }
 const a=window9(0),b=window9(1)
 add(box,txt(Math.min(a.n,b.n)<5?'Karşılaştırma için her iki dönemde de en az 5 maç bekleniyor.':'Puan oranı farkı '+(a.p>b.p?'+':'')+(a.p-b.p)+' yüzde puan. Rakip gücü ve oyun süresi sonuçları etkileyebilir. Bu fark eğitimin etkisini tek başına göstermez.'),row(go('Turnuva günlüğü','tournament',true),go('Ders inceleme defteri','audit')))
 V.append(box)
}

function icon10(id){
 const paths={home:'M3 10l9-7 9 7v10H15v-6H9v6H3Z',learn:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',play:'M4 21h16l-2-4H6zM7 17l1-7-3-2V3h4v3h2V3h3v3h2V3h3v5l-3 2 1 7M8 10h8',map:'M4 20V11m8 9V4m8 16v-6',parent:'M12 2l8 3v7q0 6-8 10-8-4-8-10V5zM8 12l3 3 5-6',arrow:'M4 12h15m-6-6 6 6-6 6',next:'M9 5l7 7-7 7',bolt:'M14 2L4 14h7l-1 8 10-13h-7z',eye:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',flag:'M5 22V3q4-2 8 0t8 0v10q-4 2-8 0t-8 0',check:'M4 12l5 5L20 6',cup:'M6 3h12v5a6 6 0 0 1-12 0zM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 14v6m-5 1h10',target:'M21 12a9 9 0 1 1-9-9m4 9a4 4 0 1 1-4-4m0 4 9-9m-1 4h-3V4'}
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[id]+'"/></svg>'
}
function nav10(page){
 document.body.classList.remove('boardFocus19')
 const old=document.getElementById('tools19');old?.remove()
 queueMicrotask(()=>{
 if(document.body.dataset.page!==page||!V.querySelector('.game-layout'))return
 if(!['real','focus14','film','tale','quest','think','plans16','depth','continue19','predict','strategy','recover'].includes(page))return
 const tools=row(),focus=btn('Tahtaya odaklan',()=>{
 const on=document.body.classList.toggle('boardFocus19')
 focus.textContent=on?'Tam görünüme dön':'Tahtaya odaklan';focus.setAttribute('aria-pressed',String(on))
 window.scrollTo(0,0)
 })
 tools.id='tools19'
 const listen=btn('Dinle',()=>{
 const t=V.querySelector('.caption12,.feedback:not([hidden])')?.innerText||V.querySelector('.board-caption')?.innerText
 if(t)read8(t)
 },'btn listen19')
 add(tools,go('Ana sayfa','home'),listen,focus)
 V.prepend(tools)
 })

 const avatar=document.querySelector('.avatar10')
 avatar.textContent=family14.current.name.slice(0,2).toLocaleUpperCase('tr')
 avatar.href='#profiles';avatar.setAttribute('aria-label','Profil değiştir · '+family14.current.name)
 document.body.classList.toggle('simple14',page==='home'&&S.read('home14','child')==='child')
 const nav=[['home','Bugün','home'],['learn','Öğren','learn'],['camp','Oyna','play'],['skills','Gelişim','map'],['parent','Veli','parent']]
 const active=nav.some(n=>n[0]===page)?page:['weekly','vault','device','profiles','studio','pace','measure','offline','validate','report','audit','sync','tournament'].includes(page)?'parent':['tracking','transfer','recover','trends','insights','progress','badges','year','week'].includes(page)?'skills':['adventure','quest','boss','duel','mind','calm'].includes(page)?'camp':'learn'
 document.body.dataset.page=page
 tabs.innerHTML=nav.map(([key,title,ic])=>'<a href="#'+key+'" '+(active===key?'aria-current="page"':'')+'>'+icon10(ic)+title+'</a>').join('')
}
function hub10(title,desc,items){
 intro(title,desc)
 const grid=$('div','grid10')
 for(const [label,url,caption,ic] of items){
 const a=link('',url.includes('.html')?url:'#'+url,'item10')
 a.innerHTML='<i>'+icon10(ic||'learn')+'</i><span><strong></strong><small></small></span>'+icon10('next')
 a.querySelector('strong').textContent=label;a.querySelector('small').textContent=caption
 grid.append(a)
 }
 if(items.length>=10)finder19(grid,items)
 V.append(grid)
}
function history10(){
 const beginner=S.read('sk-events-v4',[]).filter(x=>x&&x.id&&Number.isFinite(x.ts)).map(x=>({ts:x.ts,id:x.id,ok:x.clean,kind:'basic'}))
 return [...getState().attempts,...beginner].sort((a,b)=>a.ts-b.ts)
}
function profiles14(){
 const {current,family,choose}=window.family14
 intro('Kim oynuyor?','Her öğrencinin dersleri, maçları, ses ayarları ve tekrarları ayrıdır. Profiller bu tarayıcıyı kullanan herkes tarafından açılabilir.')
 const box=card('Öğrenciler'),fb=$('div','feedback')
 fb.hidden=true
 function apply(id,name){try{choose(id,name)}catch(e){result(fb,e.name==='QuotaExceededError'?'Cihazda boş alan kalmadı.':e.message,'bad')}}
 for(const p of family().list){
 const button=btn(p.id===current.id?'✓ '+p.name:p.name,()=>apply(p.id),p.id===current.id?'btn primary':'btn')
 button.disabled=p.id===current.id;box.append(button)
 }
 const name=$('input'),rename=$('input')
 for(const x of [name,rename]){x.maxLength=24;x.autocomplete='off';x.placeholder='Ad veya takma ad'}
 rename.value=current.name
 const mode=sel([['child','Sade çocuk ekranı'],['full','Ayrıntılı ekran']],S.read('home14','child'),v=>S.write('home14',v))
 add(V,box,add(card('Yeni profil'),field('Öğrenci adı',name),btn('Oluştur ve geç',()=>apply(null,name.value),'btn primary')),fb,add(card('Bu profil'),field('Görünen ad',rename),btn('Adı kaydet',()=>apply(current.id,rename.value)),field('Ana ekran',mode)),txt('Önceki kayıtlar ilk profilde korunur. Hesap eşitlemesi yalnızca ilk profil içindir. Diğer profiller cihazda saklanır.'),go('Ana ekran','home'))
}
function pick14(){
 const pref=S.read('pace14',{}),mode=pref.until>Date.now()?pref.mode:'normal'
 const learning=plan14(history10(),films,S.get(),mode)
 if(mode==='normal'){
 const tr=focus18()
 if(tr?.next&&groups[tr.topic]&&!due().length)return {...learning,mode,target:'real:'+tr.next,title:groups[tr.topic],reason:'Turnuvada zorlandığın konuyu birlikte çalışalım. '+(tr.done+1)+' / '+tr.goal}
 const transfer=schedule15()
 if(transfer)return {...learning,mode,...transfer}
 }
 const dueNow=due()[0]
 const repeat=mode==='normal'&&dueNow
 return {...learning,mode,target:repeat?reviewRoute(dueNow):learning.drill?'focus14':'film:'+learning.lesson,title:repeat?'Tekrar zamanı':learning.drill?'Yeni bir bulmaca':films[learning.lesson][0],reason:repeat?'Daha önce çalıştığın bir konumu tekrar hatırlayalım.':learning.reason}
}
function pace14(){
 const bar=$('div','switch13')
 for(const [id,title] of [['easy','Daha kolay'],['normal','Bana göre'],['hard','Daha zor']]){
 const b=btn(title,()=>{S.write('pace14',{mode:id,until:Date.now()+20*60000});if(location.hash==='#home'||!location.hash)render();else route('home')},'btn')
 if(id===pick14().mode)b.classList.add('primary')
 bar.append(b)
 }
 return bar
}
function break14(){
 intro('Kısa bir mola','Tahtadan biraz uzaklaş. Omuzlarını gevşet, uzağa bak ve üç kez yavaşça nefes al.')
 const left=$('p','rest14','60'),back=go('Hazırım','home',true),end=Date.now()+60000
 const old=token,timer=setInterval(()=>{const sec=Math.ceil((end-Date.now())/1000);if(token!==old||sec<=0){clearInterval(timer);left.textContent='✓';return}left.textContent=sec},250)
 add(V,left,back)
}
function child14(){
 const {current}=family14,plan=resumeHome19(pick14()),state=questState(),i=chapters.findIndex((_,n)=>!state['boss'+n])
 const goal=Math.max(1,Number(skLocal14.getItem('sk-goal8'))||3),count=daily(history10()).length
 const game=S.read('sk-games-v4',[]).find(x=>x.resume19&&x.result==='*'&&x.moves?.length)
 const hero=link('','#'+plan.target,'hero10 day14')
 const tag=$('b','',plan.resume?'KALDIĞIN YERDEN':'BUGÜNKÜ ANTRENMANIM')
 tag.insertAdjacentHTML('afterbegin',icon10('star'))
 add(hero,add($('div'),tag,h(plan.title),txt(plan.reason),$('strong','',plan.resume?'Devam et':count?'Sıradaki görev':'Başla')))
 const meter=progress(100*count/goal);meter.classList.add('goal19')
 const grid=$('div','tiles14')
 for(const [ic,title,detail,url] of [['flag','Maceraya devam et',i<0?'36 ada tamamlandı':(i+1)+'. ada · '+chapters[i][0],'#adventure'],['play',game?'Maçıma dön':'Maç yap',game?'Süresiz · '+(Math.floor(game.moves.length/2)+1)+'. hamle':'Bilgisayara karşı',game?'play.html?resume='+encodeURIComponent(game.id):'play.html?bot=1'],]){
 const a=link('',url,'tile14'),art=$('i');art.innerHTML=icon10(ic)
 grid.append(add(a,art,add($('div'),$('strong','',title),$('small','',detail))))
 }
 const prefs=$('details','tune14')
 add(prefs,$('summary','','Diğer seçenekler'),row(go('Başarılarım','badges'),go('Zihin tahtası','depth'),go('Öyküler','stories')),h('Zorluk',3),pace14(),txt('Seçimin 20 dakika geçerli. Sonra çalışmalarına göre yeniden ayarlanır.'))
 add(V,add($('div','welcome10'),h('Merhaba, '+current.name+'!',1),$('b','score14',count>=goal?'✓ Hedef tamam':count+' / '+goal+' görev')),meter,hero,plan.resume&&go('Bugünkü yeni görevi aç',pick14().target),grid,plan.rest&&go('Bir dakika mola ver','break14'),prefs)
}
function drill14(){
 const {delta,group}=pick14(),rows=getState().attempts,{target,used}=adapt(rows,practice)
 const excluded=new Set(S.read('sk-measure12',{})?.sets?.flat()||[])
 const pool=practice.filter(x=>!used.has(x.id)&&!excluded.has(x.id))
 let list=group?pool.filter(x=>x.group===group):pool
 if(!list.length)list=pool.length?pool:practice
 const near=list.slice().sort((a,b)=>Math.abs(a.rating-target-delta)-Math.abs(b.rating-target-delta))
 puzzle(choose(near.slice(0,8)),null,true)
}
function coach14(){
 intro('Çalışma önerisi','Son denemeler, süre ve zamanı gelen tekrarlar bu öneriyi belirler. Süre tek başına çocuğun sıkıldığını göstermez.')
 const plan=pick14(),recent=history10().filter(x=>!x.exam&&['film','real','basic','memory'].includes(x.kind)).slice(-12)
 add(V,add(card(plan.title,plan.reason),go('Çalışmayı aç',plan.target,true)),card('Son çalışmalar',recent.length?recent.length+' denemenin '+recent.filter(a=>a.ok).length+' tanesi yardımsız tamamlandı.':'Henüz deneme yok.'),pace14(),txt('Zorluk tercihi 20 dakika geçerli. İki uzun deneme, son üç denemede iki zorlanma veya 20 dakikada sekiz çalışma sonrasında mola önerilir.'),go('Öğrenme ölçümü','measure'),go('Gelişim grafiği','trends'))
}

function today10(){
 if(S.read('home14','child')==='child')return child14()
 const s=getState(),rows=history10(),done=daily(rows),d=due(),level=nextStage(),r=readiness(s,level),now=localDay(Date.now())
 const goal=Math.min(10,Math.max(1,Number((globalThis.skLocal14||localStorage).getItem('sk-goal8'))||3))
 const act=new Set(rows.filter(eligible).map(a=>localDay(a.ts)))
 const base=now-(new Date().getDay()+6)%7
 let streak=0;while(act.has(now-(act.has(now)?0:1)-streak))streak++
 const tasks=[['Sesli ders','İzle, dinle ve tahtada dene','film:'+Math.max(0,films.findIndex((x,i)=>!S.get()['film:'+i]?.ok)),'learn',['film']],['Hafıza oyunu','Taşların yerini hatırla','vision','eye',['memory']],['Taktik bulmacası','En iyi hamleyi bul','adaptive','bolt',['real']],['Oyun sonu','Kazancı ya da beraberliği koru','finals','flag',['tablebase']]]
 const next=tasks.find(a=>!done.some(b=>a[4].includes(b.kind)))||tasks[1]
 const target=d.length?reviewRoute(d[0]):pick14().target
 const ratio=Math.min(100,done.length*100/goal)
 V.innerHTML='<div class="welcome10"><div><h1>Merhaba!</h1><p>Bugün hangi hamleyi keşfedeceğiz?</p></div><a class="streak10" href="#badges">'+icon10('bolt')+streak+' günlük seri</a></div>'+
 '<div class="dash10"><div class="hero10"><div><b>'+icon10('star')+' GÜNLÜK ANTRENMAN</b><h2>'+(d.length?'Tekrar zamanı!':ratio===100?'Hedefe ulaştın!':'Sıra sende!')+'</h2><p>'+(d.length?d.length+' tekrar kartın hazır.':ratio===100?'Bir tur daha oynamak ister misin?':'Sıradaki görev · '+next[0])+'</p><a href="#'+target+'">'+(d.length?'Tekrar et':done.length?'Devam et':'Başla')+icon10('arrow')+'</a></div></div>'+
 '<div class="goal10 box10"><h2>Günlük hedef</h2><div class="meter10"><div style="--pct:'+ratio+'%"><strong>'+done.length+' / '+goal+'</strong></div><span><b>'+(ratio===100?'Harika iş!':'Bir adım daha')+'</b><small>'+(ratio===100?'Bugünkü hedefin tamam.':(goal-done.length)+' çalışma kaldı.')+'</small></span></div><div class="days10">'+['Pt','Sa','Ça','Pe','Cu','Ct','Pz'].map((name,i)=>'<span class="'+(base+i===now?'now ':'')+(act.has(base+i)?'hit':'')+'">'+name+'<i>'+(act.has(base+i)?icon10('check'):new Date((base+i)*day).getUTCDate())+'</i></span>').join('')+'</div></div>'+
 '<div class="list10"><div class="title10"><h2>Bugünün önerileri</h2><a href="#learn">Tüm çalışmalar '+icon10('next')+'</a></div></div>'+
 '<div class="box10 level10"><div class="title10"><h2>Öğrenme yolum</h2>'+icon10('cup')+'</div><small>SEVİYE '+(level.id+1)+' / 6</small><h3>'+level.name+'</h3><progress value="'+Math.min(level.min,r.correct)+'" max="'+level.min+'"></progress><p>'+Math.min(level.min,r.correct)+' / '+level.min+' farklı bulmaca yardımsız çözüldü</p><a href="#curriculum">Seviyeleri gör '+icon10('arrow')+'</a></div></div>'
 V.querySelector('h1').textContent='Merhaba, '+family14.current.name+'!'
 const trail=link('','#adventure','trail11')
 const q=questState(),i=chapters.findIndex((_,n)=>!q['boss'+n])
 add(trail,$('span','',i<0?'🏆':chapters[i][3]),add($('div'),h('36 adanın sırrı',3),txt(i<0?'Macerayı tamamladın!':'Bölüm '+(i+1)+' · '+chapters[i][0])),$('b','',i===0?'Maceraya başla →':'Haritayı aç →'))
 V.querySelector('.dash10').append(trail)
 for(const [name,sub,key,ic,ks] of tasks){
 const hit=done.some(a=>ks.includes(a.kind)),a=link('','#'+key,'item10')
 a.innerHTML='<i>'+icon10(ic)+'</i><span><strong>'+name+'</strong><small>'+sub+'</small></span>'+(hit?'<b>✓ Tamam</b>':icon10('next'))
 V.querySelector('.list10').append(a)
 }
}
function learn10(){
 hub10('Çalışma odası','İstediğin konuyu seç veya sana uygun bir bulmacayla başla.',[
 ['Zihin tahtası','depth','Taşları oynatmadan hesapla','eye'],['Kıvılcım ve altı deniz','stories','Altı animasyonlu öykü','flag'],['Maçımdan dersler','mylesson','Kaçırdığın fırsatı iki farklı yoldan incele','target'],['Hamleden önce','think','Dört soru, bir hamle','eye'],['Rakibe göre plan kur','plans16','12 plan · 4 veya 8 hamle','target'],['Rakip ne oynadı?','predict','Kendi maçından veya ustalardan tahmin yap','eye'],['Sesli satranç dersleri','films','İzle, dinle ve tahtada dene','learn'],['Ustalardan mat dersleri','films:usta','Altı maçın son beş hamlesi','cup'],['Sesli sorular','films:konu','57 konu ve açıklamalı yanıt','eye'],['Oyun tarzım ve açılışlarım','insights','Maçlarımdan öneriler','map'],['Uygulama akademisi','academy.html','Ek dersler ve alıştırmalar','learn'],['Bana özel','adaptive','Seviyene göre yeni bir soru','bolt'],['Ders yolum','curriculum','Altı seviye ve sınavlar'],['İlk dersler','basics.html','Tahta, taşlar ve temel kurallar'],['Taktikler','real','Konuyu ve zorluğu seç','target'],['Hafıza oyunu','vision','Taşları aklında tut','eye'],['Plan atölyesi','strategy','Bir planı birkaç hamle izle','flag'],['Oyun sonları','finals','440 başlangıç konumu','play'],['Açılışlar','repertoire','Bir açılış dizisini öğren'],['Sürpriz hamle','deviation','Rakip farklı oynarsa ne yaparsın?','bolt'],['Ustalardan öğren','room','200 karar anı','cup'],['Hata kartları','errors','Kendi oyunlarından tekrar','target'],['Ustalık Akademisi','mastery.html','Strateji, hesaplama ve dersler'],['Maç analizi','review','Bir maçı adım adım incele','map'],['Tekrar zamanı','progress',due().length+' kart hazır','clock'],['Tüm araçlar','tools','Detaylı antrenman seçenekleri']])
}
function parent10(){
 hub10('Veli alanı','Çalışmaları takip et, hedef belirle ve maçları incele.',[
 ['Haftalık veli raporu','weekly','Son yedi gün ve öneriler','map'],['Aile yedeği','vault','Tüm profilleri kaydet ve geri yükle','parent'],['Maçta fırsatı gördüm mü?','transfer','Taktikleri tara ve tekrar çalış','target'],['Düşünme günlüğü','tracking','Beş beceride ilk yanıtlar','map'],['Cihaz kontrolü','device','Tahta hızı, ses ve yerel kayıt','eye'],['Öğrenci profilleri','profiles','Öğrenci ve ekran seç','parent'],['Ders sırası','pace','Sıradaki çalışma neden seçildi?','target'],['Aile seslendirmesi','studio','Dersleri kendi sesinle anlat','learn'],['13 haftalık gelişim','trends','Bulmaca düzeyi ve haftalık başarı','map'],['Öğrenme ölçümü','measure','Başlangıç, son test ve hatırlama','map'],['Antrenörle karşılaştır','validate','Kör hamle değerlendirmesi','eye'],['Çevrimdışı kullanım','offline','Bu cihaza kaydet ve kur','play'],['Oyun tarzı','insights','Hamleler ve açılış sonuçları','target'],['Maç analiz tahtası','analysis.html','Kaydedilen maçları incele','play'],['Veli raporu','report','7, 30 ve 90 günlük karşılaştırmalar','map'],['Yıllık program','year','12 ay ve haftalık hedefler','flag'],['Turnuva günlüğü','tournament','Gerçek maç sonucunu kaydet','cup'],['Ders inceleme','audit','Uzman değerlendirme defteri'],['Yedek ve tekrar','progress','İlerlemeyi indir veya yükle','clock'],['Cihazlar','sync','İsteğe bağlı eşitleme','parent'],['Antrenman ayarları','tools','Süre ve çalışma araçları','target']])
 const box=card('Günlük çalışma hedefi','Her farklı etkinlik bir kez sayılır. Sürpriz hamleler ve plan çalışmaları da dahildir.')
 add(box,field('Çalışma sayısı',sel([1,2,3,4,5,6,8,10].map(n=>[n,n+' çalışma']),(globalThis.skLocal14||localStorage).getItem('sk-goal8')||3,v=>{(globalThis.skLocal14||localStorage).setItem('sk-goal8',v);render()})))
 V.append(box)
}
function skill10(k){
 const bank=practice.filter(p=>p.group===k),rows=getState().attempts
 if(!bank.length){route('learn');return}
 const {target,used}=adapt(rows,bank),fresh=bank.filter(p=>!used.has(p.id))
 const a=(fresh.length?fresh:bank).slice().sort((x,y)=>Math.abs(x.rating-target)-Math.abs(y.rating-target))
 const p=choose(a.slice(0,8));filters={band:p.band,group:k,master:false};puzzle(p,null,true)
 V.prepend(txt(names[k]+' · Konu zorluğu '+target,'tag'))
}
function skills10(){
 hub10('Gelişimim','Hangi konularda daha çok çalışmak istediğine bak.',[
 ['Maçta fırsatı gördüm mü?','transfer','Bulmacaları maçlarla karşılaştır','target'],['13 haftalık gelişim','trends','Bulmaca düzeyi ve haftalık başarı','map'],['Öğrenme ölçümü','measure','Yeni konumlarda kendini dene','target'],['Tarzım ve repertuvarım','insights','Oynadığım maçlardan öneriler','map'],['Tekrarlar','progress',due().length+' kart hazır','clock'],['Yıllık yolum','year','Haftanın hedefine bak','flag'],['Rozetler','badges','Kazandığın ödüller','cup'],['Haftalık plan','week','Bir sonraki çalışman','learn']])
 const rows=history10(),grid=$('div','grid10')
 add(V,h('Beceri haritam'),txt('Her konumun son denemesi sayılır. Üç farklı konumdan önce başarı oranı gösterilmez. Plan ve usta çalışmalarında yalnızca katılım sayılır.','muted'),grid)
 for(const x of stats(rows)){
 const count=['strategy','archive8','predict15'].includes(x.k),url=({depth18:'depth',think16:'think',plan16:'plans16',match15:'transfer',predict15:'predict',film:'films',basic:'basics.html',strategy:'strategy',archive8:'room',memory:'vision',tablebase:'finals',error:'errors',opening:'deviation'})[x.k]||'skill:'+x.k
 const el=card(names[x.k],count?x.n+' konum incelendi':x.n<3?x.n+' / 3 başlangıç çalışması':x.ok+' / '+x.n+' başarılı · %'+x.pct)
 add(el,!count&&x.n>=3&&progress(x.pct),url.endsWith('.html')?link('Çalış',url):go('Çalış',url));grid.append(el)
 }
}
function year10(){
 const input=$('input'),today=new Date(),dateKey=new Date(+today-today.getTimezoneOffset()*60000).toISOString().slice(0,10)
 input.type='date';input.value=(globalThis.skLocal14||localStorage).getItem('sk-year10')||dateKey
 if(!(globalThis.skLocal14||localStorage).getItem('sk-year10'))(globalThis.skLocal14||localStorage).setItem('sk-year10',dateKey)
 input.onchange=()=>{if(input.value&&input.validity.valid){(globalThis.skLocal14||localStorage).setItem('sk-year10',input.value);render()}}
 intro('12 aylık yolculuk','Haftalık konular düşünme hedefleridir. Sayaç o ayın becerisindeki farklı çalışmaları takip eder. Son haftaya ayın kalan günleri de dahildir.')
 add(V,row(field('Başlangıç tarihi',input),go('Haftalık çalışma','week')))
 for(const [i,m] of program(input.value,+today,history10(),S.read('sk-games-v4',[])).entries()){
 const el=$('details','box10 month10');el.open=m.weeks.some(w=>w.current)
 el.append($('summary','',(i+1)+'. ay · '+m.title+'   ('+m.weeks.filter(w=>w.n>=w.goal).length+'/4)'))
 for(const w of m.weeks){
 const fmt=d=>new Date(d*day).toLocaleDateString('tr-TR',{timeZone:'UTC',day:'numeric',month:'short'})
 el.append(add($('div','review-row'),add($('div'),h((w.current?'Şimdi · ':'')+w.name,3),txt(fmt(w.from)+' – '+fmt(w.to-1)+' · '+w.n+'/'+w.goal+(i===11?' tamamlanmış kupa maçı':' farklı çalışma'))),i===0&&m.weeks.indexOf(w)>0?link('Çalış','basics.html?focus=moves','btn primary'):go(w.n>=w.goal?'✓ Tekrar':'Çalış',i===3&&m.weeks.indexOf(w)===3?'deviation':i===7?'strategy:'+m.weeks.indexOf(w)*3:i===10?'room:'+m.weeks.indexOf(w)*50:m.url,w.current)))
 }
 V.append(el)
 }
}
function camp10(){
 hub10('Oyun salonu','Rakibini seç. İlk maçında süreyi kapalı tutabilir ya da bir turnuvaya hazırlanabilirsin.',[
 ['Rakip ne oynadı?','predict','Cevabı tahtada tahmin et','eye'],['Satranç macerası','adventure','36 adanın muhafızlarıyla karşılaş','flag'],['Sonuna kadar oyna','finals','Bir konum seç ve motorla bitir','play'],['Pati · Başlangıç','play.html?bot=1','Merkeze piyon sürmeyi sever.','play'],['Yel · Orta','play.html?bot=2','Atlarını erkenden geliştirir.','bolt'],['Kuzey · İleri','play.html?bot=3','Kanatlardan baskı kurar.','flag'],['Serbest maç','play.html','Renk, süre ve zorluk seç','play']])
 hub10('Turnuva kampı','Üç turda renk değişir. Turnuvada ipucu ve geri alma kapalıdır. Her hamle öncesinde süreyi ve rakibin tehdidini kontrol et.',[
 ['Turnuva molası','mind','Heyecan, zaman baskısı ve kaybetme korkusu','cup'],['Isınma','calm','Heyecanı yönet ve planını kur','eye'],['Süre provası','play.html?cup=1&pace=300','5 dakika + hamlede 3 saniye','clock'],['Klasik prova','play.html?cup=1&pace=900','15 dakika + hamlede 10 saniye','cup'],['Maçlarımı incele','review','Kritik hamleleri hata kartına çevir','map']])
}


function questState(){
 const state=S.read('sk-quest11',{})
 return state&&typeof state==='object'&&!Array.isArray(state)?state:{}
}
function opened11(i){
 const state=questState()
 return i>=0&&i<chapters.length&&Number.isInteger(i)&&chapters.slice(0,i).every((_,n)=>state['boss'+n])
}
function mark11(key){
 const state=questState();state[key]=true
 return S.write('sk-quest11',state)
}
function adventure11(index){
 const state=questState(),current=chapters.findIndex((_,n)=>!state['boss'+n])
 const i=opened11(index)?index:current<0?chapters.length-1:current
 intro('36 adanın sırrı',current<0?'36 muhafızı da geçtin. Artık istediğin adaya geri dönebilirsin!':'İki bulmacayı çöz, adanın muhafızıyla oyna ve bir sonraki adayı aç.')
 const grid=$('div','isles11'),sea=$('div','sea11'),panel=$('div','card mission11')
 sea.innerHTML='<svg viewBox="0 0 600 480" aria-hidden="true" preserveAspectRatio="none"><path d="M102 391 Q250 432 280 330 T474 271 Q572 191 368 176 T116 149 Q109 31 291 67" stroke="#24518a" stroke-width="5" stroke-dasharray="7 12" stroke-linecap="round" fill="none"/></svg><span class="compass11" aria-hidden="true">✥</span>'
 const offset=6*Math.floor(i/6),nav=$('div','switch13'),preview=$('div')
 ;['Zümrüt','Mercan','Kehribar','Gök','Gece','Kutup'].forEach((name,n)=>{
 const start=n*6
 nav.append(btn(name+' · '+(start+1)+'–'+(start+6),()=>{
 if(opened11(start)){route('adventure:'+Math.min(start+5,Math.max(start,current<0?35:current)));return}
 preview.replaceChildren(card(name+' Denizi · Kilitli','Önce '+start+'. adayı tamamla.'))
 chapters.slice(start,start+6).forEach((x,j)=>preview.firstChild.append(txt(x[3]+' '+(start+j+1)+'. '+x[0]+' · '+x[1])))
 },offset===start?'btn primary':'btn'))
 })
 add(V,nav,preview)
 sea.classList.add('sea13-'+offset/6)
 if(offset)sea.classList.add('sunset12')
 const decor=$('div','waves14')
 decor.innerHTML='<svg viewBox="0 0 600 480" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3" opacity=".72" stroke-linecap="round">'+Array.from({length:19},(_,n)=>'<path d="M'+(20+n*131%525)+' '+(20+n*53%435)+'q8 8 16 0t16 0"/>').join('')+'</g><g fill="#fff" opacity=".8"><path d="M20 64q8-20 26-13q18-33 44 0q20-4 26 13z"/><path d="M385 429q4-20 23-15q14-30 38 0q20-5 27 15z"/></g></svg>'
 sea.prepend(decor)
 const boat=$('span','boat14','⛵');boat.setAttribute('aria-hidden','true');sea.append(boat)
 add(V,txt(state['boss35']?'Tüm adaları tamamladın!':(current<0?36:current)+' / 36 ada tamamlandı'),progress((current<0?36:current)/36*100))
 chapters.forEach((c,j)=>{
 if(j<offset||j>=offset+6)return
 const n=btn('',()=>route('adventure:'+j),'isle11'+(i===j?' chosen':''))
 n.style.left=[17,47,79,61,19,49][j%6]+'%';n.style.top=[81,69,56,37,31,14][j%6]+'%'
 n.disabled=!opened11(j);n.setAttribute('aria-label',c[0]+(n.disabled?' kilitli':state['boss'+j]?' tamamlandı':' açık'))
 add(n,$('span','',n.disabled?'🔒':c[3]),$('b','',(state['boss'+j]?'✓ ':'')+(j+1)+'. '+c[0]))
 sea.append(n)
 })
 const c=chapters[i]
 panel.append(story15(c,i,state),go('Denizin öyküsünü izle','tale:'+Math.floor(i/6)))
 add(panel,txt('BÖLÜM '+(i+1)+' / '+chapters.length,'tag'),h(c[0]),txt(c[3]+' '+c[2]+' seni bekliyor. '+c[7]),h(c[1],3))
 for(const [j,id] of c.slice(4,6).entries())panel.append(go((state[id]?'✓ ':'')+(j+1)+'. görev · '+tur(byId.get(id).fen.split(' ')[1])+' oynar','quest:'+i+'-'+j,!state[id]))
 const fight=go((state['boss'+i]?'✓ ':'')+c[2]+' ile karşılaş','boss:'+i,true)
 fight.disabled=!state[c[4]]||!state[c[5]]
 add(panel,fight,txt(fight.disabled?'Önce iki görevi tamamla. İpucu kullanabilirsin.':[4,8,10].includes(i)?'Berabere kal veya kazan.':'Rakibini mat et.','muted'),state['boss'+i]&&i<chapters.length-1&&go('Sonraki ada','adventure:'+(i+1),true),txt('Ada ilerlemesi bu tarayıcıya kaydedilir.','small muted'))
 V.append(add(grid,sea,panel))
}
function quest11(param){
 const [i,j]=param.split('-').map(Number)
 if(!opened11(i)||![0,1].includes(j))return adventure11()
 const c=chapters[i],id=c[4+j]
 puzzle(byId.get(id),null,true,()=>{
 const saved=mark11(id)
 const box=card(saved?'Görev tamam!':'İlerleme kaydedilemedi',saved?c[2]+' · '+c[1]+' çalışmasını tamamladın.':'Tarayıcı depolamasını kontrol et.')
 const state=questState(),next=!state[c[4]]?'quest:'+i+'-0':!state[c[5]]?'quest:'+i+'-1':'boss:'+i
 add(box,row(go('Haritaya dön','adventure:'+i),saved&&go(next.startsWith('boss')?'Muhafızla oyna':'Diğer görev',next,true)));V.prepend(box);box.scrollIntoView({block:'start'})
 })
 V.prepend(row(go('← '+c[0],'adventure:'+i),txt(c[1],'tag')))
}
function finishBoard11(param,boss=false){
 const i=Number(param),c=boss?chapters[i]:null,state=questState()
 if(boss&&(!opened11(i)||!state[c[4]]||!state[c[5]]))return adventure11()
 const source=boss?c[6]:param,t=tablebaseCases.find(x=>x.id===source)
 if(!boss&&!t)return finals()
 const initial=t?.fen||source,g=new Chess(initial),side=g.turn(),here=token,key='sk-end11-'+(boss?'boss'+i:t.id),target=t?.category||'win'
 const ui=boardUI(g,move,{orientation:side}),box=card(boss?c[3]+' '+c[2]:t.name,boss?c[7]:'Stockfish ile serbest oyun. Motorun hamleleri yaklaşık değerlendirmeye dayanır.')
 const fb=$('div'),log=$('p','coach6-move-log'),actions=$('div','row'),panel=$('div','row')
 const saved=S.read(key,null)
 let busy=false,ended=false,last='',skill=boss?[0,2,5,7,10,14,10,11,12,14,16,18][i]??Math.min(20,10+Math.floor((i-12)/2)):8
 if(saved&&Array.isArray(saved.moves)&&saved.moves.length<1000)try{
 for(const m of saved.moves)play(g,m)
 if([1,8,18].includes(saved.skill)&&!boss)skill=saved.skill
 last=saved.moves.at(-1)||''
 }catch{g.load(initial)}
 const undo=btn('Bir tur geri al',()=>{
 if(busy||!g.history().length)return
 g.undo();if(g.turn()!==side)g.undo()
 last=g.history({verbose:true}).at(-1)?.lan||'';ended=false;actions.replaceChildren();update()
 })
 const reset=btn('Baştan oyna',()=>{S.write(key,null);render()})
 const difficulty=sel([[1,'Yumuşak'],[8,'Orta'],[18,'Güçlü']],skill,x=>{skill=+x;save()})
 intro(boss?c[0]+' · Ada karşılaşması':'Sonuna kadar oyna',tur(side)+' oynuyorsun. '+(target==='win'?'Hedefin şah mat.':target==='draw'?'Beraberliği koru veya kazan.':'Kayıp konumdan kurtulmaya çalış.'))
 add(panel,!boss&&field('Rakip',difficulty),!boss&&undo,reset,go(boss?'Haritaya dön':'Kesin çözüme dön',boss?'adventure:'+i:'finals:'+t.id))
 add(box,fb,actions,panel,log,txt('Pat, yetersiz taş, üç tekrar veya 50 hamle kuralı antrenmanı beraberlikle bitirir. Yarım kalan oyun bu tarayıcıda saklanır.','small muted'))
 add(V,add($('div','game-layout'),ui.shell,box))
 function save(){return S.write(key,{moves:g.history({verbose:true}).map(uci),skill})}
 function update(){
 const end=endResult(g,side);ended=!!end
 ui.last(last);ui.lock(busy||ended||g.turn()!==side);if(ended)ui.shell.querySelector('.board-caption').textContent='Oyun bitti'
 undo.disabled=busy||!g.history().length;difficulty.disabled=busy;reset.disabled=busy
 log.textContent=g.history().join(' · ');actions.replaceChildren()
 if(end){
 const ok=end==='win'||(target!=='win'&&end==='draw')
 const why=g.isCheckmate()?'Şah mat':g.isStalemate()?'Pat':g.isThreefoldRepetition()?'Üç tekrar':g.isInsufficientMaterial()?'Yetersiz taş':'50 hamle kuralı'
 result(fb,why+' · '+(end==='win'?'Kazandın!':end==='draw'?'Berabere.':'Rakibin kazandı.')+(ok?' Hedefi tamamladın.':' Bir kez daha dene.'),ok?'good':'bad')
 if(!S.write(key,null))actions.append(txt('Kayıt temizlenemedi.'))
 if(boss&&ok){
 if(mark11('boss'+i))actions.append(go(i===chapters.length-1?'Zafer haritası':'Sonraki adaya geç','adventure:'+Math.min(chapters.length-1,i+1),true))
 else actions.append(txt('Ada ilerlemesi kaydedilemedi.'))
 }
 if(!boss){
 const completed=S.read('sk-complete11',{})
 completed[t.id]={outcome:end,ts:Date.now(),skill}
 S.write('sk-complete11',completed)
 actions.append(go('Yeni oyun sonu','finals',true))
 }
 return
 }
 const stored=save()
 result(fb,(g.turn()===side?(g.inCheck()?'Şah altındasın! ':'')+'Sıra sende.':'Rakip düşünüyor…')+(!stored?' Bu oyun kaydedilemedi.':''))
 }
 function move(m){if(busy||ended||g.turn()!==side)return;play(g,m);last=m;update();if(!ended)reply()}
 async function reply(){
 if(busy||ended||g.turn()===side||here!==token)return
 busy=true;update()
 let sf
 try{
 sf=activeEngine=new window.StockfishClient()
 const ev=await sf.evaluate(g.fen(),{ms:skill>10?850:450,skill})
 if(here!==token)return
 if(!ev.move)throw Error()
 play(g,ev.move);last=ev.move;busy=false;update()
 }catch{if(here===token){busy=false;update();result(fb,'Motor cevap veremedi. Konumunu koruduk.','bad');actions.append(btn('Tekrar bağlan',reply,'btn primary'))}}
 finally{if(sf&&activeEngine===sf){sf.close();activeEngine=null}}
 }
 update();if(!ended&&g.turn()!==side)reply()
}
async function insights11(){
 const here=token
 intro('Oyun tarzım ve açılışlarım','Tamamlanan bilgisayar maçlarını ve günlüğe hamleleriyle eklediğin maçları burada incele. Sonuçlar bu cihazda hesaplanır.')
 const list=sample(S.read('sk-games-v4',[]),getState().matches)
 const pending=txt('Konumlar inceleniyor…'),data=[],index=openingsIndex(lines)
 V.append(pending)
 for(const x of list){
 if(here!==token)return
 const g=inspectGame(x,index);if(g)data.push(g)
 if(data.length%3===0)await new Promise(r=>setTimeout(r,0))
 }
 if(here!==token)return
 pending.remove()
 const s=summarize(data),labels=['Saldırı','Savunma','Konum oyunu'],style=card('Hamlelerimde neler öne çıkıyor?',data.length+' maç · '+s.turns+' hamle · '+s.signals+' sınıflandırılmış karar')
 const tips=['Şah çekmek veya vezir ve kaleye saldırmak','Rok yapmak ya da saldırı altındaki taşı almadan güvene çekmek','Hafif taş geliştirmek veya merkezi tutmak']
 for(const [i,k] of labels.entries())add(style,txt(k+' · '+s.counts[i]+' hamle'),progress(s.signals?s.counts[i]*100/s.signals:0),txt(tips[i],'small muted'))
 add(style,h(!s.ready?'Biraz daha maç gerekiyor':s.leader<0?'Dengeli bir dağılım':labels[s.leader]+' daha sık görülüyor',3),
 txt(!s.ready?'Eğilim için en az 5 maç, 50 hamle ve 20 sınıflandırılmış karar gerekiyor.':s.leader<0?'İlk iki eğilim arasındaki fark 10 yüzde puanın altında.':['Saldırıdan önce geride korunmasız taş bıraktın mı, kontrol et.','Tehlikeyi savuşturduktan sonra kendi tehdidini kurmayı dene.','Merkezi aldıktan sonra rakibin şahına giden yolları ara.'][s.leader]),
 txt('Bu bir oyun gücü ölçümü değildir. Şaha zorunlu cevaplar sayılmaz. Bir hamle birden çok gruba uyarsa önce saldırı, sonra savunma sayılır.','small muted'),
 row(go('Önerilen çalışma',!s.ready?'adaptive':['skill:defense','skill:attack','skill:tactic'][s.leader]||'strategy',true),go('Maç ekle','tournament'),go('Oyun salonu','camp')))
 V.append(style,go('Antrenörle karşılaştır','validate'))
 const panel=card('Kişisel repertuvarım','İlk dört yarım hamleden itibaren arşivde tek bir açılış ailesine uyan en uzun diziyi arıyorum. Renkler ayrı değerlendirilir. Galibiyet 1, beraberlik ½ puan.')
 const good=s.list.filter(x=>x.n>=3),favorite=good.find(x=>x.points/x.n>=.5),weak=good.slice().reverse().find(x=>x.points/x.n<.5)
 if(!good.length)panel.append(txt('Öneri için aynı renkle aynı açılışta en az 3 maç oyna. Bu sırada bir açılış seçip çalışabilirsin.'))
 const bookmarks=S.read('sk-lines11',{}),stars=$('div','starred11')
 function refresh(){
 stars.replaceChildren();if(Object.keys(bookmarks).length)stars.append(h('Kaydettiğim diziler',3))
 for(const [id,side] of Object.entries(bookmarks)){
 const lid=id.replace(/^[wb]-/,'');const l=lines.find(a=>a.id===lid);if(!l)continue
 stars.append(row(go('★ '+l.family+' · '+tur(side)+' · '+l.eco+' · '+l.name,'personal:'+side+'-'+lid),btn('Kaldır',()=>{delete bookmarks[id];S.write('sk-lines11',bookmarks);refresh()})))
 }}
 refresh();add(panel,stars)
 for(const x of s.list){
 const key=x.side+'-'+x.line.id
 const box=card(x.family+' · '+tur(x.side),x.n+' maç · '+x.points+' puan · %'+x.pct)
 add(box,txt(x===favorite?'Güçlü açılışın · Bu devamı pekiştir.':x===weak?'Gelişim fırsatı · Rakibin farklı cevabını çalış.':x.n<3?'Henüz az örnek var.':'Çalışmaya devam et.'),txt(x.line.san,'coach6-move-log'),txt(x.line.plan),
 row(go('Bu diziyi çalış','personal:'+key,true),go('Sürpriz cevap','deviation:'+deviations.find(d=>d.family===x.family&&d.side===x.side).id),
 btn('★ Listeme ekle',()=>{bookmarks[key]=x.side;S.write('sk-lines11',bookmarks);refresh()})))
 panel.append(box)
 }
 add(panel,txt('İncelenen maçların '+s.list.reduce((n,x)=>n+x.n,0)+' tanesi eşleşti. En az 6 yarım hamleli, normal başlangıçlı son 40 kayıt taranır. Açılış önerilerinde küçük örneklerin etkisi azaltılır.','small muted'),go('Tüm açılışlar','repertoire',true))
 add(V,panel)
}

function trends13(){
 const {weeks,recent,prior,count}=trend(getState().attempts,practice)
 intro('Son 13 hafta','Yalnızca her yeni bulmacadaki ilk deneme sayılır. Tekrarlar ve sınavlar ayrı tutulur.')
 const box=card('Son dört haftanın çalışma düzeyi',recent.n>=20?'Yaklaşık '+recent.level+' puanlık bulmacalarda iki sorudan birini yardımsız çözmen bekleniyor.':'Tahmin için '+(20-recent.n)+' farklı bulmaca daha çöz.')
 if(recent.n>=20&&prior.n>=20){
 const d=recent.level-prior.level
 box.append(txt('Önceki dört haftanın tahmini '+prior.level+' puandı. Değişim '+(d>0?'+':'')+d+' puan.'))
 }
 add(box,txt('Bu bir Elo puanı değildir. Tahmin, soruların zorluğu ve yardımsız başarı oranına dayanır. Az sayıda soru veya hep aynı konuyu seçmek sonucu etkileyebilir.','small muted'),go('Yeni bulmaca çöz','adaptive',true))
 add(V,box,h('Hafta hafta · '+count+' yeni bulmaca'))
 const grid=$('div','weekly13')
 weeks.forEach((w,i)=>{
 const start=new Date(Date.now()-(13-i)*7*day)
 const label=i===12?'Son 7 gün':start.toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+' haftası'
 grid.prepend(add($('div'),$('b','',label),progress(w.pct||0),$('span','',w.n?w.ok+' / '+w.n+' doğru · Ortalama zorluk '+w.avg:'Çalışma yok')))
 })
 add(V,grid,go('Ön test ve kalıcılık','measure'),btn('Raporu yazdır',()=>window.print()))
}
function listen13(param){
 const i=Math.max(0,lessons.findIndex(x=>x.id===param)),l=lessons[i],fen=lessonFen(l)
 intro(l.name,'Sesli konu · '+(i+1)+' / '+lessons.length)
 const layout=$('div','game-layout'),panel=card(),fb=$('div'),answer=$('div')
 if(fen){const ui=boardUI(new Chess(fen),()=>{},{orientation:l.side});ui.lock();layout.append(ui.shell)}
 const q=$('p','caption12',l.question)
 const began=Date.now(),choices=l.answers.map((a,j)=>btn(a,()=>{
 S.update('lesson',l.id,l.name,j===l.correct)
 const history=S.read('sk-modules-v4',[]);history.push({kind:'lesson',id:l.id,name:l.name,score:j===l.correct?100:0,ts:Date.now(),sec:Math.max(1,Math.round((Date.now()-began)/1000))});S.write('sk-modules-v4',history.slice(-500))
 quiet()
 choices.forEach((b,index)=>{b.disabled=true;if(index===l.correct)b.classList.add('correct')})
 fb.textContent=j===l.correct?'Doğru bildin!':'Doğru yanıt · '+l.answers[l.correct]
 fb.setAttribute('role','status')
 q.classList.remove('caption12')
 add(answer,$('p','caption12',l.explanation),btn('Açıklamayı dinle',()=>narrate(l.explanation)),go(i+1<lessons.length?'Sıradaki konu':'Konulara dön',i+1<lessons.length?'listen:'+lessons[i+1].id:'films:konu',true))
 narrate(l.explanation)
 },'answer'))
 add(panel,q,btn('Soruyu dinle',()=>narrate(l.question),'btn primary'),...choices,fb,answer,go('Konu listesi','films:konu'))
 add(V,field('Konu seç',sel(lessons.map(x=>[x.id,x.name]),l.id,v=>route('listen:'+v))),add(layout,panel))
}
function library12(param){
 intro('Sesli dersler','103 animasyonlu ders ve 57 soru. Önce dinle, sonra tahtada dene.')
 const grid=$('div','grid10'),saved=S.get(),menu=$('div','switch13'),search=$('input'),info=$('p','muted')
 const categories=[['','Tümü'],['temel','İlk adımlar'],['acilis','Açılış'],['taktik','Taktik'],['usta','Usta oyunları'],['konu','Sesli sorular']]
 for(const [key,title] of categories){
 const a=go(title,key?'films:'+key:'films',key===param);a.setAttribute('aria-pressed',String(key===param));menu.append(a)
 }
 search.type='search';search.placeholder='Ders ara';search.setAttribute('aria-label','Ders ara')
 const items=[...films.map(([name],i)=>({name,i,key:i<12?'temel':i<37?'acilis':i<97?'taktik':'usta'})),...lessons.map((l,i)=>({name:l.name,i,key:'konu'}))]
 function draw(){
 grid.replaceChildren()
 for(const {name,i,key} of items){
 if(param&&key!==param||!name.toLocaleLowerCase('tr').includes(search.value.trim().toLocaleLowerCase('tr')))continue
 const theory=key==='konu',a=link('',theory?'#listen:'+lessons[i].id:'#film:'+i,'item10'),r=theory?saved['lesson:'+lessons[i].id]:saved['film:'+i]
 const subtitle=key==='usta'?refs[i-12][1]:categories.find(c=>c[0]===key)[1]
 add(a,$('i','',String(i+1)),add($('span'),$('strong','',name),$('small','',r?r.due<=Date.now()?'Tekrar zamanı':r.ok?'✓ Tamamladın':'Yeniden dene':subtitle)),$('b','','▶'))
 grid.append(a)
 }
 info.textContent=grid.children.length?grid.children.length+' ders':'Aradığın ders bulunamadı. Başka bir sözcük dene.'
 }
 search.oninput=draw;draw()
 add(V,menu,search,info,grid,go('Öğrenme ölçümü','measure'),txt('Türkçe anlatımlar Piper ve DFKI Türkçe sesiyle üretildi.','small muted'),row(outLink('DFKI ses verisi','https://github.com/marytts/dfki-ot-data/'),outLink('Kayıt lisansı · CC BY-NC-SA 4.0','https://creativecommons.org/licenses/by-nc-sa/4.0/')))
}
function movie12(index,story=-1,resume=null){
 const i=Number.isInteger(index)&&films[index]?index:0,[title,fen,line,...script]=films[i],moves=line.split(' '),start=fen==='start'?new Chess().fen():fen,g=new Chess(start),here=token
 const side=i===10?'w':g.turn(),ui=boardUI(g,handle,{orientation:side}),panel=card(),label=$('b','tag'),fb=$('div','caption12'),controls=$('div','controls12'),began=Date.now()
 let k=0,auto=false,trial=false,help=false,revision=0,waiting=false
 const ref=refs[i-12]
 const tale=tales[story]
 const kind=tale?'tale':'film',rid=tale?story:i
 function save(){mark19({kind,id:rid,step:k,trial,help})}
 if(resume){help=!!resume.help;trial=!!resume.trial;while(k<resume.step)play(g,moves[k++]);if(k)ui.last(moves[k-1])}
 if(tale){
 script.splice(0,script.length,...tale.slice(2))
 intro(tale[1],'Kıvılcım ve altı deniz · '+(story+1)+' / 6')
 const narrator=story15(chapters[story*6],story*6,questState())
 narrator.classList.add('narrator18')
 narrator.querySelector('p').textContent='Her adımda yazıyı oku ve hamleyi tahmin et.'
 panel.append(narrator)
 }else intro(title,'Ders '+(i+1)+' / '+films.length+(ref?' · '+ref[0]+' · '+ref[1]:''))
 if(ref?.[0]==='Usta oyunu')panel.append(link('Maçı baştan incele','mastery.html#masters:'+ref[3]))
 if(ref?.[0]==='Açılış')panel.append(link('Açılışı baştan incele','mastery.html#openings:'+ref[3]))
 if(ref?.[0]==='Taktik')panel.append(outLink('Kaynak oyun · Lichess',ref[2]))
 const source=panel.firstElementChild;add(panel,label,fb,controls,row(go('Tüm dersler','films'),go('Öğrenme yolum','curriculum')))
 if(source&&!tale)panel.append(source);if(tale)add(panel,go('Altı denize dön','stories'),txt('Türkçe ses bulunamazsa aynı hamlenin kayıtlı ders anlatımını duyarsın.','small muted'))
 add(V,add($('div','game-layout'),ui.shell,panel))
 function animate(m){
 const cells=Array.from(ui.shell.querySelectorAll('.sq')),at=s=>cells.find(e=>e.getAttribute('aria-label').split(' ')[0]===s)
 const a=at(m.slice(0,2)),z=at(m.slice(2,4)),p=a?.querySelector('.piece')
 if(!p||!z||matchMedia('(prefers-reduced-motion: reduce)').matches)return Promise.resolve()
 const x=a.getBoundingClientRect(),y=z.getBoundingClientRect(),copy=p.cloneNode(true)
 const css=getComputedStyle(p)
 Object.assign(copy.style,{position:'fixed',left:x.left+'px',top:x.top+'px',width:x.width+'px',height:x.height+'px',fontSize:css.fontSize,fontFamily:css.fontFamily,color:css.color,webkitTextStroke:css.webkitTextStroke,display:'grid',placeItems:'center',pointerEvents:'none',zIndex:99})
 document.body.append(copy);p.style.opacity='0'
 const anim=copy.animate([{transform:'translate(0,0)'},{transform:'translate('+(y.left-x.left)+'px,'+(y.top-x.top)+'px)'}],{duration:620,easing:'ease-in-out'})
 return anim.finished.catch(()=>{}).finally(()=>{copy.remove();p.style.opacity=''})
 }
 function stop(){auto=false;quiet();revision++;waiting=false}
 function stepView(){
 save();ui.lock();ui.last(k?moves[k-1]:'');ui.arrow(moves[k]||'')
 label.textContent='Adım '+(k+1)+' / '+script.length
 fb.textContent=script[k];controls.replaceChildren()
 if(tale){panel.querySelector('.narrator18 p').textContent=['Yola çıkıyoruz!','İlk hamle tamam.','Şimdi sıra sende.','Sırrı bulduk!'][k];if(!matchMedia('(prefers-reduced-motion: reduce)').matches)panel.querySelector('.narrator18 svg').animate([{transform:'rotate(-6deg)'},{transform:'translateY(-7px) rotate(6deg)'},{transform:'none'}],{duration:650})}
 if(auto){
 const pause=btn('Duraklat',()=>{stop();stepView()});pause.dataset.pauseFilm='';controls.append(pause)
 const id=revision
 narrate(script[k],()=>{if(here!==token||revision!==id||!auto)return
 if(k<moves.length)step();else{auto=false;stepView()}},tale?films[i][3+k]:null)
 return
 }
 add(controls,btn(k===moves.length?'Tekrar izle':k?'Dinleyerek devam et':'İzle ve dinle',()=>{if(k===moves.length){g.load(start);k=0}auto=true;stepView()},k===moves.length?'btn':'btn primary'),
 k<moves.length&&btn('Hamleyi göster',()=>{quiet();step()}),
 k>0&&btn('Önceki adım',()=>{stop();g.undo();k--;stepView()}),
 btn('Şimdi ben oynayayım',practice12,k===moves.length?'btn primary':'btn'))
 }
 async function step(){
 if(waiting||k>=moves.length)return
 waiting=true;const id=revision,m=moves[k]
 if(!auto)controls.replaceChildren()
 ui.lock();ui.arrow('')
 await animate(m)
 if(token!==here||revision!==id)return
 play(g,m);k++;waiting=false
 if(!trial)return stepView()
 ui.last(m)
 if(k>=moves.length){
 ui.lock();ui.shell.querySelector('.board-caption').textContent='Alıştırma tamamlandı'
 clear19(kind,rid);record('film',String(i),!help,{group:'film',started:began,type:'film',label:title})
 label.textContent='Ders tamamlandı'
 result(fb,help?'Bu kez ipucuyla tamamladın. Sonra bir kez de yardım almadan dene.':sayings[3],'good')
 if(tale){
 S.write('tale18',{...S.read('tale18',{}),[story]:true})
 controls.replaceChildren(prize16('Denizin sırrını çözdün!'),go(story<5?'Sonraki öykü':'Öykülere dön',story<5?'tale:'+(story+1):'stories',true),go('Haritaya dön','adventure'))
 return
 }
 controls.replaceChildren(go('Sıradaki görev',pick14().target,true),btn('Tekrar oyna',practice12),go(i<films.length-1?'Sonraki ders':'Derslere dön',i<films.length-1?'film:'+(i+1):'films',true))
 return
 }
 turn()
 }
 function turn(){
 save();label.textContent='Senin sıran · '+(k+1)+' / '+moves.length;controls.replaceChildren()
 if(g.turn()!==side){fb.textContent='Rakibin hamlesini izle.';return step()}
 ui.lock(false);result(fb,side==='w'?sayings[0]:sayings[1])
 add(controls,btn('İpucu',()=>{help=true;save();ui.arrow(moves[k]);result(fb,sayings[4])}),go('Örneğe dön',tale?'tale:'+story:'film:'+i))
 }
 function practice12(){stop();g.load(start);ui.arrow('');ui.last('');trial=true;help=false;k=0;label.textContent='Örnekteki hamleleri bul';turn()}
 function handle(m){
 if(!trial||waiting)return
 if(m!==moves[k]){help=true;save();ui.arrow(moves[k]);result(fb,feedback14(g.fen(),m,moves[k],script[k+1]),'bad')
 if(!controls.querySelector('.pause14'))controls.append(btn('Mola ver',()=>route('break14'),'btn pause14'))
 return}
 step()
 }
 if(trial)turn();else stepView()
}
function measure12(run){
 const history=S.read('sk-history13',[]),key='sk-measure12',state=S.read(key,null),labels=['Başlangıç','Çalışma sonrası','7 gün sonra','30 gün sonra','90 gün sonra']
 intro('Öğrendiklerim aklımda mı?','Her turda altı farklı konum var. Aynı sıradaki soruların konusu, oynayan rengi ve çözüm uzunluğu aynı. Zorlukları birbirine yakın.')
 if(history.length){
 const report=card('Önceki ölçümler','Başlangıç · Çalışma sonrası · 7 gün · Uzun takipte ayrıca 30 ve 90 gün')
 for(const old of history)report.append(txt(date(old.start)+' · '+old.answers.map(a=>a.filter(x=>x.ok).length+'/6').join(' → ')))
 V.append(report)
 }
 if(!state){
 const length=sel([['5','90 günlük takip · 5 tur'],['3','7 günlük takip · 3 tur']],'5');const start=btn('İlk altı soruya başla',()=>{
 const rows=getState().attempts,sets=pairs12(practice,[...rows.map(a=>a.kind==='think16'?a.id.split(':')[0]:a.kind==='depth18'?a.id.split(':')[1]:a.id),...chapters.flatMap(x=>x.slice(4,6)),...refs.map(x=>x[3]),...S.read('sk-history13',[]).flatMap(x=>x.sets.flat())],adapt(rows,practice).target,Number(length.value))
 if(!sets)return result(fb,'Uygun eşleşme bulunamadı.','bad')
 if(S.write(key,{sets,answers:sets.map(()=>[]),start:Date.now()}))route('measure:run')
 else result(fb,'İlerleme bu cihazda kaydedilemiyor.','bad')
 },'btn primary'),fb=$('div')
 return add(V,field('Ölçüm süresi',length),start,fb,txt('Henüz sonuç yok. İlk turu derslerden önce, ikinci turu çalıştıktan sonra çöz. Takip turları ikinci turdan 7, 30 ve 90 gün sonra açılır. Başladığın programın süresi korunur.'))
 }
 const stage=state.answers.findIndex(x=>x.length<6),when=state.answers[1][5]?.ts+([0,0,7,30,90][stage]||0)*day
 const studied=S.read('sk-modules-v4',[]).some(x=>x.kind==='lesson'&&x.ts>state.answers[0][5]?.ts)||getState().attempts.some(x=>['film','real'].includes(x.kind)&&!x.exam&&x.ts>state.answers[0][5]?.ts)
 const wait=stage>=2&&Date.now()<when||stage===1&&!studied
 if(run&&stage!==-1&&!wait){
 const rows=state.answers[stage],j=rows.length,id=state.sets[stage][j],p=byId.get(id)
 const wasSeen=getState().attempts.some(x=>x.id===id||x.kind==='depth18'&&x.id.endsWith(':'+id)||x.kind==='think16'&&x.id.startsWith(id+':'))
 V.replaceChildren()
 puzzle(p,{study:true,index:j,save(ok){
 const fresh=S.read(key,null)
 if(!fresh||fresh.answers[stage].length!==j)return
 fresh.answers[stage].push({ok,ts:Date.now(),wasSeen})
 if(!S.write(key,fresh))V.prepend(txt('Yanıt kaydedilemedi.'))
 },advance(){route(j===5?'measure':'measure:run')}})
 V.prepend(go('Raporu aç','measure'))
 return
 }
 const grid=$('div','grid10')
 for(const [i,a] of state.answers.entries()){
 const el=card(labels[i],a.length===6?date(a[5].ts):a.length+' / 6 soru tamamlandı')
 if(a.length)add(el,h(a.filter(x=>x.ok).length+' doğru',3),progress(a.filter(x=>x.ok).length/6*100),txt('Daha önce karşılaşılan konumlar · '+a.filter(x=>x.wasSeen).length))
 grid.append(el)
 }
 V.append(grid)
 if(wait)add(V,txt(stage===1?'Önce bir dersin alıştırmasını tamamla ya da bir bulmaca çöz.':'Hatırlama turu '+new Date(when).toLocaleString('tr-TR')+' tarihinde açılır.'),go('Sesli derslere git','films',true))
 else if(stage!==-1)V.append(go(labels[stage]+' · Devam et','measure:run',true))
 if(state.answers[1].length===6){
 const count=i=>state.answers[i].filter(x=>x.ok).length
 add(V,txt('Başlangıca göre doğru sayısındaki değişim · '+(count(1)-count(0))+state.answers.slice(2).map((a,j)=>a.length===6?' / '+labels[j+2]+' · '+(count(j+2)-count(0)):'').join('')))
 }
 if(stage===-1){
 const report=card('Hangi konular akılda kaldı?',labels.slice(0,state.answers.length).join(' → ')+'. Önceden görülen sorular karşılaştırmaya katılmaz.')
 const fresh=state.sets[0].map((id,index)=>({index,group:byId.get(id)?.group})).filter(x=>x.group&&state.answers.every(row=>!row[x.index].wasSeen))
 for(const group of new Set(fresh.map(x=>x.group))){
 const sample=fresh.filter(x=>x.group===group)
 const scores=state.answers.map(row=>sample.filter(x=>row[x.index].ok).length)
 report.append(txt(groups[group]+' · '+scores.map(n=>n+'/'+sample.length).join(' → ')))
 if(scores.at(-1)<sample.length)report.append(go(groups[group]+' çalış','skill:'+group))
 }
 if(!fresh.length)report.append(txt('Tüm turlarda yeni olan eşleşme bulunamadı.'))
 add(report,txt('Her konudan az sayıda soru var. Sonuçları farklı tarihlerdeki ölçümlerle birlikte değerlendirin.','small muted'))
 V.append(report)
 }
 if(stage===-1)V.append(btn('Sonucu arşivle ve yeni ölçüme hazırlan',()=>{
 if(!history.some(x=>x.start===state.start)&&!S.write('sk-history13',[...history,state]))return
 ;(globalThis.skLocal14||localStorage).removeItem(key);route('measure')
 }))
 add(V,txt('Bu kısa ölçüm yalnızca bu tarayıcıdaki performansı gösterir. Dış etkenleri ayırmaz ve eğitimin etkisini tek başına kanıtlamaz.','muted'),btn('Raporu yazdır',()=>window.print()))
}
function validation12(){
 intro('Oyun tarzı için bağımsız değerlendirme','Bir antrenör, uygulamanın tahminini görmeden her hamlenin temel amacını işaretleyebilir. Aynı hamle bir kez sayılır.')
 const data=sample(S.read('sk-games-v4',[]),getState().matches),list=[],known=new Set(),key='sk-ratings12',labels=['Saldırı','Savunma','Konum oyunu','Diğer']
 const rows=S.read(key,[])
 for(const x of data){
 const g=inspectGame(x,new Map())
 if(!g)continue
 for(const m of g.decisions){
 const id=idHash(m.fen+'|'+m.uci)
 if(!known.has(id)){known.add(id);list.push({...m,id})}
 }
 }
 const next=list.find(x=>!rows.some(y=>y.id===x.id))
 const agg=agreement(rows)
 const info=card('Antrenörle uyum',!agg?'Henüz değerlendirme yok.':agg.n+' karar · %'+Math.round(agg.observed*100)+' uyum · Cohen kappa '+(agg.kappa===null?'hesaplanamadı':agg.kappa.toFixed(2)))
 add(info,txt('Kappa, tesadüfen oluşabilecek uyumu hesaba katar. Kararlar aynı kişiden ve maçlardan geldiği için bu sonuç genel bilimsel geçerlilik göstermez. Değerlendiricinin kimliği doğrulanmaz.','muted'))
 V.append(info)
 if(!next)return add(V,txt(list.length?'Mevcut hamlelerin tamamı incelendi.':'Henüz yeterli maç kaydı yok. Hamleleri bulunan bir turnuva maçı ekleyin veya bilgisayara karşı bir maç tamamlayın.'),go('Turnuva günlüğü','tournament'),go('Oyun salonu','camp'))
 const g=new Chess(next.fen),b=boardUI(g,()=>{}),box=card('Bu hamlenin öncelikli amacı ne?',describe(next.fen,next.uci))
 b.lock();b.arrow(next.uci)
 const who=$('input');who.maxLength=36;who.value=rows.at(-1)?.who||''
 const fb=$('div')
 add(box,field('Değerlendiren antrenörün rumuzu',who),fb)
 for(const [j,label] of labels.entries())box.append(btn(label,()=>{
 if(!who.value.trim())return result(fb,'Önce rumuz girin.','bad')
 const ok=S.write(key,[...rows,{id:next.id,a:next.classId,b:j,who:who.value.trim(),ts:Date.now()}])
 if(ok)render();else result(fb,'Karar kaydedilemedi.','bad')
 },'answer'))
 V.append(add($('div','game-layout'),b.shell,box))
}

async function offline12(){
 intro('Yanımda satranç','Dersleri, Türkçe sesleri ve satranç motorunu bu cihaza kaydet. İlk indirmede internet gerekir. Çevrimdışıyken hesap eşitlemesi ve dış bağlantılar çalışmaz.')
 const box=card('Çevrimdışı paket','Yaklaşık 38 MB. Yalnızca kendi cihazında kullan. Paketi kaldırmak çalışma kayıtlarını silmez.'),fb=$('div'),steps=$('div'),here=token
 const install=btn('Uygulamayı kur',async()=>{const outcome=await window.install12();if(outcome)steps.textContent=outcome==='accepted'?'Kurulum isteği kabul edildi.':'Kurulumu daha sonra deneyebilirsin.'})
 function setup(){
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone
 install.hidden=installed||!window.canInstall12()
 steps.textContent=installed?'Uygulama penceresindesin.':window.canInstall12()?'Kurulum bu tarayıcıda kullanılabilir.':'Android’de sayfayı Chrome’da açıp menüden “Ana ekrana ekle” seçeneğine bak. iPhone’da Safari’nin Paylaş menüsünü kullan. Kurulum seçeneği tarayıcıya göre değişir.'
 }
 setup();window.addEventListener('caninstall12',setup,{once:true})
 add(V,box,add(card('Ana ekrana ekle'),steps,install))
 if(!('serviceWorker' in navigator)||!window.caches)return box.append(txt('Bu tarayıcı çevrimdışı paketi desteklemiyor.'))
 const key='sk-static-v12-'+window.version12,paths=window.manifest12
 const start=btn('Çevrimdışı paketi indir',download,'btn primary')
 const remove=btn('Paketi kaldır',async()=>{for(const k of await caches.keys())if(k.startsWith('sk-static-v12-'))await caches.delete(k);render()})
 add(box,fb,row(start,remove))
 async function ready(){
 if(!await caches.has(key))return false
 const cache=await caches.open(key)
 const entries=await cache.keys()
 return paths.every(p=>entries.some(e=>e.url===new URL(p,location.href).href))
 }
 async function download(){
 start.disabled=true;remove.disabled=true
 try{
 const reg=await navigator.serviceWorker.register('./sw12.js',{updateViaCache:'none'})
 await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('Tarayıcı kurulumu tamamlamadı.')),20000))])
 const cache=await caches.open(key);let next=0,n=0
 async function part(){
 while(next<paths.length){
 const p=paths[next++],url=new URL(p,location.href)
 if(!await cache.match(url,{ignoreVary:true})){
 const response=await fetch(url,{cache:'reload',credentials:'same-origin'})
 const mime=response.headers.get('content-type')||''
 if(!response.ok||response.redirected||(!p.endsWith('.html')&&mime.includes('text/html')))throw Error('Dosya alınamadı · '+p)
 if(p.endsWith('.html')&&!(await response.clone().text()).includes('installation12.js'))throw Error('Oturumunu kontrol et.')
 await cache.put(url,response)
 }
 fb.textContent=++n+' / '+paths.length+' dosya hazır.'
 }}
 const jobs=await Promise.allSettled(Array.from({length:4},part))
 const failed=jobs.find(x=>x.status==='rejected')
 if(failed)throw failed.reason
 if(!await ready())throw Error('Paket eksik.')
 for(const k of await caches.keys())if(k.startsWith('sk-static-v12-')&&k!==key)await caches.delete(k)
 result(fb,'Tüm dosyalar hazır. Artık bu cihazda çevrimdışı çalışabilirsin.','good');start.hidden=true;remove.hidden=false
 }catch(e){result(fb,'Paket tamamlanamadı. '+e.message+' Yeniden deneyebilirsin.','bad')}
 finally{start.disabled=false;remove.disabled=false}
 }
 try{
 const ok=await ready();start.hidden=ok;remove.hidden=!(await caches.keys()).some(x=>x.startsWith('sk-static-v12-'));fb.textContent=ok?'Çevrimdışı paket hazır.':'Paket henüz tamamlanmadı.'
 }catch{fb.textContent='Tarayıcının depolama iznini kontrol et.'}
}

function games15(){
 const local=S.read('sk-games-v4',[]).filter(x=>x&&x.result!=='*'&&['1-0','0-1','1/2-1/2'].includes(x.result)&&Array.isArray(x.moves))
 const diary=getState().matches.filter(x=>x.moves).map(x=>({...x,moves:x.moves.trim().split(/\s+/),side:x.color}))
 const games=new Map()
 for(const x of [...local,...diary].filter(x=>x.moves.length&&['w','b'].includes(x.side)&&!x.demo).sort((a,b)=>b.ts-a.ts)){
 const key=idHash([x.side,x.start||x.startFen||new Chess().fen(),...x.moves].join('|'))
 if(!games.has(key))games.set(key,{...x,key})
 }
 return [...games.values()].slice(0,10)
}
function results15(){
 const games=games15(),all=S.read('transfer15',[])
 const reports=games.map(x=>all.find(y=>y.id===x.key)).filter(Boolean)
 const stats=summary15(reports,getState().attempts,practice)
 return {games,reports,stats}
}
function schedule15(){
 const cards=S.get(),now=Date.now()
 const stats=results15().stats.sort((a,b)=>Number(b.repeated)-Number(a.repeated)||b.misses.length-a.misses.length)
 for(const row of stats){
 const x=row.misses.find(x=>!cards['match15:'+x.key]||cards['match15:'+x.key].due<=now)
 if(x)return {target:'recover:'+x.key,title:tactics[row.type][0],reason:'Kendi maçındaki fırsatı bu kez bulabilir misin?'}
 }
 const last=getState().attempts.at(-1)
 const mistakes=S.read('errors15',[]),flag=flags15(mistakes).find(x=>x.key===mistakes.at(-1)?.key)
 if(flag&&(!last||last.ts<=mistakes.at(-1).ts||last.kind==='real'&&!last.ok))return {target:flag.values[2],title:flag.values[0],reason:'Bu durum birkaç bulmacada karşına çıktı. Bir örnekle hatırlayalım.'}
 const weak=stats.find(x=>x.repeated&&x.n-x.ok>=3)
 if(weak&&last?.kind==='real'&&!last.ok&&byId.get(last.id)?.themes.includes(weak.type))return {target:'film:'+tactics[weak.type][2],title:tactics[weak.type][0],reason:'Bu konuda birkaç kez zorlandın. Bir örnek izleyelim.'}
}
function transfer15(){
 const {games,reports,stats}=results15(),left=games.filter(x=>!reports.some(r=>r.id===x.key&&r.version===17)),here=token
 intro('Maçta fırsatı gördüm mü?','Son 10 farklı maçtaki hamlelerini bulmacalarla karşılaştır. Bilgisayara karşı biten maçlar ve maç günlüğündeki hamleli kayıtlar kullanılır.')
 const box=card('Maç taraması',(games.length-left.length)+' / '+games.length+' maç güncel. Eski sonuçları yenilemek için kalan maçları tara. '+reports.reduce((n,r)=>n+r.n,0)+' hamle değerlendirildi.'),status=txt(''),bar=progress(0)
 status.setAttribute('role','status')
 const options=games.map((x,i)=>[x.key,(i+1)+'. maç · '+(x.date||date(x.ts))+' · '+tur(x.side)+' · '+x.moves.length+' yarım hamle'])
 const picker=sel(options,left[0]?.key||games[0]?.key),start=btn('Seçili maçı tara',()=>scan([games.find(x=>x.key===picker.value)])),all=btn('Kalan maçları tara',()=>scan(left),'btn primary'),stop=btn('Durdur',()=>{cancelled=true;engine?.close()})
 let cancelled=false,engine
 stop.hidden=true;bar.hidden=true;all.disabled=!left.length
 if(!games.length)add(box,txt('Henüz hamle kaydı yok. Bir maç bitir veya maç günlüğüne PGN ekle.'),row(link('Maç yap','play.html?bot=1','btn primary'),go('Maç günlüğü','tournament')))
 else add(box,field('Maç seç',picker),row(all,start,stop),bar,status,txt('Stockfish bu cihazda çalışır. Tarama sırasında sayfada kal. Tamamlanan her maç ayrı kaydedilir.','small muted'))
 add(V,box,go('Maçımdan dersler','mylesson',true))
 async function scan(batch){
 if(activeEngine||!batch.length)return
 cancelled=false;picker.disabled=start.disabled=all.disabled=true;stop.hidden=bar.hidden=false
 try{
 engine=activeEngine=new window.StockfishClient()
 for(const [j,x] of batch.entries()){
 status.textContent='Maç '+(j+1)+' / '+batch.length+' hazırlanıyor.'
 const report=await scan15(x,engine,(n,total)=>{
 status.textContent='Maç '+(j+1)+' / '+batch.length+' · '+n+' / '+total+' hamle'
 bar.firstChild.style.width=100*(j+n/total)/batch.length+'%'
 },()=>!cancelled&&token===here)
 if(cancelled||token!==here)return
 if(!S.write('transfer15',[report,...S.read('transfer15',[]).filter(a=>a.id!==x.key)].slice(0,20)))throw Error('Bu cihazda yer kalmadı.')
 }
 if(token===here)render()
 }catch(e){if(here===token){const msg=cancelled?'Tarama durdu. Biten maçlar kaydedildi.':'Tarama tamamlanamadı. Maç kaydını ve motor bağlantısını kontrol et.';render();V.prepend(txt(msg))}}
 finally{if(activeEngine===engine){engine?.close();activeEngine=null}}
 }
const insights=card('Tekrarlanan hatalar','Son 30 hatalı bulmaca hamlesi içinde en az iki ayrı bulmacada görülen durumlar burada gösterilir. Bir hamlenin neden seçildiğini kesin olarak bilemeyiz.')
 const flags=flags15(S.read('errors15',[]))
 if(!flags.length)insights.append(txt('Henüz tekrarlanan bir durum bulunmadı.'))
 for(const {n,values} of flags)add(insights,h(values[0]+' · '+n+' konum',3),txt(values[1]),go('Örnekle çalış',values[2]))
 V.append(insights)
 const grid=$('div','grid10'),tiles=[],empty=txt('Bu seçimde henüz sonuç yok.')
 const filter=sel([['all','Tüm başlıklar ('+stats.length+')'],['played','Maçta görülenler'],['miss','Kaçırılan fırsatlar']],'all',update)
 const search=$('input');search.type='search';search.placeholder='Örneğin çatal';search.oninput=update
 function update(){
 let n=0
 for(const [el,r] of tiles){
 const ok=tactics[r.type][0].toLocaleLowerCase('tr').includes(search.value.trim().toLocaleLowerCase('tr'))&&(filter.value==='all'||r.misses.length||filter.value==='played'&&(r.hits+r.other+r.uncertain))
 el.style.display=ok?'':'none';if(ok)n++
 }
 empty.hidden=n>0
 }
 add(V,row(field('Göster',filter),field('Başlık ara',search)),empty)
 for(const r of stats){
 const [name,hint,film]=tactics[r.type],total=r.hits+r.misses.length
 const b=card(name,hint)
 const fmt=(a,n)=>n?a+' / '+n+'  (%'+Math.round(a/n*100)+')':'Henüz veri yok'
 add(b,txt('Bulmacada ilk deneme · '+fmt(r.ok,r.n)),txt('Maçta değerlendirilen fırsatlar · '+fmt(r.hits,total)))
 if(total)b.append(progress(100*r.hits/total))
 if(r.other+r.uncertain)b.append(txt('Orana katılmayanlar · '+r.other+' yakın seçenek, '+r.uncertain+' belirsiz sonuç.','small muted'))
 if(r.repeated)b.append(txt('Tekrarlanan güçlük · Önce örneği izle, sonra yeniden dene.','notice15'))
 const actions=row(go('İlgili örnek','film:'+film))
 const fresh=practice.filter(p=>p.themes.includes(r.type))
 if(fresh.length)actions.append(btn('Yeni konum',()=>{
 const done=adapt(getState().attempts,practice),held=new Set(S.read('sk-measure12',{})?.sets?.flat()||[])
 const list=fresh.filter(x=>!held.has(x.id)).sort((a,b)=>Math.abs(a.rating-done.target)-Math.abs(b.rating-done.target))
 const p=list.find(x=>!done.used.has(x.id))||list[0]
 if(p)route('real:'+p.id)
 }))
 b.append(actions)
 for(const x of r.misses){
 const n=games.findIndex(g=>g.key+'-'+x.ply===x.key)
 b.append(go((S.get()['match15:'+x.key]?.ok?'✓ ':'')+(n+1)+'. maç · '+x.fen.split(' ')[5]+'. hamleyi dene','recover:'+x.key,true))
 }
 tiles.push([b,r]);grid.append(b)
 }
 update();add(V,grid,go('Rakibin hamlesini tahmin et','predict',true),txt('Kısa motor taraması 37 taktik ve hamle örüntüsünü arar. Aynı hamle birden fazla başlıkta görünebilir. Tüm fırsatları bulamayabilir. 45 santipiyona kadar yakın seçenekler ve 46–109 arasındaki belirsiz farklar kaçırılmış sayılmaz. Aynı taktiği yapan yakın hamleler başarı sayılır.','small muted'),txt('İki farklı konumda aynı taktiği kaçırmak veya en az dört yeni bulmacadan en az üçünde ve en az yarısında zorlanmak tekrar önerisi doğurur. Bu bir öğrenme tanısı değildir.','small muted'))
}
function recover15(key){
 const x=results15().stats.flatMap(r=>r.misses).find(m=>m.key===key)
 if(!x)return transfer15()
 const g=new Chess(x.fen),[title,hint,lesson]=tactics[x.type],board=boardUI(g,answer),panel=card('Bu kez nasıl oynarsın?'),fb=$('div'),actions=row(),began=Date.now()
 let helped=false,ended=false
 intro('Maçımdan bir an',tur(g.turn())+' taşlarla yeniden dene. Bu alıştırma maç sonucunu değiştirmez.')
 add(actions,btn('İpucu',()=>{helped=true;result(fb,hint);board.hint(x.best.slice(0,2))}),btn('Maçtaki hamlem',()=>{helped=true;board.arrow(x.actual);result(fb,describe(x.fen,x.actual))}),btn('Çözümü gör',()=>{helped=true;answer(x.best)}))
 add(panel,fb,actions,go('Maç raporuna dön','transfer'));add(V,add($('div','game-layout'),board.shell,panel))
 function answer(m){
 if(ended)return
 board.arrow('')
 const test=new Chess(x.fen);test.move(m)
 if(m!==x.best&&!test.isCheckmate()){helped=true;board.draw();compare17(x.fen,m,x.best,m===x.actual?x.counter:null,x.reply);result(fb,'Bu, motorun seçtiği örnekten farklı. '+feedback14(x.fen,m,x.best));return}
 ended=true;play(g,m);board.last(m);board.lock()
 record('match15',key,!helped,{started:began,type:'match15',label:title})
 result(fb,(helped?'Birlikte bulduk. ':'Başardın! ')+describe(x.fen,m)+' '+(g.isCheckmate()?'Şahın kaçış yolu kalmadı.':idea(x.fen,m)),'good')
 actions.replaceChildren()
 if(m===x.best&&x.reply&&g.moves({verbose:true}).some(r=>r.lan===x.reply))actions.append(btn('Rakibin olası cevabı',e=>{result(fb,describe(g.fen(),x.reply));play(g,x.reply);board.last(x.reply);e.currentTarget.disabled=true}))
 add(actions,go('Maçımdan dersler','mylesson:'+key.split('-')[0]),go('Derse git','film:'+lesson),go('Günlük görev','home',true))
 }
}
function predict15(param){
 const stats=S.read('guess15',{}),personal=[],filterKey=param.match(/^my:([a-z0-9]+)/)?.[1]
 for(const x of games15()){
 if(filterKey&&x.key!==filterKey)continue
 try{const g=new Chess(x.start||x.startFen||undefined)
 for(const [i,m] of x.moves.entries()){
 const prev=g.move(m)
 if(prev.color===x.side&&x.moves[i+1])personal.push({fen:prev.before,move:m,reply:x.moves[i+1],id:'p'+x.key+'-'+i,name:'Kendi maçın · '+(x.date||date(x.ts))})
 }
 }catch{}
 }
 if(filterKey&&!personal.length)return add(V,card('Bu maçta tahmin edilecek yanıt yok','Daha uzun bir maç seçebilirsin.'),go('Diğer maçlar','predict:my'))
 const own=param.startsWith('my')&&personal.length,list=own?personal:rooms
 const first=list.findIndex(x=>!stats[x.id])
 const i=param.includes('-')?Math.max(0,Math.min(list.length-1,+param.split('-')[1]||0)):Math.max(0,first)
 const r=list[i],g=new Chess(r.fen),side=g.turn();g.move(r.move)
 const fen=g.fen(),reply=new Chess(fen).move(r.reply).lan,board=boardUI(g,guess,{orientation:side}),panel=card(r.name,'Son hamle · '+describe(r.fen,r.move)),fb=$('div'),actions=row(),began=Date.now()
 const counter=txt('')
 function updateCount(){
 const history=list.filter(x=>stats[x.id])
 counter.textContent='İlk denemede doğru tahmin · '+history.filter(x=>stats[x.id].ok).length+' / '+history.length
 }
 updateCount()
 intro('Rakip ne oynadı?',tur(g.turn())+' taşlarla maçta verilen cevabı bul. Farklı bir hamle de iyi olabilir.')
 const pick=sel(list.map((x,n)=>[n,(n+1)+'. '+x.name]),i,v=>route('predict:'+(own?filterKey?'my:'+filterKey:'my':'gm')+'-'+v))
 add(V,row(go('Usta maçları','predict',!own),personal.length&&go('Kendi maçlarım','predict:my',!!own)),field('Konum',pick),counter)
 let done=false
 board.last(r.move)
 actions.append(btn('Yanıtı göster',()=>guess(null)))
 add(panel,fb,actions);V.append(add($('div','game-layout'),board.shell,panel))
 function guess(m){
 if(done)return
 done=true
 const ok=m===reply
 if(!stats[r.id]){stats[r.id]={ok};S.write('guess15',stats)}
 updateCount();record('predict15',r.id,ok,{started:began})
 board.lock();board.arrow(reply)
 result(fb,(ok?'Tam isabet! ':m?'Senin tahminin · '+describe(fen,m)+' ':'')+'Maçta '+describe(fen,reply)+' '+idea(fen,reply),ok?'good':'')
 actions.replaceChildren(btn('Cevabı oynat',e=>{board.arrow('');g.move(reply);board.last(reply);e.currentTarget.disabled=true}),go('Sonraki tahmin','predict:'+(own?filterKey?'my:'+filterKey:'my':'gm')+'-'+((i+1)%list.length),true),go('Maç raporu','transfer'))
 }
}

function prize16(t){
 const box=card(t),art=$('div','prize16')
 art.setAttribute('aria-hidden','true')
 art.innerHTML='<svg viewBox="0 0 180 94" width="180"><path fill="#ffbc47" d="M55 50 49 9 76 24Q90 20 104 24L131 9 125 50Q129 84 90 87T55 50"/><path fill="#fffbeb" d="M90 47C55 12 39 75 90 82 141 75 125 12 90 47"/><path stroke="#183449" stroke-width="5" fill="none" stroke-linecap="round" d="M67 52q6-9 12 0m22 0q6-9 12 0"/><path fill="#e16939" d="m82 58 8 11 8-11Z"/><g fill="#efad23"><path d="m20 27 5 12 12 5-12 5-5 12-5-12-12-5 12-5Z"/><path d="m158 18 5 12 12 5-12 5-5 12-5-12-12-5 12-5Z"/></g></svg>'
 box.prepend(art);return box
}
function listen16(t){return btn('Sesli dinle',()=>read8(t))}
function think16(){
 const done=getState().attempts,used=new Set(done.filter(a=>a.kind==='think16').map(a=>a.id.split(':')[0])),held=new Set(S.read('sk-measure12',{})?.sets?.flat()||[])
 const target=adapt(done,practice).target
 const pool=practice.filter(x=>!held.has(x.id)&&x.line.length>=3).sort((a,b)=>Number(used.has(a.id))-Number(used.has(b.id))||Math.abs(a.rating-target)-Math.abs(b.rating-target))
 let qs
 const p=pool.find(x=>(qs=challenge(x)))
 if(!p)return intro('Hamleden önce','Şimdilik uygun bir konum yok.')
 intro('Hamleden önce','Önce tahtayı incele. Dört soruyu yanıtla, sonra devam hamlesini sen oyna.')
 const g=new Chess(p.fen),panel=card(),ui=boardUI(g,move,{last:p.last}),fb=txt(''),score=[]
 const layout=add($('div','game-layout'),ui.shell,panel)
 V.append(layout);ui.lock()
 let i=0,start=Date.now(),hint=false
 function save(ok){
 if(score.length>i)return
 score.push(ok);record('think16',p.id+':'+i,ok,{started:start})
 }
 function step(){
 start=Date.now();panel.replaceChildren();fb.textContent='';fb.hidden=true
 add(panel,txt((i+1)+' / 5 · '+skills16[i],'muted'),progress((i+1)*20))
 if(i===3){play(g,p.line[0]);ui.last(p.line[0])}
 if(i===4){
 play(g,p.line[1]);ui.last(p.line[1]);ui.lock(false)
 const prompt='Rakibin cevabını gördün. Şimdi '+tur(g.turn()).toLocaleLowerCase('tr')+' taşlarla nasıl devam edersin? Hamleni tahtada yap.'
 add(panel,h(prompt,3),listen16(prompt),fb,btn('İpucu',()=>{hint=true;ui.arrow(p.line[2]);result(fb,describe(g.fen(),p.line[2]))}));return
 }
 const [q,a,b,why,arrow]=qs[i],choices=$('div','choices16')
 const answers=Math.random()<.5?[a,b]:[b,a];add(panel,h(q,3),choices,listen16(q+' '+answers.join('. ')),fb)
 for(const v of answers)choices.append(btn(v,()=>{
 save(v===a);choices.replaceChildren(txt('Seçimin · '+v))
 ui.arrow(arrow);result(fb,(v===a?'Buldun! ':i===3?'Diğer cevabı da inceleyelim. ':'Birlikte bakalım. ')+why,v===a?'good':'')
 panel.append(btn(i===3?'Tahtada dene':'Devam et',()=>{ui.arrow('');i++;step()},'btn primary'))
 }))
 }
 function move(m){
 const ok=m===p.line[2];save(ok&&!hint)
 if(!ok){ui.draw();compare17(g.fen(),m,p.line[2],null,p.line[3]);result(fb,idea(g.fen(),m)+' Örnekte farklı bir hamle var. Yeniden dene.');return}
 const msg=describe(g.fen(),m)+' '+idea(g.fen(),m)
 play(g,m);ui.arrow('');ui.last(m);ui.lock()
 panel.replaceChildren(add(prize16('Bilge Baykuş ile beş adım tamam!'),txt(msg),txt('İlk denemede yardımsız · '+score.filter(Boolean).length+' / 5'),row(go('Yeni konum','think',true),go('Sonuçlarım','tracking'))))
 }
 step()
}
function track16(){
 intro('Düşünme günlüğü','Her konumun ilk yanıtı sayılır. İpuçlarıyla bulunan son hamle yardımsız başarıya eklenmez.')
 const rows=getState().attempts.filter(x=>x.kind==='think16').sort((a,b)=>a.ts-b.ts)
 const grid=$('div','grid10')
 skills16.forEach((label,i)=>{
 const a=[...new Map(rows.filter(x=>x.id.endsWith(':'+i)).reverse().map(x=>[x.id,x])).values()].reverse()
 const pct=b=>b.length?Math.round(100*b.filter(x=>x.ok).length/b.length):0
 const tile=card(label,a.length?a.filter(x=>x.ok).length+' / '+a.length+' doğru · Ortalama '+Math.round(a.reduce((n,x)=>n+x.sec,0)/a.length)+' saniye':'Henüz yanıt yok.')
 if(a.length)tile.append(progress(pct(a)))
 if(a.length>=10)tile.append(txt('İlk 5 konumda %'+pct(a.slice(0,5))+' · Son 5 konumda %'+pct(a.slice(-5))))
 grid.append(tile)
 })
 add(V,grid,txt('Konumların zorlukları değişebilir. Yanıtlar, maç sırasında aynı alışkanlığın kazanıldığını kanıtlamaz. Rakip cevabında yalnızca örnekle eşleşme ölçülür.'),row(go('Beş adımı çalış','think',true),go('Öğrenme ölçümü','measure'),go('İçerik denetimi','audit')))
}
function plan16(param){
 intro('Rakibe göre plan kur','Rakibin oyununa göre bir plan seç. Dört veya sekiz hamle boyunca aynı fikri takip et. Her konumda başka iyi yollar da olabilir.')
 if(!paths16[param]||!/^\d+$/.test(param)){
 const grid=$('div','grid10')
 paths16.forEach(([title,start,line,tips],i)=>{
 const done=getState().attempts.some(a=>a.kind==='plan16'&&a.id==='plan'+i&&a.ok)
 grid.append(add(card(title,tips.split('|').length+' hamle · '+tips.split('|')[0]),go(done?'✓ Yeniden oyna':'Planı dene','plans16:'+i,true)))
 });V.append(grid);return
 }
 const [name,base,line,tips]=paths16[param],g=new Chess(),test=new Chess()
 base.split(' ').forEach(x=>g.move(x));test.load(g.fen())
 const moves=line.split(' ').map(x=>test.move(x).lan),panel=card(),ui=boardUI(g,move),start=Date.now(),fb=txt('')
 let i=0,clean=true
 function step(){
 const t=tips.split('|')[i/2]
 panel.replaceChildren(h(name,3),txt('Adım '+(i/2+1)+' / '+Math.ceil(moves.length/2)),progress((i/2+1)*100/Math.ceil(moves.length/2)),h(t,3),listen16(t),fb,row(btn('Okla göster',()=>{clean=false;ui.arrow(moves[i])}),go('Plan seç','plans16')))
 }
 async function move(m){
 if(m!==moves[i]){
 const here=token;ui.lock();result(fb,'Hamleni inceliyorum…')
 const v=await assess18(g.fen(),m)
 if(here!==token)return
 ui.lock(false)
 if(v==='different')clean=false
 result(fb,(v==='near'?'Bu da iyi bir seçenek! Dersin planına devam etmek için örnek hamleyi bul. ':v==='unknown'?'Motor karar veremedi. Örnek plandaki hedefe dön. ':'Örnekle karşılaştırıp yeniden dene. ')+idea(g.fen(),m))
 if(v!=='near')compare17(g.fen(),m,moves[i],null,moves[i+1])
 return
 }
 play(g,m);ui.arrow('');ui.last(m);ui.lock();i++
 if(i===moves.length){
 record('plan16','plan'+param,clean,{started:start})
 panel.replaceChildren(add(prize16('Planı tamamladın!'),txt(tips.split('|').join(' ')),txt('Şimdi kendi sözlerinle anlat. İlk hamlen son hamlene nasıl yardım etti?'),row(go('Diğer planlar','plans16',true),go('Yeniden dene','plans16:'+param))))
 return
 }
 panel.replaceChildren(h('Şimdi rakibin sırası',3),txt('Sence ne oynayacak?'),btn('Rakibin cevabını gör',()=>{
 const u=moves[i++],s=describe(g.fen(),u);play(g,u);ui.last(u);ui.lock(false);step();result(fb,'Rakibin hamlesi · '+s)
 },'btn primary'))
 }
 add(V,add($('div','game-layout'),ui.shell,panel));step()
}
function mind16(){
 intro('Turnuva molası','Burada puan yok. Zor bir anda ne yapabileceğini prova et.')
 const box=card(),goal=sel(['Önce rakibin tehdidine bakacağım.','Hamleden sonra saatime basacağım.','Hata yaparsam durup tahtaya yeniden bakacağım.'].map(t=>[t,t]),S.read('goal16','Önce rakibin tehdidine bakacağım.'),v=>S.write('goal16',v))
 const breathe=btn('Kısa bir mola ver',()=>{breathe.disabled=true;breathe.textContent='Omuzlarını gevşet. Rahatça nefes al.';breathe.classList.add('rest16');setTimeout(()=>{breathe.disabled=false;breathe.textContent='Hazırsan tahtaya dön. Bir mola daha ver';breathe.classList.remove('rest16')},8000)})
 add(V,add(card('Bugünkü hedefim'),field('Maçta neyi hatırlamak istiyorsun?',goal),row(breathe)),box)
 function show(i){
 const [q,a,b,t]=scenes[i]
 box.replaceChildren(txt((i+1)+' / '+scenes.length),h(q,3),listen16(q))
 for(const x of Math.random()<.5?[a,b]:[b,a])box.append(btn(x,()=>{
 box.replaceChildren(h(q,3),txt(x===a?'Bu iyi bir başlangıç.':'Bir de şu yolu dene. '+a),txt(t),listen16(t),i===scenes.length-1?go('Maç provası','camp',true):btn('Sıradaki durum',()=>show(i+1),'btn primary'))
 }))
 }
 show(0)
}
function device16(){
 intro('Cihaz kontrolü','Bu ekranda kendi telefonunun veya bilgisayarının sonuçlarını görebilirsin. Test sırasında sekmeyi açık tut.')
 const box=card('Tahta ve ses'),g=new Chess(),ui=boardUI(g,()=>{}),out=txt(''),here=token
 ui.lock()
 const run=btn('Tahtayı test et',()=>{
 run.disabled=true;let prev=0;const times=[]
 function frame(t){
 if(here!==token)return
 if(prev)times.push(t-prev)
 prev=t;ui.last(times.length%2?'e2e4':'g1f3')
 if(times.length<50)return requestAnimationFrame(frame)
 run.disabled=false
 const ms=times.sort((a,b)=>a-b)[47]
 const tr=window.speechSynthesis?.getVoices().filter(v=>/^tr/i.test(v.lang)).length||0
 let storage='Kullanılamıyor'
 try{const k='sk-test-'+Date.now();localStorage.setItem(k,k);if(localStorage.getItem(k)===k)storage='Çalışıyor';localStorage.removeItem(k)}catch{}
 out.textContent='Ekran genişliği '+innerWidth+' piksel. Yatay taşma '+(document.documentElement.scrollWidth>innerWidth+1?'var':'yok')+'. 50 tahta yenilemesinin 48’i en fazla '+Math.ceil(ms)+' ms sürdü. Yerel kayıt · '+storage+'. Türkçe cihaz sesi sayısı · '+tr+'.'
 }
 requestAnimationFrame(frame)
 },'btn primary')
 add(V,add($('div','game-layout'),ui.shell,add(box,row(run,listen16('Sıra sende. Şahın güvende mi? Önce rakibin son hamlesine bak.')),out,go('Ses stüdyosu','studio'))))
}

function compare17(fen,m,best,reply,answer){
 const modal=$('dialog','demo17'),pane=card(),g=new Chess(fen),ui=boardUI(g,()=>{}),here=token
 ui.lock()
 const paths=[frames17(fen,m,reply),frames17(fen,best,answer)]
 let branch=0,index=0
 const close=()=>{quiet();modal.close();modal.remove();window.removeEventListener('hashchange',close)}
 function draw(){
 const frames=paths[branch],f=frames[index]
 g.load(f.fen);ui.last(f.last||'');ui.arrow(f.arrow||'')
 for(const sq of f.risk||[]){
 const el=ui.shell.querySelector('[aria-label^="'+sq+' "]')
 if(el){el.classList.add('risk17');el.setAttribute('aria-label',el.getAttribute('aria-label')+' · saldırı altında ve korumasız')}
 }
 const back=btn('Geri',()=>{index--;draw()});back.disabled=!index
 const forward=index<frames.length-1?btn('İlerle',()=>{index++;draw()},'btn primary'):branch?btn('Bitir',close,'btn primary'):btn('Örnekle karşılaştır',()=>{branch=1;index=0;draw()},'btn primary')
 const switcher=row(...['Senin hamlen','Örnek hamle'].map((t,j)=>btn(t,()=>{branch=j;index=0;draw()},j===branch?'btn primary':'btn')))
 pane.replaceChildren(switcher,txt((index+1)+' / '+frames.length+' · '+f.title),progress((index+1)*100/frames.length),txt(f.text),row(back,forward,listen16(f.text)))
 if(voiceOn&&here===token)read8(f.text)
 }
 modal.setAttribute('aria-label','İki hamleyi karşılaştır')
 add(modal,btn('Kapat',close),add($('div','game-layout'),ui.shell,pane));document.body.append(modal)
 modal.oncancel=e=>{e.preventDefault();close()};window.addEventListener('hashchange',close);modal.showModal();draw()
}
async function myLesson17(param){
 const {games,reports}=results15(),here=token
 intro('Maçımdan dersler','Kendi hamleni örnek hamleyle karşılaştır. Sonra tahtada bir daha dene.')
 if(!games.length)return add(V,card('İlk dersin bir maçla başlıyor','Bilgisayarla bir maçı bitir veya maç günlüğüne hamleleriyle birlikte bir oyun ekle.'),row(link('Maç yap','play.html?bot=1','btn primary'),go('Maç günlüğü','tournament')))
 const game=games.find(x=>param===x.key)||games[0],report=reports.find(x=>x.id===game.key)
 const pick=sel(games.map((x,i)=>[x.key,(i+1)+'. maç · '+(x.date||date(x.ts))+' · '+tur(x.side)+' · '+x.moves.length+' yarım hamle']),game.key,k=>route('mylesson:'+k))
 add(V,field('Maç seç',pick))
 if(report?.version!==17){
 const box=card('Dersini hazırlayalım','Motor bu cihazda çalışır. Tarama bitene kadar burada kal.'),status=txt(''),bar=progress(0)
 const start=btn('Dersi hazırla',async()=>{
 if(activeEngine)return
 start.disabled=true;let sf
 try{
 sf=activeEngine=new window.StockfishClient()
 const data=await scan15(game,sf,(n,total)=>{status.textContent=n+' / '+total+' hamle tarandı.';bar.firstChild.style.width=100*n/total+'%'},()=>here===token)
 if(token!==here)return
 if(!S.write('transfer15',[data,...S.read('transfer15',[]).filter(x=>x.id!==game.key)].slice(0,20)))throw Error()
 render()
 }catch{if(token===here)result(status,'Tarama tamamlanamadı. Maç kaydını ve cihazdaki boş alanı kontrol et.')}
 finally{start.disabled=false;if(sf&&activeEngine===sf){sf.close();activeEngine=null}}
 },'btn primary')
 V.append(add(box,status,bar,row(start,go('Durdur ve çık','learn'))))
 if(param==='auto')start.click()
 return
 }
 const list=lessons17([report])
 if(!list.length)return add(V,card('Bu taramada kaçırılmış fırsat bulunmadı','Kısa tarama bütün hataları bulamayabilir. Şimdi aynı maçta rakibinin hamlesini tahmin et.'),go('Tahmin çalışması','predict:my:'+game.key,true),go('Maç raporu','transfer'))
 const grid=$('div','grid10')
 for(const x of list){
 const [title,hint]=tactics[x.types[0]],g=new Chess(x.fen),ui=boardUI(g,()=>{})
 ui.lock()
 const box=card(x.fen.split(' ')[5]+'. hamle · '+title,hint)
 if(x.types.length>1)box.append(txt('Aynı hamlede ayrıca '+x.types.slice(1).map(t=>tactics[t][0]).join(', ')))
 add(box,ui.shell,row(btn('İki yolu izle',()=>compare17(x.fen,x.actual,x.best,x.counter,x.reply)),go('Kendim deneyeyim','recover:'+x.key,true)))
 if(S.get()['match15:'+x.key]?.ok)box.append(txt('✓ Yardımsız çözüldü'))
 grid.append(box)
 }
 add(V,txt(list.length+' farklı konum bulundu. Motorun kısa taraması başka iyi hamleleri gözden kaçırabilir.'),grid,go('Tüm maç raporları','transfer'))
}

function vault18(){
 intro('Aile yedeği','Bu cihazdaki tüm öğrenci profilleri, ders ilerlemesi, kişisel ayarlar, maçlar, turnuva notları, tekrar tarihleri ve ölçümler birlikte saklanır. Ses dosyaları ve çevrimdışı paket cihazda kalır.')
 const box=card('Hesapta bir aile yedeği','İlk yedeklemeyi burada başlat. Otomatik yedekleme açıksa uygulama açıkken değişiklikler hesabına gönderilir. Bu işlem cihazlar arasında kayıtları birleştirmez.')
 const msg=txt(''),list=card('Hesaptaki kopya'),auto=btn('',()=>run(async()=>{
 if(localStorage.getItem('vault18-auto')==='yes'){localStorage.removeItem('vault18-auto');return 'Bu cihazda otomatik yedekleme kapalı.'}
 if(!await saveFamily(true))return 'Yedek değiştirilmedi.'
 localStorage.setItem('vault18-auto','yes');return 'Otomatik yedekleme açık.'
 }))
 const line=txt('')
 function show(){
 auto.textContent=localStorage.getItem('vault18-auto')==='yes'?'Otomatik yedeklemeyi kapat':'Yedekle ve otomatik kaydı aç'
 const t=Number(localStorage.getItem('vault18-date'))
 line.textContent=(t?'Bu cihazdan son kayıt · '+new Date(t).toLocaleString('tr-TR'):'Bu cihazdan henüz yedek alınmadı.')+' '+(localStorage.getItem('vault18-error')||'')
 }
 async function run(fn){
 const buttons=[...V.querySelectorAll('button')];buttons.forEach(x=>x.disabled=true);msg.textContent='İşlem sürüyor…'
 try{msg.textContent=await fn()}catch(e){msg.textContent=e.message}
 finally{buttons.forEach(x=>x.disabled=false);show()}
 }
 const inspect=btn('Yedeği kontrol et',()=>run(async()=>{
 const r=await remote();list.replaceChildren()
 if(!r.data)return 'Hesapta henüz aile yedeği yok.'
 const data=await unpack(r.data)
 add(list,h(new Date(r.data.time).toLocaleString('tr-TR'),3),txt(data.profiles.map(p=>p.name).join(' · ')),txt('Mevcut kayıtlar korunur. Her öğrenci ayrı bir kopya olarak eklenir. Bu cihazda otomatik yedekleme durur.'),btn('Yeni profiller olarak geri yükle',()=>run(async()=>{
 if(!confirm('Yedekteki '+data.profiles.length+' profili bu cihaza eklemek istiyor musun?'))return 'İptal edildi.'
 restore(data,family14.family(),localStorage);localStorage.removeItem('vault18-auto');list.replaceChildren(go('Profilleri aç','profiles',true));return 'Profiller eklendi.'
 })))
 return 'Yedek okundu.'
 }))
 msg.setAttribute('role','status');show()
 add(V,add(box,line,row(btn('Şimdi yedekle',()=>run(async()=>await saveFamily(true)?'Yedek kaydedildi.':'Yedek değişmedi.'),'btn primary'),auto,inspect),msg),list,go('Ana profil eşitlemesi','sync'))
}
function focus18(){
 const s=getState()
 return focusTask(s,practice,new Set(S.read('sk-measure12',{})?.sets?.flat()||[]),adapt(s.attempts,practice).target)
}
function focusBox18(){
 const r=focus18(),box=card('Turnuvadan çalışma planına','Son 28 günde kaydettiğin son sekiz maçta zorlandığın konulara bakılır. Galibiyet bir, beraberlik iki, yenilgi üç çalışma puanı getirir. En yüksek toplam için en fazla altı farklı bulmaca seçilir.')
 if(r&&groups[r.topic])add(box,h(groups[r.topic],3),txt(r.count+' maç · '+Math.min(r.done,r.goal)+' / '+r.goal+' farklı bulmaca'),progress(r.done/r.goal*100),r.next?go('Turnuva çalışması','real:'+r.next,true):txt(r.done>=r.goal?'Bu hedef tamamlandı.':'Uygun yeni konum yok.'))
 else box.append(txt('Bir maç kaydettiğinde ilk plan burada görünecek.'))
 return box
}
function weekly18(){
 const r=week18(history10()),s=getState()
 intro('Haftalık veli raporu',family14.current.name+' · Bugün dahil son yedi gün. Uygulama açıldığında güncel kayıtlardan hesaplanır.')
 add(V,add($('div','topstats'),stat(r.days+' / 7','Çalışılan gün'),stat(r.n,'Farklı bulmaca'),stat(r.ok+' / '+r.n,'Haftanın ilk denemesinde doğru')))
 const grid=$('div','grid10')
 for(const t of r.topics)grid.append(add(card(groups[t.group]||'Bulmaca',t.ok+' / '+t.n+' doğru'),progress(t.ok/t.n*100),go('Bu konuyu çalış','skill:'+t.group)))
 const weak=r.topics.find(t=>t.n>=3&&t.ok<t.n)
 add(V,grid,card('Bu hafta birlikte deneyin',weak?groups[weak.group]+' konusunda bir konum seçin. Önce çocuğunuzdan rakibin tehdidini göstermesini isteyin. Sonra iki hamleyi karşılaştırın.':'Birlikte kısa bir maç oynayın. çocuğunuzdan seçtiği bir hamlenin nedenini anlatmasını isteyin.'),depthBox18(s.attempts),focusBox18(),row(go('Ayrıntılı rapor','report:7'),btn('Yazdır veya PDF kaydet',()=>window.print())))
}
function depthBox18(rows){
 const box=card('Tahtayı zihinde canlandırma','Son 30 günde her düzey için ilk denemeler. Rakibin örnek cevabı verilir. Bu ölçüm gerçek maçtaki hesaplama gücünü tek başına göstermez.')
 for(let d=1;d<=4;d++){
 const seen=new Map()
 for(const a of rows.filter(a=>a.kind==='depth18'&&a.id.startsWith(d+':')&&a.ts>Date.now()-30*day).sort((a,b)=>a.ts-b.ts))if(!seen.has(a.id))seen.set(a.id,a)
 const a=[...seen.values()]
 box.append(txt(d+' kendi hamlesi · '+(a.length?a.filter(x=>x.ok).length+' / '+a.length+' doğru · Ortalama '+Math.round(a.reduce((n,x)=>n+x.sec,0)/a.length)+' saniye':'Henüz denenmedi')))
 }
 return add(box,go('Zihin tahtası','depth',true))
}
function depth18(param){
 const d=Number(param)
 if(![1,2,3,4].includes(d)){
 intro('Zihin tahtası','Hamleleri tahtayı oynatmadan hesapla. Her adımda taşın bulunduğu kareye, ardından gideceği kareye dokun.')
 add(V,depthBox18(getState().attempts),row(...[1,2,3,4].map(n=>go(n+' hamle','depth:'+n,n===1))),go('Hafıza oyunu','vision'));return
 }
 const s=getState(),seen=new Set(s.attempts.filter(x=>x.kind==='depth18').map(x=>x.id.split(':')[1])),held=new Set(S.read('sk-measure12',{})?.sets?.flat()||[])
 const target=adapt(s.attempts,practice).target
 const p=practice.filter(p=>!held.has(p.id)&&p.line.length>=2*d-1&&p.line.slice(0,d*2-1).every(u=>u.length===4)).sort((a,b)=>Number(seen.has(a.id))-Number(seen.has(b.id))||Math.abs(a.rating-target)-Math.abs(b.rating-target))[0]
 if(!p)return intro('Zihin tahtası','Bu düzeyde uygun konum kalmadı.')
 const steps=blindLine(p,d),g=new Chess(p.fen),ui=boardUI(g,()=>{}),box=card(),fb=txt(''),log=txt(''),controls=row(),start=Date.now()
 let i=0,from='',ended=false
 intro('Zihin tahtası · '+d+' hamle',tur(g.turn())+' taşlarla oyna. Tahta ilk konumda kalacak. Rakibin cevabını okuyup taşları zihninde hareket ettir.')
 const cells=[...ui.shell.querySelectorAll('.sq')]
 ui.shell.querySelector('.row').hidden=true
 ui.shell.querySelector('.board-caption').textContent='Başlangıç konumu'
 add(V,add($('div','game-layout'),ui.shell,add(box,log,fb,controls,go('Düzey seç','depth'))))
 function ask(){fb.textContent=(i/2+1)+'. hamle · Önce taşının karesini seç.'}
 ask()
 cells.forEach(el=>{const sq=el.getAttribute('aria-label').slice(0,2);el.onclick=()=>{
 if(ended)return
 if(!from){from=sq;el.classList.add('sel');fb.textContent=sq+' seçildi. Hedefi seç veya iptal için aynı kareye dokun.';return}
 cells.forEach(c=>c.classList.remove('sel'));const m=from+sq;from=''
 if(m.slice(0,2)===sq)return ask()
 if(steps[i].u!==m)return finish(false,m)
 if(i+1===steps.length)return finish(true,m)
 log.textContent+='Sen · '+describe(steps[i].fen,m)+' Rakip · '+describe(steps[i+1].fen,steps[i+1].u)+' '
 if(voiceOn)read8(describe(steps[i+1].fen,steps[i+1].u))
 i+=2;ask()
 }})
 function finish(ok,m){
 ended=true;ui.lock();record('depth18',d+':'+p.id,ok,{started:start})
 const legal=new Chess(steps[i].fen).moves({verbose:true}).some(x=>x.lan===m)
 result(fb,ok?'Tüm diziyi doğru takip ettin!':(legal?'Bu hamle örnektekinden farklı.':'Bu kareler arasında şu anda hamle yapılamıyor.')+' '+describe(steps[i].fen,steps[i].u),ok?'good':'')
 let j=0
 const next=btn('Çözümü adım adım izle',()=>{const x=steps[j++];g.load(x.after);ui.last(x.u);log.textContent=describe(x.fen,x.u);next.textContent='Sonraki hamle';next.disabled=j===steps.length})
 add(controls,next,go('Yeni konum','depth:'+d,true))
 }
}

async function assess18(fen,m){
 if(activeEngine)return 'unknown'
 let sf
 const here=token
 try{
 sf=activeEngine=new window.StockfishClient()
 const best=await sf.evaluate(fen,{ms:500,skill:20})
 if(here!==token)return 'unknown'
 if(best.move===m&&best.depth>=8)return 'near'
 const alt=await sf.evaluate(fen,{ms:500,skill:20,searchmoves:m})
 return closeMove(best,alt,m)
 }catch{return 'unknown'}
 finally{if(sf&&activeEngine===sf){sf.close();activeEngine=null}}
}
function stories18(){
 intro('Kıvılcım ve altı deniz','Her denizde bir satranç sırrı var. Önce öyküyü izle, sonra hamleleri kendin bul.')
 const grid=$('div','grid10')
 tales.forEach(([id,name,opening],j)=>{
 const c=card(name,opening)
 c.prepend(story15(chapters[j*6],j*6,questState()))
 add(c,go((S.read('tale18',{})[j]?'✓ ':'')+'Öyküyü aç','tale:'+j,true))
 grid.append(c)
 })
 V.append(grid)
}

function finder19(grid,items){
 const learn=document.body.dataset.page==='learn',bar=$('div','find19'),search=$('input'),chips=$('div','chips19'),status=$('span','small muted'),nothing=card('Nerede olabilir?','Daha kısa bir kelime dene veya bütün seçenekleri göster.')
 search.type='search';search.placeholder=learn?'Ders veya çalışma ara':'Veli araçlarında ara';search.setAttribute('aria-label',search.placeholder)
 const links=[...grid.children]
 let active='Tümü'
 function filter(){
 let n=0
 links.forEach((a,i)=>{
 const [label,url,desc]=items[i]
 const ok=(active==='Tümü'||section19(url)===active)&&matches19(label+' '+desc+' '+(url==='repertoire'?'açılış':url==='vault'?'bulut kayıt':url==='weekly'?'hafta gelişim':''),search.value)
 a.hidden=!ok;if(ok)n++
 })
 for(const b of chips.children)b.setAttribute('aria-pressed',String(b.textContent===active))
 nothing.hidden=!!n;status.textContent=n+' seçenek'
 }
 const reset=()=>{active='Tümü';search.value='';filter();search.focus()}
 if(learn)for(const title of ['Tümü','Dersler','Alıştırmalar','Maçlar','Tekrar'])chips.append(btn(title,()=>{active=title;filter()}))
 status.setAttribute('role','status')
 add(bar,row(search,status),chips)
 nothing.append(btn('Aramayı temizle',reset,'btn primary'))
 search.oninput=filter
 search.onkeydown=e=>{if(e.key==='Escape')reset();if(e.key==='Enter'&&links.filter(a=>!a.hidden).length===1)links.find(a=>!a.hidden).click()}
 add(V,bar,nothing);filter()
}
function resume19(){
 const v=S.read('sk-resume19',null)
 if(!valid19(v,byId,films,tales)||v.kind==='real'&&S.read('sk-measure12',{})?.sets?.flat().includes(v.id))return null
 return v
}
function resumeHome19(plan){
 const v=resume19()
 if(!v)return plan
 const title=v.kind==='real'?groups[byId.get(v.id).group]+' bulmacası':v.kind==='film'?films[v.id][0]:tales[v.id][1]
 return {...plan,target:'continue19',title,reason:(v.kind==='real'?'Hamle ':v.trial?'Alıştırma · Adım ':'Adım ')+(v.kind==='real'?v.step/2+1:v.step+1),resume:true}
}
function continue19(){
 const v=resume19()
 if(!v)return route('home')
 if(v.kind==='real')return puzzle(byId.get(v.id),null,true,null,v)
 if(v.kind==='tale')return movie12(tales[v.id][0],v.id,v)
 return movie12(v.id,-1,v)
}
function mark19(v){
 if(!S.write('sk-resume19',{...v,ts:Date.now()})&&!V.querySelector('.save19'))V.prepend(txt('Kaldığın adım kaydedilemedi. Cihazda boş alan olup olmadığını kontrol et.','save19'))
}
function clear19(kind,id){
 const old=S.read('sk-resume19',null)
 if(old?.kind===kind&&old.id===id)S.write('sk-resume19',null)
}
function keys19(board,cap,cancel){
 cap.setAttribute('role','status')
 board.setAttribute('role','group')
 board.setAttribute('aria-label','Satranç tahtası. Yön tuşlarıyla gezin, Enter ile seçin. Esc ile seçimi kaldırın.')
 let index=0
 function focus(i){
 const cells=board.querySelectorAll('.sq')
 if(!cells[i]||cells[i].disabled)return
 cells[index]?.setAttribute('tabindex','-1')
 index=i;cells[i].tabIndex=0;cells[i].focus({preventScroll:true})
 }
 board.addEventListener('keydown',e=>{
 if(!e.target.matches('.sq'))return
 if(e.key==='Escape'){e.preventDefault();if(document.body.dataset.page==='depth')board.querySelector('.sel')?.click();else cancel();focus(index);return}
 if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key))return
 e.preventDefault();focus(cell19(index,e.key))
 })
 board.addEventListener('focusin',e=>{
 const cells=[...board.querySelectorAll('.sq')],n=cells.indexOf(e.target)
 if(n>=0){cells[index].tabIndex=-1;index=n;cells[index].tabIndex=0}
 })
 board.addEventListener('click',e=>{if(e.detail===0&&e.target.closest('.sq'))queueMicrotask(()=>focus(index))},true)
 return ()=>{const cells=board.querySelectorAll('.sq');cells.forEach((c,i)=>c.tabIndex=i===index?0:-1)}
}
