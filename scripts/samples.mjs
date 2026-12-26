// Photograph the sample sets for the learning page. Run after building dist:
//   NODE_PATH=$(npm root -g) node scripts/samples.mjs
// Needs Playwright with Chromium. Writes dist/samples.webp (3 columns x 2 rows).
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {readFile,writeFile} from 'node:fs/promises'
import {extname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {build} from 'esbuild'
const {chromium}=createRequire(import.meta.url)('playwright')
const root=fileURLToPath(new URL('../',import.meta.url)),dist=root+'dist/'
// The studio itself takes the pictures, through one extra entry that is not shipped.
const extra=`
window.photographSamples=async()=>{
 const h=await load('R'),{samples:sets}=await import('./samples.js'),W=300,H=375
 const sheet=document.createElement('canvas');sheet.width=W*3;sheet.height=H*2
 for(let k=0;k<sets.length;k++){
  const meshes=adopt(sampleDesign(k)).R.map((s,i)=>cap(h.spec[i],s))
  sheet.getContext('2d').drawImage(thumbnail({renderer,scene},h,meshes,.5),k%3*W,Math.floor(k/3)*H,W,H)
  meshes.forEach(dispose)
 }
 return sheet.toDataURL('image/webp',.88)
}`
const {outputFiles:[script]}=await build({stdin:{contents:await readFile(root+'src/start.js','utf8')+extra,resolveDir:root+'src'},bundle:true,write:false})
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}
const server=createServer(async(q,r)=>{
 const name=new URL(q.url,'http://x').pathname.slice(1)||'index.html'
 if(!/^[\w.-]+$/.test(name)){r.writeHead(404).end();return}
 try{const body=name==='studio.js'?script.contents:await readFile(dist+name);r.writeHead(200,{'content-type':mime[extname(name)]||'application/octet-stream'}).end(body)}
 catch{r.writeHead(404).end()}
}).listen(0,'127.0.0.1')
await new Promise(r=>server.on('listening',r))
const browser=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}})
 page.on('pageerror',e=>console.error(e))
 await page.goto('http://127.0.0.1:'+server.address().port)
 const file=Buffer.from((await page.evaluate(()=>photographSamples())).split(',')[1],'base64')
 await writeFile(dist+'samples.webp',file);console.log('samples.webp',file.length,'bytes')
}finally{await browser.close();server.close()}
