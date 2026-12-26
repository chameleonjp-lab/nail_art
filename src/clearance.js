// Coordinates in metres. Enclose each individual mesh in its own oriented box.
// Separation on any axis is enough to rule out a collision. The gaps in a
// single mesh (e.g. a ring) remain reserved, like its touch handle.
import {Box3,Vector3,Matrix4,Matrix3,Triangle} from 'three'
import {OBB} from 'three/addons/math/OBB.js'
const vec=()=>new Vector3()
export function boxes(item,world){
 item.updateMatrixWorld(true)
 return item.children.map(m=>{
  const g=m.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  const t=world.clone().multiply(item.matrix).multiply(m.matrix)
  const center=g.boundingBox.getCenter(vec()).applyMatrix4(t)
  const half=g.boundingBox.getSize(vec()).multiply(vec().setFromMatrixScale(t)).multiplyScalar(.5)
  const rotation=new Matrix3().setFromMatrix4(new Matrix4().extractRotation(t))
  return new OBB(center,half,rotation)
 })
}
export function overlaps(a,b){
 return a.some(p=>b.some(q=>p.intersectsOBB(q,1e-8)))
}
export function touchesNail(box,mesh){
 const geo=mesh.geometry
 if(!geo.boundingBox)geo.computeBoundingBox()
 const world=mesh.matrixWorld
 if(!box.intersectsBox3(geo.boundingBox.clone().applyMatrix4(world)))return false
 const inv=new Matrix4().setFromMatrix3(box.rotation).setPosition(box.center).invert().multiply(world)
 const bounds=new Box3(box.halfSize.clone().negate(),box.halfSize)
 const p=geo.attributes.position,idx=geo.index
 const tri=new Triangle(),v=[tri.a,tri.b,tri.c]
 for(let i=0;i<(idx?.count??p.count);i+=3){
  for(let j=0;j<3;j++)v[j].fromBufferAttribute(p,idx?idx.getX(i+j):i+j).applyMatrix4(inv)
  if(bounds.intersectsTriangle(tri))return true
 }
 return false
}
export function fingertip(spec,world){
 const {W,L}=spec
 const center=new Vector3(0,L*.00043,-W*.00054).applyMatrix4(world)
 const axes=new Matrix3().setFromMatrix4(new Matrix4().extractRotation(world))
 // Restrict the estimate to the central pad below the nail.
 return new OBB(center,new Vector3(W*.00054,L*.00049,W*.00038),axes)
}
