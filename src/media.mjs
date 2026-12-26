// Wet overlay, protected backing, tape and relief. Written layers are immutable.
import {brushFilm} from './gel.mjs'
const W=256,H=448,N=W*H,TAU=2*Math.PI
const clamp=(x,l=0,h=1)=>x<l?l:x>h?h:x
const num=(x,f)=>Number.isFinite(x)?x:f
const rgb=(s,f)=>/^#[\da-f]{6}$/i.test(s)?[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)):f
const tone=(c,g)=>[c[0]*g,c[1]*g,c[2]*g]
function texture(n){
 n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b)
 return ((n^(n>>>16))>>>0)/4294967296
}
function canvas(w=W,h=H){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c
}
function composite(dst,wet,reserve){
 const c=dst.getContext('2d')
 if(wet.base)c.drawImage(wet.base,0,0)
 const temp=canvas(),g=temp.getContext('2d')
 g.putImageData(new ImageData(wet.rgba,W,H),0,0);c.drawImage(temp,0,0,dst.width,dst.height)
 if(reserve){
  const tape=g.createImageData(W,H),d=tape.data
  for(let k=0;k<N;k++)if(reserve[k]){
   let j=k*4,rim=(reserve[k-1]&&reserve[k+1]&&reserve[k-W]&&reserve[k+W])?0:1
   d[j]=rim?232:87;d[j+1]=rim?251:198;d[j+2]=rim?249:200;d[j+3]=rim?244:148+18*Math.sin(k%W)
  }
  g.putImageData(tape,0,0);c.drawImage(temp,0,0,dst.width,dst.height)
 }
 temp.width=0
}
function makeWet(old){
 return {base:old?.wet?old.wet.base:old||null,rgba:old?.wet?.rgba.slice()||new Uint8ClampedArray(N*4)}
}
function point(p){
 return {x:p.x/2-.5,y:p.y/2-.5,rx:clamp(num(p.rx,16)*.5,.72,350),ry:clamp(num(p.ry,num(p.rx,16))*.5,.72,350),
   force:clamp(num(p.force,.5)),speed:clamp(num(p.speed,8),0,160)}
}
function inside(x,y){return x>=0&&x<W&&y>=0&&y<H}
// Preserve velocity, pressure, corners, radius and reversals to within 0.6 UV cells.
function simplify(path){
 if(path.length<4)return path
 const out=[path[0]]
 function segment(a,b){
  if(a+1<b){
   const p=path[a],q=path[b],dx=q.x-p.x,dy=q.y-p.y,len=dx*dx+dy*dy
   let max=1,at=-1,prev=0
   for(let j=a+1;j<b;j++){
    const k=path[j],x=k.x-p.x,y=k.y-p.y,t=len?clamp((x*dx+y*dy)/len):0
    const ex=x-t*dx,ey=y-t*dy
    let err=Math.max((ex*ex+ey*ey)/.36,
      Math.abs(k.rx-p.rx-(q.rx-p.rx)*t)/.62,Math.abs(k.ry-p.ry-(q.ry-p.ry)*t)/.62,
      Math.abs(k.force-p.force-(q.force-p.force)*t)/.08,Math.abs(k.speed-p.speed-(q.speed-p.speed)*t)/12)
    if(t<prev)err+=2
    if(err>max){max=err;at=j}
    prev=t
   }
   if(at>0){segment(a,at);segment(at,b);return}
  }
  out.push(path[b])
 }
 segment(0,path.length-1)
 return out
}
function sampling(path,fn,spacing=.31){
 let prev=path[0],distance=0
 fn(prev,0,0,0)
 for(let i=1;i<path.length;i++){
  const next=path[i],dx=next.x-prev.x,dy=next.y-prev.y,len=Math.hypot(dx,dy)
  if(len<.01)continue
  const steps=Math.ceil(len/Math.max(.65,spacing*Math.min(prev.rx,prev.ry,next.rx,next.ry)))
  for(let j=1;j<=steps;j++){
   const t=j/steps
   distance+=len/steps
   fn({x:prev.x+dx*t,y:prev.y+dy*t,rx:prev.rx*(1-t)+next.rx*t,ry:prev.ry*(1-t)+next.ry*t,
       force:prev.force*(1-t)+next.force*t,speed:prev.speed*(1-t)+next.speed*t},dx/steps,dy/steps,distance)
  }
  prev=next
 }
}
// Semi-Lagrangian brush drag with alpha-weighted pigment.
function drag(s,path,blend){
 if(!s.hadWet||!s.flow)return
 const {rgba,mask,heights,reserve}=s,substrate=s.wet.base?.heightMap
 const temp=new Uint8ClampedArray(rgba.length),z=new Uint16Array(N)
 sampling(path,(p,dx,dy)=>{
  if(!dx&&!dy)return
  const {x,y,rx,ry}=p,xl=Math.max(0,Math.floor(x-rx)),xr=Math.min(W-1,Math.ceil(x+rx))
  const yt=Math.max(0,Math.floor(y-ry)),yb=Math.min(H-1,Math.ceil(y+ry))
  if(xl>xr||yt>yb)return
  const stepscale=clamp((.48+p.force)*s.flow**.35,.08,1)
  const hd=Math.hypot(dx,dy),ox=-dy/hd*rx*.38,oy=dx/hd*ry*.38
  for(let j=yt;j<=yb;j++)for(let i=xl;i<=xr;i++){
   const k=i+W*j,b=k*4
   const falloff=1-((i-x)/rx)**2-((j-y)/ry)**2
   if(falloff<=0||reserve?.[k])continue
   const f=falloff**.7*stepscale,spread=blend?.39:0
   let a=0,r=0,g=0,blue=0,h=0
   for(let l=blend?-1:0;l<=(blend?1:0);l++){
    const x1=i-dx*f+(l*ox),y1=j-dy*f+(l*oy),u=Math.floor(x1),v=Math.floor(y1)
    const share=l===0?1-2*spread*f:spread*f
    for(let sy=0;sy<2;sy++)for(let sx=0;sx<2;sx++){
     let ix=u+sx,iy=v+sy,key=ix+iy*W
     if(!inside(ix,iy)||reserve?.[key])key=k
     const wt=(sx?x1-u:1-x1+u)*(sy?y1-v:1-y1+v)*share
     const idx=key*4,aq=rgba[idx+3]*wt
     a+=aq;r+=aq*rgba[idx];g+=aq*rgba[idx+1];blue+=aq*rgba[idx+2]
     h+=wt*(heights[key]-(substrate?.[key]||0))
    }
   }
   if(!a&&!rgba[b+3])continue
   temp[b]=a?r/a:0;temp[b+1]=a?g/a:0;temp[b+2]=a?blue/a:0;temp[b+3]=a
   z[k]=clamp(Math.round(h+(substrate?.[k]||0)),0,2400)
   if(temp[b+3]!==rgba[b+3]||temp[b]!==rgba[b]||temp[b+1]!==rgba[b+1]||temp[b+2]!==rgba[b+2]||z[k]!==heights[k])mask[k]=255
  }
  for(let j=yt;j<=yb;j++)for(let i=xl;i<=xr;i++){
   const k=i+W*j,b=k*4
   if(mask[k]&&1-((i-x)/rx)**2-((j-y)/ry)**2>0){
    rgba[b]=temp[b];rgba[b+1]=temp[b+1];rgba[b+2]=temp[b+2];rgba[b+3]=temp[b+3];heights[k]=z[k]
   }
  }
 })
}
function spread(s){
 if(!s.hadWet)return
 const {rgba,heights,mask,reserve}=s,substrate=s.wet.base?.heightMap
 const src=rgba.slice(),oldZ=heights.slice(),steps=s.tool==='ink'?4:5
 const w=clamp(.2*(7.5/s.eta)**.18,.1,.24)
 for(let k=0;k<N;k++){
  if(reserve?.[k])continue
  const b=k*4,x=k%W
  let o=1,a=0,r=0,g=0,blue=0,z=0
  for(let d=0;d<4;d++){
   const dir=d===0?-1:d===1?1:d===2?-W:W
   let l=k
   for(let t=0;t<steps;t++){
    l+=dir
    if(l<0||l>=N||d===0&&x<=t||d===1&&x>=W-1-t||reserve?.[l])break
    const weight=w*(t===0?.35:.65/(steps-1))
    const f=weight*src[l*4+3]
    o-=weight;a+=f;r+=f*src[l*4];g+=f*src[l*4+1];blue+=f*src[l*4+2]
    z+=weight*(oldZ[l]-(substrate?.[l]||0))
   }
  }
  const f=o*src[b+3]
  a+=f
  if(!a)continue
  rgba[b]=(r+f*src[b])/a;rgba[b+1]=(g+f*src[b+1])/a;rgba[b+2]=(blue+f*src[b+2])/a
  rgba[b+3]=a
  heights[k]=Math.round((substrate?.[k]||0)+z+o*(oldZ[k]-(substrate?.[k]||0)))
  if(rgba[b+3]!==src[b+3]||rgba[b]!==src[b]||rgba[b+1]!==src[b+1]||rgba[b+2]!==src[b+2]||heights[k]!==oldZ[k])mask[k]=255
 }
}
function printProfile(u,v,pattern,thick){
 const a=Math.atan2(v,u),r=Math.hypot(u,v)
 let dist,detail
 if(pattern===1){
  const h=Math.abs(u),l=(h-.46)/.43,m=(v+.27+h*.3)/.43,p=(h-.33)/.31,q=(v-.31)/.38
  dist=Math.min((Math.hypot(l,m)-1)*.43,(Math.hypot(p,q)-1)*.31,Math.hypot(u*5,v)-.35)
  detail=Math.min(Math.abs(Math.sin(8*a))*r,Math.abs(dist+.115),Math.abs(u))
 }else if(pattern===2){
  const q=(a+TAU*2+TAU/12)%(TAU/6)-TAU/12
  const h=Math.cos(q)*r,t=Math.abs(Math.sin(q)*r)
  dist=Math.min(Math.max(t-.04,h-.96),Math.max(Math.abs(h-t-.48)-.042,t-.22),Math.max(Math.abs(h-t-.24)-.04,t-.15),r-.15)
  detail=Math.min(t,Math.abs(r-.12))
 }else{
  const spoke=.5+.5*Math.cos(5*a+.35)
  dist=r-(.29+.62*Math.sqrt(spoke))
  detail=Math.min(Math.abs(r-.19),Math.abs(r-.095),r>.21&&r<.62?Math.abs(Math.sin(a*2.5+.175))*r*.55:1)
 }
 return {dist,edge:clamp(1-Math.abs(dist)/thick)+clamp(-dist/thick)*clamp(1-detail/thick)}
}
const single=new Set(['stamp','reverse','sticker','flower','film','stencil','dot','drop'])
const plate=new Set(['stamp','reverse','sticker','stencil','flower','film'])
const pen=new Set(['sheer','brush','duo','dry','thread'])
function deposit(s,path){
 const {rgba,heights,mask,tool,color,color2,angle,pattern,flow,seed}=s
 const masks=(tool==='tape'||tool==='stencil')
 if(!masks&&flow<=0)return
 if(masks&&!s.reserve)s.reserve=new Uint8Array(N)
 const reserve=s.reserve,relief=heights.slice()
 const ca=Math.cos(angle),sa=Math.sin(angle)
 if(single.has(tool))path=[path.at(-1)]
 if(tool==='thread'&&path.length>1)path=[path[0],path.at(-1)]
 let length=0
 for(let i=1;i<path.length;i++)length+=Math.hypot(path[i].x-path[i-1].x,path[i].y-path[i-1].y)
 const set=plate.has(tool),brush=pen.has(tool)
 const petal=tool==='petal'&&length>0
 const cx=path.at(-1).x-path[0].x,cy=path.at(-1).y-path[0].y
 const axis=Math.hypot(cx,cy)||1,stemX=-cy/axis,stemY=cx/axis
 const extra=tool==='spray'?(.25+.015*s.distance):1
 sampling(path,(p,dx,dy,travel)=>{
  const t=travel/(length||1),force=p.force
  const size=tool==='thread'?clamp(.7/(1+p.speed/80+length/230),.18,.65):tool==='shell'?1-.78*t:tool==='petal'?(.48+.52*Math.sin(Math.PI*t)**.65):extra
  const rx=Math.max(.78,p.rx*size),ry=Math.max(.78,p.ry*size)
  const xa=Math.max(0,Math.floor(p.x-rx)),xb=Math.min(W-1,Math.ceil(p.x+rx)),ya=Math.max(0,Math.floor(p.y-ry)),yb=Math.min(H-1,Math.ceil(p.y+ry))
  const film=brush?brushFilm(force,s.angleDeg,p.speed,s.eta,flow,travel/20):null
  const tx=dx/rx,ty=dy/ry,arc=Math.hypot(tx,ty),nx=arc?-ty/arc:ca,ny=arc?tx/arc:sa
  for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++){
   const k=x+y*W,b=4*k
   if(reserve?.[k]&&!masks)continue
   const ex=(x-p.x)/rx,ey=(y-p.y)/ry,d=1-ex*ex-ey*ey
   if(d<=0)continue
   const u=ex*ca+ey*sa,v=-ex*sa+ey*ca
   if(masks){
    if(tool==='stencil'&&s.art!==5&&printProfile(u,v,pattern,.03).dist<=0)continue
    reserve[k]=255;mask[k]=255;continue
   }
   const speck=texture(k+seed),edge=clamp(d*Math.min(rx,ry)*.66),r=Math.sqrt(1-d)
   const transverse=(ex*nx+ey*ny),ridge=Math.sin(transverse*rx*1.64)
   let col=color,alpha=1,dz=0
   if(brush){
    const hair=clamp(.95-.14*transverse**2+(.045+.075*force)*ridge,.48,1)
    dz=film.depth*hair*edge*(tool==='thread'?.38:1)
    alpha=1-Math.exp(-dz/(tool==='sheer'?165:33))
    if(tool==='dry'){
     const cut=texture(Math.floor((x+seed)/3)+Math.floor(y/3)*8191)
     if(ridge<-.57||cut<.21)continue
     alpha*=.5+.45*speck;dz*=.4
    }else if(tool==='duo'){
     const mix=clamp(.5+.82*u+.038*ridge)
     col=[color[0]+(color2[0]-color[0])*mix,color[1]+(color2[1]-color[1])*mix,color[2]+(color2[2]-color[2])*mix]
    }
   }else if(set){
    if(tool==='film'){
     if(Math.abs(u*.83+v*.28)>.56||Math.abs(v*.8-u*.16)>.72||u+v>.84||-u+.7*v>.93)continue
     const facet=clamp(.45+.32*u-.2*v+Math.floor(3*u+2*v)*.12)
     col=[102+149*facet,235-82*facet,227+15*Math.sin(5*facet)];alpha=.64*edge*flow;dz=42*edge
    }else if(tool==='flower'){
     const a=Math.atan2(v,u),vein=Math.cos((5+pattern)*a)
     const bound=.24+.72*Math.sqrt(Math.max(0,(vein+1)*.5))+.024*(speck-.5)
     if(r>bound)continue
     if(r<.18)col=[224+22*speck,162+47*speck,61+42*speck]
     else col=tone(color,.8+.18*r+.1*Math.sin(vein*39+4*r)+.09*speck)
     alpha=flow*clamp((bound-r)*16)*(.82+.18*speck);dz=r<.18?114:32+39*(bound-r)+6*speck
    }else{
     const profile=printProfile(u,v,pattern,clamp(1.34/Math.min(rx,ry),.047,.24))
     const line=clamp(profile.edge)
     if(line<=0&&(tool==='stamp'||profile.dist>=0))continue
     const pressure=clamp(.76+force*.6-.64*(Math.abs(u)**3)-.25*Math.max(0,.15-force))
     if(tool==='sticker'){
      const wrinkle=Math.max(0,Math.sin(22*v+9*u)-.84)*(1-force)*r
      const bubble=clamp(1-((u-.34)**2+(v+.18)**2)/.014)*(1-force)
      col=tone(line>.38?color:color2,1+wrinkle+.5*bubble);alpha=.93*flow;dz=60+410*wrinkle+155*bubble
     }else{
      col=line>.2?color:color2
      alpha=flow*pressure*(tool==='stamp'?line:.94)
      if(speck>pressure+.14)continue
      dz=17*alpha
     }
    }
   }else if(tool==='sponge'||tool==='spray'){
    const pore=texture((x>>1)+(y>>1)*4099+seed)
    const saturation=Math.exp(-travel/155)
    alpha=tool==='spray'?Math.exp(-3.3*(1-d))*(.17+.64*speck)*flow*edge/(extra**1.42):
     flow*saturation*(.2+.68*pore)*(.64+.36*speck)*d**1.45
    dz=28*alpha
   }else if(tool==='foil'){
    const flake=texture((x>>2)+(y>>2)*799+seed),pressed=clamp(.18+.74*force+.25*d)
    if(flake*.73+speck*.27>pressed)continue
    col=tone(color,.82+.12*flake+.19*Math.sin(x*.22+y*.07));alpha=.95*flow*edge;dz=12*edge
   }else if(tool==='dot'||tool==='bloom'||tool==='ink'){
    const ink=tool==='ink'
    const boundary=clamp(d*7+(.08*Math.sin(.44*x)+.11*Math.sin(.42*y))*(ink?1:0))
    alpha=flow*boundary*(ink?.21+.64*Math.exp(-42*(d-.2)**2):tool==='bloom'?.57+.41*d:1)
    dz=(ink?18:53)*flow*Math.sqrt(d)
   }else if(tool==='clear'){
    let zmax=0
    for(let j=-4;j<=4;j+=4)for(let i=-4;i<=4;i+=4)if(inside(x+i,y+j))zmax=Math.max(zmax,relief[k+i+j*W])
    col=[245,251,255];alpha=flow*.07*edge;dz=flow*edge*(132+Math.min(215,(zmax-relief[k])*.8))
   }else if(tool==='drop'){
    const dome=Math.sqrt(d),rim=Math.exp(-170*(r-.92)**2)
    const glint=Math.exp(-46*((u+.33)**2+(v+.37)**2))+.57*Math.exp(-95*((u-.47)**2+(v-.48)**2))
    dz=Math.min(1270,rx*38)*dome*flow
    col=rim>.17?[68,47,68]:[250,255,255];alpha=clamp(.024+.18*rim+.29*glint)*edge*flow
   }else if(tool==='quilt'){
    const q=1-Math.abs(u)-Math.abs(v)
    if(q<=0)continue
    const cushion=Math.sin(Math.PI*.5*q)**.65
    alpha=flow*.94*clamp(q*12);dz=740*flow*cushion
    col=tone(color,.77+.23*cushion)
   }else if(tool==='petal'){
    const side=petal?Math.abs(ex*stemX+ey*stemY):r
    const lip=petal?.48*clamp((.16-t)/.16)*r:0
    const cup=(.32+.72*Math.exp(-19*(side-.63)**2)+lip)*(1-.46*force)
    dz=flow*730*cup*edge*(1-.36*t);alpha=flow*.96*edge
    col=tone(color,.79+.21*side+.09*t+.035*Math.sin(side*16))
   }else if(tool==='knit'){
    const fibre=.91+.06*ridge+.07*speck
    alpha=flow*.95*edge;dz=flow*446*fibre*Math.sqrt(d);col=tone(color,fibre)
   }else if(tool==='shell'){
    alpha=flow*.63*edge;dz=flow*695*Math.sqrt(d)*(1-.82*t)
    col=tone(color,.8+.18*d+.07*t)
   }else{
    alpha=flow*.92*edge;dz=flow*610*Math.sqrt(d)*(1-.32*force)
   }
   const opacity=clamp(alpha),amount=Math.round(255*clamp(Math.max(opacity,dz/780)))
   if(amount<=mask[k])continue
   mask[k]=amount
   const prior=(1-opacity)*(s.prior?.[b+3]||0)/255,total=prior+opacity
   if(total)for(let c=0;c<3;c++)rgba[b+c]=((s.prior?.[b+c]||0)*prior+col[c]*opacity)/total
   rgba[b+3]=total*255
   heights[k]=clamp(Math.round(relief[k]+dz),0,2400)
  }
 },tool==='thread'?.105:tool==='shell'?.17:.31)
}
export function media(old,op,params={}){
 const dest=canvas(512,896),mask=dest.mask8=new Uint8Array(N)
 const heights=dest.heightMap=old?.heightMap?.slice()||new Uint16Array(N)
 if(op==='cure'&&!old?.reserve){
  if(old)dest.getContext('2d').drawImage(old,0,0)
  return dest
 }
 const wet=makeWet(old)
 const s={wet,mask,heights,rgba:wet.rgba,prior:old?.wet?.rgba,hadWet:!!old?.wet,reserve:old?.reserve?.slice(),
  art:params.art|0,tool:params.tool||'brush',angle:num(params.angle,0)*Math.PI/180,angleDeg:clamp(num(params.inclination,55),0,90),
  color:rgb(params.color,[191,47,111]),color2:rgb(params.color2,[255,239,209]),pattern:clamp(params.pattern|0,0,2),
  flow:clamp(num(params.flow,.8)),seed:params.seed|0,eta:clamp(num(params.eta,7.5),.735,22.76),distance:clamp(num(params.distance,50),10,100)}
 if(op==='lift'){
  if(s.reserve)mask.set(s.reserve)
  s.reserve=null
 }else if(op==='bloom')spread(s)
 else if(op==='stroke'){
  // Restart interpolation after each excursion. A single drag still has a single undo entry.
  const chunks=[]
  for(const p of params.points||[]){
   if(!Number.isFinite(p?.x)||!Number.isFinite(p?.y)||Math.abs(p.x)>=4096||Math.abs(p.y)>=4096)continue
   if(!chunks.length||p.breakBefore)chunks.push([])
   chunks.at(-1).push(point(p))
  }
  for(const chunk of single.has(s.tool)?chunks.slice(-1):chunks){
   const points=simplify(chunk)
   if(s.tool==='pull'||s.tool==='blend')drag(s,points,s.tool==='blend')
   else deposit(s,points)
  }
 }
 if(op==='cure'){
  const backing=canvas(512,896)
  composite(backing,wet)
  backing.heightMap=heights
  dest.wet=makeWet(backing)
 }else dest.wet=wet
 if(s.reserve)dest.reserve=s.reserve
 composite(dest,dest.wet,s.reserve)
 return dest
}
