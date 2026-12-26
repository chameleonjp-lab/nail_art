import assert from 'node:assert/strict'
import {demoArt,operate,track,info,example} from '../src/art.js'
import {recipe,accepts} from '../src/recipes.mjs'
import {createCanvas,ImageData} from '@napi-rs/canvas'
globalThis.ImageData=ImageData
globalThis.document={createElement:()=>createCanvas(1,1)}
const report=[]
let rejected=0,actions=0,pass=0
for(let i=1;i<=44;i++){
 try{
 const actionStart=actions,negativeStart=rejected
 const row=recipe(i)
 assert(row.length>1)
 const {a,parts}=demoArt(i,(old,next,t,p)=>{
  ++actions
  const s=info(old,i,'sample').s
  assert(!track({},old,i,'sample','wrong',p.points))
  assert(!track(null,old,i,'sample',t,p.points))
  rejected+=2
  if(s.lines){
   for(const q of [[],[{x:NaN,y:45}],[{x:-810,y:13}]]){assert(!accepts(s,s.tool,q));rejected++}
  }
  if(t==='cure'){
   assert(!next.optics?.wet&&!next.wet)
   assert(!operate(next,'magnet',example({tool:'magnet'},[[.5,.5]],i)))
   rejected++
  }
 })
 assert(info(a,i,'sample').done)
 assert(!info(a,i,'course').done)
 const px=a.getContext('2d').getImageData(0,0,512,896).data
 let area=0,h=0
 for(let j=3;j<px.length;j+=4)if(px[j])area++
 for(const z of a.heightMap)h=Math.max(h,z)
 assert(area||a.optics||parts.length,'blank')
 if([35,37,38,39,40].includes(i))assert(h>50,'flat')
 if([36,43].includes(i))assert(parts.length)
 if([21,27,28,29,30,31,42].includes(i))assert(a.optics?.field.some((v,k)=>k%4===3&&v))
 report.push({id:i,actions:actions-actionStart,negative:rejected-negativeStart,pixels:area,maxHeight:h,reflective:!!a.optics,parts:parts.length})
 console.log(i,area,h,a.optics?'opt':'-',parts.length);pass++
 }catch(e){console.log('FAIL',i,e.message)}
}
console.log({pass,actions,rejected})
assert.equal(pass,44)
const colorArgs={color:'#cc2020',color2:'#2080ee',two:true}
const dual=operate(null,'coat',colorArgs)
assert(dual.optics.ink[0]>dual.optics.ink[2])
assert(dual.optics.ink[510]>dual.optics.ink[508])
assert(!operate(dual,'magnet',{distance:0,points:[{x:260,y:375}]}))
const touched=operate(dual,'magnet',{distance:2,points:[{x:-44,y:360}]})
assert(touched&&touched.optics!==dual.optics)
assert(!operate(operate(touched,'cure'),'magnet',{distance:2,points:[{x:155,y:400}]}))
console.log('Two-tone and non-contact magnet checks passed')

if(process.argv.includes('--report'))(await import('node:fs')).writeFileSync('docs/checks.json',JSON.stringify(report,null,2)+'\n')
