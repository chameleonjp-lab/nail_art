// Run from the project root with node tests/pose-check.mjs.
// Test the production pose and framing transforms before rasterization.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,Float32BufferAttribute,Matrix4,Mesh,Scene,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {forms,shape} from '../src/forms.mjs'
import {photoRig,compose,styles,renderPlate,pair} from '../src/showcase.js'

async function hand(side){
 const bytes=readFileSync('dist/Salon_'+side+'.glb')
 const n=bytes.readUInt32LE(12)
 const json=JSON.parse(bytes.subarray(20,20+n))
 // Keep the entire rig, nail geometry, weights and skin. Node needs no images.
 for(const m of json.materials)delete m.pbrMetallicRoughness.baseColorTexture
 Buffer.from(JSON.stringify(json).padEnd(n)).copy(bytes,20)
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 const spec=JSON.parse(readFileSync('dist/'+side+'.json'))
 return {side,spec,photo:photoRig(scene,spec,side)}
}
function cap(p,form,length){
 const {v,f}=shape(p,form,length)
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v.flat(),3))
 g.scale(.001,.001,.001);g.setIndex(f.flat())
 return new Mesh(g)
}
// Capture the actual camera and pair offsets inside renderPlate without
// allocating a GPU context or testing a separate copy of the framing math.
const stop=Symbol('geometry only')
const renderer={
 isWebGLRenderer:true,capabilities:{maxSamples:4},
 getRenderTarget(){return null},setRenderTarget(){},
 render(scene,camera){this.camera=camera;throw stop}
}
const api={renderer,scene:new Scene()}
function frame(set,style){
 try{renderPlate(api,set,style)}catch(error){if(error!==stop)throw error}
 const camera=renderer.camera
 return new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
}
// Strict separation of all vertices along one axis proves the entire
// triangle meshes are disjoint. Try oblique axes for flared, angled tips.
const v=new Vector3()
function interval(tip,mat,axis){
 const p=tip.geometry.attributes.position
 let min=Infinity,max=-Infinity
 for(let i=0;i<p.count;i++){
  const x=v.fromBufferAttribute(p,i).applyMatrix4(mat).dot(axis)
  min=Math.min(min,x);max=Math.max(max,x)
 }
 return {min,max}
}
function separated({group,tips},side,label){
 const inv=group.matrixWorld.clone().invert()
 const mats=tips.map(t=>new Matrix4().multiplyMatrices(inv,t.matrixWorld))
 const sign=side==='R'?1:-1
 const spans=new Map()
 for(let j=1;j<tips.length;j++)for(let i=0;i<j;i++){
  let gap=-Infinity
  for(const slope of [0,-.05,.05,-.1,.1,-.2,.2,-.4,.4]){
   const axis=new Vector3(sign,slope,0).normalize()
   if(!spans.has(slope))spans.set(slope,tips.map((t,k)=>interval(t,mats[k],axis)))
   const line=spans.get(slope)
   gap=Math.max(gap,line[j].min-line[i].max)
   if(gap>.00001)break
  }
  assert(gap>0,'No separating axis for nails '+[label,side,i,j,gap])
  stats.nailPairs++
 }
}
const stats={poses:0,frames:0,nailPairs:0,pairedFrames:0,minFrameFraction:1,minHandGapMM:Infinity}
assert.equal(forms.length,20)
assert.equal(styles.length,7)
const hands=await Promise.all(['L','R'].map(hand))
// The end of the thumb continues its bone: no sideways lean, no backward bend.
for(const h of hands){
 const bones=h.photo.skin.skeleton.bones,k=h.spec[0].k,at=i=>bones[i].getWorldPosition(new Vector3())
 h.photo.model.updateMatrixWorld(true)
 const e=h.photo.nails[0].matrixWorld.elements,along=at(k).sub(at(k-1)).normalize()
 const on=i=>along.dot(new Vector3(...e.slice(i,i+3)).normalize())
 const lean=Math.atan2(on(0),on(4))*180/Math.PI,bend=Math.atan2(on(8),on(4))*180/Math.PI
 assert(Math.abs(lean)<2&&bend>2&&bend<12,'Thumb '+[h.side,lean,bend])
}
const prior=globalThis.document
globalThis.document={createElement:()=>({getContext:()=>({})})}
try{
 for(const form of forms.keys())for(const length of [7,40]){
  for(const h of hands)h.designs=h.spec.map(p=>cap(p,form,length))
  for(const style of styles.keys())for(const digit of style===4?[0,1,2,3,4]:[1])for(const turn of [-12,0,12]){
   const label=[form,length,style,digit,turn]
   const poses=hands.map(h=>compose(h,h.designs,style,digit,turn))
   for(const set of pair(style)?[poses]:poses.map(p=>[p])){
    const vp=frame(set,style)
    stats.frames++
    for(const pose of set){
     const h=hands[poses.indexOf(pose)]
     stats.poses++
     // Group rotation cannot change nail separation on one hand.
     if(!turn&&digit===1)separated(pose,h.side,label)
     for(const j of pose.focus){
      const tip=pose.tips[j]
      assert.equal(tip.geometry,h.designs[j].geometry)
      assert.equal(tip.material,h.designs[j].material)
      const projected=new Box3().expandByObject(tip,true).applyMatrix4(vp)
      for(const x of [...projected.min.toArray(),...projected.max.toArray()]){
       assert(Math.abs(x)<1,'Clipped nail '+[label,h.side,j,x])
      }
      const shortest=Math.min(1+projected.min.x,1-projected.max.x,1+projected.min.y,1-projected.max.y)
      stats.minFrameFraction=Math.min(stats.minFrameFraction,shortest*.5)
     }
    }
    if(pair(style)){
     if(style===6)assert.deepEqual(set.map(p=>p.focus.length),[5,5],'All ten nails are framed')
     // Includes both posed skin surfaces, thumbs and natural nails.
     const [top,bottom]=set.map(p=>new Box3().expandByObject(p.group,true))
     const gap=1000*(top.min.y-bottom.max.y)
     assert(gap>0,'Hands overlap on the vertical axis '+[label,gap])
     stats.minHandGapMM=Math.min(stats.minHandGapMM,gap)
     stats.pairedFrames++
    }
   }
  }
  for(const h of hands)for(const tip of h.designs){tip.geometry.dispose();tip.material.dispose()}
 }
}finally{
 if(prior===undefined)delete globalThis.document
 else globalThis.document=prior
}
assert.equal(stats.frames,2400)
assert.equal(stats.nailPairs,5600)
assert.equal(stats.pairedFrames,240)
console.log(stats)
