import {courses as sheetCourses} from './service.mjs'
// Append to a local test build only. Press the tray, then project gestures
// onto the actual triangle mesh via the same event handlers as the user.
import {triangleAt as sheetTriangle} from './contact.mjs'
if(window===window.top){
 const launch=document.createElement('button')
 launch.textContent='シールを試験'
 launch.style='position:fixed;z-index:2400;top:270px;left:8px;background:white'
 document.body.append(launch)
 launch.onclick=async()=>{
  const out=document.createElement('pre')
  out.style='position:fixed;z-index:3500;top:12%;left:4%;max-width:92%;max-height:72vh;overflow:auto;color:black;background:white;padding:12px;white-space:pre-wrap'
  out.onclick=()=>location.reload()
  document.body.append(out)
  launch.hidden=true
  const board=$('sealTray'),go=$('sealNext')
  const tick=()=>new Promise(r=>requestAnimationFrame(r))
  let passed=0,checks=0,run='',kind
  function check(value,msg){
   if(!value)throw Error(kind+' '+msg+' '+$('sealCount').textContent+' '+$('sealGuide').textContent)
   checks++
  }
  function at(el,type,x,y){
   el.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,pointerId:884,pointerType:'touch',buttons:type==='pointerup'||type==='pointercancel'?0:1,bubbles:true}))
  }
  function trayInput(type,x){
   const b=board.getBoundingClientRect()
   check(b.width>0&&b.height>0,'準備台')
   at(board,type,b.left+b.width*x/320,b.top+b.height/2)
  }
  function pull(cancel=false){
   trayInput('pointerdown',66);trayInput('pointermove',152)
   trayInput(cancel?'pointercancel':'pointerup',267)
  }
  function point(type,x,y){
   scene.updateMatrixWorld(true);camera.updateMatrixWorld()
   const g=solo.geometry,b=stage.getBoundingClientRect()
   const p=sheetTriangle(g.attributes.position.array,g.attributes.uv.array,g.index.array,x,y)
   if(!p)throw Error('no triangle '+[x,y])
   const w=V(...p.point).applyMatrix4(solo.matrixWorld).project(camera)
   at(stage,type,b.left+(1+w.x)*b.width/2,b.top+(1-w.y)*b.height/2)
  }
  function strokeSheet(points,cancel=false){
   point('pointerdown',...points[0])
   for(const p of points.slice(1))point('pointermove',...p)
   point(cancel?'pointercancel':'pointerup',...points.at(-1))
  }
  try{
   buttons('modes')[3].click()
   await tick()
   for(const [index,material] of ['water','sticker','gel'].entries()){
    kind=material
    const gel=kind==='gel',sticker=kind==='sticker'
    const before=work().layer,x=sticker?.155:.50,y=gel?.92:.49
    if(sticker!==flipped)$('facing').click()
    buttons('studioMode')[3].click()
    $('sealType').value=kind;$('sealType').dispatchEvent(new Event('change'))
    $('sealMotif').selectedIndex=index;$('sealMotif').dispatchEvent(new Event('change'))
    await tick()
    check($('sealPanel').scrollWidth<=$('sealPanel').clientWidth+1,'横幅')
    const initial=$('sealCount').textContent
    pull(true);check($('sealCount').textContent===initial,'準備台で中断')
    pull()
    if(kind==='water'){
     const soaking=$('sealCount').textContent
     trayInput('pointerdown',86);trayInput('pointerup',86)
     check($('sealCount').textContent===soaking,'浸す前')
     trayInput('pointerdown',86);await new Promise(r=>setTimeout(r,830));trayInput('pointerup',86)
     pull()
    }
    check(!go.hidden&&go.disabled,'配置待ち')
    strokeSheet([[x,y]],true);check(go.disabled,'配置中断')
    strokeSheet([[.23,.08]]);check(go.disabled,'はみ出し')
    strokeSheet([[x,y]]);check(!go.disabled,'配置')
    go.click()
    if(sticker)pull()
    if(kind==='water'){
     strokeSheet([[x-.147,y+.028],[x+.02,y-.077],[x+.145,y+.043]])
    }
    const rows=gel?[.1932,.46,.7268]:[y],reach=gel?.338:.1862
    const phase=$('sealCount').textContent
    for(const row of rows)strokeSheet([[x,row],[x+reach,row]])
    check($('sealCount').textContent===phase,'片側だけ密着')
    for(const row of rows)strokeSheet([[x,row],[Math.max(.065,x-reach),row]])
    if(gel)pull()
    else{
     const loop=[[x,y],...Array.from({length:12},(_,n)=>[Math.max(.065,x+.22785*Math.cos(n*Math.PI/6)),y+.1302*Math.sin(n*Math.PI/6)])]
     strokeSheet([[x,y],[x,y]]);check(go.disabled,'中央だけ保護')
     strokeSheet(loop)
     if(kind==='water'){check(go.disabled,'透明層1回だけ');strokeSheet(loop)}
    }
    check(go.disabled===false&&!go.hidden&&work().layer===before,'固定前')
    go.click()
    const result=work().layer
    check(result!==before&&result.heightMap.some(v=>v>0),'仕上げ')
    await tick()
    $('undo').click();check(work().layer===before,'取り消し')
    $('redo').click();check(work().layer===result,'やり直し')
    if(gel){
     check(work().sheetBase?.layer===before&&work().removal?.[0]===6,'復元後の下地')
     buttons('studioMode')[0].click()
     $('chooseService').click()
     const btn=t=>[...$('svcBody').querySelectorAll('button')].find(b=>b.textContent===t)
     btn(sheetCourses[17][0]).click()
     const sel=$('svcBody').querySelector('select')
     check([...sel.options].slice(1).filter(o=>!o.disabled).length===1&&!sel.options[7].disabled,'オフ方法')
     sel.selectedIndex=7;sel.dispatchEvent(new Event('change'));btn('この内容で始める').click()
     await tick()
     for(const row of [.16,.5,.84]){
      strokeSheet([[.02,row],[.46,row],[.97,row]])
      if(row<.8)check($('nextJob').disabled,'途中で完了')
     }
     check(!$('nextJob').disabled,'3列を外す')
     $('nextJob').click()
     await new Promise(r=>setTimeout(r,315))
     for(const n of guideUI.job().v)buttons('viewbar')[n].click()
     $('nextJob').click()
     check(!guideUI.session()&&current().cap&&work().layer===before&&!work().sheetBase,'下地を保持')
     $('serviceDlg').close()
    }
    passed++
    run+=kind+' OK\n';out.textContent=run
   }
   out.textContent=run+'シール '+passed+' / 3 ・ 検査 '+checks+' 件'
  }catch(e){out.textContent=run+'ERROR '+e.message}
 }
}
