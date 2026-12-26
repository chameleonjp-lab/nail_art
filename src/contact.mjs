// The brush, its outline and the affected texels share one orthographic footprint in mm.
export const W=256,H=448,COUNT=W*H,FACE_COUNT=49*55
export function contact(tool,mm,film,action='draw',passWidth=0){
 let diameter=action==='rub'?passWidth:tool<2?mm*film.width:mm
 if(action==='light')diameter=2.5
 const rx=diameter/2,ry=action!=='draw'?rx:tool===0?rx*film.aspect:tool===6?Math.min(.62,rx*.36):rx
 return {rx,ry,diameter}
}
export const isFace=hit=>!!hit&&Math.max(hit.face.a,hit.face.b,hit.face.c)<FACE_COUNT
// Get an exact point and normal on the visible shell. The inner shell and rim are excluded.
export function triangleAt(positions,uv,indices,u,v){
 for(let k=0;k<indices.length;k+=3){
  let a=indices[k],b=indices[k+1],c=indices[k+2]
  if(Math.max(a,b,c)>=FACE_COUNT)continue
  let x=uv[2*a],y=uv[2*a+1],dx=uv[2*b]-x,dy=uv[2*b+1]-y,ex=uv[2*c]-x,ey=uv[2*c+1]-y
  const det=dx*ey-dy*ex
  if(Math.abs(det)<1e-15)continue
  let s=((u-x)*ey-(v-y)*ex)/det,t=((v-y)*dx-(u-x)*dy)/det
  if(s<-.00001||t<-.00001||s+t>1.00001)continue
  const point=[0,1,2].map(i=>positions[a*3+i]*(1-s-t)+positions[b*3+i]*s+positions[c*3+i]*t)
  return {point,a,b,c,s,t}
 }
 return null
}
export function mapping(pos,uv,idx,mat){
 const x=new Float32Array(COUNT),y=new Float32Array(COUNT),valid=new Uint8Array(COUNT)
 const px=new Float32Array(FACE_COUNT),py=new Float32Array(FACE_COUNT)
 for(let k=0;k<FACE_COUNT;k++){
  let X=pos[k*3],Y=pos[k*3+1],Z=pos[k*3+2]
  px[k]=(X*mat[0]+Y*mat[4]+Z*mat[8])*1000
  py[k]=(X*mat[1]+Y*mat[5]+Z*mat[9])*1000
 }
 for(let n=0;n<idx.length;n+=3){
  let a=idx[n],b=idx[n+1],c=idx[n+2]
  if(Math.max(a,b,c)>=FACE_COUNT)continue
  const X=uv[a*2]*W-.5,Y=uv[a*2+1]*H-.5,B=uv[b*2]*W-.5,C=uv[b*2+1]*H-.5,D=uv[c*2]*W-.5,E=uv[c*2+1]*H-.5
  const dx=B-X,dy=C-Y,ex=D-X,ey=E-Y,det=dx*ey-dy*ex
  if(Math.abs(det)<1e-10||(px[b]-px[a])*(py[c]-py[a])<=(py[b]-py[a])*(px[c]-px[a]))continue
  const l=Math.max(0,Math.ceil(Math.min(X,B,D))),r=Math.min(W-1,Math.floor(Math.max(X,B,D))),top=Math.max(0,Math.ceil(Math.min(Y,C,E))),bottom=Math.min(H-1,Math.floor(Math.max(Y,C,E)))
  for(let j=top;j<=bottom;j++)for(let i=l;i<=r;i++){
   const s=((i-X)*ey-(j-Y)*ex)/det,t=((j-Y)*dx-(i-X)*dy)/det
   if(s<-.00001||t<-.00001||s+t>1.00001)continue
   const k=j*W+i;valid[k]=1
   x[k]=px[a]*(1-s-t)+px[b]*s+px[c]*t
   y[k]=py[a]*(1-s-t)+py[b]*s+py[c]*t
  }
 }
 const cells=[],block=16
 for(let j=0;j<H;j+=block)for(let i=0;i<W;i+=block){
  let left=Infinity,right=-Infinity,up=-Infinity,down=Infinity
  for(let v=0;v<block;v++)for(let k=(j+v)*W+i,end=k+block;k<end;k++)if(valid[k]){
   left=Math.min(left,x[k]);right=Math.max(right,x[k]);down=Math.min(down,y[k]);up=Math.max(up,y[k])
  }
  if(isFinite(left))cells.push({i,j,left,right,down,up})
 }
 return {x,y,valid,cells,block}
}
// Stamp the entire segment, including fast gestures, without stretching the mark at the tip.
export function stamp(map,from,to,foot,op){
 const {rx,ry}=foot,{cells,valid,x,y,block}=map
 const x0=from[0],y0=from[1],dx=(to[0]-x0)/rx,dy=(to[1]-y0)/ry,len=dx*dx+dy*dy
 const l=Math.min(x0,to[0])-rx,r=Math.max(x0,to[0])+rx,t=Math.max(y0,to[1])+ry,b=Math.min(y0,to[1])-ry
 let total=0
 for(let cell of cells){
  if(cell.left>r||cell.right<l||cell.up<b||cell.down>t)continue
  for(let v=cell.j;v<cell.j+block;v++)for(let k=v*W+cell.i,end=k+block;k<end;k++)if(valid[k]){
   let u=(x[k]-x0)/rx,w=(y[k]-y0)/ry
   const f=len===0?0:Math.max(0,Math.min(1,(u*dx+w*dy)/len))
   u-=f*dx;w-=f*dy
   const d=1-u*u-w*w
   if(d>0){op(k,d,u);total++}
  }
 }
 return total
}
export function layoutLength(E,L){return (L+E)*.001}
export function cutFile(depth,mapX,fromX,toX,travel,foot,tilt,p,grit,E){
 let any=false
 if(travel<1e-6)return false
 const count=Math.max(1,Math.ceil(Math.abs(toX-fromX)/Math.max(.075,foot.rx*.22)))
 for(let j=0;j<count;j++){
  const x=fromX+(toX-fromX)*(j+.5)/count
  for(let k=0;k<49;k++){
   const u=(x-mapX[k])/foot.rx
   if(Math.abs(u)>=1)continue
   const next=Math.min(E*.45,depth[k]+travel/count*(1-u*u)**2*grit*(.3+p)*(.45+.55*Math.sin(tilt)))
   if(next>depth[k]+1e-8){depth[k]=next;any=true}
  }
 }
 return any
}
