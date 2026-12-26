// These limits apply to the simulated training model. They are not salon settings.
export function fitCheck(step,u){
 if(!Number.isFinite(u.width)||Math.abs(u.width-100)>2)return '幅を98〜102%に合わせます。'
 if(!Number.isFinite(u.tilt)||Math.abs(u.tilt)>2)return '傾きを−2〜2°に合わせます。'
 if(step.kind==='form'){
  // The same central slot depth and transverse curvature used by formBoard.
  const land=1.4-u.notch*.027, curvature=(u.curl/55)*(100/u.width)**2
  if(!Number.isFinite(land)||land<.1||land>.83)return '切り込みを調整します。35%付近で切り口を確認します。'
  if(!Number.isFinite(curvature)||Math.abs(curvature-1)>.23)return '巻き込みを調整します。55%付近で先端の弧を確認します。'
 }
 return ''
}
// Check the material above the model, not the curvature of the natural nail.
// Ignore intentional relief on the art course and compare corresponding sides.
export function inspectProfile(a,course){
 const coating=a.layer?.heightMap,edge=a.file
 let ledge=0,side=0,step=0,peak=0
 if(edge)for(let k=1;k<edge.length;k++)ledge=Math.max(ledge,Math.abs(edge[k]-edge[k-1]))
 if(coating&&[8,11,12,13,14,16].includes(course)){
  const w=16,h=28,g=new Float32Array(w*h)
  for(let j=0;j<448;j++)for(let i=0;i<256;i++){
   g[(j>>4)*w+(i>>4)]+=coating[j*256+i]/256000
  }
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
   const k=y*w+x
   peak=Math.max(peak,g[k])
   side=Math.max(side,Math.abs(g[k]-g[y*w+w-1-x]))
   step=Math.max(step,Math.abs(g[k]-(g[k-1]+g[k+1]+g[k-w]+g[k+w])/4))
  }
 }
 const valid=[ledge,side,step,peak].every(Number.isFinite)
 const faults=[!valid&&'形状を再確認',ledge>.4&&'先端に段差',step>.18&&'表面に急な凹凸',side>.32&&'左右の厚みに差',peak>.88&&'材料の盛りすぎ'].filter(Boolean)
 const details=['先端の段差 '+ledge.toFixed(2)+' mm']
 if(coating&&[8,11,12,13,14,16].includes(course))details.push('厚みの左右差 '+side.toFixed(2)+' mm','局所の凹凸 '+step.toFixed(2)+' mm')
 return {valid,ok:!faults.length,details:details.join(' ／ '),faults:faults.join('、'),ledge,step,side,peak}
}
// Explicit, reversible finishing aid. Never change the layer saved for Back/Retry.
export function levelSurface(a,report){
 if(!report?.valid)return
 if(report.ledge>.4){
  const copy=a.file.slice()
  for(let j=1;j<49;j++)copy[j]=Math.max(copy[j],copy[j-1]-.32)
  for(let j=47;j>=0;j--)copy[j]=Math.max(copy[j],copy[j+1]-.32)
  a.file=copy
 }
 if(report.step>.18||report.side>.32||report.peak>.88){
  const old=a.layer,layer=document.createElement('canvas')
  layer.width=old.width;layer.height=old.height;layer.getContext('2d').drawImage(old,0,0)
  if(old.optics)layer.optics=old.optics
  const h=old.heightMap,tmp=new Float32Array(h.length),next=h.slice()
  // Moving average along both axes, restricted to the raised material.
  for(let k=0;k<h.length;k++){
   const x=k%256,r=Math.min(255,x+14),l=Math.max(0,x-14)
   let sum=0
   for(let i=l;i<=r;i++)sum+=h[k-x+i]
   tmp[k]=sum/(r-l+1)
  }
  for(let k=0;k<h.length;k++){
   const y=k>>8,b=Math.min(447,y+14),t=Math.max(0,y-14),mirror=k+255-2*(k%256)
   let sum=0
   for(let i=t;i<=b;i++)sum+=tmp[k+(i-y)*256]
   next[k]=Math.min(h[k],h[mirror]+250,750,Math.round(sum/(b-t+1)))
  }
  layer.heightMap=next;a.layer=layer
 }
}
// Compare each section of the current coat to the surface saved before painting.
export function paintStats(left,right,newH,oldH,french){
 let total=[0,0,0],changed=[0,0,0],outside=0
 for(let j=0;j<42;j++)for(let i=0;i<24;i++){
  const x=(i+.5)/24,y=(j+.5)/42,n=4*(j*24+i),zone=i>>3
  const h=Math.floor(y*448)*256+Math.floor(x*256)
  const mark=(newH?.[h]||0)>(oldH?.[h]||0)||[0,1,2,3].some(k=>Math.abs(left[n+k]-right[n+k])>2)
  const limit=(171-322*x*(1-x))/896
  if(french&&y>limit){if(mark&&y>limit+.047)outside++;continue}
  total[zone]++
  if(mark)changed[zone]++
 }
 const zones=total.map((n,i)=>Math.floor(100*changed[i]/n))
 const painted=Math.floor(100*changed.reduce((a,b)=>a+b)/total.reduce((a,b)=>a+b))
 const ok=painted>=(french?65:70)&&zones.every(v=>v>=(french?42:50))&&outside<20
 return {zones,painted,ok,outside}
}
