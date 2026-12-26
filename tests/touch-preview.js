// Append only to a local QA build. Uses the same controls as the studio.
if(window===window.top){
 const tick=()=>new Promise(r=>requestAnimationFrame(r))
 const check=(q,m)=>{if(!q)throw Error(m)}
 const button=document.createElement('button')
 button.textContent='撮影を試験';button.style='position:fixed;right:6px;top:118px;z-index:8000;background:white'
 document.body.append(button)
 button.onclick=async()=>{
  document.querySelectorAll('body>button').forEach(b=>b.hidden=true)
  const log=document.createElement('pre')
  log.style='position:fixed;inset:0;z-index:6000;background:white;overflow:auto;padding:8px'
  document.body.append(log)
  try{
   const take=async(label,node)=>{
    node.click()
    for(let i=0;i<320&&!$('saveShot').hasAttribute('href');i++){
     await tick();check(!$('shotStatus').textContent.includes('できません'),label+' fail')
    }
    check($('saveShot').getAttribute('href')?.startsWith('blob:'),label+' URL')
    if(renderer.isWebGLRenderer)check(renderer.getContext().getError()===0,'WebGL error')
    log.textContent+=label+' OK\n'
   }
   buttons('finishes')[2].click()
   const right=getHand(),original=right.caps.map(m=>[m.geometry,m.material,m.parent]),skin=right.skin.geometry,bones=right.skin.skeleton.bones.map(b=>b.quaternion.clone())
   await take('全体',$('openShoot'))
   for(let i=1;i<6;i++)await take('構図'+i,buttons('frames')[i])
   await take('一本',buttons('frames')[4]);await take('左手',buttons('shotSide')[1]);await take('親指',buttons('shotFinger')[0])
   await take('傾き',buttons('shotAngle')[2]);await take('背景',buttons('tones')[3])
   buttons('frames')[1].click();buttons('frames')[2].click()
   await take('連打',buttons('frames')[0])
   $('endShoot').click();await tick()
   check(side==='R'&&skin===right.skin.geometry&&bones.every((q,k)=>q.equals(right.skin.skeleton.bones[k].quaternion)),'skin or pose changed')
   check(original.every(([g,m,p],k)=>g===right.caps[k].geometry&&m===right.caps[k].material&&p===right.caps[k].parent),'nail changed')
   buttons('lengthChoices')[3].click()
   await take('40 mm',$('openShoot'))
   for(let i=1;i<6;i++)await take('長さ出し'+i,buttons('frames')[i])
   $('endShoot').click();await tick()
   log.textContent='終了 OK 撮影 '+(renderer.isWebGLRenderer?'WebGL2':'CPU')+'\n'+log.textContent
  }catch(e){log.textContent='終了 NG 撮影 '+e.message+'\n'+log.textContent;console.error(e);$('shoot').close()}
 }
}
