// Local preview only. Send screen-space pointer input through the drawing handlers.
import {triangleAt as probeFace} from './contact.mjs'
if(window===window.top){
 const start=document.createElement('button')
 start.textContent='タッチを試験'
 start.style='position:fixed;right:6px;top:176px;z-index:8000;background:white'
 document.body.append(start)
 start.onclick=async()=>{
  document.querySelectorAll('body>button').forEach(b=>b.hidden=true)
  const log=document.createElement('pre'),next=()=>new Promise(r=>requestAnimationFrame(r))
  log.style='position:fixed;inset:0;z-index:6000;background:white;overflow:auto;padding:8px'
  document.body.append(log)
  let checks=0
  const check=(q,m)=>{checks++;if(!q)throw Error(m)}
  function target(v){
   scene.updateMatrixWorld(true);camera.updateMatrixWorld()
   const g=solo.geometry,p=probeFace(g.attributes.position.array,g.attributes.uv.array,g.index.array,.5,v)
   const o=V(...p.point).applyMatrix4(solo.matrixWorld).project(camera)
   return [(1+o.x)/2,(1-o.y)/2]
  }
  function send(type,device,[u,v],pointerId=777){
   const r=stage.getBoundingClientRect()
   const lift=device==='touch'?Math.min(56,Math.max(34,Math.round(.135*r.height))):0
   const clientX=r.left+u*r.width,clientY=r.top+v*r.height+lift
   check(clientX>=r.left&&clientX<=r.right&&clientY>=r.top&&clientY<=r.bottom,'unreachable input '+device+' '+clientY)
   stage.dispatchEvent(new PointerEvent('pointer'+type,{clientX,clientY,pointerId,buttons:type==='up'?0:1,pointerType:device,bubbles:true}))
  }
  const hit=(pos,device)=>{
   const r=stage.getBoundingClientRect()
   check(stroke?.mark&&stroke.field.some(value=>value>0),'no paint '+device)
   check(Math.abs((cursor.u-pos[0])*r.width)<.05&&Math.abs((cursor.v-pos[1])*r.height)<.05,'offset '+device)
   const ring=$('footprint'),dot=$('touchPoint')
   check(!ring.hidden&&!ring.classList.contains('out')&&dot.hidden===(device!=='touch'),'feedback '+device)
   if(device==='touch')check(ring.style.left===dot.style.left&&ring.style.top===dot.style.top,'two aim points')
  }
  try{
   buttons('modes')[3].click();buttons('tools')[1].click();$('width').value='.6'
   for(const front of [false,true]){
    if(front)$('facing').click()
    for(const hand of [0,1]){
     buttons('grip')[hand].click();await next()
     for(const device of ['touch','pen','mouse']){
      const before=work().layer,prevCount=history.length
      const top=target(.05),bottom=target(.95),center=target(.5)
      send('down',device,top);await next();hit(top,device)
      send('move',device,bottom);await next();hit(bottom,device)
      send('cancel',device,bottom);await next()
      check(!stroke&&work().layer===before&&$('touchPoint').hidden&&history.length===prevCount,'cancel')
      send('down',device,center);await next();hit(center,device)
      send('up',device,center);await next()
      const map=work().layer?.heightMap
      check(map?.[224*256+128]>0&&history.length===prevCount+1,'center texel '+device)
      $('undo').click();await next()
      check(work().layer===before&&history.length===prevCount,'undo')
     }
     const before=work().layer,prevCount=history.length
     const a=target(.32),b=target(.58)
     send('down','touch',a);await next();hit(a,'touch')
     send('down','touch',b,778);await next()
     check(!stroke&&pts.size===2&&$('touchPoint').hidden,'second contact')
     send('up','touch',b,778);send('up','touch',a);await next()
     check(!pts.size&&work().layer===before&&history.length===prevCount,'multitouch rollback')
     if(renderer.isWebGLRenderer)check(renderer.getContext().getError()===0,'GL error')
     log.textContent+=(front?'対面':'通常')+' '+(hand?'左持ち':'右持ち')+' 指・ペン・マウス・2本指\n'
    }
   }
   log.textContent='終了 OK '+checks+'件 '+(renderer.isWebGLRenderer?'WebGL2':'CPU')+'\n'+log.textContent
  }catch(e){log.textContent='終了 NG '+checks+' '+e.message+'\n'+log.textContent;console.error(e)}
 }
}
