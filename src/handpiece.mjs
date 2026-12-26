import * as T from 'three'
const tau=2*Math.PI

// Axial cross sections in mm, joined around the shaft without a UV seam.
// Profiles may carry vertex tint, relief, or a cut ground into the perimeter.
function turn(parent,name,profile,tint,metal,rough,n=36,relief){
 const xyz=[],rgb=[],indices=[],base=new T.Color(tint)
 for(let j=0;j<profile.length;j++){
  const [y,r,t=1]=profile[j]
  for(let k=0;k<n;k++){
   const angle=tau*k/n
   const [rad,light]=relief?relief(y,r,angle,j,k):[r,1]
   xyz.push(rad*Math.sin(angle),y,rad*Math.cos(angle))
   rgb.push(base.r*light*t,base.g*light*t,base.b*light*t)
   if(!j)continue
   const a=(j-1)*n+k,b=(j-1)*n+(k+1)%n
   if(profile[j-1][1]!==0)indices.push(a,b,a+n)
   if(r!==0)indices.push(b,b+n,a+n)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.setIndex(indices);g.computeVertexNormals()
 const params={vertexColors:true,metalness:metal,roughness:rough}
 const mat=name==='Enamel'?new T.MeshPhysicalMaterial({...params,clearcoat:.74,clearcoatRoughness:.23}):new T.MeshStandardMaterial(params)
 const part=new T.Mesh(g,mat)
 part.name=name;part.userData.moving=true
 parent.add(part)
}
function rows(y0,y1,count,r){
 return Array.from({length:count+1},(_,j)=>[y0+(y1-y0)*j/count,r])
}
function bead(parent,name,y,r,h,tint,metal=.74){
 const b=.042
 turn(parent,name,[[y,r-.13,.38],[y+b,r-.025,.78],[y+b*1.6,r,1.2],
  [y+h-b*1.6,r],[y+h-b,r-.025,.9],[y+h,r-.13,.48]],tint,metal,.24)
}
export function buildHandpiece(body,rotor,i,h){
 const r=h.width/2,steel='#d9d6d2',gold='#f6c99e',oxide='#64404e',dark='#332836'
 if(!i){
  // Abrasive mineral speckle is fixed to the turning band. The inner mandrel
  // is recessed so the exposed edge remains visible from the working side.
  let seed=6163
  const random=()=>((seed=seed*48271%2147483647)/2147483647)
  const band=[[0,r*.79,.42],[0,r*.94,.65],...rows(.082,3.41,34,r),[3.49,r*.94,.72],[3.5,r*.79,.4]]
  turn(rotor,'Abrasive sleeve',band,h.color,.035,.82,80,(y,s,a,j,k)=>{
   if(s<r)return [s,1]
   const u=random(),seam=k===Math.floor(j*.52+2)
   return [s-(seam?.052:u*.047),seam?.33:.44+random()**1.7*1.43]
  })
  turn(rotor,'Mandrel',[[.12,0,.14],[.12,.23,.18],[.09,.28],[.06,.72],[.06,r*.77,.36],[.12,r*.81,.68],[3.44,r*.81],[3.52,r*.74]],steel,.68,.26)
 }else{
  // Teeth are actual helical grooves. Reverse cutters have the opposite
  // rake. The domed head blends out at its crown, leaving a smooth tip.
  const round=i===2,dir=h.dir||1
  const crown=round?Array.from({length:10},(_,k)=>[r*(1-Math.cos(k*Math.PI/20)),r*Math.sin(k*Math.PI/20)]):
   [[0,0,.55],[0,r*.76,.7],[.025,r*.88],[.085,r*.96]]
  const profile=[...crown,...rows(round?r:.14,3.38,28,r),[3.47,r*.94],[3.5,r*.79,.7]]
  turn(rotor,'Fluted head',profile,h.color,.61,.29,84,(y,s,a)=>{
   const t=(a/tau-y*.058*dir)*14
   const u=t-Math.floor(t),cross=Math.abs(Math.sin((a*4+y*7*dir)))
   const fade=Math.min(1,Math.max(0,(y-(round?.35:.1))/.6),(3.5-y)*8)
   const flute=Math.min(1,u*4,(1-u)*1.42)
   const cut=fade*(flute*.135+Math.max(0,.27-cross)*.19)
   return [s*(1-cut),1-cut*4.3]
  })
 }
 turn(rotor,'Shank',[[3.47,r*.79,.48],[3.53,r*.78],[3.66,.57],[3.75,.46,.72],[3.81,.446],[7.6,.446]],steel,.83,.17)
 turn(rotor,'Grade ring',[[4.16,.45,.5],[4.19,.458],[4.63,.458],[4.65,.45,.5]],['#9d5b45','#308681','#ae3850','#755992'][i],.2,.38)
 turn(body,'Chuck',[[7.25,.44,.32],[7.25,.74,.7],[7.32,.84],[8.46,1.06],[8.52,1.38]],steel,.78,.23,48,
  (y,s,a,j,k)=>k%8===0&&j<4?[s*.94,.27]:[s,1])
 turn(body,'Satin nose',[[8.4,.95,.46],[8.4,1.24,.64],[8.49,1.4],[8.6,1.5],[10,1.89],[11.87,2.36],[12.38,2.57],
  [12.6,2.6],[12.66,2.54,.4],[12.69,2.49,.4],[12.76,2.65],[12.9,2.7],[13.54,2.7]],steel,.75,.25)
 bead(body,'Chuck trim',8.62,1.61,.22,gold)
 bead(body,'Nose trim',12.97,2.82,.38,gold)
 turn(body,'Grip ferrule',[[13.24,2.68],[13.42,2.81],[13.64,2.92],[13.91,2.92],[14,2.83,.4],[20.5,3.03,.4],
  [20.65,3.13],[21,3.2],[21.06,3.14,.45],[21.11,3.15,.45],[21.18,3.2],[22.36,3.2]],oxide,.42,.29)
 turn(body,'Knurled collar',rows(13.88,20.58,24,3),dark,.19,.5,72,(y,s,a,j,k)=>{
  const height=(j%2?2:0)+k
  const tip=height%4===0&&j>0&&j<24
  return [s+.031*(y-13.88)+(tip?.072:-.082),tip?1.75:.82]
 })
 bead(body,'Grip trim',21.62,3.31,.56,gold)
 turn(body,'Enamel',[[22.1,3.07,.34],[22.19,3.24],[22.35,3.34],[23.2,3.38],[28.9,3.52],[30,3.53],
  [30.12,3.46,.46],[30.18,3.46,.46],[30.3,3.53],[49,3.64],[51.2,3.63],[52,3.46],[52.25,3.35,.76]],'#f7e8dc',.15,.3)
 bead(body,'Enamel trim',29.8,3.56,.23,gold)
 turn(body,'Cable joint',[[52,3.38],[52.5,3.45],[53.3,3.34],[53.68,2.81],[54.1,1.29],[55.5,1.19],[57,.97],[76,.84],[76,0]],dark,.15,.55)
}
