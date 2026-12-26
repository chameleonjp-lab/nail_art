import assert from 'node:assert/strict'
import fs from 'node:fs'
import {recipe} from '../src/recipes.mjs'
import {info,track,operate,example} from '../src/art.js'
import {ready} from '../src/service.mjs'
import {createCanvas,ImageData} from '@napi-rs/canvas'
globalThis.ImageData=ImageData
globalThis.document={createElement:()=>createCanvas(1,1)}
const ids=[...fs.readFileSync('dist/index.html','utf8').matchAll(/\sid="([^"]+)"/g)].map(x=>x[1])
const dupes=ids.filter((x,k)=>ids.indexOf(x)!==k)
function trial(id,mode){
 let a=null,omitted=false,failedAt
 const run='course'
 for(const [index,s] of recipe(id).entries()){
  let lines=s.lines||[null],n=s.rule==='repeat'?2:1
  if(lines.length>n)omitted=true
  if(mode==='short')lines=lines.slice(0,n)
  if(mode==='repeat')lines=lines.map(()=>lines[0])
  for(const line of lines){
   const p=example(s,line,id),next=operate(a,s.tool,p)
   if(!track(next,a,id,run,s.tool,p.points)){failedAt=index;break}
   a=next
  }
  if(failedAt!=null)break
  if(s.lines){
   const next=operate(a,'advance')
   if(!track(next,a,id,run,'advance',[])){failedAt=index;break}
   a=next
  }
 }
 return {id,omitted,failedAt,done:!!info(a,id,run).done}
}
let corners=0
for(let notch of [0,100])for(let curl of [20,85])corners+=Number(ready({type:'fit',kind:'form'},{notch,curl,width:100,tilt:0}))
const simple=Array.from({length:44},(_,k)=>trial(k+1,'short'))
const pass=simple.filter(s=>s.done),shortcuts=pass.filter(s=>s.omitted).map(s=>s.id)
console.log({dupes,corners,pass:pass.length,shortcuts})
import {inspectProfile,levelSurface,paintStats} from '../src/inspection.mjs'
import {cutFile,contact} from '../src/contact.mjs'
import {forms,shape} from '../src/forms.mjs'
const oldShortcuts=[1,3,7,8,11,12,13,14,15,16,17,18,19,20,21,22,24,25,26,29,35,37,38,39,40,41,42,44]
assert.deepEqual(dupes,[])
assert.equal(corners,0)
assert.equal(forms.length,20)
assert.deepEqual(shortcuts,[])
assert.deepEqual(simple.filter(t=>t.omitted).map(t=>t.id),oldShortcuts)
for(const t of simple)assert.equal(t.done,!t.omitted,'short '+t.id)
for(const i of oldShortcuts)assert(!trial(i,'repeat').done,'repeat '+i)
const uv=(x,y)=>({x:x*512,y:y*896,rx:12,ry:12,force:.5,speed:10})
function draw(id,a,points,at=0){
 const s=recipe(id)[at],t=s.tool
 const next=operate(a,t,{...example(s,[],id),points})
 return track(next,a,id,'course',t,points)?next:a
}
function tryNext(id,a){
 const next=operate(a,'advance')
 return track(next,a,id,'course','advance',[])?next:null
}
const fail=(id,l)=>assert(!tryNext(id,draw(id,null,l.map(p=>uv(...p)))),'passed negative '+id)
fail(1,[[.42,.29],[.58,.29]])
fail(2,[[.1,.05],[.9,.05]])
fail(3,[[.12,.1],[.85,.28]])
fail(38,[[.32,.14],[.5,.24]])
fail(39,[[.18,.15],[.5,.82]])
for(const id of [13,40]){
 let a=null
 for(const x of [.47,.48,.49,.50,.51])a=draw(id,a,[uv(x,.46)])
 assert(!tryNext(id,a))
}
let firstArc=example(recipe(4)[0],recipe(4)[0].lines[0],4).points
let a=tryNext(4,draw(4,null,firstArc))
let b=operate(a,'cure')
assert(track(b,a,4,'course','cure',[]))
assert(!tryNext(4,draw(4,b,firstArc,2)))
let good=null
for(const l of [[[.29,.18],[.46,.27]],[[.70,.17],[.51,.26]],[[.27,.35],[.44,.46]],[[.66,.36],[.47,.45]]])good=draw(38,good,l.map(p=>uv(...p)))
assert(tryNext(38,good),'a valid variation must work without the 10 reference strokes')
for(const t of ['brush','thread','knit','sponge','magpaint','dry']){
 const p={...example({tool:t,mm:.6},[],0),points:[uv(.12,.2),uv(.33,.2),{...uv(.67,.8),breakBefore:true},uv(.89,.8)]}
 const a=operate(null,t,p),test=(x,y,w=.04)=>a.mask8.some((q,k)=>q&&Math.hypot((k%256)/256-x,(k>>8)/448-y)<w)
 assert(test(.23,.2)&&test(.78,.8)&&!test(.5,.5,.2),t)
}
const form={type:'fit',kind:'form'}
assert(ready(form,{notch:35,curl:55,width:100,tilt:0}))
for(const values of [{notch:0},{notch:100},{curl:20},{curl:85},{notch:NaN},{width:Infinity},{tilt:3}]){
 assert(!ready(form,{width:100,tilt:0,curl:55,notch:35,...values}))
}
let cuts=0
for(const side of ['R','L'])for(const p of JSON.parse(fs.readFileSync('dist/'+side+'.json'))){
 const seen=new Set()
 for(let j=0;j<20;j++)for(let E of [3,13,25,40]){
  const {v}=shape(p,j,E),rim=v.slice(49*54,49*55).map(p=>p.slice(0,2))
  const d=new Float32Array(49),foot=contact(6,2,{})
  const shave=(x1,y1,x2,y2)=>cutFile(d,rim,[x1,y1],[x2,y2],foot,.95,.44,.055,E)
  const y=rim[24][1]
  assert(!shave(-1,y+2,1,y+2))
  assert(!shave(0,y-.1,0,y+.25))
  assert(!d.some(Boolean))
  assert(shave(-1,y-.12,1,y-.12))
  for(let k=0;k<49;k++)if(d[k])assert(Math.abs(rim[k][1]-(y-.12))<foot.ry)
  if(E===13)seen.add(JSON.stringify(v.slice(49*46,49*55)))
  cuts++
 }
 assert.equal(seen.size,20)
}
const layer=createCanvas(512,896)
layer.heightMap=new Uint16Array(256*448)
for(let y=120;y<170;y++)for(let x=23;x<112;x++)layer.heightMap[y*256+x]=450
const state={file:new Float32Array(49),layer}
state.file[24]=.64
const inspect={type:'inspect',v:[1,2]},seen=[1,2]
const inspection=inspectProfile(state,12)
assert(!ready(inspect,{seen,inspection})&&inspection.side>.32&&inspection.ledge>.4)
levelSurface(state,inspection)
assert(ready(inspect,{seen,inspection:inspectProfile(state,12)}))
assert.equal(layer.heightMap[138*256+55],450)
const empty=new Uint8Array(24*42*4)
const sample=(paint,tip=false)=>paintStats(empty.map((_,k)=>paint((k>>2)%24,(k>>2)/24|0)?255:0),empty,null,null,tip)
assert(!sample(x=>x<17).ok)
assert(sample(()=>true).ok)
assert(!sample(()=>true,true).ok)
assert(sample((x,y)=>y<5,true).ok)
assert(!sample((x,y)=>x>6&&x<18&&y<4,true).ok)
console.log('Adversarial checks passed',{shortcut:oldShortcuts.length,repeated:oldShortcuts.length,variants:pass.length,corners,cuts})
