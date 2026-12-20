// Only the curriculum travels with this form. No student data or previous notes.
export function reviewForm(items){
 const data=JSON.stringify(items).replace(/</g,'\\u003c')
 return `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Satranç Kaşifi • Ders inceleme</title><style>body{font:18px/1.5 system-ui;max-width:940px;margin:20px auto;padding:15px;background:#f4f7f4;color:#143e40}main{display:flex;gap:20px;flex-wrap:wrap}article{flex:1;min-width:min(100%,300px)}#board{display:grid;grid-template-columns:repeat(8,1fr);width:min(100%,400px);align-self:start}#board span{aspect-ratio:1;display:grid;place-items:center;font:clamp(20px,8vw,38px) serif;color:black}button,input,textarea,select{box-sizing:border-box;max-width:100%;font:inherit;border:1px solid #779894;border-radius:10px;padding:9px;margin:5px 0}button{background:#135b56;color:white}label{display:block}textarea{width:100%}code{overflow-wrap:anywhere}</style>
 <h1>Satranç Kaşifi • Ders inceleme</h1><p>Önce tahtayı ve hamleleri kontrol edin. Birden çok doğru yanıt, gereksiz terim ya da düzeye uygun olmayan adım varsa not edin. Kayıtlar yalnızca bu sayfa açıkken tutulur. Kapatmadan önce notları indirin. Öğrenci bilgisi girmeyin.</p>
 <label>Ders <select id="pick"></select></label><main><div id="board"></div><article><b id="name"></b><p id="question"></p><p id="answer"></p><p id="text"></p><code id="line"></code></article></main>
 <form><label>İnceleyen <input id="author" maxlength="48" required placeholder="Baş harfler"></label><section></section>
 <label>Gerekçe ve düzeltme önerisi<textarea id="note" required maxlength="1200"></textarea></label>
 <button>Kaydet ve ilerle</button> <button type="button" id="export">Notları indir</button> <span id="status"></span></form>
 <script>
 const list=${data},$=id=>document.getElementById(id),pick=$('pick'),saved=new Map(),criteria=['Satranç doğruluğu','Çocuk için anlaşılır dil','Zorluk düzeyi']
 list.forEach((x,i)=>pick.add(new Option(x.name,i)))
 const selects=criteria.map(label=>{let l=document.createElement('label'),s=document.createElement('select');l.append(label+' ',s);document.querySelector('section').append(l);s.required=true;s.add(new Option('Seçiniz',''));for(let v of ['Uygun','Düzeltme gerekli','Kararsızım'])s.add(new Option(v,v));return s})
 function draw(){
 const x=list[pick.selectedIndex],r=saved.get(x.id)
 $('name').textContent=x.name;$('question').textContent=x.question;$('text').textContent=x.explanation;$('answer').textContent=x.answers.map((a,i)=>(i===x.correct?'✓ ':'')+a).join(' / ')
 $('line').textContent=[x.fen,x.line].filter(Boolean).join(' • ')
 $('board').replaceChildren();$('board').style.display=x.fen?'grid':'none'
 if(x.fen){let i=0;for(const p of x.fen.split(' ')[0].split('/').join('').replace(/[1-8]/g,n=>' '.repeat(+n))){const s=document.createElement('span');if(p!==' ')s.textContent=String.fromCodePoint(9812+'KQRBNPkqrbnp'.indexOf(p));s.style.background=(i+Math.floor(i/8))%2?'#88ada2':'#f9edcf';$('board').append(s);i++}}
 selects.forEach((s,i)=>s.value=r?.values[i]||'');$('note').value=r?.note||'';if(r)$('author').value=r.name
 }
 pick.onchange=draw;draw()
 document.querySelector('form').onsubmit=e=>{e.preventDefault();let x=list[pick.selectedIndex],name=$('author').value.trim(),note=$('note').value.trim();if(!name||!note)return;saved.set(x.id,{id:x.id,name,note,values:selects.map(s=>s.value),ts:Date.now()});$('status').textContent=saved.size+' / '+list.length+' ders kaydedildi.';pick.options[pick.selectedIndex].textContent='✓ '+x.name;pick.selectedIndex=(pick.selectedIndex+1)%list.length;draw()}
 $('export').onclick=()=>{if(!saved.size){$('status').textContent='Önce bir dersi kaydedin.';return}let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:9,criteria,rows:[...saved.values()]})],{type:'application/json'}));a.download='inceleme-notlari.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
 </script></html>`
}
