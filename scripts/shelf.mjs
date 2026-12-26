// Photograph the 44 samples for the technique shelf. Run after building dist:
//   NODE_PATH=$(npm root -g) node scripts/shelf.mjs
// Needs Playwright with Chromium. Writes dist/arts.webp (11 columns x 4 rows).
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {readFile,writeFile} from 'node:fs/promises'
import {extname} from 'node:path'
import {fileURLToPath} from 'node:url'
const {chromium}=createRequire(import.meta.url)('playwright')
const dist=fileURLToPath(new URL('../dist/',import.meta.url)),W=120,H=160
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}
const server=createServer(async(q,r)=>{
 const name=new URL(q.url,'http://x').pathname.slice(1)||'index.html'
 if(!/^[\w.-]+$/.test(name)){r.writeHead(404).end();return}
 try{const body=await readFile(dist+name);r.writeHead(200,{'content-type':mime[extname(name)]||'application/octet-stream'}).end(body)}
 catch{r.writeHead(404).end()}
}).listen(0,'127.0.0.1')
await new Promise(r=>server.on('listening',r))
const browser=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}})
 await page.goto('http://127.0.0.1:'+server.address().port+'/#make/shelf')
 await page.waitForFunction(()=>document.body.dataset.page==='make'&&document.getElementById('load').hidden)
 // A mid rose base keeps pale and dark techniques readable side by side.
 await page.evaluate(()=>{document.querySelectorAll('#colors button')[1].click();document.querySelectorAll('#tabs button')[3].click()})
 const data=await page.evaluate(async([W,H])=>{
  const $=id=>document.getElementById(id),frames=n=>new Promise(r=>{const f=()=>n--?requestAnimationFrame(f):r();f()})
  const sheet=document.createElement('canvas');sheet.width=W*11;sheet.height=H*4
  const c=sheet.getContext('2d')
  for(let i=1;i<45;i++){
   $('recipe').value=i;$('recipe').onchange();$('sample').click()
   // Copy the drawing buffer in the frame that rendered it.
   await frames(3);document.querySelectorAll('#viewbar button')[0].click()
   await new Promise(done=>requestAnimationFrame(()=>{
    const src=document.querySelector('#viewport canvas'),h=src.height*.74,w=h*W/H
    const x=(i-1)%11*W,y=Math.floor((i-1)/11)*H
    const g=c.createLinearGradient(0,y,0,y+H);g.addColorStop(0,'#fbf1ee');g.addColorStop(1,'#efdedd')
    c.fillStyle=g;c.fillRect(x,y,W,H)
    c.drawImage(src,(src.width-w)/2,src.height*.5-h*.53,w,h,x,y,W,H);done()
   }))
   $('undo').click()
  }
  return sheet.toDataURL('image/webp',.86)
 },[W,H])
 const file=Buffer.from(data.split(',')[1],'base64')
 await writeFile(dist+'arts.webp',file);console.log('arts.webp',file.length,'bytes')
}finally{await browser.close();server.close()}
