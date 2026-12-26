// Plays the two learning films by operating the studio through its own controls.
// Loaded only by scripts/film.mjs. Each scene can be played fast or recorded.
import {recipe} from '../src/recipes.mjs'
const app=document.getElementById('app'),dot=document.getElementById('dot'),TOP=104
const $=id=>app.contentDocument.getElementById(id),q=s=>app.contentDocument.querySelector(s),kid=(id,k)=>$(id).children[k]
const set=(id,text)=>document.getElementById(id).textContent=text
const rig=()=>app.contentWindow.rig,ease=t=>t*t*(3-2*t)
let recording=false,at={x:200,y:600}
const frame=(n=1)=>window.__frames(recording?n:Math.min(n,3),recording)
async function until(f,what){for(let i=0;i<600;i++){if(f())return;await window.__frames(1,false);await new Promise(r=>window.__breathe().then(r))}throw Error('待っても変わらない '+what)}
const caption=(no,title,text)=>{set('no',no);set('title',title);set('text',text)}
function place(x,y,press=dot.classList.contains('press')){at={x,y};dot.style.left=x+'px';dot.style.top=y+TOP+'px';dot.style.opacity=1;dot.classList.toggle('press',press)}
async function glide(x,y,n=9){
 if(!recording){place(x,y);return}
 const from={...at}
 for(let i=1;i<=n;i++){const t=ease(i/n);place(from.x+(x-from.x)*t,from.y+(y-from.y)*t);await frame()}
}
// Bring a control into sight the way a finger would: rows move sideways, the
// panel moves up and down below the row of fingers.
async function reveal(el){
 const view=app.contentWindow
 for(let box=el.parentElement;box&&box.tagName!=='BODY';box=box.parentElement){
  const s=view.getComputedStyle(box),free=v=>/auto|scroll/.test(v),r=el.getBoundingClientRect(),b=box.getBoundingClientRect()
  let x=0,y=0
  if(free(s.overflowX)&&box.scrollWidth>box.clientWidth+1&&(r.left<b.left+12||r.right>b.right-12))x=r.left+r.width/2-b.left-b.width/2
  if(free(s.overflowY)&&box.scrollHeight>box.clientHeight+1&&!el.closest('#top')){
   const low=b.top+(box.tagName==='ASIDE'?$('top').offsetHeight+4:4),high=Math.min(b.bottom,736)-8
   y=r.top<low?r.top-low:r.bottom>high?Math.min(r.bottom-high,r.top-low):0
  }
  if(Math.abs(x)<1&&Math.abs(y)<1)continue
  const left=box.scrollLeft,top=box.scrollTop
  for(let i=1;i<=8;i++){if(x)box.scrollLeft=left+x*ease(i/8);if(y)box.scrollTop=top+y*ease(i/8);if(recording)await frame()}
 }
}
async function tap(el,after=5){
 if(typeof el==='string')el=q(el)
 if(!el?.getClientRects().length||el.disabled)throw Error('押せない '+(el?.id||el?.textContent))
 await reveal(el)
 const r=el.getBoundingClientRect();await glide(r.left+r.width/2,r.top+r.height/2)
 dot.classList.add('press');await frame(3);el.click();await frame(2);dot.classList.remove('press');await frame(after)
}
async function slide(id,value,n=16){
 const el=$(id);await reveal(el)
 const r=el.getBoundingClientRect(),from=+el.value,x=v=>r.left+8+(r.width-16)*(v-el.min)/(el.max-el.min)
 await glide(x(from),r.top+r.height/2);dot.classList.add('press')
 for(let i=1;i<=n;i++){el.value=from+(value-from)*ease(i/n);el.dispatchEvent(new Event('input',{bubbles:true}));place(x(+el.value),r.top+r.height/2);await frame()}
 el.dispatchEvent(new Event('change',{bubbles:true}));dot.classList.remove('press');await frame(3)
}
const pick=async(id,value)=>{const el=$(id);await reveal(el);const r=el.getBoundingClientRect();await glide(r.left+r.width/2,r.top+r.height/2);el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}));await frame(6)}
const colour=async(id,value)=>{const el=$(id);await reveal(el);const r=el.getBoundingClientRect();await glide(r.left+r.width/2,r.top+r.height/2,6);el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));await frame(4)}
const send=(el,type,x,y,kind='touch')=>el.dispatchEvent(new (app.contentWindow.PointerEvent)(type,{clientX:x,clientY:y,pointerId:7,pointerType:kind,button:0,buttons:type==='pointerup'?0:1,bubbles:true}))
// One stroke through nail coordinates. The finger stays below the brush, as in use.
async function stroke(points,n=12){
 const stage=$('viewport'),lift=rig().lift(),long=[0]
 const spot=([u,v])=>{const p=rig().point(u,v);return [p[0],p[1]+lift]}
 for(let i=1;i<points.length;i++)long.push(long[i-1]+Math.hypot(points[i][0]-points[i-1][0],1.6*(points[i][1]-points[i-1][1])))
 const total=long.at(-1),pos=s=>{let i=1;while(i<points.length-1&&long[i]<s)i++;const t=(s-long[i-1])/((long[i]-long[i-1])||1);return points[i-1].map((v,k)=>v+(points[i][k]-v)*t)}
 const a=spot(points[0]);await glide(...a,5);dot.classList.add('press');send(stage,'pointerdown',...a);await frame()
 let last=a
 if(points.length>1){
  let next=1
  for(let i=1;i<=n;i++){
   const s=total*i/n
   while(next<points.length&&long[next]<=s+1e-9){last=spot(points[next++]);send(stage,'pointermove',...last)}
   last=spot(pos(s));send(stage,'pointermove',...last);place(...last);await frame()
  }
 }else await frame(2)
 send(stage,'pointerup',...last);dot.classList.remove('press');await frame(2)
}
async function drag(el,from,to,n=12,hold=0){
 if(el!==$('viewport'))await reveal(el)
 const r=el.getBoundingClientRect(),p=([x,y])=>[r.left+r.width*x,r.top+r.height*y]
 await glide(...p(from));dot.classList.add('press');send(el,'pointerdown',...p(from),'mouse');await window.__frames(1+hold,recording)
 for(let i=1;i<=n;i++){const t=ease(i/n),v=p([from[0]+(to[0]-from[0])*t,from[1]+(to[1]-from[1])*t]);send(el,'pointermove',...v,'mouse');place(...v);await frame()}
 send(el,'pointerup',...p(to),'mouse');dot.classList.remove('press');await frame(3)
}
// Round one corner off. The file comes down a little with every stroke, starts
// nearer to the corner each time and always leaves the nail sideways: a stroke
// that turns on the nail would leave a spike at the very edge.
async function scrub(side,wide=4.5,times=34){
 const stage=$('viewport'),lift=rig().lift(),far=rig().edge(side),near=rig().edge(1-side)
 const mm=(far[0]-near[0])/10.46,y=rig().edge(.5)[1]+lift,k=Math.abs(mm)
 const path=[]
 for(let i=0;i<times;i++){
  const deep=(i+1)/times,inner=[far[0]-mm*(wide*(1-Math.sqrt(deep))+.3),y+k*(2.6*deep-.3)],outer=[far[0]+mm*1.8,inner[1]]
  path.push(...(i%2?[outer,inner]:[inner,outer]))
 }
 await glide(...path[0],6);dot.classList.add('press');send(stage,'pointerdown',...path[0])
 for(const v of path.slice(1)){send(stage,'pointermove',...v);place(...v);await frame()}
 send(stage,'pointerup',at.x,at.y);dot.classList.remove('press');await frame(3)
}
const tab=k=>tap(kid('tabs',k)),finger=k=>tap(kid('fingers',k))
const look=async(to=[.72,.5],n=16)=>{await drag($('viewport'),[.4,.5],to,n);await drag($('viewport'),to,[.45,.5],Math.round(n*.8))}
// Follow a technique from the shelf step by step, exactly as the guide asks.
async function technique(id,{speed=1,say={},first,skipLook}={}){
 const card=q('[data-art="'+id+'"]')
 await tap([...$('artKinds').children].find(b=>b.textContent===card.parentElement.dataset.kind));await tap(card)
 if(first)await first()
 for(const [k,s] of recipe(id).entries()){
  if(say[k])set('text',say[k])
  if(s.lines)for(const line of s.lines)await stroke(line,Math.max(3,Math.round((line.length<3?7:12)*speed)))
  await tap($('aStep'),s.tool==='cure'?9:5)
 }
 if(!skipLook)await look()
}
async function base(col){await tab(1);await tap(kid('colors',col))}
async function openStudio(){app.src='index.html';await until(()=>$('startNew')?.getClientRects().length&&$('load').hidden,'トップ');await frame(2)}
async function enter(){await tap('#startNew');await until(()=>$('load').hidden&&app.contentDocument.body.dataset.page==='make','作る画面')}
async function photo(pose){if(pose!=null)await tap(kid('frames',pose),0);await until(()=>$('saveShot').hasAttribute('href')&&$('photograph').complete,'写真');await frame(16)}
async function finale(title,text,n){
 const img=document.getElementById('photo');img.src=$('photograph').src;await img.decode()
 dot.style.opacity=0;set('big',title);set('small',text)
 const card=document.getElementById('card');card.className='on whole'
 for(let i=0;i<n;i++){img.style.transform='scale('+(1+.045*ease(Math.min(1,i/n)))+')';await frame()}
}
async function opening(title,text,n=40){dot.style.opacity=0;set('big',title);set('small',text);document.getElementById('photo').src='samples-cover.webp';await document.getElementById('photo').decode();document.getElementById('card').className='on';await frame(n);document.getElementById('card').className=''}

const guide=[
 async()=>{caption('','使い方','');await openStudio();await opening('Nail Studioの使い方','形を選んで、塗って、描いて、残すまで',36)
  caption(1,'「作る」から始めます','トップには、作る・学ぶ・作品一覧があります');await frame(24);await enter();await frame(6)},
 async()=>{caption(2,'爪の形と長さを選びます','「全指」のときは5本まとめて変わります');await frame(10);await tap(kid('shapes',7));await tap(kid('shapes',5));await slide('len',12)
  caption(3,'「色」でベースの色を選びます','丸い色を押すだけで変わります');await tab(1);await tap(kid('colors',7));await tap(kid('colors',1),10)},
 async()=>{caption(4,'「描く」で1本ずつ絵を描きます','指の少し上に筆が当たります');await tab(2);await finger(3);await tap(kid('tools',2));await tap(kid('inks',1),2)
  for(let k=0;k<5;k++){const a=k*Math.PI*2/5-1.57;await stroke([[.5+.16*Math.cos(a),.42+.1*Math.sin(a)]],2)}
  await tap(kid('inks',3),2);await stroke([[.5,.42]],2);await tap(kid('tools',1),2);await stroke([[.5,.56],[.46,.66],[.52,.76],[.5,.86]],14)},
 async()=>{caption(5,'間違えたら「戻す」','隣の矢印で、もう一度出せます');await tap('#undo',9);await tap('#redo',9)
  caption(6,'左下の「閉じる」で爪を大きく','色と筆は残るので、続けて描けます');await tap('#panelToggle',14);await tap(kid('inks',1),2);await tap(kid('tools',2),2);for(const v of [.72,.84])await stroke([[v<.8?.3:.7,v]],2);await tap('#rotate');await look([.75,.55],18);await tap('#work');await tap('#panelToggle',10)},
 async()=>{caption(7,'「写す」でほかの指にも同じ絵を','写したい指を選びます');await tap('#openCopy');await tap(q('.copyQuick').children[0]);await tap('#copyGo',0);await until(()=>!$('copyDlg').open,'写す');await frame(26)},
 async()=>{caption(8,'「撮影」でポーズを選びます','「写真を保存」で画像として残せます');await tap('#openShoot',0);await photo();await photo(2);await photo(1);await photo(0)
  const r=$('saveShot').getBoundingClientRect();await glide(r.left+r.width/2,r.top+r.height/2);await frame(16);await tap('#endShoot')},
 async()=>{caption(9,'作品は自動で保存されます','トップから、続き作りも写真もできます');await tap('#back');await until(()=>q('.work img'),'一覧');await reveal(q('.work'));
  const w=app.contentWindow,y=q('.work').getBoundingClientRect().bottom-700;for(let i=1;i<=10;i++){w.scrollTo(0,Math.max(0,y*ease(i/10)));await frame()}
  await frame(30);await tap('.workPhoto',0);await photo();await finale('さあ、作りましょう','「作る」を押すと始まります',50)}
]
const daisy=async(u,v,r)=>{await tap(kid('inks',1),1);for(let k=0;k<5;k++){const a=k*Math.PI*2/5-1.57;await stroke([[u+r*Math.cos(a),v+r*.62*Math.sin(a)]],1)}await tap(kid('inks',3),1);await stroke([[u,v]],1)}
const films={guide,technique:[
 async()=>{caption('','テクニック','');await openStudio();await opening('10本、ぜんぶ違うネイル','10の機能を1本ずつ使って仕上げます',40);await enter()
  caption('','土台をそろえます','アーモンド形、12 mm。両手に写します');await tap(kid('shapes',5));await slide('len',12);await tap(kid('fingers',2));await tap('#openCopy');await tap(q('.copyQuick').children[1]);await tap('#copyGo',0);await until(()=>!$('copyDlg').open,'写す');await frame(12)},
 async()=>{caption(1,'ぼかし筆とラメ筆','先端に、色をやわらかく重ねます');await finger(1);await base(0);await tab(2);await tap(kid('tools',3));await tap(kid('inks',4),2);await slide('width',5,8)
  for(const v of [.06,.14,.22])await stroke([[.08,v],[.5,v-.02],[.92,v]],9)
  set('text','先端にラメを集めます');await tap(kid('tools',4));await tap(kid('inks',3),2);await slide('width',4.5,6)
  for(const v of [.05,.12,.2,.3])await stroke([[.1,v],[.9,v]],7)
  await tap('#rotate');await look()},
 async()=>{caption(2,'磁石で光を集める','磁石を動かした所に、光の帯が出ます');await tab(1);await finger(2);await tap(kid('colors',7));await tab(3);await technique(27,{say:{2:'ライトで固めて、光の帯を止めます'}})},
 async()=>{caption(3,'二色の平筆','1回の筆運びで、濃淡のある花びらに');await tab(1);await finger(3);await tap(kid('colors',3));await tab(3);await technique(19,{speed:1.2,first:async()=>colour('aSecond','#e58aa5')})},
 async()=>{caption(4,'立体パーツ','石とパールを、好きな場所と大きさで置きます');await tab(1);await finger(4);await tap(kid('colors',0));await tab(5)
  await tap(kid('jTypes',4));await tap(kid('jPalette',4),2);await slide('jSize',4.2,7);await stroke([[.5,.56]],1)
  await tap(kid('jTypes',0));await slide('jSize',1.5,6)
  for(const [u,v] of [[.27,.72],[.4,.79],[.6,.79],[.73,.72]])await stroke([[u,v]],1)
  await tap(kid('jTypes',9));await slide('jSize',2.2,5);await stroke([[.5,.28]],1);await frame(8)},
 async()=>{caption(5,'ミラー粉','粉をこすって、鏡のような金属の光にします');await tab(1);await finger(5);await tap(kid('colors',7));await tab(3);await technique(30,{say:{3:'余分な粉を払って、もう一度固めます'}})},
 async()=>{caption(6,'色を作って、マットにする','色番号から、好きな色を作れます');await tap(kid('lr',1),0);await until(()=>$('load').hidden,'左手');await frame(5);await tab(1);await finger(1);await tap('#mixBase')
  const code=$('code'),r=code.getBoundingClientRect();await glide(r.left+30,r.top+15);for(let i=1;i<=7;i++){code.value='#8f6a86'.slice(0,i);await frame(2)}code.dispatchEvent(new Event('input',{bubbles:true}));code.dispatchEvent(new Event('change',{bubbles:true}));await frame(6)
  await tap('#applyMix');await tap(kid('surface',1),8)
  set('text','スタンプで、細かい柄を一度に写します');await tab(3);await technique(33)},
 async()=>{caption(7,'ヤスリとフレンチ','四角い先端の両角を、ヤスリで落とします');await tab(0);await finger(2);await tap(kid('shapes',0));await tab(1);await tap(kid('colors',0));await tab(2);await tap('#file')
  await pick('grit','.095');await scrub(1);await scrub(0)
  await frame(5);set('text','先端だけを白く塗り分けます');await tab(3);await technique(1)},
 async()=>{caption(8,'細筆とドット','手描きの花と、金のつる');await tab(1);await finger(3);await tap(kid('colors',2));await tab(2);await tap(kid('tools',1));await tap(kid('inks',3),2)
  await stroke([[.24,.2],[.42,.34],[.36,.5],[.6,.62],[.62,.78]],16);await stroke([[.42,.34],[.62,.3]],6);await stroke([[.4,.52],[.22,.6]],6)
  await tap(kid('tools',2));await slide('width',1.1,5);await daisy(.66,.26,.12);await daisy(.34,.5,.13);await daisy(.64,.72,.11);await frame(8)},
 async()=>{caption(9,'水転写シール','切って、水に浸して、台紙からすべらせます');await tab(1);await finger(4);await tap(kid('colors',7));await tab(4)
  set('text','ここでは「手順どおり」で貼ります');await tap(kid('sealWay',1),14);set('text','切って、水に浸して、台紙からすべらせます');const t=$('sealTray')
  await drag(t,[.18,.5],[.84,.5]);await drag(t,[.27,.5],[.27,.5],1,20);await drag(t,[.27,.5],[.83,.5])
  set('text','置いて、水気を取り、端まで密着させます');await stroke([[.5,.46]],2);await tap('#sealNext')
  const x=.5,y=.46;await stroke([[x-.147,y+.028],[x+.02,y-.077],[x+.145,y+.043]],12);await stroke([[x,y],[x+.1862,y]],7);await stroke([[x,y],[x-.1862,y]],7)
  const loop=[[x,y],...Array.from({length:13},(_,n)=>[x+.22785*Math.cos(n*Math.PI/6),y+.1302*Math.sin(n*Math.PI/6)])]
  set('text','透明な層を2回重ねて守ります');await stroke(loop,14);await stroke(loop,12);await tap('#sealNext',8);await look()},
 async()=>{caption(10,'かすれ筆','縦と横の線を重ねて、布の織り目に');await tab(1);await finger(5);await tap(kid('colors',1));await tab(3);await technique(16,{speed:.6})},
 async()=>{caption('','10本そろいました','手全体で見てから、撮影します');await tab(0);await frame(14);await tap(kid('lr',0),0);await until(()=>$('load').hidden,'右手');await frame(18)
  await tap('#openShoot',0);await photo();caption('','ポーズを選びます','光と背景も変えられます');await photo(3);await photo(2);await tap(kid('tones',1),0);await photo(6)},
 async()=>{await finale('10本、完成','どの技も「作る」の中で使えます',100)}
]}
window.play=async(name,from,to)=>{
 const scenes=films[name]
 for(const [k,scene] of scenes.entries()){
  if(k>=to)return
  recording=k>=from
  document.getElementById('bar').style.width=100*(k+1)/scenes.length+'%'
  await scene()
 }
}
window.scenes=Object.fromEntries(Object.entries(films).map(([k,v])=>[k,v.length]))
