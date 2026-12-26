import {boxes,overlaps,touchesNail,fingertip} from './clearance.js'
import * as T from 'three'
import {triangleAt} from './contact.mjs'
import {release} from './instruments.js'
const V=(...p)=>new T.Vector3(...p)
const tau=Math.PI*2
export const types=['パール','丸ビーズ','カット石','スクエア','しずく','オーバル','スタッズ','フレーム','ハート','星','月','花','リボン','蝶','葉','チェーン','クロス','結晶']
export const palette=['#fff1d8','#dcaa54','#d1dae8','#e08299','#bd244e','#8e68cd','#52b2b6','#283248']
export const defaults=[2,1.5,2.4,2.2,3,2.8,1,3,3,3,3,3.6,4.2,4,3,5,3,4]
const swatches=[0,1,3,5,6,2,1,1,3,1,1,0,3,5,6,1,2,2]
export const colorFor=k=>palette[swatches[k]]
const getOutline=(n,outer=.5,inner=.22)=>Array.from({length:n*2},(_,i)=>{
 const a=Math.PI/2+Math.PI*i/n,r=i%2?inner:outer
 return [Math.cos(a)*r,Math.sin(a)*r]
})
function object(type,color){
 const root=new T.Group()
 function add(geo,x,y,z,col=color,metal=.36,rough=.22){
  const m=new T.MeshPhysicalMaterial({color:col,metalness:metal,roughness:rough,clearcoat:.83,clearcoatRoughness:.13,envMapIntensity:1.25})
  const mesh=new T.Mesh(geo,m)
  mesh.position.set(x,y,z);mesh.userData.moving=true;root.add(mesh);return mesh
 }
 function bead(x,y,z,w,h,d,col=color,metal=.2){
  let b=add(new T.SphereGeometry(1,20,14),x,y,z,col,metal)
  b.scale.set(w,h,d);return b
 }
 function ring(x,y,z,r,w,col=color){return add(new T.TorusGeometry(r,w,10,32),x,y,z,col,.73)}
 function shape(points,col=color,d=.105,z=.026){
  const outline=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  const g=new T.ExtrudeGeometry(outline,{depth:d,bevelThickness:.026,bevelSize:.018,bevelSegments:2,steps:1})
  const plate=add(g,0,0,z,col,.55,.72)
  // A flat face would flash white all at once if it were polished like a bead.
  plate.material.clearcoat=.12;plate.material.clearcoatRoughness=.6
  return plate
 }
 function crystal(n=10,ratio=1,drop=false){
  const vertices=[],faces=[]
  for(let j=0;j<3;j++)for(let i=0;i<n;i++){
   let a=(i+(n===4?.5:.5*(j%2)))*tau/n,x=Math.cos(a),y=Math.sin(a)
   const r=(n===4?.69:.5)*[.92,1,.51][j]
   vertices.push(x*r*ratio*(drop?.8-.34*y:1),y*r,[0,.13,.34][j])
   let k=i+j*n,next=(i+1)%n+j*n
   if(j)faces.push(k-n,next-n,k,next-n,next,k)
   if(j===2&&i>0&&i<n-1)faces.push(n*2,k,next)
  }
  const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geom.setIndex(faces)
  const faceted=geom.toNonIndexed();faceted.computeVertexNormals();geom.dispose()
  const item=add(faceted,0,0,.02,color,.33,.12);item.material.flatShading=true
  // A central facet catches light from a different angle.
  if(n!==4)ring(0,0,.05,.46,.038,'#f1c47f').scale.x=ratio*(drop?.78:1)
 }
 switch(type){
 case 0:bead(0,0,.055,.5,.5,.4,color,.12);break
 case 1:ring(0,0,.16,.332,.168);break
 case 2:crystal();break
 case 3:crystal(4);break
 case 4:crystal(16,.91,true);break
 case 5:crystal(12,.7);break
 case 6:bead(0,0,.09,.5,.5,.28,color,.78);break
 case 7:ring(0,0,.052,.448,.052);break
 case 8:{
  const pts=[];for(let k=0;k<48;k++){
   const t=k*tau/48
   pts.push([.48*Math.sin(t)**3,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+2)/33])
  }
  shape(pts);break
 }
 case 9:shape(getOutline(5,.48,.218));break
 case 10:{
  const pts=[]
  for(let i=0;i<=22;i++){let a=1.12+(tau-2.24)*i/22;pts.push([.47*Math.cos(a)+.11,.47*Math.sin(a)])}
  for(let i=1;i<22;i++){let a=1.12+(tau-2.24)*(22-i)/22;pts.push([.47*Math.cos(a)+.11+.18*Math.sin(Math.PI*i/22),.47*Math.sin(a)])}
  shape(pts);break
 }
 case 11:for(let k=0;k<6;k++){
   const a=tau*k/6
   bead(.28*Math.cos(a),.28*Math.sin(a),.093,.22,.133,.108).rotation.z=a
  }
  bead(0,0,.148,.13,.13,.13,'#eab34c',.62);break
 case 12:for(let side of [-1,1]){
   shape([[.055*side,0],[.25*side,.19],[.435*side,.2],[.48*side,-.025],[.395*side,-.13],[.18*side,-.10]])
   shape([[0,0],[.12*side,-.036],[.314*side,-.30],[.171*side,-.27],[.145*side,-.378]],color,.06)
  }
  bead(0,0,.167,.116,.134,.10,'#f7e6c3');break
 case 13:for(let side of [-1,1]){
   const wing=bead(.24*side,.132,.093,.286,.155,.092);wing.rotation.z=.65*side
   bead(.172*side,-.164,.082,.176,.12,.082).rotation.z=-.83*side
   bead(.329*side,.19,.177,.054,.054,.048,'#fff4e4')
  }
  bead(0,0,.151,.054,.213,.063,'#ecb957',.61);break
 case 14:shape([[0,.49],[.133,.26],[.18,0],[.103,-.266],[0,-.48],[-.105,-.26],[-.181,0],[-.13,.26]])
  shape([[-.008,-.38],[.013,-.32],[0,.36]],'#f9d38b',.017,.158);break
 case 15:for(let k=-2;k<=2;k++){
   const m=ring(k*.184,0,.055,.074,.019);m.scale.set(1.42,.81,1);m.rotation.x=k%2?.86:0
  }break
 case 16:shape([[-.083,.468],[.083,.468],[.083,.17],[.348,.17],[.348,.014],[.083,.014],[.083,-.467],[-.083,-.467],[-.083,.014],[-.348,.014],[-.348,.17],[-.083,.17]]);break
 case 17:for(let k=0;k<6;k++){
   shape([[-.015,0],[-.015,.28],[-.11,.352],[-.104,.375],[-.015,.32],[0,.47],[.015,.32],[.104,.375],[.11,.352],[.015,.28],[.015,0]],color,.053).rotation.z=k*tau/6
  }bead(0,0,.118,.09,.09,.09,'#fffbea');break
 }
 root.userData.jewel=true
 return root
}
export function seat(item,g,part){
 const {position,uv,normal}=g.attributes
 const hit=triangleAt(position.array,uv.array,g.index.array,part.u,part.v)
 if(!hit)return false
 const {a,b,c,s,t,point}=hit
 const n=V().fromBufferAttribute(normal,a).multiplyScalar(1-s-t).addScaledVector(V().fromBufferAttribute(normal,b),s).addScaledVector(V().fromBufferAttribute(normal,c),t).normalize()
 const x=V(1,0,0).projectOnPlane(n).normalize()
 item.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,V().crossVectors(n,x),n))
 item.rotateZ(-part.angle*Math.PI/180)
 item.position.fromArray(point).addScaledVector(n,.000012)
 item.scale.setScalar(part.size*.001)
 if(part.kind===15){
  // Fit the five individual links to the local curved surface.
  const basis=V(1,0,0).applyQuaternion(item.quaternion)
  const inv=item.quaternion.clone().invert(),r=part.size*.001
  for(let j=0;j<5;j++){
   const link=item.children[j],d=(j-2)*.184,pt=V(...point).addScaledVector(basis,d*r)
   let best=Infinity,k=a
   for(let h=0;h<49*55;h++){
    const L=(position.getX(h)-pt.x)**2+(position.getY(h)-pt.y)**2
    if(L<best){best=L;k=h}
   }
   const normalK=V().fromBufferAttribute(normal,k).normalize()
   const lift=V().fromBufferAttribute(position,k).sub(pt).dot(normalK)/Math.max(.4,n.dot(normalK))
   link.position.set(d,0,.058+Math.max(-.3,Math.min(.3,lift/r)))
   link.quaternion.setFromUnitVectors(V(0,0,1),normalK.applyQuaternion(inv))
   link.rotateX(j%2?.86:0)
  }
 }
 return true
}
export function collision(g,parts,mesh=null,hand=null,id=-1){
 const own=[],others=[]
 if(mesh)mesh.updateWorldMatrix(true,false)
 const transform=mesh?.matrixWorld||new T.Matrix4()
 if(hand&&parts.length)hand.nails.forEach((n,i)=>{
  if(i===id)return
  const nail=hand.caps[i]||n
  nail.updateWorldMatrix(true,false)
  const group=nail.children.filter(o=>o.userData.jewel)
  others.push({nail,skin:fingertip(hand.spec[i],n.matrixWorld),items:group.map(o=>boxes(o,nail.matrixWorld))})
 })
 for(const p of parts){
  if(!p||!Number.isInteger(p.kind)||!types[p.kind]||![p.size,p.u,p.v,p.angle??0].every(Number.isFinite)||p.size<=0||p.size>7||p.u<0||p.u>1||p.v<0||p.v>1)return '配置する範囲を確認してください。'
  const item=object(p.kind,p.color)
  const valid=seat(item,g,{...p,angle:p.angle??0})
  const hull=valid?boxes(item,transform):[]
  release(item)
  if(!valid)return '飾りの中心を爪の上に戻してください。'
  if(own.some(other=>overlaps(hull,other)))return '飾りが重なります。位置・角度・サイズを調整してください。'
  for(const {nail,items,skin} of others){
   if(overlaps(hull,[skin])||items.some(b=>overlaps(hull,b))||hull.some(box=>touchesNail(box,nail)))
    return 'ほかの指か飾りに触れています。位置や角度を変えてください。'
  }
  own.push(hull)
 }
 return ''
}
export const conflict=(g,parts)=>!!collision(g,parts)
export function decorateNail(mesh,items=[]){
 for(const child of [...mesh.children])if(child.userData.jewel)release(child)
 items.forEach((part,index)=>{
  const item=object(part.kind,part.color)
  item.userData.index=index
  if(seat(item,mesh.geometry,part))mesh.add(item);else release(item)
 })
}
export function swatch(k,color){
 const dark='#643144'
 const path=['<circle cx="16" cy="16" r="12"/>','<circle cx="16" cy="16" r="9" stroke="url(#gold1)" stroke-width="8" fill="none"/>','<path d="M4 10 12 4H21L29 14 23 26 12 28 3 20Z M4 10 12 13 20 11 23 19 15 23 9 18 12 13 M12 4V13 M21 4 20 11 29 14M23 26V19M12 28 15 23M3 20 9 18"/>','<path d="M5 5H27V27H5Z M5 5 11 11H21L27 5 M27 27 21 21H11L5 27M11 11V21M21 11V21"/>','<path d="M16 2 Q-5 26 16 29 Q37 26 16 2Z"/>','<ellipse cx="16" cy="16" rx="9" ry="13"/>','<circle cx="16" cy="16" r="7"/>','<circle cx="16" cy="16" r="11" stroke-width="3" stroke="url(#gold7)" fill="none"/>','<path d="M16 28 4 16 C-3 4 10 0 16 9 C22 0 35 4 28 16Z"/>','<path d="M16 2 20 11 30 12 22 19 25 29 16 24 7 29 10 19 2 12 12 11Z"/>','<path d="M23 3A14 14 0 1 0 23 29Q5 15 23 3"/>',Array.from({length:6},(_,i)=>'<ellipse rx="3.4" ry="6.4" cx="16" cy="8.5" transform="rotate('+60*i+' 16 16)"/>').join('')+'<circle cx="16" cy="16" r="4" fill="#dca45b"/>','<path d="M16 13 4 6Q0 12 4 19L14 17 6 26 11 25 12 29 16 18 20 29 21 25 26 26 18 17 28 19Q32 12 28 6Z"/><circle cx="16" cy="15" r="4"/>','<path d="M16 14Q-2 -5 3 12Q3 17 9 17Q2 25 10 28Q14 28 16 21Q18 28 22 28Q30 25 23 17Q29 17 29 12Q34 -5 16 14Z"/>','<path d="M16 3Q4 16 16 29Q28 16 16 3L16 27"/>','<g fill="none" stroke="#bb8548" stroke-width="2"><ellipse cx="7" cy="16" rx="6" ry="3"/><ellipse cx="16" cy="16" rx="6" ry="3"/><ellipse cx="25" cy="16" rx="6" ry="3"/></g>','<path d="M14 2H18V11H26V15H18V30H14V15H6V11H14Z"/>',Array.from({length:6},(_,i)=>'<path transform="rotate('+i*60+' 16 16)" stroke="#846376" stroke-width="1.6" fill="none" d="M16 16V2M12 5 16 9 20 5"/>').join('')][k]
 return '<svg aria-hidden="true" viewBox="0 0 32 32"><defs><radialGradient id="gold'+k+'" cx="32%" cy="27%" r="79%"><stop stop-color="#fff"/><stop offset=".29" stop-color="'+color+'"/><stop offset=".85" stop-color="'+color+'"/><stop offset="1" stop-color="'+dark+'"/></radialGradient></defs><g stroke="#6c433e" stroke-width=".55" fill="url(#gold'+k+')">'+path+'</g></svg>'
}
