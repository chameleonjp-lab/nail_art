// Works stay in this browser. The list and the drawings are kept apart so that
// opening the list never has to read every painted layer.
const NAME='nail-studio',LISTS=['works','designs']
const isPlain=v=>Object.getPrototypeOf(v)===Object.prototype||Object.getPrototypeOf(v)===null
const packed=new WeakMap()
// Relief and light maps are mostly flat, so they shrink to a fraction in size.
const types={Uint8Array,Uint8ClampedArray,Uint16Array,Float32Array}
const through=async(bytes,stream)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())
async function squeeze(v){
 const type=v.constructor.name
 if(v.byteLength<4096||!types[type]||typeof CompressionStream!=='function')return v
 return {$gzip:await through(v,new CompressionStream('gzip')),type}
}
const expand=async v=>new types[v.type]((await through(v.$gzip,new DecompressionStream('gzip'))).buffer)
// A layer is a canvas carrying relief, optics and progress as properties. It is
// never edited after it is committed, so each one needs encoding only once.
export function pack(value,image){
 const seen=new Map()
 async function walk(v){
  if(typeof v==='function')return undefined
  if(!v||typeof v!=='object')return v
  if(seen.has(v))return seen.get(v)
  if(ArrayBuffer.isView(v)){
   const job=squeeze(v)
   seen.set(v,job);return job
  }
  if(typeof v.getContext==='function'){
   if(!packed.has(v))packed.set(v,(async()=>{
    const props={}
    for(const key of Object.keys(v))if(key!=='mask')props[key]=await walk(v[key])
    return {$canvas:await image(v),w:v.width,h:v.height,props}
   })())
   const job=packed.get(v)
   job.catch(()=>packed.delete(v))
   seen.set(v,job);return job
  }
  if(Array.isArray(v))return Promise.all(v.map(walk))
  if(!isPlain(v))return undefined
  const out={}
  for(const key of Object.keys(v)){const item=await walk(v[key]);if(item!==undefined)out[key]=item}
  return out
 }
 return walk(value)
}
export function unpack(value,canvas){
 const seen=new Map()
 async function walk(v){
  if(!v||typeof v!=='object'||ArrayBuffer.isView(v))return v
  if(Array.isArray(v))return Promise.all(v.map(walk))
  if(seen.has(v))return seen.get(v)
  const job=(async()=>{
   if(v.$gzip)return expand(v)
   if(v.$canvas){
    const el=await canvas(v.$canvas,v.w,v.h)
    for(const [key,item] of Object.entries(v.props))if(item!==undefined)el[key]=await walk(item)
    return el
   }
   const out={}
   for(const [key,item] of Object.entries(v))out[key]=await walk(item)
   return out
  })()
  seen.set(v,job);return job
 }
 return walk(value)
}
export const toBlob=canvas=>new Promise((ok,no)=>canvas.toBlob(b=>b?ok(b):no(Error('画像を作れませんでした')),'image/png'))
export async function toCanvas(blob,w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h
 const url=URL.createObjectURL(blob),img=new Image()
 try{img.src=url;await img.decode();el.getContext('2d').drawImage(img,0,0)}finally{URL.revokeObjectURL(url)}
 return el
}
const wait=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})
export function library(idb=globalThis.indexedDB){
 let base
 // Private windows may refuse storage. The studio still works until it is closed.
 const memory={works:new Map(),designs:new Map()}
 const open=()=>base??=new Promise(ok=>{
  let r
  try{r=idb.open(NAME,1)}catch{ok(null);return}
  r.onupgradeneeded=()=>LISTS.forEach(n=>r.result.createObjectStore(n,{keyPath:'id'}))
  r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=()=>ok(null)
 })
 async function use(names,mode,run){
  const db=await open()
  if(!db)return run(name=>({
   get:id=>memory[name].get(id),all:()=>[...memory[name].values()],
   put:v=>{memory[name].set(v.id,v)},drop:id=>{memory[name].delete(id)}}))
  const t=db.transaction(names,mode)
  const done=new Promise((ok,no)=>{t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error||Error('保存が中断されました'))})
  done.catch(()=>{})
  const out=await run(name=>{
   const s=t.objectStore(name)
   return {get:id=>wait(s.get(id)),all:()=>wait(s.getAll()),put:v=>wait(s.put(v)),drop:id=>wait(s.delete(id))}
  })
  await done
  return out
 }
 return {
  lasting:async()=>!!await open(),
  list:async()=>(await use(['works'],'readonly',s=>s('works').all())).sort((a,b)=>b.updated-a.updated),
  read:id=>use(['designs'],'readonly',s=>s('designs').get(id)),
  write:(meta,sel)=>use(LISTS,'readwrite',async s=>{await s('works').put(meta);await s('designs').put({id:meta.id,v:1,sel})}),
  // With a time, the change is dropped when the work has been saved again since.
  patch:(id,change,time)=>use(['works'],'readwrite',async s=>{
   const old=await s('works').get(id)
   if(old&&(!time||old.updated===time))await s('works').put({...old,...change})
  }),
  copy:(id,next)=>use(LISTS,'readwrite',async s=>{
   const meta=await s('works').get(id),design=await s('designs').get(id)
   if(!meta||!design)throw Error('元の作品がありません')
   await s('works').put({...meta,...next});await s('designs').put({...design,id:next.id})
  }),
  remove:id=>use(LISTS,'readwrite',async s=>{await s('works').drop(id);await s('designs').drop(id)})
 }
}
export function nextName(list){
 const used=list.map(w=>+/^作品 (\d+)$/.exec(w.name)?.[1]||0)
 return '作品 '+(Math.max(0,...used)+1)
}
