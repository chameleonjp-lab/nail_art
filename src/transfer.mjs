// Nail coordinates are fractions of the painted surface. The UV of a filed
// free edge moves inwards. Keep test points within the actual remaining face.
export const paths={
 water:['cut','soak','slide','place','dry','press','coat','coat2','cure','done'],
 sticker:['peel','place','trim','press','coat','cure','done'],
 gel:['peel','place','press','trim','cure','done']
}
export const holdTime=700 // accelerated practice, not a product instruction
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const finite=(...values)=>values.every(Number.isFinite)
const onNail=p=>p&&finite(p.x,p.y)&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1

export function newSheet(kind,edge=0){
 if(!Object.hasOwn(paths,kind)||!finite(edge)||edge<0||edge>.46)throw Error('invalid transfer setup')
 return {kind,phase:paths[kind][0],edge,angle:0,pattern:0,covered:0}
}
function next(s){
 const row=paths[s.kind],i=row.indexOf(s.phase)
 if(i<0||!row[i+1])return s
 return {...s,phase:row[i+1],covered:0}
}
export function prepFraction(s,p){
 if(!p||!finite(p.x,p.y,p.startX,p.startY,p.duration)||p.duration<0)return 0
 // Input is on the 320 by 92 preparation tray, not the 3D nail.
 const {x,y,startX:x0,startY:y0}=p
 if(x>320||x<0||p.interrupted||Math.abs(y0-46)>39||Math.abs(y-46)>46)return 0
 if(s.phase==='soak')return Math.abs(x0-86)<48&&Math.hypot(x-x0,y-y0)<33?clamp(p.duration/holdTime,0,1):0
 if(s.phase==='peel'||s.phase==='slide')return Math.abs(x0-86)<49&&x>=185&&x<=297?clamp((x-x0)/122,0,1):0
 if(s.phase==='cut'||s.phase==='trim')return x0>=4&&x0<=92&&Math.abs(y-46)<36?clamp((x-x0)/165,0,1):0
 return 0
}
export function prep(s,p){
 return prepFraction(s,p)===1?next(s):s
}
export function disc(s){
 const gel=s.kind==='gel'
 return gel?{x:s.x,y:(s.y+s.edge)/2,rx:.445,ry:(s.y-s.edge)/2}
   :{x:s.x,y:s.y,rx:.245,ry:.14}
}
export function fits(s){
 if(!onNail(s))return false
 const {x,y,rx,ry}=disc(s)
 if(s.kind==='gel')return s.y>=.78&&s.y<=1&&Math.abs(x-.5)<=.055
 if(y-ry<s.edge+.012||y+ry>.99)return false
 return s.kind==='sticker'?x>=.108&&x<=.892:x-rx>=.01&&x+rx<=.99
}
export function needsTrim(s){
 return s.kind==='gel'||s.kind==='sticker'&&Math.abs(s.x-.5)+disc(s).rx>.5
}
export function confirm(s){
 if(s.phase==='cure')return next(s)
 if(s.phase!=='place'||!fits(s))return s
 const a=next(s)
 return a.phase==='trim'&&!needsTrim(s)?next(a):a
}
// Targets represent residual water, edge lift or missing transparent coverage.
// A decal that crosses the side is trimmed at the side, moving its targets in.
export function targets(s){
 if(!onNail(s))return []
 const {x,y,rx,ry}=disc(s),at=(u,v)=>({x:clamp(x+u*rx,.065,.935),y:y+v*ry})
 if(s.phase==='dry')return [at(-.6,.2),at(.08,-.55),at(.59,.31)]
 if(s.phase==='press')return (s.kind==='gel'?[-.58,0,.58]:[0]).flatMap(v=>[at(-.76,v),at(.76,v)])
 if(s.phase==='coat'||s.phase==='coat2')return [at(0,0),...Array.from({length:12},(_,i)=>{
   const a=i*Math.PI/6;return at(.93*Math.cos(a),.93*Math.sin(a))
 })]
 return []
}
function near(t,a,b,s){
 const dx=b.x-a.x,dy=(b.y-a.y)*1.75,x=t.x-a.x,y=(t.y-a.y)*1.75
 const k=clamp((x*dx+y*dy)/(dx*dx+dy*dy||1),0,1)
 const r=s.phase==='press'&&s.kind==='gel'?.205:s.phase==='dry'?.125:.15
 return Math.hypot(x-k*dx,y-k*dy)<r
}
export function trace(s,points,release=true){
 if(!points?.length)return s
 if(s.phase==='place'){
  const p=points.at(-1)
  return onNail(p)?{...s,x:p.x,y:p.y}:s
 }
 const sites=targets(s)
 if(!sites.length)return s
 let covered=s.covered,prev,start
 for(const p of points){
  if(!onNail(p)){prev=start=null;continue}
  start??=p
  const {rx}=disc(s)
  for(const [i,t] of sites.entries()){
   if(covered&(1<<i))continue
   if(s.phase==='press'){
    if(Math.abs(start.x-s.x)>.35*rx||Math.abs(start.y-t.y)>(s.kind==='gel'?.15:.10))continue
    const sign=i%2?1:-1
    if(sign*(p.x-start.x)<Math.min(.38*rx,.65*Math.abs(t.x-s.x)))continue
   }
   if(near(t,prev||p,p,s))covered|=1<<i
  }
  prev=p
 }
 if(release&&covered===(1<<sites.length)-1)return next(s)
 return covered===s.covered?s:{...s,covered}
}


// Lift is only a temporary elastic shape in the preview. Edge separation
// responds to local pressure, not to visits to the side view.
export function previewLift(s,u,v){
 if(!s||s.x==null||s.kind!=='gel'||!['place','press'].includes(s.phase))return 0
 const {x,y,rx,ry}=disc(s),a=(u-x)/rx,b=(v-y)/ry
 if(Math.abs(a)>1||Math.abs(b)>1)return 0
 const edge=Math.min(1,Math.min(u,1-u,v-s.edge,s.y-v)*25)
 let remaining=1
 for(let i=0;i<3;i++){
  if(s.covered&(1<<(i*2+Number(a>0)))){
   const d=Math.abs(b-(i-1)*.58)
   remaining*=clamp((d-.16)/.44,0,1)
  }
 }
 return Math.max(0,edge)*remaining*.00065*a*a
}
