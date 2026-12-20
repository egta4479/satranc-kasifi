import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {readFile} from 'node:fs/promises'
import {resolve,extname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {timingSafeEqual} from 'node:crypto'
const root=fileURLToPath(new URL('../public/',import.meta.url)),port=Number(process.env.PORT||8181)
const origin=process.env.SITE_ORIGIN||'http://127.0.0.1:'+port
const password=process.env.FAMILY_PASSWORD
if(process.env.SITE_ORIGIN&&(!origin.startsWith('https://')||!password||password.length<16))throw Error('HTTPS adresi ve en az 16 karakterlik aile parolası gerekli.')
const db=new DatabaseSync(process.env.DB_PATH||'aile.sqlite')
db.exec('CREATE TABLE IF NOT EXISTS progress (owner TEXT PRIMARY KEY,revision INTEGER NOT NULL,payload TEXT NOT NULL)')
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.webmanifest':'application/manifest+json','.wasm':'application/wasm','.svg':'image/svg+xml','.png':'image/png','.mp3':'audio/mpeg','.json':'application/json','.txt':'text/plain; charset=utf-8'}
createServer(async(req,res)=>{
 const send=(code,value)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(value))}
 try{
 if(!process.env.SITE_ORIGIN&&req.headers.host!=='127.0.0.1:'+port)return send(403,{})
 if(password){
 const got=Buffer.from(req.headers.authorization||''),expected=Buffer.from('Basic '+Buffer.from('aile:'+password).toString('base64'))
 if(got.length!==expected.length||!timingSafeEqual(got,expected)){res.setHeader('WWW-Authenticate','Basic realm="Satranc", charset="UTF-8"');return send(401,{})}
 }
 const path=decodeURIComponent(new URL(req.url,origin).pathname)
 if(['/api/family','/api/progress'].includes(path)){
 const row=db.prepare('SELECT * FROM progress WHERE owner=?').get(path)
 if(req.method==='GET')return send(200,row?{revision:row.revision,data:JSON.parse(row.payload)}:{revision:0})
 if(req.method!=='PUT'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')return send(403,{})
 const chunks=[];let n=0
 for await(const c of req){if((n+=c.length)>1800000)return send(413,{});chunks.push(c)}
 const {revision,data}=JSON.parse(Buffer.concat(chunks).toString())
 if(!Number.isSafeInteger(revision)||revision<0||(path==='/api/family'?data?.version!==18||typeof data.zip!=='string':data?.version!==1||!Array.isArray(data.attempts)))return send(400,{})
 const v=JSON.stringify(data)
 const r=revision===0?db.prepare('INSERT OR IGNORE INTO progress VALUES (?,1,?)').run(path,v):db.prepare('UPDATE progress SET revision=revision+1,payload=? WHERE owner=? AND revision=?').run(v,path,revision)
 return r.changes?send(200,{revision:revision+1}):send(409,{})
 }
 const file=resolve(root,path==='/'?'coach6.html':'.'+path)
 if(!file.startsWith(root)||!['GET','HEAD'].includes(req.method))return send(404,{})
 const data=await readFile(file)
 res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'private, no-cache'})
 res.end(req.method==='HEAD'?undefined:data)
 }catch{send(404,{})}
}).listen(port,'127.0.0.1',()=>console.log(origin))
