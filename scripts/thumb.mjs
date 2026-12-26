// Straighten the tip of the thumb in the hand models. Run from the project root:
//   node scripts/thumb.mjs
// The end of the thumb used to lean outwards at its last joint (10 degrees on
// the right hand, 5 on the left) and bend back. Radiographs of 4,720 people
// aged 0-19 give a sideways angle of 0.2 degrees there (SD 1.5):
// https://doi.org/10.1177/1753193420986122
// The nail now follows the bone sideways and tips forward like the other
// fingers. The rest pose itself changes, so every bone keeps a plain rotation.
// Running it again changes nothing.
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3,Quaternion,Matrix4} from 'three'
const TIP=6*Math.PI/180
for(const side of ['L','R']){
 const path='dist/Salon_'+side+'.glb',bytes=readFileSync(path),n=bytes.readUInt32LE(12),json=JSON.parse(bytes.subarray(20,20+n)),bin=20+n+8
 const specPath='dist/'+side+'.json',text=readFileSync(specPath,'utf8'),spec=JSON.parse(text),thumb=spec[0]
 const node=name=>json.nodes.findIndex(x=>x.name===side+name),world=k=>{const parent=json.nodes.findIndex(x=>x.children?.includes(k)),at=new Vector3(...json.nodes[k].translation||[0,0,0]);return parent<0?at:at.add(world(parent))}
 const nail=json.nodes[node('_Nail_Thumb')],pivot=world(node('_Thumb_Distal')),bone=pivot.clone().sub(world(node('_Thumb_Proximal'))).normalize()
 const q=new Quaternion(...nail.rotation),turn=new Quaternion().setFromUnitVectors(new Vector3(0,Math.cos(TIP),Math.sin(TIP)).applyQuaternion(q),bone)
 const angle=2*Math.acos(Math.min(1,Math.abs(turn.w)))*180/Math.PI
 console.log(side,'turn',angle.toFixed(2),'degrees')
 if(angle<.01)continue
 // Move the skin with the weights that the poses already use.
 const skin=json.meshes[json.nodes[node('_Skin')].mesh].primitives[0].attributes,joint=json.skins[0].joints.indexOf(node('_Thumb_Distal'))
 const read=k=>{
  const a=json.accessors[k],v=json.bufferViews[a.bufferView],size={VEC3:3,VEC4:4}[a.type],kind={5121:['readUInt8',1],5123:['readUInt16LE',2],5126:['readFloatLE',4]}[a.componentType]
  const start=bin+(v.byteOffset||0)+(a.byteOffset||0),stride=v.byteStride||size*kind[1]
  return {a,get:(i,c)=>bytes[kind[0]](start+i*stride+c*kind[1]),set:(i,c,x)=>bytes.writeFloatLE(x,start+i*stride+c*4)}
 }
 const pos=read(skin.POSITION),nor=read(skin.NORMAL),joints=read(skin.JOINTS_0),weights=read(skin.WEIGHTS_0)
 if(pos.a.componentType!==5126||nor.a.componentType!==5126||weights.a.componentType!==5126)throw Error('Unexpected vertex format')
 const min=[1/0,1/0,1/0],max=[-1/0,-1/0,-1/0],p=new Vector3(),r=new Vector3()
 for(let i=0;i<pos.a.count;i++){
  let w=0;for(let c=0;c<4;c++)if(joints.get(i,c)===joint)w+=weights.get(i,c)
  if(w>0){
   p.set(pos.get(i,0),pos.get(i,1),pos.get(i,2));r.copy(p).sub(pivot).applyQuaternion(turn).add(pivot);p.lerp(r,w).toArray().forEach((x,c)=>pos.set(i,c,x))
   p.set(nor.get(i,0),nor.get(i,1),nor.get(i,2));r.copy(p).applyQuaternion(turn);p.lerp(r,w).normalize().toArray().forEach((x,c)=>nor.set(i,c,x))
  }
  for(let c=0;c<3;c++){const x=pos.get(i,c);min[c]=Math.min(min[c],x);max[c]=Math.max(max[c],x)}
 }
 if(pos.a.min){pos.a.min=min;pos.a.max=max}
 nail.translation=new Vector3(...nail.translation).applyQuaternion(turn).toArray()
 nail.rotation=turn.clone().multiply(q).normalize().toArray()
 // The fitting data holds the same nail in millimetres.
 const mm=pivot.clone().multiplyScalar(1000),move=a=>new Vector3(...a).sub(mm).applyQuaternion(turn).add(mm).toArray()
 thumb.o=move(thumb.o);thumb.anchor=move(thumb.anchor);thumb.q=nail.rotation
 const m=new Matrix4().makeRotationFromQuaternion(new Quaternion(...thumb.q)).elements
 thumb.b=[0,1,2].map(row=>[m[row],m[row+4],m[row+8]])
 let head=JSON.stringify(json);head=head.padEnd(Math.ceil(Buffer.byteLength(head)/4)*4)
 const chunk=Buffer.from(head),out=Buffer.concat([bytes.subarray(0,20),chunk,bytes.subarray(20+n)])
 out.writeUInt32LE(out.length,8);out.writeUInt32LE(chunk.length,12)
 writeFileSync(path,out);writeFileSync(specPath,JSON.stringify(spec,null,/\n {2}/.test(text)?2:undefined)+(text.endsWith('\n')?'\n':''))
}
