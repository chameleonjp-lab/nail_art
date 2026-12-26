import * as T from 'three'
import {clamp,mold,dip,abrasion,lift,seal} from './care.mjs'
import {bow} from './forms.mjs'
import {button,tag} from './service-ui.js'

export function formBoard(p,a,o){
 const g=new T.BufferGeometry(),positions=[],uv=[],indices=[],width=p.W+5.8,length=a.E+3
 for(let i=0;i<=36;i++)for(let j=0;j<=52;j++){
  const t=i/36,q=j/26-1,x=q*width/2
  const wing=Math.exp(-1*((Math.abs(x)-p.W*.44)/.51)**2)
  const cut=o.notch*.027*(1-q*q+wing)
  const y=p.L-1.4+cut+t*(length-cut)
  const z=-bow(y,p.L)-.42-(o.curl/55)*(p.R-Math.sqrt(Math.max(.06,p.R*p.R-x*x)))
  positions.push(x,y,z);uv.push(j/52,t)
  const k=i*53+j
  if(i*j)indices.push(k-54,k-53,k,k-54,k,k-1)
 }
 const canvas=document.createElement('canvas')
 canvas.width=360;canvas.height=720
 const ctx=canvas.getContext('2d')
 const grad=ctx.createLinearGradient(0,0,360,0)
 ;['#c28d4c','#ffe9ba','#edbf77','#c59656'].forEach((c,i)=>grad.addColorStop(i/3,c))
 ctx.fillStyle=grad;ctx.fillRect(0,0,360,720)
 for(let i=-12;i<=12;i++){
  ctx.fillStyle=i===0?'#95264e':'#885335'
  ctx.fillRect(180+360*i/width,0,i===0?3:1.4,720)
 }
 for(let i=0;i<=length;i++){
  ctx.fillStyle='#885335';ctx.fillRect(0,i*720/length,360,(i%5===0?1.8:1.1)*15/length)
  if(i%5===0){ctx.font='bold '+Math.min(30,490/length)+'px sans-serif';ctx.fillText(i,9,i*720/length-3)}
 }
 const map=new T.CanvasTexture(canvas);map.flipY=false;map.colorSpace=T.SRGBColorSpace
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals()
 const board=new T.Mesh(g,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.48}))
 board.scale.setScalar(.001);board.scale.x*=o.width/100
 board.rotation.x=o.tilt*Math.PI/180;board.position.z=-.001*(p.L-1.4)*Math.sin(board.rotation.x)
 board.userData.moving=true
 return board
}
export function seatPreview(n,p,s){
 const u=s.u,z=seal(u),c=n.material.map.image.getContext('2d')
 const angular=s.c===10&&s.v===2?8:u.entry
 n.rotation.x=angular*Math.PI/180*(1-u.seat/100)
 n.position.z=.0008*(1-u.seat/100)
 const start=s.form==='half'?Math.round(896*(s.draft.E+1.55)/(p.L+s.draft.E)):896
 const finish=s.form==='half'?start-.10*896:start*(s.draft.E/(p.L+s.draft.E))
 const y=start-(start-finish)*z.front,half=clamp(.17+z.front*.91)*256
 const glue=c.createLinearGradient(256,start,256,y-2)
 glue.addColorStop(0,'#bc59604f');glue.addColorStop(.86,'#f4b2a795');glue.addColorStop(1,'#fff2e5cc')
 c.beginPath();c.moveTo(256-half,start);c.lineTo(256-half,y+18*z.front)
 c.quadraticCurveTo(256,y-45*z.front,256+half,y+18*z.front);c.lineTo(256+half,start);c.closePath()
 c.fillStyle=glue;c.fill()
 c.lineWidth=3;c.strokeStyle=z.overflow?'#b62e42':'#fff1dcab';c.stroke()
 for(let i=0;i<Math.ceil(z.voids*10)&&z.front>.12;i++){
  const X=256+Math.sin(i*37)*half*.65,Y=start-(start-y)*(.29+(i*13%19)/32)
  c.beginPath();c.ellipse(X,Y,10+i%4*3,17+i%4*3,.42,0,Math.PI*2)
  c.fillStyle='#fff8dcbb';c.fill();c.strokeStyle='#a75c5e';c.stroke()
  c.fillStyle='white';c.beginPath();c.arc(X-3,Y-7,4,0,Math.PI*2);c.fill()
 }
 n.material.map.needsUpdate=true
}
export function careHint(st,s,pass,hint,finish){
 const u=s.u,e=st.effect
 if(st.type==='seat'){
  const z=seal(u)
  hint.textContent=z.overflow?'端にはみ出しています。量を減らします。':z.voids?'気泡が残っています。量と角度を合わせ直します。':u.seat===100?'隙間を埋めました。':'密着させながら接着面を確認します。'
 }
 if(st.type!=='rub')return
 const manual=mold(e)||dip(e)||lift(e,s.v)||abrasion(e,s.v)
 finish.hidden=manual
 if(manual)hint.textContent='作業範囲 '+u.cover+'% ／ 目標 '+st.minimum+'%'
 if(dip(e)&&u.immersion>0)hint.textContent+='　深さを0%に戻して引き上げます。'
 if(e==='acrylic'&&pass?.field.firm>0)hint.textContent+='　玉の硬さ '+Math.round(pass.field.firm*100)+'%'
}
export function careControls(st,s,slider,box,repaint,refresh,get){
 const u=s.u,e=st.effect
 if(st.kind==='form'){
  slider('切り込み','notch',0,100,'%',repaint)
  slider('巻き込み','curl',20,85,'%',repaint)
  tag('small','裏側から切り口を確認し、先端から曲がり方を確認できます。',box)
 }
 if(st.type==='seat'&&!(s.c===10&&s.v===2)){
  slider('材料量','bond',50,140,'%',repaint)
  slider('下ろす角度','entry',10,75,'°',repaint)
 }
 if(dip(e)){
  const change=()=>{const pass=get();pass.immerse();u.mask=pass.save();refresh()}
  slider('浸す角度','dipAngle',25,65,'°',change)
  slider('沈める深さ','immersion',0,100,'%',change)
  button('引き上げる',()=>{
   const b=box.querySelector('input[aria-label="沈める深さ"]');b.value=0;b.oninput()
  },box)
 }
 if(mold(e)){
  slider('筆に取る量','bead',10,90,'%',()=>{})
  if(e==='acrylic'){
   slider('粉100に対する液','liquid',90,210,'',()=>{})
   tag('small','模型の初期比率は一製品の例です。硬さは時間を縮めた演出です。',box)
  }
  const btn=button(u.smooth?'材料を追加する':'筆で材料を動かす',()=>{
   u.smooth=!u.smooth;btn.textContent=u.smooth?'材料を追加する':'筆で材料を動かす'
  },box)
  if(e==='builder')button('筆跡をなじませる',()=>{
   const pass=get();pass.soften()
   u.mask=pass.save();refresh()
  },box)
 }
 if(abrasion(e,s.v))slider('削る強さ','grind',15,90,'%',()=>{})
}
export function surfacePreview(n,pass,st,s){
 const f=pass.field,e=f.e,v=f.v
 if(!e||!['root','patch','patchPowder','extend','off'].includes(e)&&!mold(e)&&!dip(e)&&!abrasion(e,v))return
 const g=n.geometry,pos=g.attributes.position,uv=g.attributes.uv
 f.base??=pos.array.slice()
 const h=(s.draft.cap?s.draft:s.draft.natural)?.layer?.heightMap
 for(let k=0;k<49*55;k++){
  const u=uv.getX(k),w=uv.getY(k),i=Math.round(w*223)*128+Math.round(u*127)
  const t=h?.[Math.round(w*447)*256+Math.round(u*255)]||0
  const o=f.amount[i],loss=e==='refine'?o*.048:e==='seam'?o*.036:0
  const z=f.displacement(i,t)-1000*loss
  pos.setZ(k,f.base[k*3+2]+z*.000001)
  if(e==='refine')pos.setX(k,f.base[k*3]*(1-.019*o*Math.abs(2*u-1)**8))
 }
 if(abrasion(e,v)){
  const t=pass.coverage()/100;n.material.roughness=.21+.56*t;n.material.clearcoat=.88-.86*t
 }
 pos.needsUpdate=true;g.computeVertexNormals()
}
