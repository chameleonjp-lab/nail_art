import {fitCheck,inspectProfile} from './inspection.mjs'
import {seal,abrasion,mold,dip} from './care.mjs'
import data from './procedures.json' with {type:'json'}
export const {courses,issues,arts,methods}=data
export const fingers=['親指','人差し指','中指','薬指','小指']
export const digitName=k=>(k[0]==='R'?'右':'左')+fingers[+k[1]]
export const keys=['R','L'].flatMap(s=>fingers.map((_,i)=>s+i))
export const groups=[
 ['ケアとカラー',[3,4,5,6,7]],['補強と長さ出し',[8,9,10,11,12,13,14,15]],['メンテナンス',[16,17]],['手順を見る',[18]]
]
export const options={
 3:['ドライケア','ウォーターケア'],
 5:['拭き取りタイプ','ノンワイプ','ピールオフベース'],
 6:['ツヤ','マット'],
 8:['ジェル','アクリル'],
 9:['補強布','専用粉'],
 10:['ソフトジェルチップ','接着剤','粘着シート'],
 11:['ジェル','アクリル','ラップ'],
 15:['ワンカラー','フレンチ'],
 16:['ジェル','アクリル'],
 17:['ポリッシュ','軟化するジェル','削って外すジェル','削りと軟化の併用型','アクリル','ディップ','粘着チップ・半硬化シール','ピールオフ']
}
export const labels={3:'ケア方法',5:'使用する製品',6:'仕上げ',8:'補強材',9:'補修方法',10:'装着方法',11:'チップの上に重ねる材料',15:'仕上がり',16:'残す材料',17:'除去する材料'}
const step=(type,title,help,p=[],risk=[],extra={})=>({type,title,help,p,risk,...extra})
const check=(title,help,p,risk)=>step('check',title,help,p,risk)
const rub=(title,help,p,risk=[],effect='wipe',minimum=60)=>step('rub',title,help,p,risk,{effect,minimum})
const inspect=(title,help,v,p,risk=[])=>step('inspect',title,help,p,risk,{v})
const light=(title='ライトで硬化',help='皮膚に材料が付いていないか確認し、指定の照射を模型で再現します。')=>step('light',title,help,[13],[5,7,8])
const wait=(title,help,p)=>step('wait',title,help,p)
const dry=()=>wait('自然乾燥','塗膜に触れず、乾いたことを確認します。ライトは使いません。',[11])
const clean=()=>rub('表面を清拭','パッドで根元から先へ拭い、両脇もなぞります。白い粒は残った粉の見本です。',[9],[2],'dust',80)
const care=(wet=false)=>rub(wet?'ウォーターケア':'爪周りを整える',wet?'根元の湿らせた範囲をなぞり、爪の表面を整えます。':'根元の淡い帯を端から端へなぞります。周囲の皮膚には色が付きません。',wet?[5,7]:[6,7],[3],'root',72)
const clear=(title,p,effect='base')=>rub(title,'透明な層を中央から両脇へ塗り広げます。指を滑らせて、全体を覆ってください。',p,[5,6],effect,90)
const color=(number=1,polish=false)=>step('paint',number+'層目のカラー','平筆を根元近くから先端へ。中央、左、右を少しずつ重ねます。全面塗りも使えます。',[10,polish?11:13],polish?[6]:[5,6])
const base=()=>[clear('ベースジェル',[13]),light('ベースを硬化')]
const finish=(matte=false,wipe=false)=>[clear(matte?'マットトップ':'トップジェル',[matte?15:14],matte?'matte':'top'),light('トップを本硬化'),...(wipe?[rub('表面を拭き取る','指定の液を使うタイプ。新しい面で爪全体を拭き取ります。',[14],[8])]:[])]
const arch=(p,acrylic=false)=>step('arch',acrylic?'アクリルを成形':'厚みをつなぐ','横から頂点の高さと位置を調整。根元、両脇と先端に段差がないか確認します。',[p,39],[6,14])
const acrylicSet=()=>wait('アクリルの硬化','液と粉の反応で固まる材料です。成形を終え、硬化を確認します。',[31])
const fit=(title,p,kind)=>step('fit',title,kind==='form'?'下から支える型を自由縁に合わせます。目盛りと指の軸を見て傾きを調整します。':'幅と傾きを合わせます。横から隙間を見て、無理に押し込まないようにします。',[p],[kind==='form'?10:9],{kind})
const file=()=>step('file','先端を整える','ヤスリで先端付近を左右になぞります。上から軸と輪郭を確認します。',[4,39],[4])
const french=()=>step('french','フレンチの先端','細筆で両端から中央へ弧をつなぎ、先端を埋めます。補助を使うと境界で色が止まります。',[40,42],[5,6])
const powder=(tip=false)=>rub(tip?'先端に粉を重ねる':'専用粉を重ねる',tip?'爪先の弧に沿って粉をのせます。':'別に取り分けた粉を専用液の上にのせます。共用の容器に指を入れません。',[tip?18:17],[2],tip?'tipPowder':'powder',80)
const finishLook=()=>inspect('仕上がりを確認','側面と先端に切り替え、段差、厚みや引っ掛かりを確認します。',[1,2],[91],[4,13])
const thin=()=>rub('人工材料を薄くする','表面の色や厚みを少しずつ減らし、自爪まで削らずに止めます。',[82,83],[7],'thin',85)
const soften=p=>wait('指定液で軟化','材料に合う製品の指定位置に当てて包み、軟化を確認。硬いままなら無理に動かしません。',[p])
function removal(v){
 const p=80+v, result=[check('除去方法を確認',methods[p][3],[p],[1,3])]
 if([2,3,4,5].includes(v))result.push(thin())
 if([1,3,4,5].includes(v))result.push(soften(p),check('軟化を確認','硬い箇所は動かさず、指定方法を再確認します。',[p],[15]))
 if(v===6||v===7)result.push(check('端の浮きを確認',methods[p][2],[p],[3]))
 result.push(rub(methods[p][0],methods[p][2],[p],v===2?[7]:[15],'off',94),inspect('除去後の確認','先端と表面に材料が残っていないか、痛みや違和感がないかを確認します。',[2],[91],[3]))
 return result
}
const artRefs=[[40],[40,42],[40],[40,42],[60],[59],[40,48],[45,47],[47],[46],[49],[48],[41],[59],[42],[42],[44],[58],[43],[51],[54,53],[51],[52],[50],[41,42],[41],[54,56],[55],[48],[53],[53],[65],[62,63],[64],[75],[70],[76],[76],[76],[76],[71,72],[74],[68,69,77],[52,65]]
export function route(c,v=0,art=1){
 if(!Number.isInteger(c)||c<3||c>17||!Number.isInteger(v)||v<0||v>=(options[c]?.length||1)||!arts[art]||!Number.isInteger(art)||art<1)throw Error('コースの条件を確認してください')
 const r=[]
 if(c===17)r.push(...removal(v))
 else {
 if(c===16)r.push(check('残せる層を選ぶ','密着した層と材料の適合を確認。浮きや亀裂を覆わないでください。',[78,79],[3,14]),rub('色を落として土台を残す','人工の色をなぞって減らします。密着した層は残します。',[78,79],[7,14],'fill',90))
 else if(c!==3)r.push(care())
 if(c===3)r.push(step('shape','自爪の形を整える','左右の高さを見比べ、自由縁の範囲で先端を調整します。',[4],[4]),care(!!v),clean(),rub('保湿','爪周りの保湿を模型で表現します。表面に沿って指を動かします。',[89],[3],'oil'))
 else {
  if([8,11,12,13,14].includes(c))r.push(rub('光沢を落とす','模型の上でバッファーを軽く動かします。中央と両脇で光沢と傷を見比べ、粉は次の工程で拭き取ります。',[8],[4],'sand',76))
  r.push(clean())
 }
 if(c===4)r.push(clear('ベースコート',[11]),dry(),color(1,true),dry(),color(2,true),check('輪郭を見直す',methods[12][2],[12],[6]),dry(),clear('トップコート',[11],'top'),dry())
 if(c>=5&&c<=7){
  r.push(...(c===5&&v===2?[clear('ピールオフベース',[16]),light('ベースを硬化')]:base()),color(),light('カラーを硬化'))
  if(c===5)r.push(color(2),light('重ねた色を硬化'))
  if(c===6)r.push(french(),light('先端を硬化'))
  if(c===7)r.push(step('art',arts[art][1],arts[art][3],artRefs[art-1],[11,12,13],{art}),check('装飾を確認',arts[art][4]+' 材料に応じた固定・硬化を確認します。',artRefs[art-1],[13]))
  r.push(...finish(c===6&&v===1,c===5&&v===0))
 }
 if(c===8||c===16){
  if(!v)r.push(...base())
  r.push(arch(c===16?78+v:27+v,!!v),v?acrylicSet():light('造形層を硬化'))
  if(c===16)r.push(color(),light('カラーを硬化'),...finish())
 }
 if(c===9)r.push(rub('補修材の下地','中央の亀裂周辺だけに専用の接着層を広げます。',[25],[3],'patchBase',85),check('補修範囲の確認','模型上の浅い亀裂を補います。傷や痛み、爪床への影響が疑われる場合は中止します。',[24,25,26],[3]),rub(v?'粉で補う':'補強布をなじませる','中央のガイド部分を横切るようになぞり、補修箇所を覆います。',[v?26:24,25],[3],v?'patchPowder':'patch',80),wait('補修材を固定','専用品の手順に合わせて硬化を確認します。',[v?26:24]))
 if(c===10||c===11){
  let p=c===11?23:[22,21,19][v]
  r.push(fit(c===11?'部分チップの仮合わせ':'全面チップの仮合わせ',p,c===11?'half':'tip'),step('seat','チップを密着',methods[p][2],[p],[9]))
  if(c===10&&v===0)r.push(light('仮固定','適合するチップを支えた状態で仮固定します。ここではまだ完成しません。'),light('チップを本硬化','光が届く組み合わせを使い、指定どおり全体を照射します。'))
  else r.push(check('接合部を確認','気泡、浮き、ずれがないか、横から確認します。',[p],[9]))
  if(c===11){
   r.push(rub('接合段差をならす','チップと自爪の境目を横になぞります。人工側だけを整えます。',[23],[4],'seam',76))
   if(v===2)r.push(clear('ラップで覆う',[24]),wait('補強層の固定',methods[24][2],[24]))
   else r.push(arch(v?32:33,!!v),v?acrylicSet():light())
  }
  r.push(file())
 }
 if(c>=12&&c<=14){
  const p=[30,31,35][c-12]
  r.push(fit(c===14?'上型を合わせる':'フォームを合わせる',c===14?35:29,c===14?'upper':'form'))
  if(c===14)r.push(arch(35),step('seat','上型を合わせて押さえる','材料のはみ出しと裏側を確認してから固定します。',[35],[5,9]))
  else {
   r.push(rub(c===13?'先端にアクリルを配る':'先端に土台を作る','目盛りのある型の上で、先端の範囲をなぞってつなげます。',[p],[5,10],'extend',86))
   if(c===12)r.push(light('先端を仮固定'))
   r.push(arch(p,c===13))
  }
  r.push(c===13?acrylicSet():light('全体を本硬化'),step('release',c===14?'上型を外す':'フォームを外す','人工の先端が残ることを確認し、型だけを外します。',[p],[4]),file())
 }
 if(c===15)r.push(clear('専用液を塗る',[17]),powder(!!v),...(v?[rub('地色の粉を重ねる','先端を白く残し、地色の粉に全体を沈めます。',[18],[2],'powderVeil',89)]:[]),rub('余分な粉を払う','根元から先へ、余った粉を払います。',[17],[2],'dust'),clear('透明層の下地',[17]),rub('透明な粉を重ねる','装飾を覆う透明な粉に全体を沈めます。',[17],[2],'clearDip',90),rub('浮いた粉を払う','余分な粉を払い、表面を確認します。',[17],[2],'dust'),clear('硬化促進剤',[17]),wait('材料の硬化','指定どおり硬化したら仕上げへ進みます。',[17]),clear('仕上げの専用液',[17],'top'),wait('仕上げを乾かす','製品指定の工程を確認します。',[17]))
 r.push(finishLook())
 }
 // Keep technical notes available with the operation they describe.
 const jobs=[]
 let notes=[]
 for(const st of r){
  if(st.type==='check'){notes.push(st);continue}
  if(notes.length){
   st.p=[...new Set([...st.p,...notes.flatMap(t=>t.p)])]
   st.risk=[...new Set([...st.risk,...notes.flatMap(t=>t.risk)])]
   st.notes=notes.map(q=>q.help)
   notes=[]
  }
  if(st.type==='arch'){
   const acrylic=st.title.startsWith('アクリル')
   jobs.push(rub(acrylic?'アクリルの玉を置く':'造形ジェルを配る',acrylic?'筆を置くたびに新しい玉を取ります。中央、先端、根元をつないで厚みを整えます。':'筆でジェルを置き、引き延ばします。両脇と根元を薄く、中央を高く保ちます。',st.p,st.risk,acrylic?'acrylic':'builder',27))
  }
  if(st.type==='file')jobs.push(rub('表面と両脇の整形','ヤスリを中央から左右へ。押した部分だけ厚みが減り、削り粉が出ます。',[39],[4],'refine',55))
  if(st.effect==='off'){
   if(v>=6)st.help=(v===7?'根元から先端へ':'左の縁から右の縁へ')+'、浮き始めた部分をたどって模型の膜を外します。中央だけでは取れません。'
   else if(v===2)st.help='人工層をなぞり、薄くなった部分の色と削り粉を見ます。'
  }
  jobs.push(st)
 }
 for(const st of jobs){
  if(abrasion(st.effect,v))st.careTool=6
  if(mold(st.effect))st.careTool=8
  if(dip(st.effect))st.help=st.effect==='tipPowder'?'取り分けた白い粉に先端だけを入れます。深さと角度で弧を調整します。':'取り分けた粉に模型の爪を沈め、引き上げます。粉が付いた範囲を確認します。'
 }
 return jobs
}
export const clone=s=>({...s,natural:s.natural?{...s.natural}:undefined})
export const surfaceState=s=>s.cap?s:(s.natural??={cap:true,naturalBase:true,E:.6,j:2,col:0,art:0})
export function ready(step,u){
 if(u.blocked)return false
 switch(step.type){
 case 'inspect':return u.inspection?.ok===true&&step.v.every(v=>u.seen.includes(v))
 case 'fit':return !fitCheck(step,u)
 case 'seat':return u.seat===100&&seal(u).ok
 case 'rub':return u.cover>=step.minimum&&(!dip(step.effect)||!u.immersion)
 case 'art':return !!(u.changed&&u.completedArt)
 case 'paint':case 'french':return !!(u.changed&&u.paint?.ok)
 case 'file':return u.changed
 default:return !!u.done
 }
}
export function begin(c,v,art,src,target){
 const steps=route(c,v,art)
 const draft=c>=16?clone(src):{...src,cap:false,natural:{cap:true,naturalBase:true,E:.6,j:2,col:0,art:0}}
 return {c,v,art,draft,steps,target,index:0,previous:[],form:null}
}
export function initStep(session){
 let s=session,st=s.steps[s.index]
 if(st.type==='fit'&&!s.draft.cap)s.draft={...s.draft,cap:true,layer:null,parts:[],col:0,art:0,finish:0,rise:0,polishWear:null,file:null}
 let a=surfaceState(s.draft)
 s.startForm=s.form
 s.u={done:false,seen:[],blocked:false,cover:0,changed:false,width:106,tilt:8,seat:0,peak:a.peak??48,rise:a.rise??24,length:s.draft.E,shape:s.draft.j,round:a.round??0}
 Object.assign(s.u,{dipAngle:45,immersion:0,grind:50,bead:50,liquid:150,entry:45,bond:100,notch:35,curl:55})
 if(st.type==='inspect')s.u.inspection=inspectProfile(a,s.c)
 s.start=clone(s.draft)
}
export function advance(s){
 const st=s.steps[s.index]
 if(!ready(st,s.u))return 'incomplete'
 if(s.index===s.steps.length-1)return 'finish'
 s.previous.push({draft:s.start,form:s.startForm,index:s.index})
 if(s.previous.length>3)s.previous.shift()
 if(st.type==='fit'){s.form=st.kind;s.draft.board={notch:s.u.notch,curl:s.u.curl,width:s.u.width,tilt:s.u.tilt}}
 if(st.effect==='fill'||st.effect==='thin')surfaceState(s.draft).parts=[]
 if(st.type==='release'||st.type==='seat'&&s.form!=='upper'){s.form=null;delete s.draft.board}
 if(st.effect==='off')s.draft={...s.draft,cap:false,natural:null,parts:[],layer:null,file:null,rise:0,polishWear:null,art:0,finish:0}
 s.index++;initStep(s);return 'next'
}
export function back(s){
 let old=s.previous.pop()
 if(!old)return false
 Object.assign(s,old);initStep(s);return true
}

// Additional ways to perform the same task. They do not add mandatory steps.
export const alternatives={9:[8],19:[20],35:[34],40:[36,37],39:[38],11:[57],60:[61],62:[66,67],48:[73],89:[88]}
