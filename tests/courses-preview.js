// Preview-only. Append after src/start.js in a local QA build; never ship this entry.
// Path inputs are projected through the actual camera. Only the application controls
// change course state. Every step waits for the ordinary input lock to release.
import {catalog as courseList,digitName as courseDigit,menu as courseMenu} from './service.mjs'
import {recipe as demoSteps} from './recipes.mjs'
import {triangleAt as lookup} from './contact.mjs'
import {stations as courseStations} from './aftercare.mjs'
if(window===window.top){
 const go=document.createElement('button')
 go.style='position:fixed;z-index:2400;top:220px;left:8px;background:white'
 go.textContent='コースを試験';document.body.append(go)
 const routes=courseMenu.flatMap(group=>group[1]).filter(i=>i!==18)
 const choose=document.createElement('select')
 choose.style='position:fixed;z-index:2400;top:220px;left:173px;width:150px;background:white'
 choose.add(new Option('全18コース','all'))
 for(const n of routes)choose.add(new Option(courseList[n][0],n))
 document.body.append(choose)
 choose.selectedIndex=0
 go.onclick=async()=>{
  const out=document.createElement('pre')
  out.style='position:fixed;z-index:3500;top:5%;left:4%;max-width:92%;max-height:90%;white-space:pre-wrap;overflow:auto;color:black;background:white;padding:10px;pointer-events:none'
  document.body.append(out);go.hidden=choose.hidden=true
  const gl=renderer.isWebGLRenderer?renderer.getContext():null
  const modeName=gl?'WebGL2':'CPU'
  const probe=document.createElement('canvas');probe.width=48;probe.height=64
  const probeContext=probe.getContext('2d',{willReadFrequently:true})
  const pause=ms=>new Promise(r=>setTimeout(r,ms))
  const errors=[],faults=[]
  const uncaught=e=>errors.push(e.message||String(e.reason))
  window.addEventListener('error',uncaught);window.addEventListener('unhandledrejection',uncaught)
  const check=(v,msg)=>{if(!v)throw Error(msg);checks++}
  const find=(host,name)=>{
   const b=[...$(host).querySelectorAll('button')].find(el=>el.textContent===name)
   if(!b)throw Error('対象がありません '+name)
   return b
  }
  const pick=(sel,index)=>{sel.selectedIndex=index;sel.dispatchEvent(new Event('change'))}
  let checks=0,steps=0,frames=0,cancels=0,complete=0,progress=''
  const list=choose.value==='all'?routes:[Number(choose.value)]
  function report(status){
   out.textContent=[modeName+' '+status+' 完了 '+complete+' / '+list.length+' ・ '+steps+'工程 ・ 確認 '+checks+'件 ・ 取消 '+cancels+'回 ・ 描画 '+frames+'回',progress,...faults,...errors].join('\n')
  }
  async function drawAndCheck(){
   render=true
   await new Promise(r=>requestAnimationFrame(r))
   if(gl){
    check(!gl.isContextLost(),'描画が停止')
    const err=gl.getError();check(err===gl.NO_ERROR,'WebGL error '+err)
    check(renderer.info.render.calls>0&&renderer.info.render.triangles>0,'立体モデルなし')
   }
   probeContext.clearRect(0,0,48,64)
   probeContext.drawImage(renderer.domElement,0,0,48,64)
   const px=probeContext.getImageData(0,0,48,64).data
   let n=0,min=255,max=0
   for(let i=0;i<px.length;i+=4)if(px[i+3]>90){n++;min=Math.min(min,px[i]);max=Math.max(max,px[i])}
   check(n>30&&max-min>3,'空の描画 '+n+' '+(max-min))
   frames++
  }
  function slide(label,v){
   const el=$('jobControls').querySelector('[aria-label="'+label+'"]')
   if(!el)throw Error('スライダーがありません '+label)
   el.value=v;el.dispatchEvent(new Event('input'))
  }
  function emit(type,x,y){
   const g=solo.geometry
   scene.updateMatrixWorld(true);camera.updateMatrixWorld()
   const hit=lookup(g.attributes.position.array,g.attributes.uv.array,g.index.array,x,y)
   if(!hit)throw Error('爪の範囲外 '+x+' '+y)
   const v=V(...hit.point).applyMatrix4(solo.matrixWorld).project(camera)
   const b=stage.getBoundingClientRect()
   stage.dispatchEvent(new PointerEvent(type,{pointerType:'mouse',pointerId:863,bubbles:true,buttons:1,
    clientX:b.left+(1+v.x)*b.width/2,clientY:b.top+(1-v.y)*b.height/2}))
  }
  function path(points,cancel=false){
   emit('pointerdown',...points[0])
   for(const point of points.slice(1))emit('pointermove',...point)
   const e=stroke?.pointer
   if(!e)throw Error('筆が触れていません')
   stage.dispatchEvent(new PointerEvent(cancel?'pointercancel':'pointerup',{pointerType:'mouse',pointerId:863,bubbles:true,buttons:0,clientX:e.clientX,clientY:e.clientY}))
  }
  function cover(st,u){
   const e=st.effect,direct=e==='direct',special=direct||e==='ivory'||e==='rose'
   if(['powder','clearDip','tipPowder'].includes(e)){
    slide('沈める深さ',20);check($('nextJob').disabled,'浅いまま通過')
    slide('沈める深さ',100);check($('nextJob').disabled,'引き上げを省略')
    find('jobControls','引き上げる').click()
    return
   }
   if(!special){
    path([[.3,.9],[.7,.9]],true)
    check(!u.cover&&$('nextJob').disabled,'中断後の塗布が残る');cancels++
   }
   if(special){
    path([[.5,.45],[.51,.52]])
    check(!u.cover,'液を取る前の塗布')
    const powder=e==='ivory'?'白の粉を取る':'地色の粉を取る'
    if(!direct)check(find('jobControls',powder).disabled,'粉だけを取れた')
    find('jobControls',direct?'筆に専用液を含ませる':'筆に液を含ませる').click()
    if(!direct)find('jobControls',powder).click()
    check($('completePass').hidden,'造形を自動で完了できる')
    const wrong=direct?[.1,.08]:e==='ivory'?[.5,.95]:[.5,.04]
    path([wrong]);check(!u.cover,'別の領域に付着')
    const y=direct?.5:e==='ivory'?.12:.76
    path([[.48,y],[.53,y]],true)
    check(!u.cover&&$('nextJob').disabled,'キャンセル後に材料が残った');cancels++
    path([[.5,y]])
    check(u.cover>0&&$('nextJob').disabled,'1点だけで完成した、または配置失敗')
   }
   if(e==='root'){
    for(const y of [.89,.96])path(Array.from({length:17},(_,i)=>[.012+.976*i/16,y]))
   }else{
    const points=direct?[[.5,.5]]:[]
    const dense=['acrylic','builder','off','loose','towel','seam','sand','refine'].includes(e)
    const columns=dense?10:8,rows=dense?11:2
    for(let k=0;k<=columns;k++){
     const x=.018+.964*k/columns
     for(let j=0;j<=rows;j++)points.push([x,.02+.96*(k%2?rows-j:j)/rows])
    }
    for(let n=0;n<5&&(u.cover<st.minimum||special&&!u.profile?.ok);n++)path(points)
   }
   if(!special&&u.cover>=55&&u.cover<st.minimum&&!$('completePass').hidden)$('completePass').click()
   if(special)check(u.profile?.effect===e&&u.profile.ok,'境の不足 '+$('jobStatus').textContent)
  }
  function handcare(st){
   const b=stage.getBoundingClientRect(),canvas=stage.querySelector('.spaGuide')
   scene.updateMatrixWorld(true);camera.updateMatrixWorld()
   function swipe(line,cancel=false){
    for(let j=0;j<=line.length;j++){
     const [x,y]=line[Math.min(j,line.length-1)]
     const v=V(x/1000,y/1000,0).applyMatrix4(space.matrixWorld).project(camera)
     const type=j===0?'pointerdown':j===line.length?(cancel?'pointercancel':'pointerup'):'pointermove'
     canvas.dispatchEvent(new PointerEvent(type,{pointerId:311,buttons:j===line.length?0:1,bubbles:true,pointerType:'mouse',clientX:b.left+(1+v.x)*b.width/2,clientY:b.top+(1-v.y)*b.height/2}))
    }
   }
   const points=Array.from({length:20},(_,j)=>[0,courseStations[0]+(courseStations[2]-courseStations[0])*j/19])
   swipe(points,true);check($('nextJob').disabled,'ケアを中断');cancels++
   if(!st.stage){
    for(const [j,y] of courseStations.entries()){
     swipe(Array.from({length:26},(_,i)=>[10*Math.cos(i/4),y+10*Math.sin(i/4)]))
     if(j<2)check($('nextJob').disabled,'手首か前腕を省略')
    }
   }else{
    swipe([...points].reverse());check($('nextJob').disabled,'拭き取り逆順')
    swipe(points)
   }
  }
  function exerciseArt(art){
   check($('sample').hidden&&$('recipe').disabled,'見本での短縮')
   for(const s of demoSteps(art)){
    if(s.lines){
     if(s.tool==='magnet'){
      $('gap').value=0;path(s.lines[0])
      check($('aStep').disabled,'距離ゼロの磁石')
      $('gap').value=2
     }
     for(const l of s.lines)path(l)
    }
    check(!$('aStep').disabled,s.tool+' '+$('directions').textContent)
    $('aStep').click()
   }
   $('undo').click();check($('nextJob').disabled,'アート取消');cancels++
   $('redo').click();check(!$('nextJob').disabled,'アート再適用')
  }
  async function finish(c){
   const s=guideUI.session()
   check(s?.c===c,'コースが違う')
   for(let i=0;i<s.steps.length;i++){
     const st=guideUI.job(),u=s.u
     progress=courseList[c][0]+' '+(i+1)+' / '+s.steps.length+' '+st.title
     report('試験中')
     check(s.index===i&&$('nextJob').disabled,'未操作で進める')
     $('nextJob').click();check(s.index===i&&guideUI.session()===s,'未完了ボタンが反応')
     switch(st.type){
      case 'rub':cover(st,u);break
      case 'slice':
       slide('押し出す量',99);check($('sliceBead').disabled,'量が多すぎる')
       slide('押し出す量',50);check($('nextJob').disabled,'切り分けを省略')
       $('sliceBead').click();break
      case 'fit':{
       const el=$('jobControls').querySelector('select')
       el.selectedIndex=0;el.dispatchEvent(new Event('change'))
       slide('延長',7);slide('幅',100);slide('傾き',0);if(st.smile)slide('弧の深さ',c===21?45:54)
       if(st.kind==='form'){
        for(const notch of [0,100])for(const curl of [20,85]){
         slide('切り込み',notch);slide('巻き込み',curl)
         check($('nextJob').disabled,'切り込み・巻き込みの異常')
        }
        slide('切り込み',35);slide('巻き込み',55)
       }
       break
      }
      case 'seat':
       slide('密着',90);check($('nextJob').disabled,'密着不足')
       slide('材料量',140);slide('密着',100);check($('nextJob').disabled,'接着剤のはみ出し')
       slide('材料量',100);break
      case 'shape':slide('先端の調整',14);break
      case 'bath':
       slide('水の深さ',20);slide('水の深さ',0);check($('nextJob').disabled,'浅い水')
       slide('水の深さ',95);check($('nextJob').disabled,'指先を引き上げていない')
       slide('水の深さ',0);break
      case 'handcare':handcare(st);break
      case 'arch':slide('厚み',25);break
      case 'paint':$('coat').click();break
      case 'art':exerciseArt(st.art);break
      case 'french':
       path([[.4,.07],[.6,.07]])
       check($('nextJob').disabled,'中央だけでフレンチ完成')
       $('width').value=4
       for(const y of [.045,.114,.16])path([[.01,y],[.99,y]])
       break
      case 'curve':
       slide('左から押す',45);check($('nextJob').disabled,'片側のみで通過')
       slide('右から押す',65);check($('nextJob').disabled,'左右差を見逃した')
       slide('右から押す',47);break
      case 'wait':case 'light':case 'release':$('jobControls').querySelector('button.primary').click();break
      case 'file':
       path([[.37,.3],[.63,.3]]);check($('nextJob').disabled,'空振りで削れた')
       path([[.32,.006],[.68,.006]]);break
      case 'inspect':
       if(!u.inspection.ok)find('jobControls','段差をならして再確認').click()
       for(const v of st.v){
        check($('nextJob').disabled,'断面の未確認')
        buttons('viewbar')[v].click()
       }
       break
      default:throw Error('未処理 '+st.type)
     }
     check(!$('nextJob').disabled,st.type+' '+$('jobStatus')?.textContent)
     await drawAndCheck()
     $('nextJob').click();steps++
     await pause(270)
   }
   check(!guideUI.session()&&$('serviceDlg').open,'指に確定できない')
   if(c>=20)check(!!work().layer?.heightMap?.some(h=>h>0),'造形の厚みがない')
   if(c>=21)check(work().pinch?.left===45&&work().pinch?.right===47,'カーブの消失')
   if(c===17)check(!current().cap&&!work().layer,'オフ未完了')
   return s.target
  }
  try{
   for(let n=0;n<100&&!$('load').hidden;n++)await pause(100)
   check(!!getHand()&&routes.length===18,'手の読み込みかコース一覧')
   buttons('modes')[3].click()
   for(const c of list){
    try{
     const finger=({3:1,4:4,5:3,6:2,7:1,8:0,9:1,10:1,11:2,12:3,13:2,14:3,15:1,16:0,17:4,20:1,21:2,22:3})[c]
     progress=courseList[c][0]
     buttons('fingers')[finger].click()
     $('chooseService').click()
     find('svcBody',courseList[c][0]).click()
     const sels=$('svcBody').querySelectorAll('select')
     if(c===7){
      const next=[...sels[0].options].findIndex(o=>o.textContent===courseDigit(side+'2'))
      check(next>=0,'2本目の指がない');pick(sels[0],next);pick(sels[1],26)
     }
     if(c===16||c===17)check(find('svcBody','この内容で始める').disabled,'材料を選ばずに開始')
     if(c===3||c===16||c===17)pick(sels[0],1)
     find('svcBody','この内容で始める').click()
     const target=await finish(c)
     if(c===7){
      check(target===side+'2','別の指に上書き')
      find('svcBody',courseDigit(target)+'の施術へ').click()
      for(let i=0;i<100&&$('load').hidden===false;i++)await pause(50)
      check(!await finish(c),'2本目が未確定')
     }
     $('svcClose').click()
     complete++
    }catch(err){
     faults.push('NG '+progress+' '+err.message)
     if($('serviceDlg').open)$('svcClose').click()
     if(guideUI.session()){
      $('cancelCourse').click()
      find('svcBody','中止して元に戻す').click()
     }
     await pause(290)
    }
   }
   progress=''
  }catch(err){faults.push('NG '+progress+' '+err.message)}
  finally{
   window.removeEventListener('error',uncaught);window.removeEventListener('unhandledrejection',uncaught)
   report(faults.length||errors.length||complete!==list.length?'終了 NG':'終了 OK')
  }
 }
}
