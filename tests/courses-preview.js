// Local test only. Start courses from the menu and exercise the same controls used on a phone.
import {courses as courseList} from './service.mjs'
import {recipe as demoSteps} from './recipes.mjs'
import {triangleAt as lookup} from './contact.mjs'
if(window===window.top){
 const go=document.createElement('button')
 go.style='position:fixed;z-index:2400;top:220px;left:8px;background:white'
 go.textContent='コースを試験';document.body.append(go)
 go.onclick=async()=>{
  const out=document.createElement('pre')
  out.style='position:fixed;z-index:3500;top:15%;left:5%;max-width:90%;overflow:auto;color:black;background:white;padding:12px;pointer-events:none'
  document.body.append(out);go.hidden=true
  let checks=0,steps=0,txt=''
  const check=(test,str)=>{if(!test)throw Error(str);checks++}
  const sleep=ms=>new Promise(r=>setTimeout(r,ms))
  const find=(el,text)=>[...el.querySelectorAll('button')].find(n=>n.textContent===text)
  const point=(type,u,v)=>{
   const g=solo.geometry
   scene.updateMatrixWorld(true);camera.updateMatrixWorld()
   const q=lookup(g.attributes.position.array,g.attributes.uv.array,g.index.array,u,v)
   if(!q)throw Error('no point '+[u,v])
   const p=V(...q.point).applyMatrix4(solo.matrixWorld).project(camera)
   const b=stage.getBoundingClientRect()
   stage.dispatchEvent(new PointerEvent(type,{pointerId:129,pointerType:'touch',clientX:b.left+(1+p.x)*b.width/2,clientY:b.top+(1-p.y)*b.height/2,bubbles:true,buttons:type==='pointerup'?0:1}))
  }
  const line=(l,undo=false)=>{
   point('pointerdown',...l[0]);for(const q of l.slice(1))point('pointermove',...q)
   if(stroke&&stroke.action==='draw'&&tool===6){
    const e=stroke.pointer
    stage.dispatchEvent(new PointerEvent('pointerup',{pointerId:129,pointerType:'touch',clientX:e.clientX,clientY:e.clientY,bubbles:true}))
   }else point(undo?'pointercancel':'pointerup',...l.at(-1))
  }
  const slide=(name,x)=>{
   const i=$('jobControls').querySelector('[aria-label="'+name+'"]')
   if(!i)throw Error('missing '+name)
   i.value=x;i.dispatchEvent(new Event('input'))
  }
  try{
   buttons('modes')[3].click()
   for(const [course,art] of [[7,27],[6,0],[12,0]]){
    $('chooseService').click()
    find($('svcBody'),courseList[course][0]).click()
    if(course===7){
     const pick=$('svcBody').querySelectorAll('select')[1]
     pick.selectedIndex=art-1;pick.onchange()
    }
    find($('svcBody'),'この内容で始める').click()
    const count=guideUI.session().steps.length
    for(let j=0;j<count;j++){
     let st=guideUI.job()
     const u=guideUI.session().u
     out.textContent=txt+courseList[course][0]+' '+(j+1)+' / '+count+' '+st.title+'　検査 '+checks
     check($('nextJob').disabled,'empty step')
     const controls=$('jobControls')
     if(st.type==='rub'){
      line([[.3,.9],[.7,.9]],true)
      check(!u.cover,'cancel rubbed')
      if(st.effect==='root'){
       for(const y of [.89,.96])line(Array.from({length:17},(_,i)=>[.012+.976*i/16,y]))
      }else{
       const pts=[]
       for(let k=0;k<7;k++){
        const x=.05+.15*k
        for(let t=0;t<=(st.effect==='builder'?11:1);t++){
         const dy=t/(st.effect==='builder'?11:1)
         pts.push([x,k%2?.97-.94*dy:.03+.94*dy])
        }
       }
       for(let n=0;n<5&&u.cover<st.minimum;n++)line(pts)
      }
      if(u.cover>=55&&u.cover<st.minimum&&!$('completePass').hidden)$('completePass').click()
     }
     if(st.type==='paint')$('coat').click()
     if(st.type==='light'||st.type==='release')controls.querySelector('button.primary').click()
     if(st.type==='fit'){
      slide('幅',100);slide('傾き',0)
      for(let cut of [0,100])for(let wrap of [20,85]){
       slide('切り込み',cut);slide('巻き込み',wrap)
       check($('nextJob').disabled,'unsafe form')
      }
      slide('切り込み',35);slide('巻き込み',55)
     }
     if(st.type==='arch')slide('厚み',25)
     if(st.type==='file'){
      line([[.4,.12],[.6,.12]])
      check($('nextJob').disabled,'file did not touch')
      line([[.32,.006],[.66,.006]])
     }
     if(st.type==='art'){
      check($('sample').hidden&&$('recipe').disabled,'training shortcut')
      for(const s of demoSteps(art)){
       if(s.lines){
        if(s.tool==='magnet'){
         $('gap').value=0;line(s.lines[0])
         check($('aStep').disabled,'zero gap')
         $('gap').value=2
        }
        for(const l of s.lines)line(l)
       }
       check(!$('aStep').disabled,s.tool+' '+$('directions').textContent)
       $('aStep').click()
      }
      $('undo').click();check($('nextJob').disabled,'final undo')
      $('redo').click();check(!$('nextJob').disabled,'final redo')
     }
     if(st.type==='french'){
      line([[.4,.07],[.6,.07]])
      check($('nextJob').disabled,'thin centre')
      $('width').value=4
      for(let y of [.045,.114,.16])line([[.01,y],[.99,y]])
     }
     if(st.type==='inspect'){
      if(!u.inspection.ok)find(controls,'段差をならして再確認').click()
      for(const v of st.v)buttons('viewbar')[v].click()
     }
     await sleep(285)
     check(!$('nextJob').disabled,st.type+' '+$('jobStatus')?.textContent)
     $('nextJob').click();steps++
     await sleep(280)
    }
    check(!$('coursePanel').hidden===false,'did not finish')
    txt+=courseList[course][0]+' 完了 '+count+'工程\n'
    if($('serviceDlg').open)$('serviceDlg').close()
    buttons('fingers')[course===7?2:3].click()
   }
   out.textContent=txt+'合計 '+steps+'工程 ・ 確認 '+checks+'件'
  }catch(e){out.textContent+='\nNG '+e.message}
 }
}
