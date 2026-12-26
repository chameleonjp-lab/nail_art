// This entry is appended to start.js only in the local preview build.
import {compose as shootCopy,renderPlate as plateCheck} from './showcase.js'
import {recipe as stages} from './recipes.mjs'
import {triangleAt as onFace} from './contact.mjs'
if(window===window.top){
const qa=document.createElement('button')
qa.textContent='44種を試験'
qa.style='position:fixed;bottom:1px;left:4px;z-index:1000;background:white'
document.body.append(qa)
const one=document.createElement('button')
one.textContent='11番を再試験'
one.style='position:fixed;top:170px;left:5px;z-index:3000;background:white'
document.body.append(one)
one.onclick=()=>runPreview(11,11)
qa.onclick=()=>runPreview(1,44)
async function runPreview(first,last){
 qa.hidden=true;document.querySelectorAll('body>button').forEach(b=>{b.hidden=true})
 const board=document.createElement('div')
 board.style='position:fixed;inset:0;z-index:999;background:white;overflow:auto;padding:8px'
 const report=document.createElement('pre');board.append(report)
 const wall=document.createElement('div');wall.style='display:grid;grid-template-columns:repeat(11,1fr);gap:2px';board.append(wall)
 const errors=[]
 window.addEventListener('error',e=>errors.push(e.message))
 const prior=console.error;console.error=(...v)=>{errors.push(v.join(' ').slice(0,200));prior(...v)}
 document.body.append(board)
 const tick=()=>new Promise(r=>requestAnimationFrame(r))
 openTab(3)
 const rect=stage.getBoundingClientRect()
 function point(x,y){
  scene.updateMatrixWorld(true);camera.updateMatrixWorld()
  const g=solo.geometry,h=onFace(g.attributes.position.array,g.attributes.uv.array,g.index.array,x,y)
  if(!h)throw Error('UV '+x+' '+y)
  const o=V(...h.point).applyMatrix4(solo.matrixWorld).project(camera)
  return [rect.left+(1+o.x)*rect.width/2,rect.top+(1-o.y)*rect.height/2]
 }
 function fire(type,x,y){
  const [clientX,clientY]=point(x,y)
  stage.dispatchEvent(new PointerEvent(type,{clientX,clientY:clientY+liftFor(rect.height),pointerId:913,buttons:type==='pointerup'?0:1,pointerType:'touch',bubbles:true}))
 }
 let passed=0,bad=0
 for(let i=first;i<=last;i++){
  try{
   $('recipe').value=String(i);$('recipe').onchange()
   work().parts=[];commitLayer(null);history=[];future=[]
   scene.updateMatrixWorld(true);camera.updateMatrixWorld()
   for(const s of stages(i)){
    if(s.lines){
     if(!$('aStep').disabled)throw Error('no input advanced')
     const old=work().layer
     fire('pointerdown',.45,.48);fire('pointercancel',.45,.48)
     if(old!==work().layer)throw Error('cancel')
     bad++
     for(const l of s.lines){
      fire('pointerdown',...l[0])
      for(const q of l.slice(1))fire('pointermove',...q)
      fire('pointerup',...l.at(-1))
      scene.updateMatrixWorld(true)
     }
     if($('aStep').disabled)throw Error(s.tool+' '+$('directions').textContent+' '+$('aStatus').textContent+' '+JSON.stringify(work().layer?.progress?.evidence?.lines?.map(l=>[l.w,l.t,l.y,l.d])))
    }
    $('aStep').click();scene.updateMatrixWorld(true)
   }
   if(!work().layer?.progress?.done)throw Error('unfinished')
   const original=work().layer
   $('undo').click()
   if(work().layer===original)throw Error('undo')
   $('redo').click()
   if(work().layer!==original)throw Error('redo')
   render=true;await tick()
   if(renderer.isWebGLRenderer){
    const gl=renderer.getContext()
    if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR||!renderer.info.render.triangles)throw Error('WebGL2')
   }
   const src=renderer.domElement,out=document.createElement('canvas')
   out.width=128;out.height=196;out.style='width:100%;max-height:20vh;object-fit:contain;background:#f3e3dc'
   const hh=src.height*.73,ww=hh*128/196
   out.getContext('2d').drawImage(src,(src.width-ww)/2,(src.height-hh)/2,ww,hh,0,0,128,196)
   const card=document.createElement('div');card.style='text-align:center;font-size:12px';card.append(out,''+i);wall.append(card)
   if(!out.getContext('2d').getImageData(0,0,128,196).data.some(Boolean))throw Error('blank')
   const originalParent=solo.parent
   const lab=await load(side==='R'?'L':'R')
   const layout=i%7
   const posed=shootCopy(getHand(),getHand().nails.map((n,k)=>k===id?solo:getHand().caps[k]),layout,id)
   const copy=posed.tips[id]
   const group=layout>4?[shootCopy(lab,lab.caps,layout,id),posed]:[posed]
   const {frame}=plateCheck({renderer,scene},group,layout)
   if(frame.width!==1200||frame.height!==1500)throw Error('resolution')
   const review=document.createElement('canvas');review.width=96;review.height=120
   const view=review.getContext('2d')
   view.drawImage(frame,0,0,96,120);frame.width=0
   if(!view.getImageData(0,0,96,120).data.some((v,k)=>k%4===3&&v>200))throw Error('blank photo')
   if(renderer.isWebGLRenderer&&renderer.getContext().getError())throw Error('WebGL capture')
   review.style='width:100%;display:block';card.append(review)
   function compareParts(a,b){
    if(!b||a.geometry!==b.geometry||a.material!==b.material)throw Error('photo geometry or material')
    const children=a.children.filter(c=>c.visible&&!c.userData.w)
    if(b.children.length!==children.length)throw Error('part count')
    children.forEach((c,k)=>compareParts(c,b.children[k]))
   }
   compareParts(solo,copy)
   if(originalParent!==solo.parent||work().layer!==original)throw Error('mutated studio')
   passed++
  }catch(e){errors.push(i+' '+e.message);stroke=null}
  report.textContent='実操作経路 '+i+' / 44 ・ 完了 '+passed+' ・ 中断 '+bad+' ・ '+(renderer.isWebGLRenderer?'WebGL':'CPU')+'\n'+errors.slice(0,6).join('\n')
  await tick()
 }
 qa.hidden=false;qa.textContent='閉じる';qa.onclick=()=>location.reload()
}
 {
 const frame=document.createElement('iframe')
 frame.style='position:fixed;z-index:3000;left:0;top:0;background:white;border:0;width:402px;height:874px'
 const launcher=document.createElement('button')
 launcher.style='position:fixed;z-index:2000;left:8px;top:78px;background:white'
 launcher.textContent='幅を検査'
 launcher.onclick=()=>{
  document.body.append(frame);frame.src='./index.html#make/width'
  const report=document.createElement('pre')
  report.style='position:fixed;z-index:4000;left:450px;top:0;background:white;color:black'
  document.body.append(report)
  frame.onload=async()=>{
   const doc=frame.contentDocument
   while(!doc.getElementById('load').hidden)await new Promise(r=>setTimeout(r,90))
   doc.getElementById('openShoot').click()
   for(let w=0;w<100&&!doc.getElementById('saveShot').hasAttribute('href');w++)await new Promise(r=>setTimeout(r,90))
   const photo=doc.getElementById('photograph')
   await photo.decode()
   report.textContent+='撮影 '+photo.naturalWidth+' × '+photo.naturalHeight+'\n'
   for(let [width,height] of [[320,568],[390,844],[430,932],[402,874]]){
    frame.style.width=width+'px';frame.style.height=height+'px'
    await new Promise(r=>setTimeout(r,250))
    const over=[...doc.querySelectorAll('#shoot,.shootGrid,#frames,#tones,#openShoot,#shotAngle,#frames button')].filter(el=>el.scrollWidth>el.clientWidth+1&&!(el.matches('.row')&&el.getBoundingClientRect().right<=doc.querySelector('#shoot').getBoundingClientRect().right))
    report.textContent+='撮影 '+width+'x'+height+' 横幅超過 '+over.length+'件\n'
   }
   doc.getElementById('endShoot').click()
   const tabs=doc.getElementById('tabs').children
   for(const [label,n] of [['形',0],['色',1],['電動',2],['アート一覧',3],['アート',3],['シール',4],['パーツ',5]]){
   tabs[n].click()
   if(label==='電動')doc.getElementById('dToggle').click()
   if(label==='アート'){doc.querySelector('#artShelf [data-art="27"]').click();doc.getElementById('aStep').click()}

   for(let [width,height] of [[320,568],[390,844],[430,932],[402,874]]){
    frame.style.width=width+'px';frame.style.height=height+'px'
    await new Promise(r=>setTimeout(r,300))
    // Rows move sideways on purpose and reach the edges of the panel. They and
    // the boxes around them must still end inside it.
    const edge=doc.querySelector('aside').getBoundingClientRect().right+1,view=doc.defaultView
    const fits=el=>{
     const r=el.getBoundingClientRect(),x=view.getComputedStyle(el).overflowX
     return el.matches('.row')&&/auto|scroll/.test(x)?r.right<=edge:x==='visible'&&el.tagName!=='ASIDE'&&r.left+el.scrollWidth<=edge
    }
    const over=[...doc.querySelectorAll('header,aside,#artPanel,#artGuide,#artShelf,#tabs,#fingers,#float,#viewbar,#toolbox,#jewels,#config,#paint,main,#dPanel,#sealPanel,#sealGuide,#sealPanel .line,#dPanel .line')].filter(el=>el.scrollWidth>el.clientWidth+1&&!fits(el))
    report.textContent+=label+' '+width+'x'+height+' 横幅超過 '+over.map(n=>n.id||n.tagName).join(',')+' '+over.length+'件\n'
   }
   }
   for(const [label,hash,wait] of [['トップ','','resume'],['学ぶ','learn','startCoach'],['練習','learn/practice','chooseService']]){
    frame.contentWindow.location.hash=hash
    for(let i=0;i<100&&!doc.getElementById(wait).getClientRects().length;i++)await new Promise(r=>setTimeout(r,90))
    if(!hash)for(let i=0;i<100&&!doc.querySelector('.work img');i++)await new Promise(r=>setTimeout(r,90))
    for(let [width,height] of [[320,568],[390,844],[430,932],[402,874]]){
     frame.style.width=width+'px';frame.style.height=height+'px'
     await new Promise(r=>setTimeout(r,250))
     const over=[...doc.querySelectorAll('html,header,.page,.doors,.door,.cards,.work,.learn,.learn button,aside,main,#float')].filter(el=>el.getClientRects().length&&el.scrollWidth>el.clientWidth+1)
     report.textContent+=label+' '+width+'x'+height+' 横幅超過 '+over.map(n=>n.id||n.className||n.tagName).join(',')+' '+over.length+'件\n'
    }
   }
   report.textContent+='幅の検査 終了\n'
  }
 }
 document.body.append(launcher)
}

}
