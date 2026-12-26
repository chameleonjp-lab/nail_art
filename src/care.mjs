// All lengths and rates refer to the virtual nail, never to a clinical or product setting.
export const clamp=(v,l=0,h=1)=>Math.min(h,Math.max(l,v))
export const mold=e=>e==='builder'||e==='acrylic'
export const dip=e=>['powder','tipPowder','powderVeil','clearDip'].includes(e)
export const lift=(e,v)=>e==='off'&&v>=6
export const abrasion=(e,v)=>['sand','thin','fill','seam','refine'].includes(e)||e==='off'&&v===2
export function seal(u){
 const qty=u.bond??100,angle=u.entry??45
 const voids=clamp((90-qty)*.01)+clamp((Math.abs(angle-45)-12)*.013)
 return {voids,overflow:qty>115,ok:!voids&&qty<=115,front:clamp(u.seat/100*(.7+.3*qty/100))}
}
export function mix(liquid,elapsed){
 const ratio=clamp(liquid/150,.6,1.4),set=clamp(elapsed/(28000*ratio))
 return {flow:(1-set)**2*ratio,hardness:set}
}
const W=128,H=224,COUNT=W*H
export function dipEdge(u,x,tip){
 const tilt=(u.dipAngle-45)*.004*(x-.5)
 return clamp(u.immersion/100*((tip?.109+.117*(2*x-1)**2:1.07)+tilt),0,1)
}
export class Field{
 constructor(effect,variant,u){
  this.e=effect;this.v=variant;this.u=u
  this.amount=new Float32Array(COUNT)
  this.heights=new Float32Array(COUNT)
  this.columns=new Uint8Array(W)
  this.lanes=new Float32Array(3)
  this.peel=0
 }
 snapshot(){return {amount:this.amount.slice(),heights:this.heights.slice(),columns:this.columns.slice(),lanes:this.lanes.slice(),peel:this.peel}}
 restore(v){if(v)for(let key of ['amount','heights','columns','lanes','peel'])this[key]=typeof v[key]==='number'?v[key]:v[key].slice()}
 soften(){
  const a=this.heights,t=a.slice()
  for(let y=1;y<H-1;y++)for(let i=y*W+1;i<(y+1)*W-1;i++){
   a[i]=t[i]*.32+.17*(t[i+1]+t[i-1]+t[i+W]+t[i-W])
   this.amount[i]=clamp(a[i]/28)
  }
 }
 touch(keys,x,y,last,now=performance.now()){
  const e=this.e,v=this.v,u=this.u,A=this.amount,B=this.heights
  if(dip(e))return
  if(lift(e,v)){
   if(!Number.isFinite(x+y))return
   const edge=v===7?1-y/896:x/512
   if(v===6&&u.sheet==='gel'){
    const lane=clamp(Math.floor(y*3/896),0,2)
    if(!last&&edge>this.lanes[lane]+.08||last&&last[2]===false)return false
    if(last&&Math.floor(last[1]*3/896)===lane&&edge>=last[0]/512&&last[0]/512<=this.lanes[lane]+.08){
     this.lanes[lane]=Math.max(this.lanes[lane],clamp(edge+.035))
     this.peel=Math.min(...this.lanes)
     for(let i=0;i<COUNT;i++)if(Math.floor((i>>7)*3/H)===lane)A[i]=clamp(88*(this.lanes[lane]-(i%W)/127)+.4)
    }
    return true
   }
   if(!last&&edge>this.peel+.08||last&&last[2]===false)return false
   if(last)this.peel=Math.max(this.peel,clamp(edge+.035))
   for(let i=0;i<COUNT;i++)A[i]=clamp(88*(this.peel-(v===7?1-(i>>7)/223:(i%128)/127))+.4)
   return true
  }
  const dx=last?(x-last[0])/4:0,dy=last?(y-last[1])/4:0
  const dist=Math.hypot(dx,dy)
  if(mold(e)&&!last&&!u.smooth)this.started=now
  const age=now-(this.started??now)
  const flow=e==='builder'?1:mix(u.liquid??150,age).flow
  if(mold(e))this.firm=mix(u.liquid??150,age).hardness
  const changed=new Set()
  for(let k of keys)changed.add((k>>9)*W+((k&255)>>1))
  const inc=(.14+Math.min(.5,dist/20))*(.5+(u.grind??50)/100)
  const smooth=mold(e)&&u.smooth,moving=smooth&&dist>.05
  const deltas=moving?new Float32Array(COUNT):null
  for(let i of changed){
   const col=i%W,row=i>>7
   if(i<0||i>=COUNT)continue
   if(e==='root'){
    if(row<191)continue
    this.columns[col]=Math.max(this.columns[col],Math.round(clamp((row-190)/30)*255))
   }
   if(mold(e)){
    const d=clamp(1-((col-x/4)/16)**2-((row-y/4)/18)**2)
    const edge=clamp(Math.min(row,H-1-row,col,W-1-col)/12)
    if(moving){
     const to=clamp(row+Math.round(clamp(dy,-8,8)),0,H-1)*W+clamp(col+Math.round(clamp(dx,-8,8)),0,W-1)
     const shift=Math.min(1,dist/4)*B[i]*.46*d*flow*edge
     deltas[i]-=shift;deltas[to]+=shift
    }else if(!smooth){
     const r=e==='acrylic'?(u.liquid??150)/150:1
     const delta=(u.bead??50)*(.45+.7*d)*flow*edge/r**1.6
     B[i]=Math.min(450,B[i]+delta*(last?clamp(dist/6):2.2))
    }
    A[i]=clamp(B[i]/28)
   }else if(abrasion(e,v))A[i]=Math.min(1,A[i]+(last&&dist>.08?inc:0))
   else if(e==='off'&&v>0)A[i]=clamp(A[i]+((i*71%101)/100+.8)*([0,.89,.4,.72,.52,.6][v]))
   else A[i]=1
  }
  if(deltas)for(let i=0;i<COUNT;i++){B[i]=clamp(B[i]+deltas[i],0,450);A[i]=clamp(B[i]/28)}
  return true
 }
 immerse(){
  const a=this.amount
  for(let x=0;x<W;x++){
   const depth=dipEdge(this.u,x/127,this.e==='tipPowder')*H
   for(let y=0;y<H;y++)a[y*W+x]=Math.max(a[y*W+x],clamp(depth-y))
  }
 }
 displacement(i,h=0){
  const a=this.amount[i],e=this.e
  if(e==='root')return 155*Math.exp(-1*(((i>>7)-199-this.columns[i%128]*.078)/4)**2)
  if(mold(e))return this.heights[i]
  if(e==='fill')return -h*.8*a
  if(e==='thin')return -h*.5*a
  if(e==='refine')return -h*.25*a
  if(e==='off')return -h*a+(lift(e,this.v)&&this.peel>0?Math.max(0,1-Math.abs(a-.35)*1.6)*750*(a>0&&a<1?1:0):0)
  if(e==='extend'||dip(e)||e==='patch'||e==='patchPowder')return a*(e==='extend'?90:e==='clearDip'?24:e==='patch'?45:56)
  return 0
 }
}
