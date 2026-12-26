import {alternatives,menu as groups,keys,digitName,catalog as courses,maintenance,methods,issues,arts,options,labels} from './service.mjs'
const $=id=>document.getElementById(id)
const dialog=$('serviceDlg'),body=$('svcBody')
export function tag(name,text='',parent=body,cls=''){
 const el=document.createElement(name);el.textContent=text;el.className=cls;parent.append(el);return el
}
export function button(text,go,parent=body,cls=''){
 const b=tag('button',text,parent,cls);b.onclick=go;return b
}
export function select(title,values,change,parent=body,selected=0){
 const l=tag('label',title,parent),sel=tag('select','',l)
 values.forEach((v,i)=>sel.add(new Option(v,i)))
 sel.selectedIndex=selected;sel.onchange=()=>change(sel.selectedIndex);return sel
}
export function open(title){
 body.replaceChildren();$('svcHeading').textContent=title
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0;$('svcClose').focus({preventScroll:true})
}
export function close(){dialog.close()}
$('svcClose').onclick=close
export function pick(key,start,has,existing,removal){
 const choose=()=>{
  open('施術コース')
  tag('p',digitName(key)+'で練習します。練習用の手なので、作品は変わりません。')
  for(const [label,ids] of groups){
   tag('h3',label)
   const box=tag('div','',body,'choices')
   for(const i of ids){const b=button(courses[i][0],()=>detail(i),box);if(maintenance(i)&&!has)tag('small','材料の付いた指で始められます',b)}
  }
  tag('small','道具の操作から始めます。練習の記録はこの画面を開いている間だけ残ります。')
 }
 function detail(i){
  open(courses[i][0])
  button('コース一覧',choose)
  if(i===18){
   tag('h3','足の施術手順')
   tag('p','足の模型はないため、ここでは手順を確認できます。')
   for(let [j,t] of [[18,'足のケアと彩色']]){
    tag('h3',t);tag('p',courses[j][2]);tag('p',courses[j][3]);tag('small',courses[j][4])
   }
   method(90);return
  }
  tag('h3',digitName(key)+'　'+courses[i][1])
  tag('p',courses[i][2]);tag('small',courses[i][4])
  if(maintenance(i)&&!has){tag('p','材料の付いている指を選んでください。自爪への施術が終わった後も選べます。',body,'issue');return}
  let v=0,art=1,second=null
  if(i===7){
   const remaining=keys.filter(k=>k!==key&&!existing(k))
   if(!remaining.length){tag('p','別の指で進行中の施術を終えてください。');return}
   second=remaining.find(k=>k[0]!==key[0]&&k[1]===key[1])||remaining[0]
   select('もう1本の指',remaining.map(digitName),j=>second=remaining[j],body,remaining.indexOf(second))
   select('アートの手順',arts.slice(1).map(a=>a[0]+' ／ '+a[1]),j=>{art=j+1;desc.textContent=arts[art][2]},body,18)
   art=19
   const desc=tag('small',arts[art][2])
   tag('p','この2本を順番に仕上げます。1本ごとに確定し、他の8本は変更しません。')
  }
  if(options[i]){
   let off=i===17||i===16,arr=options[i]
   if(off){arr=['材料を選択（不明なら中止）',...arr];v=-1}
   const choose=select(labels[i],arr,j=>{v=j-Number(off);go.disabled=v<0||!!(i===17&&removal&&!removal.includes(v));why.hidden=!go.disabled})
   if(i===17&&removal){
    for(let k=1;k<arr.length;k++)choose.options[k].disabled=!removal.includes(k-1)
    tag('p',removal.length?'この指で練習した材料に合う方法は「'+removal.map(v=>options[17][v]).join('」「')+'」です。':'この指には取り外す材料の記録がありません。')
   }
  }
  tag('p',!maintenance(i)?'新しい自爪から練習します。確定すると対象の指の仕上がりが置き換わります。':'選んだ指の現在の仕上がりを使います。材料の種類は自動判定されません。')
  const go=button('この内容で始める',()=>{if(v<0||i===17&&removal&&!removal.includes(v))return;close();start(i,v,art,second)},body,'primary svgo');go.disabled=v<0
  const why=tag('small','上の「'+(labels[i]||'材料')+'」を選ぶと始められます。',body,'issue');why.hidden=v>=0
  body.insertBefore(why,go)
  tag('small','模型による練習です。実物の照射や乾燥の時間、除去の条件は使用製品の指示に従ってください。')
 }
 choose()
}
function method(p,parent=body){
 const [name,tools,motion,caution]=methods[p]
 tag('h3','P'+('0'+p).slice(-2)+'　'+name,parent)
 tag('small',tools,parent);tag('p',motion,parent);tag('p',caution,parent,'issue')
}
export function info(s,st){
 open('道具と手順')
 const c=courses[s.c]
 tag('h3',c[0]);tag('p',c[2]);tag('p',c[3]);tag('small',c[4])
 if(st.art){tag('h3',arts[st.art][1]);arts[st.art].slice(2).forEach(t=>tag('p',t))}
 st.notes?.forEach(txt=>tag('p',txt))
 st.p.forEach(p=>method(p))
 const related=st.p.flatMap(p=>alternatives[p]||[]).filter(p=>!s.steps.some(v=>v.p.includes(p)))
 if(related.length){
  const alt=tag('details');tag('summary','関連する別の手順を見る',alt)
  tag('small','比較用の手順です。今回の工程には含めません。',alt)
  related.forEach(p=>method(p,alt))
 }
 const d=tag('details');tag('summary','コースの全工程',d);const ol=tag('ol','',d)
 s.steps.forEach((q,j)=>tag('li',q.title+(s.index===j?'（現在）':''),ol))
 tag('small','Nail Atlas 第2版に基づく模型です。材料の厚みや進捗表示は目安です。')
}
export function problems(s,st,hold,abort){
 open('困ったとき')
 tag('small','該当する場面を選ぶと対応を確認できます。異常がある場合は中止してください。')
 const ids=[...new Set([...st.risk,3,...issues.slice(1).map((_,i)=>i+1)])]
 for(let [j,i] of ids.entries()){
  if(j===new Set([...st.risk,3]).size)tag('h3','その他の場面')
  let d=tag('details');tag('summary',issues[i][1],d)
  tag('p',issues[i][2],d);tag('p',issues[i][3],d,'issue')
  button([3,7,8].includes(i)?'施術を中止して元に戻す':'この状態で作業を保留',()=>{close();if([3,7,8].includes(i))abort();else hold(i)},d,'primary')
 }
}
export function confirmAbort(action){
 open('施術を中止しますか？')
 tag('p','この指で進めた工程を破棄し、開始前に戻します。ほかの指の確定済みの施術は残ります。')
 button('施術を続ける',close)
 button('中止して元に戻す',()=>{close();action()},body,'primary svgo')
}
export function record(key,s,onNext,onHand,onKeep){
 open(digitName(key)+'の施術が完了')
 tag('h3',courses[s.c][0]+(options[s.c]?' ／ '+options[s.c][s.v]:''))
 if(s.c===7)tag('p',arts[s.art][1])
 tag('p',courses[s.c][3])
 const routes=(s.draft.cap?s.draft:s.draft.natural)?.removal
 if(routes?.length)tag('p','この指のオフ練習は「'+routes.map(i=>options[17][i]).join('」「')+'」から選べます。')
 if(s.target)button(digitName(s.target)+'の施術へ',()=>{close();onNext()},body,'primary svgo')
 else button('練習した手を見る',()=>{close();onHand()},body,'primary svgo')
 if(!s.target)button('仕上がりを撮影',()=>{close();document.getElementById('openShoot').click()})
 if(!s.target)button('作品として残して、続きを作る',()=>{close();onKeep()})
}
