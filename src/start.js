import {makeRenderer} from './cpu.js';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {forms,en,names,surface,shape} from './forms.mjs';
const $=id=>document.getElementById(id), buttons=id=>[...$(id).children], V=(...x)=>new T.Vector3(...x);
const on=(id,k)=>buttons(id).forEach((b,i)=>{b.classList.toggle('on',i===k);b.setAttribute('aria-pressed',i===k)});
const click=(id,f)=>buttons(id).forEach((b,i)=>b.onclick=()=>f(i,b));
const list=(id,items,f)=>{$(id).replaceChildren(...items.map(t=>{let b=document.createElement('button');b.textContent=t;return b}));click(id,f)};
const paths={book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',fit:'M3 9V4H8M16 4H21V9M21 15V20H16M8 20H3V15',reset:'M3 4V10H9M3.5 10A9 9 0 1 1 5 18',mesh:'M12 2L22 8V17L12 22L2 17V8ZM12 2V22M2 8L12 14L22 8M2 17L12 14L22 17M2 8L8 5L12 14L16 5L22 8',hand:'M7 13V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v7-4a1.6 1.6 0 0 1 3.2 0v7q0 7-7 7q-4 0-7-4l-3-5q-1-4 2-2l2.2 2',play:'M7 4L20 12L7 20Z',pause:'M8 5V19M16 5V19'};
const icon=n=>'<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+paths[n]+'"/></svg>';
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const colors=['#e8b7ab','#cf8691','#a93558','#8b1636','#c23731','#a38ab6','#547270','#372d40'],labels=['シェルピンク','ダスティローズ','ラズベリー','ボルドー','ポピー','ライラック','ユーカリ','プラム'];
const fresh=()=>Array.from({length:5},()=>({j:5,E:7,col:2,art:0,cap:true}));
let side='R',mode=0,id=1,all=true,sel={R:fresh(),L:fresh()},wire=false,bend=0,want=0,view=0,zoom=1,playing=false,clock=0,demo=0,stamp=0,render=true,object,solo,brush,pen,canvas,ctx,texture,working,lastStep=-1,book,category=0;
const hands={},current=()=>sel[side][id],getHand=()=>hands[side],stage=$('viewport');
let scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,6),renderer=makeRenderer();
stage.append(renderer.domElement);camera.position.z=2;renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const light=new T.DirectionalLight(0xfff5ef,1.62);light.position.set(-3,4,6);scene.add(light,new T.HemisphereLight(0xfffaff,0xffdad4,1.48));
const fill=new T.DirectionalLight(0xffebe7,.84);fill.position.set(4,1,-3);scene.add(fill);
if(renderer.isWebGLRenderer){const env=new T.PMREMGenerator(renderer),room=new RoomEnvironment();scene.environment=env.fromScene(room,.028).texture;scene.environmentIntensity=.52;room.dispose();env.dispose();}
let pivot=new T.Group(),space=new T.Group();scene.add(pivot);pivot.add(space);
const loader=new GLTFLoader(),cache={};
async function load(s){
 if(!cache[s])cache[s]=Promise.all([loader.loadAsync('./Salon_'+s+'.glb'),fetch('./'+s+'.json').then(r=>r.json())]).then(([model,spec])=>{
 let root=model.scene,skin=root.getObjectByName(s+'_Skin'),nails=spec.map(p=>root.getObjectByName(s+'_Nail_'+p.name));
 let mixer=new T.AnimationMixer(root),act=mixer.clipAction(model.animations[0]);act.play();
 skin.material.roughness=.71;skin.material.color.setRGB(1,.94,.95);skin.material.envMapIntensity=.37;
 let h=hands[s]={root,skin,nails,spec,mixer,caps:[],s};space.add(root);root.visible=false;
 nails.forEach((n,i)=>{n.userData.f=i;n.material.roughness=.33;addWire(n);updateCap(h,i)});
 addWire(skin);return h})
 return cache[s]
}
function addWire(n){
 let m=new T.MeshBasicMaterial({wireframe:true,transparent:true,opacity:n.isSkinnedMesh?.21:.44,color:0x472039,depthWrite:false});
 let w=n.isSkinnedMesh?new T.SkinnedMesh(n.geometry,m):new T.Mesh(n.geometry,m);
 if(n.isSkinnedMesh){w.bind(n.skeleton,n.bindMatrix);w.frustumCulled=false}
 w.userData.w=true;w.visible=wire;w.renderOrder=3;n.add(w);
}
function dispose(obj){
 if(!obj)return;obj.removeFromParent();obj.traverse(n=>{if(n.geometry&&!n.userData.w)n.geometry.dispose();if(n.material){n.material.map?.dispose();n.material.dispose()}})
}
function drawFlower(c,x,y,r,color,count=6,center=true){
 c.fillStyle=color;
 for(let i=0;i<count;i++){let a=i*2*Math.PI/6;c.beginPath();c.ellipse(x+Math.cos(a)*r*.58,y+Math.sin(a)*r*.58,r*.52,r*.285,a,0,Math.PI*2);c.fill()}
 if(center){c.fillStyle='#dfaa52';c.beginPath();c.arc(x,y,r*.31,0,Math.PI*2);c.fill()}
}
function french(c,t=1){
 c.fillStyle='#fff8ed';c.beginPath();c.moveTo(0,0);c.lineTo(0,170);c.quadraticCurveTo(256,13,512,170);c.lineTo(512,0);c.closePath();c.save();c.clip();c.fillRect(0,0,t*512,230);c.restore()
}
function polish(s,an=false){
 let a=document.createElement('canvas');a.width=512;a.height=896;let c=a.getContext('2d');c.fillStyle=colors[s.col];c.fillRect(0,0,512,896)
 if(s.art===1)french(c)
 if(s.art===2){const grad=c.createLinearGradient(0,0,0,896);grad.addColorStop(.04,colors[s.col]);grad.addColorStop(.91,'#f9d1c7');c.fillStyle=grad;c.fillRect(0,0,512,896)}
 if(s.art===3){drawFlower(c,163,300,103,'#fff5db');drawFlower(c,382,532,74,'#fff4e8');drawFlower(c,185,680,45,'#ffdabf')}
 const tx=new T.CanvasTexture(a);tx.colorSpace=T.SRGBColorSpace;tx.flipY=false;
 if(an){canvas=a;ctx=c;texture=tx;tx.generateMipmaps=false;tx.minFilter=T.LinearFilter}
 return tx
}
function cap(p,s,an=false){
 let {v,f,uv,c}=shape(p,s.cap?s.j:2,s.cap?s.E:.6,s.cap),g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.scale(.001,.001,.001);g.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2));g.setIndex(f.flat());g.computeVertexNormals();
 if(!s.cap)g.setAttribute('color',new T.Float32BufferAttribute(c.flat(),3))
 let mat=new T.MeshPhysicalMaterial({roughness:.265,clearcoat:.70,clearcoatRoughness:.15,envMapIntensity:1.08,vertexColors:!s.cap,map:s.cap?polish(s,an):null});
 const n=new T.Mesh(g,mat);addWire(n);return n;
}
function updateCap(h,i){
 dispose(h.caps[i]);let s=sel[h.s][i];if(!s.cap){h.caps[i]=null;return}
 let n=cap(h.spec[i],s);h.nails[i].add(n);n.userData.f=i;h.caps[i]=n;
}
// At close range show the selected finger without the neighbours blocking a side view.
function detail(h,active){
 const o=h.skin;
 h.nails.forEach((n,i)=>n.visible=!active||i===id);
 if(!h.baseGeom){h.baseGeom=o.geometry;h.parts=[]}
 if(active&&!h.parts[id]){
   const g=h.baseGeom,part=g.clone(),indices=[],js=g.attributes.skinIndex,k=h.spec[id].k;
   const src=g.index.array;
   for(let j=0;j<src.length;j+=3){
     let ok=true;for(let i=0;i<3;i++){
       let val=js.getX(src[j+i]);if(val<k-2||val>k)ok=false
     }
     if(ok)indices.push(src[j],src[j+1],src[j+2])
   }
   part.setIndex(indices);h.parts[id]=part
 }
 o.geometry=active?h.parts[id]:h.baseGeom;o.children.forEach(c=>{if(c.userData.w)c.geometry=o.geometry})
}
let timer;
function note(t){$('loadernote').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('loadernote').textContent='',2100)}
function size(){
 let w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 let aspect=w/h;renderer.setSize(w,h,false);
 let d=(mode===0&&view!==4?Math.max(.226,.16/aspect):mode===2?.041:(mode===1?.038:.035))/zoom;
 camera.left=-d*aspect/2;camera.right=-camera.left;camera.top=d*.5;camera.bottom=-camera.top;camera.updateProjectionMatrix();render=true
}
new ResizeObserver(size).observe(stage);
function aim(v=0,reset=true){
 view=v;if(reset)zoom=1;
 let h=getHand();if(!h)return;detail(h,mode===2||(mode===0&&v===4));let p=h.spec[id],q=new T.Quaternion(),o=V(),r=side==='R'?1:-1;
 if(mode===0&&v!==4)o.set(-.010*r,.083,-.005);
 else{
   if(mode!==1){q.fromArray(p.q);o.fromArray(p.o).multiplyScalar(.001)}
   let ext=mode===2?(demo===0?3:0):current().cap?current().E:0;
   o.add(V(0,(p.L*.5+ext*.5)*.001,-.0017).applyQuaternion(q))
 }
 space.quaternion.copy(q.invert());space.position.copy(o).negate().applyQuaternion(q);
 const angles=mode===0?[[0,0,0],[0,Math.PI,0],[0,r*1.47,0],[-1.38,0,0],[.05,-.16,0]]:[[0,0,0],[0,1.47,0],[-1.51,0,0],[0,Math.PI,0]];
 pivot.rotation.set(...angles[v]);on('viewbar',v);size();
}
function sync(){
 let a=current(),h=getHand();if(!h)return;
 on('lr',side==='R'?0:1);on('modes',mode);on('wear',+a.cap);on('finishes',a.art);on('colors',a.col);on('shapes',a.j);
 $('lr').style.visibility=mode===1?'hidden':'visible';$('wire').classList.toggle('on',wire);$('wire').setAttribute('aria-pressed',wire);
 $('pose').hidden=mode!==0;$('style').hidden=mode===2;$('lesson').hidden=mode!==2;
 $('config').hidden=$('paint').hidden=!a.cap;
 $('len').value=a.E;$('desc').textContent=forms[a.j];$('cname').textContent=labels[a.col];$('mm').textContent=a.E+' mm';
 $('title').textContent=['ネイルデザイン','爪の立体見本','施術デモ'][mode];
 let p=h.spec[id];$('note').textContent=mode===1?names[id]+'の自爪幅 '+p.W+' mm ・ 横断面の半径 '+p.R+' mm。ドラッグで裏側まで確認できます。':(all?'5本をまとめて変更します。指を選ぶと1本ずつ変えられます。':names[id]+'だけを変更します。爪をタップすると、その指に切り替わります。')+' ドラッグで回転、ピンチで拡大できます。';
 let whole=mode===0;
 list('fingers',whole?['全指',...names]:names,k=>{all=whole&&k===0;if(!all)id=k-Number(whole);show(false)});
 on('fingers',whole?(all?0:id+1):id);
 $('pose').innerHTML=icon('hand')+(want?'指を伸ばす':'指を曲げる');$('pose').classList.toggle('on',!!want)
 list('viewbar',whole?['手の甲','手のひら','側面','先端','爪拡大']:['正面','側面','先端','裏側'],v=>{if(v===4&&(want||bend)){bend=want=0;h.mixer.setTime(0);sync()}aim(v)})
 on('viewbar',view);render=true
}
function cleanDemo(){
 playing=false;dispose(working);working=null;dispose(brush);brush=null;dispose(pen);pen=null;texture=null
}
function show(reset=true){
 let h=getHand();if(!h)return;
 cleanDemo();dispose(solo);solo=null;
 Object.values(hands).forEach(a=>{a.root.visible=(a===h&&mode!==1);a.caps.forEach(n=>{if(n)n.visible=true})});
 if(mode!==0){bend=want=0;h.mixer.setTime(0);all=false}
 if(mode===1){solo=cap(h.spec[id],current());space.add(solo)}
 if(mode===2)startLesson();
 if(reset)view=0;sync();aim(view,reset);if(mode===2&&reset)pivot.rotation.set(.14,demo===0?-.62:-.28,.06);
}
let seq=0;
async function changeSide(s){
 let my=++seq;$('load').hidden=false;
 try{await load(s);if(my!==seq)return;side=s;$('load').hidden=true;show()}
 catch(error){console.error(error);$('load').textContent='読み込めませんでした。再読み込みしてください。'}
}
function update(ch){
 const h=getHand();if(!h)return;
 for(let k=0;k<5;k++)if((all&&mode===0)||id===k){Object.assign(sel[side][k],ch);updateCap(h,k)}
 if(mode===1){dispose(solo);solo=cap(h.spec[id],current());space.add(solo);let r=pivot.quaternion.clone();aim(view,false);pivot.quaternion.copy(r)}
 sync()
}
click('modes',i=>{mode=i;show();document.querySelector('aside').scrollTop=0});
click('lr',k=>{bend=want=0;Object.values(hands).forEach(h=>h.mixer.setTime(0));changeSide(k?'L':'R')});click('wear',i=>update({cap:!!i}));click('finishes',art=>update({art}));
$('len').oninput=e=>update({E:+e.target.value});
list('colors',labels,col=>update({col}));buttons('colors').forEach((b,i)=>{b.setAttribute('aria-label',labels[i]);b.textContent='';b.style.background=colors[i]})
list('shapes',forms,j=>update({j}));buttons('shapes').forEach((b,j)=>{
 let points=[],p={L:12,W:10.25,R:7.65};
 for(let i=0;i<=40;i++)points.push(surface(p,j,11,-1,i/40));
 for(let i=0;i<=40;i++)points.push(surface(p,j,11,i/20-1,1));
 for(let i=40;i>=0;i--)points.push(surface(p,j,11,1,i/40));
 for(let i=40;i>=0;i--)points.push(surface(p,j,11,i/20-1,0));
 let coords=points.map(([x,y])=>(x*1.3+10).toFixed(2)+','+(25-y).toFixed(2)).join(' ');
 b.innerHTML='<svg viewBox="0 0 20 27"><defs><linearGradient id="g'+j+'"><stop stop-color="#c47480"/><stop offset=".29" stop-color="#f9cdd0"/><stop offset=".63" stop-color="#dfa4aa"/><stop offset="1" stop-color="#bf7886"/></linearGradient></defs><polygon points="'+coords+'" fill="url(#g'+j+')" stroke="#ad6775" stroke-width=".45"/></svg><span>'+['スクエア','角丸スクエア','ラウンド','オーバル','ポイント','アーモンド','スティレット','コフィン','リップ形','フレア'][j]+'</span>';b.setAttribute('aria-label',forms[j]);b.title=forms[j]
});
$('wire').onclick=()=>{wire=!wire;scene.traverse(n=>{if(n.userData.w)n.visible=wire});sync()};
$('pose').onclick=()=>{if(view===4)aim();want=want?0:1;sync()};
$('reset').onclick=()=>{wire=false;mode=view=bend=want=demo=0;id=1;all=true;sel={R:fresh(),L:fresh()};Object.values(hands).forEach(h=>{h.mixer.setTime(0);h.nails.forEach((n,i)=>updateCap(h,i));h.root.traverse(n=>{if(n.userData.w)n.visible=false})});changeSide('R')};
$('center').onclick=()=>aim();function mag(f){zoom=T.MathUtils.clamp(zoom*f,.51,6);size()}
$('zplus').onclick=()=>mag(1.24);$('zminus').onclick=()=>mag(1/1.24);
const pts=new Map();let down,prev=0;
function distance(){const [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)}
stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);down=pts.size===1?e:null;if(pts.size===2)prev=distance()}
stage.onpointermove=e=>{
 let a=pts.get(e.pointerId);if(!a)return;pts.set(e.pointerId,e);
 if(pts.size===2){let d=distance();if(prev>0)mag(d/prev);prev=d;return}
 if(pts.size!==1)return;
 let dx=e.x-a.x,dy=e.y-a.y;if(down&&Math.hypot(e.x-down.x,e.y-down.y)>4)down=null;
 pivot.quaternion.premultiply(new T.Quaternion().setFromEuler(new T.Euler(dy*.009,dx*.009,0))).normalize();on('viewbar',-1);render=true
}
document.addEventListener('visibilitychange',()=>{stamp=performance.now();render=true});
renderer.domElement.addEventListener('webglcontextrestored',()=>{render=true});
stage.onpointercancel=e=>{pts.delete(e.pointerId);down=null};
stage.onpointerup=e=>{
 pts.delete(e.pointerId);
 if(down&&mode===0&&getHand()){
  let b=stage.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.x-b.left)/b.width*2-1,1-(e.y-b.top)/b.height*2),camera);
  let hit=ray.intersectObjects([...getHand().nails,...getHand().caps.filter(Boolean)],false)[0];
  if(hit&&hit.object.parent.visible&&hit.object.visible){id=hit.object.userData.f;all=false;sync();note(names[id]+'を選択')}
 }down=null
}
stage.addEventListener('wheel',e=>{e.preventDefault();mag(Math.exp(-e.deltaY*.0016))},{passive:false})
const lessons=[
 ['チップ装着',9,['幅を合わせる','根元を合わせる','先端を下ろす','確認'],['付け爪を浮かせて、自爪の両端と幅を見比べます。','チップの中心を指の向きにそろえ、根元に近づけます。','根元を支点に傾きを戻します。側面に切り替えると隙間が見えます。','両端や先端の位置を確認します。自爪に戻すには手のモデルで「自爪」を選びます。']],
 ['ワンカラー',12,['中央','左側','右側','確認'],['平筆を根元寄りに置き、毛先を少し広げて中央を先端まで塗ります。','筆を持ち上げて戻し、中央と少し重なるように左側を塗ります。','爪の丸みに筆の面を合わせ、右側を先端まで塗ります。','側面からも見て塗り残しを確認します。ここでは塗布動作だけを示します。']],
 ['フレンチ',9,['左の端','中央','右の端','確認'],['細筆で先端の左から、白い縁を描き始めます。','中央で白い部分が細くなるよう弧を描きます。','反対側へつなげて先端を白く仕上げます。','指の中心に対して左右の高さと境目を確認します。']],
 ['フラワー',11,['前半の花びら','後半の花びら','花の中心','確認'],['先が丸い道具を下ろし、小さな点を短く引いて花びらにします。','中心を囲むように手を移し、残りの花びらを描きます。','金色の点を中心に置き、まっすぐ持ち上げます。','上から花びらの間隔と中心の位置を確認します。']]
];
function applicator(type){
 let g=new T.Group();g.scale.setScalar(.001);
 function add(geo,color,y,metal=.08,x=1,z=1){
 let m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.28,metalness:metal}));
 m.position.y=y;m.scale.set(x,1,z);g.add(m);return m}
 if(type===3){
  add(new T.SphereGeometry(.67,24,16),'#e8c290',.66,.62);
  add(new T.CylinderGeometry(1.1,.32,8,22),'#d9ad86',5,.77)
 }else{
  let rad=type===2?.57:1.38;
  let br=add(new T.CylinderGeometry(.74,rad,6.5,32),type===2?'#f9ece5':colors[current().col],3.28,.04,1.24,.34);
  g.userData.bristles=br;
  for(let i=-4;i<=4;i++){let fiber=add(new T.CylinderGeometry(.045,.03,5.7,6),type===2?'#ffe8db':'#572734',3.26,.03);fiber.position.x=i*rad*.19;fiber.position.z=.36;fiber.rotation.z=i*.014}
  add(new T.CylinderGeometry(1.24,1,4,24),'#e2b088',8.3,.78)
 }
 add(new T.CylinderGeometry(1.7,1.25,30,32),'#381d30',24.4,.1)
 add(new T.CylinderGeometry(1.4,1.39,.65,32),'#edc887',11.33,.73)
 return g
}
function controls(){
 $('play').innerHTML=icon(playing?'pause':clock>=1?'reset':'play');$('play').setAttribute('aria-label',playing?'一時停止':clock>=1?'もう一度再生':'再生')
}
function startLesson(){
 let h=getHand(),p=h.spec[id];let s={...current(),cap:true};
 if(demo){s.j=3;s.E=4;s.art=0}
 h.caps.forEach(n=>{if(n)n.visible=false});
 working=cap(p,s,!!demo);working.userData.moving=true;h.nails[id].add(working);if(demo){brush=applicator(demo);brush.userData.moving=true;h.nails[id].add(brush)}
 clock=0;stamp=performance.now();playing=true;lastStep=-1;controls();on('demos',demo);
 list('steps',lessons[demo][2],i=>{clock=i/4;playing=false;step();controls()});step()
}
const limit=t=>Math.max(0,Math.min(1,t)),ease=t=>(t=limit(t),t*t*(3-2*t));
function step(){
 if(!working)return;let h=getHand(),p=h.spec[id],t=clock*4,k=Math.min(3,Math.floor(t)),u=t-k;
 if(lastStep!==k){$('step').textContent=lessons[demo][2][k];$('hint').textContent=lessons[demo][3][k];on('steps',k);lastStep=k}
 $('time').textContent=(clock*lessons[demo][1]).toFixed(1)+' / '+lessons[demo][1]+' 秒';$('progress').value=clock*1000;
 if(!demo){
   working.position.set(.005*(1-ease(t)),.001*(1-ease(t)),.005*(1-ease(t-1)));
   working.rotation.set(.35*(1-ease(t-2)),0,.22*(1-ease(t)));
 }else{
   let x=0,y=.5,lift=0,ink=colors[current().col];brush.visible=t<3;
   ctx.fillStyle=demo===1?'#edc1b7':ink;ctx.fillRect(0,0,512,896);
   if(demo===1){
    let fx=[0,-.63,.63],q=ease((u-.15)/.69);x=fx[Math.min(2,k)];y=.028+.96*q;
    lift=2.8*(1-ease(u/.15)+ease((u-.84)/.16));
    ctx.fillStyle=ink;
    for(let a=0;a<3;a++){
     let z=limit(t-a);let start=(1-(.028+.96*ease((z-.15)/.69)))*896;
     if(z>.145)ctx.fillRect((fx[a]+1)*256-99,start-15,198,910-start)
    }
    brush.userData.bristles.scale.x=1.05+.4*(1-lift/2.8);
   }else if(demo===2){
    const q=limit(t/3);x=q*2-1;y=1-(170-314*q*(1-q))/896;french(ctx,q);lift=.9*(1-ease(t*6)+ease((t-2.9)*10));
   }else{
    let no=Math.min(5,Math.floor(t*3)),a=no*Math.PI/3,part=t<2?t*3-no:t-2;
    let radius=t<2?(.87-.52*ease((part-.3)/.36))*117:0;
    x=radius*Math.cos(a)/256;y=1-(416+radius*Math.sin(a))/896;
    lift=2.25*(1-ease(part/.27)+ease((part-.68)/.32));
    drawFlower(ctx,256,416,117,'#fff7e4',t>=2?6:no+Number(part>.46),t>2.34);
   }
   let pos=surface(p,3,4,x,y,true);
   brush.position.set(pos[0]*.001,pos[1]*.001,(pos[2]+.45+lift)*.001);
   brush.rotation.set(demo===3?1.05:.65,x*.35,demo===2?-.78:-.28,'ZXY');texture.needsUpdate=true;
 }
 render=true
}
list('demos',lessons.map(x=>x[0]),d=>{demo=d;show()});
$('play').onclick=()=>{if(clock>=1)clock=0;playing=!playing;controls()};
$('restart').onclick=()=>{clock=0;playing=true;controls();step()};
$('progress').oninput=e=>{clock=+e.target.value/1000;playing=false;controls();step()};
function run(now){
 const dt=Math.min(.27,(now-stamp)/1000);stamp=now;
 if(mode===2&&playing&&working&&!$('book').open){clock=Math.min(1,clock+dt/lessons[demo][1]);step();if(clock===1){playing=false;controls()}}
 if(mode===0&&getHand()&&bend!==want){bend+=Math.sign(want-bend)*Math.min(Math.abs(want-bend),dt*1.25);getHand().mixer.setTime(bend*1.11);render=true}
 if(render){renderer.render(scene,camera);render=false}
 requestAnimationFrame(run)
}
changeSide('R');requestAnimationFrame(run)
const normstr=t=>t.normalize('NFKC').toLowerCase().replaceAll(/\s/g,'');
const tag=(t,value)=>{let a=document.createElement(t);a.textContent=value;return a}
function find(){
 if(!book)return;
 const x=book[category],needle=normstr($('search').value),out=$('items');
 let subset=x.rows.filter(row=>normstr(row.join(' ')).includes(needle));out.replaceChildren(tag('p',subset.length+'件'));
 subset.forEach(r=>{let d=document.createElement('details'),h=tag('summary',r[1]);h.append(tag('small',r[0]));d.append(h);
 r.slice(2,-1).forEach((item,i)=>{let a=tag('p',item);a.prepend(tag('b',x.labels[i]));d.append(a)});
 for(let key of r.at(-1).split(/\s+/)){let s=x.sources.find(el=>el[0]===key);if(s){let link=tag('a',key+'　'+s[1]+' ／ '+s[2]);link.href=s[3];link.target='_blank';link.rel='noopener noreferrer';d.append(link)}}
 out.append(d)});$('book').scrollTop=0;
}
$('search').oninput=find;
click('filters',i=>{category=i;on('filters',i);find()});
$('openbook').onclick=async()=>{$('book').showModal();if(!book){try{book=await fetch('./book.json').then(r=>r.json());find()}catch{$('items').textContent='資料を読み込めませんでした。'}}}
$('close').onclick=()=>$('book').close()
