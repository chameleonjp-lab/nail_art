import assert from 'node:assert/strict'
import {cloneAll,changedNails,designFor} from '../src/designs.mjs'
const nail=()=>({j:5,E:7,col:2,art:0,cap:true})
const sel={R:Array.from({length:5},nail),L:Array.from({length:5},nail)}
const layer={name:'layer'},before=cloneAll(sel)
assert.deepEqual(changedNails(sel,before),[],'a copy starts equal')
sel.R[1].layer=layer;sel.L[4].natural={cap:true,layer}
assert.deepEqual(changedNails(before,sel),[['R',1],['L',4]],'only edited nails are listed')
const after=cloneAll(sel)
sel.L[4].natural.layer=null
assert.equal(after.L[4].natural.layer,layer,'the natural-nail record is copied too')
assert.equal(after.R[1].layer,layer,'layers are shared, not duplicated')
const thumb={W:13,L:14},little={W:8,L:9}
const source={...nail(),layer,lastService:{name:'x'},parts:[{u:.5,v:.4,size:4},{u:.2,v:.2,size:.6}]}
const small=designFor(source,thumb,little)
assert.equal(small.layer,layer);assert.equal(small.lastService,undefined)
assert.ok(Math.abs(small.parts[0].size-4*8/13)<1e-9,'ornaments follow the nail width')
assert.equal(small.parts[1].size,.5,'and stay large enough to select')
assert.equal(source.parts[0].size,4,'the source is not changed')
assert.equal(designFor(source,little,thumb).parts[0].size<=7,true)
console.log('Design copy and history checks passed')
