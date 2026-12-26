// Local preview only. Project normalized points to the visible nail, dispatch through live handlers.
import {triangleAt as nailHit} from './contact.mjs'
if(window===window.top){
 const trigger=document.createElement('button')
 trigger.style='position:fixed;left:10px;top:125px;z-index:2500;background:white'
 trigger.textContent='操作を再検査'
 document.body.append(trigger)
 trigger.onclick=()=>{
  const results=[]
  function probe(name,ok,detail=''){results.push((ok?'OK ':'NG ')+name+' '+detail)}
  // aside moves the pointer sideways from that point, in widths of the picture
  function send(type,u,v,aside=0,pointerId=991){
   const b=stage.getBoundingClientRect()
   let clientX=b.left+1,clientY=b.top+2
   if(u!=null){
    scene.updateMatrixWorld(true);camera.updateMatrixWorld()
    const g=solo.geometry,find=v=>nailHit(g.attributes.position.array,g.attributes.uv.array,g.index.array,u,v)
    // What the file has taken off is no longer there: go to the new edge
    let coord=find(v);while(!coord&&v<.9)coord=find(v+=.002)
    const world=V(...coord.point).applyMatrix4(solo.matrixWorld).project(camera)
    clientX=b.left+(1+world.x)*b.width/2+aside*b.width;clientY=b.top+(1-world.y)*b.height/2
   }
   stage.dispatchEvent(new PointerEvent(type,{clientX,clientY,pointerId,pointerType:'mouse',bubbles:true,buttons:type==='pointerup'?0:1}))
  }
  const draw=(line,end='pointerup')=>{
   send('pointerdown',...line[0]);for(const pos of line.slice(1))send('pointermove',...pos)
   send(end,...line.at(-1))
  }
  try{
   $('mixBase').click();$('cancelMix').click()
   probe('調色後のアート一覧',$('recipe').options?.length===45,$('recipe').options?.length)
   update({j:0,E:13});openMode(3)
   $('file').click();$('width').value='2'
   const y=d=>d/(getHand().spec[id].L+13-.16)
   const shave=d=>draw([[.404,y(d)],[.596,y(d)]])
   shave(2);const loss=Math.max(...(work().file||[0]))
   probe('先端から2 mm内側で空振り',loss===0,loss.toFixed(4)+' mm')
   if(loss)$('undo').click()
   shave(.14);probe('先端に接触して削る',!!work().file?.some(Boolean))
   $('undo').click();probe('削りを取り消す',!work().file)
   $('facing').click();shave(.14);probe('対面でも削る',!!work().file?.some(Boolean));$('undo').click()
   $('facing').click()
   // Past the corner the file is off the nail but still on the edge.
   for(let i=0;i<4;i++)draw([[.6,y(.1)],[.6,y(.1),.4],[.6,y(.1)]])
   const rim=work().file||[],ends=[rim[0],rim[48]].map(n=>n||0),inside=[rim[4],rim[44]].map(n=>n||0)
   probe('角の外まで払っても角が残らない',Math.max(...ends)>0&&Math.max(...ends)>=Math.max(...inside)*.8,[ends,inside])
   for(let i=0;i<4;i++)$('undo').click()
   probe('角の削りを取り消す',!work().file)
   openTab(3);$('recipe').value='0';$('recipe').onchange();$('mat').value='brush';$('mat').onchange()
   $('width').value='.6'
   draw([[.15,.22],[.35,.22],[],[.65,.72],[.85,.72]])
   const h=(u,v)=>work().layer?.heightMap?.[Math.floor(v*448)*256+Math.floor(u*256)]
   probe('筆が戻って再開',h(.25,.22)>0&&h(.75,.72)>0,[h(.25,.22),h(.75,.72)])
   probe('空中を結ばない',h(.5,.47)===0)
   $('undo').click();probe('1回で両方を戻す',!work().layer)
   $('redo').click()
   let before=work().layer
   draw([[.32,.22],[],[.8,.5]],'pointercancel');probe('中断の取り消し',work().layer===before&&!stroke)
   send('pointerdown',.3,.3);send('pointermove',.4,.35);send('pointerdown',.6,.6,992)
   send('pointerup',.6,.6,992);send('pointerup',.4,.35)
   probe('2本指へ切替',before===work().layer&&!stroke&&!pts.size)
   $('recipe').value='27';$('recipe').onchange()
   $('sample').click()
   const finished=work().layer
   probe('見本の終了',finished!==before&&desk.completed())
   $('aStep').click()
   probe('再練習で下地を復元',work().layer===before&&!desk.completed())
   $('undo').click()
   probe('再練習を取り消す',work().layer===finished&&desk.completed()&&$('aStep').textContent==='やり直す')
   $('redo').click()
   probe('再練習をやり直す',work().layer===before&&!desk.completed())
   $('aStep').click()
   const coat=work().layer
   $('gap').value='0';$('gap').oninput()
   draw([[.24,.57],[.65,.37]])
   probe('磁石接触時は変化なし',work().layer===coat&&$('aStep').disabled)
  }catch(e){results.push('ERROR '+e.message)}
  const out=document.createElement('pre');out.textContent=results.join('\n')
  out.style='position:fixed;left:5%;top:14%;z-index:5000;color:black;background:white;font-size:18px;padding:1rem'
  document.body.append(out);out.onclick=()=>location.reload()
 }
}
