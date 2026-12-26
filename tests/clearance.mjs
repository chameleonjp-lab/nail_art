import assert from 'node:assert/strict'
import * as T from 'three'
import {collision,decorateNail,types} from '../src/jewels.js'
import {shape} from '../src/forms.mjs'
import {boxes,overlaps} from '../src/clearance.js'
import R from '../dist/R.json' with {type:'json'}
import L from '../dist/L.json' with {type:'json'}
function build(spec,j,mm){
 const nails=spec.map(p=>{
  const {v,uv,f}=shape(p,j,mm,true),g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.scale(.001,.001,.001)
  g.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2));g.setIndex(f.flat());g.computeVertexNormals()
  const n=new T.Mesh(g)
  n.position.fromArray(p.o).multiplyScalar(.001);n.quaternion.fromArray(p.q)
  n.updateMatrixWorld();return n
 })
 return {nails,spec,caps:[]}
}
const part={u:.5,v:.5,size:2,kind:3,color:'#ff5588',angle:0}
let checks=0
for(const spec of [R,L])for(const j of [0,9,16,17,19]){
 const hand=build(spec,j,40)
 for(const [i,n] of hand.nails.entries()){
  const clash=p=>collision(n.geometry,p,n,hand,i)
  for(let k=0;k<types.length;k++){
   const z={...part,kind:k}
   assert(!clash([z]),[i,j,k])
   assert(clash([z,z]))
   checks+=2
  }
  assert(clash([{...part,u:NaN}]))
  assert(clash([{...part,size:-1}]))
 }
}
const h=build(R,0,13),n=h.nails[1],other=h.nails[2]
const clash=p=>collision(n.geometry,p,n,h,1)
assert(!clash([part,{...part,v:.587}]))
assert(clash([part,{...part,v:.587,angle:45}]),'rotated corner')
other.position.copy(n.position);other.quaternion.copy(n.quaternion)
other.position.add(new T.Vector3(0,0,.00027).applyQuaternion(n.quaternion))
assert(clash([part]).includes('ほかの指'))
other.position.add(new T.Vector3(0,0,-.00064).applyQuaternion(n.quaternion))
assert(!clash([part]))
decorateNail(other,[{...part,kind:0,size:3}])
assert(clash([part]).includes('ほかの指'))
other.position.add(new T.Vector3(0,0,-.005).applyQuaternion(n.quaternion))
assert(!clash([part]))
console.log('Ornaments',checks,'positive / overlapping placements, invalid input, rotated corner and neighbouring nails / ornaments')
