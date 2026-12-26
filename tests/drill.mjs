import {validateContact,stats} from './drill-contact.mjs'
// Bundle alongside tests/models.mjs. Read the original geometry, joints and
// weights from each GLB. Omit its images only (Node has no image loader).
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createCanvas} from '@napi-rs/canvas'
import {COUNT,mapping} from '../src/contact.mjs'
import {shape} from '../src/forms.mjs'
import {mountTool,release} from '../src/instruments.js'
import {heads,initial,adjust,ready,running,compatible,area,handpiece,grind,finishPass,trainingCoat,supportHand,supportPose} from '../src/drill.js'

async function hand(side){
 const data=readFileSync('dist/Salon_'+side+'.glb'),n=data.readUInt32LE(12)
 const json=JSON.parse(data.subarray(20,20+n))
 json.materials.forEach(m=>delete m.pbrMetallicRoughness.baseColorTexture)
 const gl=new GLTFLoader()
 // Parse the original binary form to preserve the buffer binding.
 const desc=Buffer.from(JSON.stringify(json).padEnd(n))
 const bin=Buffer.from(data);desc.copy(bin,20)
 const {scene}=await gl.parseAsync(bin.buffer.slice(bin.byteOffset,bin.byteOffset+bin.length),'')
 const skin=scene.getObjectByName(side+'_Skin'),spec=JSON.parse(readFileSync('dist/'+side+'.json'))
 const nails=spec.map(x=>scene.getObjectByName(side+'_Nail_'+x.name))
 scene.updateMatrixWorld(true)
 return {skin,spec,nails,side}
}
const R=await hand('R'),L=await hand('L'),V=()=>new T.Vector3()
const group=supportHand(R)
let supportFits=0,largestContactGap=0,deepest=0,angleCases=0,cutCases=0
assert.equal(group.children.length,6)
for(const m of group.children){
 assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
 assert.ok(m.geometry.attributes.normal.array.every(Number.isFinite))
}
const source=group.children[0].geometry.attributes
const neutral=source.position.array.slice()
const xyz=V(),delta=V(),near=V()
function assess(hand,id,grip,facing){
 const p=hand.spec[id],attr=hand.skin.geometry.attributes
 const normal=new T.Quaternion().fromArray(p.q).invert(),o=V().fromArray(p.o)
 const cells=new Map(),address=(x,y,z)=>x+500*y+250000*z
 for(let i=0;i<attr.position.count;i++){
  const k=attr.skinIndex.getX(i)
  if(k<p.k-2||k>p.k)continue
  const pt=V().fromBufferAttribute(attr.position,i).multiplyScalar(1000).sub(o).applyQuaternion(normal)
  const dir=V().fromBufferAttribute(attr.normal,i).applyQuaternion(normal)
  const cell=address(Math.floor(pt.x/2),Math.floor(pt.y/2),Math.floor(pt.z/2))
  if(!cells.has(cell))cells.set(cell,[])
  cells.get(cell).push({pt,dir})
 }
 for(const t of [.4,.72,.89,.96,1]){
  supportPose(group,hand.side,id,grip,facing,t,hand);group.updateMatrixWorld(true)
  validateContact(hand,id,group,t===1,[hand.side,id,grip,facing,t])
 }
 const minD=[100,100],minN=[100,100]
 for(let i=0;i<source.position.count;i++){
  const k=source.skinIndex.getX(i)
  if(k!==11&&k!==15)continue
  xyz.fromBufferAttribute(source.position,i).applyMatrix4(group.matrixWorld).multiplyScalar(1000)
  let closest=4,depth=2
  const cx=Math.floor(xyz.x/2),cy=Math.floor(xyz.y/2),cz=Math.floor(xyz.z/2)
  for(let x=cx-1;x<=cx+1;x++)for(let y=cy-1;y<=cy+1;y++)for(let z=cz-1;z<=cz+1;z++){
   const nodes=cells.get(address(x,y,z));if(!nodes)continue
   for(const {pt,dir} of nodes){
    const d2=xyz.distanceToSquared(pt)
    if(d2<closest){closest=d2;depth=delta.copy(xyz).sub(pt).dot(dir)}
   }
  }
  const index=k===11?0:1
  minD[index]=Math.min(minD[index],Math.sqrt(closest));minN[index]=Math.min(minN[index],depth)
 }
 largestContactGap=Math.max(largestContactGap,...minD);deepest=Math.min(deepest,...minN)
 assert.ok(Math.max(...minD)<.55&&Math.min(...minN)>-.23,JSON.stringify([hand.side,id,grip,facing,minD,minN]))
 const origin=group.position.clone()
 supportPose(group,hand.side,id,grip,facing,0,hand)
 assert.deepEqual(source.position.array,neutral,'Skin stayed compressed after release')
 assert.ok(group.position.distanceTo(origin)>.02)
 assert.ok((group.position.x-origin.x)*grip*(facing?-1:1)<0)
 supportFits++
}
for(const hand of [R,L])for(let id=0;id<5;id++)for(const grip of [1,-1])for(const facing of [false,true])assess(hand,id,grip,facing)
const sheet=()=>createCanvas(512,896)
const base=sheet();base.heightMap=new Uint16Array(COUNT).fill(42)
const coat=trainingCoat(sheet,base)
assert.ok(coat.heightMap.every(v=>v===162))
const {v,f,uv}=shape(R.spec[1],0,13)
const map=mapping(v.flat().map(x=>x*.001),uv.flat(),f.flat(),new T.Matrix4().elements)
const empty=()=>({map,loss:new Uint8Array(COUNT),mask:{data:new Uint8Array(COUNT*4)},layer:sheet()})
const from=[-2,9],to=[2,9],prior=coat.drillFilm
for(let head=0;head<heads.length;head++)for(const dir of [-1,1]){
 let a=adjust(adjust(initial(),'head',head),'dir',dir)
 const match=heads[head].dir===0||heads[head].dir===dir
 assert.equal(compatible(a),match);assert.equal(running(adjust(a,'on',true)),false)
 assert.equal(grind(a,empty(),from,to,prior),false)
 a=adjust(a,'grip',true);assert.equal(ready(a),match)
 a=adjust(a,'on',true);assert.equal(running(a),match)
 if(!match){assert.equal(grind(a,empty(),from,to,prior),false);continue}
 assert.equal(adjust(a,'dir',-dir),a);assert.equal(adjust(a,'head',(head+1)%4),a)
 assert.equal(adjust(a,'grip',false).on,false)
 const device=handpiece(head)
 let triangles=0,draws=0
 device.traverse(m=>{
  if(!m.isMesh)return
  draws++;triangles+=m.geometry.index.count/3
  for(const key of ['position','normal','color'])assert.ok(m.geometry.attributes[key].array.every(Number.isFinite))
 })
 assert.ok(draws<=16&&triangles<20000,'Excessive rotary geometry')
 const tip=device.getObjectByName(head?'Fluted head':'Abrasive sleeve').geometry.attributes.position
 let radius=0,firstY=Infinity
 for(let i=0;i<tip.count;i++){
  radius=Math.max(radius,Math.hypot(tip.getX(i),tip.getZ(i)))
  firstY=Math.min(firstY,tip.getY(i))
 }
 assert.ok(Math.abs(radius*2-heads[head].width)<.004)
 assert.equal(firstY,0)

 for(const sign of [1,-1]){
  mountTool(device,new T.Vector3(.01,0,0),area(a),sign,35,'#ffeeee')
  const rotor=device.children[0].children[0],angle=rotor.rotation.y
  device.userData.spin(a,.01);device.updateMatrixWorld(true)
  assert.ok((rotor.rotation.y-angle)*dir>0)
  const shaft=device.children[0].localToWorld(near.set(0,7,0))
  assert.ok((shaft.x-.01)*sign>0&&shaft.y<0)
  assert.equal(area(a).diameter,heads[head].width)
  angleCases++
 }
 release(device)
 let last=0
 for(const speed of [1,2,3]){
  const state=adjust(a,'speed',speed),str=empty()
  for(const [u,v] of [[from,from],[null,to],[[20,20],[20,21]],[[NaN,2],to]])assert.equal(grind(state,str,u,v,prior),false)
  assert.ok(!str.loss.some(Boolean))
  assert.equal(grind(state,str,from,to,prior),true)
  assert.equal(grind(state,str,from,to,prior),false)
  const r=area(a).rx
  for(let i=0;i<COUNT;i++)if(str.loss[i]){
   const x=Math.max(0,Math.abs(map.x[i])-2),y=map.y[i]-9
   assert.ok(x*x+y*y<=r*r+1e-7)
  }
  const max=str.loss.reduce((a,b)=>Math.max(a,b),0)
  assert.ok(max>last);last=max
  const next=trainingCoat(sheet,coat,str.loss)
  assert.equal(next.drillBase,base)
  assert.ok(next.heightMap.every((v,i)=>v===162-str.loss[i]&&v>=42))
  assert.ok(coat.heightMap.every(v=>v===162))
  const normal=empty()
  grind(state,normal,from,to,base.heightMap)
  const altered=finishPass(base,normal)
  assert.ok(base.heightMap.every(v=>v===42))
  assert.ok(altered.heightMap.every(v=>v<=42));assert.ok(altered.heightMap.some(v=>v<42))
  cutCases++
 }
}
for(const bad of [NaN,Infinity,-1,1.5,8])assert.equal(ready({...initial(),on:true,grip:true,head:bad}),false)
console.log({stats,supportFits,largestContactGap,deepest,angleCases,cutCases})
