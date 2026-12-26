// Store removed material per column in mm. Limit cumulative loss to the extension.
export function abrade(depth,a,b,travel,r,tilt,p,grit,E){
 let n=Math.ceil(Math.abs(b-a)/8)||1,changed=false
 for(let j=1;j<=n;j++){
  let x=a+(b-a)*(j-.5)/n
  for(let k=0;k<49;k++){
   let u=(256+256*Math.sin((k/48-.5)*Math.PI)-x)/Math.max(32,r*1.9)
   if(Math.abs(u)>=1)continue
   let q=Math.min(E*.45,depth[k]+travel/n*(1-u*u)**2*grit*(.3+p)*(.45+.55*Math.sin(tilt)))
   if(q>depth[k]+1e-8){depth[k]=q;changed=true}
  }
 }
 return changed
}
export function trim(v,uv,depth,p,s){
 for(let i=0;i<v.length;i++){
  const k=i%49,t=1-uv[i][1],end=i+49*(54-(Math.floor(i/49)%55))
  const limit=Math.max(0,Math.min(depth[k],v[end][1]-p.L-.24))
  const loss=limit*t**2
  v[i][1]-=loss
  uv[i][1]+=loss/(p.L+s.E)
 }
}
