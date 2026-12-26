import assert from 'node:assert/strict'
import {pack,unpack,library,nextName} from '../src/works.mjs'
// A canvas stands in for the browser one. Its picture is a string.
const canvas=(picture,props={})=>Object.assign(Object.defineProperty({width:512,height:896},'getContext',{value(){},enumerable:false}),{picture},props)
const image=async c=>'png:'+c.picture,draw=async(blob,w,h)=>canvas(blob.slice(4),{width:w,height:h})
const relief=Uint16Array.from({length:256*448},(_,i)=>i%7),noise=new Uint8Array(12).fill(3)
const under=canvas('under',{heightMap:relief})
const layer=canvas('layer',{heightMap:relief,optics:{ink:new Uint8Array(5000).fill(9),field:noise,wet:4},wet:{base:under,rgba:new Uint8ClampedArray(8000)},mask:canvas('scratch'),progress:{id:27,done:true,ref:undefined}})
const sel={R:[{j:1,E:7,hex:'#fff',layer,parts:[{u:.5,v:.4}],natural:{layer:under}},{j:2,layer,file:new Float32Array(49).fill(.5)}],L:[{layer:null}]}
let encoded=0
const count=c=>{encoded++;return image(c)}
const stored=structuredClone(await pack(sel,count))
assert.equal(encoded,2,'a layer shared by fingers is encoded once, scratch canvases never')
await pack({R:[{layer}],L:[]},count);assert.equal(encoded,2,'an unchanged layer is not encoded again')
const back=await unpack(stored,draw)
assert.equal(back.R[0].layer,back.R[1].layer,'fingers share the layer again')
assert.equal(back.R[0].natural.layer,back.R[0].layer.wet.base)
assert.equal(back.R[0].layer.picture,'layer');assert.equal(back.R[0].layer.mask,undefined)
assert.deepEqual(back.R[0].layer.heightMap,relief);assert.ok(back.R[0].layer.wet.rgba instanceof Uint8ClampedArray)
assert.deepEqual(back.R[0].layer.optics.field,noise);assert.equal(back.R[0].layer.optics.wet,4)
assert.deepEqual(back.R[1].file,sel.R[1].file);assert.deepEqual(back.R[0].parts,sel.R[0].parts)
assert.equal(back.R[0].layer.progress.done,true);assert.equal(back.L[0].layer,null)
assert.equal(typeof back.R[0].layer.getContext,'function')
// Without browser storage the list still works until the page closes.
const lib=library(undefined)
assert.equal(await lib.lasting(),false)
await lib.write({id:'a',name:'作品 1',updated:1},stored);await lib.write({id:'b',name:'夏',updated:2},stored)
assert.deepEqual((await lib.list()).map(w=>w.id),['b','a'],'newest first')
await lib.patch('a',{name:'春'});await lib.patch('a',{thumb:'old'},99)
assert.deepEqual((await lib.list()).find(w=>w.id==='a'),{id:'a',name:'春',updated:1},'a late picture is dropped')
await lib.copy('a',{id:'c',name:'写し',updated:3});assert.equal((await lib.read('c')).sel,stored)
await assert.rejects(lib.copy('zz',{id:'d'}))
await lib.remove('a');assert.equal(await lib.read('a'),undefined);assert.equal((await lib.list()).length,2)
assert.equal(nextName([]),'作品 1');assert.equal(nextName([{name:'作品 4'},{name:'夏'}]),'作品 5')
