// Append to src/start.js only in the local preview. Synthetic touch events in
// this harness use the same projection and event handlers as ordinary editing.
import {triangleAt as drillPoint} from './contact.mjs'
if(window===window.top){
 const button=document.createElement('button')
 button.style='position:fixed;z-index:2600;left:8px;bottom:53px;background:white'
 button.textContent='電動マシンを試験';document.body.append(button)
 button.onclick=async()=>{
  button.disabled=true
  const out=document.createElement('pre')
  out.style='position:fixed;background:#fff;color:black;z-index:4200;left:4px;bottom:5px;max-width:92vw;white-space:pre-wrap;padding:8px'
  out.textContent='電動マシンを検査中';document.body.append(out)
  const next=()=>new Promise(resolve=>requestAnimationFrame(resolve))
  const check=(ok,name)=>{if(!ok)throw Error(name);count++}
  const send=(type,u,v)=>{
   const b=stage.getBoundingClientRect(),g=solo.geometry
   const t=drillPoint(g.attributes.position.array,g.attributes.uv.array,g.index.array,u,v)
   scene.updateMatrixWorld(true);camera.updateMatrixWorld()
   const p=V(...t.point).applyMatrix4(solo.matrixWorld).project(camera)
   stage.dispatchEvent(new PointerEvent(type,{clientX:b.left+(1+p.x)*b.width/2,clientY:b.top+(1-p.y)*b.height/2+liftFor(b.height),pointerId:971,pointerType:'touch',bubbles:true,buttons:type==='pointerup'?0:1}))
  }
  const drag=(end='pointerup')=>{send('pointerdown',.33,.53);send('pointermove',.67,.53);send(end,.67,.53)}
  const changeHead=k=>{$('dHead').value=k;$('dHead').dispatchEvent(new Event('change'))}
  const spin=()=>$('dPower').getAttribute('aria-pressed')==='true'
  const support=()=>getHand().nails[id].children.find(n=>n.userData.grip)
  let count=0
  try{
   buttons('modes')[3].click();$('dToggle').click()
   check(machine.active()&&!$('dPanel').hidden,'パネル')
   const before=work().layer
   $('dFilm').click()
   const coat=work().layer
   check(coat.drillFilm.every(v=>v===120),'練習膜')
   check($('dPower').disabled,'支えなし')
   drag();check(work().layer===coat,'停止中の空振り')
   $('dHold').click()
   for(let j=0;j<100&&$('dPower').disabled;j++)await next()
   check(!!support()&&support().children.length===6,'支える手')
   changeHead(3)
   check($('dPower').disabled,'逆転専用の正転を拒否')
   buttons('dDir')[1].click();buttons('dSpeed')[2].click()
   $('dPower').click()
   check(spin()&&$('dHead').disabled&&buttons('dDir').every(b=>b.disabled),'運転中の交換を禁止')
   drag('pointercancel');check(!!support()&&work().layer===coat,'中断')
   drag();const after=work().layer
   check(after!==coat&&after.drillFilm.some(v=>v<120)&&coat.drillFilm.every(v=>v===120),'局所切削')
   $('undo').click();check(work().layer===coat,'取り消し')
   $('redo').click();check(work().layer===after,'再適用')
   $('dHold').click();check(!spin()&&$('dPower').disabled,'支えを外して停止')
   buttons('grip')[1].click();$('facing').click();$('dHold').click()
   check($('dPower').disabled,'支え直す前の回転')
   for(let j=0;j<100&&$('dPower').disabled;j++)await next()
   check(support()?.userData.grip===-1,'対面・左持ち')
   $('dPower').click();drag()
   check(work().layer!==after,'対面の切削')
   $('rotate').click();check(!spin(),'観察中の停止')
   $('rotate').click();$('dRemove').click();check(work().layer===before,'下地の復元')
   $('dToggle').click();check(!support()&&!machine.active(),'終了時の片付け')
   out.textContent='電動マシン OK '+count+'件 ・ '+(renderer.isWebGLRenderer?'WebGL':'CPU')
  }catch(e){out.textContent='電動マシン NG '+count+'件目の後 '+e.message}
  out.onclick=()=>location.reload()
 }
}
