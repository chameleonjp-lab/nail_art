import assert from 'node:assert/strict'
import fs from 'node:fs'
import {shape,forms} from '../src/forms.mjs'
import {abrade,trim} from '../src/file.mjs'
import {settle,deposit,brushFilm,absorb} from '../src/gel.mjs'
import {mix,search,error,robust,pigment} from '../src/pigment.mjs'
import {swatches} from '../src/mix.js'
let total=0
for(let eta of [.735,7.5,22.76])for(let angle of [10,35,65,90])for(let load of [.05,.5,1])for(let distance of [0,4,25,80])for(let p of [0,.25,.5,.75,1]){
 let prev=Infinity
 for(let speed of [0,1,10,20,40,80,160,300]){
  let a=brushFilm(p,angle,speed,eta,load,distance)
  assert(a.depth>0&&a.depth<=prev&&a.mu>0&&a.mu<=eta+.00001&&absorb(a.depth)<1)
  let b=brushFilm(0,angle,speed,eta,load,distance)
  assert(a.depth<=b.depth&&a.width>=b.width)
  prev=a.depth;total++
 }
}
let field=new Float32Array(256*448)
for(let x of [0,128,255])for(let y of [0,224,447])deposit(field,x,y,26,12,110,.09)
let sum=()=>field.reduce((a,b)=>a+b,0),s=sum()
settle(field,256,28);assert(Math.abs(sum()/s-1)<1e-6&&field.every(v=>isFinite(v)&&v>=0))
let geometry=0
for(let side of ['R','L'])for(let p of JSON.parse(fs.readFileSync('dist/'+side+'.json')))for(let j=0;j<forms.length;j++)for(let E of [3,7,13]){
 let {v,uv,f}=shape(p,j,E,true),d=new Float32Array(49)
 for(let i=0;i<30;i++)abrade(d,72,340,6,64,.94,1,.095,E)
 let old=v.map(a=>a[1])
 trim(v,uv,d,p,{E})
 for(let i=0;i<v.length;i++){
  assert(v[i][1]<=old[i]&&uv[i][1]>=0&&uv[i][1]<=1)
  if((i/49|0)%55)assert(v[i][1]>v[i-49][1])
  if(i<v.length/2)assert(v[i][2]>v[i+v.length/2][2])
 }
 geometry++
}
assert.equal(robust(new Uint8ClampedArray([255,0,50,0])),null)
assert.deepEqual(robust(Uint8ClampedArray.from([2,3,4,255,255,255,255,255,2,3,4,255])).color,[2,3,4])
for(let x=0;x<256;x++){
 let a=[x,255-x,x],b=pigment(a)
 assert.deepEqual(mix(b,b,.37),a)
}
assert.equal(swatches.length,96)
for(let a of swatches){
 let goal=mix(a,a,0),[i,j,k]=search(swatches,goal)
 assert.deepEqual(mix(swatches[i],swatches[j],k/100),goal)
}
let targets=Array.from({length:50},(_,i)=>[i*43%256,(i*147+24)%256,(i*77+5)%256]),loss=targets.map(()=>Infinity),cases=0
for(let i=0;i<96;i++)for(let j=i+1;j<96;j++)for(let k=0;k<=100;k++){
 let c=mix(swatches[i],swatches[j],k/100);cases++
 targets.forEach((goal,g)=>loss[g]=Math.min(loss[g],error(c,goal)))
}
let diffs=targets.map((goal,g)=>{
 let [i,j,t]=search(swatches,goal),e=error(mix(swatches[i],swatches[j],t/100),goal)
 assert.equal(e,loss[g]);return Math.sqrt(e)/3
}).sort((a,b)=>a-b)
console.log({total,geometry,cases,median:diffs[25],worst:diffs.at(-1)})
