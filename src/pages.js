// The top page, the learning page and the way between them and the studio.
// Addresses: (none) top, #learn, #learn/practice, #learn/demo, #make/<work>.
import {samples} from './samples.js'
import {drawHelp} from './help.js'
export const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6)
export function pages({$,lib,studio}){
 let here='',turn=0,urls=[],shown=[],picked=null,origin='',spot=0,returning=false
 const make=(name,text='',cls='')=>{const el=document.createElement(name);el.textContent=text;el.className=cls;return el}
 const day=t=>new Date(t).toLocaleDateString('ja-JP',{month:'long',day:'numeric',...(new Date(t).getFullYear()===new Date().getFullYear()?{}:{year:'numeric'})})
 const picture=k=>{const i=make('i','','samplePic');i.style.backgroundPosition=k%3*50+'% '+Math.floor(k/3)*100+'%';return i}
 const go=path=>{
  if(location.hash.slice(1)!==path)location.hash=path
  else show()
 }
 const start=(options={})=>{const id=newId();studio.prepare(id,options);go('make/'+id)}
 async function show(){
  const [page,part='']=location.hash.slice(1).split('/'),my=++turn
  const next=page==='make'&&part?'make':page==='learn'?(['practice','demo'].includes(part)?'lesson':'learn'):'home'
  // Going back lands where the reading stopped, not at the start of the page.
  if(here==='learn'&&next!=='learn')spot=scrollY
  if(next==='make'&&here!=='make')origin=here==='learn'?'learn':''
  returning=next==='learn'&&['make','lesson'].includes(here)
  document.querySelectorAll('dialog[open]').forEach(d=>d.close())
  document.body.dataset.page=here=next
  if(next!=='learn')document.querySelectorAll('video').forEach(v=>v.pause())
  $('back').lastElementChild.textContent=next==='lesson'||next==='make'&&origin?'学ぶ':'トップ'
  $('place').textContent=next==='learn'?'学ぶ':next==='lesson'?(part==='demo'?'お手本の動き':'施術の練習'):''
  document.title=({home:'オリジナルネイルを作る',learn:'学ぶ',lesson:'練習',make:'作る'})[next]+' ｜ Nail Studio'
  scrollTo(0,returning?spot:0)
  if(next==='make'){await studio.open(part);return}
  const left=studio.leave()
  if(next==='lesson'){await left;if(my===turn)await studio.lesson(part);return}
  if(next==='home'){
   await list()
   await left
   if(my===turn)await list()
   // A picture is drawn after leaving a work. Catch up here if that was cut short.
   for(const w of shown.filter(w=>w.pictured!==w.updated)){
    if(my!==turn)return
    try{await studio.picture(w)}catch(e){console.error(e);continue}
    if(my===turn)await list()
   }
  }
 }
 async function list(){
  const works=await lib.list().catch(()=>[])
  if(here!=='home')return
  shown=works
  const old=urls;urls=[]
  $('workCount').textContent=works.length?works.length+'点':''
  $('worksEmpty').hidden=!!works.length;$('worksNote').hidden=!works.length
  $('resume').hidden=!works.length
  if(works.length)$('resumeName').textContent=works[0].name
  $('worksList').replaceChildren(...works.map(w=>{
   const card=make('div','','work'),open=make('button','','workOpen'),more=make('button','⋯','workMore'),photo=make('button','','workPhoto')
   if(w.thumb){
    const img=make('img');img.alt='';img.decoding='async';img.src=URL.createObjectURL(w.thumb);urls.push(img.src);open.append(img)
   }else open.append(make('i','準備中','noPic'))
   open.append(make('b',w.name),make('small',day(w.updated)))
   open.onclick=()=>go('make/'+w.id)
   more.setAttribute('aria-label',w.name+'の名前の変更・複製・削除');more.onclick=()=>edit(w)
   photo.innerHTML=$('openShoot').querySelector('svg').outerHTML+'写真'
   photo.setAttribute('aria-label',w.name+'をポーズつきの写真にする')
   photo.onclick=()=>studio.photograph(w).catch(e=>{console.error(e);alert('この作品を開けませんでした。')})
   card.append(open,photo,more);return card
  }))
  // Keep the earlier pictures until the new ones have replaced them.
  setTimeout(()=>old.forEach(u=>URL.revokeObjectURL(u)),2000)
  const lasting=await lib.lasting()
  $('worksNote').textContent=lasting?'作品は、今使っているブラウザの中に保存しています。ブラウザのデータを消したときや、長い間開かなかったときは、なくなることがあります。残したい仕上がりは「撮影」で写真にしてください。':'このブラウザの設定では保存できません。この画面を閉じると作品は消えます。'
 }
 function edit(w){
  picked=w;$('workNameInput').value=w.name;$('workExtra').hidden=here!=='home'
  $('dropWork').textContent='削除する';$('dropWork').dataset.sure=''
  $('workDlg').showModal()
 }
 const run=job=>async()=>{
  try{await job()}catch(e){console.error(e);$('worksNote').hidden=false;$('worksNote').textContent='うまく保存できませんでした。端末の空き容量を確認してください。'}
 }
 $('workForm').onsubmit=e=>{
  e.preventDefault()
  const name=$('workNameInput').value.trim().slice(0,30)
  $('workDlg').close()
  if(!name||!picked)return
  if(here==='make')studio.rename(name)
  else run(async()=>{await lib.patch(picked.id,{name});await list()})()
 }
 $('closeWork').onclick=()=>$('workDlg').close()
 $('copyWork').onclick=run(async()=>{
  $('workDlg').close()
  const now=Date.now(),fresh=picked.pictured===picked.updated
  await lib.copy(picked.id,{id:newId(),name:(picked.name+'のコピー').slice(0,30),created:now,updated:now,pictured:fresh?now:0});await list()
 })
 $('dropWork').onclick=run(async()=>{
  const b=$('dropWork')
  if(!b.dataset.sure){b.dataset.sure='1';b.textContent='本当に削除する（元に戻せません）';return}
  $('workDlg').close();await lib.remove(picked.id);await list()
 })
 $('back').onclick=()=>go(here==='lesson'?'learn':here==='make'?origin:'')
 $('startNew').onclick=()=>start()
 $('resume').onclick=()=>{if(shown[0])go('make/'+shown[0].id)}
 $('goLearn').onclick=()=>go('learn')
 $('workTitle').onclick=()=>edit(studio.work())
 $('startCoach').onclick=()=>start({name:'はじめての作品',coach:true})
 $('goPractice').onclick=()=>go('learn/practice')
 $('goDemo').onclick=()=>go('learn/demo')
 $('helpOpen').onclick=()=>{drawHelp($('helpBody'));$('helpDlg').showModal()}
 $('helpClose').onclick=()=>$('helpDlg').close()
 drawHelp($('helpList'))
 $('makeDoor').append(picture(2));$('learnDoor').append(picture(0))
 $('sampleList').replaceChildren(...samples.map((s,k)=>{
  const b=make('button','','work workOpen');b.append(picture(k),make('b',s.name));b.onclick=()=>sample(k);return b
 }))
 function sample(k){
  const s=samples[k]
  $('sampleTitle').textContent=s.name;$('sampleAbout').textContent=s.about
  $('samplePicture').replaceChildren(picture(k))
  $('sampleSteps').replaceChildren(...s.steps.map(t=>make('li',t)))
  $('sampleOpen').onclick=()=>{$('sampleDlg').close();start({name:s.name+'のアレンジ',sample:k})}
  $('sampleDlg').showModal();$('sampleDlg').scrollTop=0
 }
 $('sampleClose').onclick=()=>$('sampleDlg').close()
 for(const b of $('learnNav').children)b.onclick=()=>$(b.dataset.to).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
 // Only one film plays at a time. Until then its picture stays free of controls.
 const films=[...document.querySelectorAll('video')]
 films.forEach(v=>{
  v.nextElementSibling.onclick=()=>v.play().catch(()=>{v.controls=true})
  const length=()=>{const t=Math.round(v.duration),m=Math.floor(t/60);$(v.id.replace('Film','Length')).textContent=(m?m+'分':'')+t%60+'秒'}
  if(v.readyState)length();else v.onloadedmetadata=length
  v.onplay=()=>{
   v.controls=true;v.nextElementSibling.hidden=true
   films.forEach(o=>{if(o!==v)o.pause()})
   // The film is tall and shows small text, so a phone gives it the whole screen.
   if(innerWidth<800&&!document.fullscreenElement)v.requestFullscreen?.().catch(()=>{})
  }
 })
 addEventListener('hashchange',show)
 return {go,start,show,page:()=>here}
}
