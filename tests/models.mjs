// Build this test with the same Three.js and esbuild as the studio.
import assert from 'node:assert/strict'
import * as T from 'three'
import {shape} from '../src/forms.mjs'
import {contact} from '../src/contact.mjs'
import {brushFilm} from '../src/gel.mjs'
import {instrument,mountTool,release} from '../src/instruments.js'
import {types,defaults,colorFor,decorateNail,seat,swatch} from '../src/jewels.js'
import R from '../dist/R.json' with {type:'json'}
import L from '../dist/L.json' with {type:'json'}
let poses=0,checks=0,ornaments=0
const V=(...a)=>new T.Vector3(...a)
for(let t=0;t<9;t++){
 const device=instrument(t)
 for(let angle of [10,35,90])for(let pressure of [0,.44,1])for(let mm of [.15,2.6,6]){
   const film=brushFilm(pressure,angle,10,7.5,.9,1)
   const foot=contact(t,mm,film,t>=7?'rub':'draw',mm)
   let right
   for(let sign of [1,-1]){
    mountTool(device,V(.014,.011,.01),foot,sign,angle,'#df3955')
    device.updateMatrixWorld(true)
    assert.ok(device.visible&&device.position.x===.014)
    const pos=device.children[1].geometry.attributes.position
    let xs=[],ys=[]
    for(let i=0;i<32;i++){xs.push(pos.getX(i));ys.push(pos.getY(i))}
    assert.ok(Math.abs(Math.max(...xs)-Math.min(...xs)-foot.diameter)<.00001)
    assert.ok(Math.abs(Math.max(...ys)-Math.min(...ys)-2*foot.ry)<.00001)
    const shaft=device.children[0].localToWorld(V(0,1,0))
    if(sign===1)right=shaft
    else {assert.ok(Math.abs(right.x+shaft.x-.028)<1e-7);assert.ok(Math.abs(right.y-shaft.y)<1e-7)}
    poses++
   }
 }
 release(device)
}
assert.equal(types.length,18)
for(const p of [...L,...R])for(const E of [7,40]){
 const {v,uv,f}=shape(p,E===7?5:6,E)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.scale(.001,.001,.001)
 g.setIndex(f.flat());g.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2));g.computeVertexNormals()
 const nail=new T.Mesh(g,new T.MeshBasicMaterial())
 const parts=types.map((type,kind)=>({kind,size:defaults[kind],angle:0,color:colorFor(kind),u:.5,v:.5}))
 decorateNail(nail,parts)
 assert.equal(nail.children.length,18)
 for(const [k,obj] of nail.children.entries()){
   const part=parts[k]
   assert.equal(obj.userData.index,k);assert.ok(obj.children.length>0)
   assert.match(swatch(k,part.color),/<svg/)
   for(const mesh of obj.children){
    assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite))
    assert.ok(mesh.geometry.attributes.normal.array.every(Number.isFinite))
   }
   for(const [u,v,size,angle] of [[.02,.06,.5,-180],[.82,.23,2.1,45],[.52,.95,7,180]]){
     assert.ok(seat(obj,g,{...part,u,v,size,angle}))
     obj.updateMatrixWorld(true);assert.ok(obj.matrixWorld.elements.every(Number.isFinite))
     assert.ok(Math.abs(obj.quaternion.length()-1)<1e-6)
     assert.ok(Math.abs(obj.scale.x-size*.001)<1e-7)
     checks++
   }
   ornaments++
 }
 decorateNail(nail,[]);assert.equal(nail.children.length,0);release(nail)
}
console.log({poses,ornaments,checks})
