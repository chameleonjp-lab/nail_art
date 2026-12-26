// Training checks in nail coordinates, not thresholds for real nails or products.
// Keep a 64 x 112 union of the material actually deposited in this step. Unlike a
// bounding box it keeps gaps between the two sides of a stroke that left the nail.
const W=64,H=112
const dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)
const spread=(a,k)=>a.length?Math.max(...a.map(p=>p[k]))-Math.min(...a.map(p=>p[k])):0
function footprint(prev,mask){
 const map=prev?.slice()||new Uint8Array(W*H)
 if(mask)for(let k=0;k<mask.length;k++)if(mask[k]>=2){
  map[(k>>10)*W+((k&255)>>2)]=1
 }
 return map
}
function ratio(grid,region){
 let sum=0,n=0
 for(let k=0;k<grid.length;k++){
  if(region&&!region(((k%W)+.5)/W,((k>>6)+.5)/H,k))continue
  sum+=grid[k];n++
 }
 return n?sum/n:0
}
function measure(pts){
 const xs=pts.map(p=>p.x/512),ys=pts.map(p=>p.y/896)
 const p=pts[0],q=pts.at(-1),a={x:p.x/512,y:p.y/896},b={x:q.x/512,y:q.y/896}
 const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),d=Math.max(...ys)
 const dx=b.x-a.x,dy=b.y-a.y,len=dist(a,b)
 const avg=(l,r)=>(l+r)*.5
 const curve=Math.max(...xs.map((x,i)=>Math.abs((x-a.x)*dy-(ys[i]-a.y)*dx)/(len||1)))
 return {a,b,x:avg(l,r),y:avg(t,d),l,r,t,d,w:r-l,h:d-t,dx,dy,len,curve,
  rx:(q.rx||12)/512,ry:(q.ry||12)/896,sign:Math.sign(dx*dy)}
}
function split(pts){
 const lines=[]
 for(const p of pts){
  if(!lines.length||p.breakBefore)lines.push([])
  lines.at(-1).push(p)
 }
 return lines
}
function distinct(lines,gap=.065){
 const set=[]
 for(const l of lines)if(set.every(p=>dist(l,p)>gap||
   Math.min(dist(p.a,l.a)+dist(p.b,l.b),dist(p.b,l.a)+dist(p.a,l.b))>.22))set.push(l)
 return set
}
function separate(dots,space=.07){
 const out=[]
 for(const d of dots)if(out.every(p=>dist(d,p)>space))out.push(d)
 return out
}
function petals(lines){
 // Compare radial directions, regardless of the order of drawing the petals.
 const angles=[]
 for(const l of lines){
  const t=Math.atan2((l.y-.48)*1.5,l.x-.5)
  if(Math.hypot(l.x-.5,l.y-.48)>.055&&angles.every(q=>Math.cos(t-q)<.82))angles.push(t)
 }
 return angles.length
}
function knit(lines){
 const left=lines.filter(p=>p.sign>0&&p.w>.08&&p.h>.048)
 const right=lines.filter(p=>p.sign<0&&p.w>.08&&p.h>.048)
 const rows=left.filter(l=>right.some(r=>Math.abs(l.y-r.y)<.065&&l.x<r.x&&Math.abs(l.r-r.l)<.125))
 return spread(rows,'y')>.085
}
function fan(lines){
 const rays=lines.filter(l=>l.h>.28)
 return rays.some(a=>{
  const near=rays.filter(b=>dist(a.b,b.b)<.16)
  return near.length>=3&&spread(near.map(q=>q.a),'x')>.33
 })
}
function joins(grid,p){
 for(let k=0;k<grid.length;k++)if(grid[k]&&Math.hypot((k%W)/W-p.x,(k>>6)/H-p.y)<.055)return true
 return false
}
function covered(grid,target){
 if(!target)return 0
 let n=0,covered=0
 for(let i=0;i<target.length;i++)if(target[i]){n++;covered+=grid[i]}
 return n?covered/n:0
}
function judge(id,i,s,A,ref,layer){
 const grid=A.grid,ls=distinct(A.lines,s.rule==='tip'?.017:.055),tool=s.tool
 const area=ratio(grid),tip=ls.filter(l=>l.y<.29&&l.t<.2)
 const span=(ls,axis='w',min=.56)=>ls.some(l=>l[axis]>=min)
 const horiz=ls.filter(l=>l.w>=.56&&l.h<.23),vert=ls.filter(l=>l.h>=.43&&l.w<.23)
 const through=horiz.length>1&&spread(horiz,'y')>.08
 const both=vert.length>1&&spread(vert,'x')>.14
 const cols=Math.min(ratio(grid,x=>x<.33),ratio(grid,x=>x>.67))
 const result=(met,hint)=>({met:!!met,hint:met?'条件を満たしました。描き足せます。':hint})
 if(tool==='clear'){
  if(ref?.wrap){
   const fraction=covered(grid,ref.wrap)
   return result(fraction>=.965&&cols>.16,'飾りの端まで覆います。現在 '+Math.floor(fraction*100)+'%')
  }
  return result(area>.48&&cols>.25&&both,'左右を分けて透明ジェルで覆います。')
 }
 if(tool==='glue')return result(ls.some(l=>l.b.x>.1&&l.b.x<.9&&l.b.y>.1&&l.b.y<.9),'飾りがはみ出さない内側に置きます。')
 if(tool==='jewel')return result(!!layer.adhesive,'固定用ジェルの位置に飾りを重ねます。')
 if(tool==='magnet'){
  const field=layer.optics?.field,ink=layer.optics?.ink
  let wet=0,oriented=0
  for(let k=3;k<(ink?.length||0);k+=4)if(ink[k]===129){wet++;if(field[k]>10)oriented++}
  return result(wet&&oriented/wet>(id===21?.13:.16)&&(!i||s.rule!=='front'||tip.some(l=>l.w>.34)),
    s.rule==='front'?'先端の弧に沿って磁石を動かします。':'光の帯を寄せます。離れすぎている場合は距離を縮めます。')
 }
 if(tool==='sheer'&&[8,11,22].includes(id)||tool==='flash')
  return result(both&&area>.38,'中央の左右に分けて縦に広げます。')
 if([1,11].includes(id)&&tool==='brush'){
  const fill=ratio(grid,(x,y)=>y<.10+.076*(2*x-1)**2&&x>.06&&x<.94)
  return result(tip.some(l=>l.w>.6)&&spread(tip,'y')>.021&&fill>.61,'先端の弧と内側を塗り分けます。現在 '+Math.round(fill*100)+'%')
 }
 if(id===2||id===4||id===28){
  const arcs=tip.filter(l=>l.w>.65&&l.l<.2&&l.r>.8)
  const gap=id!==4||!i||arcs.some(l=>ref?.first&&l.y-ref.first.y>.064&&l.t-ref.first.t>.045)
  return result(gap&&arcs.some(l=>l.curve>.014&&l.h<.24&&(id!==2||l.rx<.063)&&
     (id!==28||l.t<.15)),!gap?'1本目より根元側に間隔を空けます。':'両脇を結ぶ細い弧を描きます。')
 }
 if(id===3){
  const main=tip.find(l=>l.w>.57&&l.h>.12)
  const fill=main?ratio(grid,(x,y)=>y<.042+.25*(main.sign<0?1-x:x)):0
  return result(main&&spread(tip,'y')>.04&&fill>.43,'斜線より先を塗ります。現在 '+Math.round(fill*100)+'%')
 }
 if(id===5){
  if(tool==='stencil')return result(ls.some(l=>Math.abs(l.b.x-.5)<.19&&l.b.y>.76),'型の中心を根元の中央に合わせます。')
  return result(span(ls)&&ls.some(l=>l.y>.56&&l.l<.23&&l.r>.77&&Math.abs(l.a.y-l.b.y)<.14)&&cols>.02,'半月の左右を同じ高さでつなぎます。')
 }
 if(id===6)return result(tool==='tape'?span(ls):area>.15&&cols>.06,'テープを横切るように、両側まで操作します。')
 if(tool==='glass')return result(spread(tip,'x')>.19,'先端の左右にガラス片を置きます。')
 if(tool==='glitter'&&s.rule==='tip'||tool==='sponge'&&id!==10){
  return result(ls.some(l=>l.y<.33&&l.w>.56)&&spread(ls.filter(l=>l.y<.41),'y')>.032,'高さをずらして両側をなじませます。')
 }
 if(id===9)return result(ls.filter(l=>l.h>.43&&l.w<.34).some(l=>tool==='blend'?Math.abs(l.x-.5)<.18:!i?l.x<.42:l.x>.58),'色を置く側と、縦の長さを確かめます。')
 if(id===10)return result(tool==='dot'?ls.some(l=>dist(l.b,{x:.5,y:.46})<.18):ls.some(l=>l.w>.09&&l.h>.05&&dist(l,{x:.5,y:.46})<.19),'中央から少しずつ外へぼかします。')
 if(id===12){
  const ends=ls.filter(l=>l.t<.23&&l.d>.29)
  return result(spread(ends,'x')>.15&&ref?.density>area*.35,'先端の左右から、根元へ薄く散らします。')
 }
 if(id===13||id===40){
  const dots=ls.map(l=>({...l.b,rx:l.rx,ry:l.ry}))
  const placed=[]
  for(const d of dots)if(placed.every(p=>Math.hypot((p.x-d.x)/(d.rx+p.rx),(p.y-d.y)/(p.ry+d.ry))>.96))placed.push(d)
  return result(placed.length>=3&&spread(placed,'x')>.13,'重ならない位置に3点以上。現在 '+placed.length+'点')
 }
 if(id===14||id===15||id===16||id===17){
  if(id===15&&tool==='brush')return result(vert.length&&horiz.length,'縦と横に細い線を重ねます。')
  const vertical=s.rule==='vertical',bands=vertical?vert:horiz
  const woven=id!==16||bands.length>=3
  return result(woven&&(vertical?both:through),vertical?'縦線を左右に離して引きます。':'両脇に届く横線を高さを変えて重ねます。')
 }
 if(id===18)return result(ls.some(l=>l.sign<0&&l.len>.45)&&ls.some(l=>l.sign>0&&l.len>.45),'角度の異なる長い糸を交差させます。')
 if([19,20,21,35].includes(id)){
  const radial=ls.filter(l=>tool==='bloom'||tool==='mirror'||l.len>.085&&l.curve>.013)
  const n=petals(radial)
  return result(n>=3,'中心の周りに弧を重ねます。現在 '+n+'方向')
 }
 if(id===22&&tool==='ink'||id===24&&tool==='dot'||id===25&&tool==='dot'||id===26||id===41||id===42){
  const motifs=separate(ls.filter(l=>id!==26||l.w>.11&&l.h>.06),.106)
  return result(motifs.length>=(id===41?2:3)&&spread(motifs,'x')>.16&&spread(motifs,'y')>.13,'左右と上下に間隔を空けて配置します。')
 }
 if(id===22)return result(ls.some(l=>l.w>.18&&l.h>.10),'斑の一部を残してぼかします。')
 if(id===23||id===44&&tool!=='clear'){
  const branch=tool==='brush'
  const attached=!branch||ls.some(l=>[l.a,l.b,l].some(p=>ref?.vein&&joins(ref.vein,p)))
  return result(attached&&ls.some(l=>l.w>.29&&l.h>.17&&l.curve>.034),'主な筋から分かれるように、長さと曲がりをつけます。')
 }
 if(id===24)return result(ls.some(l=>l.w>.37&&l.h>.28&&l.curve>.12),'左右を行き来して緩く折り返します。')
 if(id===25)return result(separate(ls.filter(l=>l.curve>.045&&l.w>.075&&l.h>.06&&l.len>.023&&ref?.spots?.some(p=>dist(l,p)<.14)),.12).length>=3,'斑の周りに、少し開いた縁を描きます。')
 if(id===30||id===31)return result(area>.28&&ls.some(l=>l.w>.34&&l.h>.46&&l.curve>.17),'面を変えながら左右に往復して磨きます。')
 if(id===32||id===43)return result(ls.some(l=>l.w>.3&&l.h>.23),'面を広く使い、斜めに動かします。')
 if(id===33||id===34)return result(ls.some(l=>l.b.x>.13&&l.b.x<.87&&l.b.y>.11&&l.b.y<.89)&&area>.002,'柄が収まるように内側へ転写します。')
 if(id===37){
  if(tool==='brush')return result(ls.some(l=>l.sign>0&&l.w>.43&&l.h>.3)&&ls.some(l=>l.sign<0&&l.w>.43&&l.h>.3),'左右両方向の斜線を交差させます。')
  const centers=separate(ls,.115)
  const open=centers.filter(l=>!ref?.quilts?.some(p=>dist(l,p)<.105))
  return result(spread(open,i===1?'x':'y')>.14,'前の区画と離し、溝を残して盛ります。')
 }
 if(id===38)return result(knit(ls),'左右の斜線を中央で合わせ、上下に段を作ります。')
 if(id===39)return result(fan(ls),'離れた位置から同じ根元へ筋を集めます。')
 return result(false,'位置を見直してください。')
}
export function evaluateStep(id,i,s,prev,ref,layer,pts){
 const lines=split(pts)
 if(['dot','drop','film','glass','flower','stencil','jewel','stamp','reverse'].includes(s.tool))lines.splice(0,lines.length,[pts.at(-1)])
 const evidence={grid:footprint(prev?.grid,layer.mask8),lines:[...(prev?.lines||[]),...lines.map(measure)].slice(-96)}
 return {...judge(id,i,s,evidence,ref,layer),evidence}
}
export function remember(id,s,ref,evidence){
 if(!evidence)return ref
 const v={...ref},ls=evidence.lines
 if(id===4&&!v.first)v.first=ls.find(l=>l.w>.65)
 if(['glass','flower','film'].includes(s.tool))v.wrap=evidence.grid
 if(id===12)v.density=ratio(evidence.grid)
 if(s.tool==='ink')v.vein=evidence.grid
 if(id===25&&s.tool==='dot')v.spots=ls.map(l=>l.b)
 if(id===37&&s.tool==='quilt')v.quilts=ls
 return v
}
