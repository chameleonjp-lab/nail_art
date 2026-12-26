// Coordinates follow the existing nail UVs. y=0 is the distal edge.
export function panel(w=512,h=896){
 const a=document.createElement('canvas');a.width=w;a.height=h;return a
}
function stipple(c,n,colors,r=3){
 let seed=360
 const rng=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<n;i++){
  c.fillStyle=colors[i%colors.length];c.beginPath();c.arc(rng()*512,rng()*896,.6+r*rng(),0,7);c.fill()
 }
}
function target(e,y){
 const a=panel(128,224),c=a.getContext('2d');c.scale(.25,.25)
 c.fillStyle='#fff'
 if(e==='root')c.fillRect(0,765,512,131)
 else if(e==='patch'||e==='patchPowder')c.fillRect(80,365,352,132)
 else if(e==='seam')c.fillRect(0,y-60,512,95)
 else if(e==='extend')c.fillRect(0,0,512,y)
 else if(e==='tipPowder'){c.beginPath();c.moveTo(0,0);c.lineTo(0,205);c.quadraticCurveTo(256,6,512,205);c.lineTo(512,0);c.fill()}
 else c.fillRect(0,0,512,896)
 return a
}
function natural(c){
 const g=c.createLinearGradient(0,0,0,896)
 ;['#ffede2','#de9895','#eaa6a1','#e49a9a','#f7c7c0'].forEach((v,i)=>g.addColorStop([0,.1,.43,.82,1][i],v))
 c.fillStyle=g;c.fillRect(0,0,512,896)
}
function areaOf(a,mini){
 const c=mini.getContext('2d',{willReadFrequently:true})
 c.clearRect(0,0,32,56);c.drawImage(a,0,0,32,56)
 const bytes=c.getImageData(0,0,32,56).data;let n=0
 for(let k=3;k<bytes.length;k+=4)n+=bytes[k]
 return n
}
export const radii={root:48,dust:85,wipe:90,oil:95,base:80,top:82,matte:82,thin:71,fill:69,patch:54,patchPowder:54,powder:100,tipPowder:68,extend:72,off:82,seam:53}
export function makePass(effect,image,state,dim,ink){
 const e=effect,a=panel(),b=panel(),c=a.getContext('2d'),d=b.getContext('2d'),mini=panel(32,56)
 const y=Math.min(760,Math.round(896*(state.E+1.55)/(dim.L+state.E)))
 const goal=target(e,y),total=areaOf(goal,mini),mask=panel(128,224),overlay=panel(),out=panel()
 const m=mask.getContext('2d'),o=overlay.getContext('2d'),view=out.getContext('2d')
 c.drawImage(image,0,0);d.drawImage(image,0,0)
 if(e==='root'){
  c.fillStyle='#ffe5d9aa';c.fillRect(0,765,512,131)
  for(let i=0;i<50;i++){c.fillStyle='#bb897a44';c.fillRect(i*10,805+9*Math.sin(i*.57),7,90)}
 }else if(e==='dust')stipple(c,670,['#fff8ebac','#fffbe4d4','#77485882'],4)
 else if(e==='patch'||e==='patchPowder'){
  c.strokeStyle='#97465d';c.lineWidth=5;c.beginPath();c.moveTo(87,420);c.lineTo(201,447);c.lineTo(262,420);c.lineTo(356,451);c.lineTo(431,437);c.stroke()
  d.fillStyle='#f8decc77';d.fillRect(0,0,512,896)
  if(e==='patch'){
   d.strokeStyle='#fff8e55f';d.lineWidth=2
   for(let i=-200;i<700;i+=10){d.beginPath();d.moveTo(i,365);d.lineTo(i+132,497);d.moveTo(i,365);d.lineTo(i-132,497);d.stroke()}
  }else stipple(d,2200,['#fffbef75','#99696452'])
 }else if(e==='off'||e==='fill'||e==='thin'){
  natural(d)
  if(e!=='off'){d.globalAlpha=e==='thin'?.45:.12;d.drawImage(a,0,0);d.globalAlpha=1;stipple(d,2000,['#fffde94f','#ae80644d'],1.3)}
 }else if(e==='seam'){
  c.fillStyle='#f1cacc';c.fillRect(0,0,512,y)
  c.fillStyle='#935f6377';c.fillRect(0,y-8,512,9)
 }else if(e==='extend'){
  c.fillStyle='#e0b378';c.fillRect(0,0,512,y)
  c.fillStyle='#875d3f'
  for(let i=0;i<512;i+=32)c.fillRect(i,0,i===256?4:1.5,y)
  for(let i=y;i>=0;i-=40)c.fillRect(0,i,512,2)
  d.fillStyle='#ffebdfb8';d.fillRect(0,0,512,y)
 }else if(e==='powder'||e==='tipPowder'){
  d.fillStyle=e==='tipPowder'?'#fff8ef':ink;d.fillRect(0,0,512,896);stipple(d,16000,['#fffae75f','#fff8ed61','#37172d21'],2)
 }else {
  d.fillStyle=e==='oil'?'#ffdcab30':e==='base'?'#fff4e72a':'#ffffff09';d.fillRect(0,0,512,896)
 }
 // Gently tint untreated areas only on the work surface.
 c.save();c.globalAlpha=.19;c.drawImage(goal,0,0,512,896);c.restore()
 function paint(full=false){
  view.drawImage(a,0,0);o.clearRect(0,0,512,896);o.drawImage(b,0,0)
  o.globalCompositeOperation='destination-in';o.drawImage(full?goal:mask,0,0,512,896);o.globalCompositeOperation='source-over'
  view.drawImage(overlay,0,0);return out
 }
 function coverTexels(keys){
  const data=m.getImageData(0,0,128,224)
  for(const k of keys){
   const j=((k>>9)*128+((k&255)>>1))*4
   data.data[j]=data.data[j+1]=data.data[j+2]=data.data[j+3]=255
  }
  m.putImageData(data,0,0);m.save();m.globalCompositeOperation='destination-in';m.drawImage(goal,0,0);m.restore()
 }
 function line(x,y,x0=x,y0=y){
  m.save();m.scale(.25,.25);m.lineCap='round';m.lineWidth=radii[e]*2;m.strokeStyle='#fff'
  m.beginPath();m.moveTo(x0,y0);m.lineTo(x+.01,y+.01);m.stroke()
  m.restore();m.save();m.globalCompositeOperation='destination-in';m.drawImage(goal,0,0);m.restore()
 }
 function finish(){
  const result=panel(),dest=result.getContext('2d')
  dest.drawImage(b,0,0)
  if(['patch','patchPowder','seam','tipPowder','extend'].includes(e)){
   dest.clearRect(0,0,512,896);dest.drawImage(a,0,0)
   paint(true);dest.drawImage(overlay,0,0)
  }
  if(state.layer?.heightMap){
    const src=state.layer.heightMap
    result.heightMap=['thin','fill'].includes(e)?src.map(v=>Math.round(v*(e==='thin'?.5:.18))):src
  }
  return result
 }
 return {paint,line,coverTexels,finish,full(){m.drawImage(goal,0,0)},save(){let pre=panel(128,224);pre.getContext('2d').drawImage(mask,0,0);return pre},
  undo(pre){m.clearRect(0,0,512,896);m.drawImage(pre,0,0)},coverage:()=>Math.min(100,Math.round(100*areaOf(mask,mini)/total)),radius:radii[e]}
}
export function frenchLimit(x){return 171-322*x*(1-x)}
export function clipTip(field){
 for(let y=0;y<448;y++)for(let x=0;x<256;x++)if(2*y>frenchLimit(x/255))field[y*256+x]=0
}
// Material controls are illustrative, normalized to the selected nail.
export function sculpt(v,uv,s){
 if(!s.rise&&!s.round)return
 for(let i=0;i<v.length;i++){
  const [u,w]=uv[i],t=1-w,edge=Math.abs(2*u-1)
  if(s.round)v[i][1]-=s.round*.01*t**6*(.38+.62*edge**2)
  if(i>=v.length/2||!s.rise)continue
  const f=s.peak/100,q=t<f?t/f:(1-t)/(1-f)
  v[i][2]+=s.rise*.01*(1-edge**2)**1.5*(q*q*(3-2*q))
 }
}
export function accent(tx,art,x,y,ink){
 const ctx=tx.getContext('2d')
 ctx.save()
 if(art===27||art===28){
  const angle=(x/512-.5)*Math.PI*.8
  ctx.translate(256,y);ctx.rotate(angle)
  ctx.fillStyle=ink+'46';ctx.fillRect(-1500,-1500,3000,3000)
  for(let i=-115;i<=115;i+=2){
   ctx.beginPath();ctx.moveTo(-900,i+ (art===28?560:0))
   ctx.quadraticCurveTo(0,i-(art===28?560:0),900,i+(art===28?560:0))
   ctx.strokeStyle='rgba(255,243,214,'+(.85*Math.exp(-(i*i)/1820))+')';ctx.lineWidth=2.5;ctx.stroke()
  }
 }else if(art===30||art===31){
  const g=ctx.createLinearGradient(x-330,y-120,x+330,y+120)
  ;(art===30?['#715661','#ffe1cf','#956645','#fff9e5','#775548']:['#6bc9d5','#febaea','#ffffbf','#afa7fc','#52e8d1']).forEach((v,i)=>g.addColorStop(i/4,v))
  ctx.fillStyle=g;ctx.globalAlpha=art===30?.91:.6;ctx.fillRect(0,0,512,896)
 }
 ctx.restore()
}
