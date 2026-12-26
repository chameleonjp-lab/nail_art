import assert from 'node:assert/strict'
import fs from 'node:fs'
import {alternatives,keys,issues,arts,courses,methods,groups,options,route,begin,ready,advance,initStep,back,clone,surfaceState} from '../src/service.mjs'
import {shape,forms} from '../src/forms.mjs'
import {clipTip,sculpt} from '../src/treatment.mjs'
const base={E:7,j:5,col:2,art:3,cap:true,layer:{original:true},natural:{E:.6,col:2,layer:{old:true}}}
const refs=new Set(),situations=new Set(),paths=new Set()
assert.deepEqual([keys.length,courses.length,issues.length,arts.length,methods.length],[10,20,16,45,92])
assert.deepEqual([...new Set(groups.flatMap(g=>g[1]))],Array.from({length:16},(_,i)=>i+3))
const stats={cases:0,steps:0,stops:0,redos:0,profiles:0}
for(let i=3;i<=17;i++){
 for(let v=0;v<(options[i]?.length||1);v++)for(let art=1;art<=(i===7?44:1);art++){
  const steps=route(i,v,art)
  assert(!steps.some(q=>q.type==='check'||q.p.some(n=>n<4)));assert.equal(steps.at(-1).type,'inspect');assert(steps.at(-1).p.includes(91))
  if(i===4||i===13||i===15||i===17||i===10&&v>0)assert(!steps.some(st=>st.type==='light'))
  if(i===10&&!v)assert.deepEqual(steps.filter(q=>q.type==='light').map(q=>q.title),['仮固定','チップを本硬化'])
  if(i===17)assert.equal(steps.some(q=>q.title==='指定液で軟化'),[1,3,4,5].includes(v))
  if(i===7)assert.equal(steps.find(st=>st.type==='art').title,arts[art][1])
  for(let [k,key] of keys.entries()){
   const initial=structuredClone({...base,cap:k%2===0}),backup=structuredClone(initial)
   let s=begin(i,v,art,initial,i===7?keys[(k+1)%10]:null)
   initStep(s);stats.cases++
   for(let l=0;l<steps.length;l++){
    const st=s.steps[s.index]
    paths.add(st.type);assert.equal(l,s.index);stats.steps++
    st.p.forEach(n=>{assert(methods[n]?.[0]);refs.add(n)})
    st.risk.forEach(n=>{assert(issues[n]?.[0]);situations.add(n)})
    assert.equal(advance(s),'incomplete',st.title);stats.stops++
    if(st.type==='inspect'&&st.v.length>1){s.u.seen=[1];assert(!ready(st,s.u))}
    if(st.type==='rub'){s.u.cover=st.minimum-1;assert(!ready(st,s.u))}
    if(st.type==='fit'){s.u.width=100;assert(!ready(st,s.u))}
    if(st.type==='seat'){s.u.seat=99;assert(!ready(st,s.u))}
    if(st.type==="art")assert(!ready(st,{changed:true}))
    const u={immersed:true,water:0,zones:3,residue:{percent:100,weak:[]},paint:{ok:true},completedArt:true,width:100,tilt:0,cover:100,seat:100,changed:true,done:true,seen:[1,2,3]}
    Object.assign(s.u,u,{blocked:2})
    assert.equal(advance(s),'incomplete');stats.stops++
    s.u.blocked=false
    if(st.type==='release')s.form=null
    if(st.type==='fit')assert(s.draft.cap)
    if(st.type==='paint')surfaceState(s.draft).layer={example:1}
    let result=advance(s)
    if(l===steps.length-1){assert.equal(result,'finish');continue}
    assert.equal(result,'next')
    if(i===17&&st.effect==='off')assert(!s.draft.cap&&!s.draft.natural?.layer)
    if(k===0){
     assert(back(s));assert.equal(s.index,l)
     assert(!ready(st,s.u));stats.redos++
     if(st.type==='fit')assert(s.draft.cap)
     if(st.type==='release'){assert(s.form);s.form=null}
     Object.assign(s.u,u);assert.equal(advance(s),'next')
    }
    assert.deepEqual(initial,backup)
   }
  }
 }
}
assert(situations.size>=14)
const allRefs=new Set([...refs,90,...[...refs].flatMap(p=>alternatives[p]||[])])
for(let n=4;n<=91;n++)assert(allRefs.has(n),'unreachable P'+n)
for(let j=80;j<=87;j++)assert(refs.has(j))
for(let n of [-1,8,NaN,1.1])assert.throws(()=>route(17,n))
for(let n of [0,45])assert.throws(()=>route(7,0,n))
const field=new Float32Array(256*448).fill(5);clipTip(field)
assert(field[129]===5&&field[256*60]>0&&field[256*60+128]===0&&field[256*86]===0)
for(let side of ['R','L'])for(let p of JSON.parse(fs.readFileSync('dist/'+side+'.json'))){
 for(let j=0;j<forms.length;j++)for(let peak of [30,48,70])for(let rise of [5,60]){
  const {v,uv}=shape(p,j,7,true),orig=v.map(t=>t.slice())
  sculpt(v,uv,{peak,rise});stats.profiles++
  for(let k=0;k<v.length;k++){
   assert(v[k].every(Number.isFinite))
   assert.equal(v[k][1],orig[k][1])
   if(k>=v.length/2)assert.equal(v[k][2],orig[k][2])
   else assert(v[k][2]>=orig[k][2]&&v[k][2]-orig[k][2]<=rise/100+1e-7)
  }
 }
}
console.log({...stats,types:paths.size,issues:situations.size,methods:refs.size})
