// A short guided first work. Each step waits for the real control to be used.
export function coach({$,host,at,drawn,fit}){
 const steps=[
  {ring:'#shapes',hit:'#shapes button',text:'爪の形を選びます。好きな形を押してください。'},
  {ring:'#tabs button:nth-child(2)',text:'次は色です。「色」を押します。'},
  {ring:'#colors',hit:'#colors button',text:'ベースの色を選びます。5本まとめて変わります。'},
  {ring:'#tabs button:nth-child(3)',text:'「描く」を押すと、1本の爪が大きく映ります。'},
  {ring:'#inks',done:drawn,text:'筆の色を選び、爪の上をなぞります。指で描くときは、少し上の丸い印に筆が当たります。'},
  {ring:'#undo',text:'描き直したいときは「戻す」です。一度押してみます。'},
  {ring:'#redo',text:'隣の矢印で、戻した絵がもう一度出ます。'},
  {ring:'#openCopy',hit:'#copyGo',text:'「写す」で、この爪のデザインをほかの指に写します。'},
  {ring:'#openShoot',text:'できあがったら「撮影」で写真にできます。作品は自動で保存されます。',last:true}
 ]
 const box=document.createElement('div'),count=document.createElement('b'),text=document.createElement('p'),row=document.createElement('div'),quit=document.createElement('button'),skip=document.createElement('button')
 box.id='coach';box.hidden=true;box.setAttribute('role','status')
 quit.textContent='案内を終える';skip.className='primary'
 row.append(quit,skip);box.append(count,text,row);host.append(box)
 let k=-1,timer
 function mark(){
  document.querySelectorAll('.coached').forEach(el=>el.classList.remove('coached'))
  if(k<0)return
  document.querySelectorAll(steps[k].ring).forEach(el=>el.classList.add('coached'))
 }
 function show(){
  const s=steps[k]
  count.textContent='使い方 '+(k+1)+' / '+steps.length;text.textContent=s.text
  skip.textContent=s.last?'わかりました':'次へ';quit.hidden=!!s.last
  mark();fit();setTimeout(bringIn,120)
 }
 // The control to press must be in sight, below the row of fingers.
 function bringIn(){
  const el=k>=0?document.querySelector(steps[k].ring):null,page=el?.closest('aside')
  if(!page)return
  const r=el.getBoundingClientRect(),b=page.getBoundingClientRect(),top=b.top+$('top').offsetHeight+6
  if(r.top<top)page.scrollTop-=top-r.top
  else if(r.bottom>b.bottom-6)page.scrollTop+=Math.min(r.bottom-b.bottom+6,r.top-top)
 }
 function stop(){k=-1;clearInterval(timer);box.hidden=true;mark();fit()}
 function next(){if(k<0)return;if(k===steps.length-1)stop();else{k++;show()}}
 quit.onclick=stop;skip.onclick=next
 // Run after the control itself has reacted.
 document.addEventListener('click',e=>{
  if(k<0||box.contains(e.target))return
  const s=steps[k],hit=!s.done&&e.target.closest?.(s.hit||s.ring)
  if(hit)setTimeout(()=>{if(steps[k]===s)next()},0)
 })
 return {active:()=>k>=0,stop,start(){
  k=0;box.hidden=false;show()
  timer=setInterval(()=>{if(!at())stop();else if(steps[k]?.done?.())next()},300)
 }}
}
