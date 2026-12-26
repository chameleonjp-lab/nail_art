import {pigment,mix,search,error,robust} from './pigment.mjs'
import {surface} from './forms.mjs'
const $=id=>document.getElementById(id),clamp=n=>Math.min(255,Math.max(0,Math.round(n)))
const hex=a=>'#'+a.map(n=>clamp(n).toString(16).padStart(2,'0')).join('')
const rgb=c=>c.match(/../g) && c.slice(1).match(/../g).map(x=>parseInt(x,16))
const palette=['#ffffff','#f9ece4','#ebc3ad','#ca9880','#956a54','#624135','#402532','#18121e','#000000','#fcdce3','#d78d91','#a93558']
for(let h of [354,13,32,49,85,142,171,198,220,257,287,326]){
 for(let [s,l] of [[.65,.91],[.52,.78],[.37,.62],[.73,.64],[.85,.49],[.62,.37],[.46,.22]]){
 let f=n=>{let k=(n+h/30)%12;return 255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))}
 palette.push(hex([f(0),f(8),f(4)]))
 }}
export const swatches=palette.map(c=>pigment(rgb(c)))
export function closest(c){
 let [i,j,t]=search(swatches,rgb(c))
 return [palette[i],palette[j],t]
}
export function mixer(open,apply){
 const dlg=$('mix');dlg.onclose=()=>$('removePhoto').click()
 let inp=0,original,model,style,result,target,revision=0
 function sample(el,col){
  let c=el.getContext('2d'),p=model,s=style,j=s.j,E=s.E
  c.clearRect(0,0,180,220);c.save();c.translate(90,208);let scale=Math.min(12,192/(p.L+E));c.scale(scale,-scale)
  c.beginPath();let point=(x,y)=>{let [u,v]=surface(p,j,E,x,y);c.lineTo(u,v)}
  for(let k=0;k<=80;k++)point(-1,k/80)
  for(let k=0;k<=80;k++)point(k/40-1,1)
  for(let k=80;k>=0;k--)point(1,k/80)
  for(let k=80;k>=0;k--)point(k/40-1,0)
  c.closePath();c.shadowColor='#45132938';c.shadowBlur=8;c.shadowOffsetY=5;c.fillStyle=col;c.fill();c.shadowColor='transparent'
  let grad=c.createLinearGradient(-p.W*.53,0,p.W*.55,1)
  ;['#2b0a2055','#ffffff00','#ffffff25','#ffffff00','#30071726','#370b2755'].forEach((v,i)=>grad.addColorStop([0,.13,.3,.5,.86,1][i],v))
  c.fillStyle=grad;c.fill();c.clip();c.fillStyle='#ffffff96';c.beginPath();c.ellipse(-p.W*.27,(p.L+E)*.54,.26,(p.L+E)*.27,-.045,0,Math.PI*2);c.fill();c.restore()
 }
 const a=$('aMix'),b=$('bMix'),t=$('ratio')
 function paint(){
  result=hex(mix(pigment(rgb(a.value)),pigment(rgb(b.value)),t.value/100))
  $('mixFormula').textContent=a.value+' × '+(100-t.value)+'%  ＋  '+b.value+' × '+t.value+'%'
  $('diff').textContent='目標との色差（目安） '+(Math.sqrt(error(rgb(result),rgb(target)))/3).toFixed(1)+' / 255'
  $('newHex').textContent=result;sample($('after'),result)
  $('pickA').classList.toggle('on',!inp);$('pickB').classList.toggle('on',!!inp)
  for(let btn of $('tray').children)btn.classList.toggle('chosen',btn.title===(inp?b:a).value)
 }
 function goal(col){target=col;$('target').value=col;$('code').value=col;$('codeMsg').textContent=''}
 // The colour that was asked for is used as it is. Two paints only imitate it on request.
 function exact(){a.value=target;t.value=0;paint()}
 function auto(){[a.value,b.value,t.value]=closest(target);paint()}
 for(let col of palette){let btn=document.createElement('button');btn.style.background=btn.title=col;btn.setAttribute('aria-label',col);btn.onclick=()=>{(inp?b:a).value=col;paint()};$('tray').append(btn)}
 $('pickA').onclick=()=>{inp=0;paint()};$('pickB').onclick=()=>{inp=1;paint()}
 for(let el of [a,b,t])el.oninput=paint
 const read=()=>{
  const v=$('code').value.normalize('NFKC').trim().replace(/^#/,'').toLowerCase()
  return /^[a-f0-9]{6}$/.test(v)?'#'+v:/^[a-f0-9]{3}$/.test(v)?'#'+[...v].map(c=>c+c).join(''):null
 }
 // False while the typed number is not a colour yet, so nothing is applied by mistake.
 function typed(ask=true){
  const col=read()
  if(!col){$('codeMsg').textContent='色番号は、#ff66aa のように0〜9とa〜fの6文字で入れてください。';if(ask)$('code').focus();return false}
  if(col!==target){goal(col);exact()}
  return true
 }
 $('target').oninput=e=>{goal(e.target.value);exact()}
 $('code').oninput=()=>{const col=read();$('codeMsg').textContent='';if(col&&$('code').value.trim().replace('#','').length===6){goal(col);exact()}}
 $('code').onchange=()=>typed(false)
 $('auto').onclick=()=>{if(typed())auto()}
 $('exact').onclick=()=>{if(typed())exact()}
 $('cancelMix').onclick=()=>dlg.close()
 $('applyMix').onclick=()=>{if(typed()){apply(result);dlg.close()}}
 let shot=$('shot'),ctx=shot.getContext('2d',{willReadFrequently:true})
 $('photo').onchange=async e=>{
  let file=e.target.files[0];if(!file)return
  e.target.value='';shot.hidden=true;shot.width=1;++revision
  if(!/^image\/(png|jpeg|webp|avif|heic|heif|gif)$/i.test(file.type)||file.size>24000000){$('photoMsg').textContent='24MB以下の写真を選んでください';return}
  const src=URL.createObjectURL(file),img=new Image(),n=++revision
  try{img.src=src;await img.decode();if(n!==revision)return
   let scale=Math.min(1,1100/Math.max(img.width,img.height));shot.width=Math.max(1,Math.round(img.width*scale));shot.height=Math.max(1,Math.round(img.height*scale))
   ctx.drawImage(img,0,0,shot.width,shot.height);shot.hidden=false;$('photoMsg').textContent='写真をタップして目標色を選択'
  }catch{if(n===revision)$('photoMsg').textContent='この写真は読み込めませんでした'}finally{URL.revokeObjectURL(src)}
 }
 shot.onclick=e=>{
  let r=shot.getBoundingClientRect()
  if(!r.width||!r.height)return
  let pos=(v,w)=>Math.max(0,Math.min(w-1,Math.floor(v*w)))
  let x=pos((e.clientX-r.left)/r.width,shot.width),y=pos((e.clientY-r.top)/r.height,shot.height)
  let d=+$('area').value,l=Math.max(0,x-d),u=Math.max(0,y-d)
  if(ctx.getImageData(x,y,1,1).data[3]<240){$('photoMsg').textContent='透明な場所は避けてください';return}
  let hit=robust(ctx.getImageData(l,u,Math.min(shot.width,x+d+1)-l,Math.min(shot.height,y+d+1)-u).data)
  if(!hit)return
  goal(hex(hit.color));exact()
  $('photoMsg').textContent=target+(hit.noisy?' 色むらあり。反射や境界を避けてください':' を選択')
 }
 $('removePhoto').onclick=()=>{++revision;shot.hidden=true;shot.width=1;$('photoMsg').textContent='写真は端末内で処理します'}
 return ()=>{[original,model,style]=open();inp=0;a.value=original;b.value='#ffffff';t.value=0;goal(original);$('oldHex').textContent=original;sample($('before'),original);paint();dlg.showModal();dlg.scrollTop=0}
}
