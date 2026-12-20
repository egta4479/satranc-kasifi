import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import {resolve, dirname, sep} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const hash = b => createHash('sha256').update(b).digest('hex')
const manifest = JSON.parse(readFileSync(resolve(root,'assets-v19/manifest.json'),'utf8'))
const inside = p => {
  const target = resolve(root,p)
  if (!target.startsWith(resolve(root)+sep)) throw new Error('Geçersiz dosya yolu')
  return target
}
const parts = manifest.parts.map(p => {
  const b = readFileSync(inside(p.path))
  if (hash(b) !== p.sha256) throw new Error('Paket bütünlüğü bozuk: '+p.path)
  return b
})
const raw = gunzipSync(Buffer.concat(parts))
for (const f of manifest.files) {
  const b = raw.subarray(f.offset,f.offset+f.size)
  if (b.length !== f.size || hash(b) !== f.sha256) throw new Error('Dosya bütünlüğü bozuk: '+f.path)
  const target = inside(f.path)
  if (!existsSync(target) || hash(readFileSync(target)) !== f.sha256) {
    mkdirSync(dirname(target),{recursive:true})
    writeFileSync(target,b)
  }
}
console.log(manifest.files.length+' ses, motor ve görsel dosyası doğrulandı.')
