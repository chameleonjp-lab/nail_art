import assert from 'node:assert/strict'
import {instrument,mountTool,release,demoApplicator} from '../src/instruments.js'
import {specialTool} from '../src/special.js'
import {contact} from '../src/contact.mjs'
import {brushFilm} from '../src/gel.mjs'
let models=0,poses=0,triangles=0,drawCalls=0
const origin={x:.015,y:-.012}
function verify(root){
 root.updateMatrixWorld(true)
 let calls=0,faces=0,tints=false
 root.traverse(node=>{
  assert(node.matrixWorld.elements.every(Number.isFinite))
  if(!node.isMesh)return
  ++calls
  const g=node.geometry
  faces+=(g.index?.count||g.attributes.position.count)/3
  for(const [key,attr] of Object.entries(g.attributes)){
   assert.equal(attr.count,g.attributes.position.count)
   assert(attr.array.every(Number.isFinite),key)
  }
  if(node.material.vertexColors){
   assert(g.attributes.color.array.every(v=>v>=0))
   if(new Set(g.attributes.color.array).size>12)tints=true
  }
 })
 assert(tints)
 assert(faces<8000&&calls<=16,[calls,faces].join(' / '))
 triangles=Math.max(triangles,faces);drawCalls=Math.max(drawCalls,calls);poses++
}
function unload(root){
 let n=0,m=0
 root.traverse(obj=>{
  if(!obj.isMesh)return
  n+=2
  for(const asset of [obj.geometry,obj.material])asset.addEventListener('dispose',()=>m++)
 })
 release(root);assert.equal(n,m);models++
}
for(let i=0;i<9;i++){
 const root=instrument(i)
 for(const width of [.15,1.3,6])for(const side of [-1,1])for(const angle of [10,35,90]){
  const foot=contact(i,width,brushFilm(.85,angle,20,7.5,1,5))
  mountTool(root,origin,foot,side,angle,'#fc1244')
  const tip=root.children[1].geometry.attributes.position
  for(let k=0;k<tip.count;k++)assert(tip.getZ(k)>=-1e-6)
  for(let k=0;k<32;k++){
   const x=tip.getX(k),y=tip.getY(k)
   assert(Math.abs((x/foot.rx)**2+(y/foot.ry)**2-1)<1e-5)
   assert.equal(tip.getZ(k),0)
  }
  verify(root)
 }
 unload(root)
}
for(let i=1;i<=3;i++){
 const demo=demoApplicator(i,'#eed0de')
 if(i===1)demo.userData.bristles.scale.x=1.4
 verify(demo);unload(demo)
}
for(const t of ['magnet','spray','stamp','reverse','stencil','sticker','foil']){
 for(const shape of t==='magnet'?['round','bar','horseshoe']:['']){
  const root=specialTool(t,shape)
  for(const side of [-1,1])for(const angle of [0,96,217]){
   mountTool(root,origin,{rx:1,ry:1},side,35,'#ffe2cc')
   root.userData.align(angle,4,side)
   verify(root)
  }
  unload(root)
 }
}
console.log({models,poses,maxTriangles:triangles,maxMeshes:drawCalls})
