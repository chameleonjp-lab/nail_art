import {rememberSheet} from './aftercare.mjs'
import {newSheet,prepFraction,prep,trace,targets,disc,fits,needsTrim,confirm,paths,previewLift} from './transfer.mjs'
import {optical} from './optics.js'
import {copy} from './art.js'

const tau=2*Math.PI
const by=id=>document.getElementById(id)
function oval(c,x,y,w,h,color,a=0){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill()
}
function round(c,x,y,w,h,r,color){
 c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
// The three motifs are drawn at the same orientation in the tray and on the nail.
function design(c,s,x,y,r){
 c.save();c.translate(x,y);c.scale(r/100,r/100);c.rotate(s.angle*Math.PI/180)
 if(s.pattern===0){
  for(const [ox,oy,f] of [[-21,13,1],[46,-44,.57],[48,49,.36]]){
   c.save();c.translate(ox,oy);c.scale(f,f)
   for(let i=0;i<5;i++){
    c.rotate(tau/5)
    const g=c.createLinearGradient(0,0,0,-68)
    g.addColorStop(0,'#9c3b60');g.addColorStop(.64,'#ffc3ca');g.addColorStop(1,'#fffbed')
    oval(c,0,-35,21,33,g)
    oval(c,0,-31,1.2,22,'#fff6d5bb')
   }
   oval(c,0,0,13,13,'#a7602d');oval(c,-2,-2,9,9,'#ffe488')
   c.restore()
  }
 }else if(s.pattern===1){
  c.rotate(.66)
  round(c,-2,-89,4,178,2,'#ffdd9b')
  for(let k=0;k<5;k++){
   const y=64-k*29
   for(const sign of [-1,1]){
    oval(c,23*sign,y-18,27,12,sign<0?'#e7ffee':'#93cec0',-sign*.64)
    oval(c,22*sign,y-18,28,1.6,'#e7b95c',-sign*.64)
   }
  }
 }else{
  const g=c.createLinearGradient(-95,-65,84,82)
  g.addColorStop(0,'#c6faff');g.addColorStop(.44,'#fff8e6');g.addColorStop(1,'#d9a342')
  c.beginPath();c.arc(-9,-3,73,1.01,5.09);c.bezierCurveTo(-58,-48,-25,40,30,59);c.fillStyle=g;c.fill()
  for(const [u,v,r] of [[43,-28,35],[7,12,14],[60,23,17],[-29,76,10]]){
   oval(c,u,v,r,4,g);oval(c,u,v,4,r,g,0)
  }
 }
 c.restore()
}
function enamel(c,s,x,y,w,h){
 const g=c.createLinearGradient(x,y,x+w,y+h)
 g.addColorStop(0,'#793965');g.addColorStop(.55,'#e3a1bc');g.addColorStop(1,'#783c59')
 round(c,x,y,w,h,Math.min(w,h)*.1,g)
 design(c,s,x+w*.5,y+h*.48,w*.425)
 for(let i=0;i<18;i++)oval(c,x+w*(.09+(i*17%43)/50),y+h*(.10+.8*i/18),w*.009,w*.006,'#f9de93')
}
function tray(c,s,p){
 c.clearRect(0,0,320,92);round(c,0,0,320,92,14,'#f5e7e6')
 const f=prepFraction(s,p)
 if(['cut','trim'].includes(s.phase)){
  const g=s.phase==='trim'
  if(g){
   enamel(c,s,82,7,156,126)
   c.fillStyle='#fff5e4b8';c.fillRect(78,4,164,42)
  }else{
   round(c,75,8,170,76,5,'#fff')
   for(let k=0;k<3;k++)design(c,s,108+k*52,65,21)
   round(c,77,8,166,38,3,'#eee3e1')
  }
  c.strokeStyle='#793151';c.lineWidth=2;c.setLineDash([4,4])
  c.beginPath();c.moveTo(48,46);c.lineTo(272,46);c.stroke();c.setLineDash([])
  const x=44+222*f
  c.strokeStyle='#8f5a3a';c.beginPath();c.moveTo(x-12,39);c.lineTo(x+18,53);c.moveTo(x-12,53);c.lineTo(x+18,39);c.stroke()
  for(let dy of [-8,8]){oval(c,x-16,46+dy,6,6,'#97445e');oval(c,x-16,46+dy,3,3,'white')}
  return
 }
 const wet=s.phase==='soak',slide=s.phase==='slide'
 if(wet||slide){
  oval(c,86,46,77,44,'#fff');oval(c,86,46,72,39,'#b7dfe4')
  oval(c,86,46,66,34,'#9ccdd9')
 }
 round(c,44,11,84,70,6,wet?'#f3f9fb':'#fff')
 if(!wet){
  c.lineWidth=2;c.strokeStyle='#99546c';c.setLineDash([4,4])
  c.beginPath();c.roundRect(192,11,84,70,6);c.stroke();c.setLineDash([])
 }
 c.save();c.translate(86+146*f*Number(!wet),46)
 if(!wet&&!slide)c.rotate(-.35*Math.sin(Math.PI*f))
 if(s.kind==='gel')enamel(c,s,-21,-34,42,68)
 else{oval(c,0,0,34,34,'#fbffff82');design(c,s,0,0,31)}
 c.restore()
 if(wet){
  round(c,44,11,84,70,6,'rgba(76,162,209,'+f*.68+')')
  c.strokeStyle='#256a8d';c.lineWidth=4;c.beginPath();c.arc(86,46,36,-tau/4,tau*(f-.25));c.stroke()
  c.fillStyle='#275166';c.font='bold 19px system-ui';c.fillText(Math.floor(100*f)+'%',197,53)
 }
}
// Guide marks are transient. Only the actual film is committed.
function film(c,s){
 const {x,y,rx,ry}=disc(s)
 if(s.kind==='gel')enamel(c,s,(x-rx)*512,(y-ry-.13)*896,rx*1024,(2*ry+.13)*896)
 else{
  oval(c,x*512,y*896,rx*512,ry*896,'#fffdf915')
  design(c,s,x*512,y*896,rx*490)
 }
}
function marks(c,s){
 const {x,y,rx,ry}=disc(s)
 c.lineWidth=5
 if(s.phase==='place'){
  c.strokeStyle=fits(s)?'#fffcdd':'#ff7549';c.setLineDash([12,7]);c.beginPath()
  if(s.kind==='gel')c.roundRect((x-rx)*512,(y-ry)*896,rx*1024,ry*1792,21)
  else c.ellipse(x*512,y*896,rx*512,ry*896,0,0,tau)
  c.stroke();c.setLineDash([])
 }
 for(let [i,t] of targets(s).entries()){
  const a=t.x*512,b=t.y*896
  if(s.covered&(1<<i)){
   if(s.phase.startsWith('coat'))oval(c,a,b,57,57,'#fffaff20')
   continue
  }
  const dry=s.phase==='dry',press=s.phase==='press',r=dry?23:press?17:13
  if(press){
   c.strokeStyle='#fff1cb';c.setLineDash([8,6]);c.beginPath();c.moveTo(x*512,b);c.lineTo(a,b);c.stroke();c.setLineDash([])
   oval(c,x*512,b,13,13,'#fff1cb')
  }
  oval(c,a,b,r+4,r+4,'#643451')
  oval(c,a,b,r,r,dry?'#6cd6f4':press?'#f3c365':'#fdf6e5')
  oval(c,a-r*.28,b-r*.3,r*.33,r*.24,dry?'white':'#b1606d')
 }
}
export function finishedSheet(s,under){
 if(s.phase!=='done'||under?.reserve||!fits(s))return null
 const layer=copy(under),ctx=layer.getContext('2d'),stencil=copy()
 film(stencil.getContext('2d'),s)
 const maskCtx=document.createElement('canvas')
 maskCtx.width=256;maskCtx.height=448
 const m=maskCtx.getContext('2d')
 m.drawImage(stencil,0,0,256,448);ctx.drawImage(stencil,0,0)
 const rgba=m.getImageData(0,0,256,448).data,mask=new Uint8Array(256*448)
 const h=layer.heightMap=under?.heightMap?.slice()||new Uint16Array(mask.length)
 const depth={water:48,sticker:65,gel:135}[s.kind]
 for(let i=0;i<h.length;i++){
  const a=rgba[i*4+3]
  if(a)h[i]=Math.min(2400,h[i]+depth)
  if(a>=155)mask[i]=a
 }
 if(under?.optics)layer.optics=optical(optical(under.optics,'cure'),'paint',{kind:'clear',mask})
 delete layer.wet;delete layer.adhesive;delete layer.progress;delete layer.transfer
 stencil.width=maskCtx.width=0
 return layer
}
const instructions={
 cut:'下の点線を左から右へなぞり、柄を切り出します。',
 soak:'水に浮かぶ絵柄を100%まで長押しして離します。',
 slide:'左の絵柄だけを、右の点線の中まで滑らせます。',
 peel:'左のシールを右へ引き、台紙から剥がします。',
 place:'爪の表をなぞって柄の位置を調整します。',
 trim:'下の点線を左から右へなぞり、余りを切ります。',
 dry:'爪の青い水滴を押さえ、水分を取ります。',
 press:'爪の中央の白い点から左右の金色の点へ、片側ずつ押し広げます。',
 coat:'爪にある白い点をなぞり、縁と中央を透明な層で覆います。',
 coat2:'もう一度、縁と中央の白い点をなぞり、透明な層を重ねます。',
 cure:'縁を確認したらライトで固めます。',
 done:'固定しました。画面を回転して仕上がりを確認できます。'
}
const traySteps=['cut','trim','slide','peel','soak']
export function transfers(api){
 const panel=by('sealPanel'),table=by('sealTray'),advance=by('sealNext'),prompt=by('sealGuide')
 table.getContext("2d").setTransform(2,0,0,2,0,0)
 let state,base,pointer,frame,rest,first,started=false
 // The quick way puts a finished sheet where the nail is pressed. The way with
 // every step stays as practice.
 let way=0,quick=null
 const cards=['water','gel'].flatMap(kind=>['花','葉','月'].map((name,pattern)=>({kind,pattern,name:kind==='gel'?'全面の'+name:name})))
 for(const c of cards){
  const b=document.createElement('button'),p=document.createElement('canvas'),t=document.createElement('span')
  p.width=p.height=96
  if(c.kind==='gel')enamel(p.getContext('2d'),{pattern:c.pattern,angle:0},21,3,54,90)
  else design(p.getContext('2d'),{pattern:c.pattern,angle:0},48,48,45)
  t.textContent=c.name;b.append(p,t);by('sealCards').append(b)
 }
 // The nearest place where the whole motif stays on the nail.
 function settled(p){
  const s={...quick},{rx,ry}=disc({...s,x:.5,y:.5}),clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
  return s.kind==='gel'?{...s,x:.5,y:.93}:{...s,x:clamp(p.x,.012+rx,.988-rx),y:clamp(p.y,s.edge+.014+ry,.988-ry)}
 }
 function show(s){
  const tx=api.solo().material.map,c=tx.image.getContext('2d')
  c.drawImage(base,0,0)
  if(s){film(c,s);c.drawImage(base,0,0,5,5,0,0,5,5)}
  tx.needsUpdate=true;api.render()
 }
 function face(){
  const q=!!quick
  panel.classList.toggle('quick',q);api.on('sealWay',way)
  api.on('sealCards',q?cards.findIndex(c=>c.kind===quick.kind&&c.pattern===quick.pattern):-1)
  if(q){by('sealAngleRow').hidden=false;by('sealAngle').value=quick.angle;by('sealDeg').textContent=quick.angle+'°'}
 }
 api.click('sealCards',i=>{if(quick){Object.assign(quick,{kind:cards[i].kind,pattern:cards[i].pattern});face()}})
 api.click('sealWay',i=>{way=i;if(state||quick)open()})
 function update(message){
  if(!state)return
  const {kind,phase}=state,placing=phase==='place',gel=kind==='gel'
  const allow=placing&&fits(state)
  const sites=targets(state)
  by('sealCount').textContent=(paths[kind].indexOf(phase)+1)+' / '+paths[kind].length
  let line=instructions[phase]
  if(placing){
   if(gel)line='シートの根元を爪の根元近く、左右の中央に合わせます。'
   if(state.x!=null&&!allow)line=gel?'照準を根元寄りの中央に合わせてください。':'柄がはみ出ています。中央に寄せてください。'
   if(allow&&needsTrim(state)&&!gel)line='横にはみ出した部分は、位置を決めてから切ります。'
  }
  if(phase==='press'&&gel)line='柔らかいシートを、中央の白い点から左右の金色の点へ押し広げます。'
  if(phase==='done'&&gel)line='シートを固めました。位置は固定され、形を変えずに回転できます。'
  if(sites.length)line+='　残り'+sites.filter((_,i)=>!(state.covered&(1<<i))).length+'か所'
  prompt.textContent=message||line
  by('sealAngleRow').hidden=!placing
  table.hidden=!traySteps.includes(phase)
  if(!table.hidden)tray(table.getContext('2d'),state,pointer)
  table.setAttribute?.('aria-label',line)
  by('sealMotif').disabled=!['cut','peel','place'].includes(phase)
  by('sealAngle').value=state.angle;by('sealDeg').textContent=state.angle+'°'
  advance.hidden=!placing&&phase!=='cure'
  advance.textContent=placing?'位置を決定':'硬化して仕上げる'
  advance.disabled=placing?!allow:phase!=='cure'
  by('sealAgain').textContent=phase==='done'?'もう1枚':'やり直す'
  by('studio').classList.toggle('sealInProgress',phase!=='done')
  started=phase!=='done'&&phase!==first
 }
 function draw(s){
  if(!base||!api.solo())return
  const g=api.solo().geometry,{position,uv}=g.attributes
  if(rest){
   for(let n=0;n<49*55;n++)position.setZ(n,rest[n]+previewLift(s,uv.getX(n),uv.getY(n)))
   position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
  }
  const tx=api.solo().material.map,c=tx.image.getContext('2d')
  c.drawImage(base,0,0)
  if(s?.x!=null){
   film(c,s);marks(c,s)
   // The side and back use one texel from this corner.
   c.drawImage(base,0,0,5,5,0,0,5,5)
  }
  tx.needsUpdate=true;api.render()
 }
 function dropPointer(){
  pointer=null;cancelAnimationFrame(frame)
 }
 let last={}
 function close(){
  dropPointer()
  if(quick)last={kind:quick.kind,pattern:quick.pattern,angle:quick.angle}
  if(base){if(quick)show(null);else draw(null);base.width=0;base=null}
  state=rest=quick=null;started=false;panel.hidden=true
  by('studio').classList.remove('sealInProgress')
 }
 function open(){
  close()
  const uv=api.solo().geometry.attributes.uv
  let edge=0
  for(let i=49*54;i<49*55;i++)edge=Math.max(edge,uv.getY(i))
  if(!way){
   quick={...newSheet('water',Math.min(.46,edge)),pattern:0,angle:0,...last,edge:Math.min(.46,edge)}
   base=copy(api.solo().material.map.image);panel.hidden=false
   api.front();face();return
  }
  face()
  state={...newSheet(by('sealType').value,Math.min(.46,edge)),pattern:by('sealMotif').selectedIndex}
  const position=api.solo().geometry.attributes.position
  if(state.kind==='gel'&&position)rest=Float32Array.from({length:49*55},(_,i)=>position.getZ(i))
  base=copy(api.solo().material.map.image)
  panel.hidden=false;first=state.phase
  api.front();update()
 }
 by('sealType').onchange=by('sealAgain').onclick=()=>{if(state)open()}
 by('sealMotif').onchange=()=>{
  if(!state||by('sealMotif').disabled)return
  state={...state,pattern:by('sealMotif').selectedIndex};draw(state);update()
 }
 by('sealAngle').oninput=()=>{
  if(quick){quick.angle=+by('sealAngle').value;by('sealDeg').textContent=quick.angle+'°';return}
  if(state?.phase!=='place')return
  state={...state,angle:+by('sealAngle').value};draw(state);update()
 }
 advance.onclick=()=>{
  if(!state||advance.disabled)return
  const after=confirm(state)
  if(after===state)return
  if(after.phase==='done'){
   const layer=finishedSheet(after,api.work().layer)
   if(!layer){update('アートの型を外してから、もう一度試してください。');return}
   api.save();base.width=0;base=null
   if(after.kind==='gel')rememberSheet(api.work())
   api.commit(layer)
   api.cure();api.turn()
  }
  state=after;draw(state);update()
 }
 function xy(e){
  const r=table.getBoundingClientRect()
  return {x:(e.clientX-r.left)*320/r.width,y:(e.clientY-r.top)*92/r.height}
 }
 function redraw(){
  if(!pointer)return
  pointer.duration=performance.now()-pointer.time
  tray(table.getContext('2d'),state,pointer)
  if(state.phase==='soak'&&pointer.duration<1000)frame=requestAnimationFrame(redraw)
 }
 table.onpointerdown=e=>{
  if(!state||table.hidden||pointer||e.button!==0)return
  if(e.isTrusted)table.setPointerCapture(e.pointerId)
  const {x,y}=xy(e)
  pointer={id:e.pointerId,x,y,startX:x,startY:y,time:performance.now()}
  redraw()
 }
 table.onpointermove=e=>{
  if(pointer?.id!==e.pointerId)return
  Object.assign(pointer,xy(e))
  if(state.phase==='soak'&&Math.hypot(pointer.x-pointer.startX,pointer.y-pointer.startY)>=33)pointer.interrupted=true
  cancelAnimationFrame(frame);redraw()
 }
 table.onpointerup=e=>{
  if(pointer?.id!==e.pointerId)return
  const result=prep(state,{...pointer,...xy(e),duration:performance.now()-pointer.time})
  const failed=state===result
  dropPointer();state=result;update(failed?'もう一度。'+instructions[state.phase]:null)
 }
 table.onlostpointercapture=table.onpointercancel=e=>{
  if(pointer?.id===e.pointerId){dropPointer();update()}
 }
 function interrupt(){if(pointer){dropPointer();update()}}
 window.addEventListener('blur',interrupt)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt()})
 function touch(str,p){
  if(quick){if(p)show(str.sheet=settled(p));return}
  if(!state||!table.hidden||state.phase==='cure'||state.phase==='done')return
  str.sheetPoints??=[]
  if(str.sheetPoints.length<256)str.sheetPoints.push(p)
  else {str.sheetPoints.splice(0,2);str.sheetPoints.push(null,p)}
  draw(trace(state,str.sheetPoints,false))
 }
 function finish(str){
  if(quick){
   if(!str.sheet)return
   const layer=finishedSheet({...str.sheet,phase:'done'},api.work().layer)
   if(!layer){show(null);api.note('アートの型を外してから貼ってください');return}
   api.save();if(quick.kind==='gel')rememberSheet(api.work())
   api.commit(layer);api.cure()
   base.width=0;base=copy(api.solo().material.map.image)
   api.note(quick.kind==='gel'?'爪全体に貼りました':'貼りました。続けて、別の所にも貼れます');return
  }
  if(!state||!str.sheetPoints)return
  state=trace(state,str.sheetPoints)
  draw(state);update()
 }
 return {open,close,touch,finish,started:()=>started,active:()=>!!(state||quick),quick:()=>!way,cancel:()=>quick?show(null):draw(state)}
}
