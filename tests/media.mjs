import assert from 'node:assert/strict'
import {media} from '../src/media.mjs'
import {recipe} from '../src/recipes.mjs'
import {createRequire} from 'node:module'
let native
try {native=createRequire(import.meta.url)('@napi-rs/canvas')} catch(err){if(err.code!=='MODULE_NOT_FOUND')throw err}
if(native){
 globalThis.ImageData=native.ImageData
 globalThis.document={createElement:()=>native.createCanvas(1,1)}
}else{
// Fallback for numerical tests only. A stub cannot validate final rendering.
globalThis.ImageData=class {constructor(data,w,h){this.data=data;this.width=w;this.height=h}}
globalThis.document={createElement(tag){
 assert.equal(tag,'canvas')
 return {getContext:()=>({drawImage(){},putImageData(){},createImageData(w,h){return new ImageData(new Uint8ClampedArray(w*h*4),w,h)}})}
}}
}
const count=mask=>mask.reduce((a,b)=>a+(b?1:0),0)
const sum=mask=>mask.reduce((a,b)=>a+b,0)
const opacity=layer=>layer.wet.rgba.filter((v,i)=>i%4===3)
const max=arr=>arr.reduce((a,b)=>Math.max(a,b),0)
const pt=(x=256,y=448,r=66,force=.65)=>({x,y,rx:r,ry:r,force,speed:8})
const args={flow:.85,color:'#ff0000',color2:'#0000ff',angle:0,eta:7.5,seed:42}
const paint=(tool,old=null,points=[pt()],params={})=>media(old,'stroke',{...args,tool,points,...params})
const center=224*256+128
const tools='brush sheer sponge spray tape stencil thread dot dry duo bloom ink foil stamp reverse sticker petal quilt knit shell drop flower film clear sculpt'.split(' ')
for(const t of tools){
 const a=paint(t),b=paint(t)
 assert.equal(a.width,512);assert.equal(a.height,896)
 assert.equal(a.mask8.length,256*448);assert.equal(a.heightMap.length,256*448)
 assert(count(a.mask8)>0,t)
 assert.deepEqual(a.mask8,b.mask8,t+' deterministic')
 assert.deepEqual(a.wet.rgba,b.wet.rgba,t+' colours')
 assert.deepEqual(a.heightMap,b.heightMap,t+' heights')
 assert.equal(count(paint(t,null,[]).mask8),0,t+' no points')
 assert.equal(count(paint(t,null,[pt(NaN,3)]).mask8),0,t+' invalid')
 assert.equal(count(paint(t,null,[pt(-500,200)]).mask8),0,t+' off')
 const atEdge=paint(t,null,[pt(3,2,130)])
 assert(!atEdge.mask8.some((v,k)=>v&&((k%256)>100||k/256>120)),t+' no wrap')
}
let a=paint('dot'),b=paint('dot',null,[pt(130,130),pt()])
assert.deepEqual(a.wet.rgba,b.wet.rgba)
assert(sum(opacity(paint('sheer')))<sum(opacity(paint('brush'))))
assert(sum(opacity(paint('sheer',paint('sheer'))))>sum(opacity(paint('sheer'))))
assert(sum(opacity(paint('brush',null,[{...pt(),speed:3}])))>sum(opacity(paint('brush',null,[{...pt(),speed:78}]))))
const pair=paint('duo')
assert(pair.wet.rgba[4*(center-21)]>pair.wet.rgba[4*(center+21)])
assert(pair.wet.rgba[4*(center-21)+2]<pair.wet.rgba[4*(center+21)+2])
const air1=paint('spray',null,[pt()],{distance:24}),air2=paint('spray',null,[pt()],{distance:88})
assert(count(air1.mask8)<count(air2.mask8))
assert(air1.mask8[center]>air2.mask8[center])
const sponge=paint('sponge')
assert(sum(opacity(paint('sponge',sponge)))>sum(opacity(sponge)))
const drag=[pt(130,448,42),pt(430,448,42)]
const saved=a.wet.rgba.slice(),z=a.heightMap.slice()
for(let tool of ['pull','blend']){
 assert(count(paint(tool,a,drag).mask8)>10,tool+' wet drag')
 assert.equal(count(paint(tool,null,drag).mask8),0)
 assert.equal(count(paint(tool,media(a,'cure'),drag).mask8),0)
 assert.equal(count(paint(tool,a,[pt()]).mask8),0)
 assert.deepEqual(saved,a.wet.rgba);assert.deepEqual(z,a.heightMap)
}
const ink=paint('ink')
assert(ink.mask8[center+29]>ink.mask8[center])
const flower=paint('bloom'),spread=media(flower,'bloom')
assert(count(opacity(spread))>count(opacity(flower)))
assert(Math.abs(sum(opacity(spread))/sum(opacity(flower))-1)<.015)
assert.equal(count(media(media(flower,'cure'),'bloom').mask8),0)
const tape=paint('tape',null,[pt(256,448,20)])
const across=paint('brush',tape,drag)
assert.equal(across.mask8[center],0);assert(across.mask8[center+30])
const lifted=media(across,'lift')
assert(!lifted.reserve);assert.equal(lifted.wet.rgba[center*4+3],0)
assert.equal(lifted.heightMap[center],0)
assert(tape.reserve[center]);assert.deepEqual(tape.reserve,across.reserve)
const stencil=paint('stencil')
assert.equal(stencil.reserve[center],0);assert(stencil.reserve.some(Boolean))
assert(paint('stencil',null,[pt()],{art:5}).reserve[center])
for(let pattern=0;pattern<3;pattern++){
 const outline=paint('stamp',null,[pt()],{pattern}),rev=paint('reverse',null,[pt()],{pattern})
 assert(count(outline.mask8)<count(rev.mask8),'reverse fill '+pattern)
 assert(rev.wet.rgba.some((v,k)=>k%4===2&&v>0))
}
assert(count(paint('foil',null,[pt(256,448,60,.03)]).mask8)<count(paint('foil',null,[pt(256,448,60,.97)]).mask8))
const drop=paint('drop')
assert(drop.heightMap[center]>drop.heightMap[center+26])
assert(drop.heightMap[center]>400)
assert(drop.wet.rgba[center*4+3]<25)
assert(paint('petal').heightMap[center]<max(paint('petal').heightMap))
assert(paint('quilt').heightMap[center]>0)
assert.equal(paint('quilt').heightMap[center+19+19*256],0)
assert(max(paint('knit').heightMap)>max(paint('brush').heightMap))
const relief=paint('shell',null,drag)
assert(relief.heightMap[center-60]>relief.heightMap[center+60])
const pressed=paint('flower')
assert(max(paint('clear',pressed).heightMap)>max(pressed.heightMap))
let zmax=paint('sculpt')
for(let j=0;j<12;j++)zmax=paint('sculpt',zmax)
assert(max(zmax.heightMap)<=2400)
const intended=new Set([...tools,'blend','pull'])
let simSteps=0,arts=0
for(let id=1;id<=44;id++){
 let layer=null,n=0
 for(const step of recipe(id)){
  if(step.tool==='cure'){layer=media(layer,'cure');continue}
  if(step.tool==='lift'){layer=media(layer,'lift');continue}
  if(!intended.has(step.tool))continue
  for(const l of step.lines){
   const points=l.map(([x,y])=>pt(512*x,896*y,step.mm*21,.48))
   layer=paint(step.tool,layer,points,{art:id,angle:-28,color:step.color})
   assert(count(layer.mask8),id+' '+step.tool)
   n++;simSteps++
  }
 }
 if(n>0)arts++
}
if(native){
 const sample=(a,x=256,y=448)=>[...a.getContext('2d').getImageData(x,y,1,1).data]
 const base=media(paint('dot',null,[pt(256,448,170)]),'cure')
 const barrier=paint('tape',base,[pt(256,448,23)])
 const coloured=paint('brush',barrier,drag,{color:'#0000ff'})
 const remove=media(coloured,'lift')
 assert.notDeepEqual(sample(barrier),sample(base))
 assert.deepEqual(sample(remove),sample(base))
 assert.notDeepEqual(sample(remove,315),sample(base,315))
 const fixed=media(remove,'cure')
 assert.deepEqual(sample(fixed,315),sample(remove,315))
 assert.deepEqual(sample(paint('pull',fixed,drag),315),sample(fixed,315))
 const dual=paint('duo')
 assert(sample(dual,218)[0]>sample(dual,218)[2]&&sample(dual,294)[2]>sample(dual,294)[0])
 const seeThrough=paint('drop',base)
 assert(sample(seeThrough)[0]>sample(seeThrough)[2])
}
console.log('media tests passed', {nativeCanvas:!!native,tools:tools.length+2,recipeFamiliesWithMedia:arts,strokes:simSteps})
