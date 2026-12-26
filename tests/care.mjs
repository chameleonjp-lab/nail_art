import assert from 'node:assert/strict'
import {mix,Field,seal} from '../src/care.mjs'
import {route,ready} from '../src/service.mjs'
import {sculpt} from '../src/treatment.mjs'
import {shape,forms} from '../src/forms.mjs'
import {readFileSync} from 'node:fs'

for(const angle of [10,25,45,65,75])for(const qty of [50,90,100,115,140]){
 const u={seat:100,bond:qty,entry:angle},ok=qty>=90&&qty<=115&&Math.abs(angle-45)<=12
 assert.equal(seal(u).ok,ok)
 assert.equal(ready({type:'seat'},u),ok)
 assert(!ready({type:'seat'},{...u,seat:99}))
}
for(let n of [90,150,210]){
 let last=Infinity
 for(let age of [0,1000,10000,28000,60000]){
  const m=mix(n,age);assert(m.flow<=last&&m.flow>=0);last=m.flow
 }
 assert.equal(last,0)
}
const keys=Array.from({length:256*448},(_,k)=>k)
for(let e of ['powder','tipPowder','powderVeil','clearDip']){
 const u={immersion:0,dipAngle:45},f=new Field(e,0,u)
 f.immerse();assert.equal(f.amount.reduce((x,y)=>x+y),0)
 u.immersion=100;f.immerse()
 assert(f.amount[64]>0)
 assert(!ready({type:'rub',effect:e,minimum:80},{...u,cover:100}))
 let prior=f.amount.slice()
 u.immersion=0;f.immerse()
 assert.deepEqual(f.amount,prior)
 assert(ready({type:'rub',effect:e,minimum:80},{...u,cover:100}))
 if(e==='tipPowder')assert.equal(f.amount[128*100],0)
 else assert.equal(f.amount[128*100],1)
}
for(let v of [6,7]){
 const f=new Field('off',v,{})
 assert.equal(f.touch([],256,448,null),false)
 f.touch([],1,895,null)
 f.touch([],512,0,[1,895])
 assert.equal(f.peel,1)
}
for(let e of ['builder','acrylic','sand','refine','fill','thin','off','root']){
 const f=new Field(e,2,{})
 f.touch(keys,256,448,null,0)
 let snapshot=f.snapshot()
 if(e==='thin'||e==='fill'||e==='sand'||e==='refine')assert(f.amount.every(a=>a===0))
 for(let step=0;step<10;step++)f.touch(keys,256,448,[110,120],1000)
 let k=112*128+64
 if(e==='acrylic'||e==='builder')assert(f.displacement(k,0)>0)
 if(e==='fill')assert.equal(f.displacement(k,100),-80)
 if(e==='thin')assert.equal(f.displacement(k,100),-50)
 if(e==='off')assert.equal(f.displacement(k,100),-100)
 if(e==='root')assert.equal(f.columns[64],255)
 assert(f.amount.every(v=>v>=0&&v<=1))
 f.restore(snapshot)
 assert.deepEqual(f.amount,snapshot.amount)
}
for(let v=0;v<8;v++){
 const steps=route(17,v)
 assert.equal(steps.some(s=>s.title==='指定液で軟化'),[1,3,4,5].includes(v))
 assert(steps.some(s=>s.effect==='off'))
}
const wear=new Float32Array(128*224).fill(1)
let count=0
for(let side of ['R','L'])for(let p of JSON.parse(readFileSync('dist/'+side+'.json')))for(let j=0;j<forms.length;j++)for(let E of [3,15,40]){
 let {v,uv}=shape(p,j,E,true),original=v.map(q=>[...q])
 sculpt(v,uv,{polishWear:wear})
 for(let i=0;i<v.length/2;i++){
  assert(v[i][2]>v[i+v.length/2][2])
  assert(v[i][2]<original[i][2])
  assert.deepEqual(v[i+v.length/2],original[i+v.length/2])
 }
 count++
}
console.log('Care tests passed. Shape cases',count)
