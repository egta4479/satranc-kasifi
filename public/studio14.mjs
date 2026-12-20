import {tales} from './education18.mjs'
import {spoken} from './speech17.mjs'
import {paths16,scenes} from './course16.mjs'
import {films,clips as originals} from './lessons12.mjs'
import {lessons} from './mastery-lessons.mjs'
const lessons16=[...paths16.map(([n,,,t])=>['Oyun planı · '+n,t.split('|')]),...scenes.map(([q,a,b,t],i)=>['Turnuva molası · '+(i+1),[q,t]]),...tales.map(([,name,...lines])=>['Öykü · '+name,lines])]
const clips=[...originals,...lessons16.flatMap(x=>x[1])]
export const clipId=t=>clips.indexOf(t)
export function recording(id,value){
 return new Promise((resolve,reject)=>{
 const req=indexedDB.open('sk-voices14',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('audio')
 req.onerror=()=>reject(req.error)
 req.onsuccess=()=>{
 const db=req.result,tx=db.transaction('audio',value===undefined?'readonly':'readwrite'),store=tx.objectStore('audio'),key=family14.current.id+':'+clips[id]
 const op=value===undefined?store.get(key):value===null?store.delete(key):store.put(value,key)
 tx.oncomplete=()=>{db.close();resolve(op.result)}
 tx.onabort=()=>{db.close();reject(tx.error)}
 }
 })
}
export function studio14(view){
 const data=[...films.map(([name,f,line,...parts])=>[name,parts]),...lessons.map(x=>[x.name,[x.question,x.explanation]]),...lessons16]
 view.innerHTML='<h1>Aile seslendirmesi</h1><p>Bir ders seç. Desteklenen tarayıcılarda her adımı mikrofonla kaydet veya ses dosyası seç. Mikrofon yalnızca düğmeye bastığında açılır ve bir dakika içinde kapanır. Kayıtlar yalnızca bu profilde, bu tarayıcıda saklanır. Aynı cümle geçtiğinde kendi sesin çalar.</p><div class="card"><label>Ders <select></select></label><p>En fazla 5 MB. Önce dinle, ardından kaydet. Kaydettiğinde varsa önceki kaydın değişir.</p><section></section></div>'
 const pick=view.querySelector('select'),panel=view.querySelector('section')
 data.forEach(([title],i)=>pick.add(new Option(title,i)))
 let urls=[],cancelMic=null
 function clear(){cancelMic?.();urls.forEach(url=>URL.revokeObjectURL(url));urls=[]}
 async function draw(){
 clear();panel.replaceChildren()
 data[pick.selectedIndex][1].forEach(async(text,i)=>{
 const id=clips.indexOf(text),row=document.createElement('div')
 row.className='record14'
 row.innerHTML='<strong></strong><p></p><input type="file" accept="audio/*"><audio controls preload="none"></audio><button class="btn primary" disabled>Kaydet</button> <button class="btn" hidden>Hazır sese dön</button><p role="status"></p>'
 panel.append(row)
 const input=row.querySelector('input'),audio=row.querySelector('audio'),[save,del]=row.querySelectorAll('button'),status=row.lastChild
 row.querySelector('strong').textContent=(i+1)+'. adım'
 row.querySelector('p').textContent=text
 input.setAttribute('aria-label',(i+1)+'. adım için ses dosyası')
 function playFile(blob){audio.pause();const u=URL.createObjectURL(blob);urls.push(u);audio.src=u;audio.preload='metadata'}
 input.disabled=true
 try{const blob=await recording(id);if(!row.isConnected)return
 if(blob){playFile(blob);del.hidden=false;status.textContent='Aile kaydı etkin.'}else audio.src='tr12/'+id+'.mp3'
 }catch{status.textContent='Tarayıcı kayıt alanını açamadı.';return}
 input.disabled=false
 let selected
 input.onchange=()=>{cancelMic?.();preview(input.files[0])}
 function preview(file){
 selected=file
 save.disabled=true
 if(!file||file.size>5242880||!file.type.startsWith('audio/')){status.textContent='5 MB veya daha küçük bir ses dosyası seç.';return}
 audio.onloadedmetadata=()=>{save.disabled=false;status.textContent='Önizleme hazır.'}
 audio.onerror=()=>{save.disabled=true;status.textContent='Ses açılamadı. MP3 deneyebilirsin.'}
 playFile(file)
 }
 if(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder){
 const mic=document.createElement('button')
 mic.textContent='Mikrofonla oku';mic.type='button';mic.className='btn'
 input.before(mic)
 let running=false
 mic.onclick=async()=>{
 if(running){cancelMic?.();return}
 cancelMic?.()
 let stream,rec,timer,closed=false
 const stop=()=>{closed=true;running=false;clearTimeout(timer);if(rec?.state==='recording')rec.stop();stream?.getTracks().forEach(t=>t.stop());mic.textContent='Mikrofonla oku';if(cancelMic===stop)cancelMic=null}
 cancelMic=stop;running=true;audio.pause();save.disabled=true;mic.textContent='Durdur';status.textContent='Mikrofon izni bekleniyor.'
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})
 if(closed||!row.isConnected){stop();return}
 rec=new MediaRecorder(stream)
 const chunks=[]
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 rec.onstop=()=>{if(row.isConnected&&chunks.length)preview(new Blob(chunks,{type:rec.mimeType||'audio/webm'}));stop()}
 rec.onerror=()=>{stop();status.textContent='Kayıt tamamlanamadı. Ses dosyası seçebilirsin.'}
 rec.start();status.textContent='Kayıt sürüyor. Bitince Durdur düğmesine bas.';timer=setTimeout(stop,60000)
 }catch{stop();status.textContent='Mikrofon açılamadı. Ses dosyası da seçebilirsin.'}
 }
 }
 save.onclick=async()=>{try{await recording(id,selected);skLocal14.setItem('family-audio','yes');save.disabled=true;del.hidden=false;status.textContent='Aile kaydı etkin.'}catch{status.textContent='Kaydedilemedi. Depolama alanını kontrol et.'}}
 del.onclick=async()=>{if(confirm('Bu cümle için eklenen kaydı kaldırmak istiyor musun?')){try{await recording(id,null);draw()}catch{status.textContent='Kayıt kaldırılamadı.'}}}
 })
 }
 batch17(view,draw);pick.onchange=draw;draw();window.addEventListener('pagehide',clear,{once:true});window.addEventListener('hashchange',clear,{once:true})
}

function batch17(view,draw){
 const el=document.createElement('details')
 el.className='card'
 el.innerHTML='<summary>Seslendirme metinleri ve toplu kayıt</summary><p>Metin listesini indir. Her satırı ayrı bir dosyaya oku. Örneğin ses-0000.mp3. MP3, WAV, M4A, OGG veya WebM kullanabilirsin. Her dosya en fazla 5 MB olabilir. Kayıtlar bu cihazdaki etkin profilde kalır.</p><button class="btn">Okuma metinlerini indir</button><p><label>Ses kayıtlarını seç <input type="file" accept="audio/*" multiple></label></p><p role="status"></p><button class="btn primary" disabled>Yeni kayıtları ekle</button>'
 view.querySelector('h1').after(el)
 const [download,save]=el.querySelectorAll('button'),input=el.querySelector('input'),message=el.querySelector('[role=status]')
 const rows=clips.flatMap((t,i)=>clipId(t)===i?[['ses-'+String(i).padStart(4,'0'),spoken(t)]]:[])
 download.onclick=()=>{
 const a=document.createElement('a')
 const url=URL.createObjectURL(new Blob(['\ufeff'+rows.map(([file,text])=>file+'  —  '+text).join('\r\n\r\n')],{type:'text/plain;charset=utf-8'}))
 a.href=url;a.download='Satranc-Okuma-Metinleri.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
 }
 let pending=new Map()
 input.onchange=()=>{
 pending.clear()
 for(const f of input.files){
 const m=/^ses-(\d{4})\.(mp3|wav|m4a|ogg|webm)$/i.exec(f.name)
 if(!m||!f.size||f.size>5*1024*1024||!clips[+m[1]]||clipId(clips[+m[1]])!==+m[1])continue
 pending.set(+m[1],f)
 }
 message.textContent=pending.size+' dosya hazır. '+(input.files.length-pending.size)+' dosya atlandı. Daha önce kaydettiğin cümleler korunacak.'
 save.disabled=!pending.size
 }
 save.onclick=async()=>{
 input.disabled=save.disabled=true
 let count=0,failed=0,skipped=0
 try{
 for(const [id,f] of pending){
 if(!el.isConnected)return
 message.textContent=f.name+' kontrol ediliyor.'
 try{
 if(await recording(id)){skipped++;continue}
 const url=URL.createObjectURL(f)
 try{
 await new Promise((ok,no)=>{
 const audio=new Audio(),timer=setTimeout(no,5000)
 audio.onloadedmetadata=()=>{clearTimeout(timer);ok()};audio.onerror=()=>{clearTimeout(timer);no()};audio.preload='metadata';audio.src=url
 })
 }finally{URL.revokeObjectURL(url)}
 if(!el.isConnected)return
 await recording(id,f);count++;skLocal14.setItem('family-audio','yes')
 }catch{failed++}
 }
 message.textContent=count+' kayıt eklendi. '+skipped+' eski kayıt korundu. '+failed+' dosya okunamadı veya kaydedilemedi.'
 draw()
 }finally{input.disabled=false;input.value='';pending.clear()}
 }
}
