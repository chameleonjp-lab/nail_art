// Model-only training values, never instructions for use on natural nails.
import {clamp} from './care.mjs'

export const structures=[
 ['高粘度ジェルの直接成形','自爪の上で形を整える','へらで切り分け、爪の中央に転がして置き、専用液を少量含ませた筆で押し広げます。','側面の厚みと先端の左右差を確認します。','このコースでは型を付けず、長さを変えません。'],
 ['立体フレンチ・白から','フォームに白い先端を作る','下型の上に白のアクリルを配り、弧に沿って後から地色をつなぎます。','先端と地色の境、側面と裏側を確認します。','表面のカラーリングとは別の、材料を盛る練習です。'],
 ['立体フレンチ・地色から','ハーフチップに境の壁を作る','地色のアクリルで厚みのある弧を作り、壁に合わせて白い先端を足します。','境に隙間がないか、先端と左右の高さを確認します。','地色の壁を決めてから、白い材料を置きます。']
]
export const isStructure=c=>Number.isInteger(c)&&c>=20&&c<20+structures.length
export const structural=e=>['direct','ivory','rose'].includes(e)
export const inspectAs=c=>c===20?8:isStructure(c)?13:c
export const doseOK=n=>Number.isFinite(n)&&n>=30&&n<=75
export const curveOK=(l,r)=>[l,r].every(v=>Number.isFinite(v)&&v>=20&&v<=70)&&Math.abs(l-r)<=8

// Local deformation of both faces, starting beyond the nail bed. The amount
// falls with actual width so a pointed extension does not turn into a spike.
export function pinchPoint(point,s,p){
 const [x,y]=point
 if(y<=p.L||!s.cap||s.naturalBase||!s.pinch||!x)return
 const force=(x<0?s.pinch.left:s.pinch.right)/100
 if(!(force>0&&force<=1))return
 const t=clamp((y-p.L)/Math.min(s.E,6))
 const f=t*t*(3-2*t)*force
 point[0]-=x*.19*f
 point[2]-=.58*f*x*x/p.W
}

const W=128,H=224,N=W*H
export const smileAt=(x,E,L,arc)=>clamp((E-.4)/(L+E),.12,.67)+arc/500*(x*2-1)**2
function canvas(w=512,h=896){
 const a=document.createElement('canvas');a.width=w;a.height=h;return a
}
export function structurePass(e,image,state,p,s){
 const u=s.u,direct=e==='direct',tip=e==='ivory'
 const base=canvas(),painted=canvas(),mark=canvas(W,H),ctx=painted.getContext('2d'),g=mark.getContext('2d')
 base.getContext('2d').drawImage(image,0,0)
 const ink=direct?[250,200,190]:tip?[255,250,240]:[223,138,150]
 const rgba=g.createImageData(W,H),A=new Uint8Array(N),height=new Uint16Array(N)
 const target=new Uint8Array(N),join=new Uint8Array(N),weights=new Float32Array(N)
 const total=[0,0,0],covered=[0,0,0],count=[0,0,0],joined=[0,0,0]
 const zone=i=>Math.floor(i%W*3/W)
 let mass=0,dirty=false,moved=false
 const canPlace=(x,y)=>x>=.30&&x<=.70&&y>=.36&&y<=.64
 for(let i=0;i<N;i++){
  const x=(i%W+.5)/W,y=((i>>7)+.5)/H
  const edge=smileAt(x,state.E,p.L,state.smile??48),distance=Math.abs(y-edge)
  if(!direct&&tip!==(y<edge))continue
  const k=zone(i)
  target[i]=1;total[k]++
  if(direct?y>.36&&y<.64:distance<.026){join[i]=1;count[k]++}
  // The rose material has a small raised shoulder at the curved join.
  const falloff=clamp(Math.min(x,1-x,1-y)*10,.22,1)
  const arch=Math.sin(Math.PI*x)*Math.sin(Math.PI*y)
  weights[i]=falloff*(direct?.4+.6*arch:.65+.35*arch+(tip?0:.27*Math.exp(-distance*38)))
 }
 const prepared=()=>direct?u.loaded===1&&doseOK(state.dose):u.loaded===2
 function coverTexels(keys,x,y,last){
  if(!prepared()||!Number.isFinite(x+y)||x<0||y<0||x>512||y>896)return false
  if(direct&&!mass&&!canPlace(x/512,y/896))return false
  // Only spread from the existing bead in direct mode. A disconnected dab
  // cannot create a new piece. A fast motion uses the entire swept ellipse.
  if(direct&&mass&&!keys.some(k=>A[(k>>9)*W+((k&255)>>1)]))return false
  const firstAfterMiss=direct&&!mass&&last?.[2]===false
  let hit=false
  for(const k of keys){
   if(!Number.isInteger(k)||k<0||k>=4*N)continue
   const i=(k>>9)*W+((k&255)>>1)
   if(!target[i]||firstAfterMiss&&!canPlace((i%W+.5)/W,((i>>7)+.5)/H))continue
   hit=true
   if(A[i])continue
   A[i]=1;mass+=weights[i]
   const z=zone(i);covered[z]++
   if(join[i])joined[z]++
  }
  if(!hit)return false
  if(last&&last[2]!==false&&Math.hypot(x-last[0],y-last[1])>2)moved=true
  dirty=true
  return true
 }
 function analysis(){
  const ratios=(a,b)=>a.map((n,i)=>Math.floor(100*n/b[i]))
  const zones=ratios(covered,total),seam=ratios(joined,count)
  const percent=Math.floor(100*covered.reduce((a,b)=>a+b)/total.reduce((a,b)=>a+b))
  const ok=prepared()&&moved&&zones.every(n=>n>=70)&&seam.every(n=>n>=85)
  return {effect:e,ok,percent,zones,seam,moved,placed:mass>0}
 }
 function update(){
  if(!dirty)return
  // Spread a finite lump over the contacted area, with a cap on initial
  // height. Acrylic pieces use complementary masks at the same boundary.
  const scale=direct?Math.min(690,(state.dose||0)*2.5*N/Math.max(1,mass)):210
  for(let i=0;i<N;i++)height[i]=A[i]?Math.round(scale*weights[i]):0
  dirty=false
 }
 function paint(final=false){
  update()
  ctx.clearRect(0,0,512,896);ctx.drawImage(base,0,0)
  const v=rgba.data
  for(let i=0;i<N;i++){
   const k=i*4
   if(A[i]){
    v[k]=ink[0];v[k+1]=ink[1];v[k+2]=ink[2];v[k+3]=direct?Math.min(213,90+height[i]*.3):255
   }else if(!final&&target[i]){
    const line=direct?!mass&&canPlace((i%W+.5)/W,((i>>7)+.5)/H):join[i]
    v[k]=line?158:74;v[k+1]=line?63:153;v[k+2]=line?89:172;v[k+3]=line?170:91
   }else v[k+3]=0
  }
  g.putImageData(rgba,0,0);ctx.drawImage(mark,0,0,512,896)
  return painted
 }
 function finish(){
  const out=canvas()
  out.getContext('2d').drawImage(paint(true),0,0)
  const h=out.heightMap=state.layer?.heightMap?.slice()||new Uint16Array(4*N)
  for(let i=0;i<h.length;i++)h[i]=Math.min(4000,h[i]+height[(i>>9)*W+((i&255)>>1)])
  return out
 }
 let positions
 function preview(n){
  update()
  const geo=n.geometry,{position:pos,uv}=geo.attributes
  positions??=pos.array.slice()
  for(let i=0;i<49*55;i++){
   const k=Math.round(uv.getY(i)*223)*128+Math.round(uv.getX(i)*127)
   pos.setZ(i,positions[i*3+2]+height[k]*.000001)
  }
  pos.needsUpdate=true;geo.computeVertexNormals()
 }
 const save=()=>({mask:A.slice(),mass,moved,covered:covered.slice(),joined:joined.slice()})
 function undo(snapshot){
  A.set(snapshot.mask);mass=snapshot.mass;moved=snapshot.moved
  for(let i=0;i<3;i++){covered[i]=snapshot.covered[i];joined[i]=snapshot.joined[i]}
  dirty=true
 }
 return {coverTexels,paint,finish,preview,save,undo,analysis,coverage:()=>analysis().percent}
}
