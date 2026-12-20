import {env} from 'cloudflare:workers'
export const dynamic='force-dynamic'
const response=(x:unknown,status=200)=>Response.json(x,{status,headers:{'Cache-Control':'private, no-store'}})
export async function GET(req:Request){
 const id=req.headers.get('oai-authenticated-user-id')
 if(!id)return response({},401)
 const row=await (env as any).DB.prepare('SELECT revision,payload FROM progress WHERE owner=?').bind(id).first()
 return response(row?{revision:row.revision,data:JSON.parse(row.payload)}:{revision:0})
}
export async function PUT(req:Request){
 const id=req.headers.get('oai-authenticated-user-id')
 if(!id||req.headers.get('sec-fetch-site')!=='same-origin'||req.headers.get('content-type')!=='application/json')return response({},403)
 const {revision,data}=await req.json() as any
 if(!Number.isSafeInteger(revision)||revision<0||data?.version!==1||!Array.isArray(data.attempts))return response({},400)
 const body=JSON.stringify(data)
 if(new TextEncoder().encode(body).length>1800000)return response({},413)
 const db=(env as any).DB
 const r=await (revision===0?db.prepare('INSERT OR IGNORE INTO progress(owner,revision,payload) VALUES (?,1,?)').bind(id,body):db.prepare('UPDATE progress SET revision=revision+1,payload=? WHERE owner=? AND revision=?').bind(body,id,revision)).run()
 return r.meta.changes===1?response({revision:revision+1}):response({},409)
}
