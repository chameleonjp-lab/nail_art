const line=(x,y,u,v)=>[[x,y],[u,v]], point=(x,y)=>[[x,y]],arc=(y,k=.09)=>Array.from({length:17},(_,i)=>[.04+.92*i/16,y+k*(i/8-1)**2])
const dots=[[.3,.33],[.64,.43],[.36,.64],[.66,.73],[.52,.22]].map(([x,y])=>point(x,y))
const rays=Array.from({length:5},(_,i)=>{let a=i*1.257;return [[.5+.31*Math.cos(a),.48+.18*Math.sin(a)],[.5+.22*Math.cos(a+.25),.48+.13*Math.sin(a+.25)],[.5,.48]]})
const wave=[[.23,.36],[.34,.29],[.69,.36],[.7,.52],[.28,.52],[.28,.39],[.58,.41],[.67,.69]]
const stone=[[.12,.16],[.32,.38],[.29,.48],[.63,.62],[.7,.75],[.87,.84]]
const vein=[[.06,.23],[.17,.25],[.26,.32],[.33,.31],[.36,.36],[.32,.39],[.42,.44],[.49,.46],[.55,.52],[.71,.57],[.78,.64],[.88,.66],[.94,.73]]
const grain=[[.43,.44],[.41,.4],[.46,.36],[.47,.32],[.57,.31],[.64,.24],[.6,.21],[.68,.17],[.81,.16]]
const drift=[[.07,.29],[.28,.34],[.57,.36],[.67,.32],[.74,.31],[.85,.38],[.75,.49],[.63,.54],[.49,.55],[.3,.53],[.23,.57],[.26,.62],[.34,.65],[.53,.66],[.79,.73],[.91,.8]]
const spots=[[.23,.26],[.67,.42],[.26,.64],[.7,.76],[.62,.16]]
function outline(i,cow){
 const [x,y]=spots[i],k=cow?.133+.017*(i%3):.111
 return Array.from({length:17},(_,j)=>{
  const a=(cow?6.28:4.63)*j/16+i*2.38,r=k*(1+.2*Math.sin(a*3+i)+.09*Math.cos(5*a))
  return [x+r*Math.cos(a),y+r*.63*Math.sin(a)]
 })
}
const rows=[line(.1,.28,.9,.28),line(.09,.56,.91,.56)],cols=[line(.29,.055,.29,.91),line(.71,.055,.71,.91)]
const W='#fff8e8',D='#432139',P='#ef94bd',A='#7851a3',G='#dfa445',R='#ac3459',B='#318586'
const p=(tool,title,mm=2,color=W,lines=[wave],rule='line')=>({tool,title,mm,color,lines,rule})
const action=(tool,title)=>({tool,title,rule:'action'})
const cure=action('cure','ライトでこの層を固定'),coat=action('coat','磁性ジェルを全面に塗る'),lift=action('lift','型をはがす'),base=action('base','専用の下地を塗る')
const mag=p('magnet','磁石で光を集める',3,W,[line(.23,.62,.72,.39)],'point')
const seal=p('clear','透明ジェルで覆う',5.8,W,[...cols,line(.51,.05,.51,.91)])
const glue=p('glue','固定用ジェルを置く',3,W,[point(.5,.48)],'point'),jewel=p('jewel','固定ジェルの上に飾りを置く',3,G,[point(.5,.48)],'point')
const stamp=[action('plate','選んだ版に色を流す'),action('scrape','余分な色をかき取る'),action('pick','柄をスタンパーで拾う')]
const veil=p('sheer','透ける色を重ねる',5,'#eda54a',seal.lines)
const blend=p('blend','境界を縦になじませる',3,W,[line(.5,.85,.5,.12)],'vertical')
const buff=p('mirror','粉を往復させて磨く',4.8,G,[[[.2,.14],[.28,.8],[.49,.12],[.63,.81],[.82,.13]]])
const dust=action('dust','余分な粉を払う')
const tip=p('brush','先端を弧に沿って塗る',2.5,W,[arc(.028,.055),arc(.099,.09)],'tip')
const sparkle=p('glitter','先端にラメを集める',3.3,G,[arc(.068),arc(.158)],'tip')
const list=[null,[tip],
[p('brush','細筆で先端をつなぐ',.4,W,[arc(.04,.04)],'tip')],
[p('brush','先端に斜めの境界を引く',1.6,W,[line(.08,.31,.93,.06),line(.08,.2,.72,.05),line(.12,.12,.47,.04)],'diag')],
[p('brush','最初の弧を描く',.85,W,[arc(.07)],'tip'),cure,p('brush','間隔を空けて2本目を引く',.45,G,[arc(.19)],'tip')],
[p('stencil','根元に型を置く',5,W,[point(.5,.91)],'root'),p('brush','根元の型の周りを塗る',3.1,D,[arc(.73,.07)],'base'),lift],
[p('tape','余白にテープを貼る',1.15,W,[line(.07,.6,.9,.36)]),p('spray','型の上から色を吹く',5.8,'#ffdfbf',[[[.08,.38],[.83,.2],[.94,.43],[.16,.68]]]),lift],
[sparkle,p('glass','先端にガラス片をのせる',2.2,W,[[[.3,.15]],[[.5,.09]],[[.71,.14]]],'front'),seal],
[p('sheer','薄く広げる',5.8,'#ffdbcb',seal.lines.slice(0,2)),p('sponge','先端にたたき重ねる',5.8,W,[arc(.07),arc(.17)],'tip')],
[p('sheer','左に色を置く',6,'#81caea',[[[.13,.08],[.18,.9],[.37,.88],[.36,.08]]],'left'),p('sheer','右に別色を置く',6,'#ffdcad',[[[.87,.08],[.85,.88],[.64,.85],[.64,.08]]],'right'),blend],
[p('dot','中央に色を置く',1.7,'#ffad85',[point(.5,.46)],'center'),p('sponge','周囲をたたく',5.7,'#ffbe8f',[[[.47,.45],[.58,.49],[.46,.52],[.41,.47],[.51,.42]]]),p('dot','中央にもう一度色を重ねる',1.15,'#ec866c',[point(.5,.46)],'center')],
[{...veil,color:P},cure,tip,cure,p('sponge','白の境界をぼかす',4.8,W,[arc(.22),arc(.29)],'tip')],
[sparkle,p('glitter','少量を根元方向へ散らす',1.5,G,[line(.18,.12,.31,.44),line(.64,.12,.68,.39)])],
[p('dot','間隔を空けて点を置く',1.3,W,dots,'repeat')],
[p('brush','横に帯を引く',1.3,W,rows,'horizontal')],
[p('sheer','縦に帯を引く',2.3,P,cols,'vertical'),p('sheer','横に重ねる',2.1,D,rows,'horizontal'),p('brush','細線を足す',.38,G,[line(.45,.06,.45,.9),line(.1,.66,.89,.66)])],
[p('dry','縦のかすれを重ねる',1.4,W,Array.from({length:6},(_,i)=>line(.14+i*.14,.23,.14+i*.14,.77)),'vertical'),p('dry','別色を横に重ねる',.95,G,Array.from({length:7},(_,i)=>line(.09,.25+i*.085,.9,.25+i*.085)),'horizontal')],
[p('brush','平行線を引く',1.3,W,[.25,.44,.63].map(y=>line(.09,y,.91,y)),'horizontal'),p('brush','間に別色を引く',1.4,P,[.34,.53].map(y=>line(.11,y,.89,y)),'horizontal'),p('pull','横切って引き抜く',1.5,W,[.25,.5,.75].map(x=>line(x,.18,x,.76)),'vertical')],
[p('thread','離れた2点に糸を張る',.72,G,[line(.06,.19,.93,.76),line(.04,.58,.9,.29),line(.25,.08,.84,.9)],'long')],
[p('duo','二色の平筆を押し、弧を描いて抜く',3.2,W,rays)],
[base,p('bloom','色を置いて広がりを見る',2.6,'#ffd2bf',rays.map(l=>[l[1],[(l[1][0]+.5)/2,(l[1][1]+.48)/2]]),'point')],
[p('magpaint','花弁に磁性ジェルを塗る',2.7,'#b64e8c',rays),{...mag,shape:'round'},cure,p('mirror','縁を金属色でなぞる',.48,G,rays.map(l=>l.slice(0,2)))],
[veil,p('ink','茶の斑を置く',2.6,'#59261f',dots,'point'),p('blend','一部をにじませる'),cure,veil],
[p('ink','石の筋を引く',2.6,'#c6bdcb',[vein]),p('blend','筋をぼかす',2.3,W,[vein.slice(1,10)]),p('brush','枝線を足す',.25,'#ffdb93',[[...vein.slice(0,7),...grain]])],
[p('brush','動く色を置く',5.6,B,[drift]),p('dot','別色を落とす',1.6,W,[[.22,.32],[.72,.34],[.73,.49],[.34,.53],[.44,.66]].map(p=>[p]),'point'),p('pull','固める前に引き混ぜる',1.65,W,[drift.slice().reverse()])],
[p('dot','斑を置く',2.1,'#df9955',spots.map(v=>[v]),'point'),p('brush','途切れた縁を描く',.63,D,spots.map((_,i)=>outline(i,false)))],
[p('brush','丸い斑を描く',2.15,'#251c20',spots.map((_,i)=>[...outline(i,true),spots[i]]))],
[coat,mag],
[coat,mag,cure,p('magpaint','先端に別色を塗る',3,P,[arc(.08)],'tip'),{...mag,title:'先端の光だけを整える',lines:[arc(.1)],rule:'front'}],
[p('flash','反射粒子を塗り広げる',5.8,P,seal.lines)],
[base,cure,buff,dust],[base,cure,{...buff,tool:'aurora',title:'オーロラ粉を磨く',color:W},dust],
[base,p('foil','ホイルを押し当てる',3.6,G,[stone]),action('peel','フィルムをはがす')],
[...stamp,p('stamp','柄を曲面に写す',6,W,[point(.5,.48)],'point')],
[...stamp,action('back','裏面に副色を入れる'),p('reverse','裏彩色した柄を移す',6,W,[point(.5,.48)],'point')],
[p('petal','小玉を押し広げる',3.2,P,rays)],[glue,jewel],
[p('brush','斜め格子を引く',.35,G,[line(.08,.16,.92,.74),line(.09,.74,.91,.16)]),p('quilt','離れた区画を膨らませる',3.3,P,[point(.28,.45),point(.72,.45)],'point'),cure,p('quilt','隙間を盛る',3.3,P,[point(.5,.29),point(.5,.61)],'point')],
[p('knit','短い斜線を交互に盛る',1.4,P,Array.from({length:10},(_,i)=>line(i%2?.68:.32,.14+.13*(i>>1),.5,.24+.13*(i>>1))))],
[p('shell','扇状に厚みを抜く',2,W,Array.from({length:7},(_,i)=>line(.08+i*.14,.15,.5,.82)))],
[p('drop','透明な滴を盛る',2.2,W,dots,'point')],
[p('flower','押し花を置く',4.1,P,[point(.34,.31),point(.65,.61)],'point'),seal],
[p('film','フィルム片を置く',3.4,W,dots,'point'),seal],
[p('aurora','オーロラを薄く入れる',4.4,W,[stone]),glue,jewel],
[p('ink','石の色を置く',4.3,B,[vein]),cure,p('brush','鉱脈を細く描く',.32,G,[[...vein.slice(0,7),...grain]]),seal]]
export function recipe(i){
 if(!list[i])return []
 const row=[...list[i],cure]
 if(i===29)row.push(action('flashOn','硬化後に撮影光で比べる'))
 if(i===27||i===28)row.push(action('compare','光を動かして帯を比べる'))
 return row
}
export function accepts(s,t,pts=[]){
 if(!s||s.tool!==t)return false
 if(s.rule==='action')return true
 if(!pts.length||!pts.every(p=>Number.isFinite(p.x+p.y))||!pts.some(p=>t==='magnet'?p.x>-150&&p.x<662&&p.y>-140&&p.y<1036:p.x>=0&&p.x<=512&&p.y>=0&&p.y<=896))return false
 let X=pts.map(p=>p.x/512),Y=pts.map(p=>p.y/896),avg=a=>a.reduce((x,y)=>x+y,0)/a.length,x=avg(X),y=avg(Y),dx=Math.max(...X)-Math.min(...X),dy=Math.max(...Y)-Math.min(...Y),len=Math.hypot(dx,dy)
 return {tip:y<.36&&dx>.08,point:true,repeat:true,root:y>.66,base:y>.53&&len>.05,front:y<.36,diag:dx>.1&&dy>.05,horizontal:dx>.1&&dx>dy,vertical:dy>.1&&dy>dx,center:Math.abs(x-.5)<.25&&Math.abs(y-.5)<.25,left:x<.54&&dy>.1,right:x>.46&&dy>.1,long:len>.34,line:len>.046}[s.rule]||false
}
