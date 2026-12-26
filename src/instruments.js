import * as T from 'three'
const V=(...a)=>new T.Vector3(...a)
const metal='#d7a271'
export function release(o){
 if(!o)return
 o.removeFromParent();o.traverse(n=>{n.geometry?.dispose();n.material?.dispose()})
}
function piece(parent,geo,color,metalness=.1,roughness=.35){
 const n=new T.Mesh(geo,new T.MeshStandardMaterial({color,metalness,roughness}))
 n.userData.moving=true;parent.add(n);return n
}
// Tip loops in camera space. The first loop is always the exact contact ellipse.
export function instrument(t){
 const root=new T.Group();root.scale.setScalar(.001);root.userData.moving=true
 const shaft=new T.Group();root.add(shaft)
 const tube=(lo,hi,r0,r1,color,m=.65)=>{
  const n=piece(shaft,new T.CylinderGeometry(r1,r0,hi-lo,24),color,m,.24)
  n.position.y=(hi+lo)/2;return n
 }
 const file=t===6
 if(!file){
  tube(0,3.5,.68,1.05,metal);tube(3.5,34,1.03,1.42,'#551e39',.19)
  for(let j=0;j<4;j++)tube(4+j*.35,4.1+j*.35,1.065,1.065,metal)
  tube(10,11.2,1.13,1.15,metal)
  tube(12,12.2,1.16,1.16,metal)
 }
 const loops=7,steps=32,geometry=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array((loops*steps+2)*3),3),faces=[]
 for(let j=0;j<loops;j++)for(let i=0;i<steps;i++){
  const k=j*steps+i,n=j*steps+(i+1)%steps
  if(j>0)faces.push(k-steps,n-steps,k,n-steps,n,k)
  if(j===0)faces.push(loops*steps,n,k)
  if(j===loops-1)faces.push(loops*steps+1,k,n)
 }
 geometry.setAttribute('position',positions);geometry.setIndex(faces)
 const tip=piece(root,geometry,'#efbac2',t===2?.63:.05,.39);tip.material.side=T.DoubleSide;tip.frustumCulled=false
 if(file){
  // The front edge of all three layers stays as wide as the contact, even when tilted.
  shaft.matrixAutoUpdate=false
  for(let i=-1;i<=1;i++){
   const slab=piece(shaft,new T.BoxGeometry(1,1,.14),i===0?'#722e49':i===1?'#b698ab':'#edd5d1',.03,.85)
   slab.position.set(0,.5,i*.15)
  }
  for(let j=0;j<3;j++){
   const stripe=piece(shaft,new T.BoxGeometry(.91,j===0?.017:.008,.009),j?'#f6dec0':'#75465a',.23)
   stripe.position.set(0,.43+j*.035,.226)
  }
  const grip=piece(shaft,new T.BoxGeometry(1,.35,.055),'#683449',.22)
  grip.position.set(0,.82,.228)
 }
 const hold=new T.Vector3()
 root.userData.pose=(foot,side,inclination,ink)=>{
  const {rx,ry}=foot
  const radians=inclination*Math.PI/180
  const flat=Math.cos(radians)
  const length=file?.45:t===2?2.95:t===5?2.2:t===3?2.75:5.5
  // Keep the ferrule clear of the painted area even at near-vertical inclinations.
  const span=Math.max(length*flat,Math.min(3.5,rx+1.4))
  hold.set(side*span*.78,-span*.626,Math.max(.7,length*Math.sin(radians)))
  shaft.position.copy(hold);shaft.quaternion.setFromUnitVectors(V(0,1,0),hold.clone().normalize())
  if(file){
   const reach=8+9*flat
   shaft.matrix.set(-2*rx,side*reach*.73,0,0, 0,-reach*.74,0,0, 0,11*Math.sin(radians),1,.25, 0,0,0,1)
   shaft.matrixWorldNeedsUpdate=true
   hold.set(0,-ry*.3,.39)
  }else shaft.scale.setScalar(Math.min(1,Math.max(.57,.53+rx*.37)))
  tip.material.color.set([ink,ink,metal,'#e7c5ac','#c48d43','#eea3c0','#bba3ac','#e2ccd2','#d0a2bb'][t]||ink)
  const endRadius=.68*shaft.scale.x
  for(let j=0;j<loops;j++){
   const f=j/(loops-1),bend=Math.pow(f,1.25),q=f*f*(3-2*f)
   let sx=rx*(1-q)+endRadius*q,sy=ry*(1-q)+endRadius*q
   if(t===2&&j){sx=sy=j<4?rx*Math.sqrt(1-(j/4)**2):.21}
   if(file){sx=rx;sy=ry}
   for(let i=0;i<steps;i++){
    const a=i*2*Math.PI/steps
    positions.setXYZ(j*steps+i,bend*hold.x+sx*Math.cos(a),bend*hold.y+sy*Math.sin(a),f*hold.z)
   }
  }
  positions.setXYZ(loops*steps,0,0,0);positions.setXYZ(loops*steps+1,hold.x,hold.y,hold.z)
  positions.needsUpdate=true;geometry.computeVertexNormals()
 }
 root.visible=false
 return root
}
export function mountTool(root,point,foot,side,inclination,ink){
 const code=[foot.rx,foot.ry,side,inclination,ink].join('/')
 if(root.userData.code!==code){
  root.userData.pose(foot,side,inclination,ink)
  root.userData.code=code
 }
 root.position.set(point.x,point.y,.108)
 root.visible=true
}
