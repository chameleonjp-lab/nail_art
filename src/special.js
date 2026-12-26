import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {turned,lacquer} from './instruments.js'
export function specialTool(t,shape){
 const root=new T.Group(),head=new T.Group(),shaft=new T.Group()
 root.scale.setScalar(.001);root.userData.moving=true;root.add(head,shaft)
 const add=(p,g,c,x,y,z,m=.58,o=1)=>{
  const n=new T.Mesh(g,new T.MeshStandardMaterial({color:c,metalness:m,roughness:.28,transparent:o<1,opacity:o,depthWrite:o===1}))
  n.position.set(x,y,z);n.userData.moving=true;p.add(n);return n
 }
 const box=(w,h,d,c,x=0,y=0,z=0,o=1)=>add(head,new RoundedBoxGeometry(w,h,d,1,Math.min(w,h,d)*.19),c,x,y,z,.62,o)
 const disk=(r,d,c,z,o=1)=>{const m=add(head,new T.CylinderGeometry(r,r,d,40),c,0,0,z,.4,o);m.rotation.x=Math.PI/2;return m}
 const iron='#626376',light='#fff0c5',brass='#9d5e46',gold='#e6ad78',wine='#6e274a',steel='#ccd5dd'
 if(t==='magnet'){
  if(shape==='bar'){box(9,1.8,.72,wine);box(8.6,1.4,.19,steel,0,0,.44);box(1.18,1.7,.33,gold,0,0,.51);for(let s of [-1,1])box(.16,1.81,.36,light,s*.51,0,.54)}
  if(shape==='round'){disk(2.15,.72,wine,0);disk(1.91,.46,steel,.38);disk(.59,.19,gold,.64);add(head,new T.TorusGeometry(1.96,.13,8,36),gold,0,0,.43);add(head,new T.TorusGeometry(1.39,.038,6,40),iron,0,0,.604)}
  if(shape==='horseshoe'){
   for(let i of [-1,1]){box(1.6,6.5,1,wine,i*5.2);box(1.62,1,1.1,steel,i*5.2,3.4);box(1.67,.24,1.13,gold,i*5.2,2.91);box(.18,5.83,.12,gold,i*5.2,-.18,.495)}
   add(head,new T.TorusGeometry(5.2,.8,10,42,Math.PI),wine,0,-3.22,0).rotation.z=Math.PI
  }
 }else if(t==='spray'){
  // Nozzle, ribbed air cap, barrel, trigger and an open paint cup.
  turned(shaft,[[0,0,iron],[0,.13,steel],[.36,.17,light],[.45,.39,gold],
   [1.33,.52,gold],[1.58,.49,iron],[1.78,.68,steel],[2.1,.86,steel],
   [2.36,.9,light],[2.51,.78,iron],[2.76,.8,steel],[3,1.09,steel],
   [3.46,1.21,light],[8.9,1.21,steel],[9.12,1.31,gold],[9.51,1.31,light],
   [10,1.14,iron],[11,1.25,steel],[17,1.22,steel],[24,.68,steel],[25,0,iron]],.78,.21)
  turned(shaft,[[.9,.56,gold],[1.37,.63,light],[1.44,.59,gold]],.67,.26,56,.08)
  const cup=turned(shaft,[[0,.51,iron],[.93,.64,steel],[1.81,1.58,steel],[3.04,1.75,steel],
   [3.12,1.82,light],[3.31,1.81,gold],[3.33,1.65,light],[3.22,1.59,steel],
   [2.87,1.58,iron],[2.84,1.55,wine],[2.82,0,wine]],.66,.22)
  cup.position.set(0,5.9,.79);cup.rotation.set(1.37,0,.65)
  const button=turned(shaft,[[0,.34,steel],[1.18,.32,gold],[1.28,.84,gold],[1.5,.84,light],[1.54,0,brass]])
  button.position.set(0,11.3,.91);button.rotation.x=1.51
  disk(.28,.2,gold,.22)
 }else if(['stamp','reverse'].includes(t)){
  const pad=turned(head,[[-.31,0,'#ffdbe2'],[-.2,.86,'#fff0eb'],[0,1,'#fad4e1'],
    [.27,1,'#ffe9ef'],[.49,.9,'#feb2cc'],[.52,0,'#fff1ee']],.04,.23,40)
  pad.rotation.x=Math.PI/2
  Object.assign(pad.material,{transparent:true,opacity:.42,depthWrite:false})
  add(head,new T.TorusGeometry(.935,.065,8,44),gold,0,0,.26)
  add(head,new T.TorusGeometry(.865,.06,8,44),steel,0,0,.39)
  disk(.39,.29,gold,.52)
 }else box(1.7,1.7,.12,t==='foil'?gold:'#edc0e6',0,0,0,.62)
 if(t!=='spray'){
  const tweezer=['sticker','foil','stencil'].includes(t)
  if(tweezer){
   for(let s of [-1,1]){
    const leaf=turned(shaft,[[0,.083,steel],[.38,.12,light],[2,.23,steel],
     [3.68,.34,steel],[4.73,.44,iron]],.69,.21,14)
    leaf.scale.z=.48
    leaf.rotation.z=.105*s
   }
  }else turned(shaft,[[-.3,0,light],[0,.46,gold],[.25,.58,light],[.71,.56,brass],
   [1,.44,gold],[2,.47,gold],[3.1,.89,brass],[3.32,1.02,gold],[4.52,1.13,light]])
  turned(shaft,[[3.96,1,brass],[4.06,1.11,gold],[4.67,1.18,light],[4.8,1.11,brass]],.54,.23,56,.048)
  lacquer(shaft,tweezer?1:t==='magnet'?2:8)
 }
 root.userData.pose=(foot,side)=>{
  if(!['magnet','spray'].includes(t))head.scale.set(foot.rx,foot.ry,1)
  shaft.position.z=['stamp','reverse'].includes(t)?.64:t==='spray'?0:.1
  shaft.rotation.set(.47,0,side>0?-2.3:2.3,'ZXY')
 }
 root.userData.align=(angle,d,side)=>{
  head.rotation.z=t==='spray'?0:-angle*Math.PI/180
  if(t==='magnet'){
   head.position.z=d;head.scale.setScalar(1+d*.018)
   // The handle attaches to the bridge, not the empty center.
   shaft.position.set(0,shape==='horseshoe'?-8.42*head.scale.y:0,0)
   shaft.position.applyQuaternion(head.quaternion)
   shaft.position.z=d+.66
  }
 }
 return root
}
