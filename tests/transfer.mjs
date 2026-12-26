import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {paths,newSheet,targets,prep,trace,confirm,holdTime,previewLift} from '../src/transfer.mjs'
import {finishedSheet,transfers} from '../src/transfer.js'
import {optical} from '../src/optics.js'

const move={startX:66,startY:46,x:269,y:46,duration:230}
const dip={startX:86,startY:46,x:86,y:46,duration:holdTime}
const center={x:.50,y:.52}
const trayPhases=new Set(['soak','cut','slide','peel','trim'])
let routes=0,refused=0
function reject(before,after){assert.strictEqual(after,before);refused++}
assert.throws(()=>newSheet('bad'))
assert.throws(()=>newSheet('gel',Infinity))
globalThis.document={createElement:tag=>tag==='canvas'?createCanvas(1,1):{append(){}}}
const under=createCanvas(512,896),c=under.getContext('2d')
c.fillStyle='#95114c';c.fillRect(0,0,512,896)
under.heightMap=new Uint16Array(256*448).fill(75)
under.optics=optical(null,'coat',{kind:'magnet'})
const hp=under.heightMap.slice(),pixels=c.getImageData(0,0,512,896).data
for(const kind of ['water','sticker','gel']){
 for(const x of kind==='sticker'?[.11,.5,.89]:[.5]){
  for(const edge of [0,.24,.45]){
   for(const pattern of [0,1,2]){
    let s={...newSheet(kind,edge),pattern,angle:pattern*45},trim=false
    const stages=[]
    for(let n=0;s.phase!=='done'&&n<12;n++){
     stages.push(s.phase)
     assert.equal(finishedSheet(s,under),null)
     if(s.phase!=='cure')reject(s,confirm(s))
     for(const p of [null,{}, {x:Infinity,y:0},{x:-1,y:.5},{x:NaN,y:.6}])reject(s,trace(s,[p]))
     for(const p of [null,{}, {...move,x:Infinity}, {...move,y:103}, {...move,x:-26}, {...move,startX:260,x:64}, {...move,x:69}])reject(s,prep(s,p))
     if(trayPhases.has(s.phase)){
      reject(s,trace(s,[center,{x:.22,y:.42}]))
      if(s.phase==='soak'){
       reject(s,prep(s,{...dip,duration:holdTime-1}));reject(s,prep(s,move))
      }else reject(s,prep(s,dip))
      trim||=s.phase==='trim'
      s=prep(s,s.phase==='soak'?dip:move)
     }else if(s.phase==='place'){
      for(const p of [{x:.05,y:.17},{x:.92,y:.99},{x:.5,y:.06}]){
       const bad=trace(s,[p]);reject(bad,confirm(bad))
      }
      s=confirm(trace(s,[{x,y:kind==='gel'?.94:.68}]))
     }else if(s.phase==='cure'){
      reject(s,trace(s,[center]))
      s=confirm(s)
     }else{
      const spots=targets(s)
      assert.ok(spots.length)
      const bad=trace(s,Array(36).fill(spots[0]))
      assert.equal(bad.phase,s.phase);refused++
      if(s.phase==='press'){
       reject(s,trace(s,[spots[0],{x,y:spots[0].y}]))
       reject(s,trace(s,[{x,y:spots[0].y},null,spots[0]]))
       const prev=s
       for(const t of spots)s=trace(s,[{x,y:t.y},t])
       assert.notEqual(prev.phase,s.phase)
      }else{
       const preview=trace(s,spots,false)
       assert.equal(preview.phase,s.phase)
       assert.equal(s.covered,0)
       s=trace(s,spots)
      }
     }
    }
    assert.equal(s.phase,'done')
    const need=kind==='gel'||kind==='sticker'&&x!==.5
    assert.equal(trim,need)
    assert.deepEqual(stages,paths[kind].filter(p=>p!=='done'&&(p!=='trim'||need)))
    reject(s,trace(s,[center]));reject(s,confirm(s));reject(s,prep(s,move))
    assert.equal(finishedSheet(s,{reserve:true}),null)
    const layer=finishedSheet(s,under)
    assert.notEqual(layer,under)
    assert.notEqual(layer.heightMap,under.heightMap)
    assert(layer.heightMap.some(v=>v>75))
    assert(layer.heightMap.some(v=>v===75))
    assert(!layer.optics.wet);assert(under.optics.wet)
    const rgba=layer.getContext('2d').getImageData(0,0,512,896).data
    assert(rgba.some((v,i)=>pixels[i]!==v))
    ++routes
   }
  }
 }
}
assert.deepEqual(hp,under.heightMap)
assert.deepEqual(pixels,c.getImageData(0,0,512,896).data)
console.log({routes,refused})

const soft={...newSheet('gel'),x:.5,y:.92,phase:'press'}
const pressed=trace(soft,[{x:.5,y:.46},{x:.17,y:.46}])
assert(previewLift(soft,.17,.46)>0)
assert.equal(previewLift(pressed,.17,.46),0)
assert(previewLift(pressed,.83,.46)>0)
assert.equal(previewLift({...soft,phase:'done'},.17,.46),0)
const bath=prep(newSheet('water'),move)
assert.equal(prep(bath,{...dip,interrupted:true}),bath)
assert.equal(prep(soft,{...move,x:600}),soft)
// Exercise the actual tray and nail controllers without a browser.
const elements={}
const get=k=>elements[k]??={classList:{toggle(){},remove(){}},selectedIndex:1,append(){}}
document.getElementById=get;document.addEventListener=()=>{}
globalThis.window={addEventListener(){}}
globalThis.requestAnimationFrame=()=>1
globalThis.cancelAnimationFrame=()=>{}
const table=elements.sealTray=createCanvas(640,184)
table.getBoundingClientRect=()=>({width:320,height:92,left:0,top:0})
const surface=createCanvas(512,896)
surface.getContext('2d').drawImage(under,0,0)
let saves=0,result=null,cures=0
const clicks={}
const ui=transfers({work:()=>({layer:under}),solo:()=>({geometry:{attributes:{uv:{getY:()=>0}}},material:{map:{image:surface}}}),render(){},front(){},turn(){},save(){saves++},commit(v){result=v},cure(){cures++},on(){},click(id,f){clicks[id]=f},note(){}})
function tray(p,cancel=false){
 table.onpointerdown({pointerId:1,button:0,clientX:p.startX,clientY:p.startY})
 const e={pointerId:1,clientX:p.x,clientY:p.y}
 table.onpointermove(e)
 if(cancel)table.onpointercancel(e)
 else table.onpointerup(e)
}
function stroke(points,cancel=false){
 const str={}
 for(const p of points)ui.touch(str,p)
 if(cancel)ui.cancel()
 else ui.finish(str)
}
function current(){return get('sealCount').textContent}
// The quick way: one press per sheet, in one undo, and nothing over the edge.
ui.open();assert(ui.quick());get('sealAngle').value=30;get('sealAngle').oninput()
for(let k=0;k<6;k++)for(const p of [{x:.5,y:.5},{x:.03,y:.97},{x:.97,y:.05}]){
 clicks.sealCards(k)
 const count=saves;result=null
 stroke([{x:.5,y:.5}],true);assert.equal(saves,count);assert.equal(result,null)
 stroke([{x:.5,y:.5},p]);assert.equal(saves,count+1);assert.equal(cures,saves);assert(result.heightMap);assert(!result.optics.wet)
 if(k<3){
  // The motif keeps clear of the rim, so it was never cut off.
  const now=result.getContext('2d').getImageData(0,0,512,896).data
  let n=0;for(let i=0;i<now.length;i+=4)if(Math.abs(now[i]-pixels[i])+Math.abs(now[i+1]-pixels[i+1])+Math.abs(now[i+2]-pixels[i+2])>12){const x=i/4%512,y=(i/4-x)/512;++n;assert(x>3&&x<508&&y>8&&y<888)}
  assert(n>2000)
 }
}
get('sealType').value='water';clicks.sealWay(1);assert(!ui.quick())
for(const kind of ['water','sticker','gel']){
 const count=saves
 get('sealType').value=kind
 ui.open()
 const before=current()
 tray(move,true);assert.equal(current(),before)
 tray(move)
 if(kind==='water'){
  const cut=current();tray(dip)
  assert.equal(current(),cut)
  const old=globalThis.performance
  let stamp=1
  globalThis.performance={now:()=>stamp}
  table.onpointerdown({pointerId:2,button:0,clientX:86,clientY:46})
  stamp+=holdTime
  table.onpointerup({pointerId:2,clientX:86,clientY:46})
  globalThis.performance=old
  tray(move)
 }
 const p={x:kind==='sticker'?.15:.5,y:kind==='gel'?.91:.52}
 assert(get('sealNext').disabled)
 stroke([p],true);assert(get('sealNext').disabled)
 stroke([p]);assert(!get('sealNext').disabled)
 assert.equal(saves,count)
 get('sealNext').onclick()
 for(const phase of paths[kind].slice(paths[kind].indexOf('place')+1,-2)){
  const id=current(),q={...newSheet(kind),phase,...p}
  if(phase==='trim')tray(move)
  else if(phase==='press')for(const t of targets(q))stroke([{x:p.x,y:t.y},t])
  else stroke(targets(q))
  assert.notEqual(current(),id)
 }
 assert.equal(saves,count)
 get('sealNext').onclick()
 get('sealNext').onclick()
 assert.equal(saves,count+1)
 assert.equal(cures,saves)
 assert(result?.heightMap)
 ui.close();assert(!ui.active())
}
console.log('Tray cancellation, nail cancellation, pressed edges, top coats and one commit per sheet passed')
