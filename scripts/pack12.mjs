import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const paths=readdirSync('public',{recursive:true,withFileTypes:true}).filter(x=>x.isFile()).map(x=>(x.parentPath+'/'+x.name).replace(/^public\//,'')).filter(x=>/\.(mjs|js|css|html|svg|mp3|wasm|png|webmanifest)$/.test(x)&&!['sw12.js','pack12.js'].includes(x)).sort()
const hash=createHash('sha256')
for(const path of paths)hash.update(path).update(readFileSync('public/'+path))
writeFileSync('public/pack12.js','self.version12="'+hash.digest('hex').slice(0,14)+'";self.manifest12='+JSON.stringify([...paths,'pack12.js'])+';')
console.log(paths.length+1,'assets')
