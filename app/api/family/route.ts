import {env} from 'cloudflare:workers'
export const dynamic='force-dynamic'
const json=(x:unknown,status=200)=>Response.json(x,{status,headers:{'Cache-Control':'private, no-store'}})
const owner=(req:Request)=>req.headers.get('oai-authenticated-user-id')
export async function GET(req:Request){
 const id=owner(req)
 if(!id)return json({},401)
 const row=await (env as any).DB.prepare('SELECT revision,payload FROM progress WHERE owner=?').bind('family18:'+id).first()
 return json(row?{revision:row.revision,data:JSON.parse(row.payload)}:{revision:0})
}
export async function PUT(req:Request){
 const id=owner(req)
 if(!id||req.headers.get('sec-fetch-site')!=='same-origin'||req.headers.get('content-type')!=='application/json')return json({},403)
 const {revision,data}=await req.json() as any
 if(!Number.isSafeInteger(revision)||revision<0||data?.version!==18||typeof data.zip!=='string'||!data.zip.length||!Number.isSafeInteger(data.time))return json({},400)
 const body=JSON.stringify(data)
 if(new TextEncoder().encode(body).length>1800000)return json({},413)
 const db=(env as any).DB,key='family18:'+id
 const r=await (revision===0?db.prepare('INSERT OR IGNORE INTO progress(owner,revision,payload) VALUES (?,1,?)').bind(key,body):db.prepare('UPDATE progress SET revision=revision+1,payload=? WHERE owner=? AND revision=?').bind(body,key,revision)).run()
 return r.meta.changes===1?json({revision:revision+1}):json({},409)
}
