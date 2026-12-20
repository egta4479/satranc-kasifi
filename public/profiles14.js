;(()=>{
 const key='sk-family14',base={id:'main',name:'Öğrenci'}
 function family(){
 try{const f=JSON.parse(localStorage.getItem(key));if(f?.list?.[0]?.id==='main'&&f.list.every(x=>typeof x.name==='string'&&/^(main|[a-f0-9-]{36})$/.test(x.id))&&f.list.some(x=>x.id===f.active))return f}catch{}
 return {list:[base],active:'main'}
 }
 const f=family(),current=f.list.find(x=>x.id===f.active)
 function area(kind){
 const keyFor=k=>current.id==='main'?k:'student14:'+current.id+':'+k
 return {getItem:k=>window[kind].getItem(keyFor(k)),setItem:(k,v)=>{window[kind].setItem(keyFor(k),v);if(kind==='localStorage')window.dispatchEvent?.(new Event('family-change18'))},removeItem:k=>window[kind].removeItem(keyFor(k))}
 }
 window.skLocal14=area('localStorage')
 window.skSession14=area('sessionStorage')
 window.family14={current,family,choose(id,name){
 const data=family()
 if(name!==undefined){
 name=name.trim().replace(/\s+/g,' ')
 if(!name||name.length>24||!/[\p{L}\p{N}]/u.test(name))throw Error('En fazla 24 karakterlik bir ad veya takma ad yaz.')
 if(data.list.some(x=>x.id!==id&&x.name.toLocaleLowerCase('tr')===name.toLocaleLowerCase('tr')))throw Error('Bu ad kullanılıyor. Farklı bir ad seç.')
 if(!id){id=crypto.randomUUID();data.list.push({id,name})}else data.list.find(x=>x.id===id).name=name
 }
 if(!data.list.some(x=>x.id===id))throw Error('Bu profil bulunamadı.')
 data.active=id
 localStorage.setItem(key,JSON.stringify(data))
 location.replace('coach6.html#home');location.reload()
 }}
 window.addEventListener('pageshow',e=>{if(e.persisted&&family().active!==current.id)location.reload()})
 window.addEventListener('storage',e=>{if(e.key===key&&family().active!==current.id)location.reload()})
})()
