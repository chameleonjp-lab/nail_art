import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {forms,shape,MAX_LENGTH,bow} from '../src/forms.mjs'
import {W,H,COUNT,FACE_COUNT,triangleAt,isFace,stamp,contact,cutFile,mapping} from '../src/contact.mjs'
import {brushFilm} from '../src/gel.mjs'
import {route,courses} from '../src/service.mjs'
assert.equal(MAX_LENGTH,40)
assert.equal(isFace(null),false)
assert.equal(isFace({face:{a:0,b:1,c:FACE_COUNT}}),false)
const film=brushFilm(.44,35,25,7.5,.86,8),dot=contact(2,2,film)
const tools=[0,1,2,3,4,5,6].map(t=>contact(t,2,film))
tools.push(contact(3,1.2,film,'rub',2.2))
for(const [i,f] of tools.entries()){
 assert.equal(f.rx*2,f.diameter)
 if([1,2,3,4,5,7].includes(i))assert.equal(f.ry,f.rx)
}
const identity=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]
const halfTurn=[-1,0,0,0,0,-1,0,0,0,0,1,0,1,-2,0,1]
let configs=0,footprints=0,worstX=0,worstY=0,rotations=0
for(let side of ['L','R']){
 const hand=JSON.parse(readFileSync(new URL('../dist/'+side+'.json',import.meta.url)))
 for(let p of hand)for(let j=0;j<forms.length;j++)for(let E of [3,13,25,40]){
   const {v,uv,f}=shape(p,j,E,true)
   const pos=Float32Array.from(v.flat(),n=>n/1000),coords=Float32Array.from(uv.flat()),idx=Uint16Array.from(f.flat())
   assert.ok(pos.every(Number.isFinite))
   assert.ok(bow(p.L+E,p.L)<10)
   const pt=triangleAt(pos,coords,idx,.5,.60)
   const center=pt.point.slice(0,2).map(x=>x*1000)
   const map=mapping(pos,coords,idx,identity)
   assert.equal(map.x.length,COUNT)
   assert.equal(map.valid.reduce((a,b)=>a+b,0),COUNT)
   assert.ok(triangleAt(pos,coords,idx,.23,.93))
   assert.equal(triangleAt(pos,coords,idx,1.1,.5),null)
   configs++
   for(const foot of tools){
    let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity
    const n=stamp(map,center,center,foot,(k,d)=>{
      const x=map.x[k],y=map.y[k]
      if(!(d>0&&d<=1&&(x-center[0])**2/foot.rx**2+(y-center[1])**2/foot.ry**2<=1.000001))throw Error('paint beyond contact')
      minX=Math.min(minX,x);maxX=Math.max(maxX,x)
      minY=Math.min(minY,y);maxY=Math.max(maxY,y)
    })
    assert.ok(n>20)
    const dx=foot.diameter-maxX+minX,dy=foot.ry*2-maxY+minY
    assert.ok(dx<.16&&dy<.26,'screen width/height mismatch '+[side,p.name,j,E,dx,dy])
    worstX=Math.max(dx,worstX);worstY=Math.max(dy,worstY)
    footprints++
   }
   if(E===40){
    const rev=mapping(pos,coords,idx,halfTurn)
    const painted=new Uint8Array(COUNT)
    const from=[0,center[1]-4],to=[0,center[1]+4]
    const a=stamp(map,from,to,dot,k=>painted[k]=1)
    const b=stamp(rev,from.map(x=>-x),to.map(x=>-x),dot,k=>{if(!painted[k])throw Error('mirrored stroke')})
    assert.equal(a,b);assert.ok(a>0);rotations++
    assert.equal(stamp(map,[70,90],[71,100],dot,()=>{}),0)
   }
 }
}
for(const sign of [1,-1]){
 const mx=Array.from({length:49},(_,i)=>[sign*(i-24)*.25,0]),depth=new Float32Array(49)
 assert.equal(cutFile(depth,mx,[0,0],[0,0],dot,.5,.8,.09,40),false)
 assert.ok(cutFile(depth,mx,[0,0],[2,0],dot,.5,.8,.09,40))
 assert.ok(depth.every((x,i)=>x===0||(mx[i][0]>-1&&mx[i][0]<3)))
}
for(let i=3;i<=17;i++)assert.ok(!route(i,0,1).some(st=>['check','consent','checkout'].includes(st.type)))
console.log({configs,footprints,rotations,worstX,worstY})
