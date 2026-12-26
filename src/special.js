import * as T from 'three'
export function specialTool(t,shape){
 const root=new T.Group(),head=new T.Group(),shaft=new T.Group()
 root.scale.setScalar(.001);root.userData.moving=true;root.add(head,shaft)
 const add=(p,g,c,x,y,z,m=.58,o=1)=>{
  const n=new T.Mesh(g,new T.MeshStandardMaterial({color:c,metalness:m,roughness:.28,transparent:o<1,opacity:o,depthWrite:o===1}))
  n.position.set(x,y,z);n.userData.moving=true;p.add(n);return n
 }
 const box=(w,h,d,c,x=0,y=0,z=0,o=1)=>add(head,new T.BoxGeometry(w,h,d),c,x,y,z,.62,o)
 const disk=(r,d,c,z,o=1)=>{const m=add(head,new T.CylinderGeometry(r,r,d,40),c,0,0,z,.4,o);m.rotation.x=Math.PI/2;return m}
 const gold='#e6ad78',wine='#6e274a',steel='#ccd5dd'
 if(t==='magnet'){
  if(shape==='bar'){box(9,1.8,.72,wine);box(8.6,1.4,.19,steel,0,0,.44);box(.36,1.7,.2,gold,0,0,.46)}
  if(shape==='round'){disk(2.15,.72,wine,0);disk(1.91,.46,steel,.38);disk(.46,.19,gold,.64)}
  if(shape==='horseshoe'){
   for(let i of [-1,1]){box(1.6,6.5,1,wine,i*5.2);box(1.62,1,1.1,steel,i*5.2,3.4)}
   add(head,new T.TorusGeometry(5.2,.8,10,42,Math.PI),wine,0,-3.22,0).rotation.z=Math.PI
  }
 }else if(t==='spray'){
  const a=add(head,new T.CylinderGeometry(.7,.12,3,24),steel,1.04,-1.04,0);a.rotation.z=-2.35
  disk(.28,.2,gold,.22)
  add(shaft,new T.CylinderGeometry(1.9,.88,2.4,24),gold,2.2,7,0).rotation.z=-1.5
 }else if(['stamp','reverse'].includes(t)){
  disk(1,.4,'#ffe0e7',0,.38);add(head,new T.TorusGeometry(.96,.075,10,48),gold,0,0,.2)
 }else box(1.7,1.7,.12,t==='foil'?gold:'#edc0e6',0,0,0,.62)
 const stem=add(shaft,new T.CylinderGeometry(1.1,.72,26,32),t==='spray'?steel:wine,0,14,0)
 for(let i of [1.2,1.8,2.1,10.2])add(shaft,new T.CylinderGeometry(.96,.96,.27,32),gold,0,i,0)
 root.userData.pose=(foot,side)=>{
  if(!['magnet','spray'].includes(t))head.scale.set(foot.rx,foot.ry,1)
  shaft.rotation.set(.47,0,side>0?-2.3:2.3,'ZXY')
 }
 root.userData.align=(angle,d,side)=>{
  head.rotation.z=t==='spray'?0:-angle*Math.PI/180
  if(t==='magnet'){head.position.z=d;shaft.position.z=d+.66;head.scale.setScalar(1+d*.018)}
 }
 return root
}
