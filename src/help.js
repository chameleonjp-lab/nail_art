// The same short answers appear on the learning page and inside the studio.
const topics=[
 ['どこに何があるか',[
  ['形','爪の形と長さ。自爪と付け爪の切り替え'],['色','ベースの色、模様、ツヤやマットなどの質感'],['描く','筆、消しゴム、ヤスリ、電動マシン'],
  ['アート','44種の技法を、手順に沿って描く'],['シール','花・葉・月のシールを、爪を押して貼る'],['パーツ','パールや石などの飾りを置く']]],
 ['爪に絵を描く',['「描く」を開き、筆の色と筆の種類を選んで、爪の上をなぞります。','指で描くときは、触れた場所の少し上に出る丸い印に、筆が当たります。指で爪が隠れないように、位置をずらしてあります。','左下の「閉じる」を押すと、爪が大きく映ります。閉じている間も、色や筆は下の列で替えられます。','2本の指で広げると大きくなります。向きを変えたいときは「回す」を選んでから動かします。']],
 ['指を選ぶ・ほかの指に写す',['「形」と「色」では、最初は5本まとめて変わります。指の名前を選ぶと、その1本だけが変わります。','5本をそろえて変えたあと、「戻す」を押すと別々だったデザインに戻ります。','1本仕上げたら「写す」を押すと、同じデザインをほかの指や反対の手に写せます。']],
 ['間違えたとき',['画面の上にある「戻す」で、30回前までさかのぼれます。隣の矢印で、戻したものをもう一度出せます。','最初から作り直すときは、メニューの「最初に戻す」を2回押します。これも「戻す」で取り消せます。']],
 ['保存と写真',['作ったものは自動で保存され、トップの作品一覧に並びます。保存ボタンはありません。','保存先は、今使っているブラウザの中です。ほかの端末からは見えません。ブラウザのデータを消したときや、長い間開かなかったときは、なくなることがあります。','残しておきたい仕上がりは「撮影」で写真として保存してください。']]
]
export function drawHelp(box){
 box.replaceChildren(...topics.map(([title,rows],i)=>{
  const d=document.createElement('details'),s=document.createElement('summary')
  s.textContent=title;d.append(s);d.open=!i
  const table=Array.isArray(rows[0])&&document.createElement('dl')
  if(table)d.append(table)
  for(const row of rows){
   if(table){
    const a=document.createElement('dt'),b=document.createElement('dd')
    a.textContent=row[0];b.textContent=row[1];table.append(a,b)
   }else{const p=document.createElement('p');p.textContent=row;d.append(p)}
  }
  return d
 }))
}
