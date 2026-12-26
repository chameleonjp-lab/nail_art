import {decorateNail,seat,defaults,types,swatch,palette,colorFor} from './jewels.js'

export function rack({$,list,buttons,on,items,save,mesh,redraw,note,clash,span}){
 let selected=-1,style={kind:0,color:colorFor(0),size:defaults[0],angle:0},preview=null
 const node=i=>mesh().children.find(o=>o.userData.jewel&&o.userData.index===i)
 function refresh(){
  const parts=items()
  if(!parts[selected])selected=-1
  if(selected!==-1&&!preview)style={...parts[selected]}
  on('jTypes',style.kind);on('jPalette',palette.indexOf(style.color))
  $('jTitle').textContent=types[style.kind]+(selected<0?'':' '+(selected+1)+'/'+parts.length);$('partBar').hidden=selected<0
  $('jSize').value=style.size;$('jSizeOut').textContent=style.size.toFixed(1)+' mm'
  $('jAngle').value=style.angle;$('jAngleOut').textContent=style.angle+'°'
  $('jRemove').disabled=$('jCopy').disabled=selected<0
  $('jPrevious').disabled=$('jNext').disabled=!parts.length
 }
 function pick(i){selected=i;preview=null;refresh();redraw()}
 function replace(change,live=false){
  Object.assign(style,change)
  if(selected>=0){
   const next=items().slice()
   next[selected]={...next[selected],...change}
   if(live){
    preview=next
    const n=node(selected);if(n)seat(n,mesh().geometry,next[selected])
    redraw()
   }else{preview=null;save(next)}
  }
  refresh()
 }
 // The kind is chosen for the next part. What already sits on the nail stays.
 list('jTypes',types,k=>{selected=-1;preview=null;redraw();replace({kind:k,color:colorFor(k),size:defaults[k]})})
 buttons('jTypes').forEach((b,k)=>{
   b.innerHTML=swatch(k,colorFor(k))+'<span>'+types[k]+'</span>'
   b.setAttribute('aria-label',types[k])
 })
 list('jPalette',['アイボリー','ゴールド','シルバー','ピンク','ルビー','紫','青緑','ネイビー'],k=>replace({color:palette[k]}))
 buttons('jPalette').forEach((b,i)=>{b.setAttribute('aria-label',b.textContent);b.style.backgroundColor=palette[i];b.textContent=''})
 $('jPrevious').onclick=()=>pick(selected<0?items().length-1:(selected-1+items().length)%items().length)
 $('jNext').onclick=()=>pick((selected+1)%items().length)
 $('jNew').onclick=()=>{pick(-1);note('空いているところをタップして配置')}
 $('jRemove').onclick=()=>{const parts=items().filter((_,i)=>i!==selected);selected=-1;save(parts);refresh()}
 $('jCopy').onclick=()=>{
  const p=items()[selected];if(!p)return
  // Look around the part for the nearest place where nothing touches.
  const [W,L]=span()
  for(let far=p.size*1.05+.25;far<p.size+7;far+=.7)for(const turn of [0,180,90,270,45,135,225,315]){
   const t=turn*Math.PI/180,q={...p,u:p.u+far*Math.cos(t)/W,v:p.v+far*Math.sin(t)/L}
   if(q.u<.06||q.u>.94||q.v<.05||q.v>.95||clash([...items(),q]))continue
   selected=items().length;save([...items(),q]);refresh();return
  }
  pick(-1);note('近くに空きがありません。爪を押すと、そこに同じ飾りを置けます')
 }
 for(const [name,key] of [['jSize','size'],['jAngle','angle']]){
  const slider=$(name)
  slider.oninput=()=>replace({[key]:+slider.value},true)
  slider.onchange=()=>{if(preview){const next=preview;preview=null;save(next);refresh()}}
 }
 function trace(str,ray,hit,e){
  if(!str.start){
   str.start=[e.clientX,e.clientY]
   str.prior=selected
   const candidates=mesh().children.filter(node=>node.userData.jewel)
   const first=ray.intersectObjects(candidates,true)[0]
   let item=null
   if(first&&(!hit||first.distance<hit.distance))item=first.object
   while(item&&!item.userData.jewel)item=item.parent
   // The empty centre of a ring and the gaps between petals are part of its handle.
   if(!item&&hit){
    let best=Infinity
    for(const n of candidates){
     const center=n.getWorldPosition(hit.point.clone())
     const dx=(center.x-hit.point.x)*1000,dy=(center.y-hit.point.y)*1000
     const distance=Math.hypot(dx,dy)
     if(distance<=items()[n.userData.index].size*.52&&distance<best){
      best=distance;item=n
     }
    }
   }
   if(item){
    pick(item.userData.index);str.moving=selected
    str.du=hit?style.u-hit.uv.x:0;str.dv=hit?style.v-hit.uv.y:0
    return
   }
   if(!hit)return
   str.moving=items().length;str.du=str.dv=0
   str.parts=[...items(),{...style,u:hit.uv.x,v:hit.uv.y}]
   decorateNail(mesh(),str.parts);str.mark=true;redraw()
   return
  }
  if(str.moving==null||!hit||Math.hypot(e.clientX-str.start[0],e.clientY-str.start[1])<2)return
  str.parts??=items().slice()
  const i=str.moving,p=str.parts[i]
  const clamp=v=>Math.max(.003,Math.min(.997,v))
  const next={...p,u:clamp(hit.uv.x+str.du),v:clamp(hit.uv.y+str.dv)}
  const n=node(i)
  if(n&&seat(n,mesh().geometry,next)){str.parts[i]=next;str.mark=true;redraw()}
 }
 return {trace,refresh,selection:()=>node(selected),reset(){selected=-1;preview=null},
  finish(str){if(str.mark){selected=str.moving;save(str.parts);refresh()}},
  cancel(str){decorateNail(mesh(),items());pick(str.prior??-1)}
 }
}
