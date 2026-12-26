// Finished sets to open and rework. Every technique comes from the same sample
// strokes as the technique shelf, so a learner can reach the same result by hand.
import {demoArt} from './art.js'
const pearl=(u,v,size=1.6)=>({kind:0,color:'#fff4df',u,v,size,angle:0})
const stone=(kind,color,u,v,size,angle=0)=>({kind,color,u,v,size,angle})
// Order of the nails: thumb, index, middle, ring, little finger.
export const samples=[
 {name:'白いフレンチ',about:'先端だけを白く塗り分けた、いちばん基本のデザインです。',j:3,E:6,
  nails:[{demo:1},{demo:1},{demo:1},{demo:1,parts:[pearl(.5,.9,1.7),pearl(.36,.89,1.1),pearl(.64,.89,1.1)]},{demo:1}],hex:'#e8b7ab',
  steps:['「形」でオーバル、長さ6 mmを選びます。','「色」でシェルピンクを選びます。','「アート」の王道フレンチで、先端を白く塗ります。','「写す」でほかの指に写します。','薬指の根元に「パーツ」のパールを3つ置きます。']},
 {name:'夜のキャッツアイ',about:'磁石で光の帯を作ります。傾けると帯の見え方が変わります。',j:7,E:12,
  nails:[{demo:27},{demo:27},{demo:27},{demo:27,parts:[stone(9,'#e0b45b',.5,.3,3.4),pearl(.34,.42,1),pearl(.67,.44,1)]},{demo:27}],hex:'#372d40',
  steps:['「形」でコフィン、長さ12 mmを選びます。','「色」でプラムを選びます。','「アート」のキャッツアイで、磁石を斜めに動かします。','「写す」で5本に広げます。','薬指に「パーツ」の星とパールを足します。']},
 {name:'花とパール',about:'花の指と無地の指を分けて、見せたい1本を引き立てます。',j:5,E:9,
  nails:[{finish:2},{finish:2},{demo:21},{demo:19},{finish:2,parts:[pearl(.5,.88,1.5)]}],hex:'#e8b7ab',
  steps:['「形」でアーモンド、長さ9 mmを選びます。','「色」でシェルピンク、質感はパールを選びます。','中指と薬指は質感をツヤに戻します。','「アート」のマグネットフラワーとワンストロークで花を描きます。']},
 {name:'冬のツイード',about:'細い線を重ねて布の織り目を作ります。',j:0,E:7,
  nails:[{finish:1},{demo:16,parts:[stone(6,'#e0b45b',.5,.88,2)]},{finish:1},{demo:16,parts:[stone(6,'#e0b45b',.5,.88,2)]},{finish:1}],hex:'#cf8691',
  steps:['「形」でスクエア、長さ7 mmを選びます。','「色」でダスティローズを選びます。人差し指と薬指のほかは、質感をマットにします。','人差し指と薬指は、「アート」のツイードで線を重ねます。','根元に「パーツ」のスタッズを置きます。']},
 {name:'べっ甲と深い赤',about:'薄い茶色に濃い色を重ねて、べっ甲の濃淡を作ります。',j:3,E:8,
  nails:[{},{demo:22},{},{demo:22},{}],hex:'#8b1636',light:'#d39550',
  steps:['「形」でオーバル、長さ8 mmを選びます。','「色」でボルドーを選びます。','人差し指と薬指だけ、「写真や色番号から色を作る」で #d39550 にします。','「アート」のべっ甲で、茶色の丸を重ねます。']},
 {name:'石の模様',about:'にじませた色と細い線で、石のような模様を作ります。',j:2,E:7,
  nails:[{},{demo:24},{},{demo:44},{demo:30}],hex:'#547270',light:'#f4ebe2',
  steps:['「形」でラウンド、長さ7 mmを選びます。','「色」でユーカリを選びます。','人差し指と薬指だけ、「写真や色番号から色を作る」で #f4ebe2 にします。','「アート」のマーブルと天然石風で模様を描きます。','小指は「アート」のミラーで光らせます。']}
]
const made=new Map()
function art(id){
 if(!made.has(id))made.set(id,demoArt(id))
 return made.get(id)
}
// The same record as a drawn nail, with a colour value in place of a palette index.
export function sampleDesign(k){
 const s=samples[k]
 const nails=()=>s.nails.map(n=>{
  const drawn=n.demo?art(n.demo):null
  const parts=[...(drawn?.parts||[]),...(n.parts||[])].map(p=>({...p,fixed:true}))
  const hex=n.demo&&s.light&&n.demo!==30?s.light:s.hex
  return {j:s.j,E:s.E,art:0,cap:true,hex,label:hex,finish:n.finish||0,...(drawn?{layer:drawn.a}:{}),...(parts.length?{parts}:{})}
 })
 return {R:nails(),L:nails()}
}
