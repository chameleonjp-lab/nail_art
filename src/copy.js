// Choose which fingers receive a copy of the finished nail.
export function copier({$,names,source,busy,ready,apply}){
 const dialog=$('copyDlg'),chosen=new Set()
 let from
 const hands=[['R','右手'],['L','左手']]
 function refresh(){
  for(const b of $('copyTo').querySelectorAll('button')){
   const on=chosen.has(b.dataset.nail)
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)
  }
  $('copyGo').disabled=!chosen.size
  $('copyGo').textContent=chosen.size?chosen.size+'本に写す':'写す先を選んでください'
 }
 function open(){
  if(!ready())return
  from=source();chosen.clear()
  $('copyTitle').textContent=hands.find(h=>h[0]===from.side)[1]+'の'+names[from.id]+'を写す'
  $('copyTo').replaceChildren(...hands.map(([side,label])=>{
   const row=document.createElement('div'),title=document.createElement('b')
   title.textContent=label;row.append(title)
   names.forEach((name,k)=>{
    const b=document.createElement('button'),self=side===from.side&&k===from.id
    b.textContent=name;b.dataset.nail=side+k
    b.disabled=self||busy(side+k)
    if(self)b.title='写す元の爪です';else if(b.disabled)b.title='練習の途中です'
    b.onclick=()=>{if(!chosen.delete(side+k))chosen.add(side+k);refresh()}
    row.append(b)
   })
   return row
  }))
  refresh();dialog.showModal()
 }
 const [one,both]=dialog.querySelectorAll('.copyQuick button')
 const fill=test=>{
  chosen.clear()
  for(const b of $('copyTo').querySelectorAll('button:not(:disabled)'))if(test(b.dataset.nail))chosen.add(b.dataset.nail)
  refresh()
 }
 one.onclick=()=>fill(nail=>nail[0]===from.side);both.onclick=()=>fill(()=>true)
 $('openCopy').onclick=open;$('copyClose').onclick=()=>dialog.close()
 $('copyGo').onclick=()=>{
  const targets=[...chosen].map(nail=>({side:nail[0],id:+nail[1]}))
  dialog.close();apply(targets)
 }
}
