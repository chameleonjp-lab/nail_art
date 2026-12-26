import {removalChoices,residue,excludeFiled} from './aftercare.mjs'
import {careStatus,removalMap} from './handspa.js'
import {structural,doseOK,curveOK,inspectAs,smileAt} from './structure.mjs'
import {fitCheck,inspectProfile,levelSurface,paintStats} from './inspection.mjs'
import {careControls,careHint,formBoard,surfacePreview,seatPreview} from './care3d.mjs'
import {dip} from './care.mjs'
import * as T from 'three'
import {catalog as courses,maintenance,arts,issues,digitName,options,begin,initStep,advance,back,clone,ready,surfaceState} from './service.mjs'
import {makePass,panel} from './treatment.mjs'
import {pick,info,problems,confirmAbort,record,button,tag,select} from './service-ui.js'
import {forms,bow,MAX_LENGTH} from './forms.mjs'
const $=id=>document.getElementById(id)
const sessions=new Map()
const drawing=step=>['paint','french','art','file'].includes(step?.type)
let timer=null
function flash(st){
 $('stage').classList.remove('activeLight','drying')
 clearTimeout(timer)
 if(st){
  $('stage').classList.add(st.type==='light'?'activeLight':'drying')
  timer=setTimeout(()=>flash(null),680)
 }
}
function formObject(p,a,upper){
 const obj=new T.Group(),mat=(color,opacity=1)=>new T.MeshStandardMaterial({color,roughness:.48,transparent:opacity<1,opacity,side:T.DoubleSide})
 const length=a.E+3
 if(upper){
  let verts=[],indices=[]
  for(let i=0;i<=18;i++)for(let j=0;j<=18;j++){
   let x=p.W*.55*(j/9-1),y=(p.L+a.E)*(i/18)
   let z=Math.sqrt(Math.max(0,p.R**2-x*x))-p.R-bow(y,p.L)+1.48
   verts.push(x,y,z);let n=i*19+j
   if(i*j)indices.push(n-20,n-19,n,n-20,n,n-1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals()
  const shell=new T.Mesh(geo,mat('#b4e5f4',.34));obj.add(shell)
 }else{
  let w=p.W+4
  function board(x,y,width,height,col,z=0){
   const mesh=new T.Mesh(new T.BoxGeometry(width,height,.085),mat(col))
   mesh.position.set(x,y,z);obj.add(mesh)
  }
  board(0,length/2,w,length,'#dbac6f')
  for(let x=-Math.floor(w/2);x<=Math.floor(w/2);x++)board(x,length/2,x===0?.16:.046,length,'#805434',.05)
  for(let y=1;y<length;y++)board(0,y,w,.052,'#74492b',.05)
  obj.position.set(0,(p.L-.6)*.001,-.0014)
  obj.rotation.x=-.15
 }
 obj.scale.setScalar(.001);obj.traverse(o=>o.userData.moving=true)
 return obj
}
export function controller(api){
 const key=()=>api.key(),session=()=>api.mode()===3?sessions.get(key()):null,job=()=>{let s=session();return s?.steps[s.index]}
 let pass=null,locked=false,pending=0
 function idle(){
  cancelAnimationFrame(pending);pending=0;flash(null);pass=null
  $('practice').hidden=api.mode()!==3
  $('coursePanel').hidden=true;$('chooseService').hidden=false
  $('studio').hidden=api.mode()!==3
  for(const el of [$('clearArt'),$('coat'),$('file'),$('see'),$('scope'),$('tools'),$('ink'),$('paintKit').querySelector(':scope > .small')])el.hidden=false
  $('practice').classList.remove('gesture')
  api.protectLayer(false)
 }
 function repaint(){api.remount();decorate()}
 function redraw(resetView=true){
  api.show(resetView)
  document.querySelector('aside').scrollTop=0;api.revealArt()
 }
 function create(i,v,art,target,where=key()){
  const src=api.stored(where),s=begin(i,v,art,src,target)
  initStep(s);sessions.set(where,s)
  return s
 }
 function choose(){
  const reservation=[...sessions.entries()].find(([k,s])=>s.target===key())
  if(reservation){api.note(digitName(reservation[0])+'を先に仕上げてください');return}
  const src=api.stored(key())
  pick(key(),(i,v,art,target)=>{
   create(i,v,art,target)
   api.beginMode()
  },!!(src.cap||src.natural?.layer||src.natural?.parts?.length),k=>sessions.has(k)||[...sessions.values()].some(s=>s.target===k),(src.cap?src:src.natural)?.removal)
 }
 $('chooseService').onclick=choose
 $('fromDemo').onclick=()=>{if(sessions.has(key()))api.beginMode();else choose()}
 function abort(){
  sessions.delete(key());redraw();api.note('開始前に戻しました')
 }
 function retry(){
  let s=session();s.draft=clone(s.start);s.form=s.startForm;initStep(s);redraw()
 }
 $('cancelCourse').onclick=()=>confirmAbort(abort)
 $('retryJob').onclick=retry
 $('prevJob').onclick=()=>{let s=session();if(!s.u.blocked&&back(s))redraw()}
 $('jobInfo').onclick=()=>info(session(),job())
 $('jobIssues').onclick=()=>problems(session(),job(),i=>{
  let s=session();s.u.blocked=i;flash(null);drawControls();api.syncWorkbench()
 },abort)
 function next(){
  const s=session(),st=job()
  if(!s||locked||!ready(st,s.u)||api.busy())return
  if(st.type==='rub'){
   const a=surfaceState(s.draft)
   a.layer=pass.finish()
   if(st.effect==='top'||st.effect==='oil')a.finish=0
   if(st.effect==='matte')a.finish=1
   if(st.effect==='fill'){a.finish=0;a.art=0;a.rise=10;a.peak=65}
   if(st.effect==='thin')a.rise=(a.rise||0)*.5
   if(st.effect==='refine'){a.polishWear=pass.field.amount.slice();a.finish=1}
   if(st.effect==='sand')a.finish=1
   if(st.effect==='base')a.finish=0
  }

  let status=advance(s)
  locked=true;setTimeout(()=>{locked=false;statusUpdate()},250)
  if(status==='finish'){
   let k=key()
   const finished=surfaceState(s.draft)
   if(s.c!==17){
    finished.removal=removalChoices(s.c,s.v)
    finished.sheetKind=finished.sheetBase=null
   }
   s.draft.lastService={name:courses[s.c][0],material:options[s.c]?.[s.v]||'',art:s.c===7?arts[s.art][1]:''}
   if(!maintenance(s.c)&&s.draft.cap)s.draft.natural=null
   api.commit(s.draft);sessions.delete(k)
   if(s.target&&!sessions.has(s.target))create(7,0,s.art,null,s.target)
   redraw()
   record(k,s,()=>api.move(s.target),api.hand)
   return
  }
  if(st.type==='light'||st.type==='wait')flash(null)
  redraw()
 }
 $('nextJob').onclick=next
 function statusUpdate(){
  let s=session(),st=job();if(!s||!st)return
  let u=s.u
  $('nextJob').disabled=locked||!ready(st,u)
  $('prevJob').disabled=u.blocked||!s.previous.length
  $('retryJob').disabled=!!u.blocked
  if(u.blocked)return
  let hint=$('jobStatus')
  if(!hint)return
  if(st.type==='slice'){
   const b=$('sliceBead')
   b.disabled=!doseOK(u.dose)||u.cut===u.dose
   hint.textContent=!doseOK(u.dose)?'模型の目安は30〜75%です。':b.disabled?'切り分けました。':'量が決まったら、へらで切り分けます。'
  }
  if(st.type==='curve')hint.textContent=curveOK(u.left,u.right)?'両側の丸みがそろいました。':'左右の差 '+Math.abs(u.left-u.right)+'　両側から均等に調整します。'
  if(st.type==='fit')hint.textContent=fitCheck(st,u)||(st.kind==='form'?'幅・傾き・切り込み・巻き込みが合いました。':'幅と傾きが合いました。')
  if(st.type==='inspect')hint.textContent=st.v.map(v=>['正面','側面','先端','裏側'][v]+(u.seen.includes(v)?' ✓':' 未確認')).join('　')+
   (u.inspection.ok?'':' ／ '+u.inspection.faults+'。調整して再確認してください。')+
   (s.draft.cap||[8,16].includes(s.c)?'　'+u.inspection.details:'')
  if(st.type==='rub'){$('completePass').disabled=u.cover<55||u.cover>=100;$('completePass').textContent=u.cover<55?'55%から残りを仕上げられます':u.cover>=100?'全面を仕上げました':'残りを仕上げる'}
  if(st.type==='rub')hint.textContent='作業範囲 '+u.cover+'%　目標 '+st.minimum+'%'+(u.cover>=st.minimum&&u.cover<100?'　残りは次の工程で仕上げます。':'')
  careHint(st,s,pass,hint,$('completePass'))
  careStatus(st,s,hint,pass,api)
  if(structural(st.effect)){
   $('completePass').hidden=true
   const q=u.profile||pass.analysis(),direct=st.effect==='direct'
   hint.textContent=u.loaded!==(direct?1:2)?(direct?'専用液を筆に含ませてください。':u.loaded?'粉を取って玉を作ります。':'先に液を含ませてください。'):
    direct&&!q.placed?'中央の帯からスタートします。':
    '作業範囲 '+q.percent+'% ／ 目標 '+st.minimum+'%　左・中央・右 '+q.zones.join(' / ')+'%（各70%以上）　'+
    (direct?'中央の帯':'境の弧')+' '+q.seam.join(' / ')+'%（各85%以上）'+(!q.moved?'　筆を滑らせて広げます。':'')
   return
  }
  if(st.type==='paint'||st.type==='french'){
   const tip=st.type==='french'
   hint.textContent=(tip?'先端':'全体')+' '+(u.paint?.painted||0)+'% ／ 目標 '+(tip?65:70)+'%　'+
    '左・中央・右 '+(u.paint?.zones||[0,0,0]).join(' / ')+'%（各'+(tip?42:50)+'%以上）'+
    (u.paint?.outside>=20?'　はみ出しを「戻す」で直します。':'')
   return
  }
  if(st.type==='art'){hint.textContent=u.changed?'アートを固定しました。':'下のアート欄で最後の手順まで進めます。';return}
  if(drawing(st))hint.textContent=u.changed?'操作を反映しました。確認して進めます。':st.type==='file'?'先端を横になぞって削ります。':'模型の表面に描くと次へ進めます。'
 }
 function drawControls(){
  const s=session(),st=job(),u=s.u,box=$('jobControls')
  box.replaceChildren()
  const a=surfaceState(s.draft),showTools=drawing(st)&&!u.blocked
  $('studio').hidden=!showTools
  api.protectLayer(showTools)
  $('practice').classList.toggle('gesture',showTools)
  $('coat').hidden=st.type!=='paint';$('file').hidden=st.type!=='file'
  $('tools').hidden=$('ink').hidden=st.type==='file'
  $('clearArt').hidden=$('see').hidden=$('scope').hidden=true
  $('paintKit').querySelector(':scope > .small').hidden=true
  $('courseName').textContent=digitName(key())+'　'+courses[s.c][0]+(s.c===7?(s.target?' 1/2':' 2/2'):'')
  $('courseProgress').max=s.steps.length;$('courseProgress').value=s.index+1
  $('jobCount').textContent=(s.index+1)+' / '+s.steps.length
  $('jobTitle').textContent=st.title
  $('jobHelp').textContent=st.help
  $('nextJob').textContent=s.index===s.steps.length-1?'確定する':'次の工程'
  $('serviceAlert').textContent=''
  if(u.blocked){
   tag('p',issues[u.blocked][1]+'。'+issues[u.blocked][3],box,'issue')
   button('解消を確認して工程をやり直す',retry,box,'primary')
   statusUpdate();return
  }
  function slider(label,k,min,max,unit,cb){
   let wrap=tag('label',label,box),b=tag('input','',wrap),out=tag('output',u[k]+unit,wrap)
   b.type='range';b.min=min;b.max=max;b.value=u[k];if(k==='length'){b.step='.5';b.value=u[k]}b.setAttribute('aria-label',label)
   const format=v=>['round','rise'].includes(k)?(v/100).toFixed(2)+' mm':v+unit
   out.textContent=format(u[k])
   b.oninput=()=>{u[k]=+b.value;out.textContent=format(b.value);u.done=true;cb();statusUpdate()}
  }
  function views(arr){
   let row=tag('div','',box,'svline')
   arr.forEach(v=>button(['正面','側面','先端','裏側'][v]+'を見る',()=>api.view(v),row))
  }
  switch(st.type){
   case 'slice':{
    slider('押し出す量','dose',0,100,'%',()=>{delete u.cut})
    button('へらで切り分ける',()=>{if(doseOK(u.dose))u.cut=u.dose;statusUpdate()},box,'primary').id='sliceBead'
    break
   }
   case 'curve':{
    const bend=()=>{a.pinch={left:u.left,right:u.right};repaint()}
    slider('左から押す','left',0,100,'%',bend)
    slider('右から押す','right',0,100,'%',bend)
    views([2,3])
    tag('small','練習用の模型に限った操作です。先端から断面を確認できます。',box)
    break
   }
   case 'arch':
    slider('厚み','rise',5,60,' × 0.01㎜',()=>{a.rise=u.rise;a.peak=u.peak;repaint()})
    slider('頂点の位置','peak',30,70,'%',()=>{a.rise=u.rise;a.peak=u.peak;repaint()})
    tag('small','根元を0%、先端を100%とした模型です。位置か厚みを動かして調整します。',box);break
   case 'shape':
    slider('先端の調整','round',0,26,' × 0.01㎜',()=>{a.round=u.round;repaint()})
    tag('small','先端の丸みをスライダーで整えます。',box);break
   case 'fit':
    select('形',forms,j=>{a.j=j;u.shape=j;repaint()},box,u.shape)
    slider('延長','length',3,MAX_LENGTH,' mm',()=>{a.E=u.length;repaint();api.fit()})
    slider('幅','width',85,115,'%',()=>repaint())
    slider('傾き','tilt',-15,15,'°',()=>repaint())
    if(st.smile)slider('弧の深さ','smile',20,75,'%',repaint)
    break
   case 'seat':
    slider('密着','seat',0,100,'%',()=>repaint())
    tag('small','横から確認し、100%まで下ろします。',box);break
   case 'inspect':
    views(st.v)
    if(!u.inspection.ok&&u.inspection.valid){
     button('段差をならして再確認',()=>{
      levelSurface(a,u.inspection)
      u.inspection=inspectProfile(a,inspectAs(s.c));u.seen=[]
      repaint();drawControls()
     },box)
     tag('small','模型の補助機能です。前の工程に戻って自分で調整することもできます。',box)
    }
    break
   case 'light':case 'wait':case 'release':{
    let btn=button(st.type==='light'?'模型に照射する':st.type==='release'?'型を取り外す':'経過を再現する',()=>{
     if(st.type==='release'){s.form=null;repaint()}
     else flash(st)
     u.done=true;btn.textContent=st.type==='release'?'型を外しました':st.type==='light'?'照射を再現しました':'経過を確認しました';btn.disabled=true;statusUpdate()
    },box,'primary')
    if(u.done){btn.textContent=st.type==='release'?'型を外しました':st.type==='light'?'照射を再現しました':'経過を確認しました';btn.disabled=true}
    if(st.type!=='release')tag('small','模型上の演出です。実際の時間・条件とは異なります。',box)
    break
   }
   case 'bath':
    slider('水の深さ','water',0,100,'%',()=>{if(u.water>=90)u.immersed=true});break
   case 'rub':
    if(st.effect==='off')removalMap(box,s)
    if(structural(st.effect)){
     const direct=st.effect==='direct'
     const label=direct?'筆に専用液を含ませる':'筆に液を含ませる'
     const wet=button(label,()=>{u.loaded=1;drawControls()},box)
     wet.disabled=u.loaded>=1
     if(!direct){
      const bead=button(st.effect==='ivory'?'白の粉を取る':'地色の粉を取る',()=>{if(u.loaded===1)u.loaded=2;drawControls()},box)
      bead.disabled=u.loaded!==1
     }
     tag('small',direct?'爪の中央から、すでに置いた材料に筆を重ねて広げます。':'青い範囲が今回の造形部分、赤い帯が接合する境です。',box)
    }
    if(st.effect==='powder'){
     let l=tag('label','粉の色',box),b=tag('input','',l);b.type='color';b.value=api.ink()
     b.oninput=()=>{api.setInk(b.value);u.powder=b.value;u.mask=null;u.cover=0;repaint();statusUpdate()}
    }
    break
   case 'french':{
    let l=tag('label','',box),b=tag('input','',l);b.type='checkbox';b.checked=u.guide!==false;l.append('境界の補助を使う')
    b.onchange=()=>u.guide=b.checked;break
   }
   case 'art':
    tag('small',arts[st.art][4],box)
    break
  }
  careControls(st,s,slider,box,repaint,flush,()=>pass)
  if(st.type==='rub')button('残りを仕上げる',()=>{
   if(u.cover<55||$('completePass').hidden||structural(st.effect))return
   pass.full();paintPass();u.cover=100;u.mask=pass.save();statusUpdate()
  },box).id='completePass'
  tag('small','',box).id='jobStatus';statusUpdate()
 }
 function decorate(){
  let s=session(),st=job();if(!s)return
  const u=s.u,n=api.solo(),p=api.spec(),a=surfaceState(s.draft)
  let form=st.kind||s.form
  if(form==='half'||st.kind==='half'){
   const tx=n.material.map,c=tx.image.getContext('2d')
   const y=Math.floor(896*(a.E+1.55)/(p.L+a.E))
   c.fillStyle='#edccc1';c.fillRect(0,0,512,y);c.fillStyle='#955f6699';c.fillRect(0,y-6,512,7);tx.needsUpdate=true
  }
  if(form==='form'||form==='upper'){
   const model=form==='form'?formBoard(p,a,st.type==='fit'?u:a.board||u):formObject(p,a,true)
   n.add(model)
  }
  if(st.type==='fit'&&form!=='form'){n.scale.x=u.width/100;n.rotation.x=u.tilt*Math.PI/180;n.position.z=.0012}
  if(st.smile){
   const tx=n.material.map,c=tx.image.getContext('2d')
   c.beginPath();c.moveTo(0,0)
   for(let x=0;x<=512;x+=4)c.lineTo(x,896*smileAt(x/512,a.E,p.L,u.smile))
   c.lineTo(512,0);c.closePath();c.fillStyle='#fffaf0ce';c.fill()
   c.strokeStyle='#904363';c.lineWidth=4;c.stroke();tx.needsUpdate=true
  }
  if(st.type==='seat')seatPreview(n,p,s)
  if(st.type==='rub'){
   pass=makePass(st.effect,n.material.map.image,a,p,api.ink(),s)
   if(st.effect==='off')excludeFiled(pass.field,n.geometry.attributes.uv)
   if(u.mask)pass.undo(u.mask);paintPass()
  }
 }
 function paintPass(){
   if(pass.preview)pass.preview(api.solo())
   else surfacePreview(api.solo(),pass,job(),session())
   let tx=api.solo().material.map
   tx.image.getContext('2d').drawImage(pass.paint(),0,0);tx.needsUpdate=true;api.render()
 }
 function enter(){
  idle()
  let s=session(),st=job();if(!s)return
  $('coursePanel').hidden=false;$('chooseService').hidden=true
  let u=s.u

  if(st.type==='file')api.tool(6)
  if(st.type==='paint')api.tool(0,s.ink||'#ba4266')
  if(st.type==='french')api.tool(1,s.detailInk||'#fff6ed',1.5)
  if(st.type==='art'){
   let k=st.art
   api.tool([13,20,25,26,36,40,43].includes(k)?2:[8,9,10,11,22,23,24].includes(k)?3:[7,12,29].includes(k)?4:1,s.detailInk||'#fff3e0')
  }
  if(st.type==='rub'){api.tool(['base','top','matte','extend','patch','powder','tipPowder'].includes(st.effect)?0:3,st.effect==='powder'?(u.powder||'#c06978'):undefined)}
  if(structural(st.effect))api.tool(0,st.effect==='ivory'?'#fffaf0':st.effect==='rose'?'#df8a96':'#fac8be')
  if(st.type==='curve')api.view(2)
  if(['arch','seat'].includes(st.type))api.view(1)
  if(st.type==='handcare')api.spa(st,u,statusUpdate)
  decorate();drawControls()
 }
 function inspect(v){
  const s=session()
  if(job()?.type==='rub')$('serviceAlert').textContent=v?'正面に戻すと作業を再開できます。':''
  if(job()?.type==='inspect'&&!s.u.blocked&&!s.u.seen.includes(v)){s.u.seen.push(v);statusUpdate()}
 }
 function gesture(){
  const s=session(),st=job()
  if(!s)return 'draw'
  if(s.u.blocked)return 'camera'
  if(st.type==='rub')return dip(st.effect)?'camera':'rub'
  if(st.type==='art'&&api.inParts())return 'draw'

  return drawing(st)?'draw':'camera'
 }
 function mark(){
  const s=session(),st=job();if(!s||!drawing(st))return
  const a=surfaceState(s.draft),b=surfaceState(s.start)
  s.u.changed=a.file!==b.file||a.layer!==b.layer||(a.parts!==b.parts&&!!(a.parts?.length||b.parts?.length))
  if(st.type==='art')s.u.changed=s.u.completedArt=!!(a.layer?.progress?.done&&a.layer.progress.id===st.art&&a.layer.progress.run==='course')
  if((st.type==='paint'||st.type==='french')&&s.u.changed){
   // Compare visible coverage and thickness with the start of this layer.
   const mini=panel(24,42),g=mini.getContext('2d',{willReadFrequently:true})
   function read(source){g.clearRect(0,0,24,42);if(source)g.drawImage(source,0,0,24,42);return g.getImageData(0,0,24,42).data}
   s.u.paint=paintStats(read(a.layer),read(b.layer),a.layer?.heightMap,b.layer?.heightMap,st.type==='french')
   s.u.changed=s.u.paint.ok;mini.width=0
  }else if(st.type==='paint'||st.type==='french')s.u.paint=null
  if(st.type==='paint')s.ink=api.ink()
  if(['art','french'].includes(st.type))s.detailInk=api.ink()
  statusUpdate()
 }
 function flush(){
  cancelAnimationFrame(pending);pending=0
  if(!pass||!session())return
  paintPass()
  const u=session().u
  if(pass.analysis)u.profile=pass.analysis()
  if(job().effect==='off')u.residue=residue(pass.field)
  u.cover=u.residue?.percent??pass.coverage();statusUpdate()
 }
 function runStroke(str,x,y){
  const s=session()
  if(str.action==='rub'){
   if(!str.backup)str.backup=s.u.mask||pass.save()
   if(pass.coverTexels(str.targets,x,y,str.last)===false){str.last=[x,y,false];return}
   if(!pending)pending=requestAnimationFrame(flush)
  }
  str.last=[x,y];str.mark=true
 }
 return {session,job,enter,inspect,gesture,mark,runStroke,has:k=>sessions.has(k),reset(){sessions.clear();idle()},
  keepPass(){flush();session().u.mask=pass.save()},
  rollback(str){if(str.action==='rub'&&pass){if(str.backup)pass.undo(str.backup);flush()}},
  guidedTip:()=>job()?.type==='french'&&session().u.guide!==false,
  isLocked:()=>sessions.size>0
 }
}
