import assert from 'node:assert/strict'
import {MeshPhysicalMaterial,Texture,ShaderLib} from 'three'
import {optical,applyOptics,syncOptics,lighting} from '../src/optics.js'
const base=optical(null,'coat',{kind:'magnet',color:'#e51193'})
assert.equal(base.wet,128*224)
const total=s=>s.field.reduce((a,v,i)=>a+(i%4===3?v:0),0)
const bar=optical(base,'magnet',{angle:27,distance:2}),far=optical(base,'magnet',{angle:27,distance:15})
const wide=optical(base,'magnet',{shape:'horseshoe'}),round=optical(base,'magnet',{shape:'round'})
assert(total(bar)>total(far)&&total(far)>0)
assert.equal(total(base),0)
assert.equal(bar.ink,base.ink)
assert.notDeepEqual(wide.field,round.field)
assert.notDeepEqual(bar.field,round.field)
assert.notDeepEqual(bar.field,optical(base,'magnet',{angle:90,distance:2}).field)
assert.deepEqual(optical(bar,'reset'),base)
assert.equal(optical(bar,'magnet',{x:-10000,y:-9000}),bar)
const fix=optical(bar,'cure')
assert.equal(fix.wet,0)
assert.equal(fix.field,bar.field)
assert.equal(optical(fix,'magnet',{}),fix)
assert.equal(optical(fix,'reset'),fix)
assert.equal(optical(fix,'cure'),fix)
const mask=new Uint8Array(256*448).fill(255,0,256*98)
const second=optical(fix,'paint',{mask,kind:'magnet',color:'#c1f3de'})
assert.equal(second.wet,128*49)
const french=optical(second,'magnet',{x:120,y:71,angle:-45})
assert.deepEqual(french.field.subarray(4*49*128),fix.field.subarray(4*49*128))
assert.notDeepEqual(french.field,second.field)
assert.equal(optical(french,'cure').wet,0)
const flower=optical(null,'paint',{kind:'magnet',x:263,y:290,rx:110,ry:33})
assert(flower.wet>500&&flower.wet<800)
const moved=optical(flower,'magnet',{x:311,y:329,shape:'round'})
assert(moved.field.some((v,i)=>v&&i%4===3))
assert(moved.field.every((v,i)=>i%4!==3||!v||flower.ink[i]===129))
const m=new MeshPhysicalMaterial({map:new Texture()})
applyOptics(m,bar)
const sh={fragmentShader:ShaderLib.physical.fragmentShader,uniforms:{}}
m.onBeforeCompile(sh)
assert(sh.fragmentShader.includes('opGlance')&&sh.fragmentShader.includes('opAxis'))
assert.equal(sh.uniforms.nailInk.value.image.data,bar.ink)
const e=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]
const sample=()=>m.userData.opticalCPU(250,457,76,84,75,e)
for (const kind of ['magnet','mirror','aurora','polar','glass','glitter','drop','flash','clear']){
 const s=optical(french,'paint',{kind,x:250,y:457,rx:100,ry:100})
 syncOptics(m,s)
 assert.equal(sh.uniforms.nailInk.value.image.data,s.ink)
 assert(sample().every(Number.isFinite))
 if(kind==='flash'){
  lighting(12,false)
  let found=false
  for(let i=0;i<100;i++){
   const at=()=>m.userData.opticalCPU(220+i,440,70,80,90,e)
   lighting(12,false)
   let baseline=at()
   lighting(12,true)
   if(at()[0]>baseline[0])found=true
  }
  assert(found)
 }
}
syncOptics(m,bar);lighting(0,false);const a=sample();lighting(120,false);assert.notDeepEqual(a,sample())
// Tilting a cured nail must move the optical band, while preserving the field.
syncOptics(m,fix);lighting(0,false)
const saved=fix.field.slice()
function brightCentre(tilt){
 const rot=e.slice()
 rot[5]=rot[10]=Math.cos(tilt);rot[6]=Math.sin(tilt);rot[9]=-rot[6]
 let ysum=0,weight=0
 for(let y=80;y<810;y+=4){
  const glow=Math.max(0,m.userData.opticalCPU(256,y,70,80,90,rot)[0]-80)
  weight+=glow;ysum+=glow*y
 }
 assert(weight>0)
 return ysum/weight
}
const displacement=Math.abs(brightCentre(-.42)-brightCentre(.42))
assert(displacement>12);assert.deepEqual(saved,fix.field)
console.log('Tilt band displacement (896 px texture)',displacement)
syncOptics(m,null);assert.deepEqual(sample(),[76,84,75])
let released=0
for(const k of ['nailInk','nailField'])sh.uniforms[k].value.addEventListener('dispose',()=>released++)
m.dispose();assert.equal(released,2)
let start=performance.now(),motion=base
for(let i=0;i<120;i++)motion=optical(motion,'magnet',{angle:i,x:i*4,y:i*7})
console.log('optical checks passed',JSON.stringify({distance2:total(bar),distance15:total(far),tipCells:french.wet,msPerSample:(performance.now()-start)/120}))
