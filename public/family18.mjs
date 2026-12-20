const allowed=k=>/^(sk-[a-z0-9-]+|satranc-kasifi[-a-z0-9]+|pace14|goal16|home14|errors15|guess15|transfer15|depth18|tale18|coach18|family-audio)$/i.test(k)&&!['sk-family14','sk-sync7','sk-last7','family-audio'].includes(k)
const url='/api/family'
export function snapshot(family,storage){
 const profiles=family.list.map(({id,name})=>{
 const prefix=id==='main'?'':'student14:'+id+':'
 const entries=[]
 for(let i=0;i<storage.length;i++){
 const k=storage.key(i)
 if(k.startsWith(prefix)&&allowed(k.slice(prefix.length)))entries.push([k.slice(prefix.length),storage.getItem(k)])
 }
 return {name,entries}
 })
 return {profiles,version:18}
}
export async function compress(data){
 const raw=new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream('gzip'))
 const arr=new Uint8Array(await new Response(raw).arrayBuffer())
 let bin=''
 for(let i=0;i<arr.length;i+=8192)bin+=String.fromCharCode(...arr.subarray(i,i+8192))
 return {time:Date.now(),version:18,zip:btoa(bin)}
}
export async function unpack(data){
 const stream=new Blob([Uint8Array.from(atob(data.zip),x=>x.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))
 const chunks=[];let size=0
 const reader=stream.getReader()
 for(;;){const {done,value}=await reader.read();if(done)break
 if((size+=value.length)>24000000){await reader.cancel();throw Error('Yedek çok büyük.')}
 chunks.push(value)}
 return JSON.parse(await new Blob(chunks).text())
}
export function restore(data,family,storage){
 if(data?.version!==18||!Array.isArray(data.profiles)||!data.profiles.length)throw Error('Geçersiz yedek.')
 const list=[...family.list],pending=[]
 for(const p of data.profiles){
 if(typeof p.name!=='string'||!Array.isArray(p.entries))throw Error('Eksik profil.')
 const id=crypto.randomUUID()
 let n=1,name
 do{name=p.name.slice(0,15)+' · '+n++}while(list.some(x=>x.name===name))
 list.push({id,name})
 for(const [key,value] of p.entries){
 if(!allowed(key)||typeof value!=='string')throw Error('Geçersiz kayıt.')
 pending.push(['student14:'+id+':'+key,value])
 }
 }
 try{
 for(const [key,value] of pending)storage.setItem(key,value)
 storage.setItem('sk-family14',JSON.stringify({...family,list}))
 }catch{for(const [key] of pending)storage.removeItem(key);throw Error('Cihazda yeterli yer yok. Önceki profiller korundu.')}
}
export async function remote(){
 const res=await fetch(url,{cache:'no-store'})
 if(!res.ok)throw Error('Hesap yedeğine ulaşılamadı.')
 const r=await res.json()
 if(!Number.isSafeInteger(r.revision))throw Error('Yedek bilgisi alınamadı.')
 return r
}
let running=false
export async function saveFamily(manual=false){
 if(running)throw Error('Yedekleme sürüyor.')
 running=true
 try{
 const state=snapshot(family14.family(),localStorage)
 const data=await compress(state)
 let revision=Number(localStorage.getItem('vault18-rev')||0)
 const old=await remote()
 if(!manual){
 if(!revision||old.revision!==revision||old.data?.time!==Number(localStorage.getItem('vault18-date')))throw Error('Hesap yedeği değişti. Otomatik kayıt durdu. Yedeği kontrol et.')
 if(old.data.zip===data.zip)return true
 }
 if(manual){
 if(old.revision&&!confirm(new Date(old.data.time).toLocaleString('tr-TR')+' tarihli hesap yedeğinin yerine bu cihazdaki tüm profilleri kaydetmek istiyor musun?'))return false
 revision=old.revision
 }
 const res=await fetch(url,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision,data})})
 if(!res.ok)throw Error(res.status===409?'Başka bir cihazda daha yeni yedek var. Önce hesap yedeğini kontrol et.':res.status===413?'Sıkıştırılmış yedek 1,8 MB sınırını geçti. Yerel kayıtlar korunuyor.':'Yedek yüklenemedi.')
 const ack=await res.json()
 if(ack.revision!==revision+1)throw Error('Kayıt doğrulanamadı.')
 localStorage.setItem('vault18-rev',String(ack.revision))
 localStorage.setItem('vault18-date',String(data.time))
 localStorage.removeItem('vault18-error')
 return true
 }finally{running=false}
}
