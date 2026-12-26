import * as T from 'three'
import {clone as cloneRig} from 'three/addons/utils/SkeletonUtils.js'
import {softwareRenderer} from './cpu.js'

export const styles=['指先をそろえる','軽く曲げる','扇形に開く','横からの艶','一本に寄る','両手で魅せる','10本すべて見せる']
// These poses hold both hands, the left one above.
export const pair=style=>style>4
const tones=[['#fffcf6','#e7d6c9'],['#fff1ef','#cf9b9f'],['#f3effa','#a9b1cb'],['#53414e','#201920']]
const rad=Math.PI/180
const point=()=>new T.Vector3()
const width=1200,height=1500
const $=id=>document.getElementById(id)
const surface=(w=width,h=height)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}

// The rig owns its own joint transforms. Geometry, textures, optical shaders
// and fitted ornaments stay identical to the workbench, even for relief art.
export function photoRig(root,spec,side){
 const model=cloneRig(root),skin=model.getObjectByName(side+'_Skin')
 model.visible=true
 skin.frustumCulled=false
 const nails=spec.map(p=>model.getObjectByName(side+'_Nail_'+p.name))
 return {model,nails,skin,side}
}
function copyPart(original){
 const n=original.isMesh?new T.Mesh(original.geometry,original.material):new T.Group()
 n.position.copy(original.position);n.quaternion.copy(original.quaternion);n.scale.copy(original.scale)
 for(const child of original.children)if(!child.userData.w&&child.visible)n.add(copyPart(child))
 return n
}
export function compose(h,designs,style,id,rotation=0){
 const {skin,model,nails,side}=h.photo
 const sign=side==='R'?1:-1
 const group=new T.Group()
 group.add(model)
 const tips=nails.map((n,j)=>{
  n.clear()
  if(!designs[j])return n
  const finish=copyPart(designs[j])
  n.add(finish)
  return finish
 })
 const long=Math.max(...tips.map(t=>{const g=t.geometry;if(!g.boundingBox)g.computeBoundingBox();return g.boundingBox.max.y}))
 const deep=style===1
 const curl=deep?(long>.04?.71:1):1
 const angles=[
  [5,9,11,14],[60,66,71,78],[8,11,13,18],[20,27,34,41],[9,12,17,21],[11,14,18,23],[8,11,13,18]
 ][style]
 const spread=[[-3,-1,1,4],[1,0,1,3],[8,2,-3,-9],[5,0,-4,-8],[6,1,-4,-9],[-2,-1,1,3],[7,2,-3,-8]][style]
 // The thumb faces another way than the fingers, so it bends about its own nail.
 const hinge=point().set(1,0,0).applyQuaternion(new T.Quaternion(...h.spec[0].q))
 for(let j=0;j<5;j++){
  const joint=h.spec[j].k
  const bones=skin.skeleton.bones
  for(let d=0;d<3;d++){
   const b=bones[joint-2+d],a=(j===0?(deep?21:6):angles[j-1])*rad*curl
   b.quaternion.identity()
   if(!d)b.rotateZ((j===0?[-3,0,4,0,0,9,2][style]:spread[j-1])*sign*rad)
   b.rotateX(-a*[.27,.47,.26][d])
   if(j===0){b.rotateY(a*(deep?.28:-.5)*sign);if(d)b.rotateOnAxis(hinge,-[0,5,9][d]*rad)}
  }
 }
 const rot=[[16,-5,29],[42*curl+8,12,-16],[21,6,-19],[37,-46,34],[0,0,18],[19,-7,sign===1?17:163],[17,-4,sign===1?-14:194]][style]
 group.rotation.set(rot[0]*rad,sign*rot[1]*rad,sign*rot[2]*rad,'ZYX')
 if(style===4){
  group.quaternion.identity();group.updateMatrixWorld(true)
  group.quaternion.copy(nails[id].getWorldQuaternion(new T.Quaternion()).invert())
  group.rotateOnWorldAxis(point().set(0,1,0),sign*.15)
  group.rotateOnWorldAxis(point().set(0,0,1),sign*.36)
 }
 if(rotation)group.rotateOnWorldAxis(point().set(0,1,0),rotation*rad)
 group.updateMatrixWorld(true)
 const focus=style===4?[id]:style<3||style===6?[0,1,2,3,4]:[1,2,3,4]
 const bounds=new T.Box3()
 for(const j of focus)bounds.expandByObject(tips[j],true)
 return {group,bounds,focus,tips}
}
function mount(set,style){
 const box=new T.Box3()
 for(const {group,bounds} of set){
  const span=bounds.getSize(point()),offset=bounds.getCenter(point()).negate()
  if(pair(style)){
   const sign=set[0].group===group?-1:1
   offset.x+=sign*(style===5?.009:0)
   offset.y-=sign*(span.y/2+.004)
  }
  group.position.copy(offset)
  group.updateMatrixWorld(true)
  box.union(bounds.clone().translate(offset))
 }
 const sz=box.getSize(point()),ratio=width/height
 const d=Math.max(sz.y,sz.x/ratio,style===4?.035:.045)*(style===4?1.46:1.19)
 const center=box.getCenter(point())
 const camera=new T.OrthographicCamera(-d*ratio/2,d*ratio/2,d/2,-d/2,.01,6)
 camera.position.copy(center);camera.position.z=2
 camera.position.y-=Math.max(0,d-sz.y)*(style===4?.05:pair(style)?0:.22)
 camera.updateMatrixWorld()
 return camera
}
export function renderPlate(api,set,style,scale=1){
 const width=1200*scale,height=1500*scale
 const camera=mount(set,style),scene=new T.Scene(),renderer=api.renderer
 scene.environment=api.scene.environment;scene.environmentIntensity=api.scene.environmentIntensity
 for(const n of api.scene.children)if(n.isLight)scene.add(n.clone())
 for(const {group} of set)scene.add(group)
 scene.updateMatrixWorld(true)
 const frame=surface(width,height),ctx=frame.getContext('2d')
 if(renderer.isWebGLRenderer){
  const old=renderer.getRenderTarget()
  const target=new T.WebGLRenderTarget(width,height,{colorSpace:T.SRGBColorSpace,samples:Math.min(renderer.capabilities.maxSamples,4)})
  try{
   renderer.setRenderTarget(target);renderer.render(scene,camera)
   const buf=new Uint8Array(width*height*4),image=ctx.createImageData(width,height)
   renderer.readRenderTargetPixels(target,0,0,width,height,buf)
   for(let i=0;i<height;i++)image.data.set(buf.subarray(i*width*4,(i+1)*width*4),(height-i-1)*width*4)
   if(!image.data.some((v,i)=>i%4===3&&v>128))throw Error('empty frame')
   ctx.putImageData(image,0,0)
  }finally{renderer.setRenderTarget(old);target.dispose()}
 }else{
  const cpu=softwareRenderer(true);cpu.setSize(width,height);cpu.render(scene,camera)
  ctx.drawImage(cpu.domElement,0,0)
  cpu.domElement.width=0
 }
 return {frame,camera}
}
// A small picture on the rose backdrop for the list of works.
export function thumbnail(api,h,designs,scale=.3){
 const {frame}=renderPlate(api,[compose(h,designs,0,1)],0,scale)
 const canvas=surface(frame.width,frame.height),c=canvas.getContext('2d')
 const g=c.createLinearGradient(0,0,canvas.width*.88,canvas.height)
 g.addColorStop(0,tones[1][0]);g.addColorStop(1,'#e6c3c2')
 c.fillStyle=g;c.fillRect(0,0,canvas.width,canvas.height);c.drawImage(frame,0,0);frame.width=0
 return canvas
}
export function showcase(api){
 const dialog=$('shoot'),preview=$('photograph'),msg=$('shotStatus')
 let source=api,name='Nail-Studio',
 style=0,tone=0,side='R',digit=1,turn=0,seq=0,plate=null,url=null,shot=null
 function group(id,labels,handler){
  const row=$(id)
  labels.forEach((label,i)=>{
   const b=document.createElement('button');b.textContent=label;b.onclick=()=>handler(i)
   if(id==='tones')b.style.setProperty('--tint',tones[i][1])
   row.append(b)
  })
  return active=>[...row.children].forEach((b,i)=>{const was=b.getAttribute('aria-pressed')==='true';b.setAttribute('aria-pressed',i===active);if(i===active&&!was&&row.scrollWidth>row.clientWidth+2)row.scrollLeft=b.offsetLeft-row.offsetLeft-40})
 }
 const setPose=group('frames',styles,i=>{style=i;update()})
 const setTint=group('tones',['絹白','ローズ','藤色','墨色'],i=>{tone=i;finish()})
 const setSide=group('shotSide',['右手','左手'],i=>{side=i?'L':'R';update()})
 const setDigit=group('shotFinger',api.names,i=>{digit=i;update()})
 const setAngle=group('shotAngle',['左に傾ける','正面','右に傾ける'],i=>{turn=(i-1)*12;update()})
 function release(){
  if(url)URL.revokeObjectURL(url)
  url=shot=null;$('shareShot').hidden=true;preview.removeAttribute('src');$('saveShot').removeAttribute('href')
 }
 function clearPlate(){
  if(plate)plate.width=0
  plate=null
 }
 function finish(){
  setTint(tone)
  if(!plate)return
  const canvas=surface(),c=canvas.getContext('2d'),id=++seq
  const g=c.createLinearGradient(0,0,width*.88,height)
  g.addColorStop(0,tones[tone][0]);g.addColorStop(1,tones[tone][1])
  c.fillStyle=g;c.fillRect(0,0,width,height)
  c.shadowOffsetX=14;c.shadowOffsetY=24;c.shadowBlur=40;c.shadowColor='#42182b30'
  c.drawImage(plate,0,0)
  $('saveShot').removeAttribute('href')
  canvas.toBlob(b=>{
   canvas.width=0
   if(id!==seq||!dialog.open)return
   if(!b){msg.textContent='画像を保存できませんでした。';return}
   release();shot=b;url=URL.createObjectURL(b);preview.src=url
   $('saveShot').href=url;$('saveShot').download=name+'-'+styles[style]+'.png'
   $('shareShot').hidden=!sharable()
   msg.textContent='1,200 × 1,500　画像の長押しでも保存できます。'
  },'image/png')
 }
 async function update(){
  const id=++seq
  setPose(style);setSide(side==='R'?0:1);setDigit(digit);setAngle(1+turn/12);setTint(tone)
  $('shotFinger').hidden=style!==4;$('shotSide').hidden=pair(style)
  msg.textContent='撮影中…';clearPlate();release()
  try{
   const hands=await Promise.all((pair(style)?['L','R']:[side]).map(api.load))
   await new Promise(r=>requestAnimationFrame(r))
   if(id!==seq||!dialog.open)return
   const set=hands.map(h=>compose(h,source.designs(h),style,digit,turn))
   plate=renderPlate(api,set,style).frame
   finish()
  }catch(e){if(id===seq)msg.textContent='撮影できませんでした。ほかのポーズを選んでください。';console.error(e)}
 }
 // On a phone the share sheet can put the picture straight into the photo library.
 const file=()=>new File([shot],$('saveShot').download,{type:'image/png'})
 function sharable(){
  try{return matchMedia('(any-pointer: coarse)').matches&&!!navigator.canShare?.({files:[file()]})}catch{return false}
 }
 $('shareShot').onclick=()=>navigator.share({files:[file()]}).catch(e=>{if(e.name!=='AbortError')msg.textContent='共有できませんでした。「写真を保存」を使ってください。'})
 // A saved work can be photographed from the list with its own set of nails.
 function open(from,title){
  if(dialog.open)return
  source=from;name=(title||'Nail-Studio').replace(/[\\/:*?"<>|\s]+/g,'_')
  const current=from.current()
  digit=current.digit;side=current.side
  dialog.showModal();update()
 }
 $('saveShot').addEventListener('click',()=>{msg.textContent='写真を書き出しました。端末の「ダウンロード」か「ファイル」を見てください。'})
 $('openShoot').onclick=()=>{if(api.ready())open(api,api.title())}
 $('endShoot').onclick=()=>dialog.close()
 dialog.onclose=()=>{++seq;clearPlate();release();if(source!==api)source.close();source=api;api.resume()}
 return open
}
