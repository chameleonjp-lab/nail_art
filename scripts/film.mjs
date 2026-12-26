// Record the two films of the learning page by operating the real studio. Needs
// Playwright with Chromium, ffmpeg with libx264, and the caption font:
//   npm install --no-save @fontsource-variable/noto-sans-jp
//   NODE_PATH=$(npm root -g) node scripts/film.mjs guide|technique [workers] [scene]
// Writes dist/<name>.mp4 and dist/<name>.webp. With a scene number, only that
// scene is recorded, to a trial file in the system's temporary folder.
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {execFileSync} from 'node:child_process'
import {mkdtemp,readFile,writeFile,mkdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {extname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {build} from 'esbuild'
const {chromium}=createRequire(import.meta.url)('playwright')
const root=fileURLToPath(new URL('../',import.meta.url)),dist=root+'dist/',font=root+'node_modules/@fontsource-variable/noto-sans-jp/'
const [name='guide',workers='4',only]=process.argv.slice(2),FPS=20
const bundle=async o=>(await build({bundle:true,write:false,format:'iife',...o})).outputFiles[0].contents
const studio=await bundle({stdin:{resolveDir:root+'src',contents:await readFile(root+'src/start.js','utf8')+`
import {triangleAt as filmFace} from './contact.mjs'
window.rig={
 lift:()=>liftFor(stage.getBoundingClientRect().height),
 // The free edge from one side to the other, as it is after the latest stroke.
 edge(t){
  scene.updateMatrixWorld(true);camera.updateMatrixWorld()
  const rim=fileEdge(solo.geometry.attributes.position,solo.matrixWorld.elements),i=Math.min(47,Math.floor(t*48)),f=t*48-i,m=solo.matrixWorld.elements,r=stage.getBoundingClientRect()
  const x=rim[i][0]+(rim[i+1][0]-rim[i][0])*f,y=rim[i][1]+(rim[i+1][1]-rim[i][1])*f
  const o=V(m[12]+x/1000,m[13]+y/1000,m[14]).project(camera)
  return [r.left+(1+o.x)*r.width/2,r.top+(1-o.y)*r.height/2]
 },
 point(u,v){
  scene.updateMatrixWorld(true);camera.updateMatrixWorld()
  const g=solo.geometry,find=v=>filmFace(g.attributes.position.array,g.attributes.uv.array,g.index.array,u,v),r=stage.getBoundingClientRect()
  // A filed corner is gone: use the nearest place below it.
  let p=find(v);while(!p&&v<.9)p=find(v+=.01)
  const o=V(...p.point).applyMatrix4(solo.matrixWorld).project(camera)
  return [r.left+(1+o.x)*r.width/2,r.top+(1-o.y)*r.height/2]
 }
}`}})
const director=await bundle({entryPoints:[root+'scripts/film-director.js']})
// The interface asks for Hiragino first. Lend that name to a font that is free to use here.
const face=(await readFile(font+'wght.css','utf8')).replaceAll('Noto Sans JP Variable','Hiragino Sans').replaceAll('./files/','/font/files/').replaceAll('font-display: swap','font-display: block')
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.webp':'image/webp'}
const server=createServer(async(q,r)=>{
 const path=new URL(q.url,'http://x').pathname.slice(1)
 try{
  if(!/^[\w./-]+$/.test(path)||path.includes('..'))throw 0
  const body=path==='studio.js'?studio:path==='director.js'?director:path==='film.html'?await readFile(root+'scripts/film.html'):path==='font/wght.css'?face:
   path==='samples-cover.webp'?cover:path==='index.html'?(await readFile(dist+path,'utf8')).replace('</head>','<link rel="stylesheet" href="/font/wght.css"></head>'):await readFile(path.startsWith('font/')?font+path.slice(5):dist+path)
  r.writeHead(200,{'content-type':mime[extname(path)]||'application/octet-stream'}).end(body)
 }catch{r.writeHead(404).end()}
})
const work=await mkdtemp(join(tmpdir(),'nail-film-'))
execFileSync('ffmpeg',['-loglevel','error','-y','-i',dist+'samples.webp','-vf','crop=iw/3:ih/2:iw/3*2:0,scale=900:-1',join(work,'cover.webp')])
const cover=await readFile(join(work,'cover.webp'))
server.listen(0,'127.0.0.1');await new Promise(r=>server.on('listening',r))
const url='http://127.0.0.1:'+server.address().port+'/film.html'
async function record(from,to,folder){
 await mkdir(folder,{recursive:true})
 const browser=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
 try{
  const context=await browser.newContext({viewport:{width:400,height:840},deviceScaleFactor:1.8,hasTouch:true}),page=await context.newPage()
  page.on('pageerror',e=>console.error('page',e.message))
  await context.addInitScript(()=>{
   let seed=7;Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
   const f=Element.prototype.setPointerCapture;Element.prototype.setPointerCapture=function(i){try{f.call(this,i)}catch{}}
  })
  // Film time moves only between pictures, so slow drawing cannot make it jump.
  await context.clock.install()
  let n=0
  await page.exposeFunction('__breathe',()=>new Promise(r=>setTimeout(r,15)))
  await page.exposeFunction('__frames',async(count,keep)=>{
   for(let i=0;i<count;i++){
    await context.clock.runFor(1000/FPS)
    if(keep)await page.screenshot({path:join(folder,String(n++).padStart(5,'0')+'.jpg'),type:'jpeg',quality:93})
   }
  })
  await page.goto(url);await page.evaluate(()=>document.fonts.ready)
  await page.evaluate(([a,b,c])=>window.play(a,b,c),[name,from,to])
  console.log('scenes',from,'-',to-1,n,'frames');return n
 }finally{await browser.close()}
}
try{
 const count=await (async()=>{const b=await chromium.launch(),p=await b.newPage();await p.exposeFunction('__frames',()=>{});await p.goto(url);const n=await p.evaluate(k=>window.scenes[k],name);await b.close();return n})()
 const ranges=only!=null?[[+only,+only+1]]:Array.from({length:+workers},(_,i)=>[Math.round(count*i/workers),Math.round(count*(i+1)/workers)]).filter(([a,b])=>b>a)
 await Promise.all(ranges.map(([a,b],i)=>record(a,b,join(work,'part'+i))))
 const list=[]
 for(const [i] of ranges.entries()){
  const part=join(work,i+'.mp4');list.push("file '"+part+"'")
  execFileSync('ffmpeg',['-loglevel','error','-y','-framerate',''+FPS,'-i',join(work,'part'+i,'%05d.jpg'),'-c:v','libx264','-preset','slow','-crf','25','-pix_fmt','yuv420p','-r',''+FPS,part])
 }
 await writeFile(join(work,'list.txt'),list.join('\n'))
 const out=only!=null?join(work,name+'-'+only+'.mp4'):dist+name+'.mp4'
 execFileSync('ffmpeg',['-loglevel','error','-y','-f','concat','-safe','0','-i',join(work,'list.txt'),'-c','copy','-movflags','+faststart',out])
 if(only==null)execFileSync('ffmpeg',['-loglevel','error','-y','-sseof','-1','-i',out,'-frames:v','1','-vf','scale=480:-1','-quality','80',dist+name+'.webp'])
 console.log(out)
}finally{server.close()}
