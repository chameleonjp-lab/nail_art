// The customer's selected digit stays in its rest pose in the drill view.
// Fit in nail coordinates (mm). All clearances and compression are visual.
import {Vector3,Triangle,Quaternion} from 'three'
const v=()=>new Vector3(),key=(x,y,z)=>x+y*128+z*16384,bin=x=>Math.floor(x/2)
function contactGrid(hand,id){
 const g=hand.parts?.[id]||hand.baseGeom||hand.skin.geometry
 const {position,skinIndex}=g.attributes,index=g.index.array,spec=hand.spec[id]
 const origin=v().fromArray(spec.o),q=new Quaternion().fromArray(spec.q).invert()
 const grid=new Map(),points=[]
 const at=i=>{
  if(skinIndex.getX(i)!==spec.k)return null
  return points[i]??=v().fromBufferAttribute(position,i).multiplyScalar(1000).sub(origin).applyQuaternion(q)
 }
 for(let i=0;i<index.length;i+=3){
  const a=at(index[i]),b=at(index[i+1]),c=at(index[i+2])
  if(!a||!b||!c)continue
  const tri=new Triangle(a,b,c)
  tri.normal=tri.getNormal(v())
  if(tri.normal.lengthSq()<.99)continue
  const lo=a.clone().min(b).min(c),hi=a.clone().max(b).max(c)
  for(let x=bin(lo.x);x<=bin(hi.x);x++)for(let y=bin(lo.y);y<=bin(hi.y);y++)for(let z=bin(lo.z);z<=bin(hi.z);z++){
   const k=key(x,y,z)
   let bucket=grid.get(k)
   if(!bucket){bucket=[];grid.set(k,bucket)}
   bucket.push(tri)
  }
 }
 return grid
}
function compute(group,customer,id,shift){
 const {position,normal,color,skinIndex}=group.children[0].geometry.attributes
 const grid=contactGrid(customer,id),inv=group.matrix.clone().invert()
 const pt=v(),closest=v(),step=v(),entries=[],contacts=[0,0]
 for(let i=0;i<position.count;i++){
  const bone=skinIndex.getX(i)
  if(bone!==11&&bone!==15)continue
  pt.fromBufferAttribute(position,i).applyMatrix4(group.matrix).multiplyScalar(1000).add(shift)
  const bx=bin(pt.x),by=bin(pt.y),bz=bin(pt.z)
  let best=1.4*1.4,face=null,gap=Infinity
  for(let x=bx-1;x<=bx+1;x++)for(let y=by-1;y<=by+1;y++)for(let z=bz-1;z<=bz+1;z++){
   const bucket=grid.get(key(x,y,z))
   if(!bucket)continue
   for(const tri of bucket){
    tri.closestPointToPoint(pt,closest)
    const d=pt.distanceToSquared(closest)
    if(d>=best)continue
    best=d;face=tri
    gap=Math.sqrt(d)*Math.sign(step.subVectors(pt,closest).dot(tri.normal))
   }
  }
  if(!face)continue
  // Compress into a soft patch instead of holding the contacts at single points.
  const blend=Math.max(0,Math.min(1,(1.35-gap)/1.35)),weight=blend*blend*(3-2*blend)
  const push=Math.max(.064-gap,0)+.018*weight
  if(gap<.064)contacts[bone===11?0:1]++
  const dir=face.normal.clone().transformDirection(inv)
  const n0=v().fromBufferAttribute(normal,i),n1=n0.clone().lerp(dir.clone().negate(),weight*.93).normalize()
  entries.push({i,base:v().fromBufferAttribute(position,i),delta:dir.multiplyScalar(push*.001),
   n0,n1,c:color&&v().fromBufferAttribute(color,i),weight})
 }
 return {entries,contacts}
}
function deform(group,pressure){
 const {position,normal,color}=group.children[0].geometry.attributes,s=group.userData.patch
 if(!s||s.pressure===pressure)return
 s.pressure=pressure
 const p=v()
 for(const {i,base,delta,n0,n1,c,weight} of s.entries){
  p.copy(base).addScaledVector(delta,pressure)
  position.setXYZ(i,p.x,p.y,p.z)
  p.copy(n0).lerp(n1,pressure).normalize()
  normal.setXYZ(i,p.x,p.y,p.z)
  if(color){
   const fade=1-.09*weight*pressure
   color.setXYZ(i,c.x*fade,c.y*fade,c.z*fade)
  }
 }
 position.needsUpdate=normal.needsUpdate=true
 if(color)color.needsUpdate=true
}
export function fitGrip(group,customer,id,sign,progress){
 const key=[customer.s||customer.side,id,group.scale.x,group.rotation.z].join('/')
 const shift=new Vector3(.33*sign,0,.29)
 if(key!==group.userData.patch?.key){
  deform(group,0)
  group.updateMatrix()
  group.userData.patch={key,...compute(group,customer,id,shift)}
 }
 // Settle the pressure in the last quarter of travel, reverse on release.
 const settle=Math.min(1,Math.max(0,(progress-.76)/.24)),t=settle*settle*(3-2*settle)
 deform(group,t)
 group.position.addScaledVector(shift,t*.001)
}
