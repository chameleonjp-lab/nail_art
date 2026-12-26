import {evaluateStep,remember} from './quality.mjs'
import {optical} from './optics.js'
import {media} from './media.mjs'
import {accepts,recipe} from './recipes.mjs'
export const materials={magnet:'磁石',magpaint:'磁性ジェル',mirror:'ミラー粉',aurora:'オーロラ粉',polar:'偏光ジェル',flash:'フラッシュ',glitter:'ラメ',glass:'ガラス片',brush:'筆',sheer:'シアー',sponge:'スポンジ',spray:'エアブラシ',tape:'テープ',stencil:'型紙',thread:'糸引き',dot:'ドット',dry:'かすれ筆',pull:'引き抜き',blend:'なじませ筆',duo:'二色平筆',bloom:'にじみ',ink:'水彩',foil:'ホイル',stamp:'スタンプ',reverse:'裏彩色',sticker:'シール',petal:'立体花弁',quilt:'キルト',knit:'ニット',shell:'人魚の鱗',drop:'水滴',flower:'押し花',film:'フィルム',clear:'透明ジェル',sculpt:'立体ジェル',glue:'固定ジェル',jewel:'パーツ'}
const optics={magpaint:'magnet',glitter:'glitter',flash:'flash',mirror:'mirror',aurora:'aurora',polar:'polar',glass:'glass',film:'polar',drop:'drop',foil:'mirror'}
const alias={magpaint:'brush',glitter:'sheer',flash:'sheer',mirror:'sheer',aurora:'sheer',polar:'sheer',glass:'film',glue:'clear'}
export function copy(old){
 const a=document.createElement('canvas');a.width=512;a.height=896
 if(old){
  a.getContext('2d').drawImage(old,0,0)
  for(let k of ['wet','reserve','heightMap','optics','progress','transfer','adhesive'])if(old[k])a[k]=old[k]
 }
 return a
}
export function operate(old,t,p={}){
 let a,pts=p.points||[],last=pts.at(-1)||{}
 if(['magnet','reset','coat'].includes(t)){
  if(t==='magnet'&&(!(p.distance>0)||!Number.isFinite(p.distance)||!pts.length||pts.some(q=>!Number.isFinite(q.x+q.y))))return null
  if(t==='coat'&&old?.reserve)return null
  let opt=old?.optics
  for(const q of t==='magnet'?pts:[last])opt=optical(opt,t,{...p,...q,kind:'magnet'})
  if(opt===old?.optics)return null
  a=copy(old);a.optics=opt
  if(t==='coat'){
   delete a.wet;delete a.adhesive
   const c=a.getContext('2d'),g=c.createLinearGradient(0,0,512,0)
   g.addColorStop(0,p.color);g.addColorStop(.31,p.color)
   g.addColorStop(.69,p.two?p.color2:p.color);g.addColorStop(1,p.two?p.color2:p.color)
   c.globalAlpha=p.two?.42:.14;c.fillStyle=g;c.fillRect(0,0,512,896);c.globalAlpha=1
   a.heightMap=new Uint16Array(256*448)
   for(let k=0;k<a.heightMap.length;k++)a.heightMap[k]=Math.min(2400,(old?.heightMap?.[k]||0)+55)
   if(p.two){
    const rgb=p.color2.slice(1).match(/../g).map(x=>parseInt(x,16))
    for(let j=0;j<opt.ink.length;j+=4){
     let u=Math.min(1,Math.max(0,((j/4)%128/127-.31)/.38))
     u=u*u*(3-2*u)
     for(let k=0;k<3;k++)opt.ink[j+k]=Math.round((1-u)*opt.ink[j+k]+u*rgb[k])
    }
   }
  }
 }else if(['cure','lift','grow'].includes(t)){
  if(t==='lift'&&!old?.reserve||t==='grow'&&!old?.wet||t==='cure'&&old?.reserve)return null
  a=media(old,t==='grow'?'bloom':t,p)
  a.optics=t==='cure'?optical(old?.optics,'cure'):old?.optics
  if(t==='grow'&&!a.mask8?.some(Boolean))return null
 }else if(materials[t]){
  if(!pts.length||pts.some(q=>!Number.isFinite(q.x+q.y))||!pts.some(q=>q.x>=0&&q.x<=512&&q.y>=0&&q.y<=896))return null
  if(t==='jewel'){
   const g=old?.adhesive
   if(!g||Math.hypot((g.x-last.x)/Math.max(32,g.rx),(g.y-last.y)/Math.max(32,g.ry))>1.35)return null
   a=copy(old)
  }else{
   const kind=optics[t],tint=['mirror','aurora','polar','glitter','flash'].includes(t)
   a=media(old,'stroke',{...p,...(['stamp','reverse'].includes(t)?old?.transfer:{}),tool:alias[t]||t,flow:tint?p.flow*.35:p.flow})
   if(!a.mask8?.some(Boolean))return null
   if(tint)a.mask8=a.mask8.map(v=>Math.min(255,v*10))
   a.optics=old?.optics
   if(kind||a.optics&&!['blend','pull','tape','stencil','clear','glue'].includes(t))a.optics=optical(a.optics,'paint',{...p,...last,kind:kind||'clear',mask:a.mask8})
   if(t==='glue')a.adhesive=last
  }
 }else{
  a=copy(old)
  if(t==='base'){
   a=media(old,'stroke',{...p,tool:'clear',points:[{x:256,y:448,rx:740,ry:1200,force:.25,speed:10}],flow:.18})
   a.optics=old?.optics
  }
  if(t==='plate')a.transfer={pattern:p.pattern,color:p.color,stage:1}
  if(['scrape','pick','back'].includes(t)){
   if(old?.transfer?.stage!==({scrape:1,pick:2,back:3})[t])return null
   a.transfer={...old.transfer,stage:old.transfer.stage+1,color2:p.color2}
  }
  if((t==='dust'||t==='peel')&&old?.optics){
   const field=old.optics.field.slice()
   for(let n=3;n<field.length;n+=4){
    const v=field[n]
    if([2,3].includes(old.optics.ink[n]))field[n]=t==='peel'?(v<45?0:Math.min(255,v*1.25)):Math.round(255*Math.pow(v/255,1.35))
   }
   a.optics={...old.optics,field}
  }
  if(!['base','dust','flashOn','compare','peel','plate','scrape','pick','back','advance'].includes(t))return null
 }
 if(old?.adhesive&&!['cure','coat'].includes(t)&&!a.adhesive)a.adhesive=old.adhesive
 if(old?.progress)a.progress=old.progress
 return a
}
export function info(a,id,run){
 const row=recipe(id),q=a?.progress,z=q&&q.id===id&&q.run===run?q:null,i=z?.i||0
 return {row,i,s:row[i],done:z?.done,n:z?.n||0,met:z?.met,hint:z?.hint,evidence:z?.evidence,ref:z?.ref}
}
export function track(a,old,id,run,t,pts){
 if(!a||!id)return !!a
 const {row,i,s,done,n,met,evidence,ref}=info(old,id,run)
 if(!s||done)return false
 if(t==='advance'?!met:!accepts(s,t,pts))return false
 const more=t==='advance'||s.rule==='action'
 if(more){
  const last=i===row.length-1
  a.progress={id,run,i:Math.min(i+1,row.length-1),done:last,ref:last?undefined:remember(id,s,ref,evidence)}
 }else{
  const result=evaluateStep(id,i,s,evidence,ref,a,pts)
  a.progress={id,run,i,n:n+1,ref,...result}
 }
 return true
}
export const part=(id,p)=>({u:p.points.at(-1).x/512,v:p.points.at(-1).y/896,angle:p.angle,size:p.mm||3.1,kind:p.kind??(id===36?11:2),color:p.color,fixed:true})
export function example(s,line,id){
 const mm=s.mm||2
 return {mm,angle:-28,shape:s.shape||'bar',distance:s.tool==='spray'?50:2,color:s.color||'#ffbfdb',color2:'#873955',eta:7.5,pattern:0,seed:45,flow:.88,art:id,tool:s.tool,points:line?.map(([x,y])=>({x:x*512,y:y*896,rx:mm*21,ry:mm*20,force:.48,speed:12}))||[]}
}
export function demoArt(id,check){
 let a=null,parts=[]
 for(const s of recipe(id)){
  function doIt(t,p){
   let next=operate(a,t,p)
   if(!track(next,a,id,'sample',t,p.points))throw Error(id+' '+t+' '+s.title)
   check?.(a,next,t,p);a=next
  }
  for(const line of s.lines||[null]){
   const p=example(s,line,id)
   doIt(s.tool,p)
   if(s.tool==='jewel')parts.push(part(id,p))
   if(['bloom','ink'].includes(s.tool))for(let k=0;k<3;k++)a=operate(a,'grow',p)||a
  }
  if(s.lines)doIt('advance',{})
 }
 return {a,parts}
}
