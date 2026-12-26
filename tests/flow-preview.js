// Append to a local QA build only. Follow the creation flow through the visible controls.
import {triangleAt as flowFace} from './contact.mjs'
if(window===window.top){
 const start=document.createElement('button')
 start.textContent='つくる流れを試験'
 start.style='position:fixed;right:6px;top:230px;z-index:8000;background:white'
 document.body.append(start)
 start.onclick=async()=>{
  document.querySelectorAll('body>button').forEach(b=>b.hidden=true)
  const log=document.createElement('pre'),wait=ms=>new Promise(r=>setTimeout(r,ms))
  log.style='position:fixed;left:0;top:40%;z-index:6000;background:white;padding:8px;pointer-events:none'
  document.body.append(log)
  let checks=0
  const check=(q,m)=>{checks++;if(!q)throw Error(m)}
  const seen=el=>!!el.getClientRects().length
  const press=el=>{check(seen(el)&&!el.disabled,'押せない '+(el.id||el.textContent));el.click()}
  const tabAt=k=>press(buttons('tabs')[k]),finger=k=>press(buttons('fingers')[k])
  function send(type,u,v){
   scene.updateMatrixWorld(true);camera.updateMatrixWorld()
   const g=solo.geometry,p=flowFace(g.attributes.position.array,g.attributes.uv.array,g.index.array,u,v)
   const o=V(...p.point).applyMatrix4(solo.matrixWorld).project(camera),r=stage.getBoundingClientRect()
   stage.dispatchEvent(new PointerEvent(type,{clientX:r.left+(1+o.x)*r.width/2,clientY:r.top+(1-o.y)*r.height/2,pointerId:55,pointerType:'mouse',bubbles:true,buttons:type==='pointerup'?0:1}))
  }
  const draw=v=>{send('pointerdown',.3,v);send('pointermove',.7,v);send('pointerup',.7,v)}
  const undo=()=>press($('undo')),redo=()=>press($('redo'))
  const section=name=>{log.textContent+=name+' OK\n'}
  try{
   check(tab===0&&all&&seen($('shapes'))&&!seen($('colors')),'最初は形')
   check($('undo').disabled,'最初は戻せない')
   press(buttons('shapes')[0]);check(sel.R.every(s=>s.j===0),'5本の形')
   for(const v of [9,12,18]){$('len').value=v;$('len').dispatchEvent(new Event('input'))}
   $('len').dispatchEvent(new Event('change'))
   tabAt(1);check(seen($('colors'))&&!seen($('shapes')),'色だけを表示')
   press(buttons('colors')[4]);press(buttons('colors')[4])
   check(history.length===3,'同じ色は記録しない '+history.length)
   undo();check(sel.R.every(s=>s.col===2&&s.E===18),'色を戻す')
   undo();check(sel.R.every(s=>s.E===7&&s.j===0),'長さは1回で戻る')
   redo();redo();check(sel.R.every(s=>s.col===4&&s.E===18),'進む')
   section('形と色の取り消し')

   tabAt(2);check(mode===3&&seen($('toolbox'))&&seen($('handling')),'描く画面')
   press(buttons('inks')[1]);check(ink==='#ffffff','筆の色')
   draw(.4);const drawn=work().layer;check(drawn,'描画')
   finger(2);check(id===2&&tab===2,'指を替えても道具はそのまま')
   draw(.6);check(sel.R[2].layer&&sel.R[1].layer===drawn,'2本目')
   undo();check(id===2&&!work().layer,'2本目を戻す')
   undo();check(id===1&&!work().layer&&mode===3,'1本目の画面に移って戻す')
   redo();check(id===1&&work().layer===drawn,'1本目を進める')
   tabAt(1);check(mode===0&&!all&&id===1,'色に戻っても選んだ指のまま')
   press(buttons('colors')[0]);check(sel.R[1].col===0&&sel.R[2].col===4&&sel.R[1].layer===drawn,'1本だけ色替え')
   undo();check(sel.R[1].col===4&&sel.R[1].layer===drawn,'絵を残して色を戻す')
   section('描画と指をまたぐ取り消し')

   tabAt(2);press($('openCopy'));press($('copyDlg').querySelectorAll('.copyQuick button')[1])
   check(!$('copyGo').disabled&&$('copyGo').textContent.startsWith('9'),'両手の9本');press($('copyGo'))
   for(let i=0;i<80&&!sel.L[4].layer;i++)await wait(50)
   check([...sel.R,...sel.L].every(s=>s.layer===drawn),'全部に写す')
   check(view===4&&turn,'写した後は手全体')
   undo();check([...sel.R,...sel.L].filter(s=>s.layer).length===1,'写す前に戻す')
   section('ほかの指に写す')

   press(buttons('viewbar')[4]);check(view===4&&turn&&getHand().skin.geometry===getHand().baseGeom,'手全体')
   {
    scene.updateMatrixWorld(true);camera.updateMatrixWorld()
    const m=getHand().caps[3],p=new T.Box3().setFromObject(m).getCenter(V()).project(camera),r=stage.getBoundingClientRect()
    const at={clientX:r.left+(1+p.x)*r.width/2,clientY:r.top+(1-p.y)*r.height/2,pointerId:56,pointerType:'mouse',bubbles:true}
    stage.dispatchEvent(new PointerEvent('pointerdown',{...at,buttons:1}));stage.dispatchEvent(new PointerEvent('pointerup',at))
   }
   check(id===3&&view===0&&!turn,'手全体から薬指を選ぶ '+id)
   press($('rotate'));check(turn,'回す');press($('work'));check(!turn,'描くに戻る')
   finger(1)
   section('手全体で確認')

   tabAt(3);check(seen($('artShelf'))&&!seen($('recipe'))&&!seen($('handling')),'アート一覧')
   check($('artShelf').querySelectorAll('button').length===45,'44種と自由')
   const beforeArt=work().layer
   press($('artShelf').querySelector('[data-art="13"]'));check(seen($('artGuide'))&&!seen($('artShelf')),'手順')
   press($('sample'));check(work().layer!==beforeArt,'見本')
   undo();check(work().layer===beforeArt,'見本を戻す');press($('artList'));check(seen($('artShelf')),'一覧へ')
   tabAt(4);check(seen($('sealCards'))&&!seen($('sealTray')),'シール')
   const plain=work().layer;press(buttons('sealCards')[1]);send('pointerdown',.5,.5);send('pointerup',.5,.5)
   check(work().layer!==plain&&!seals.started(),'すぐ貼る');undo();check(work().layer===plain,'貼ったシールを戻す')
   press(buttons('sealWay')[1]);check(seen($('sealTray')),'手順どおり')
   {
    const r=$('sealTray').getBoundingClientRect(),y=r.top+r.height/2,fire=(t,x)=>$('sealTray').dispatchEvent(new PointerEvent(t,{clientX:r.left+r.width*x/320,clientY:y,pointerId:57,button:0,bubbles:true}))
    fire('pointerdown',48);fire('pointermove',160);fire('pointerup',272)
   }
   check(seals.started(),'切り出し');const count=history.length
   undo();check(!seals.started()&&history.length===count&&work().layer===beforeArt,'貼りかけだけを戻す')
   tabAt(5);check(seen($('jewels')),'パーツ')
   send('pointerdown',.5,.5);send('pointerup',.5,.5);check(work().parts?.length===1,'置く')
   press(buttons('jTypes')[4]);check(work().parts[0].kind===0,'置いた飾りは変わらない')
   send('pointerdown',.5,.8);send('pointerup',.5,.8);check(work().parts.length===2&&work().parts[1].kind===4,'次の飾り')
   press($('jCopy'));check(work().parts.length===3&&!partError(work().parts),'重ならない複製');undo();undo()
   undo();check(!work().parts?.length,'パーツを戻す')
   section('アート・シール・パーツ')

   press($('panelToggle'));check(seen($('jTypes').firstChild)&&!seen($('jSize'))&&!seen($('tabs'))&&seen($('history')),'道具を閉じる')
   press($('panelToggle'));check(seen($('jSize'))&&seen($('tabs')),'道具を開く')
   section('道具の開閉')

   const page=async name=>{for(let i=0;i<100&&document.body.dataset.page!==name;i++)await wait(50);check(document.body.dataset.page===name,name+'の画面')}
   const until=async(q,m)=>{for(let i=0;i<200&&!q();i++)await wait(50);check(q(),m)}
   tabAt(2);draw(.5);const kept=work().layer,ink4=sel.R[1].col
   press($('workTitle'));$('workNameInput').value='検査の作品';$('workForm').requestSubmit()
   check($('workName').textContent==='検査の作品','名前')
   press($('back'));await page('home');await until(()=>$('worksList').querySelector('img'),'一覧の画像')
   check($('worksList').children.length===1&&$('worksList').textContent.includes('検査の作品'),'一覧に1点')
   press($('worksList').querySelector('.workPhoto'));await until(()=>$('saveShot').hasAttribute('href'),'一覧から撮影')
   check($('saveShot').download.startsWith('検査の作品-'),'写真の名前 '+$('saveShot').download)
   press($('frames').children[5]);await until(()=>$('saveShot').download.includes('両手'),'両手の写真');press($('endShoot'))
   press($('worksList').querySelector('.workMore'));press($('copyWork'));await until(()=>$('worksList').children.length===2,'複製')
   press($('worksList').querySelector('.workMore'));press($('dropWork'));check($('workDlg').open,'一度では消えない')
   press($('dropWork'));await until(()=>$('worksList').children.length===1,'削除')
   check($('worksList').textContent.includes('検査の作品')&&!$('worksList').textContent.includes('コピー'),'残した作品')
   section('作品一覧')

   press($('goLearn'));await page('learn');check(seen($('startCoach'))&&$('sampleList').children.length===6,'学ぶ')
   press($('goPractice'));await page('lesson');await until(()=>seen($('chooseService')),'練習用の手')
   check(!seen($('tabs'))&&[...sel.R,...sel.L].every(s=>!s.layer),'作品とは別の手')
   press($('chooseService'));press([...$('svcBody').querySelectorAll('.choices button')][1]);press($('svcBody').querySelector('.svgo'))
   check(guideUI.session()&&seen($('jobTitle'))&&seen($('nextJob'))&&!seen($('tabs')),'コース開始')
   finger(0);check(mode===0&&!guideUI.session(),'別の指は練習の入口');finger(1)
   press($('chooseService'));check(guideUI.session(),'続きへ')
   press($('back'));await page('learn');press($('back'));await page('home');await until(()=>seen($('resume')),'続きから')
   press($('resume'));await page('make');await until(()=>room==='make'&&$('load').hidden,'作品を開く')
   check(sel.R[1].layer&&sel.R[1].layer!==kept&&sel.R[1].col===ink4&&!guideUI.session(),'保存した絵')
   {
    const a=kept.getContext('2d').getImageData(0,0,512,896).data,b=sel.R[1].layer.getContext('2d').getImageData(0,0,512,896).data
    check(a.every((v,k)=>Math.abs(v-b[k])<3),'絵が同じ');check(sel.R[1].layer.heightMap.every((v,k)=>v===kept.heightMap[k]),'厚みが同じ')
   }
   finger(2);tabAt(2);check(mode===3,'練習中でも作品は描ける')
   press($('back'));await page('home');press($('goLearn'));await page('learn');press($('goPractice'));await until(()=>guideUI.session(),'練習の続き')
   press($('cancelCourse'));press($('svcBody').querySelector('.svgo'));check(!guideUI.session()&&mode===0,'中止')
   section('練習と作品を分ける')

   press($('back'));await page('learn');press($('sampleList').children[1]);press($('sampleOpen'));await page('make')
   await until(()=>room==='make'&&sel.R[1].layer,'お手本を開く');check($('workName').textContent.includes('アレンジ'),'お手本の名前')
   check($('back').textContent.includes('学ぶ'),'戻る先');press($('back'));await page('learn');press($('back'));await page('home');await wait(400);check($('worksList').children.length===1,'見ただけでは増えない')
   press($('goLearn'));await page('learn');press($('startCoach'));await page('make');await until(()=>seen($('coach')),'案内')
   const at=n=>until(()=>$('coach').textContent.includes('使い方 '+n+' /'),'案内 '+n)
   await at(1);press(buttons('shapes')[3]);await at(2);tabAt(1);await at(3);press(buttons('colors')[2]);await at(4);tabAt(2);await at(5)
   draw(.4);await at(6);undo();await at(7);redo();await at(8);press($('openCopy'));press($('copyDlg').querySelector('.copyQuick button'));press($('copyGo'));await at(9)
   press($('coach').querySelector('.primary'));check(!seen($('coach')),'案内の終わり');await wait(300)
   section('案内')

   tabAt(0);press(buttons('wear')[0]);check(!current().cap&&!seen($('shapes')),'自爪')
   tabAt(1);check(seen($('noColor')),'自爪の色の案内');press($('wearTip'));check(current().cap&&seen($('colors')),'付け爪に替える')
   const beforeReset=sel.R[1].layer
   $('reset').click();check(sel.R[1].layer===beforeReset&&!all,'一度では戻さない')
   $('reset').click();for(let i=0;i<40&&current().layer;i++)await wait(50)
   check(!sel.R[1].layer&&tab===0&&all,'最初に戻す')
   undo();check(beforeReset&&sel.R[1].layer===beforeReset,'最初に戻すを取り消す')
   if(renderer.isWebGLRenderer)check(renderer.getContext().getError()===0,'GL error')
   section('自爪と最初に戻す')
   log.textContent='終了 OK '+checks+'件\n'+log.textContent
  }catch(e){log.textContent='終了 NG '+checks+' '+e.message+'\n'+log.textContent;console.error(e)}
 }
}
