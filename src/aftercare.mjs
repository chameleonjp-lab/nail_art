// Practice choices recorded by the simulated course, not real product settings.
export function removalChoices(c,v){
 switch(c){
  case 3:case 17:return []
  case 4:return [0]
  case 5:return v===2?[7]:[1,3]
  case 6:case 7:return [1,3]
  case 8:case 16:return v?[4]:[2,3]
  case 10:return v===2?[6]:null
  case 11:return v===1?[4]:v===0?[2,3]:null
  case 12:case 14:case 20:return [2,3]
  case 13:case 21:case 22:return [4]
  case 15:return [5]
  default:return null
 }
}
export function allowsRemoval(src,v){
 const choices=(src.cap?src:src.natural)?.removal
 return Number.isInteger(v)&&v>=0&&v<8&&(!choices||choices.includes(v))
}
export function handSteps(wet){
 const rub=(title,help,effect,p,minimum)=>({type:'rub',title,help,effect,p,risk:[3],minimum})
 return {
  before:wet?[{type:'bath',title:'指先を浸す',help:'水面を爪の根元まで上げ、指を水から出すように水面を下げます。',p:[5],risk:[3]},rub('水分を取る','タオルで両脇と中央を拭き、青い水滴を取ります。','towel',[5],90)]:[],
  after:rub('浮いた模擬膜を取り除く','根元の淡い帯だけを端から端までなぞります。模型の膜がある部分だけが変化します。','loose',[7],85),
  hand:[
   ['手の甲を円でなぞる','点線の内側で円を描きます。指の付け根、手の甲、手首の順に1か所ずつ指を離します。',88],
   ['スクラブを拭き取る','指の付け根から手首へ、3つの印を結ぶようにひと続きで拭きます。',88],
   ['手のひらを保湿','指の付け根から手首まで、印に沿ってローションを広げます。',89]
  ].map(([title,help,p],stage)=>({type:'handcare',title,help,stage,p:[p],risk:[3]}))
 }
}
export const stations=[70,40,10]
export function longStroke(line){
 if(line.length<3)return false
 let next=0
 for(let i=0;i<line.length;i++){
  const {x,y}=line[i]
  if(!Number.isFinite(x+y)||Math.abs(x)>23||y>88||y< -4)return false
  if(i&&Math.hypot(x-line[i-1].x,y-line[i-1].y)>23)return false
  if(Math.hypot(x,y-stations[next])<=12)next++
  if(next===3)return true
 }
 return false
}
export function circleAt(index,line){
 if(line.length<8||index<0||index>=3)return false
 let total=0,last
 for(const {x,y} of line){
  const dy=y-stations[index],r=Math.hypot(x,dy)
  if(!Number.isFinite(r)||r>23||r<2.5){last=undefined;total=0;continue}
  const a=Math.atan2(dy,x)
  if(last!==undefined){
   const d=Math.atan2(Math.sin(a-last),Math.cos(a-last))
   if(Math.abs(d)>1.52)total=0
   else total+=d
  }
  last=a
  if(Math.abs(total)>=5.2)return true
 }
 return false
}
export function residue(field){
 let covered=0,total=0,bands=Array(12).fill(0),cells=Array(12).fill(0)
 for(let i=0;i<128*224;i++){
  const k=Math.floor((i>>7)/56)*3+Math.floor((i%128)*3/128)
  if((i>>7)<(field.edge?.[i%128]||0))continue
  total++;cells[k]++
  if(field.amount[i]>=.95){bands[k]++;covered++}
 }
 return {percent:Math.floor(100*covered/Math.max(1,total)),weak:bands.map((n,k)=>cells[k]&&n/cells[k]<.88?k:-1).filter(k=>k>=0)}
}
// A filed tip is no longer part of the surface. Interpolate the 49 edge
// samples for the 128 columns of the care mask before judging the residue.
export function excludeFiled(field,uv){
 if(!uv||field.e!=='off')return
 let j=54*49
 const edge=new Uint8Array(128)
 for(let x=0;x<128;x++){
  const u=(x+.5)/128
  while(j<54*49+47&&uv.getX(j+1)<u)j++
  const t=(u-uv.getX(j))/(uv.getX(j+1)-uv.getX(j))
  edge[x]=Math.round((uv.getY(j)*(1-t)+uv.getY(j+1)*t)*224)
 }
 field.edge=edge
}

// A new freehand coating has no product label. Keep any known base material,
// but do not retain the "nothing to remove" state after painting on a bare nail.
export function freeCoat(a,layer){
 if(layer&&layer!==a.layer&&a.removal?.length===0)a.removal=null
 if(!layer&&a.sheetBase){
  a.removal=a.sheetBase.removal
  a.sheetBase=a.sheetKind=null
 }
}

// All semi-cured overlays form one peelable group. Keep only one original
// surface per nail. The independent tip geometry and fittings stay in place.
export function rememberSheet(a){
 const {layer,removal,artBase,chosen,seq}=a
 a.sheetBase??={layer,removal,artBase,chosen,seq}
 a.sheetKind='gel'
 a.removal=[6]
}
export function peelSheet(a){
 if(a.sheetKind!=='gel'||!a.sheetBase)return false
 Object.assign(a,a.sheetBase,{sheetBase:null,sheetKind:null})
 return true
}
