import {liftFor,pointShift} from './pointing.mjs'
import {freeCoat} from './aftercare.mjs'
import {spa} from './handspa.js'
import {transfers} from './transfer.js'
import {drill,handpiece} from './drill.js'
import {atelier} from './atelier.js'
import {applyOptics, optical} from './optics.js'
import {specialTool} from './special.js'
import {contact,stamp as sweep,mapping,isFace,cutFile,fileEdge,fileContact,COUNT} from './contact.mjs'
import {instrument,mountTool,release,demoApplicator} from './instruments.js'
import {decorateNail,seat,collision} from './jewels.js'
import {rack} from './accessories.js'
import {controller} from './guided.js'
import {sculpt,radii,frenchLimit} from './treatment.mjs'
import {trim} from './file.mjs'
import {brushFilm,settle,absorb} from './gel.mjs'
import {mixer} from './mix.js';
import {makeRenderer} from './cpu.js';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {forms,en,names,surface,shape,formNotes} from './forms.mjs';
const $=id=>document.getElementById(id), buttons=id=>[...$(id).children], V=(...x)=>new T.Vector3(...x);
// Rows that move sideways on a phone keep the chosen item in sight.
const bring=b=>{
 for(let r=b.parentElement;r&&r.tagName!=='MAIN';r=r.parentElement)if(r.clientWidth&&r.scrollWidth>r.clientWidth+2){
  const a=b.getBoundingClientRect(),c=r.getBoundingClientRect()
  r.scrollLeft+=a.left<c.left+8?a.left-c.left-30:a.right>c.right-8?a.right-c.right+30:0
 }
}
const on=(id,k)=>buttons(id).forEach((b,i)=>{const was=b.classList.contains('on');b.classList.toggle('on',i===k);b.setAttribute('aria-pressed',i===k);if(i===k&&!was)bring(b)});
const click=(id,f)=>buttons(id).forEach((b,i)=>b.onclick=()=>f(i,b));
const list=(id,items,f)=>{$(id).replaceChildren(...items.map(t=>{let b=document.createElement('button');b.textContent=t;return b}));click(id,f)};
import {photoRig,showcase,thumbnail} from './showcase.js'
import {library,pack,unpack,toBlob,toCanvas,nextName} from './works.mjs'
import {sampleDesign} from './samples.js'
import {coach} from './coach.js'
import {pages} from './pages.js'
import {cloneAll,changedNails,designFor} from './designs.mjs'
import {copier} from './copy.js'
const paths={down:'M5 9L12 16L19 9',up:'M5 15L12 8L19 15',back:'M15 5L8 12L15 19',help:'M9 9.5a3 3 0 1 1 4.6 2.5Q12 13 12 14.6M12 18h.01M21.5 12a9.5 9.5 0 1 1-19 0a9.5 9.5 0 1 1 19 0',more:'M5 12h.01M12 12h.01M19 12h.01',undo:'M9 5L4 10L9 15M4 10H14a5.5 5.5 0 0 1 0 11H10',redo:'M15 5L20 10L15 15M20 10H10a5.5 5.5 0 0 0 0 11H14',eye:'M2 12Q12 2 22 12Q12 22 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',turn:'M20 5V11H14M19.5 11A8 8 0 1 0 20 14',copy:'M9 9H20V20H9ZM5 15H4V4H15V5',shape:'M7 20V10Q7 4 12 2Q17 4 17 10V20Q12 23 7 20ZM7 16Q12 13 17 16',bottle:'M9.5 2H14.5V9H9.5ZM7 21V13Q7 9 10 9H14Q17 9 17 13V21Z',brush:'M21 3L11 13M11 12Q6 12 6 16Q6 20 3 21Q11 22 13 17Q13 14 11 12',spark:'M11 4L13 11L20 13L13 15L11 22L9 15L2 13L9 11ZM19 2V7M16.5 4.5H21.5',sticker:'M4 4H20V13L13 20H4ZM20 13H13V20',gem:'M6 4H18L22 10L12 21L2 10ZM2 10H22M6 4L9 10L12 21L15 10L18 4',camera:'M3 7H7L9 4H15L17 7H21V20H3ZM16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0',book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',fit:'M3 9V4H8M16 4H21V9M21 15V20H16M8 20H3V15',reset:'M3 4V10H9M3.5 10A9 9 0 1 1 5 18',mesh:'M12 2L22 8V17L12 22L2 17V8ZM12 2V22M2 8L12 14L22 8M2 17L12 14L22 17M2 8L8 5L12 14L16 5L22 8',hand:'M7 13V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v7-4a1.6 1.6 0 0 1 3.2 0v7q0 7-7 7q-4 0-7-4l-3-5q-1-4 2-2l2.2 2',play:'M7 4L20 12L7 20Z',pause:'M8 5V19M16 5V19'};
const icon=n=>'<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+paths[n]+'"/></svg>';
document.querySelectorAll('i[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const colors=['#e8b7ab','#cf8691','#a93558','#8b1636','#c23731','#a38ab6','#547270','#372d40'],labels=['シェルピンク','ダスティローズ','ラズベリー','ボルドー','ポピー','ライラック','ユーカリ','プラム'];
// Saved works carry colour values, because the palette can grow in each session.
const recolour=(design,f)=>Object.fromEntries(['R','L'].map(h=>[h,design[h].map(s=>({...f(s),...(s.natural?{natural:f(s.natural)}:{})}))]))
const portable=design=>recolour(design,({col,...s})=>({...s,...(s.layer?.drillFilm?{layer:s.layer.drillBase||null}:{}),hex:colors[col],label:labels[col]}))
const adopt=design=>recolour(design,({hex,label,...s})=>{
 let col=colors.indexOf(hex)
 if(col<0){col=colors.push(hex)-1;labels.push(label)}
 return {...s,col}
})
const ownColors=new Set()
const fresh=()=>Array.from({length:5},()=>({j:5,E:7,col:2,art:0,cap:true}));
function work(s=current()){
 if(s.cap)return s
 return s.natural??={cap:true,naturalBase:true,E:.6,j:2,col:0,art:0}
}
let side='R',mode=0,tab=0,id=1,all=true,sel={R:fresh(),L:fresh()},wire=false,bend=0,want=0,view=0,zoom=1,playing=false,clock=0,demo=0,stamp=0,render=true,object,solo,brush,pen,canvas,ctx,texture,working,lastStep=-1,book,category=0;
// The studio holds one work, or the practice hand of the learning page.
let room='';const inLesson=()=>room==='lesson',busyNail=k=>inLesson()&&guideUI.has(k)
let guideUI;const hands={},current=()=>guideUI?.session()?.draft??sel[side][id],getHand=()=>hands[side],stage=$('viewport');
let scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,6),renderer=makeRenderer();
stage.append(renderer.domElement);camera.position.z=2;renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const light=new T.DirectionalLight(0xfff5ef,1.62);light.position.set(-3,4,6);scene.add(light,new T.HemisphereLight(0xfffaff,0xffdad4,1.48));
const fill=new T.DirectionalLight(0xffebe7,.84);fill.position.set(4,1,-3);scene.add(fill);
if(renderer.isWebGLRenderer){const env=new T.PMREMGenerator(renderer),room=new RoomEnvironment();scene.environment=env.fromScene(room,.028).texture;scene.environmentIntensity=.52;room.dispose();env.dispose();}
let pivot=new T.Group(),space=new T.Group(),framing=new T.Group();scene.add(framing);framing.add(pivot);pivot.add(space);
const loader=new GLTFLoader(),cache={};
async function load(s){
 // The hand and its fitting data belong together: never mix one from an old cache.
 if(!cache[s])cache[s]=Promise.all([loader.loadAsync('./Salon_'+s+'.glb?v=12'),fetch('./'+s+'.json?v=12').then(r=>r.json())]).then(([model,spec])=>{
 let root=model.scene,skin=root.getObjectByName(s+'_Skin'),nails=spec.map(p=>root.getObjectByName(s+'_Nail_'+p.name));
 let mixer=new T.AnimationMixer(root),act=mixer.clipAction(model.animations[0]);act.play();
 skin.material.roughness=.71;skin.material.color.setRGB(1,.94,.95);skin.material.envMapIntensity=.37;
 let h=hands[s]={root,skin,nails,spec,mixer,caps:[],s};space.add(root);root.visible=false;
 h.photo=photoRig(root,spec,s)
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
 if(!obj)return;obj.removeFromParent();obj.traverse(n=>{if(n.geometry&&!n.userData.w)n.geometry.dispose();if(n.material){const map=n.material.map;map?.dispose();if(map?.userData.lacquer)map.image.width=0;n.material.dispose()}})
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
 if((!an||!demo)&&s.art===1)french(c)
 if((!an||!demo)&&s.art===2){const grad=c.createLinearGradient(0,0,0,896);grad.addColorStop(.04,colors[s.col]);grad.addColorStop(.91,'#f9d1c7');c.fillStyle=grad;c.fillRect(0,0,512,896)}
 if((!an||!demo)&&s.art===3){drawFlower(c,163,300,103,'#fff5db');drawFlower(c,382,532,74,'#fff4e8');drawFlower(c,185,680,45,'#ffdabf')}
 if(!an||!demo){
 if(s.finish===2){let g=c.createLinearGradient(0,0,512,240);['#26074933','#ffccfb55','#fff9dba0','#58c4ff49','#92369845'].forEach((v,i)=>g.addColorStop(i/4,v));c.fillStyle=g;c.fillRect(0,0,512,896)}
 if(s.layer)c.drawImage(s.layer,0,0)
 if(s.finish===3){let seed=231;const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let k=0;k<3800;k++){c.fillStyle=['#fff2c394','#fffcfdbb','#41053047','#ffaff569'][k%4];c.beginPath();c.arc(rnd()*512,rnd()*896,rnd()**3*2.5+.45,0,7);c.fill()}}
 }
 const tx=new T.CanvasTexture(a);tx.colorSpace=T.SRGBColorSpace;tx.flipY=false;tx.userData.lacquer=true;
 if(an){canvas=a;ctx=c;texture=tx;tx.generateMipmaps=false;tx.minFilter=T.LinearFilter}
 return tx
}
function cap(p,s,an=false,material=null){
 let {v,f,uv,c}=shape(p,s.cap?s.j:2,s.cap?s.E:.6,s.cap),g=new T.BufferGeometry();
 if(s.naturalBase){
  ;({v,f,uv,c}=shape(p,2,.6,false))
  for(let i=0;i<v.length;i++)v[i][2]+=.065
 }
 if(s.file)trim(v,uv,s.file,p,s)
 sculpt(v,uv,s,p)
 if(s.cap&&s.layer?.heightMap){
  for(let i=0;i<v.length/2;i++){
   const [x,y]=uv[i]
   v[i][2]+=s.layer.heightMap[Math.round(y*447)*256+Math.round(x*255)]/1000
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.scale(.001,.001,.001);g.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2));g.setIndex(f.flat());g.computeVertexNormals();
 if(!s.cap)g.setAttribute('color',new T.Float32BufferAttribute(c.flat(),3))
 let mat=material||new T.MeshPhysicalMaterial({roughness:s.finish===1?.8:.22,clearcoat:s.finish===1?.03:.85,clearcoatRoughness:.12,envMapIntensity:1.08,vertexColors:!s.cap,map:s.cap?polish(s,an):null});
 if(s.cap){
  // Keep nail art on the face. The inner shell uses a single base-colour texel.
  const image=mat.map.image
  const base=image.getContext('2d')
  base.fillStyle=colors[s.col];base.fillRect(0,0,5,5)
  const index=g.index.array,half=v.length/2
  // Duplicate the outer rim for the side wall so the pattern cannot stretch over the edge.
  let attrs=g.attributes, verts=Array.from(attrs.position.array), normals=Array.from(attrs.normal.array), coords=Array.from(attrs.uv.array)
  for(let k=half;k<v.length;k++){coords[2*k]=.004;coords[2*k+1]=.002}
  const wall=new Map()
  for(let i=0;i<index.length;i+=3){
    if(index[i]<half&&index[i+1]>=half||index[i]<half&&index[i+2]>=half){
      for(let n=i;n<i+3;n++){
        let k=index[n];if(k>=half)continue
        if(!wall.has(k)){
          wall.set(k,verts.length/3)
          verts.push(...verts.slice(k*3,k*3+3));normals.push(...normals.slice(k*3,k*3+3));coords.push(.004,.002)
        }
        index[n]=wall.get(k)
      }
    }
  }
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));g.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
 }
 if(!material&&s.cap)applyOptics(mat,s.layer?.optics)
 const n=new T.Mesh(g,mat);addWire(n);if(!an&&!material&&s.parts?.length)decorateNail(n,s.parts);return n;
}
function updateCap(h,i){
 dispose(h.caps[i]);let s=sel[h.s][i];if(!s.cap&&!s.natural?.layer&&!s.natural?.parts?.length){h.caps[i]=null;return} s=work(s)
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
// A short message below the nail. It can carry one button, such as the way back.
function note(t,act){
 const box=$('loadernote');box.textContent=t;box.classList.toggle('act',!!act);clearTimeout(timer)
 if(act){const b=document.createElement('button');b.textContent=act[0];b.onclick=()=>{note('');act[1]()};box.append(b)}
 timer=setTimeout(()=>note(''),act?6500:Math.max(2400,t.length*110))
 if(!t)clearTimeout(timer)
}
// Its button belongs to the change and the finger it was shown for.
const dropOffer=()=>{if($('loadernote').classList.contains('act'))note('')}
const undoNote=t=>note(t,['戻す',()=>$('undo').click()])
function extra(){return Math.max(0,...sel[side].map(s=>s.cap?s.E-8:0))}
let spaLayer,bath
function size(){
 let w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 let aspect=w/h;renderer.setSize(w,h,false);
 const p=getHand()?.spec[id],span=p?(p.L+(mode===2?(demo===0?current().E:4):work().E))*.001:.025
 const whole=wholeHand(view),touchRoom=mode===3&&!whole&&matchMedia('(any-pointer: coarse)').matches&&guideUI?.job()?.type!=='handcare'?liftFor(h):0
 // The guide of the first work covers more of the lower edge than the buttons do.
 const edge=(w<=800?119:154)/2,box=$('coach'),foot=Math.max(edge+touchRoom,box&&!box.hidden?box.offsetHeight+14:0)
 const safe=Math.max(.38,(h-edge-foot)/h)
 const factor=Math.max(1.55,1/safe)
 let d=(whole?Math.max(.226+extra()*.0013,(.19+extra()*.001)/safe,.16/aspect):
  mode===2?Math.max(.041,span*factor,.026/aspect):Math.max(mode===3?.023:.035,span*factor,(p?.W||12)*.00165/aspect))/zoom
 if(guideUI?.job()?.type==='handcare')d=Math.max(.158,.124/aspect)
 framing.position.y=(foot-edge)*d/(2*h)
 camera.left=-d*aspect/2;camera.right=-camera.left;camera.top=d*.5;camera.bottom=-camera.top;camera.updateProjectionMatrix();render=true
}
new ResizeObserver(size).observe(stage);
// The complete hand is shown while choosing a shape or colour, and on request while drawing.
const wholeHand=v=>mode===0&&v!==4||mode===3&&v===4
function aim(v=0,reset=true){
 view=v;if(reset){zoom=1;pivot.position.set(0,0,0)}
 let h=getHand();if(!h)return;detail(h,mode===2||(mode===3&&!fullHand&&v!==4)||(mode===0&&v===4));let p=h.spec[id],q=new T.Quaternion(),o=V(),r=side==='R'?1:-1;
 if(guideUI?.job()?.type==='handcare'){
  detail(h,false);space.position.set(0,-.044,0);space.quaternion.identity()
  pivot.rotation.set(0,guideUI.job().stage===2?Math.PI:0,0)
  if(flipped)facePivot();size();return
 }
 if(wholeHand(v))o.set(-.010*r,.083+extra()*.0005,-.005);
 else{
   if((mode!==1)){q.fromArray(p.q);o.fromArray(p.o).multiplyScalar(.001)}
   let ext=mode===2?(demo===0?current().E:4):work().E;
   o.add(V(0,(p.L*.5+ext*.5)*.001,-.0017).applyQuaternion(q))
 }
 space.quaternion.copy(q.invert());space.position.copy(o).negate().applyQuaternion(q);
 const angles=mode===0?[[0,0,0],[0,Math.PI,0],[0,r*1.47,0],[-1.38,0,Math.PI],[.05,-.16,0]]:[[0,0,0],[0,1.47,0],[-1.51,0,0],[0,Math.PI,0],[0,0,0]];
 pivot.rotation.set(...angles[v]);if(flipped)facePivot();on('viewbar',v);size();
}
function sync(){
 let a=current(),h=getHand();if(!h)return;
 const practice=!!guideUI.session(),learning=mode===2||inLesson()
 on('tabs',learning?-1:tab);$('tabs').hidden=learning
 $('film').hidden=mode!==3;$('studio').hidden=mode!==3;$('style').hidden=mode===3||learning;$('practiceHand').hidden=mode!==0||!inLesson()
 const mixed=key=>all&&mode===0&&sel[side].some(s=>(s[key]||0)!==(sel[side][0][key]||0)),pickOf=(key,k)=>mixed(key)?-1:k
 $('mixed').hidden=!(tab?['col','art','finish']:['j','E']).some(mixed)
 on('surface',pickOf('finish',a.finish||0));if(mode===3){refreshTools();if(guideUI.session())$('studio').hidden=!['art','file','paint','french'].includes(guideUI.job().type)||!!guideUI.session().u.blocked}
 on('lr',side==='R'?0:1);on('wear',+a.cap);on('finishes',pickOf('art',a.art));on('colors',pickOf('col',a.col));on('shapes',pickOf('j',a.j));
 $('lr').style.visibility=mode===1?'hidden':'visible';
 for(const [name,active] of [['wire',wire],['loose',mode===1],['scope',fullHand]]){$(name).classList.toggle('on',active);$(name).setAttribute('aria-pressed',active)}
 $('openShoot').hidden=mode===2||practice
 $('loose').hidden=mode>1||learning;$('scope').hidden=mode!==3||practice
 $('openCopy').hidden=learning||all
 $('history').hidden=learning&&!practice
 $('pose').hidden=mode!==0;$('lesson').hidden=mode!==2;
 $('wear').hidden=tab!==0;$('config').hidden=tab!==0||!a.cap;$('naturalNote').hidden=tab!==0||a.cap
 $('paint').hidden=tab!==1||!a.cap;$('noColor').hidden=tab!==1||a.cap
 $('len').value=a.E;
 on('lengthChoices',[7,15,25,40].indexOf(a.E))
 $('totalLength').textContent=names[id]+'の全長の目安　'+(h.spec[id].L+a.E).toFixed(1)+' mm（削る前）'
 $('desc').textContent=forms[a.j];showShapeGroup(a.j>=10?1:0);$('formNote').textContent=formNotes[a.j];$('cname').textContent=labels[a.col].toUpperCase();$('mm').textContent=a.E+' mm';
 $('title').textContent=practice?'コースで練習':mode===2?'お手本の動き':learning?'練習用の手':tabNames[tab];
 let p=h.spec[id];$('note').textContent=mode===1?names[id]+'の自爪幅 '+p.W+' mm ・ 横断面の半径 '+p.R+' mm。ドラッグで裏側まで確認できます。':all?'5本をまとめて変えています。上で指を選ぶか、爪をタップすると、1本ずつ変えられます。':names[id]+'だけを変えています。5本まとめて変えるときは「全指」を選びます。';
 const whole=mode===0,group=groupable()
 list('fingers',group?['全指',...names]:names,chooseFinger);
 on('fingers',group?(all?0:id+1):id);
 if(!group)buttons('fingers').forEach((b,i)=>{if(busyNail(side+i)){b.classList.add('hasWork');b.title='施術中'}});
 {
  const last=(current().cap?current():current().natural||current()).lastService||current().lastService
  $('chooseService').textContent=busyNail(side+id)?'練習の続きへ':'コースを選ぶ'
  $('practiceState').textContent=busyNail(side+id)?names[id]+'は練習の途中です。':last?names[id]+'に「'+last.name+'」を練習しました。':names[id]+'で練習します。ほかの指は、上のボタンか爪のタップで選べます。'
  $('keepPractice').hidden=!inLesson()||![...sel.R,...sel.L].some(s=>s.lastService)
 }
 $('pose').innerHTML=icon('hand')+(want?'指を伸ばす':'指を曲げる');$('pose').classList.toggle('on',!!want)
 list('viewbar',whole?['手の甲','手のひら','側面','先端','爪拡大']:['正面','側面','先端','裏側',...(mode===3&&!practice?['手全体']:[])],v=>{if(mode===3){turn=v!==0;anchor=alignPlaced=false;refreshTools();guideUI.inspect(v)}if(v===4&&(want||bend)){bend=want=0;h.mixer.setTime(0);sync()}aim(v)})
 on('viewbar',view);refreshHistory();stripMode();render=true
}
function cleanDemo(){
 playing=false;dispose(working);working=null;dispose(brush);brush=null;dispose(pen);pen=null;texture=null
}
// The hidden copy on the hand only needs rebuilding when leaving this view.
let editedCap,practised=false
function show(reset=true){
 dropOffer()
 const sealing=seals.started()
 spaLayer?.close();spaLayer=null;bath?.remove();bath=null;$('stage').classList.remove('caring')
 machine.close()
 seals.close()
 if(editedCap){updateCap(...editedCap);editedCap=null}
 pts.clear();down=null;prev=0
 let h=getHand();if(!h)return;
 $('film').textContent='';stroke=null
 // A practice course is confirmed as a whole, so it keeps its own list of steps.
 if(practised||guideUI.session()){history=[];future=[];merging=''}
 practised=!!guideUI.session()
 release(handle);handle=null;turn=false;align=anchor=false;cursor={u:grip>0?.76:.24,v:.45};alignPlaced=false;artMode=false;partsMode=false;rackUI.reset();cleanDemo();dispose(solo);solo=null;
 Object.values(hands).forEach(a=>{a.root.visible=(a===h&&(mode!==1));a.caps.forEach(n=>{if(n)n.visible=true})});
 if(mode!==0){bend=want=0;h.mixer.setTime(0);all=false}
 if((mode===1||mode===3)){mountSolo()}
 if(mode===3){if(tool===6&&!current().cap)tool=0;makeTool();view=0;if(reset){zoom=1;pivot.position.set(0,0,0)}}if(mode===2)startLesson();
 if(reset)view=0;sync();aim(view,reset);guideUI.enter()
 if(guideUI.job()?.type==='art')artMode=true
 syncWorkbench()
 if(mode===3&&!guideUI.session())useTools(tab)
 if(mode===2&&reset){pivot.rotation.set(.14,demo===0?-.62:-.28,.06);if(flipped)facePivot()}
 if(sealing)note(unstuck)
}
const unstuck='貼りかけのシールは、貼る前に戻りました'
let seq=0;
async function changeSide(s){
 let my=++seq;$('load').hidden=false;
 try{await load(s);if(my!==seq)return;side=s;$('load').hidden=true;show()}
 catch(error){console.error(error);$('load').textContent='読み込めませんでした。再読み込みしてください。'}
}
function update(ch,merge=''){
 const targets=[0,1,2,3,4].filter(k=>(all&&mode===0||id===k)&&!busyNail(side+k))
 // Nails that differed on purpose are made equal here, so offer the way back.
 const levelled=targets.length>1&&Object.keys(ch).some(key=>targets.some(k=>(sel[side][k][key]||0)!==(sel[side][targets[0]][key]||0)))
 if(targets.some(k=>Object.keys(ch).some(key=>sel[side][k][key]!==ch[key])))saveState(merge)
 if('j' in ch||'E' in ch){ch.file=null;ch.pinch=null;ch.smile=null}
 const h=getHand();if(!h)return;
 for(let k=0;k<5;k++)if((all&&mode===0)||id===k){if(busyNail(side+k)){note(names[k]+'は練習の途中なので変えていません');continue}Object.assign(sel[side][k],ch);updateCap(h,k)}
 if((mode===1||mode===3)){dispose(solo);mountSolo();let r=pivot.quaternion.clone();aim(view,false);pivot.quaternion.copy(r)}
 if(mode===0){const r=pivot.quaternion.clone();aim(view,false);pivot.quaternion.copy(r)}
 sync()
 if(levelled)undoNote('別々だった指も同じにしました')
}
const panel=document.querySelector('aside')
// Moving the page often starts on a slider. Its value changes only for a tap or
// a sideways move, and a move that became scrolling puts the old value back.
let held=null
const letGo=()=>{const h=held;held=null;if(h&&h.el.value!==h.shown)h.el.dispatchEvent(new Event('input',{bubbles:true}))}
document.addEventListener('pointerdown',e=>{
 if(e.pointerType==='touch'&&e.target.matches?.('input[type=range]'))held={el:e.target,x:e.clientX,y:e.clientY,shown:e.target.value}
},true)
document.addEventListener('pointermove',e=>{if(held&&Math.abs(e.clientX-held.x)>7&&Math.abs(e.clientX-held.x)>Math.abs(e.clientY-held.y))letGo()},true)
document.addEventListener('pointerup',letGo,true)
document.addEventListener('pointercancel',()=>{if(held){held.el.value=held.shown;held=null}},true)
document.addEventListener('input',e=>{if(held?.el===e.target)e.stopImmediatePropagation()},true)
const tabNames=['形と長さ','ベースの色','筆で描く','アート 44種','シール','立体パーツ'];
// Small habits outlive a reload. Private windows may refuse, which is fine.
const recall=k=>{try{return localStorage.getItem('nail-'+k)}catch{}},remember=(k,v)=>{try{localStorage.setItem('nail-'+k,v)}catch{}}
let hinted=!!recall('hinted')
function openMode(m){
 mode=m;fullHand=false
 if(m===3&&tab<2)tab=2
 if(m===0&&inLesson())all=false
 show();panel.scrollTop=0
}
function openTab(k){
 if(!getHand())return
 if(k>1&&busyNail(side+id)){note(names[id]+'は練習の途中です');return}
 tab=k;note('')
 if(k<2){if(mode>1)openMode(0);else{sync();panel.scrollTop=0}}
 else if(mode!==3)openMode(3)
 else{if(view||turn){turn=false;aim(0)}useTools(k);sync();panel.scrollTop=0}
 panel.querySelectorAll('.on').forEach(bring)
 if(k===2&&!hinted&&!guide.active()&&matchMedia('(any-pointer: coarse)').matches){hinted=true;remember('hinted',1);note('指の少し上の丸い印に、筆が当たります')}
}
const groupable=()=>mode===0&&!inLesson()
function chooseFinger(k){
 const group=groupable(),next=k-Number(group),practising=guideUI.session(),far=mode===3&&view===4,was=mode
 all=group&&k===0;if(!all)id=next
 if(practising&&!busyNail(side+id))mode=0
 show(far||mode!==was)
}
click('tabs',openTab)
click('lr',k=>{bend=want=0;Object.values(hands).forEach(h=>h.mixer.setTime(0));changeSide(k?'L':'R')});click('wear',i=>update({cap:!!i}));click('finishes',art=>update({art}));
click('lengthChoices',i=>update({E:[7,15,25,40][i]}))
$('len').oninput=e=>update({E:+e.target.value},'length');$('len').onchange=()=>merging='';
function listColors(){
 list('colors',labels,col=>update({col}));buttons('colors').forEach((b,i)=>{b.hidden=i>7&&!ownColors.has(i);b.setAttribute('aria-label',labels[i]);b.title=labels[i];b.textContent='';b.style.background=colors[i]})
}
listColors()
function showShapeGroup(group){
 on('shapeTabs',group)
 buttons('shapes').forEach((b,i)=>b.hidden=Math.floor(i/10)!==group)
}
click('shapeTabs',showShapeGroup)
list('shapes',forms,j=>update({j}));buttons('shapes').forEach((b,j)=>{
 let points=[],p={L:12,W:10.25,R:7.65};
 for(let i=0;i<=40;i++)points.push(surface(p,j,11,-1,i/40));
 for(let i=0;i<=40;i++)points.push(surface(p,j,11,i/20-1,1));
 for(let i=40;i>=0;i--)points.push(surface(p,j,11,1,i/40));
 for(let i=40;i>=0;i--)points.push(surface(p,j,11,i/20-1,0));
 const endView=Array.from({length:33},(_,i)=>surface(p,j,11,i/16-1,.95))
 const apex=endView[16][2]
 const profile=endView.map(([x,,z])=>(x*1.25+10).toFixed(2)+','+(27+apex-z).toFixed(2)).join(' ')
 let coords=points.map(([x,y])=>(x*1.3+10).toFixed(2)+','+(25-y).toFixed(2)).join(' ');
 b.innerHTML='<svg viewBox="0 0 20 34"><defs><linearGradient id="g'+j+'"><stop stop-color="#c47480"/><stop offset=".29" stop-color="#f9cdd0"/><stop offset=".63" stop-color="#dfa4aa"/><stop offset="1" stop-color="#bf7886"/></linearGradient></defs><polygon points="'+coords+'" fill="url(#g'+j+')" stroke="#ad6775" stroke-width=".45"/><polyline points="'+profile+'" stroke="#973c5a" stroke-width=".95" fill="none" stroke-linecap="round"/></svg><span>'+forms[j]+'</span>';b.setAttribute('aria-label',forms[j]);b.title=forms[j]
});
$('wire').onclick=()=>{wire=!wire;scene.traverse(n=>{if(n.userData.w)n.visible=wire});sync()};
$('pose').onclick=()=>{if(view===4)aim();want=want?0:1;sync()};
$('reset').onclick=e=>{
 if(!getHand())return
 if(!$('reset').dataset.sure){e.stopPropagation();sureReset(true);return}
 saveState();tab=0;closeMenus();wire=false;flipped=false;grip=1;mode=view=bend=want=demo=0;id=1;all=true;sel={R:fresh(),L:fresh()};Object.values(hands).forEach(h=>{h.mixer.setTime(0);h.nails.forEach((n,i)=>updateCap(h,i));h.root.traverse(n=>{if(n.userData.w)n.visible=false})});changeSide('R').then(()=>{if(history.length)note('最初の状態に戻しました。「戻す」で取り消せます')})};
function sureReset(yes){$('reset').dataset.sure=yes?'1':'';$('reset').lastChild.textContent=yes?'もう一度押すと、10本とも最初に戻します':'最初に戻す'}
$('center').onclick=()=>{if(mode===3){turn=false;refreshTools();guideUI.inspect(0)}aim()};function mag(f){zoom=T.MathUtils.clamp(zoom*f,.51,6);size()}
$('zplus').onclick=()=>mag(1.24);$('zminus').onclick=()=>mag(1/1.24);
const pts=new Map();let down,prev=0;
function distance(){const [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)}
stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);down=pts.size===1?e:null;if(pts.size===2)prev=distance()}
stage.onpointermove=e=>{
 let a=pts.get(e.pointerId);if(!a)return;pts.set(e.pointerId,e);
 if(pts.size===2){
  let d=distance()
  if(mode===3){
   let span=(camera.top-camera.bottom)/stage.clientHeight
   pivot.position.x=T.MathUtils.clamp(pivot.position.x+(e.x-a.x)*span/2,-.04,.04)
   pivot.position.y=T.MathUtils.clamp(pivot.position.y-(e.y-a.y)*span/2,-.046,.046)
  }
  if(prev>0)mag(d/prev);prev=d;return
 }
 if(mode===3&&!turn&&guideUI.gesture()!=='camera'&&!(artMode&&desk.browsing()))return
 if(pts.size!==1)return;
 let dx=e.x-a.x,dy=e.y-a.y;if(down&&Math.hypot(e.x-down.x,e.y-down.y)>4)down=null;
 pivot.quaternion.premultiply(new T.Quaternion().setFromEuler(new T.Euler(dy*.009,dx*.009,0))).normalize();on('viewbar',-1);render=true
}
function cancelPointers(){
 machine.stop()
 if(stroke)cancelTouch()
 pts.clear();down=null;prev=0
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelPointers();stamp=performance.now();render=true})
window.addEventListener('blur',cancelPointers)
renderer.domElement.addEventListener('webglcontextrestored',()=>{render=true});
stage.onlostpointercapture=stage.onpointercancel=e=>{pts.delete(e.pointerId);down=null};
// The nail under the finger, or else the closest one within reach of it.
function nailAt(x,y,reach=26){
 const h=getHand(),b=stage.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2((x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2),camera)
 const hit=ray.intersectObjects([...h.nails,...h.caps.filter(Boolean)],false)[0]
 if(hit&&hit.object.parent.visible&&hit.object.visible)return hit.object.userData.f
 let best=-1,near=reach
 h.nails.forEach((n,i)=>{
  if(!n.visible)return
  const mesh=h.caps[i]||n,g=mesh.geometry,q=V();if(!g.boundingBox)g.computeBoundingBox()
  let l=Infinity,r=-Infinity,t=Infinity,u=-Infinity
  for(let c=0;c<8;c++){
   q.set(...['x','y','z'].map((a,j)=>g.boundingBox[c>>j&1?'max':'min'][a])).applyMatrix4(mesh.matrixWorld).project(camera)
   const px=b.left+(1+q.x)*b.width/2,py=b.top+(1-q.y)*b.height/2
   l=Math.min(l,px);r=Math.max(r,px);t=Math.min(t,py);u=Math.max(u,py)
  }
  const d=Math.hypot(Math.max(0,l-x,x-r),Math.max(0,t-y,y-u))
  if(d<near){near=d;best=i}
 })
 return best
}
stage.onpointerup=e=>{
 pts.delete(e.pointerId);
 if(down&&(mode===0||wholeHand(view))&&getHand()&&!guideUI.session()){
  const k=nailAt(e.x,e.y)
  if(k>=0){if(mode===3)chooseFinger(k),aim(0);else{id=k;all=false;sync()}note(names[id]+'を選択')}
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
 return demoApplicator(type,colors[current().col])
}
let fullHand=false
function mountSolo(){
 let h=getHand()
 solo=cap(h.spec[id],work())
 if(mode===3){
  if(h.caps[id])h.caps[id].visible=false
  h.nails[id].add(solo);solo.userData.moving=true
 }else space.add(solo)
}
$('scope').onclick=()=>{
 if(machine.active())machine.close()
 fullHand=!fullHand
 detail(getHand(),!fullHand&&view!==4);sync();syncWorkbench()
}
let ink='#fff0dc',tool=0,turn=false,stroke=null,handle=null,history=[],future=[]
// Each tool keeps the width it was last given. The file is the seventh.
const standard=[2.6,.35,1.15,2.3,1.65,1.55,4],widths=[...standard],widthOf=k=>(guideUI.session()?standard:widths)[k],toolNames=['平筆','細筆','ドット','ぼかし','ラメ','消しゴム']
const inks=[['アイボリー','#fff0dc'],['白','#ffffff'],['黒','#2b2026'],['金','#d9ae5a'],['赤','#c22f45'],['ピンク','#f09cb2'],['水色','#8dbede'],['紫','#8d74b8']]
function listInks(){
 list('inks',inks.map(c=>c[0]),k=>{setInk(inks[k][1])})
 buttons('inks').forEach((b,k)=>{b.textContent='';b.title=inks[k][0];b.setAttribute('aria-label',inks[k][0]);b.style.background=inks[k][1]})
}
function setInk(value){ink=value;refreshTools();makeTool()}
listInks()
const mixNow=mixer(()=>[mode===3?ink:colors[current().col],getHand().spec[id],work()],value=>{
 if(mode===3){if(!inks.some(c=>c[1]===value)){inks.push([value,value]);if(inks.length>14)inks.splice(8,1);listInks()}setInk(value)}
 else{
  let col=colors.indexOf(value)
  if(col<0){col=colors.push(value)-1;labels.push(value)}
  ownColors.add(col);listColors();update({col})
 }
})
$('ink').onclick=$('mixBase').onclick=mixNow
click('surface',finish=>update({finish}))
let artMode=false,desk,partsMode=false,grip=1,flipped=false,align=false,anchor=false
let cursor={u:.76,v:.45},alignPlaced=false
// Numbers about the brush are for those who ask for them.
let figures=recall('figures')==='1'
$('figures').checked=figures;$('figures').onchange=()=>{figures=$('figures').checked;remember('figures',Number(figures));render=true}
const partError=parts=>collision(solo.geometry,parts,solo,getHand(),id)
const rackUI=rack({$,list,buttons,on,items:()=>work().parts||[],save:parts=>{
 const warning=parts.length>=(work().parts?.length||0)&&partError(parts)
 if(warning){note(warning);decorateNail(solo,work().parts);render=true;return}
 saveState();work().parts=parts;commitLayer(work().layer)
},mesh:()=>solo,redraw:()=>render=true,note,clash:parts=>partError(parts),
 span:()=>{const p=getHand().spec[id],s=work();return [p.W,p.L+s.E]}})
const machine=drill({
 $,on,click,sheet,cpu:!renderer.isWebGLRenderer,side:()=>side,id:()=>id,
 grip:()=>grip,facing:()=>flipped,customer:getHand,source:()=>hands.R,target:()=>getHand().nails[id],turn:()=>turn,
 enabled:()=>mode===3&&!guideUI.session()&&!artMode&&!partsMode,cap:()=>current().cap,nail:work,solo:()=>solo,
 save:saveState,commit:commitLayer,render:()=>render=true,sync:syncWorkbench,shed:shedFilm,
 prepare:()=>{fullHand=false;turn=align=anchor=alignPlaced=false;tool=0;aim(0)}
})
// The practice film belongs to the machine. It leaves with it, also from the
// list of changes, so that it can never end up on a finished work.
function shedFilm(){
 const film=n=>n?.layer?.drillFilm,wearing=all=>['R','L'].flatMap(h=>all[h].map((s,k)=>[h,k,s.cap?s:s.natural])).filter(n=>film(n[2]))
 const lost=wearing(sel);if(!lost.length)return
 while(history.length&&wearing(history.at(-1).sel).length)history.pop()
 if(history.length)history.pop()
 future=[];merging=''
 for(const [h,k,n] of lost){
  n.layer=n.layer.drillBase||null
  if(mode===3&&solo&&h===side&&k===id){dispose(solo);mountSolo();editedCap=[getHand(),id]}
  else if(hands[h])updateCap(hands[h],k)
 }
 touched();refreshHistory();render=true;note('練習用の膜を外しました')
}
function facePivot(){
 pivot.rotateOnWorldAxis(V(0,0,1),Math.PI)
}
$('facing').onclick=()=>{
 if(stroke)cancelTouch()
 machine.reorient();flipped=!flipped;facePivot();pivot.position.x*=-1;pivot.position.y*=-1
 refreshFacing();if(artMode)desk.refresh();if(mode===2)step();render=true
}
function refreshFacing(){
 $('facing').classList.toggle('on',flipped)
 $('facing').setAttribute('aria-pressed',flipped)
 $('facing').title=flipped?'元の向きに戻す':'指先が手前に来る向きで見る'
}
function hold(i){
 if(stroke)cancelTouch()
 machine.reorient()
 grip=i?-1:1;on('grip',i);on('demoGrip',i);machine.sync()
 if(mode===2)step()
 render=true
}
click('grip',hold);click('demoGrip',hold)
function revealArt(){
 if(!artMode||mode!==3||desk.browsing())return
 const box=document.querySelector('aside'),art=$('artPanel')
 const y=art.getBoundingClientRect().top-box.getBoundingClientRect().top
 const end=$('artGuide').getBoundingClientRect().bottom-box.getBoundingClientRect().top
 if(end>box.clientHeight-8||y<0)box.scrollTop+=y-8
}
const seals=transfers({
 solo:()=>solo,work,save:saveState,commit:commitLayer,render:()=>render=true,
 front:()=>{turn=false;aim(0,false);refreshTools()},
 turn:()=>{turn=true;refreshTools()},
 cure:()=>{$('stage').classList.add('activeLight');setTimeout(()=>$('stage').classList.remove('activeLight'),550)},
 note,on,click
})
// Each tab of the workbench owns one kind of decoration.
function useTools(k){
 const sealing=seals.started()
 machine.close()
 if(k===2)$('width').value=widthOf(tool)
 partsMode=k===5;artMode=k===3;turn=false;alignPlaced=align=anchor=false
 if(k===4)seals.open()
 else seals.close()
 if(artMode)desk.open()
 syncWorkbench()
 if(sealing)note(unstuck)
}
$('hoverOnly').onclick=()=>{align=!align;alignPlaced=false;anchor=!align;turn=false;syncWorkbench()}
function syncWorkbench(){
 const st=guideUI.job()
 const canPlace=mode===3&&(!st||st.type==='art')&&!guideUI.session()?.u.blocked
 if(!canPlace)partsMode=artMode=false
 machine.sync()
 $('studio').classList.toggle('art',artMode);$('artPanel').hidden=!artMode
 if(artMode){if(tool===6)tool=0;desk.refresh()}
 $('hud').hidden=$('workbench').hidden=mode!==3||guideUI.gesture()==='camera'||partsMode||seals.active()||artMode&&desk.browsing()
 $('studio').classList.toggle('isParts',partsMode)
 $('paintKit').hidden=partsMode||seals.active();$('jewels').hidden=!partsMode
 $('ink').hidden=partsMode||seals.active()||st?.type==='file'
 $('hoverOnly').classList.toggle('on',align)
 $('hoverOnly').setAttribute('aria-pressed',align)
 $('hoverOnly').textContent=align?(st?.type==='rub'||tool===6||machine.active()?'ここから作業':'ここから描く'):'位置合わせ'
 on('grip',grip===1?0:1);on('demoGrip',grip===1?0:1);$('demoGrip').hidden=mode!==2||demo===0;refreshFacing()
 if(partsMode)rackUI.refresh();else $('partBar').hidden=true
 if(mode===3)refreshTools()
 stripMode()
 render=true
}
function refreshTools(){
 machine.sync()
 $('ink').firstElementChild.style.background=ink
 $('file').title=current().cap?'先端を削る':'付け爪で使えます'
 on('inks',inks.findIndex(c=>c[1]===ink))
 $('file').classList.toggle('on',tool===6&&!turn&&!machine.active());$('file').setAttribute('aria-disabled',!current().cap)
 $('filing').hidden=tool!==6;$('flow').disabled=tool===6
 $('work').lastElementChild.textContent=machine.active()||tool===6&&!artMode&&!partsMode&&!seals.active()?'削る':partsMode||seals.active()?'置く':'描く'
 $('work').classList.toggle('on',!turn);$('work').setAttribute('aria-pressed',!turn);$('rotate').setAttribute('aria-pressed',turn)
 $('rotate').classList.toggle('on',turn)
 $('wval').textContent=(+$('width').value).toFixed(2)+' mm'
 $('fval').textContent=$('flow').value+'%'
 refreshHistory()
 $('dToggle').classList.toggle('on',machine.active())
 on('tools',turn||machine.active()?-1:tool);render=true
}
function makeTool(){
 if(machine.active()){
  const key='electric'+machine.head()
  if(handle?.userData.key!==key){
   release(handle);handle=handpiece(machine.head());handle.userData.key=key;scene.add(handle)
  }
  return
 }

 const act=guideUI?.gesture(),t=artMode?desk.tool():''
 const kind=['magnet','spray','stamp','reverse','stencil','sticker','foil'].includes(t)?t:null
 const key=act==='rub'?(guideUI.job()?.careTool??(tool===3?7:8)):kind?kind+(t==='magnet'?$('magShape').value:''):artMode?(['dot','drop','bloom','glue','jewel'].includes(t)?2:['sponge','aurora','mirror','polar'].includes(t)?3:1):tool
 if(mode!==3||handle?.userData.key===key)return
 release(handle);handle=kind?specialTool(kind,$('magShape').value):instrument(key);handle.userData.key=key;scene.add(handle)
 render=true
}
function currentFilm(str,e){
 let force=+$('force').value/100
 if(e?.pointerType==='pen'&&e.pressure>0)force=Math.min(1,force*2*e.pressure)
 return {...brushFilm(force,+$('angle').value,str?.speed??10,+$('eta').value,+$('flow').value/100,str?.distance??0),force}
}
function footprint(film=currentFilm()){
 if(machine.active())return machine.area()
 if(artMode){
  const t=desk.tool(),brush=['brush','magpaint','duo','sheer','dry'].includes(t)
  const d=t==='magnet'?3:+$('width').value*(brush?film.width:t==='spray'?.25+.015*+$('sprayGap').value:1)
  return {rx:d/2,ry:t==='duo'?d*.5*film.aspect:d/2,diameter:d}
 }
 const pass=guideUI.job()?.effect
 return contact(tool,+$('width').value,film,guideUI.gesture(),(radii[pass]||80)*getHand().spec[id].W/256)
}
function pointerRay(){
 const ray=new T.Raycaster()
 camera.updateMatrixWorld();scene.updateMatrixWorld(true)
 ray.setFromCamera(new T.Vector2(cursor.u*2-1,1-2*cursor.v),camera)
 return ray
}
// On shared triangle edges rounding can lose both adjacent intersections.
// A retry on both sides is restricted to sub-micron gaps inside the visible face.
function hitNail(ray){
 const hit=ray.intersectObject(solo,false)[0]
 if(hit)return hit
 const origin=ray.ray.origin
 let first
 const x=origin.x,y=origin.y
 try{
  for(const sign of [1,-1]){
   origin.x=x+sign*1e-8;origin.y=y+sign*4e-9
   const near=ray.intersectObject(solo,false)[0]
   if(!isFace(near))return
   if(first&&first.point.distanceTo(near.point)<1e-6)return first
   first=near
  }
 }finally{origin.set(x,y,origin.z)}
}
function positionTool(){
 const filing=tool===6&&!artMode&&!partsMode&&!turn
 $('hud').classList.toggle('quiet',!(figures||inLesson()||machine.active()||align||filing||turn&&view===4||!turn&&artMode&&!desk.browsing()&&desk.tool()==='magnet'))
 $('hud').classList.toggle('plain',!figures&&filing&&!inLesson())
 const dot=$('touchPoint')
 dot.hidden=stroke?.pointer.pointerType!=='touch'||turn||mode!==3||!stroke.insideStage
 if(!dot.hidden)Object.assign(dot.style,{left:cursor.u*100+'%',top:cursor.v*100+'%'})
 const ring=$('footprint'),act=guideUI.gesture(),focus=$('partFocus')
 focus.hidden=true
 if(mode===3&&partsMode&&!turn&&solo){
  const item=rackUI.selection()
  if(item&&item.visible){
   const point=item.getWorldPosition(V()),scale=stage.clientHeight/(camera.top-camera.bottom)
   const d=item.scale.x*scale+9
   focus.hidden=false
   Object.assign(focus.style,{left:stage.clientWidth/2+point.x*scale+'px',top:stage.clientHeight/2-point.y*scale+'px',width:d+'px',height:d+'px'})
  }
 }
 if(mode!==3||!solo||turn||partsMode||seals.active()||act==='camera'||artMode&&!desk.drawable()){
  ring.hidden=true;if(handle)handle.visible=false
  if(artMode){$('film').textContent='';$('contactStatus').textContent=$('aTitle').textContent}
  if(turn)$('contactStatus').textContent=view===4&&!guideUI.session()?'爪をタップすると、その指に移ります':'ドラッグで向きが変わります'
  return
 }
 makeTool()
 const ray=pointerRay(),inside=stroke?.insideStage!==false&&isFace(hitNail(ray))
 const foot=stroke?.foot||footprint(),scale=stage.clientHeight/(camera.top-camera.bottom)/1000
 const angle=tool===6&&act==='draw'?+$('fileAngle').value:+$('angle').value
 mountTool(handle,ray.ray.origin,foot,grip,angle,artMode?$('aColor').value:ink)
 if(handle.userData.align)handle.userData.align(+$('axis').value+(flipped?180:0),+$('gap').value,grip)
 if(artMode&&desk.tool()==='magnet')$('film').textContent='磁石 '+$('gap').value+' mm'
 ring.hidden=false
 ring.className=[inside?'':'out',align?'aim':'',tool===6&&act==='draw'?'file':''].join(' ')
 Object.assign(ring.style,{left:cursor.u*100+'%',top:cursor.v*100+'%',width:foot.rx*2*scale+'px',height:foot.ry*2*scale+'px'})
 if(machine.active()){
  const msg=align?'位置合わせ中 ・ 切削なし':machine.status(inside)
  if($('contactStatus').textContent!==msg)$('contactStatus').textContent=msg
  return
 }
 const size=foot.diameter.toFixed(2)+' mm'
 const rasping=tool===6&&act==='draw'&&!artMode
 const touch=rasping&&inside&&fileEdge(solo.geometry.attributes.position,solo.matrixWorld.elements).some(q=>fileContact(q,[(ray.ray.origin.x-solo.matrixWorld.elements[12])*1000,(ray.ray.origin.y-solo.matrixWorld.elements[13])*1000],foot))
 if(rasping)ring.classList.toggle('out',!touch)
 const prefix=align?'位置合わせ中 ・ 塗布なし':anchor?'次のドラッグはこの位置から':rasping?(touch?'先端に接触':'先端から離れています'):inside?'爪の上':'爪の外 ・ 塗布なし'
 const txt=artMode&&desk.tool()==='magnet'?(+$('gap').value?'非接触 ・ ':'接触 ・ 停止中　')+$('axis').value+'°　距離 '+$('gap').value+' mm':rasping&&!figures&&!inLesson()?prefix:prefix+'　'+(act==='light'?'反射位置':tool===6&&act==='draw'?'削り幅 ': '接触幅 ')+(act==='light'?'':size)
 if($('contactStatus').textContent!==txt)$('contactStatus').textContent=txt
}
function pointerCursor(e,str){
 const b=stage.getBoundingClientRect()
 const u=(e.clientX-b.left)/b.width+(str?.dx||0),v=(e.clientY-b.top)/b.height+(str?.dy||0)
 cursor={u:Math.max(0,Math.min(1,u)),v:Math.max(0,Math.min(1,v))}
 render=true
 return u>=0&&u<=1&&v>=0&&v<=1
}
function putDownMachine(){if(machine.active()){machine.close();syncWorkbench()}}
list('tools',toolNames,k=>{putDownMachine();tool=k;facingFront();$('width').value=widthOf(k);refreshTools();makeTool()})
buttons('tools').forEach((b,k)=>{
 let tips=['M9 36H21L23 52Q15 54 7 52Z','M11 36H19Q18 49 15 56Q12 49 11 36','M14 36H16V46H14Z M20 50A5 5 0 1 1 10 50A5 5 0 1 1 20 50','M10 36Q1 53 15 54Q29 53 20 36Z','M11 36L4 50Q15 55 26 50L19 36Z','M9 36H21V51Q15 56 9 51Z']
 b.innerHTML='<svg viewBox="0 0 30 58"><defs><linearGradient id="metal'+k+'"><stop stop-color="#986043"/><stop offset=".4" stop-color="#fff1ce"/><stop offset="1" stop-color="#a05c3c"/></linearGradient></defs><rect x="10" y="1" width="10" height="30" rx="4" fill="#472034"/><path fill="'+['#8d4a39','#672538','#ba8862','#e8b499','#be974e','#e5a6b0'][k]+'" d="'+tips[k]+'"/><path fill="url(#metal'+k+')" d="M10 23H20L22 38H8Z"/></svg>'+toolNames[k]
})
$('fileAngle').oninput=$('eta').onchange=$('flow').oninput=refreshTools
$('width').oninput=()=>{if(!artMode&&!guideUI.session())widths[tool]=+$('width').value;refreshTools()}
// Drawing on the whole-hand view would be too small to aim, so return to the finger.
function facingFront(){turn=false;if(mode===3&&view===4)aim(0)}
$('rotate').onclick=()=>{if(turn)facingFront();else turn=true;anchor=alignPlaced=false;refreshTools()}
$('work').onclick=()=>{if(turn)$('rotate').click()}
{
 for(const [k,el] of [$('file'),$('dToggle')].entries())el.firstElementChild.innerHTML='<svg viewBox="0 0 30 58"><rect x="10" y="1" width="10" height="24" rx="4" fill="'+['#dcb9a4','#472034'][k]+'"/><path fill="'+['#b98a78','#b7a9ad'][k]+'" stroke="#7b5a55" stroke-width=".8" d="'+[ 'M9 22H21V52Q15 57 9 52Z','M8 24H22L19 40H17V54Q15 57 13 54V40H11Z'][k]+'"/></svg>'
}
$('goFile').onclick=()=>{openTab(2);if(mode===3)$('file').click()}
$('wearTip').onclick=()=>update({cap:true})
$('loose').onclick=()=>{mode=mode===1?0:1;show();closeMenus()}
function sheet(){
 let a=document.createElement('canvas');a.width=512;a.height=896;return a
}
document.addEventListener('pointerdown',e=>{
 if(stroke&&!stage.contains(e.target))cancelTouch()
},true)
// Shapes, colours and every kind of decoration share one list of changes.
let merging=''
function refreshHistory(){$('undo').disabled=!history.length;$('redo').disabled=!future.length}
function snapshot(){
 if(!guideUI.session())return {sel:cloneAll(sel),lighting:desk.capture()}
 const {file,layer,parts,artBase,chosen,seq,removal,sheetKind,sheetBase}=work()
 return {lighting:desk.capture(),file,layer,parts,artBase,chosen,seq,removal,sheetKind,sheetBase}
}
function restoreDesign({sel:next,lighting}){
 const changed=changedNails(sel,next),here=changed.some(([s,k])=>s===side&&(k===id||mode===0))
 sel=next
 for(const [s,k] of changed)if(hands[s]&&!(mode===3&&s===side&&k===id))updateCap(hands[s],k)
 if(changed.length&&!here){
  // Show the finger that was just changed rather than changing it out of sight.
  const [s,k]=changed.find(([s])=>s===side)||changed[0]
  id=k;all=false
  if(s===side)show(false);else changeSide(s)
  return
 }
 if(mode===3){
  const sheet=seals.active()
  if(sheet)seals.close()
  if(tool===6&&!current().cap)tool=0
  $('film').textContent='';commitLayer(work().layer,true)
  const q=pivot.quaternion.clone(),p=pivot.position.clone(),z=zoom;aim(view,false);pivot.quaternion.copy(q);pivot.position.copy(p);zoom=z
  if(sheet)seals.open()
  if(artMode){turn=desk.completed();if(!turn)aim(0,false);desk.restore(lighting)}
  sync();syncWorkbench();return
 }
 if(mode===1){dispose(solo);mountSolo()}
 const q=pivot.quaternion.clone();aim(view,false);pivot.quaternion.copy(q);sync()
}
function restore(state){
 merging='';touched();dropOffer()
 if(state.sel)restoreDesign(state);else restoreStep(state)
 refreshHistory()
}
function restoreStep({file,layer,parts,artBase,chosen,seq,removal,sheetKind,sheetBase,lighting}){
 Object.assign(work(),{file,parts,artBase,chosen,seq,removal,sheetKind,sheetBase})
 $('film').textContent=''
 const fromSheet=seals.active()
 if(fromSheet)seals.close()
 commitLayer(layer,true)
 if(fromSheet){turn=false;syncWorkbench()}
 if(artMode){turn=desk.completed();if(!turn)aim(0,false);desk.restore(lighting);refreshTools()}
 if(partsMode)rackUI.refresh()
}
function saveState(merge=''){
 touched();dropOffer()
 if(merge&&merge===merging)return
 merging=merge
 history.push(snapshot());if(history.length>30)history.shift();future=[];refreshHistory()
}
function commitLayer(layer,restoring=false){
 if(!restoring&&!guideUI.session())freeCoat(work(),layer)
 touched();work().layer=layer;if(!guideUI.session())editedCap=[getHand(),id];dispose(solo);mountSolo();makeTool();refreshTools();guideUI.mark();if(artMode){desk.refresh();refreshTools()}render=true
}
$('undo').onclick=()=>{if(stroke)return;if(seals.started()){useTools(4);note('貼りかけのシールを最初に戻しました');return}if(history.length){future.push(snapshot());restore(history.pop())}}
$('redo').onclick=()=>{if(stroke)return;if(future.length){history.push(snapshot());restore(future.pop())}}
$('clearArt').onclick=()=>{$('film').textContent='';saveState();delete work().artBase;commitLayer(null)}
for(let key of ['force','angle']){
 const el=$(key);el.oninput=()=>{$(key+'Val').textContent=el.value+(key==='force'?'%':'°');render=true};el.oninput()
}
const count=COUNT
function filmLayer(field,old,color,passes,reuse){
 if(passes){
  // Level inside the swept area. Paint cannot creep beyond the indicated contact.
  const prior=field.slice();settle(field,256,passes)
  for(let k=0;k<count;k++)if(!prior[k])field[k]=0
 }
 let layer=reuse||sheet(),ctx=layer.getContext('2d'),mask=layer.mask||document.createElement('canvas')
 ctx.clearRect(0,0,512,896)
 if(reuse)layer.mask=mask
 if(mask.width!==256){mask.width=256;mask.height=448}
 let c=mask.getContext('2d'),pixels=c.createImageData(256,448),rgb=color.slice(1).match(/../g).map(x=>parseInt(x,16))
 let height=layer.heightMap??=new Uint16Array(count)
 for(let i=0;i<count;i++){
  let prior=old?.heightMap?.[i]||0,add=Math.min(Math.max(0,2400-prior),field[i])
  height[i]=Math.round(prior+add)
  let j=4*i
  pixels.data[j]=rgb[0];pixels.data[j+1]=rgb[1];pixels.data[j+2]=rgb[2];pixels.data[j+3]=255*absorb(add)
 }
 c.putImageData(pixels,0,0)
 if(old)ctx.drawImage(old,0,0)
 ctx.drawImage(mask,0,0,512,896)
 return layer
}
$('coat').onclick=()=>{
 if(stroke)return
 saveState()
 let depth=85*$('flow').value/100
 $('film').textContent='均一 約'+Math.round(depth)+' µm'
 commitLayer(filmLayer(new Float32Array(count).fill(depth),work().layer,ink,0))
}
$('file').onclick=()=>{
 if(!current().cap){note('ヤスリは付け爪で使えます',guideUI.session()?null:['付け爪に替える',()=>update({cap:true})]);return}
 putDownMachine();tool=6;facingFront();$('width').value=widthOf(6);refreshTools();makeTool()
}
function paintTexels(from,to,film){
 const str=stroke,gel=tool<2,guide=guideUI.guidedTip()&&tool!==5
 let altered=false
 if(!gel&&!str.colors){
  str.colors=ink.slice(1).match(/../g).map(x=>parseInt(x,16))
  const canvas=document.createElement('canvas');canvas.width=256;canvas.height=448
  str.mask=canvas.getContext('2d');str.pixels=str.mask.createImageData(256,448)
 }
 sweep(str.map,from,to,str.foot,(k,d,u)=>{
  if(guide&&2*(k>>8)>frenchLimit((k&255)/255))return
  if(gel){
   const ridge=.04+.09*film.force
   str.field[k]=Math.max(str.field[k],film.depth*Math.min(1,d*5)*(.98-.12*u*u+ridge*Math.sin((k%256)*1.34)))
  }else{
   const rgba=str.pixels.data,i=4*k
   if(tool===4&&Math.random()>.19)return
   const rgb=tool===4&&Math.random()<.22?[255,244,196]:str.colors
   rgba[i]=rgb[0];rgba[i+1]=rgb[1];rgba[i+2]=rgb[2]
   rgba[i+3]=Math.max(rgba[i+3],tool===3?d*d*135:255*Math.min(1,d*10))
  }
  altered=true
 })
 if(!altered)return false
 if(!gel){
  str.mask.putImageData(str.pixels,0,0)
  str.c.clearRect(0,0,512,896);str.c.drawImage(str.mask.canvas,0,0,512,896)
 }
 return true
}
function fileStroke(xy,prev){
 const p=getHand().spec[id],s=work()
 if(!prev)return
 const rim=fileEdge(solo.geometry.attributes.position,solo.matrixWorld.elements)
 stroke.file??=s.file?.slice()||new Float32Array(49)
 if(!cutFile(stroke.file,rim,prev,xy,stroke.foot,+$('fileAngle').value*Math.PI/180,+$('force').value/100,+$('grit').value,s.E))return
 stroke.mark=true;$('film').textContent='最大 −'+Math.max(...stroke.file).toFixed(2)+' mm'
 let next=cap(p,{...s,file:stroke.file},false,solo.material)
 solo.geometry.dispose();solo.geometry=next.geometry
 for(let child of solo.children){
  if(child.userData.w)child.geometry=solo.geometry
  if(child.userData.jewel)child.visible=seat(child,solo.geometry,s.parts[child.userData.index])
 }
 next.children[0].material.dispose()
}
function trace(e){
 const str=stroke;str.pointer=e
 const active=str.insideStage=pointerCursor(e,str)
 if(str.action==='aim'){alignPlaced=true;return}
 const ray=pointerRay(),hit=active?hitNail(ray):null
 if(str.action==='sheet'){seals.touch(str,isFace(hit)?{x:hit.uv.x,y:hit.uv.y}:null);return}
 if(str.action==='parts'){if(active)rackUI.trace(str,ray,isFace(hit)?hit:null,e);return}
 if(!isFace(hit)&&active&&str.action==='art'&&desk.tool()==='magnet'){
  const p=getHand().spec[id],l=solo.worldToLocal(ray.ray.origin.clone().setZ(0))
  const x=512*(.5+l.x*1000/p.W),y=896*(1-l.y*1000/(p.L+work().E))
  if(x>-150&&x<662&&y>-140&&y<1036)desk.paint(str,{x,y,force:0,speed:0})
  return
 }
 if(!isFace(hit)&&active&&str.action==='draw'&&tool===6&&!machine.active()){
  // A file reaches past the free edge. Stopping at the outline would leave a
  // spike at each corner, although the hint already says the file is touching.
  const o=ray.ray.origin,m=solo.matrixWorld.elements,xy=[(o.x-m[12])*1000,(o.y-m[13])*1000]
  str.foot=footprint(currentFilm(str,e));fileStroke(xy,str.prevXY);str.prevXY=xy;str.time=e.timeStamp
  return
 }
 if(!isFace(hit)){if(str.action==='art'&&str.p)str.left=true;str.last=null;str.prevXY=null;str.foot=null;return}
 const x=hit.uv.x*512,y=hit.uv.y*896
 const mat=solo.matrixWorld.elements,g=solo.geometry
 const xy=[(hit.point.x-mat[12])*1000,(hit.point.y-mat[13])*1000]
 const prev=str.prevXY,from=prev||xy
 const mm=Math.hypot(xy[0]-from[0],xy[1]-from[1])
 const dt=Math.max(1,e.timeStamp-(str.time??e.timeStamp))
 str.time=e.timeStamp;str.prevXY=xy;str.distance+=mm
 if(mm)str.speed+=(Math.min(160,mm*1000/dt)-str.speed)*(1-Math.exp(-dt/32))
 const film=currentFilm(str,e)
 str.foot=footprint(film)
 if(str.action==='art'){
   const p=getHand().spec[id],a=work(),f=str.foot
   const u=2*x/512-1,v=1-y/896
   const surf=(w,t)=>surface(p,a.naturalBase?2:a.j,a.E,w,t,!a.naturalBase)
   const width=Math.max(1,surf(1,v)[0]-surf(-1,v)[0]),span=Math.max(1,surf(u,1)[1]-surf(u,0)[1])
   const factor=desk.tool()==='spray'?.25+.015*+$('sprayGap').value:1
   desk.paint(str,{x,y,breakBefore:!!str.left,rx:512*f.rx/width/factor,ry:896*f.ry/span/factor,force:film.force,speed:str.speed});str.left=false
   return
 }
 if(str.action==='draw'&&tool===6){fileStroke(xy,prev);return}
 if(str.action==='draw'&&tool===2&&str.mark)return
 str.map??=mapping(g.attributes.position.array,g.attributes.uv.array,g.index.array,mat)
 if(machine.active()&&str.action==='draw'){machine.trace(str,prev,xy);return}
 if(str.action==='rub'){
  str.targets=[]
  sweep(str.map,from,xy,str.foot,k=>str.targets.push(k))
  if(str.targets.length)guideUI.runStroke(str,x,y)
  return
 }
 if(!paintTexels(from,xy,film))return
 str.mark=true
 if(tool<2){
  $('film').textContent=Math.round(str.speed)+' mm/s ・ 約'+Math.round(film.depth)+' µm'
  str.layer=filmLayer(str.field,work().layer,ink,0,str.layer)
 }else{
  $('film').textContent=''
  const layer=str.layer.getContext('2d');layer.clearRect(0,0,512,896)
  if(work().layer)layer.drawImage(work().layer,0,0)
  layer.save();layer.globalAlpha=$('flow').value/100
  if(tool===5)layer.globalCompositeOperation='destination-out'
  layer.drawImage(str.c.canvas,0,0);layer.restore()
 }
 const tx=solo.material.map,cc=tx.image.getContext('2d');cc.drawImage(str.base,0,0);cc.drawImage(str.layer,0,0);tx.needsUpdate=true
}
function finishStroke(){
 if(!stroke)return
 if(stroke.action==='art'){const str=stroke;stroke=null;desk.finish(str);if(str.base)str.base.width=0;render=true;return}
 if(stroke.action==='sheet'){seals.finish(stroke);stroke=null;render=true;return}
 if(stroke.action==='parts'){rackUI.finish(stroke);stroke=null;render=true;return}
 if(stroke.action==='aim'){stroke=null;render=true;return}
 if(stroke.action!=='draw'){
  if(stroke.action==='rub'&&stroke.mark)guideUI.keepPass()
  stroke=null;render=true;return
 }
 if(machine.active()){
  machine.finish(stroke);stroke=null;render=true;return
 }
 if(tool===6){
  if(stroke.mark){
   saveState();work().file=stroke.file
   if(work().parts?.length){
    const uv=solo.geometry.attributes.uv,edge=54*49
    work().parts=work().parts.map(part=>{
     let k=0
     while(k<47&&uv.getX(edge+k+1)<part.u)k++
     const a=edge+k,r=(part.u-uv.getX(a))/(uv.getX(a+1)-uv.getX(a))
     const front=uv.getY(a)*(1-r)+uv.getY(a+1)*r
     return front>part.v?{...part,v:front+.002}:part
    })
   }
   commitLayer(work().layer)
  }
  render=true;stroke=null;return
 }
 if(stroke.mark){
  if(tool<2)stroke.layer=filmLayer(stroke.field,work().layer,ink,Math.round(24/Math.sqrt(+$('eta').value)))
  else if(work().layer?.heightMap){
   let h=stroke.layer.heightMap=work().layer.heightMap.slice()
   if(tool===5){
    let mask=stroke.c.getImageData(0,0,512,896).data
    for(let i=0;i<count;i++){
     let j=8*((i>>8)*512+i%256)
     h[i]=Math.round(h[i]*(1-$('flow').value/100*(mask[j+3]+mask[j+7]+mask[j+2051]+mask[j+2055])/1020))
    }
   }
  }
  if(work().layer?.optics){
   const mask=tool<2?stroke.field.map(v=>v>0?255:0):stroke.pixels?.data.filter((_,i)=>i%4===3)
   stroke.layer.optics=optical(work().layer.optics,'paint',{kind:tool===4?'glitter':'clear',mask,color:ink})
  }
  saveState();commitLayer(stroke.layer)
 }
 stroke=null
}
stage.addEventListener('pointerdown',e=>{
 if(mode!==3||turn||!solo||guideUI.gesture()==='camera'||artMode&&!desk.drawable())return
 if(stroke){
  // The second contact changes a tentative stroke into a camera gesture.
  pts.set(stroke.id,stroke.pointer)
  cancelTouch()
  return
 }
 if(pts.size)return
 e.stopImmediatePropagation()
 stage.setPointerCapture(e.pointerId)
 const action=seals.active()?'sheet':partsMode?'parts':align?'aim':artMode?'art':guideUI.gesture()
 stroke={action,pointer:e,distance:0,speed:10,id:e.pointerId}
 const locked=anchor&&action!=='parts'&&action!=='sheet'
 Object.assign(stroke,pointShift(e.pointerType,stage.getBoundingClientRect(),locked,cursor,e.clientX,e.clientY))
 if(locked)anchor=false
 if(action==='draw'&&tool!==6||action==='art'&&desk.tool()!=='magnet'){
  const base=polish({...work(),layer:null})
  stroke.base=base.image;base.dispose()
  if(action==='draw')Object.assign(stroke,{field:new Float32Array(count),c:sheet().getContext('2d'),layer:sheet()})
 }
 trace(e)
},true)
stage.addEventListener('pointermove',e=>{
 if(stroke?.id===e.pointerId)trace(e)
 else if(!stroke&&!anchor&&!alignPlaced&&!turn&&!partsMode&&mode===3&&!pts.size&&!e.buttons&&e.pointerType!=='touch')pointerCursor(e)
},true)
for(let ev of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(ev,e=>{if(stroke?.id!==e.pointerId)return
 if(ev==='pointerup'){
  const prev=stroke.pointer
  if(e.clientX!==prev.clientX||e.clientY!==prev.clientY)trace(e)
  finishStroke();render=true
 }
 else{cancelTouch()}},true)

function cancelTouch(){
 const str=stroke;stroke=null
 cancelAnimationFrame(str.pending)
 if(str.preview)str.preview.width=0
 if(str.base)str.base.width=0
 if(str.action==='rub')guideUI.rollback(str)
 else if(str.action==='sheet')seals.cancel()
 else if(str.action==='parts')rackUI.cancel(str)
 else if(str.action==='aim'){render=true;return}
 else{dispose(solo);mountSolo();makeTool()}
 render=true;$('film').textContent=''
}
function controls(){
 $('play').innerHTML=icon(playing?'pause':clock>=1?'reset':'play');$('play').setAttribute('aria-label',playing?'一時停止':clock>=1?'もう一度再生':'再生')
}
function startLesson(){
 let h=getHand(),p=h.spec[id];let s={...current(),cap:true};
 if(demo){s.j=3;s.E=4;s.art=0;s.smile=s.pinch=s.file=s.layer=s.parts=null;s.rise=s.round=0}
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
     if(z>.15){let cx=(fx[a]+1)*256,grad=ctx.createLinearGradient(cx-105,0,cx+105,0)
 ;[0,.055,.19,.79,.945,1].forEach((d,i)=>grad.addColorStop(d,ink+['00','db','ff','ff','db','00'][i]))
 ctx.fillStyle=grad;ctx.beginPath();ctx.roundRect(cx-105,start-24,210,950-start,24);ctx.fill()}
    }
    const x0=surface(p,3,4,x-210/512,y,true)[0],x1=surface(p,3,4,x+210/512,y,true)[0]
    brush.userData.bristles.scale.x=(x1-x0)/2.76*(1-.2*limit(lift/2.8))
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
   brush.rotation.set(demo===3?1.05:.65,x*.35,(flipped?0:Math.PI)+grip*(demo===2?.78:.28),'ZXY');texture.needsUpdate=true;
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
 if(machine.tick(dt,handle))render=true
 if(render&&stage.clientWidth){positionTool();renderer.render(scene,camera);spaLayer?.draw();render=false}
 requestAnimationFrame(run)
}
guideUI=controller({
 spa:(st,u,notify)=>{
  $('stage').classList.add('caring')
  spaLayer=spa(stage,space,camera,getHand(),st,u,notify,()=>render=true)
 },
 water:value=>{
  if(!bath){bath=document.createElement('div');bath.className='bath';stage.append(bath)}
  bath.style.height=value*.93+'%'
 },
 protectLayer:active=>{const eraser=buttons('tools')[5];eraser.disabled=active;eraser.title=active?'前の層を保護しています。修正は「戻す」を使います。':''},
 key:()=>inLesson()?side+id:'studio',mode:()=>mode,spec:()=>getHand().spec[id],solo:()=>solo,
 stored:k=>sel[k[0]][+k[1]],beginMode:()=>{tab=2;openMode(3)},learn:()=>openMode(0),keep:keepPractice,
 commit:draft=>{sel[side][id]=draft;updateCap(getHand(),id)},
 move:k=>{id=+k[1];mode=3;changeSide(k[0]);document.querySelector('aside').scrollTop=0},
 show,remount:()=>{dispose(solo);mountSolo();makeTool();render=true},
 note,hand:()=>openMode(0),view:v=>buttons('viewbar')[v].click(),
 tool:(i,t,w)=>{if(t)ink=t;buttons('tools')[i]?.click();if(i===6)$('file').click();if(w){$('width').value=w;refreshTools()}},
 ink:()=>ink,setInk:t=>{ink=t;refreshTools()},render:()=>render=true,
 size,syncWorkbench,revealArt,fit:()=>aim(view,false),inParts:()=>partsMode,busy:()=>!!stroke
})
desk=atelier({
 conflict:partError,active:()=>mode===3&&artMode,work,job:guideUI.job,solo:()=>solo,key:()=>side+id,live:s=>stroke===s,
 save:saveState,commit:commitLayer,render:()=>render=true,sync:syncWorkbench,note,undoNote,
 remount:()=>{dispose(solo);mountSolo();makeTool();render=true},
 light:(a,flash)=>{const t=a*Math.PI/180;light.position.set(-3*Math.cos(t)-4*Math.sin(t),4*Math.cos(t)-3*Math.sin(t),6);light.intensity=flash?2.08:1.62;render=true},
 cure:()=>{$('stage').classList.add('activeLight');setTimeout(()=>$('stage').classList.remove('activeLight'),550)},
 front:()=>{turn=false;aim(0,false)},turn:()=>{turn=true;refreshTools()}
})
// The tools can be folded away to give the whole screen to the hand.
// While they are folded, one row stays for the things changed most often.
const strips=['','color','draw','art','seal','parts']
function stripMode(){
 const main=document.querySelector('main'),name=room==='make'&&mode!==1&&!(tab===1&&!current().cap)&&!(tab===4&&!seals.quick())?strips[tab]:''
 if((main.dataset.strip||'')!==name)main.dataset.strip=name
}
function foldPanel(shut){
 document.querySelector('main').classList.toggle('full',shut);stripMode();panel.scrollTop=panel.scrollLeft=0
 const chosen=[...panel.querySelectorAll('.on')].filter(b=>b.clientWidth);(shut?chosen.slice(0,1):chosen).forEach(bring)
 $('panelToggle').setAttribute('aria-expanded',!shut)
 $('panelToggle').innerHTML=icon(shut?'up':'down')+(shut?'道具':'閉じる')
 $('panelToggle').setAttribute('aria-label',shut?'道具のメニューを開く':'道具のメニューを閉じる')
}
$('panelToggle').onclick=()=>foldPanel($('panelToggle').getAttribute('aria-expanded')==='true')
foldPanel(false)
// Menus close as soon as something outside them is used.
const menus=[['viewToggle','viewMenu'],['moreToggle','more']]
function closeMenus(except){
 for(const [key,menu] of menus)if(menu!==except){$(menu).classList.remove('open');$(key).setAttribute('aria-expanded',false);if(menu==='viewMenu')$(menu).hidden=true}
 if(except!=='more')sureReset(false)
}
for(const [key,menu] of menus)$(key).onclick=()=>{
 closeMenus(menu)
 const open=$(menu).classList.toggle('open');$(key).setAttribute('aria-expanded',open)
 if(menu==='viewMenu')$(menu).hidden=!open
}
$('more').addEventListener('click',()=>closeMenus());$('viewMenu').addEventListener('click',()=>closeMenus())
document.addEventListener('pointerdown',e=>{if(!menus.some(m=>m.some(k=>$(k).contains(e.target))))closeMenus()},true)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenus()
 if(!(e.ctrlKey||e.metaKey)||e.key.toLowerCase()!=='z'||document.querySelector('dialog[open]')||mode===2||!stage.clientWidth||e.target.matches?.('input[type=text],input[type=search]'))return
 e.preventDefault();$(e.shiftKey?'redo':'undo').click()
})
copier({
 $,names,source:()=>({side,id}),busy:busyNail,
 ready:()=>{if(stroke||seals.started()){note('シールを貼り終えてから写してください');return false}putDownMachine();return true},
 apply:async targets=>{
  const from=current(),here={side,id}
  await Promise.all([...new Set(targets.map(t=>t.side))].map(load))
  if(here.side!==side||here.id!==id)return
  saveState()
  for(const t of targets){
   sel[t.side][t.id]=designFor(from,getHand().spec[id],hands[t.side].spec[t.id])
   updateCap(hands[t.side],t.id)
  }
  Object.values(hands).forEach(h=>{h.root.visible=h===getHand()&&mode!==1})
  if(mode===3){turn=true;aim(4);refreshTools()}else sync()
  note(targets.length+'本に写しました')
 }
})
const photograph=showcase({renderer,scene,names,load,title:()=>room==='make'?meta.name:'',
 ready:()=>{
  if(seals.started()){note('シールの貼り付けを完了するか、取り消してから撮影してください');return false}
  putDownMachine();if(mode===1)openMode(0)
  return !!getHand()&&!stroke&&!guideUI.session()&&(mode===0||mode===3)
 },
 current:()=>{machine.stop();return {digit:id,side,close:mode===3}},
 designs:h=>h.nails.map((n,j)=>h===getHand()&&mode===3&&j===id?solo:h.caps[j]),
 resume:()=>{render=true}
})
// Works are kept without a save button. Every change is written a moment later.
const lib=library(),prepared=new Map()
let workId=null,meta=null,saveTimer=0,unsaved=false,saving=Promise.resolve(true),visit=0
const lesson={sel:{R:fresh(),L:fresh()},side:'R',id:1}
const guide=coach({$,host:$('stage'),at:()=>room==='make',drawn:()=>!!work().layer,fit:size})
function saveNote(text){$('saved').textContent=text;$('workName').textContent=meta?.name||'新しい作品'}
function touched(){
 if(room!=='make'||!workId)return
 unsaved=true;saveNote('保存中…');clearTimeout(saveTimer);saveTimer=setTimeout(saveWork,900)
}
function saveWork(){
 clearTimeout(saveTimer)
 if(!unsaved||!workId)return saving
 unsaved=false
 const m=meta,data=portable(sel),hand=side
 return saving=saving.then(async()=>{
  try{
   if(!m.name)m.name=nextName(await lib.list())
   const packed=await pack(data,toBlob)
   Object.assign(m,{updated:Date.now(),side:hand})
   await lib.write({...m},packed)
   if(m===meta&&!unsaved)saveNote('保存済み')
   if(!m.asked){m.asked=true;navigator.storage?.persist?.().catch(()=>{})}
   return true
  }catch(e){
   console.error(e)
   if(m===meta){unsaved=true;saveNote('保存できません')}
   return false
  }
 })
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveWork()})
// Swap all ten nails at once. Tools are put down on the old design first.
async function putDesign(next,{side:hand='R',id:nail=1,all:group=false,mode:m=0}){
 if(getHand()){mode=0;show()}
 const changed=changedNails(sel,next)
 sel=next;editedCap=null
 for(const [s,k] of changed)if(hands[s])updateCap(hands[s],k)
 history=[];future=[];merging=''
 id=nail;all=group;mode=m;tab=0;bend=want=0;zoom=1
 Object.values(hands).forEach(h=>h.mixer.setTime(0))
 await changeSide(hand)
}
async function leaveSpace(){
 const from=room
 if(!from)return
 guide.stop();closeMenus();if(stroke)cancelTouch()
 playing=false
 if(getHand()){mode=0;show()}
 room=''
 if(from==='lesson'){Object.assign(lesson,{sel,side,id});return}
 const name=meta.name||'新しい作品',ok=await saveWork()
 if(!ok)alert('「'+name+'」を保存できませんでした。端末の空き容量を確認してください。')
}
async function openWork(key){
 if(room==='make'&&workId===key)return
 const my=++visit
 $('load').hidden=false
 await leaveSpace();await saving
 if(my!==visit)return
 const o=prepared.get(key)||{}
 let next=o.sel,m=null
 try{
  if(o.sample!=null)next=adopt(sampleDesign(o.sample))
  if(!next){
   const saved=await lib.read(key)
   if(saved){next=adopt(await unpack(saved.sel,toCanvas));m=(await lib.list()).find(w=>w.id===key)}
  }
 }catch(e){
  // Never continue on an empty hand here. Its first change would replace the work.
  console.error(e);if(my!==visit)return
  alert('この作品を開けませんでした。');pageUI.go('');return
 }
 if(my!==visit)return
 prepared.delete(key)
 next??={R:fresh(),L:fresh()}
 ownColors.clear();[...next.R,...next.L].forEach(s=>ownColors.add(s.col));listColors()
 room='make';workId=key;unsaved=false
 meta=m||{id:key,name:o.name||'',created:Date.now()}
 saveNote(m?'保存済み':'')
 await putDesign(next,{side:o.side||m?.side,id:o.id,all:o.id==null})
 if(o.sel)touched()
 if(o.coach){foldPanel(false);guide.start()}
}
async function openLesson(part){
 const my=++visit
 if(!inLesson()){
  await leaveSpace()
  if(my!==visit)return
  room='lesson'
  await putDesign(lesson.sel,lesson)
 }
 if(my===visit&&getHand())foldPanel(false),openMode(part==='demo'?2:busyNail(side+id)?3:0)
}
function keepPractice(){
 // The later record of the practice course has no meaning on a work.
 const kept=cloneAll(sel);[...kept.R,...kept.L].forEach(s=>delete s.lastService)
 pageUI.start({name:'練習の仕上がり',sel:kept,side,id})
}
$('keepPractice').onclick=keepPractice
$('serviceDlg').addEventListener('close',()=>{if(inLesson()&&mode===3&&!guideUI.session())openMode(0)})
// Nails of a saved work, built apart from the hand in the studio.
function savedNails(h,nails){
 const bare=s=>!s.cap&&!s.natural?.layer&&!s.natural?.parts?.length
 return nails.map((s,i)=>bare(s)?null:cap(h.spec[i],work(s)))
}
async function savedDesign(key){
 const saved=await lib.read(key)
 if(!saved)throw Error('作品がありません')
 return adopt(await unpack(saved.sel,toCanvas))
}
async function drawPicture(m){
 const hand=m.side||'R',design=await savedDesign(m.id),h=await load(hand),meshes=savedNails(h,design[hand])
 let canvas
 try{canvas=thumbnail({renderer,scene},h,meshes)}finally{meshes.forEach(dispose);render=true}
 const thumb=await new Promise(ok=>canvas.toBlob(ok,'image/jpeg',.86))
 canvas.width=0
 if(thumb)await lib.patch(m.id,{thumb,pictured:m.updated},m.updated)
}
async function photographWork(m){
 const design=await savedDesign(m.id),built={}
 photograph({
  current:()=>({digit:1,side:m.side||'R',close:false}),
  designs:h=>built[h.s]??=savedNails(h,design[h.s]),
  close:()=>Object.values(built).flat().forEach(dispose)
 },m.name)
}
const pageUI=pages({$,lib,studio:{
 prepare:(key,o)=>prepared.set(key,o),open:openWork,lesson:openLesson,picture:drawPicture,photograph:photographWork,
 leave:()=>{++visit;return leaveSpace()},work:()=>({id:workId,name:meta.name||'新しい作品'}),
 rename:name=>{meta.name=name;touched()}
}})
changeSide('R');requestAnimationFrame(run);pageUI.show()
const normstr=t=>t.normalize('NFKC').toLowerCase().replaceAll(/\s/g,'');
const tag=(t,value)=>{let a=document.createElement(t);a.textContent=value;return a}
// Words are looked up in every part of the book, so nobody has to know where to look.
function find(){
 if(!book)return;
 const needle=normstr($('search').value),out=$('items'),parts=needle?book:[book[category]]
 out.replaceChildren();on('filters',needle?-1:category)
 let total=0
 for(const x of parts){
  const subset=x.rows.filter(row=>normstr(row.join(' ')).includes(needle)),name=buttons('filters')[book.indexOf(x)].textContent
  if(needle&&!subset.length)continue
  total+=subset.length
  const head=tag(needle?'h2':'p',(needle?name+'　':'')+subset.length+'件');head.dataset.part=book.indexOf(x);out.append(head)
  subset.forEach(r=>{let d=document.createElement('details'),h=tag('summary',r[1]);h.append(tag('small',r[0]));d.append(h);
  r.slice(2,-1).forEach((item,i)=>{let a=tag('p',item);a.prepend(tag('b',x.labels[i]));d.append(a)});
  for(let key of r.at(-1).split(/\s+/)){let s=x.sources.find(el=>el[0]===key);if(s){let link=tag('a',key+'　'+s[1]+' ／ '+s[2]);link.href=s[3];link.target='_blank';link.rel='noopener noreferrer';d.append(link)}}
  out.append(d)})
 }
 if(!total)out.append(tag('p','「'+$('search').value.trim()+'」は見つかりませんでした。短い言葉や、別の呼び方で試してください。'))
 $('book').scrollTop=0;
}
$('search').oninput=find;
click('filters',i=>{
 category=i
 const head=normstr($('search').value)&&$('items').querySelector('[data-part="'+i+'"]')
 if(head)$('book').scrollTop+=head.getBoundingClientRect().top-document.querySelector('.btop').getBoundingClientRect().bottom-6
 else{$('search').value='';find()}
});
$('openbook').onclick=async()=>{$('book').showModal();if(!book){try{book=await fetch('./book.json').then(r=>r.json());find()}catch{$('items').textContent='資料を読み込めませんでした。'}}}
$('close').onclick=()=>$('book').close()
