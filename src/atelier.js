import {types} from './jewels.js'
import {info,operate,track,materials,part,demoArt,copy} from './art.js'
import {optical,lighting,syncOptics} from './optics.js'
import {arts} from './service.mjs'
const $=k=>document.getElementById(k),val=k=>+$(k).value
export function atelier(api){
 let timer,flash=false,token='',serial=0,browse=false
 const lock=()=>api.job()?.type==='art', nail=api.work
 const id=()=>lock()?api.job().art:(nail().chosen??27)
 const run=()=>lock()?'course':nail().seq||0
 const state=()=>info(nail().layer,id(),run())
 const tool=()=>id()?state().s.tool:$('mat').value
 const msg=t=>$('aStatus').textContent=t
 // What went wrong is also shown beside the nail, where the eyes are.
 const fail=t=>{msg(t);api.note(t)}
 function params(t){
  return {kind:val('accent'),two:$('dualMag').checked,tool:t,art:id(),color:$('aColor').value,color2:$('aSecond').value,flow:val('flow')/100,eta:val('eta'),pattern:$('pattern').selectedIndex,angle:val('axis'),inclination:val('angle'),mm:val('width'),seed:serial,distance:val(t==='spray'?'sprayGap':'gap'),shape:$('magShape').value}
 }
 function light(){
  const a=val('lamp')
  lighting(a,flash);api.light(a,flash)
  $('strobe').classList.toggle('on',flash);$('strobe').setAttribute('aria-pressed',flash)
 }
 $('strobe').onclick=()=>{flash=!flash;light()};$('lamp').oninput=light
 types.forEach((label,i)=>$('accent').add(new Option(label,i)))
 $('recipe').add(new Option('自由に素材を使う','0'))
 // The shelf shows every technique as a finished nail. The picture is one sheet
 // of 11 columns made by scripts/shelf.mjs from the same samples as the studio.
 let group,row
 const plain={色境界:'フレンチ・塗り分け',光:'光・きらめき',転写:'スタンプ',封入:'中に閉じ込める',複合:'組み合わせ'}
 const card=(name,i)=>{
  const b=document.createElement('button'),pic=document.createElement('i'),label=document.createElement('span')
  if(i)pic.style.backgroundPosition=(i-1)%11*10+'% '+Math.floor((i-1)/11)*100/3+'%'
  else pic.textContent='＋'
  label.textContent=name;b.append(pic,label);b.dataset.art=i
  b.onclick=()=>{
   if(i===nail().chosen&&!state().done){browse=false;api.sync()}else choose(i)
   document.querySelector('aside').scrollTop=0
  }
  return b
 }
 const free=card('自由に素材を使う',0);free.className='free';$('artShelf').append(free)
 arts.slice(1).forEach(([cat,name],i)=>{
  if(!group||cat!==group.label){
   group=document.createElement('optgroup');group.label=cat;$('recipe').append(group)
   const title=document.createElement('h2');title.textContent=plain[cat]||cat
   row=document.createElement('div');row.dataset.kind=title.dataset.kind=title.textContent;$('artShelf').append(title,row)
  }
  row.append(card(name,i+1))
  group.append(new Option((i+1)+'　'+name,i+1))
 })
 // One kind at a time keeps the 44 techniques within a short row on a phone.
 const kinds=['すべて',...new Set([...$('artShelf').querySelectorAll('h2')].map(h=>h.textContent))]
 for(const name of kinds){
  const b=document.createElement('button');b.textContent=name
  b.onclick=()=>{
   for(const c of $('artKinds').children){const on=c===b;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)}
   for(const el of $('artShelf').querySelectorAll('[data-kind]'))el.hidden=name!=='すべて'&&el.dataset.kind!==name
   free.hidden=name!=='すべて';$('artShelf').scrollLeft=0
  }
  $('artKinds').append(b)
 }
 $('artKinds').firstChild.click()
 for(let [k,v] of Object.entries(materials))$('mat').add(new Option(v,k))
 function sketch(s){
  const c=$('artTrace').getContext('2d');c.clearRect(0,0,112,196)
  c.lineJoin=c.lineCap='round';c.lineWidth=Math.max(5,s?.mm*7||0);c.strokeStyle='#ac5972'
  for(let l of s?.lines||[]){
   c.beginPath();for(let [x,y] of l)c.lineTo(x*112,y*196);c.stroke()
   c.fillStyle='#753051';c.beginPath();c.arc(l[0][0]*112,l[0][1]*196,l.length>1?6:12,0,7);c.fill()
  }
  if(!s?.lines){
   let g=c.createLinearGradient(0,0,112,196);['#662041','#c4638f','#ffefd9','#ba537c','#5d1d3c'].forEach((v,i)=>g.addColorStop([0,.41,.5,.59,1][i],v));c.fillStyle=g;c.fillRect(0,0,112,196)
  }
 }
 function refresh(){
  if(!api.active())return
  browse&&=!lock();$('artShelf').hidden=$('artKinds').hidden=!browse;$('artMain').hidden=browse;$('artList').hidden=lock()
  const {row,i,s,met,done,hint}=state(),k=[api.key(),id(),i,run()].join('/'),t=tool(),free=!id(),mag=t==='magnet'
  if(token!==k){
   token=k
   if(s?.mm)$('width').value=s.mm
   if(s?.color&&!['magnet','stamp','reverse'].includes(t))$('aColor').value=s.color
   if(t==='magnet'&&s){
    $('magShape').value=s.shape||'bar';$('gap').value=2;$('axis').value=s.rule==='front'?0:-28
   }
   if(t==='coat'){$('aColor').value='#ffcead';$('aSecond').value='#75c6f0'}
   if(i===0&&t!=='flashOn'&&flash){flash=false;light()}
   if(t==='jewel')$('accent').value=id()===36?11:2
   if(t==='plate')$('aColor').value='#ffe4b4'
   if(t==='back')$('aSecond').value='#e693ae'
   if(t==='flash'||t==='flashOn'&&!done){flash=false;light()}
   sketch(s)
  }
  $('accentRow').hidden=t!=='jewel'
  $('dualRow').hidden=t!=='coat'&&!free
  $('artTrace').style.transform=$('facing').getAttribute('aria-pressed')==='true'?'rotate(180deg)':''
  $('recipe').value=id();$('recipe').disabled=lock()
  $('artGuide').hidden=free;$('sample').hidden=free||lock()
  $('mat').hidden=!free&&!materials[t];$('mat').disabled=!free
  if(!free&&materials[t])$('mat').value=t
  $('magTools').hidden=$('magHeight').hidden=!mag
  $('airGap').hidden=t!=='spray'
  $('patternRow').hidden=!['plate','stencil','sticker',...(free?['stamp','reverse']:[])].includes(t)
  $('orient').hidden=!mag&&!['duo','stamp','reverse','sticker','film','stencil','flower','glass','jewel'].includes(t)
  $('freeActions').hidden=!free
  $('unmask').disabled=!nail().layer?.reserve
  for(const k of ['gap','sprayGap','axis'])$(k+'Val').textContent=val(k)+(k==='axis'?'°':' mm')
  if(s){
   $('aCount').textContent=done?'仕上がり':(i+1)+' / '+row.length+'　'+arts[id()][1]
   $('aTitle').textContent=done?'固定しました':s.title
   $('directions').textContent=done?(lock()?'次の工程に進めます':'ほかの指にも同じ絵を写せます。向きを変えると、光り方も見られます。'):hint||(s.lines?'左の見本に沿って爪に描きます。':'右のボタンで実行')
   $('aStep').textContent=done?'やり直す':s.lines?'次へ':({cure:'硬化',coat:'塗布',base:'下地',lift:'剥がす',compare:'光を動かす',flashOn:'点灯',dust:'払う',peel:'剥がす',plate:'塗る',scrape:'かき取る',pick:'拾う',back:'彩色'})[t]
   $('aStep').disabled=!!(done&&lock()||!done&&s.lines&&!met)
  }
  const ended=done&&!lock()&&!free
  $('aCopy').hidden=!ended;$('aStep').classList.toggle('primary',!ended)
  msg(mag?'磁石を動かします。距離0では接触するため停止します。':free?'素材を選んで爪をなぞります。磁石は固める前の磁性ジェルにだけ反応します。':arts[id()][4])
  api.render()
 }
 function choose(v){
  if(lock())return
  const drawn=!!nail().layer
  if(v&&nail().layer?.reserve){
   const layer=operate(nail().layer,'lift')
   if(layer){api.save();api.commit(layer)}
  }
  browse=false;nail().chosen=v;nail().seq=(nail().seq||0)+1
  api.front();clearTimeout(timer);token='';api.sync()
  if(drawn)api.note('今の絵の上に重ねて描きます',['前の絵を消す',()=>$('clearArt').click()])
 }
 $('aCopy').onclick=()=>$('openCopy').click()
 $('recipe').onchange=()=>choose(val('recipe'))
 $('artList').onclick=()=>{browse=true;api.front();api.sync();document.querySelector('aside').scrollTop=0}
 $('mat').onchange=()=>{api.front();api.sync()}
 for(const k of ['axis','gap','sprayGap','magShape','aColor'])$(k).oninput=refresh
 function store(a,parts,before){
  clearTimeout(timer);if(!before)api.save()
  if(id()&&!lock()&&!state().n&&!state().i&&!state().done)nail().artBase={layer:nail().layer,parts:nail().parts}
  if(parts)nail().parts=parts
  api.commit(a);refresh()
 }
 $('sample').onclick=()=>{
  if(lock()||!id())return
  const {a,parts}=demoArt(id()),had=nail().layer||nail().parts?.length
  a.progress.run=run();api.save();flash=id()===29;light()
  store(a,parts,true);api.turn();msg('見本です。「戻す」で試す前の状態に戻ります。')
  if(had)api.undoNote('見本に替えました。前の絵や飾りは戻せます')
 }
 function action(t){
  const {s,done}=state(),old=nail().layer
  if(t==='step'){
   if(done){
    if(lock())return
    api.save()
    const before=nail().artBase
    nail().parts=before?.parts||[]
    delete nail().artBase
    nail().seq=(nail().seq||0)+1
    clearTimeout(timer);token=''
    api.commit(before?.layer||null)
    api.front();api.sync()
    return
   }
   t=s.lines?'advance':s.tool
  }
  const a=operate(old,t,params(t))
  if(!a){fail(old?.reserve?'先に型を外してください。':'まだ動かせる粒子がありません。');return}
  if(t==='reset')a.progress={id:id(),i:state().i,run:run(),ref:state().ref}
  else if(!track(a,old,id(),run(),t,[]))return
  api.save()
  if(t==='cure')api.cure()
  if(t==='flashOn'){flash=true;light()}
  if(t==='compare'){$('lamp').value=val('lamp')>0?val('lamp')-100:val('lamp')+100;light()}
  if(t==='coat'&&!id())$('mat').value='magnet'
  store(a,null,true);api.sync()
  if(a.progress?.done)api.turn()
 }
 for(let [k,v] of Object.entries({aStep:'step',magAll:'coat',unmask:'lift',setGel:'cure',reflow:'reset'}))$(k).onclick=()=>action(v)
 function paint(str,point){
  const {s,done}=state(),a=nail().layer,t=tool()
  if(done||s&&!s.lines||!materials[t])return
  if(!str.p){clearTimeout(timer);serial++;str.p={...params(t),points:[]}}
  const p=str.p,pts=p.points
  if(pts.length>=128){
   // Keep the first and last sample of each segment and never bridge gaps.
   p.points=pts.filter((v,i)=>i%2===0||v.breakBefore||pts[i+1]?.breakBefore||i===pts.length-1)
   if(p.points.length>=256)return
  }
  p.points.push(point);str.version=(str.version||0)+1
  if(t==='magnet'){
   if(!p.distance||!a?.optics?.wet)return
   const prev=str.opt||a.optics
   str.opt=optical(prev,'magnet',{...p,...point})
   if(str.opt===prev)return
   str.mark=true;syncOptics(api.solo().material,str.opt);api.render();return
  }
  if(!str.pending)str.pending=requestAnimationFrame(()=>{
   str.pending=0
   if(!api.live(str))return
   if(str.preview)str.preview.width=0
   const next=str.preview=operate(a,t,p)
   str.revision=str.version
   if(!next)return
   const mat=api.solo().material,tx=mat.map,c=tx.image.getContext('2d')
   c.drawImage(str.base,0,0);c.drawImage(next,0,0);tx.needsUpdate=true
   syncOptics(mat,next.optics);api.render()
  })
 }
 function finish(str){
  const old=nail().layer,t=tool(),p=str.p
  cancelAnimationFrame(str.pending)
  if(!p){fail(state().s?.lines?'爪の表側で操作してください。':'右のボタンで工程を進めます。');return}
  const next=t==='magnet'?str.mark&&copy(old):str.revision===str.version?str.preview:operate(old,t,p)
  if(t==='magnet'&&next)next.optics=str.opt
  if(!track(next,old,id(),run(),t,p.points)){
   api.remount()
   fail(t==='jewel'?'固定ジェルを置いた場所に合わせてください。':t==='magnet'?'磁石の距離と未硬化部分を確認してください。':!next?'材料が動きません。色を置いた場所をなぞってください。':'位置や線の向きを左の例に合わせてください。')
   return
  }
  if(!id())delete next.progress
  const parts=t==='jewel'?[...(nail().parts||[]),part(id(),p)]:null
  const clash=parts&&api.conflict(parts)
  if(clash){api.remount();fail(clash);return}
  store(next,parts)
  if(t==='ink'||t==='bloom'){
   let n=0,last=next
   const grow=()=>{
    if(!api.active()||nail().layer!==last||n++>=7)return
    const a=operate(last,'grow',p)
    if(!a)return
    api.commit(a);last=a;timer=setTimeout(grow,168)
   }
   timer=setTimeout(grow,135)
  }
 }
 return {refresh,paint,finish,browsing:()=>browse&&!lock(),open(){browse=!lock()&&(nail().chosen==null||state().done)},tool,params,lock,
  capture:()=>({flash,angle:val('lamp')}),
  restore:l=>{if(l){flash=l.flash;$('lamp').value=l.angle;light()}},
  completed:()=>!!state().done,drawable:()=>!(browse&&!lock())&&(!id()||!state().done&&!!state().s?.lines)}
}
