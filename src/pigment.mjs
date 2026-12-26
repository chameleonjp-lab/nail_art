// Three broad channels, equal scattering approximation with a dark reflectance floor.
function ks(n){
 let x=n/255,r=.018+.982*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 return (1-r)**2/(2*r)
}
function channel(k){
 let r=Math.max(0,(1/(1+k+Math.sqrt(k*k+2*k))-.018)/.982)
 return Math.round(255*(r<=.0031308?r*12.92:1.055*r**(1/2.4)-.055))
}
export const pigment=a=>a.map(ks)
export function mix(a,b,t){return a.map((v,i)=>channel(v+(b[i]-v)*t))}
export function error(a,b){
 let r=(a[0]+b[0])/512
 return (2+r)*(a[0]-b[0])**2+4*(a[1]-b[1])**2+(3-r)*(a[2]-b[2])**2
}
export function search(colors,goal){
 let best=Infinity,found
 for(let i=0;i<colors.length;i++)for(let j=i+1;j<colors.length;j++){
  let a=colors[i],b=colors[j]
  // Bounds on the remaining channel errors safely prune monotonic intervals.
  function test(lo,hi,l,h){
   let bound=0
   for(let c=0;c<3;c++){
    let d=Math.max(0,Math.min(l[c],h[c])-goal[c],goal[c]-Math.max(l[c],h[c]))
    bound+=(c===1?4:2)*d*d
   }
   if(bound>=best)return
   let mid=(lo+hi)>>1,m=mix(a,b,mid/100),e=error(m,goal)
   if(e<best){best=e;found=[i,j,mid]}
   if(mid>lo)test(lo,mid-1,l,m)
   if(mid<hi)test(mid+1,hi,m,h)
  }
  test(0,100,mix(a,b,0),mix(a,b,1))
  if(!best)return found
 }
 return found
}
export function robust(data){
 let colors=[]
 for(let i=0;i<data.length;i+=4)if(data[i+3]>=240)colors.push([...data.slice(i,i+3)])
 if(!colors.length)return null
 let median=[0,1,2].map(i=>colors.map(c=>c[i]).sort((a,b)=>a-b)[colors.length>>1])
 colors.sort((a,b)=>error(a,median)-error(b,median))
 return {color:colors[0],noisy:error(colors.at(-1),colors[0])>3600}
}
