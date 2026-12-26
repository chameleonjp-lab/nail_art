// Append to a preview build only. Send projected pointer input through the regular controls.
import {triangleAt as spaContact} from './contact.mjs'
import {courses as spaCourses} from './service.mjs'
if(window===window.top){
 const launch=document.createElement('button')
 launch.style='position:fixed;z-index:3500;top:326px;left:8px;background:white'
 launch.textContent='ケアを試験';document.body.append(launch)
 launch.onclick=async()=>{
  launch.hidden=true
  const out=document.createElement('pre')
  out.style='position:fixed;z-index:3700;top:65px;left:4%;max-width:95%;white-space:pre-wrap;background:white;padding:10px'
  document.body.append(out)
  let checked=0,steps=0
  function check(condition,label){if(!condition)throw Error(label);checked++}
  function find(name){return [...$('svcBody').querySelectorAll('button')].find(b=>b.textContent===name)}
  function path(points,spa=false,cancel=false){
   scene.updateMatrixWorld(true);camera.updateMatrixWorld()
   const b=stage.getBoundingClientRect(),g=solo.geometry
   for(let j=0;j<=points.length;j++){
    const [x,y]=points[Math.min(j,points.length-1)]
    const p=spa?V(x/1000,y/1000,0).applyMatrix4(space.matrixWorld):
     V(...spaContact(g.attributes.position.array,g.attributes.uv.array,g.index.array,x,y).point).applyMatrix4(solo.matrixWorld)
    p.project(camera)
    const ev=new PointerEvent(j===0?'pointerdown':j===points.length?(cancel?'pointercancel':'pointerup'):'pointermove',{pointerId:311,buttons:1,bubbles:true,pointerType:'mouse',clientX:b.left+(1+p.x)*b.width/2,clientY:b.top+(1-p.y)*b.height/2})
    ;(spa?stage.querySelector('.spaGuide'):stage).dispatchEvent(ev)
   }
  }
  function slide(n){const a=$('jobControls').querySelector('input');a.value=n;a.dispatchEvent(new Event('input'))}
  try{
   buttons('modes')[3].click()
   for(const [course,k,v] of [[3,1,1],[17,2,0],[17,3,6]]){
    buttons('fingers')[k].click()
    $('chooseService').click();find(spaCourses[course][0]).click()
    const el=$('svcBody').querySelector('select')
    el.selectedIndex=v+Number(course===17);el.dispatchEvent(new Event('change'))
    find('この内容で始める').click()
    let s=guideUI.session()
    for(let j=0;j<s.steps.length;j++){
     const st=guideUI.job()
     out.textContent=st.title+' '+(j+1)+' / '+s.steps.length
     check($('nextJob').disabled,'入力前')
     if(st.type==='shape')slide(14)
     if(st.type==='bath'){
      slide(20);slide(0);check($('nextJob').disabled,'浅い')
      slide(95);check($('nextJob').disabled,'未引き上げ');slide(0)
     }
     if(st.type==='rub'){
      if(st.effect==='off'&&v===6)path([[.02,.5],[.5,.5],[.99,.5]])
      else{
       const points=[]
       for(let i=0;i<=10;i++)for(let j=0;j<=7;j++)points.push([.01+.098*i,.01+.98*(i%2?7-j:j)/7])
       path(points,false,true);check($('nextJob').disabled,'取消')
       path(points)
      }
     }
     if(st.type==='handcare'){
      const line=Array.from({length:20},(_,k)=>[0,70-60*k/19])
      path(line,true,true);check($('nextJob').disabled,'中断失敗')
      if(!st.stage){
       for(const y of [70,40,10]){
        path(Array.from({length:26},(_,i)=>[10*Math.cos(i/4),y+10*Math.sin(i/4)]),true)
        if(y>10)check($('nextJob').disabled,'手の甲か手首を省略')
       }
      }else{
       path([...line].reverse(),true);check($('nextJob').disabled,'逆順')
       path(line,true)
      }
     }
     if(st.type==='inspect')for(const n of st.v)buttons('viewbar')[n].click()
     check(!$('nextJob').disabled,$('jobStatus').textContent)
     $('nextJob').click();steps++
     await new Promise(r=>setTimeout(r,300))
    }
    check(!guideUI.session()&&$('serviceDlg').open,'完了')
    $('serviceDlg').close()
    if(course===3||v===0){
     check(work().removal?.length===0,'ケアとオフ直後の記録')
     $('coat').click();check(work().removal===null,'再塗布後の選択')
     $('undo').click();check(work().removal?.length===0,'再塗布の取り消し')
     $('redo').click();check(work().removal===null,'再塗布の復元')
     $('chooseService').click();find(spaCourses[17][0]).click()
     const choices=[...$('svcBody').querySelector('select').options].slice(1)
     check(choices.length===8&&choices.every(o=>!o.disabled),'自由施術後のオフ')
     $('serviceDlg').close()
    }
   }
   out.textContent='ケア・オフ OK '+steps+'工程・'+checked+'項目'
  }catch(e){out.textContent+=' NG '+e.message}
 }
}
