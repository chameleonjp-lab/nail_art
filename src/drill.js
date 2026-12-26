import * as T from 'three'
import {stamp,COUNT} from './contact.mjs'
import {optical} from './optics.js'

// These widths, removal rates and animation speeds describe only the model.
// A handed cutter cannot run backwards. The sanding band can turn either way.
export const heads=[
 {name:'研磨バンド',width:3.2,rate:1,dir:0,color:'#ab6860'},
 {name:'細バーレル',width:1.6,rate:.65,dir:0,color:'#b98950'},
 {name:'ラウンド・正専用',width:2.6,rate:1.25,dir:1,color:'#dbc1a2'},
 {name:'逆回転専用',width:2.6,rate:1.25,dir:-1,color:'#cdb7df'}
]
export const initial=()=>({head:0,dir:1,speed:2,grip:false,on:false})
export function compatible(a){
 const h=heads[a.head]
 return Number.isInteger(a.head)&&!!h&&[1,-1].includes(a.dir)&&(!h.dir||a.dir===h.dir)
}
export const ready=a=>compatible(a)&&a.grip===true&&[1,2,3].includes(a.speed)
export const running=a=>ready(a)&&a.on===true
export function adjust(a,k,v){
 if(k==='on')return {...a,on:!!v&&ready(a)}
 if(k==='grip')return {...a,grip:!!v,on:!!v&&running(a)}
 if(k==='speed'&&[1,2,3].includes(v))return {...a,speed:v}
 if(!a.on&&(k==='dir'&&[1,-1].includes(v)||k==='head'&&Number.isInteger(v)&&heads[v]))return {...a,[k]:v}
 return a
}
export function area(a){
 const diameter=heads[a.head].width
 return {rx:diameter/2,ry:diameter/2,diameter}
}
// Integrate wear along a segment at constant model feed. Max per stroke keeps
// finger sampling frequency and jitter from changing the depth of a pass.
export function grind(a,str,from,to,prior){
 if(!running(a)||!from||!to||![...from,...to].every(Number.isFinite)||
    !prior||prior.length!==COUNT||Math.hypot(from[0]-to[0],from[1]-to[1])<1e-5)return false
 const depth=heads[a.head].rate*[0,24,46,76][a.speed]
 let changed=false
 stamp(str.map,from,to,area(a),(k,d)=>{
  if(!prior[k])return
  const wear=Math.min(prior[k],Math.round(depth*Math.min(1,d*1.8)))
  if(wear<=str.loss[k])return
  str.loss[k]=wear
  str.peak=Math.max(str.peak||0,wear)
  const off=k*4
  str.mask.data[off+3]=Math.round(255*wear/prior[k])
  changed=true
 })
 return changed
}
export function abradeLayer(old,str){
 const c=str.layer.getContext('2d')
 str.ctx.putImageData(str.mask,0,0)
 c.clearRect(0,0,512,896);c.drawImage(old,0,0)
 c.save();c.globalCompositeOperation='destination-out';c.imageSmoothingEnabled=false
 c.drawImage(str.ctx.canvas,0,0,512,896);c.restore()
}
export function finishPass(old,str){
 str.layer.heightMap=old.heightMap.map((v,i)=>v-str.loss[i])
 if(old.optics)str.layer.optics=optical(old.optics,'paint',{kind:'clear',mask:str.loss.map(v=>v?255:0)})
 return str.layer
}
// A contact ring centred on the selected head marks exactly the swept diameter.
export function handpiece(i){
 const root=new T.Group(),body=new T.Group(),rotor=new T.Group()
 root.scale.setScalar(.001);root.add(body);body.add(rotor)
 const h=heads[i],r=h.width/2
 function tube(p,y0,y1,r0,r1,col,metal=.6,arc=Math.PI*2){
  const geo=new T.CylinderGeometry(r1,r0,y1-y0,32,1,false,0,arc)
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,metalness:metal,roughness:metal>.4?.26:.62}))
  mesh.position.y=(y0+y1)*.5;mesh.userData.moving=true;p.add(mesh)
  return mesh
 }
 const steel='#bfbdca',gold='#e1b884'
 if(i===2){
  // Round crown. The widest section matches the painted circle.
  const cap=new T.Mesh(new T.SphereGeometry(r,24,14),new T.MeshStandardMaterial({color:h.color,metalness:.56,roughness:.29}))
  cap.position.y=r;cap.userData.moving=true;rotor.add(cap)
  tube(rotor,r,3.5,r,r,h.color)
 }else{
  tube(rotor,0,.24,r*.85,r,h.color,i?.47:.05)
  tube(rotor,.24,3.5,r,r,h.color,i?.47:.05)
 }
 tube(rotor,3.5,3.8,r,.44,steel)
 tube(rotor,3.8,7.4,.44,.44,steel)
 for(let j=0;j<6;j++){
  const line=tube(rotor,i===2?r:.24,3.48,r+.009,r+.009,j?'#674442':'#f5dfc9',.23,j?.075:.26)
  line.rotation.y=j*Math.PI/3
  if(h.dir){
   const points=line.geometry.attributes.position
   for(let k=0;k<points.count;k++){
    const angle=h.dir*.15*points.getY(k)
    const x=points.getX(k),z=points.getZ(k)
    points.setX(k,x*Math.cos(angle)+z*Math.sin(angle));points.setZ(k,z*Math.cos(angle)-x*Math.sin(angle))
   }
   line.geometry.computeVertexNormals()
  }
 }
 tube(rotor,4.3,4.82,.465,.465,i===3?'#a075af':'#ae5560')
 tube(body,7.25,8.3,.76,1.24,gold)
 tube(body,8.3,13,1.28,2.73,steel)
 tube(body,12.8,13.3,2.77,2.8,gold)
 tube(body,13.3,22,2.8,3.18,'#613049',.33)
 for(let j=0;j<6;j++)tube(body,14+.46*j,14.14+.46*j,2.9+.02*j,2.9+.02*j,'#c78f8c')
 tube(body,22,23,3.25,3.25,gold);tube(body,23,52,3.23,3.42,'#fff1e8',.2)
 root.userData.pose=(foot,side)=>body.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(.68*side,-.51,.55).normalize())
 root.userData.spin=(a,dt)=>{if(running(a))rotor.rotation.y=(rotor.rotation.y+dt*3.4*a.speed*a.dir)%(Math.PI*2)}
 root.visible=false
 return root
}

// Fit the technician's thumb pad to the side and the index pad underneath.
// Poses are calibrated against Salon_R/L skin geometry, in millimetres.
// Rows are customer digits. Columns R, R facing, L, L facing refer to tool grip.
const pads={
 R:[
  [[-1.59,-3.75],[1.22,-3.69],[1.04,-3.74],[-3.08,-3.62]],
  [[.07,.07],[.49,.03],[.01,.05],[-.32,.03]],
  [[-.19,-.45],[.45,-.49],[.18,-.46],[-.55,-.48]],
  [[.12,.62],[-.18,.6],[-.15,.62],[-.11,.59]],
  [[1.33,2.22],[-.91,2.1],[-1.37,2.22],[1.02,2.12]]
 ],
 L:[
  [[-1.79,-4.89],[1.88,-4.72],[1.87,-4.91],[-2.41,-4.81]],
  [[0,.04],[.55,.02],[.13,.05],[-.25,.02]],
  [[-.28,-.48],[.77,-.48],[.44,-.45],[-.32,-.48]],
  [[.04,.61],[.2,.57],[-.02,.60],[.14,.59]],
  [[1.17,2.16],[-.36,2.05],[-.96,2.16],[1.38,2.1]]
 ]
}
const M=()=>new T.Matrix4(),V=()=>new T.Vector3(),rad=T.MathUtils.degToRad
const rotation=(x,y,z)=>M().makeRotationFromEuler(new T.Euler(rad(x),rad(y),rad(z),'ZYX'))
const pose={
 9:[-13.29,-13.85,29.46],10:[-7.55,0,0],11:[-.77,0,0],
 13:[-31.18,3.30,20],14:[-69.90,0,0],15:[-25.42,0,0],
 17:[-22,0,0],18:[-45,0,0],19:[-28,0,0],
 21:[-29,0,0],22:[-53,0,0],23:[-36,0,0],
 25:[-34,0,0],26:[-56,0,0],27:[-40,0,0]
}
// Bake a second pose of the existing 28-joint hand once, never modifying the
// customer's mesh or animation. Capture only the natural nails, no artwork.
export function supportHand(hand,cpu=false){
 const group=new T.Group(),{bones,boneInverses}=hand.skin.skeleton
 const mirror=M().makeScale(-1,1,1),rest=boneInverses.map(b=>b.clone().invert())
 const matrices=[],root=rotation(-16.09,17.24,.43).multiply(M().makeRotationY(-Math.PI/2))
 root.setPosition(-.039922,-.096278,.005873)
 bones.forEach((bone,i)=>{
  const parent=bones.indexOf(bone.parent)
  const tr=V().setFromMatrixPosition(rest[i])
  if(parent>=0)tr.sub(V().setFromMatrixPosition(rest[parent]))
  matrices[i]=(parent<0?root:matrices[parent]).clone().multiply(M().makeTranslation(-tr.x,tr.y,tr.z))
  if(pose[i])matrices[i].multiply(rotation(...pose[i]))
 })
 const bind=matrices.map((m,i)=>m.clone().multiply(mirror).multiply(boneInverses[i]))
 function insert(geometry,material){
  const mesh=new T.Mesh(geometry,material)
  const plain=geometry.index,rev=plain.clone()
  for(let j=0;j<rev.count;j+=3){
   rev.setX(j,plain.getX(j+1));rev.setX(j+1,plain.getX(j))
  }
  mesh.userData.flip=grip=>geometry.setIndex(cpu&&grip<0?plain:rev)
  mesh.userData.flip(1)
  group.add(mesh)
 }
 const skin=(hand.baseGeom||hand.skin.geometry).clone(),{position,normal,skinIndex,skinWeight}=skin.attributes
 const p=V(),n=V(),pt=V(),nt=V(),tmp=V()
 for(let i=0;i<position.count;i++){
  p.fromBufferAttribute(position,i);n.fromBufferAttribute(normal,i)
  pt.set(0,0,0);nt.set(0,0,0)
  for(let k=0;k<4;k++){
   const w=skinWeight.getComponent(i,k)
   if(!w)continue
   const m=bind[skinIndex.getComponent(i,k)]
   pt.addScaledVector(tmp.copy(p).applyMatrix4(m),w)
   nt.addScaledVector(tmp.copy(n).transformDirection(m),w)
  }
  nt.normalize();position.setXYZ(i,pt.x,pt.y,pt.z);normal.setXYZ(i,nt.x,nt.y,nt.z)
 }
 skin.computeBoundingSphere();skin.computeBoundingBox()
 insert(skin,hand.skin.material)
 hand.nails.forEach((n,i)=>{
  const a=hand.spec[i],g=n.geometry.clone()
  const m=M().makeRotationFromQuaternion(new T.Quaternion().fromArray(a.q)).setPosition(V().fromArray(a.o).multiplyScalar(.001))
  g.applyMatrix4(bind[a.k].clone().multiply(m));insert(g,n.material)
 })
 return group
}
export function supportPose(group,side,id,grip,facing,progress){
 const [x,z]=pads[side][id][(grip<0?2:0)+Number(facing)]
 const turn=id===0&&!facing&&((side==='R')===(grip===1))?-12*grip:0
 group.rotation.z=(facing?Math.PI:0)+rad(turn)
 const away=(1-progress)**2
 group.position.set((x-20*grip*(facing?-1:1)*away)/1000,0,(z-12*away)/1000)
 group.scale.x=grip
 if(group.userData.grip!==grip){
  group.userData.grip=grip
  for(const mesh of group.children)mesh.userData.flip(grip)
 }
}

// Training coat is reversible and linked to its original artwork. It is the
// only material removed when it is present, even after repeated rubbing.
export function trainingCoat(sheet,old,loss){
 const layer=sheet(),c=layer.getContext('2d')
 const base=old?.drillFilm?old.drillBase:old
 if(base)c.drawImage(base,0,0)
 const film=loss?old.drillFilm.map((v,i)=>v-loss[i]):new Uint8Array(COUNT).fill(120)
 const tint=sheet();tint.width=256;tint.height=448
 const mask=tint.getContext('2d'),pixels=mask.createImageData(256,448)
 for(let i=0;i<COUNT;i++){
  const n=4*i,rgba=pixels.data
  rgba[n]=102;rgba[n+1]=162;rgba[n+2]=170;rgba[n+3]=Math.round(255*film[i]/120)
 }
 mask.putImageData(pixels,0,0);c.drawImage(tint,0,0,512,896);tint.width=0
 layer.heightMap=Uint16Array.from(film,(v,i)=>v+(base?.heightMap?.[i]||0))
 layer.drillBase=base;layer.drillFilm=film
 return layer
}

export function drill(api){
 const $=api.$
 let a=initial(),active=false,group,fraction=0,frameTime=0
 const available=()=>api.enabled()&&api.source()
 const floor=()=>api.nail().layer
 const height=()=>floor()?.drillFilm||floor()?.heightMap
 const block=()=>!api.cap()?'付け爪の指を選びます。':api.nail().parts?.length?'立体パーツを外します。':floor()?.reserve||floor()?.wet||floor()?.optics?.wet?'先にアートを固定して型を外します。':''
 const explain=()=>block()||(!height()?.some(Boolean)?'「練習膜を塗る」で削る層を用意します。':
  !compatible(a)?'先端と回転方向が合いません。方向を切り替えます。':
  !a.grip?'反対の手で指を支えると、回転を開始できます。':
  api.turn()?'正面に戻ると回転できます。':!a.on?'先端と速度を選び「回転開始」を押します。':'爪の上で移動した部分だけ薄くなります。先端・方向の変更は停止してから。')
 function display(){
  $('dToggle').hidden=!available()
  $('dToggle').textContent=active?'電動マシンを閉じる':'電動マシン'
  $('dToggle').setAttribute('aria-expanded',active)
  $('dPanel').hidden=!active
  $('paintKit').classList.toggle('electric',active)
  if(!active)return
  $('dHead').value=a.head;$('dHead').disabled=a.on
  for(const btn of $('dDir').children)btn.disabled=a.on
  api.on('dDir',a.dir===1?0:1);api.on('dSpeed',a.speed-1)
  $('dHold').textContent=a.grip?'支えを外す':(api.grip()>0?'左':'右')+'手で支える'
  $('dHold').setAttribute('aria-pressed',a.grip)
  $('dPower').textContent=a.on?'停止':'回転開始'
  $('dPower').setAttribute('aria-pressed',a.on)
  $('dPower').disabled=!a.on&&(!ready(a)||fraction<1||!!block()||!height()?.some(Boolean)||api.turn())
  $('dFilm').disabled=!!block()||a.on;$('dRemove').disabled=!floor()?.drillFilm||a.on
  $('dNote').textContent=explain()
  $('dHold').disabled=!!block()
 }
 function change(key,value){
  if(!active)return
  if(key==='on'&&value&&($('dPower').disabled||fraction<1))return
  if(key==='grip'&&value&&!a.grip)fraction=0
  a=adjust(a,key,value);display();api.render()
 }
 function close(){
  active=false;a=initial();fraction=frameTime=0
  group?.removeFromParent()
 }
 function sync(){
  if(active&&!available())close()
  if(active&&block()&&a.grip)a=adjust(a,'grip',false)
  if(active&&a.on&&(api.turn()||!!block()||!height()?.some(Boolean)))a=adjust(a,'on',false)
  display()
 }
 $('dToggle').onclick=()=>{
  if(active)close()
  else if(available()){
   active=true;api.prepare()
   if(!group)group=supportHand(api.source(),api.cpu)
  }
  api.sync()
  if(active){
   const box=document.querySelector('aside')
   box.scrollTop+=Math.max(0,$('dToggle').getBoundingClientRect().top-box.getBoundingClientRect().top-6)
  }
 }
 heads.forEach((h,i)=>$('dHead').add(new Option(h.name+'　'+h.width+' mm',i)))
 $('dHead').onchange=()=>change('head',+$('dHead').value)
 api.click('dDir',i=>change('dir',i?-1:1));api.click('dSpeed',i=>change('speed',i+1))
 $('dPower').onclick=()=>change('on',!a.on)
 $('dHold').onclick=()=>change('grip',!a.grip)
 $('dFilm').onclick=()=>{
  if(!active||a.on||block())return
  api.save();api.commit(trainingCoat(api.sheet,floor()))
 }
 $('dRemove').onclick=()=>{
  if(!active||a.on||!floor()?.drillFilm)return
  api.save();api.commit(floor().drillBase)
 }
 function tick(dt,handle){
  if(!active)return false
  if(a.on&&api.turn())change('on',false)
  const prev=fraction
  fraction=a.grip?Math.min(1,fraction+dt*3.8):Math.max(0,fraction-dt*3.8)
  if(fraction>0){
   if(group.parent!==api.target())api.target().add(group)
   supportPose(group,api.side(),api.id(),api.grip(),api.facing(),fraction)
  }else group.removeFromParent()
  if(fraction===1&&prev<1)display()
  if(!a.on)return prev!==fraction
  // Pointer movements still trigger immediate updates. Cap idle animation.
  frameTime+=dt
  if(frameTime<(api.cpu?1/12:1/30))return prev!==fraction
  handle?.userData.spin?.(a,frameTime)
  frameTime=0
  return true
 }
 function trace(str,from,to){
  if(!running(a)||!from||!active||fraction<1||api.turn())return
  if(!str.loss){
   str.loss=new Uint8Array(COUNT)
   const buf=api.sheet();buf.width=256;buf.height=448
   str.ctx=buf.getContext('2d');str.mask=str.ctx.createImageData(256,448)
  }
  if(!grind(a,str,from,to,height()))return
  str.mark=true
  $('film').textContent='最大 −'+str.peak+' µm'
  // Preview only. Committed heights and base are unchanged on cancel.
  abradeLayer(floor(),str)
  const tx=api.solo().material.map,c=tx.image.getContext('2d')
  c.drawImage(str.base,0,0)
  if(floor().drillBase)c.drawImage(floor().drillBase,0,0)
  c.drawImage(str.layer,0,0);tx.needsUpdate=true
 }
 function finish(str){
  if(!str.mark||!active||!running(a)||api.turn())return
  api.save()
  const o=floor()
  api.commit(o.drillFilm?trainingCoat(api.sheet,o,str.loss):finishPass(o,str))
 }
 function reorient(){
  if(!active)return
  a=adjust(a,'on',false);fraction=0
  group?.removeFromParent();display();api.render()
 }
 return {reorient,active:()=>active,head:()=>a.head,area:()=>area(a),sync,close,tick,trace,finish,
  status:inside=>(a.on?(a.dir===1?'正転':'逆転')+' '+['','低','中','高'][a.speed]:'停止')+' ・ '+(inside?'爪の上':'爪の外')+' ・ '+area(a).diameter+' mm',
  stop:()=>{if(active)change('on',false)}}
}
