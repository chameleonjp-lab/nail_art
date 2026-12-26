import * as T from 'three'
const V=(...a)=>new T.Vector3(...a),C=c=>new T.Color(c)
const brass='#d69a73',champagne='#fce1b6',shadow='#704533',rose='#bc7b64',steel='#c7cbd4'
const wines=['#57203c','#2e354e','#7d2741','#823e59','#55326a','#c28c91',null,'#836f80','#49605f']
const tau=Math.PI*2
function grain(i){const v=Math.sin(17.451*i+5.141)*43758.545;return v-Math.floor(v)}
export function release(o){
 if(!o)return
 o.removeFromParent();o.traverse(n=>{n.geometry?.dispose();n.material?.dispose()})
}
function piece(parent,geo,m,r){
 const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:m,roughness:r})
 const mesh=new T.Mesh(geo,mat)
 mesh.userData.moving=true
 parent.add(mesh)
 return mesh
}
// Build one indexed surface per finish. Y is the instrument's long axis.
// A profile entry gives height, radius, tint and optional flattening of the socket.
export function turned(parent,profile,metal=.68,rough=.24,segments=32,flutes=0){
 const xyz=[],rgb=[],idx=[]
 for(let j=0;j<profile.length;j++){
  const [y,r,tint,aspect=1]=profile[j],col=C(tint)
  for(let i=0;i<segments;i++){
   const a=i*tau/segments,groove=flutes*(i%2?1:0)
   const k=j*segments+i,n=j*segments+(i+1)%segments
   const radius=r*(1-groove)
   xyz.push(radius*Math.sin(a),y,radius*Math.cos(a)*aspect)
   const highlight=.93+.13*Math.cos(2*a)+.14*Math.cos(5*a+.4)+.023*grain(k)
   const tone=(1-4*groove)*(metal>.4?highlight:1+.08*Math.sin(4*a+.14*y))
   rgb.push(col.r*tone,col.g*tone,col.b*tone)
   if(j)idx.push(k-segments,n-segments,k,k,n-segments,n)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(idx);g.computeVertexNormals()
 return piece(parent,g,metal,rough)
}
export function lacquer(parent,t=0){
 const color=wines[t]||wines[0]
 turned(parent,[[4.2,1.06,color],[4.5,1.12,color],[6.6,1.14,color],[10,1.23,color],
  [14,1.36,color],[21,1.46,color],[29,1.31,color],[33,1.25,color],[33.2,.01,color]],.23,.19)
 // Raised champagne trim, two slender inlays and an end cap.
 turned(parent,[[9.4,1.19,shadow],[9.43,1.24,brass],[9.47,1.25,champagne],
  [9.61,1.25,brass],[9.63,1.19,shadow],[9.9,1.19,shadow],[9.94,1.25,champagne],
  [10.42,1.27,rose],[10.49,1.27,champagne],[10.52,1.21,shadow],[11,1.21,shadow],
  [11.02,1.28,champagne],[11.12,1.28,brass],[11.14,1.21,shadow]])
 turned(parent,[[32.5,1.22,shadow],[32.53,1.29,champagne],[33.7,1.27,rose],
  [33.9,1.15,champagne],[34,.85,brass],[34,0,champagne]])
}
function socket(parent,t){
 const flat=t===0?.56:t===1?.9:1
 const r=t===2?.32:t===1?.49:.78
 const finish=t===2?steel:brass
 turned(parent,[[0,0,shadow,flat],[0,r*.94,shadow,flat],[.038,r+.02,champagne,flat],
  [.125,r+.02,finish,flat],[.16,r,rose,flat],[1.6,.88,finish,.7+.3*flat],
  [2.64,.98,champagne],[2.68,.92,shadow],[2.77,.92,shadow],[2.81,.99,brass],
  [3,1.01,champagne],[3.04,.96,shadow],[3.13,.96,shadow],[3.17,1.02,rose],
  [3.91,1.08,brass],[3.97,1.135,champagne],[4.09,1.135,brass],[4.13,1.07,shadow],
  [5,1.11,shadow],[5.04,1.17,champagne],[5.15,1.16,brass],[5.19,1.08,shadow]],.74,.23)
 turned(parent,[[4.13,1.12,rose],[4.2,1.18,champagne],[4.94,1.19,brass],[5,1.12,rose]],.62,.29,64,.042)
 lacquer(parent,t)
 return r
}
// Laminated file with a rounded heel, bevelled white foam and a coarse,
// deterministic abrasive face. Coordinates are normalized to the live width.
function board(shaft){
 const xyz=[],idx=[],rgb=[]
 const layers=[[-.205,.974,'#be9da6'],[-.18,1,'#ffe6d6'],[-.084,1,'#fcece4'],[-.075,.99,'#8d345a'],
 [.074,.99,'#aa4e62'],[.082,1,'#fff4ea'],[.182,1,'#ffe9dc'],[.204,.981,'#c99ea8']]
 const shape=[[.5,0],[.5,.93]]
 for(let i=1;i<=16;i++)shape.push([.5*Math.cos(i*Math.PI/16),.93+.07*Math.sin(i*Math.PI/16)])
 shape.push([-.5,0])
 const count=shape.length
 for(let j=0;j<layers.length;j++){
  const [z,w,color]=layers[j],c=C(color)
  for(let i=0;i<count;i++){
   const [x,y]=shape[i],k=j*count+i,n=j*count+(i+1)%count
   xyz.push(w*x,y,z);rgb.push(c.r,c.g,c.b)
   if(j)idx.push(k-count,n-count,k,k,n-count,n)
   if(!j&&i>1)idx.push(0,i,i-1)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.setIndex(idx);g.computeVertexNormals();piece(shaft,g,.03,.62)
 const face=new T.PlaneGeometry(.981,1,20,92),p=face.attributes.position,c=[]
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i)+.5,b=grain(i)
  const finish=y>.92?'#702941':y>.89?'#ce9974':y>.86?'#77374c':y>.85?'#ffe9c6':'#af939c'
  const color=C(finish).multiplyScalar(y>.85?.91+.17*b:.51+b*.93)
  c.push(color.r,color.g,color.b)
  p.setXYZ(i,x,y*(.93+.07*Math.sqrt(Math.max(0,1-(x/.4905)**2))),.204+.009*b)
 }
 face.setAttribute('color',new T.Float32BufferAttribute(c,3))
 face.computeVertexNormals();piece(shaft,face,.06,.86)
}
// The first 32 vertices are the exact contact boundary. Intermediate sections
// are swept from this plane into the plane of the physical metal socket.
export function instrument(t){
 const root=new T.Group(),shaft=new T.Group(),file=t===6
 root.scale.setScalar(.001);root.userData.moving=true;root.add(shaft)
 let radius
 if(file){board(shaft);shaft.matrixAutoUpdate=false}
 else radius=socket(shaft,t)
 const steps=32,loops=13,N=steps*loops,faces=[],geometry=new T.BufferGeometry()
 const attr=()=>new T.BufferAttribute(new Float32Array((N+2)*3),3)
 const positions=attr(),colors=attr()
 for(let j=0;j<loops;j++)for(let i=0;i<steps;i++){
  const k=j*steps+i,n=j*steps+(i+1)%steps
  if(j)faces.push(k-steps,n-steps,k,n-steps,n,k)
  if(!j)faces.push(N,n,k)
  if(j===loops-1)faces.push(N+1,k,n)
 }
 geometry.setAttribute('position',positions);geometry.setAttribute('color',colors);geometry.setIndex(faces)
 const tip=piece(root,geometry,t===2?.76:t===4?.36:.055,[.29,.27,.17,.82,.35,.56,.85,.8,.49][t])
 tip.material.side=T.DoubleSide;tip.frustumCulled=false
 // Long, fine ridges over the moving bundle; all fibers share one draw call.
 const hairy=t===0||t===1||t===4
 let fibers
 if(hairy){
  const g=new T.BufferGeometry(),tri=[]
  const attributes=()=>new T.BufferAttribute(new Float32Array(steps*(loops-1)*2*3),3)
  g.setAttribute('position',attributes());g.setAttribute('color',attributes())
  for(let j=1;j<loops-1;j++)for(let i=0;i<steps;i++){
   const k=(j*steps+i)*2,prev=k-2*steps
   tri.push(prev,prev+1,k,k,prev+1,k+1)
  }
  g.setIndex(tri)
  fibers=piece(root,g,.07,.32)
  fibers.material.side=T.DoubleSide;fibers.frustumCulled=false
 }
 const hold=V(),axis=V(),x=V(),y=V(),local=V(),z=V(0,0,1),rotation=new T.Quaternion(),frame=new T.Quaternion()
 root.userData.pose=(foot,side,inclination,ink)=>{
  const {rx,ry}=foot,radians=inclination*Math.PI/180,flat=Math.cos(radians)
  const length=[5.6,7.3,2.75+rx,3.6,4.6,2.45,.45,3.5,3.05][t]
  const span=Math.max(length*flat,Math.min(3.5,rx+1.4))
  hold.set(side*span*.78,-span*.626,Math.max(1.28,1.43*Math.max(rx,ry),length*Math.sin(radians),t===2?rx+.55:0))
  let endRadius=0
  if(file){
   const reach=8+9*flat
   shaft.matrix.set(-2*rx,side*reach*.73,0,0,0,-reach*.74,0,0,0,11*Math.sin(radians),1,.25,0,0,0,1)
   shaft.matrixWorldNeedsUpdate=true
   hold.set(0,-ry*.3,.39)
  }else{
   axis.copy(hold).normalize();rotation.setFromUnitVectors(z,axis)
   shaft.position.copy(hold)
   shaft.quaternion.copy(rotation).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),Math.PI/2))
   shaft.scale.setScalar(Math.min(1.3,Math.max(.72,.68+rx*.33)))
   endRadius=radius*shaft.scale.x
  }
  const first=C([ink,ink,steel,'#f3dcc2','#d59838','#fab8c4','#ba959e','#fff0e8','#c7b0bf'][t])
  const end=C(['#5b352a','#512731',steel,'#ae7c63','#936233','#b46b83','#805463','#bda099','#86657c'][t])
  const brush=hairy,soft=t===3||t===7
  const col=C(0),shade=C(0)
  for(let j=0;j<loops;j++){
   const f=j/(loops-1),q=f*f*(3-2*f),bend=brush?f**1.3:f
   const weight=soft?f**2:t===1?f**1.18:t===5?f**2:q
   const aspect=t===0?.56:t===1?.9:1
   let sx=rx*(1-weight)+endRadius*weight,sy=ry*(1-weight)+endRadius*weight*aspect
   const belly=1+(soft?.24:t===4?.19:t===0?.085:0)*Math.sin(Math.PI*f)
   const stem=Math.max(0,(j-6)/6)
   const bead=Math.min(Math.PI*.5,j*Math.PI/12)
   if(t===2)sx=sy=Math.max(rx*Math.cos(bead),Math.min(rx,endRadius*.55)*(1-stem)+endRadius*stem)
   if(file){sx=rx*(1-.09*f*f);sy=ry}
   if(!file)frame.identity().slerp(rotation,t===2?stem:q)
   x.set(1,0,0).applyQuaternion(frame);y.set(0,1,0).applyQuaternion(frame)
   for(let i=0;i<steps;i++){
    const k=j*steps+i,a=tau*i/steps,groove=grain(i+5)
    let profile=belly
    if(j&&j<loops-1){
     if(brush)profile*=1+(.55-groove)*.084
     if(soft)profile*=1+(.52-grain(k))*.066
     if(t===5&&j===8)profile*=.9
    }
    const jr=t===2?stem:bend
    local.set(hold.x*jr,hold.y*jr,t===2?rx*Math.sin(bead)*(1-stem)+hold.z*stem:hold.z*f)
     .addScaledVector(x,sx*profile*Math.cos(a)).addScaledVector(y,sy*profile*Math.sin(a))
    positions.setXYZ(k,local.x,local.y,local.z)
    const stain=brush?T.MathUtils.smoothstep(f,.15+.18*groove,.8):q
    col.copy(first).lerp(end,stain)
    if(brush)col.multiplyScalar(.58+.78*groove)
    if(brush&&i%8===3)col.lerp(shade.set('#ffefcc'),.08)
    if(t===2)col.multiplyScalar(.81+.19*Math.cos(4*a)+.16*Math.sin(a))
    if(t===4&&grain(k)>.89)col.copy(shade.set('#fff4bb')).multiplyScalar(1.8)
    if(soft||file)col.multiplyScalar(.55+.75*grain(k))
    colors.setXYZ(k,col.r,col.g,col.b)
    if(fibers&&j){
     const attributes=fibers.geometry.attributes
     const spread=(.009+.016*groove)*Math.sin(f*Math.PI)
     const shade=grain(i+4)>.5?1.62:.51
     for(let b=0;b<2;b++){
      const d=a+(2*b-1)*spread,r=profile*(1+spread*.88)
      const m=((j-1)*steps+i)*2+b
      local.set(hold.x*jr,hold.y*jr,hold.z*f)
       .addScaledVector(x,sx*r*Math.cos(d)).addScaledVector(y,sy*r*Math.sin(d))
      attributes.position.setXYZ(m,local.x,local.y,local.z)
      attributes.color.setXYZ(m,col.r*shade,col.g*shade,col.b*shade)
     }
    }
   }
  }
  if(fibers){
   const g=fibers.geometry
   g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true
   g.computeVertexNormals()
  }
  positions.setXYZ(N,0,0,0);positions.setXYZ(N+1,hold.x,hold.y,hold.z)
  colors.setXYZ(N,first.r,first.g,first.b);colors.setXYZ(N+1,end.r,end.g,end.b)
  positions.needsUpdate=colors.needsUpdate=true;geometry.computeVertexNormals()
 }
 root.visible=false
 return root
}
// The demonstrations use the same fittings, in nail-local coordinates.
export function demoApplicator(type,ink){
 const g=new T.Group(),handle=new T.Group()
 g.scale.setScalar(.001);g.add(handle)
 const dot=type===3,fine=type===2
 socket(handle,type-1)
 handle.position.y=dot?3.3:6.4
 if(dot){
  turned(g,Array.from({length:15},(_,i)=>{
   const a=Math.PI*i/14;return [.67*(1-Math.cos(a)),.67*Math.sin(a),steel]
  }),.74,.2)
  turned(g,[[1.26,.17,brass],[1.67,.16,champagne],[3.4,.28,brass]])
 }else{
  const r=fine?.14:1.38,c=fine?'#fff1ea':ink
  const br=turned(g,[[0,0,c],[.02,r,c],[.27,r,c],[1.6,.95*r,c],[2.35,.89*r,'#925544'],
   [4.5,fine?.3:.88,'#784735'],[6.5,fine?.45:.68,'#4f291b']],.09,.31,64,.044)
  br.scale.z=fine?1:.42;g.userData.bristles=br
 }
 return g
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
