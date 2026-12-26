import * as T from 'three'
import {circleAt,longStroke,stations} from './aftercare.mjs'
export function spa(stage,space,camera,hand,job,user,notify,render){
 const layer=document.createElement('canvas')
 layer.className='spaGuide';stage.append(layer)

 let active=null,line=[]
 const ctx=layer.getContext('2d')
 const current=()=>user.zones??0
 function project(x,y){
  const p=new T.Vector3(x*.001,y*.001,0).applyMatrix4(space.matrixWorld).project(camera)
  return [(1+p.x)*layer.width*.5,(1-p.y)*layer.height*.5]
 }
 function draw(){
  const scale=Math.min(devicePixelRatio,2)
  if(layer.width!==Math.round(stage.clientWidth*scale))layer.width=Math.round(stage.clientWidth*scale)
  if(layer.height!==Math.round(stage.clientHeight*scale))layer.height=Math.round(stage.clientHeight*scale)
  ctx.clearRect(0,0,layer.width,layer.height)
  const unit=.001*layer.height/(camera.top-camera.bottom)
  camera.updateMatrixWorld();space.updateWorldMatrix(true,false)
  for(const [i,y] of stations.entries()){
   const [a,b]=project(0,y),radius=unit*12.5
   const ok=i<current()
   ctx.fillStyle=ok?'#16756738':i===current()?'#ffe59c55':'#ffffff18'
   ctx.strokeStyle=ok?'#247368':'#843e56'
   ctx.setLineDash(ok?[]:[4*scale,3*scale]);ctx.lineWidth=1.4*scale
   ctx.beginPath();ctx.arc(a,b,radius,0,7);ctx.fill();ctx.stroke()
   if(job.stage<2&&!ok)for(let j=1;j<=34;j++){
    ctx.fillStyle=j%3?'#fff7e2dd':'#bd804588'
    ctx.beginPath();ctx.arc(a+unit*(j%12)*Math.sin(j*2.4),b+unit*(j%12)*Math.cos(j*2.4),scale*(j%2+.7),0,7);ctx.fill()
   }
   ctx.fillStyle=ok?'#165345':'#70354d';ctx.font='bold '+14*scale+'px sans-serif'
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ok?'✓':i+1,a,b)
  }
  ctx.setLineDash([]);ctx.lineCap=ctx.lineJoin='round'
  ctx.strokeStyle=job.stage===1?'#fff5dfaa':'#ffffffe0'
  ctx.lineWidth=unit*(job.stage===0?3:8)
  ctx.beginPath();for(const p of line.slice(-80))ctx.lineTo(...project(p.x,p.y));ctx.stroke()
 }
 function collect(e){
  const b=stage.getBoundingClientRect()
  const p=new T.Vector3((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2,0).unproject(camera)
  space.worldToLocal(p)
  const q={x:p.x*1000,y:p.y*1000}
  if(Math.abs(q.x)>23||q.y>88||q.y< -4)line=[]
  else line.push(q)
  draw()
 }
 function handle(e){
  e.stopImmediatePropagation()
  if(user.blocked||user.done)return
  if(e.type==='pointerdown'){
   if(active!==null){active=null;line=[];draw();return}
   active=e.pointerId;line=[];if(e.isTrusted)layer.setPointerCapture(active);collect(e)
  }else if(e.pointerId===active){
   if(e.type==='pointermove')collect(e)
   else{
    if(e.type==='pointerup'){
     collect(e)
     if(!job.stage&&circleAt(current(),line))user.zones=current()+1
     if(job.stage&&longStroke(line))user.zones=3
     user.done=current()===3;notify()
    }
    active=null;line=[];draw()
   }
  }
 }
 for(const ev of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])layer.addEventListener(ev,handle)
 render()
 return {draw,close(){layer.remove()}}
}
import {residue} from './aftercare.mjs'
import {tag} from './service-ui.js'
const $=id=>document.getElementById(id)
export function removalMap(box,s){
 const grid=tag('div','',box,'residue');grid.id='offMap'
 for(let i=0;i<12;i++)tag('i','',grid)
 if(s.v===0){const pad=tag('small','拭き取りパッド',box);pad.id='padColor';pad.style.padding='6px 10px'}
 if(s.u.sheet==='gel')tag('small','半硬化シールは左端から少しずつ、根元・中央・先端の各列を右へ滑らせます。',box)
}
export function careStatus(st,s,hint,pass,api){
 const u=s.u
 if(st.type==='bath'){
  api.water(u.water)
  hint.textContent=!u.immersed?'深さを90%以上にして浸します。':u.water?'深さを0%に戻すと引き上げられます。':'指を引き上げました。'
 }
 if(st.type==='handcare')hint.textContent='確認済み '+(u.zones||0)+' / 3'+(u.done?'　次へ進めます。':'')
 if(['towel','loose','off'].includes(st.effect)||s.c===3&&st.effect==='root'){
  $('completePass').hidden=true
  hint.textContent='作業範囲 '+u.cover+'% ／ 目標 '+st.minimum+'%'
  if(st.effect==='off'){
   const remaining=u.residue||residue(pass.field)
   hint.textContent='除去 '+remaining.percent+'% ／ 目標 94%　'+(remaining.weak.length?'赤い区画に材料が残っています。':'各区画の残りを確認しました。')
   for(const [i,node] of [...$('offMap').children].entries())node.classList.toggle('leftover',remaining.weak.includes(i))
   if(s.v===0)$('padColor').style.backgroundColor='rgba(163,44,79,'+remaining.percent/120+')'
  }
 }
}
