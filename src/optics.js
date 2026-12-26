import {DataTexture,LinearFilter} from 'three'

// Each edit returns an immutable pair of maps; a magnet shares the pigment
// buffer with the original. A cure never changes the particle field.
const W=128,H=224,N=W*H,toRad=Math.PI/180
const kinds=['clear','magnet','mirror','aurora','flash','glitter','glass','polar','drop']
const limit=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
const byte=v=>limit(Math.round(v),0,255)
const finite=(v,f)=>Number.isFinite(+v)?+v:f
const lamp={value:0},strobe={value:0}
export function lighting(angle,flash){
 lamp.value=finite(angle,0)*toRad
 strobe.value=flash?1:0
}
export function optical(old,op,p={}){
 const all=op==='coat',mag=op==='magnet',reset=op==='reset',cure=op==='cure',k=kinds.indexOf(p.kind)
 if(!all&&!mag&&!reset&&!cure&&op!=='paint')return old
 if(!mag&&!reset&&!cure&&k<0)return old
 if((mag||reset||cure)&&!old?.wet)return old
 const x=finite(p.x,256)*.25-.5,y=finite(p.y,448)*.25-.5
 const rx=limit(finite(p.rx,62),1,4096)*.25,ry=limit(finite(p.ry,62),1,4096)*.25
 const a=finite(p.angle,0)*toRad,c=Math.cos(a),s=Math.sin(a)
 const round=p.shape==='round',velvet=p.shape==='horseshoe'
 const d=limit(finite(p.distance,2),.1,100)
 const response=.94/(1+(d/4.9)**2.65)
 if(mag&&response<.004)return old
 const color=parseInt((p.color||'#ffe9d0').slice(1),16)
 const r=color>>16&255,g=color>>8&255,b=color&255
 let field=cure?old.field:old?old.field.slice():new Uint8Array(4*N)
 let ink=mag||reset?old.ink:old?old.ink.slice():new Uint8Array(4*N)
 let changed=0,wet=old?.wet||0
 const local=!all&&!mag&&!reset&&!cure&&!p.mask
 const x0=local?Math.max(0,Math.floor(x-rx)):0,y0=local?Math.max(0,Math.floor(y-ry)):0
 const x1=local?Math.min(W-1,Math.ceil(x+rx)):W-1,y1=local?Math.min(H-1,Math.ceil(y+ry)):H-1
 for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
  const n=4*(i+j*W),prev=ink[n+3],dx=i-x,dy=j-y
  if(mag||reset||cure){
   if(prev!==129)continue
   if(cure){ink[n+3]=1;wet--;changed++;continue}
   if(reset){
    if(field[n+3])changed++
    field[n]=255;field[n+1]=128;field[n+2]=128;field[n+3]=0
    continue
   }
   const u=(dx*c+dy*s)/W,v=(-dx*s+dy*c)/W
   const radius=Math.sqrt(u*u+v*v),spread=d*.009
   const reach=round?(radius/(.34+spread))**2:velvet?(u/.94)**2+(v/.88)**2:(u/.84)**2+(v/(.56+spread))**2
   if(reach>=2.35)continue
   const gain=response*(1-reach/2.35)**2
   if(gain<.01)continue
   let ax=-s,ay=c,q=v/(.20+spread),broad=1
   if(round){
    const norm=Math.max(.002,radius)
    ax=(dx/W)/norm;ay=(dy/W)/norm
    q=(radius-.080)/(.14+spread)
   }else if(velvet){
    ax-=c*u*.52;ay-=s*u*.52
    q=(v+.09*u*u)/(.75+spread);broad=.57
   }
   // A particle axis has no polarity. Flip signed tilt with its axis.
   let oldA=field[n+3]/255,add=gain*broad,total=oldA*(1-gain)+add
   let ox=(field[n]-128)/127,oy=(field[n+1]-128)/127
   if(oldA&&ox*ax+oy*ay<0){ax=-ax;ay=-ay;q=-q}
   const weight=add/total
   const nx=byte(128+127*(ox+weight*(ax-ox))),ny=byte(128+127*(oy+weight*(ay-oy)))
   const nz=byte(field[n+2]+weight*(128+127*q/Math.sqrt(1+q*q)-field[n+2]))
   const na=byte(total*255)
   if(nx!==field[n]||ny!==field[n+1]||nz!==field[n+2]||na!==field[n+3])changed++
   field[n]=nx;field[n+1]=ny;field[n+2]=nz;field[n+3]=na
   continue
  }
  let frac=1
  if(p.mask){
   const m=i*2+j*512
   frac=(p.mask[m]+p.mask[m+1]+p.mask[m+256]+p.mask[m+257])/1020
  }else if(local){
   const z=(dx/rx)**2+(dy/ry)**2
   frac=limit((1-z)*(k===2||k===3||k===7?1.2:7),0,1)
  }
  if(!(frac>0))continue
  // A translucent swatch can still carry a dense reflective powder.
  if(p.mask&&k>1){
   if(k===2||k===3||k===4||k===5||k===7)frac=1-Math.exp(-frac*10.5)
   else frac=Math.min(1,frac*1.65)
  }
  if(prev===129)wet--
  if(k===1)wet++
  ink[n]=r;ink[n+1]=g;ink[n+2]=b;ink[n+3]=k===1?129:k
  field[n]=255;field[n+1]=128;field[n+2]=128
  if(k===8){
   field[n]=byte(128+127*dx/rx);field[n+1]=byte(128+127*dy/ry)
  }
  field[n+3]=k===1?0:byte(255*(1-(1-frac)*(1-(prev===k&&(local||p.mask)&&k!==8?field[n+3]/255:0))))
  changed++
 }
 return changed?{ink,field,wet}:old
}
// Use the actual tangent basis of the curved nail. Screen-space UVs would
// slide on tilt. The camera in the studio is orthographic.
const header=`
uniform sampler2D nailInk;
uniform sampler2D nailField;
uniform float nailLamp;
uniform float nailFlash;
vec3 opRand(vec2 cell){
 vec3 p=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
 p+=dot(p,p.yxz+33.33);
 return fract((p.xxy+p.yxx)*p.zyx);
}
vec3 opUnit(vec3 x){return x*inversesqrt(max(dot(x,x),1.e-25));}
`
const beforeLight=`
 vec2 opUV=vMapUv;
 vec4 opI=texture2D(nailInk,opUV);
 vec4 opF=texture2D(nailField,opUV);
 int opKind=int(mod(floor(opI.a*255.+.5),128.));
 if(all(lessThan(abs(opUV-vec2(.004,.002)),vec2(.00005))))opKind=0;
 vec3 opTint=opI.rgb*opI.rgb;
 vec3 opEye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
 vec3 opL=normalize(vec3(-.52*cos(nailLamp)-.46*sin(nailLamp),.46*cos(nailLamp)-.52*sin(nailLamp),.74));
 vec3 opHalf=normalize(opEye+opL);
 vec2 opDx=dFdx(opUV),opDy=dFdy(opUV);
 vec3 opX=-dFdx(vViewPosition),opY=-dFdy(vViewPosition);
 float opSign=sign(opDx.x*opDy.y-opDy.x*opDx.y);
 vec3 opU=opUnit((opX*opDy.y-opY*opDx.y)*opSign);
 vec3 opV=opUnit((opY*opDx.x-opX*opDy.x)*opSign);
 vec2 opGlance=vec2(dot(opU,opHalf),dot(opV,opHalf));
 vec2 opAxis=(opF.rg*255.-128.)/127.;
 vec3 opGrit=opRand(floor(opUV*vec2(264.,462.)));
 float opMix=opF.a;
 float opNdV=saturate(dot(normal,opEye));
 float opNdL=saturate(dot(normal,opL));
 if(opKind==2){
  roughnessFactor=mix(roughnessFactor,.097,opMix);
  metalnessFactor=mix(metalnessFactor,.95,opMix);
  diffuseColor.rgb=mix(diffuseColor.rgb,.29+.71*opTint,opMix);
 }
 if(opKind==8){
  vec2 d=opAxis;
  vec2 bent=opUV-opMix*(d*.03+opGlance*.013)*vec2(1.,.57);
  diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(map,clamp(bent,vec2(.004),vec2(.996))).rgb,opMix);
  normal=normalize(normal+opMix*(opU*d.x+opV*d.y)*.62);
  roughnessFactor=mix(roughnessFactor,.07,opMix);
 }
`
const beforeClear=`
 if(opKind>0){
  vec3 tint=max(.04*vec3(1.),opTint);
  vec3 reflection=reflect(-opEye,normal);
  vec2 lampPos=reflection.xy-opL.xy;
  float strip=exp(-68.*lampPos.x*lampPos.x-3.*lampPos.y*lampPos.y);
  float sh=pow(saturate(dot(normal,opHalf)),28.);
  vec2 cells=opUV*vec2(98.,171.5);
  vec3 grain=opRand(floor(cells));
  vec2 at=fract(cells)-.5+(grain.xy-.5)*.4;
  float facet=1.-smoothstep(.015,.045+grain.z*.14,dot(at,at));
  float wink=exp(-35.*pow(abs(dot(opGlance,vec2(.69,.724))+(grain.z-.5)*1.8),2.));
  float lightReach=.2+.8*opNdL;
  if(opKind==1){
   float slope=(opF.b*255.-128.)/127.;
   float q=slope+dot(opAxis,opGlance)*1.02;
   float shine=exp(-(8.+27.*opMix)*q*q);
   float dust=smoothstep(.79,1.,opGrit.r+.13*opGrit.g);
   float pearl=(.06+.18*sh)*(1.-opMix)+opMix*(shine*(.37+.42*opGrit.b+.58*dust)+.047);
   vec3 metal=.10+.61*sqrt(tint)+.42*sqrt(max(diffuseColor.rgb,vec3(.0)));
   outgoingLight=outgoingLight*(.51-.26*opMix)+.047*tint+lightReach*metal*pearl;
   outgoingLight+=.08*facet*wink+opMix*shine*dust*.28;
  }else if(opKind==2){
   vec3 chrome=(.10+.72*strip+.15*sh+.24*smoothstep(.32,.36,reflection.y))*(.36+.64*tint);
   outgoingLight=mix(outgoingLight,outgoingLight*.70+chrome,opMix);
  }else if(opKind==3||opKind==7||opKind==6){
   float shard=0., seam=0.;
   if(opKind==6){
    vec2 f=opUV*vec2(6.,10.5);
    f.x+=f.y*.42;
    float split=fract(f.x)+fract(f.y);
    float gap=min(abs(split-1.),min(min(fract(f.x),1.-fract(f.x)),min(fract(f.y),1.-fract(f.y))));
    seam=1.-smoothstep(.01,.045,gap);
    vec3 tile=opRand(floor(f)+step(1.,split)*.72);
    shard=tile.x*5.+dot(tile.yz-.5,opGlance)*4.;
    opMix*=.45+.55*tile.z;
   }
   float t=(opKind==7?17.:11.)*(1.45-.92*opNdV-.53*opNdL)+shard+.48;
   vec3 airy=.5+.5*cos(t+vec3(.2,2.4,4.7));
   vec3 film=airy*(.53+.6*strip+.14*opGrit.g)+.09*sqrt(tint);
   outgoingLight=mix(outgoingLight,outgoingLight*(opKind==7?.33:.64)+film*(1.-seam)+.21*seam,opMix);
  }else if(opKind==4||opKind==5){
   float flash=opKind==4?nailFlash:0.;
   float flare=facet*(.07+wink*1.6+flash*(1.2+2.*grain.z))+.32*flash*opGrit.r;
   outgoingLight+=opMix*(.13+.8*sqrt(tint)+.12*grain)*lightReach*flare;
  }else if(opKind==8){
   float edge=smoothstep(.59,1.,length(opAxis));
   outgoingLight+=opMix*(.22*edge+.68*strip+.42*pow(saturate(dot(normal,opHalf)),112.));
  }
 }
`
const store=new WeakMap()
export function applyOptics(material,state){
 if(!material?.map||!state||store.has(material))return
 const ink=new DataTexture(state.ink,W,H),field=new DataTexture(state.field,W,H)
 field.minFilter=field.magFilter=LinearFilter
 ink.needsUpdate=field.needsUpdate=true
 const data={state,field,ink}
 store.set(material,data)
 const prev=material.onBeforeCompile
 const key=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>key+'-optics6'
 material.onBeforeCompile=function(s,r){
  prev.call(this,s,r)
  Object.assign(s.uniforms,{nailInk:{value:ink},nailField:{value:field},nailLamp:lamp,nailFlash:strobe})
  s.fragmentShader=header+s.fragmentShader.replace('#include <lights_physical_fragment>',beforeLight+'\n#include <lights_physical_fragment>')
    .replace('#include <opaque_fragment>',beforeClear+'\n#include <opaque_fragment>')
 }
 material.userData.opticalCPU=(x,y,r,g,b,e)=>cpu(data.state,x,y,r,g,b,e)
 const free=()=>{
  field.dispose();ink.dispose();store.delete(material)
  material.removeEventListener('dispose',free)
 }
 material.addEventListener('dispose',free)
 material.needsUpdate=true
}
export function syncOptics(material,state){
 const d=store.get(material)
 if(!d)return applyOptics(material,state)
 if(d.state===state)return
 for(let key of ['ink','field']){
  if(d.state?.[key]===state?.[key])continue
  d[key].image.data=state?.[key]||new Uint8Array(4*N)
  d[key].needsUpdate=true
 }
 d.state=state
}

// Software renderer: approximate the tangent frame to bound per-pixel cost.
function cpu(state,x,y,r,g,b,e){
 if(!state||(x<3&&y<3))return [r,g,b]
 const i=4*(limit(x*.25|0,0,W-1)+W*limit(y*.25|0,0,H-1))
 const a=state.ink,f=state.field,k=a[i+3]&127
 if(!k)return [r,g,b]
 const u=x/512-.5,v=y/896-.5
 let mix=f[i+3]/255,du=u*1.1-.23*Math.cos(lamp.value),dv=v*.3-.23*Math.sin(lamp.value)
 if(e){
  du+=e[2]/(Math.hypot(e[0],e[1],e[2])||1)
  dv-=e[6]/(Math.hypot(e[4],e[5],e[6])||1)
 }
 let hash=Math.imul(i+13,2654435761);hash=Math.imul(hash^(hash>>>16),0x7feb352d)
 const h=((hash^(hash>>>15))>>>0)/4294967296
 let shine=0,mul=1
 if(k===1){
  let z=(f[i+2]-128+(f[i]-128)*du+(f[i+1]-128)*dv)/127
  shine=26+mix*Math.exp(-24*z*z)*(105+80*h)
  mul=.68
 }else if(k===3||k===7||k===6){
  let q=(du*du+dv*dv)*(k===7?19:12)+(k===6?(x/75|0)+(y/59|0):0)
  const t=mix*.46,d=1-t
  return [r*d+125*t*(1+Math.cos(q)),g*d+125*t*(1+Math.cos(q+2.1)),b*d+125*t*(1+Math.cos(q+4.2))]
 }else if(k===2){shine=mix*(99+68*Math.sin(du*14));mul-=.6*mix}
 else if(k===8)shine=45*mix
 else shine=mix*(h>.8?52+98*Math.cos(h*21+du*9)+(k===4?strobe.value*155:0):0)
 return [r*mul+shine*(.47+.53*a[i]/255),g*mul+shine*(.47+.53*a[i+1]/255),b*mul+shine*(.47+.53*a[i+2]/255)]
}
