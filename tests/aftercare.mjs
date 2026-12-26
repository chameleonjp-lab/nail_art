import assert from 'node:assert/strict'
import {allowsRemoval,removalChoices,residue,longStroke,circleAt,stations} from '../src/aftercare.mjs'
import {Field} from '../src/care.mjs'
import {begin,ready,route,options} from '../src/service.mjs'
let tried=0,rejected=0
for(let c of [3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,20,21,22]){
 for(let v=0;v<(options[c]?.length||1);v++)for(let k=0;k<8;k++){
  const removal=removalChoices(c,v)
  for(const src of [{cap:true,removal},{cap:false,natural:{removal}}]){
   ++tried
   if(!removal||removal.includes(k))assert.equal(begin(17,k,1,src).v,k)
   else{assert.throws(()=>begin(17,k,1,src));rejected++}
  }
 }
}
assert(!allowsRemoval({cap:true,removal:[7]},1))
assert.deepEqual(removalChoices(5,2),[7])
const off=route(17,6).find(s=>s.effect==='off')
const field=new Field('off',6,{sheet:'gel'})
const ok=()=>ready(off,{cover:100,residue:residue(field)})
assert(!field.touch([],256,122,null))
for(let y of [100,450,800]){
 assert(!ok())
 field.touch([],5,y,null);field.touch([],510,y,[5,y])
}
assert(ok())
const old=field.snapshot()
field.amount.fill(0,0,780);assert(residue(field).percent>=94)
field.amount.fill(0,0,1150);assert(!ok())
field.restore(old);assert(ok())
for(let [k,y] of stations.entries()){
 const path=Array.from({length:26},(_,i)=>({x:11*Math.cos(i/4),y:y+11*Math.sin(i/4)}))
 assert(circleAt(k,path));assert(!circleAt((k+1)%3,path))
 assert(!circleAt(k,path.slice(0,15)));assert(!longStroke(path))
}
const line=Array.from({length:44},(_,i)=>({x:0,y:72-i*1.5}))
assert(longStroke(line));assert(!longStroke(line.reverse()));assert(!longStroke(stations.map(y=>({x:0,y}))))
assert(!ready({type:'bath'},{water:0,done:true}))
assert(!ready({type:'handcare'},{zones:2,done:true}))
console.log({tried,rejected},'residue, lifting, hand strokes and partial operations passed')
import {excludeFiled} from '../src/aftercare.mjs'
const filed=new Field('off',2,{})
excludeFiled(filed,{getX:i=>i%49/48,getY:()=>.2})
assert.equal(filed.edge[63],45)
filed.amount.fill(1,45*128)
assert.equal(residue(filed).percent,100)
filed.amount.fill(0,45*128,53*128)
assert(residue(filed).weak.length>0)

import {rememberSheet,freeCoat} from '../src/aftercare.mjs'
import {initStep,advance,back,surfaceState} from '../src/service.mjs'
for(const cap of [true,false]){
 const item={cap:true,E:cap?7:.6,j:2,layer:{id:'original'},parts:[{id:1}],removal:[]}
 freeCoat(item,item.layer);assert.deepEqual(item.removal,[])
 freeCoat(item,{id:'paint'});assert.equal(item.removal,null)
 item.removal=[2,3]
 const orig=item.layer
 rememberSheet(item)
 item.layer={id:'sheet1'}
 rememberSheet(item)
 item.layer={id:'sheet2'}
 assert.deepEqual(item.removal,[6])
 const source=cap?item:{cap:false,natural:item}
 const s=begin(17,6,1,source)
 initStep(s)
 for(let k=0;k<2;k++){
  assert.equal(s.u.sheet,'gel')
  Object.assign(s.u,{cover:99,residue:{percent:99,weak:[]}})
  surfaceState(s.draft).layer={id:'off'}
  assert.equal(advance(s),'next')
  const a=surfaceState(s.draft)
  assert.equal(s.draft.cap,cap)
  assert.equal(a.layer,orig)
  assert.equal(a.parts[0].id,1)
  assert.deepEqual(a.removal,[2,3])
  assert(!a.sheetBase)
  assert.deepEqual(item.removal,[6])
  assert.equal(item.layer.id,'sheet2')
  if(!k)assert(back(s))
 }
}
console.log('Recoating and peeling over bare nails and tips passed')
