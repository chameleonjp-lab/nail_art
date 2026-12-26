// Run from project root with node tests/structure.mjs.
import assert from 'node:assert/strict'
import {createCanvas as makeCanvas} from '@napi-rs/canvas'
import {begin,advance,ready,back,initStep,route,surfaceState,menu,catalog} from '../src/service.mjs'
import {makePass,radii,sculpt} from '../src/treatment.mjs'
import {shape,forms} from '../src/forms.mjs'
import {mapping,stamp,contact} from '../src/contact.mjs'
import {structural,smileAt} from '../src/structure.mjs'
import R from '../dist/R.json' with {type:'json'}
import L from '../dist/L.json' with {type:'json'}
const canvases=[]
function createCanvas(w,h){const el=makeCanvas(w,h);canvases.push(el);return el}
globalThis.document={createElement:()=>createCanvas(1,1)}
const fingers=[...L,...R],stats={routes:0,steps:0,passes:0,cancels:0,stops:0,geometry:0}
const ids=[20,21,22]
for(const n of [18,19,23,21.5])assert.throws(()=>route(n))
for(const c of ids){
 assert(menu.some(g=>g[1].includes(c))&&catalog[c])
 assert.throws(()=>route(c,1))
 const steps=route(c)
 assert.deepEqual(steps.filter(s=>structural(s.effect)).map(s=>s.effect),[['direct'],['ivory','rose'],['rose','ivory']][c-20])
 assert(!steps.some((s,j)=>j&&s.effect&&s.effect===steps[j-1].effect))
 if(c===20){
  assert(!steps.some(s=>s.type==='curve'||s.type==='fit'))
  for(const dose of [NaN,0,29,76,Infinity])assert(!ready({type:'slice'},{dose,cut:dose}))
 }else{
  assert(!steps.some(s=>s.type==='light'))
  assert.equal(steps.find(s=>s.type==='fit').kind,c===21?'form':'half')
  assert.equal(steps.find(s=>s.type==='curve').p[0],38)
  assert.equal(steps[steps.findIndex(s=>s.type==='curve')+1].type,'wait')
  assert.equal(steps.some(s=>s.type==='release'),c===21)
  for(const [left,right] of [[0,0],[50,0],[90,90],[39,48],[50,NaN]])assert(!ready({type:'curve'},{left,right}))
 }
}
// A high overall percentage cannot hide a missed seam or an omitted side.
for(const e of ['ivory','rose']){
 const state={E:13,smile:48},p=R[1],u={loaded:2}
 const pass=makePass(e,createCanvas(512,896),state,p,'',{u})
 const keys=[]
 for(let y=0;y<224;y++)for(let x=0;x<128;x++){
  const at=smileAt((x+.5)/128,state.E,p.L,state.smile)
  if(Math.abs((y+.5)/224-at)>.034)keys.push(y*512+x*2)
 }
 pass.coverTexels(keys,225,290,[192,300])
 assert(pass.coverage()>88&&!pass.analysis().ok)
 assert(pass.analysis().seam.every(n=>n===0))
}
function touchPass(p,s,st){
 const a=surfaceState(s.draft),u=s.u,direct=st.effect==='direct'
 const source=a.layer||createCanvas(512,896)
 const pass=makePass(st.effect,source,a,p,'#ffffff',s)
 const {v,uv,f}=shape(p,a.j,a.E,!a.naturalBase)
 const map=mapping(v.flat().map(i=>i*.001),uv.flat(),f.flat(),[1,0,0,0,0,1,0,0,0,0,1])
 const foot=contact(0,0,{},'rub',radii[st.effect]*p.W/256)
 let prev=null
 function dab(x,y){
  const index=Math.floor(y*448)*256+Math.floor(x*256)
  const to=[map.x[index],map.y[index]],keys=[]
  assert(map.valid[index])
  stamp(map,prev?.to||to,to,foot,k=>keys.push(k))
  const hit=pass.coverTexels(keys,x*512,y*896,prev?.last)
  prev=hit?{to,last:[x*512,y*896]}:null
  return hit
 }
 function update(){
  u.cover=pass.coverage();u.profile=pass.analysis()
  return ready(st,u)
 }
 assert(!dab(.5,.5))
 u.loaded=1
 if(!direct){assert(!dab(.5,.5));u.loaded=2}
 if(direct)assert(!dab(.1,.1))
 else if(st.effect==='ivory')assert(!dab(.5,.99))
 else assert(!dab(.5,.01))
 const seed=pass.save()
 const t=direct?.5:st.effect==='ivory'?.05:.90
 for(let j=0;j<4;j++)dab(.5,t)
 assert(!update())
 pass.undo(seed);prev=null
 assert(!update());assert.equal(u.cover,0);stats.cancels++
 // A real continuous path in projected millimetres. A disconnected touch
 // cannot spread the direct bead until it overlaps the first deposit.
 if(direct){
  dab(.5,.5);prev=null;assert(!dab(.03,.03));dab(.5,.5)
 }
 const rows=Math.max(14,Math.ceil((a.E+p.L)/(foot.diameter*.69)))
 for(let j=0;j<=rows;j++){
  const y=.012+.976*j/rows
  for(let i=0;i<=6;i++)dab(.02+.96*(j%2?6-i:i)/6,y)
 }
 if(direct&&!update()){
  prev=null;dab(.5,.5)
  for(let j=0;j<=16;j++){
   const y=.988-.976*j/16
   for(let i=0;i<=6;i++)dab(.02+.96*(j%2?6-i:i)/6,y)
  }
 }
 assert(update(),JSON.stringify({p:p.W,e:st.effect,report:u.profile}))
 assert(!ready({...st,effect:direct?'ivory':'direct'},u))
 const original=pass.save();pass.undo(seed);assert(!update());pass.undo(original);assert(update())
 const result=pass.finish()
 assert(result.heightMap.some(h=>h>35))
 if(!direct){
  for(let x=8;x<256;x+=23){
   const j=smileAt(x/255,a.E,p.L,a.smile)
   for(const y of [Math.floor((j-.03)*448),Math.ceil((j+.03)*448)]){
    const n=x+y*256,before=a.layer?.heightMap?.[n]||0
    if((y<j*448)===(st.effect==='ivory'))assert(result.heightMap[n]>before)
    else assert.equal(result.heightMap[n],before)
   }
  }
 }
 a.layer=result;stats.passes++
}
for(const c of ids)for(const [i,p] of fingers.entries()){
 const source={cap:true,E:[3,7,13,25,40][i%5],j:i===4?6:0,parts:[{u:.5}],pinch:{left:40,right:40}}
 const pre=structuredClone(source)
 const s=begin(c,0,1,source,null);initStep(s)
 for(const st of s.steps){
  assert.equal(s.steps[s.index],st)
  assert.equal(advance(s),'incomplete');stats.stops++
  const u=s.u
  Object.assign(u,{done:true,changed:true,cover:100,seat:100,seen:[1,2,3],width:100,tilt:0})
  if(st.type==='slice'){u.dose=52;assert(!ready(st,u));u.cut=52}
  if(st.type==='curve'){u.left=45;assert(!ready(st,u));u.right=47}
  if(st.smile){u.smile=99;assert(!ready(st,u));u.smile=i%2?25:65}
  if(structural(st.effect)){
   assert(!ready(st,u))
   touchPass(p,s,st)
  }
  u.blocked=1;assert.equal(advance(s),'incomplete');stats.stops++;u.blocked=false
  const status=advance(s)
  assert.equal(status,st.type==='inspect'?'finish':'next',st.title+' '+JSON.stringify(u.inspection))
  if(st.type==='curve'||st.type==='slice'){
   assert(back(s));assert(!ready(st,s.u))
   if(st.type==='curve'){assert(!s.draft.pinch);Object.assign(s.u,{left:45,right:47})}
   else{assert(!surfaceState(s.draft).dose);Object.assign(s.u,{cut:52,dose:52})}
   assert.equal(advance(s),'next')
  }
  stats.steps++
 }
 assert.deepEqual(source,pre)
 assert.equal(s.draft.cap,c!==20)
 stats.routes++
 for(const canvas of canvases.splice(0)){canvas.width=canvas.height=1}
 if(i===9)console.log(catalog[c][0],stats.routes)
}
for(const p of fingers)for(let j=0;j<forms.length;j++)for(const E of [3,13,25,40]){
 const {v,uv}=shape(p,j,E),original=v.map(q=>q.slice())
 sculpt(v,uv,{cap:true,pinch:{left:40,right:47},E},p)
 let n=0
 for(let k=0;k<v.length;k++){
  const a=v[k],b=original[k]
  if(b[1]<=p.L)assert(a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2])
  else if(b[0]!==0){assert(Math.abs(a[0])<Math.abs(b[0])&&a[2]<b[2]);n++}
  if(k<v.length/2)assert(a[2]>v[k+v.length/2][2])
 }
 assert(n>0);stats.geometry++
}
console.log(stats)
