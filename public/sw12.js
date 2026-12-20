importScripts('./pack12.js')
const prefix='sk-static-v12-',bucket=prefix+self.version12
const files=new Set(self.manifest12.map(p=>new URL(p,self.registration.scope).pathname))
const base=new URL(self.registration.scope)
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
async function cached(req,path){
 const url=base.origin+path
 const cache=await caches.open(bucket)
 const item=await cache.match(url,{ignoreVary:true})
 if(!item)return fetch(req)
 const range=req.headers.get('range')?.match(/^bytes=(\d+)-(\d*)$/)
 if(!range)return item
 const body=await item.arrayBuffer(),first=+range[1],last=range[2]?Math.min(+range[2],body.byteLength-1):body.byteLength-1
 if(first>last)return new Response(null,{status:416})
 return new Response(body.slice(first,last+1),{status:206,headers:{'Content-Range':'bytes '+first+'-'+last+'/'+body.byteLength,'Content-Type':item.headers.get('content-type'),'Content-Length':String(last-first+1),'Accept-Ranges':'bytes'}})
}
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==base.origin)return
 const path=u.pathname===base.pathname?base.pathname+'coach6.html':u.pathname
 if(!files.has(path))return
 event.respondWith((async()=>{
 if(await caches.has(bucket)){
 if(path.endsWith('.html')&&navigator.onLine){
 try{const res=await fetch(req);if(res.status<500)return res}catch{}
 }
 return cached(req,path)
 }
 return fetch(req)
 })())
})
