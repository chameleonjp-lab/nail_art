// The checks of docs/fix-plan.md, done with real touches on small screens.
// Needs Playwright with Chromium:  NODE_PATH=$(npm root -g) node tests/phone.mjs [part]
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {build} from 'esbuild'
const {chromium}=createRequire(import.meta.url)('playwright')
const root=fileURLToPath(new URL('../',import.meta.url))
const studio=(await build({bundle:true,write:false,format:'iife',logLevel:'error',logOverride:{'direct-eval':'silent'},stdin:{resolveDir:root+'src',contents:await readFile(root+'src/start.js','utf8')+`
import * as phoneThree from 'three'
import {triangleAt as phoneFace} from './contact.mjs'
window.rig={T:phoneThree,ask:q=>eval(q),nail(u,v){
 scene.updateMatrixWorld(true);camera.updateMatrixWorld()
 const g=solo.geometry,p=phoneFace(g.attributes.position.array,g.attributes.uv.array,g.index.array,u,v),r=stage.getBoundingClientRect(),o=V(...p.point).applyMatrix4(solo.matrixWorld).project(camera)
 return [r.left+(1+o.x)*r.width/2,r.top+(1-o.y)*r.height/2]
}}`}})).outputFiles[0].contents
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.mp4':'video/mp4'}
const server=createServer(async(q,r)=>{
 const path=new URL(q.url,'http://x').pathname.slice(1)||'index.html'
 try{r.writeHead(200,{'content-type':mime[extname(path)]||'application/octet-stream'}).end(path==='studio.js'?studio:/^[\w.-]+$/.test(path)?await readFile(root+'dist/'+path):'')}catch{r.writeHead(404).end()}
}).listen(0,'127.0.0.1')
await new Promise(r=>server.on('listening',r))
const url='http://127.0.0.1:'+server.address().port+'/'
const browser=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
let passed=0,failed=0
async function session(size,job){
 const [width,height]=size,context=await browser.newContext({viewport:{width,height},hasTouch:true,isMobile:true,acceptDownloads:true}),p=await context.newPage(),cdp=await context.newCDPSession(p)
 p.setDefaultTimeout(20000)
 const o={p,width,height}
 o.check=(no,ok,detail='')=>{ok?passed++:failed++;console.log((ok?'OK ':'NG ')+no+' '+width+'×'+height+' '+(typeof detail==='string'?detail:JSON.stringify(detail)))}
 p.on('pageerror',e=>o.check('エラー',false,e.message))
 o.ask=q=>p.evaluate(q=>rig.ask(q),q);o.nail=(u,v)=>p.evaluate(a=>rig.nail(...a),[u,v]);o.wait=t=>p.waitForTimeout(t)
 o.tap=async(s,t=220)=>{await p.locator(s).first().tap();await o.wait(t)}
 o.tab=k=>o.tap(`#tabs button:nth-child(${k})`,380)
 o.kid=(id,k)=>o.tap(`#${id} button:nth-child(${k})`)
 o.touch=async(points,release='touchEnd')=>{
  const send=(type,q)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:q?[{x:q[0],y:q[1]}]:[]})
  await send('touchStart',points[0])
  for(let i=1;i<points.length;i++)for(let j=1;j<=6;j++){await send('touchMove',points[i-1].map((v,k)=>v+(points[i][k]-v)*j/6));await o.wait(14)}
  await send(release);await o.wait(260)
 }
 // Where the finger goes so that the tool meets this place on the nail.
 o.on=async(u,v)=>{const [x,y]=await o.nail(u,v);return [x,y+(await o.ask('partsMode||turn?0:liftFor(stage.getBoundingClientRect().height)'))]}
 o.draw=async(...line)=>o.touch(await Promise.all(line.map(q=>o.on(...q))))
 // In sight: inside the window, inside everything that scrolls, and on top.
 o.seen=(s,whole=true)=>p.evaluate(([s,whole])=>{
  const el=[...document.querySelectorAll(s)].find(e=>e.getClientRects().length);if(!el)return false
  const r=el.getBoundingClientRect(),y=whole?r.top+r.height/2:r.top+Math.min(20,r.height/2)
  const edge=[0,0,innerWidth,innerHeight]
  if(whole&&(r.top<edge[1]-1||r.bottom>edge[3]+1||r.left<edge[0]-1||r.right>edge[2]+1))return false
  const at=document.elementFromPoint(Math.min(innerWidth-2,r.left+Math.min(r.width/2,60)),y)
  return !!at&&(el.contains(at)||at.contains(el)&&at!==document.body&&at!==document.documentElement&&!whole)
 },[s,whole])
 o.apart=(a,b)=>p.evaluate(([a,b])=>{
  const box=s=>[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect())
  return !box(a).some(x=>box(b).some(y=>x.left<y.right-1&&y.left<x.right-1&&x.top<y.bottom-1&&y.top<x.bottom-1))
 },[a,b])
 o.go=async(path,ready="!!document.body.dataset.page")=>{await p.goto(url+'#'+path);await p.waitForFunction(ready);await o.wait(500)}
 o.make=name=>o.go('make/'+name,"document.getElementById('load').hidden&&document.body.dataset.page==='make'")
 o.note=()=>p.$eval('#loadernote',e=>e.textContent)
 // Drawing by software can be slow, so give a message up to three seconds to come.
 o.told=text=>p.waitForFunction(t=>document.getElementById('loadernote').textContent.includes(t),text,{timeout:3000}).then(()=>true,()=>false)
 try{await job(o)}catch(e){o.check('途中で止まった',false,String(e.message).split('\n').slice(0,4).join(' '))}
 await context.close()
}
const phone=[390,664],small=[320,500],side=[750,330]
const looks=o=>o.ask("JSON.stringify([...sel.R,...sel.L].map(s=>[s.j,s.col,s.E,!!s.layer,(s.parts||[]).map(p=>p.kind)]))")
const parts={
 guide:[phone,small].map(size=>[size,async o=>{
  await o.go('learn');await o.tap('#startCoach',200);await o.p.waitForFunction(()=>document.getElementById('load').hidden&&!document.getElementById('coach')?.hidden);await o.wait(600)
  const step=async(n,ring)=>{await o.p.waitForFunction(n=>document.getElementById('coach').textContent.includes('使い方 '+n+' /'),n);await o.wait(350);o.check('1-1 案内'+n,await o.seen(ring),ring)}
  await step(1,'#shapes button.on');await o.kid('shapes',7);await step(2,'#tabs button:nth-child(2)');await o.tab(2);await step(3,'#colors button.on');await o.kid('colors',2)
  await step(4,'#tabs button:nth-child(3)');await o.tab(3);await step(5,'#inks button.on')
  o.check('4-5 案内と「描く」',await o.apart('#coach','#handling'));
  const tip=await o.nail(.5,.95),base=await o.nail(.5,.15),coach=await o.p.$eval('#coach',e=>e.getBoundingClientRect().top)
  o.check('4-5 案内と爪',Math.max(tip[1],base[1])<coach,[tip[1],base[1],coach].map(Math.round))
  await o.draw([.35,.6],[.65,.6]);await step(6,'#undo');await o.tap('#undo');await step(7,'#redo');await o.tap('#redo');await step(8,'#openCopy');await o.tap('#openCopy');await o.tap('.copyQuick button');await o.tap('#copyGo',500);await step(9,'#openShoot')
 }]),
 colour:[[phone,async o=>{
  await o.make('colour');await o.tab(2);await o.tap('#mixBase');await o.p.fill('#code','xyz');await o.tap('#applyMix')
  o.check('1-2 間違いを知らせる',await o.p.isVisible('#codeMsg')&&await o.p.isVisible('#mix'),await o.p.textContent('#codeMsg'))
  await o.p.fill('#code','#ff66aa');await o.tap('#applyMix');o.check('1-2 入れた色のまま',await o.ask('colors[sel.R[1].col]')==='#ff66aa',await o.ask('colors[sel.R[1].col]'))
  await o.kid('fingers',3);await o.kid('colors',1);await o.kid('fingers',1);o.check('2-4 先に示す',await o.seen('#mixed')&&await o.p.locator('#colors .on').count()===0)
  const before=await looks(o);await o.kid('colors',4);o.check('2-4 戻すを出す',await o.seen('#loadernote button'),await o.note());await o.tap('#loadernote button');o.check('2-4 1回で戻る',await looks(o)===before)
  await o.tab(1);const was=await looks(o);await o.tap('#moreToggle');await o.tap('#reset');o.check('2-5 1回では消えない',await looks(o)===was&&await o.seen('#reset'));await o.tap('#reset',900)
  o.check('2-5 2回目で戻す',await o.ask('sel.R.every(s=>s.col===2)'));await o.tap('#undo');o.check('2-5 取り消せる',await looks(o)===was)
  await o.kid('viewbar',4);const z=await o.ask("scene.updateMatrixWorld(true),getHand().nails.slice(1).map((n,i)=>{const p=getHand().spec[i+1],m=getHand().caps[i+1].matrixWorld,at=y=>new rig.T.Vector3(0,y,0).applyMatrix4(m);const a=at(0),b=at(.012),c=new rig.T.Vector3(0,0,.01).applyMatrix4(m);return [b.z-a.z,c.y-a.y]})")
  o.check('1-4 爪先が手前',z.every(([near,up])=>near>.004&&up>0),z)
  await o.tap('#viewToggle');await o.tap('#facing');o.check('4-10 選ぶと閉じる',!await o.p.isVisible('#viewMenu'))
 }],[phone,async o=>{
  await o.go('learn/practice');await o.go('learn');await o.tap('#learnNav button:nth-child(4)',900);await o.tap('#openbook',500)
  for(const k of [1,2,3,4]){await o.p.fill('#search','');await o.kid('filters',k);await o.p.fill('#search','マグネット');await o.wait(120);const t=await o.p.textContent('#items');o.check('1-3 分類'+k+'から',/技術・アート　[1-9]/.test(t),t.slice(0,24))}
  await o.p.fill('#search','ぴよぴよ');o.check('1-3 ないとき',(await o.p.textContent('#items')).includes('見つかりません'));await o.tap('#close')
  await o.p.evaluate(()=>scrollTo(0,1e5));await o.wait(200);o.check('4-9 下まで動かしても戻れる',await o.seen('#back'))
  await o.tap('#learnNav button:nth-child(3)',900);await o.tap('#sampleList button:nth-child(4)');const y=await o.p.evaluate(()=>scrollY);await o.tap('#sampleOpen',300);await o.p.waitForFunction(()=>document.getElementById('load').hidden&&document.body.dataset.page==='make');await o.wait(500);await o.tap('#back',500)
  o.check('4-9 元の位置へ',await o.p.evaluate(()=>document.body.dataset.page)==='learn'&&Math.abs(await o.p.evaluate(()=>scrollY)-y)<4,y)
  await o.p.evaluate(()=>scrollTo(0,0));await o.wait(200);o.check('4-12 再生前は部品なし',await o.p.evaluate(()=>[...document.querySelectorAll('video')].every(v=>!v.controls))&&await o.seen('.filmPlay',false));await o.tap('.filmPlay',700);o.check('4-12 再生',await o.p.$eval('#guideFilm',v=>v.controls&&!v.paused))
 }]],
 draw:[[phone,async o=>{
  await o.make('draw');await o.tab(3)
  const tools=await o.p.$$eval('#toolbox button',b=>b.length);o.check('3-1 筆の列',tools===8&&await o.seen('#tools button.on')&&await o.seen('#inks button.on')&&await o.seen('#width'))
  for(const s of ['#dToggle','#file','#tools button:nth-child(6)'])await o.p.$eval('#toolbox',(e,s)=>{const b=document.querySelector(s).getBoundingClientRect();e.scrollLeft+=b.left-150},s).then(async()=>o.check('3-1 横に動かして届く '+s,await o.seen(s)))
  await o.kid('tools',1);await o.ask("$('width').value=4,$('width').oninput()");await o.kid('tools',2);await o.kid('tools',1);o.check('2-3 太さを覚える',await o.ask("+$('width').value")===4)
  const r=await o.p.$eval('#width',e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height]}),spot=[r[0]+r[2]*.85,r[1]+r[3]/2]
  await o.touch([spot,[spot[0]+2,spot[1]-70]]);o.check('2-8 縦に動かす',await o.ask("+$('width').value")===4,await o.ask("$('width').value"))
  await o.wait(700);await o.ask("panel.scrollTop=0,1");await o.wait(150);const y=await o.p.$eval('#width',e=>{const r=e.getBoundingClientRect();return r.top+r.height/2});await o.touch([[r[0]+r[2]*.6,y],[r[0]+r[2]*.3,y]]);o.check('2-8 横は効く',await o.ask("+$('width').value")<3,await o.ask("$('width').value"))
  await o.draw([.3,.4],[.7,.4]);o.check('4-6 数字が出ない',!await o.p.isVisible('#hud')&&await o.ask('!!work().layer'))
  await o.tap('#zplus');await o.tap('#zplus');const z=await o.ask('zoom');await o.kid('fingers',3);o.check('4-3 拡大を保つ',Math.abs(await o.ask('zoom')-z)<1e-6&&z>1.4,z)
  await o.tap('#center');await o.tap('#panelToggle',400);o.check('4-2 閉じて描く',await o.seen('#inks button.on')&&!await o.p.isVisible('#tabs'));await o.kid('inks',3);o.check('4-2 色',await o.ask('ink')==='#2b2026')
  await o.kid('tools',3);o.check('4-2 筆',await o.ask('tool')===2);await o.draw([.5,.5]);o.check('4-2 描ける',await o.ask('!!work().layer'))
  await o.tap('#panelToggle',400);await o.tab(1);await o.kid('wear',1);await o.tab(3);await o.p.locator('#file').scrollIntoViewIfNeeded();await o.p.$eval('#file',e=>e.click());await o.wait(200);o.check('3-10 理由',(await o.note()).includes('付け爪で使えます'),await o.note())
 }],[phone,async o=>{
  await o.make('machine');await o.tab(3);await o.draw([.3,.6],[.7,.6]);const old=await o.ask('window.keep=work().layer,history.length')
  await o.p.locator('#dToggle').scrollIntoViewIfNeeded();await o.tap('#dToggle',400);o.check('3-5 ボタンが見える',await o.seen('#dGo'));await o.tap('#dGo',1600);o.check('3-5 2操作で回る',await o.ask("$('dPower').getAttribute('aria-pressed')")==='true')
  // The plan is about the practice film, so put one on by hand as well.
  await o.tap('#dPower');await o.p.$eval('#dFilm',e=>e.click());await o.wait(200);o.check('1-5 膜を塗る',await o.ask('!!work().layer.drillFilm'));await o.wait(1300)
  await o.tab(5);o.check('1-5 離れると外れる',await o.ask('work().layer===window.keep'),await o.note());o.check('1-5 戻す記録',await o.ask('history.length')===old&&await o.ask('!future.length'))
  await o.tab(1);o.check('1-5 手の爪も元のまま',await o.ask('sel.R[1].layer===window.keep'))
 }]],
 art:[[phone,async o=>{
  await o.make('art');await o.tab(6);await o.touch([await o.nail(.5,.7)]);await o.tab(4)
  const h=await o.p.$eval('#artPanel',e=>e.scrollHeight),box=await o.p.$eval('#panel',e=>e.clientHeight);o.check('3-2 めくる量',h<box*1.3,[h,box])
  const seen=new Set(),kinds=await o.p.$$eval('#artKinds button',b=>b.length)
  for(let k=2;k<=kinds;k++){await o.p.$eval(`#artKinds button:nth-child(${k})`,e=>e.click());for(const n of await o.p.$$eval('#artShelf button',b=>b.filter(e=>e.getClientRects().length).map(e=>+e.dataset.art)))seen.add(n)}
  o.check('3-2 44種に届く',seen.size===44&&!seen.has(0),seen.size)
  await o.kid('artKinds',1);await o.p.$eval('[data-art="13"]',e=>e.click());await o.wait(300);o.check('3-3 説明と次へ',await o.seen('#directions')&&await o.seen('#aStep')&&await o.p.$eval('#directions',e=>e.scrollWidth<=e.clientWidth+1))
  await o.draw([.1,.1]);o.check('3-3 進まない理由',(await o.note()).length>8,await o.note())
  const was=await looks(o);await o.tap('#sample',500);o.check('2-1 知らせと戻す',await o.seen('#loadernote button'),await o.note());await o.tap('#loadernote button');o.check('2-1 1回で戻る',await looks(o)===was)
  await o.tap('#sample',500);await o.tap('#undo');o.check('2-1 使い終えた「戻す」は消える',!await o.p.locator('#loadernote button').count()&&await looks(o)===was);await o.tap('#sample',500);o.check('3-4 次の行動',await o.seen('#aCopy')&&await o.seen('#aStep'));await o.tap('#aCopy');o.check('3-4 写す画面',await o.p.isVisible('#copyDlg'));await o.tap('#copyClose')
  await o.p.locator('#artList').scrollIntoViewIfNeeded();await o.tap('#artList');await o.p.$eval('[data-art="16"]',e=>e.click());await o.wait(250);o.check('2-7 重なることを知らせる',await o.seen('#loadernote button'),await o.note());await o.kid('fingers',4);o.check('2-7 指を替えると消える',!await o.p.locator('#loadernote button').count());await o.kid('fingers',2)
  await o.p.locator('#artList').scrollIntoViewIfNeeded();await o.tap('#artList');await o.p.$eval('[data-art="17"]',e=>e.click());await o.wait(250);await o.tap('#loadernote button');o.check('2-7 前の絵を消せる',await o.ask('!work().layer'))
 }],[phone,async o=>{
  await o.make('parts');await o.tab(5);o.check('4-1 柄が見える',await o.seen('#sealCards button'));const n=await o.ask('history.length');await o.kid('sealCards',2);await o.draw([.5,.5])
  o.check('4-1 2操作で貼れる',await o.ask('!!work().layer&&history.length')===n+1,await o.note());await o.draw([.05,.97]);o.check('4-1 端でもはみ出さない',await o.ask('history.length')===n+2)
  await o.kid('sealWay',2);o.check('手順の作業台が見える',await o.seen('#sealTray'));const b=await o.p.$eval('#sealTray',e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height]})
  await o.touch([[b[0]+b[2]*.16,b[1]+b[3]/2],[b[0]+b[2]*.86,b[1]+b[3]/2]]);o.check('2-6 切り出し',await o.ask('seals.started()'));await o.kid('fingers',3);o.check('2-6 知らせる',await o.told('貼る前に戻りました'),await o.note())
  await o.tab(6);await o.kid('jTypes',5);await o.touch([await o.nail(.5,.4)]);await o.kid('jTypes',1);o.check('2-2 しずくが残る',await o.ask('work().parts.length===1&&work().parts[0].kind')===4)
  await o.touch([await o.nail(.5,.75)]);await o.tap('#jCopy');o.check('4-8 重ならない複製',await o.ask("work().parts.length===3&&!partError(work().parts)"),await o.note());o.check('3-1 色とサイズ',await o.seen('#jPalette button.on')&&await o.seen('#jSize'))
  await o.kid('viewbar',5);const box=await o.ask("(()=>{const m=getHand().caps[3],b=new rig.T.Box3().setFromObject(m),r=stage.getBoundingClientRect(),q=new rig.T.Vector3(b.max.x,(b.min.y+b.max.y)/2,b.max.z).project(camera),t=new rig.T.Vector3((b.min.x+b.max.x)/2,b.max.y,b.max.z).project(camera);return [r.left+(1+t.x)*r.width/2,r.top+(1-t.y)*r.height/2]})()")
  await o.touch([[box[0],box[1]-14]]);o.check('4-4 14ピクセル外',await o.ask('id')===3&&await o.ask('view')===0,await o.ask('id'))
 }]],
 photo:[phone,small,side].map(size=>[size,async o=>{
  await o.make('photo');await o.tap('#openShoot',300);await o.p.waitForSelector('#saveShot[href]');await o.wait(200)
  o.check('3-8 写真と保存',await o.seen('#photograph')&&await o.seen('#saveShot'))
  await o.p.$eval('.shootChoices',e=>e.scrollTop=1e4);await o.wait(100);await o.tap('#tones button:nth-child(3)',500);await o.p.waitForSelector('#saveShot[href]');o.check('3-8 背景を替えても見える',await o.seen('#photograph')&&await o.seen('#saveShot'))
  await o.p.$eval('#frames button:nth-child(3)',e=>e.click());await o.p.waitForSelector('#saveShot[href]');const [file]=await Promise.all([o.p.waitForEvent('download'),o.tap('#saveShot')]);o.check('4-7 保存を知らせる',(await o.p.textContent('#shotStatus')).includes('書き出し'),file.suggestedFilename())
  await o.tap('#endShoot');await o.tap('#openShoot',300);await o.p.waitForSelector('#saveShot[href]');o.check('4-7 前の選択',await o.p.$eval('#frames button:nth-child(3)',e=>e.getAttribute('aria-pressed'))==='true'&&await o.p.$eval('#tones button:nth-child(3)',e=>e.getAttribute('aria-pressed'))==='true')
 }]),
 layout:[phone,small,side,[768,950]].map(size=>[size,async o=>{
  await o.make('layout');const names=['形','色','描く','アート','シール','パーツ']
  for(let k=1;k<=6;k++){
   await o.tab(k);const all=await o.p.$$eval('#stage button,#tabs button,#fingers button,#openCopy,#panel button,header button',b=>b.filter(e=>e.getClientRects().length&&!e.closest('details')).map(e=>{const r=e.getBoundingClientRect();return [e.id||e.textContent.slice(0,8),Math.round(r.width),Math.round(r.height)]}))
   const low=all.filter(([,w,h])=>h<38||w<30);o.check('4-11 '+names[k-1]+' の大きさ',!low.length,low.length?low.slice(0,8):all.length+'個')
   const text=await o.p.$$eval('body *',b=>b.filter(e=>e.getClientRects().length&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<11.9&&parseFloat(getComputedStyle(e).fontSize)>0).map(e=>(e.id||e.className||e.tagName)+' '+getComputedStyle(e).fontSize));o.check('4-11 '+names[k-1]+' の字',!text.length,text.slice(0,5))
  }
  const row=async(k,list)=>{await o.tab(k);for(const s of list)o.check('3-1 '+names[k-1],await o.seen(s),s)}
  if(size!==small){await row(1,['#wear','#shapes button.on']);await row(2,['#colors button.on','#finishes','#surface']);await row(3,['#inks button.on','#tools button.on','#width']);await row(4,['#artKinds .on','#artShelf button']);await row(6,['#jTypes .on','#jPalette .on','#jSize'])}
  await o.tab(1);const shapes=await o.p.$$eval('#shapes button',b=>b.filter(e=>e.getClientRects().length).length);o.check('3-9 20種',shapes===20,shapes)
  for(const [k,s] of [[2,'#colors button.on'],[3,'#inks button.on'],[6,'#jTypes .on']]){await o.tab(k);await o.tap('#panelToggle',400);o.check('4-2 閉じた列',await o.seen(s)&&await o.apart('#handling','#lr')&&await o.apart('#zoom','#viewToggle'),s);await o.tap('#panelToggle',400)}
 }]),
 course:[[phone,async o=>{
  await o.go('learn/practice',"document.getElementById('load').hidden&&!!document.getElementById('chooseService').getClientRects().length");await o.ask("sel.R.forEach(s=>s.cap=false),sync(),1");await o.tap('#chooseService');const list=await o.p.textContent('#svcBody');o.check('3-7 一覧で示す',list.includes('材料の付いた指で始められます'))
  await o.tap('#svcClose');await o.ask("sel.R.forEach(s=>s.cap=true),sync(),1");await o.tap('#chooseService')
  for(const name of ['フィルイン','オフのみ']){await o.p.locator('#svcBody .choices button',{hasText:name}).tap();await o.wait(150);const t=await o.p.$eval('#svcBody small.issue',e=>e.hidden?'':e.textContent);o.check('3-7 '+name,t.includes('選ぶと始められます'),t);await o.tap('#svcBody>button')}
  await o.p.locator('#svcBody .choices button',{hasText:'ジェルフレンチ'}).tap();await o.wait(150);await o.tap('.svgo',500);let all=true,n=0
  for(;n<40&&await o.ask('!!guideUI.session()');n++){all&&=await o.seen('#nextJob');await o.ask("(()=>{const s=guideUI.session();s.index=Math.min(s.index+1,s.steps.length-1);window.last=s.index===s.steps.length-1;show()})()").catch(()=>0);await o.wait(120);if(await o.ask('window.last'))break}
  o.check('3-6 次の工程が見える',all&&await o.seen('#nextJob'),n+1+'工程')
 }]]
}
const only=process.argv[2],jobs=Object.entries(parts).filter(([k])=>!only||only.split(',').includes(k)).flatMap(([,v])=>v)
await Promise.all(Array.from({length:4},async()=>{while(jobs.length)await session(...jobs.shift())}))
await browser.close();server.close()
console.log('合格 '+passed+'　不合格 '+failed);process.exitCode=failed?1:0
