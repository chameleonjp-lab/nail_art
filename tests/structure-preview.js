// Local test entry. Append only in the same temporary build as courses-preview.js.
import {catalog as structureList} from './service.mjs'
import {triangleAt as structureHit} from './contact.mjs'
if(window===window.top){
 const launch=document.createElement('button')
 launch.textContent='立体造形を試験'
 launch.style='position:fixed;z-index:3400;right:4px;top:6px;background:white'
 document.body.append(launch)
 launch.onclick=async()=>{
  launch.hidden=true
  const out=document.createElement('pre')
  out.style='position:fixed;z-index:3800;top:15%;left:4%;max-width:92%;white-space:pre-wrap;color:black;background:white;padding:10px;pointer-events:none'
  document.body.append(out)
  let checks=0,steps=0,txt='',cancels=0
  const pause=ms=>new Promise(r=>setTimeout(r,ms))
  const check=(v,msg)=>{if(!v)throw Error(msg);checks++}
  const find=(host,name)=>{
   const b=[...$(host).querySelectorAll('button')].find(el=>el.textContent===name)
   if(!b)throw Error('対象がありません '+name)
   return b
  }
  function slide(label,v){
   const el=$('jobControls').querySelector('[aria-label="'+label+'"]')
   if(!el)throw Error('スライダーがありません '+label)
   el.value=v;el.dispatchEvent(new Event('input'))
  }
  function emit(type,x,y){
   const g=solo.geometry
   scene.updateMatrixWorld(true);camera.updateMatrixWorld()
   const hit=structureHit(g.attributes.position.array,g.attributes.uv.array,g.index.array,x,y)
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
    for(let k=0;k<=8;k++){
     const x=.025+.95*k/8
     for(const y of k%2?[.97,.51,.03]:[.03,.51,.97])points.push([x,y])
    }
    for(let n=0;n<5&&(u.cover<st.minimum||special&&!u.profile?.ok);n++)path(points)
   }
   if(!special&&u.cover>=55&&u.cover<st.minimum&&!$('completePass').hidden)$('completePass').click()
   if(special)check(u.profile?.effect===e&&u.profile.ok,'境の不足 '+$('jobStatus').textContent)
  }
  try{
   for(let j=0;j<120&&!$('load').hidden;j++)await pause(100)
   check(!!getHand(),'手を読み込めない')
   buttons('modes')[3].click()
   for(const c of [20,21,22]){
    buttons('fingers')[c-19].click()
    $('chooseService').click()
    find('svcBody',structureList[c][0]).click()
    find('svcBody','この内容で始める').click()
    const s=guideUI.session()
    check(s?.c===c,'コースが違う')
    for(let i=0;i<s.steps.length;i++){
     const st=guideUI.job(),u=s.u
     out.textContent=txt+structureList[c][0]+' '+(i+1)+' / '+s.steps.length+' '+st.title
     check(s.index===i&&$('nextJob').disabled,'未操作で進める')
     switch(st.type){
      case 'rub':cover(st,u);break
      case 'slice':
       slide('押し出す量',99);check($('sliceBead').disabled,'量が多すぎる')
       slide('押し出す量',50);check($('nextJob').disabled,'切り分けを省略')
       $('sliceBead').click();break
      case 'fit':{
       const el=$('jobControls').querySelector('select')
       el.selectedIndex=0;el.dispatchEvent(new Event('change'))
       slide('延長',7);slide('幅',100);slide('傾き',0);slide('弧の深さ',c===21?45:54)
       break
      }
      case 'seat':slide('密着',100);break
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
     $('nextJob').click();steps++
     await pause(290)
    }
    check(!guideUI.session()&&$('serviceDlg').open,'未確定')
    check(!!work().layer?.heightMap?.some(h=>h>0),'厚みを保存できない')
    if(c!==20)check(work().pinch?.left===45&&work().pinch?.right===47,'カーブ未保存')
    $('serviceDlg').close()
    txt+=structureList[c][0]+' 完了 '+s.steps.length+'工程\n'
   }
   out.textContent=txt+'合計 '+steps+'工程 ・ 確認 '+checks+'件 ・ 取消 '+cancels+'回'
  }catch(err){out.textContent+='\nNG '+err.message}
 }
}
