// Independent mesh test. Check every candidate pair from the selected digit,
// supporting hand and all five supporting nails, including the approach.
// Coordinates in mm, no dependence on render visibility.
import assert from 'node:assert/strict'
import {Matrix4,Quaternion,Vector3,Box3,Triangle,Ray} from 'three'
const v=()=>new Vector3(),scratch=v(),hit=v(),ray=new Ray()
function pierce(a,b,c,d,e){
 ray.origin.copy(a);ray.direction.subVectors(b,a)
 return ray.intersectTriangle(c,d,e,false,hit)&&hit.distanceToSquared(a)<=ray.direction.lengthSq()+1e-11
}
function crosses(a,b,c,d,e,f){
 return pierce(a,b,d,e,f)||pierce(b,c,d,e,f)||pierce(c,a,d,e,f)||
        pierce(d,e,a,b,c)||pierce(e,f,a,b,c)||pierce(f,d,a,b,c)
}
const gridKey=(x,y,z)=>x+128*y+16384*z,bin=x=>Math.floor(x/2.5)
const cache=new WeakMap()
function surface(hand,id){
 if(!cache.has(hand))cache.set(hand,[])
 const saved=cache.get(hand)
 if(saved[id])return saved[id]
 const p=hand.spec[id],q=new Quaternion().fromArray(p.q).invert(),offset=v().fromArray(p.o)
 const g=hand.skin.geometry,{skinIndex,position}=g.attributes,triangles=g.index.array
 const pts=[],box=new Box3(),grid=new Map()
 for(let j=0;j<position.count;j++){
  if(skinIndex.getX(j)<p.k-2||skinIndex.getX(j)>p.k)continue
  pts[j]=v().fromBufferAttribute(position,j).multiplyScalar(1000).sub(offset).applyQuaternion(q)
  box.expandByPoint(pts[j])
 }
 for(let j=0;j<triangles.length;j+=3){
  const a=pts[triangles[j]],b=pts[triangles[j+1]],c=pts[triangles[j+2]]
  if(!a||!b||!c)continue
  const face=new Triangle(a,b,c)
  if(face.getArea()<1e-9)continue
  const {min,max}=face.box=new Box3().setFromPoints([a,b,c])
  for(let x=bin(min.x);x<=bin(max.x);x++)for(let y=bin(min.y);y<=bin(max.y);y++)for(let z=bin(min.z);z<=bin(max.z);z++){
   const k=gridKey(x,y,z)
   if(!grid.has(k))grid.set(k,[])
   grid.get(k).push(face)
  }
 }
 return saved[id]={box,grid}
}
const coords=[],bounds=new Box3()
export const stats={frames:0,pairs:0,intersections:0,widestPadGap:0,smallestPatch:1e5}
export function validateContact(hand,id,group,last,tag){
 const {box,grid}=surface(hand,id)
 const distances=[10,10]
 stats.frames++
 for(const mesh of group.children){
  const {position,skinIndex}=mesh.geometry.attributes,faces=mesh.geometry.index.array
  const mat=new Matrix4().makeScale(1000,1000,1000).multiply(mesh.matrixWorld)
  for(let j=0;j<position.count;j++)(coords[j]??=v()).fromBufferAttribute(position,j).applyMatrix4(mat)
  for(let i=0;i<faces.length;i+=3){
   const a=coords[faces[i]],b=coords[faces[i+1]],c=coords[faces[i+2]]
   if(Math.min(a.x,b.x,c.x)>box.max.x||Math.max(a.x,b.x,c.x)<box.min.x||
      Math.min(a.y,b.y,c.y)>box.max.y||Math.max(a.y,b.y,c.y)<box.min.y||
      Math.min(a.z,b.z,c.z)>box.max.z||Math.max(a.z,b.z,c.z)<box.min.z)continue
   bounds.min.copy(a).min(b).min(c)
   bounds.max.copy(a).max(b).max(c)
   const {min,max}=bounds,slack=last?.15:0
   for(let x=bin(min.x-slack);x<=bin(max.x+slack);x++)for(let y=bin(min.y-slack);y<=bin(max.y+slack);y++)for(let z=bin(min.z-slack);z<=bin(max.z+slack);z++){
    const near=grid.get(gridKey(x,y,z))
    if(!near)continue
    for(const t of near){
     if(bounds.intersectsBox(t.box)){
      stats.pairs++
      if(crosses(a,b,c,t.a,t.b,t.c)){
       stats.intersections++
       assert.fail('Skin intersection '+JSON.stringify([tag,skinIndex?.getX(faces[i]),a.toArray()]))
      }
     }
     if(last&&mesh===group.children[0]){
      const k=skinIndex.getX(faces[i]),pad=k===11?0:k===15?1:-1
      if(pad>=0&&t.box.distanceToPoint(a)<.15)
       distances[pad]=Math.min(distances[pad],a.distanceTo(t.closestPointToPoint(a,scratch)))
     }
    }
   }
  }
 }
 if(last){
  const patch=group.userData.patch
  stats.smallestPatch=Math.min(stats.smallestPatch,...patch.contacts)
  assert.ok(Math.min(...patch.contacts)>3,'Inadequate patch '+tag)
  stats.widestPadGap=Math.max(stats.widestPadGap,...distances)
  assert.ok(Math.max(...distances)<.12,'Gap '+JSON.stringify([tag,distances]))
 }
}
