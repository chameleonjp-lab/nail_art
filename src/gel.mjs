// Virtual brush. p is normalized, angle measured from the nail plane.
// Low/high viscosity endpoints from US20110256079, example 1. Intermediate curve is illustrative.
export function brushFilm(p,angle,speed,eta,load,distance){
 const flat=Math.cos(angle*Math.PI/180),v=Math.max(0,Math.min(160,speed))
 const high=eta===22.76?2.372:eta===7.5?1.858:eta===.735?.64:eta*.25
 const mu=high+(eta-high)/(1+(v*(1+p)/12)**1.24)
 const width=(.68+.62*p)*(.76+.36*flat)
 const depth=90*load*Math.exp(-distance/48)*(1.32-.73*p)*(.84+.23*flat)*
   (1.34/(1+v/55))*(.76+.24*Math.sqrt(mu/10))
 return {width,aspect:.23+.38*flat,depth:Math.min(200,depth),mu}
}
// Conservative four-neighbour leveling with no flux at edges.
export function settle(a,w,passes){
 let tmp=new Float32Array(a.length)
 for(let k=0;k<passes;k++){
  for(let i=0;i<a.length;i++){
   let x=i%w,h=a[i]
   tmp[i]=h+.20*((x?a[i-1]:h)+(x<w-1?a[i+1]:h)+(a[i-w]??h)+(a[i+w]??h)-4*h)
  }
  a.set(tmp)
 }
}
export const absorb=x=>1-Math.exp(-x/46)
export function deposit(field,x,y,rx,ry,depth,ridge){
 const w=256
 for(let j=Math.max(0,Math.floor(y-ry));j<=Math.min(447,y+ry);j++)
 for(let i=Math.max(0,Math.floor(x-rx));i<=Math.min(255,x+rx);i++){
  let u=(i-x)/rx,v=(j-y)/ry,d=1-u*u-v*v
  if(d<=0)continue
  let z=depth*Math.min(1,d*4)*(.97-.12*u*u+ridge*Math.sin(i*1.34))
  field[j*w+i]=Math.max(field[j*w+i],z)
 }
}
