import {structurePass,structural,pinchPoint} from './structure.mjs'
import {Field,mold,dip,abrasion,lift,clamp} from './care.mjs'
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
 if(e==='loose')c.fillRect(0,781,512,80)
 else if(e==='root')c.fillRect(0,765,512,131)
 else if(e==='patch'||e==='patchPowder'||e==='patchBase')c.fillRect(80,365,352,132)
 else if(e==='seam')c.fillRect(0,y-60,512,95)
 else if(e==='extend')c.fillRect(0,0,512,y)
 else if(e==='tipPowder'){c.beginPath();c.moveTo(0,0);c.lineTo(0,190);c.quadraticCurveTo(256,1,512,190);c.lineTo(512,0);c.fill()}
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
export const radii={towel:88,loose:36,direct:68,ivory:56,rose:62,sand:68,refine:68,acrylic:65,builder:65,patchBase:52,powderVeil:100,clearDip:100,root:48,dust:85,wipe:90,oil:95,base:80,top:82,matte:82,thin:71,fill:69,patch:54,patchPowder:54,powder:100,tipPowder:68,extend:72,off:82,seam:53}
export function makePass(effect,image,state,dim,ink,s={u:{},v:0}){
 if(structural(effect))return structurePass(effect,image,state,dim,s)
 const field=new Field(effect,s.v,s.u)
 const e=effect,a=panel(),b=panel(),c=a.getContext('2d'),d=b.getContext('2d'),mini=panel(32,56)
 const y=Math.min(760,Math.round(896*(state.E+1.55)/(dim.L+state.E)))
 const goal=target(e,y),total=areaOf(goal,mini),mask=panel(128,224),overlay=panel(),out=panel()
 const m=mask.getContext('2d'),o=overlay.getContext('2d'),view=out.getContext('2d')
 const pristine=panel();pristine.getContext('2d').drawImage(image,0,0)
 c.drawImage(image,0,0);d.drawImage(image,0,0)
 if(e==='sand'||e==='refine'){
  d.fillStyle='#fbefd633';d.fillRect(0,0,512,896)
 }else if(mold(e)){
  d.fillStyle=e==='builder'?'#ffe2d85d':'#ffebdc91';d.fillRect(0,0,512,896)
 }else if(e==='towel'){
  for(let i=0;i<68;i++){
   const x=(i*133)%512,y=(i*283)%896
   c.beginPath();c.ellipse(x,y,9,15,.12,0,7);c.fillStyle='#89c7ecab';c.fill()
   c.beginPath();c.arc(x-3,y-6,4,0,7);c.fillStyle='#fff8ed';c.fill()
  }
 }else if(e==='loose'){
  for(let i=0;i<44;i++){
   const x=12*i,y=815+Math.sin(i*.62)*13
   c.beginPath();c.moveTo(x,y+23);c.lineTo(x+6,y-19);c.lineTo(x+14,y+15)
   c.fillStyle='#fff5dc';c.fill();c.strokeStyle='#b06d65';c.lineWidth=2;c.stroke()
  }
 }else if(e==='root'){
  c.fillStyle='#ffe5d9aa';c.fillRect(0,765,512,131)
  for(let i=0;i<50;i++){c.fillStyle='#bb897a44';c.fillRect(i*10,805+9*Math.sin(i*.57),7,90)}
 }else if(e==='dust')stipple(c,670,['#fff8ebac','#fffbe4d4','#77485882'],4)
 else if(e==='patch'||e==='patchPowder'){
  c.strokeStyle='#97465d';c.lineWidth=5;c.beginPath();c.moveTo(87,420);c.lineTo(201,447);c.lineTo(262,420);c.lineTo(356,451);c.lineTo(431,437);c.stroke()
  d.fillStyle='#f8decc77';d.fillRect(0,0,512,896)
  if(e==='patch'){
   d.strokeStyle='#fff8e55f';d.lineWidth=2
   for(let i=-200;i<700;i+=10){d.beginPath();d.moveTo(i,365);d.lineTo(i+132,497);d.moveTo(i,365);d.lineTo(i-132,497);d.stroke()}
  }else if(e==='patchPowder')stipple(d,2200,['#fffbef75','#99696452'])
 }else if(e==='off'||e==='fill'||e==='thin'){
  if(e==='off'&&[1,3,4,5].includes(s.v)){
   stipple(c,4600,['#fffce6aa','#78384d33'],s.v===4?4:2)
   c.strokeStyle='#fff8ed99';c.lineWidth=2
   for(let j=0;j<43;j++){let x=(j*113)%480,y=(j*57)%861;c.beginPath();c.moveTo(x,y);c.lineTo(x+13,y+17);c.lineTo(x+8,y+33);c.stroke()}
  }
  natural(d)
  if(e==='off'&&s.u.sheet==='gel'&&state.sheetBase?.layer)d.drawImage(state.sheetBase.layer,0,0)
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
 }else if(e==='powderVeil'||e==='clearDip'){
  if(e==='powderVeil'){
   d.beginPath();d.moveTo(0,190);d.quadraticCurveTo(256,1,512,190);d.lineTo(512,896);d.lineTo(0,896);d.fillStyle='#e4a7a5';d.fill()
  }else {d.fillStyle='#fff5df1b';d.fillRect(0,0,512,896)}
  stipple(d,3800,['#fffbe568','#dfd9d356'],1.8)
 }else if(e==='powder'||e==='tipPowder'){
  d.fillStyle=e==='tipPowder'?'#fff8ef':ink;d.fillRect(0,0,512,896);stipple(d,16000,['#fffae75f','#fff8ed61','#37172d21'],2)
 }else {
  d.fillStyle=e==='oil'?'#ffdcab30':e==='base'?'#fff4e72a':'#ffffff09';d.fillRect(0,0,512,896)
 }
 if(abrasion(e,s.v)){
  for(let i=0;i<2400;i++){
   const x=i*177.235%555-32,y=i*67.3%896
   d.strokeStyle=i%2?'#fff2e84c':'#85516a23';d.lineWidth=i%5?.65:1.2
   d.beginPath();d.moveTo(x,y);d.lineTo(x+23+9*Math.sin(i),y+9*Math.cos(i*.01));d.stroke()
  }
 }
 // Gently tint untreated areas only on the work surface.
 c.save();c.globalAlpha=.19;c.drawImage(goal,0,0,512,896);c.restore()
 function paint(full=false){
  view.drawImage(a,0,0);o.clearRect(0,0,512,896);o.drawImage(b,0,0)
  o.globalCompositeOperation='destination-in';o.drawImage(full?goal:mask,0,0,512,896);o.globalCompositeOperation='source-over'
  view.drawImage(overlay,0,0)
  if(e==='root'){
   for(let i=0;i<128;i++){
    const y=789+field.columns[i]*.31
    view.fillStyle='#b871618c';view.fillRect(i*4,y-1,4,7)
    view.fillStyle='#ffede4e2';view.fillRect(i*4,y+4,4,9)
   }
  }
  if(abrasion(e,s.v)){
   for(let i=0;i<1400;i++){
    const k=(i*2819)%28672
    if(field.amount[k]>.01){view.fillStyle=i%3?'#fffbefb0':'#d6baa87d';view.fillRect(k%128*4,(k>>7)*4,i%4+1,i%4+1)}
   }
  }
  if(lift(e,s.v)&&s.u.sheet==='gel'){
   for(const [i,edge] of field.lanes.entries())if(edge>0&&edge<1){
    view.fillStyle='#fff9efcc';view.fillRect(edge*512-3,i*896/3,6,896/3)
   }
  }else if(lift(e,s.v)&&field.peel>0&&field.peel<1){
   const side=s.v===6,x=side?field.peel*512:0,y=side?0:(1-field.peel)*896
   view.fillStyle='#7330444c';view.fillRect(x-9,y-9,side?17:530,side?914:17)
   view.fillStyle='#fff9efcc';view.fillRect(x-3,y-3,side?6:520,side?900:6)
  }
  return out
 }
 function transfer(){
  const data=m.createImageData(128,224)
  for(let i=0;i<field.amount.length;i++)data.data[i*4+3]=field.amount[i]*255
  m.putImageData(data,0,0);m.save();m.globalCompositeOperation='destination-in';m.drawImage(goal,0,0);m.restore()
  if(['patch','patchPowder','extend'].includes(e)){
   const alpha=m.getImageData(0,0,128,224).data
   for(let i=0;i<field.amount.length;i++)if(!alpha[4*i+3])field.amount[i]=0
  }
 }
 function coverTexels(keys,x,y,last){
  const r=field.touch(keys,x,y,last)
  transfer();return r
 }
 function line(x,y,x0=x,y0=y){
  m.save();m.scale(.25,.25);m.lineCap='round';m.lineWidth=radii[e]*2;m.strokeStyle='#fff'
  m.beginPath();m.moveTo(x0,y0);m.lineTo(x+.01,y+.01);m.stroke()
  m.restore();m.save();m.globalCompositeOperation='destination-in';m.drawImage(goal,0,0);m.restore()
 }
 function finish(){
  const result=panel(),dest=result.getContext('2d')
  dest.drawImage(b,0,0)
  if(['patchBase','patch','patchPowder','seam','tipPowder','extend'].includes(e)){
   dest.clearRect(0,0,512,896);dest.drawImage(pristine,0,0)
   paint(true);dest.drawImage(overlay,0,0)
  }
  if(mold(e)||dip(e)||['fill','thin','refine'].includes(e)){
   dest.drawImage(pristine,0,0)
   paint();dest.drawImage(overlay,0,0)
  }
  const prior=state.layer
  if(prior?.optics&&!['off','fill','thin'].includes(e))result.optics=prior.optics
  if(prior?.heightMap||mold(e)||dip(e)||['patch','patchPowder','extend'].includes(e)){
   const h=result.heightMap=new Uint16Array(256*448)
   for(let k=0;k<h.length;k++){
    const original=prior?.heightMap?.[k]||0,i=(k>>9)*128+((k&255)>>1)
    h[k]=clamp(Math.round(original+(e==='root'?0:field.displacement(i,original))),0,4000)
   }
  }
  return result
 }
 return {paint,line,coverTexels,finish,field,immerse(){field.immerse();transfer()},soften(){for(let i=0;i<10;i++)field.soften();transfer()},full(){m.drawImage(goal,0,0)
   const values=m.getImageData(0,0,128,224).data
   for(let i=0;i<field.amount.length;i++)field.amount[i]=values[i*4+3]/255
   field.columns.fill(255)
  },save(){let pre=panel(128,224);pre.getContext('2d').drawImage(mask,0,0);pre.data=field.snapshot();return pre},
  undo(pre){field.restore(pre.data);m.clearRect(0,0,512,896);m.drawImage(pre,0,0)},coverage:()=>Math.min(100,Math.round(100*areaOf(mask,mini)/total)),radius:radii[e]}
}
export function frenchLimit(x){return 171-322*x*(1-x)}
export function clipTip(field){
 for(let y=0;y<448;y++)for(let x=0;x<256;x++)if(2*y>frenchLimit(x/255))field[y*256+x]=0
}
// Material controls are illustrative, normalized to the selected nail.
export function sculpt(v,uv,s,p){
 if(s.pinch&&p)for(const point of v)pinchPoint(point,s,p)
 if(!s.rise&&!s.round&&!s.polishWear)return
 for(let i=0;i<v.length;i++){
  const [u,w]=uv[i],t=1-w,edge=Math.abs(2*u-1)
  if(s.round)v[i][1]-=s.round*.01*t**6*(.38+.62*edge**2)
  if(i>=v.length/2)continue
  if(s.polishWear){
   const o=s.polishWear[Math.round(w*223)*128+Math.round(u*127)]
   v[i][2]-=.048*o;v[i][0]*=1-.019*o*edge**8
  }
  if(!s.rise)continue
  const f=s.peak/100,q=t<f?t/f:(1-t)/(1-f)
  v[i][2]+=s.rise*.01*(1-edge**2)**1.5*(q*q*(3-2*q))
 }
}
