import * as T from 'three';
// Orthographic rasterizer for browsers without WebGL2. Consumes the same glTF skin, pose, lacquer textures and tool geometry.
export function makeRenderer(){
 const c=document.createElement('canvas');
 const gl=c.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'});
 if(gl)return new T.WebGLRenderer({canvas:c,context:gl,alpha:true,antialias:true});
 return softwareRenderer()
}
export function softwareRenderer(capture=false){
 let el=document.createElement('canvas'),ctx=el.getContext('2d'),W,H,frame,depth;
 let key="",staticPixels,staticZ;const textures=new WeakMap(),mapped=new WeakMap();
 function texel(m){
    if(!m)return null;
    let c=textures.get(m);
    if(c&&c.version===m.version)return c;
    let img=m.image;if(!img||!img.width)return null;
    if(!c){let a=document.createElement('canvas');a.width=img.width;a.height=img.height;
      c={w:a.width,h:a.height,context:a.getContext('2d',{willReadFrequently:true})};textures.set(m,c)
      const clear=()=>{a.width=0;c.px=null;textures.delete(m);m.removeEventListener('dispose',clear)}
      if(!capture)m.addEventListener('dispose',clear)}
    c.context.drawImage(img,0,0);c.px=c.context.getImageData(0,0,c.w,c.h).data;c.version=m.version;return c;
 }
 const pos=new T.Vector3(),norm=new T.Vector3(),nmat=new T.Matrix3(),bm=new T.Matrix4();
 function draw(mesh,scale,camera){
    let geom=mesh.geometry,at=geom.attributes,N=at.position.count,faces=geom.index?.array;
    let skin=mesh.isSkinnedMesh,mat=mesh.material,tex=texel(mat.map),wire=mesh.children.some(a=>a.userData.w&&a.visible);
    let rgb=mat.color.clone().convertLinearToSRGB(),vertices=mapped.get(geom),gloss=mat.roughness<.48;
    if(!vertices){vertices=new Float32Array(N*9);mapped.set(geom,vertices)}
    if(skin)mesh.skeleton.update();
    nmat.getNormalMatrix(mesh.matrixWorld);
    for(let i=0,j=0;i<N;i++,j+=9){
      pos.fromBufferAttribute(at.position,i);norm.fromBufferAttribute(at.normal,i);
      if(skin){
        mesh.applyBoneTransform(i,pos);
        bm.fromArray(mesh.skeleton.boneMatrices,at.skinIndex.getX(i)*16);
        norm.transformDirection(bm);
      }
      pos.applyMatrix4(mesh.matrixWorld);norm.applyNormalMatrix(nmat);
      vertices[j]=W*.5+(pos.x-camera.position.x)*scale;vertices[j+1]=H*.5-(pos.y-camera.position.y)*scale;vertices[j+2]=pos.z;
      let light=.735+.29*Math.max(-.26,-.47*norm.x+.5*norm.y+.72*norm.z)+.07*Math.max(0,norm.x)+.032*norm.z;
      vertices[j+3]=light;
      vertices[j+4]=Math.pow(Math.max(0,-.31*norm.x+.18*norm.y+.933*norm.z),gloss?68:23)*(gloss?82:9)+Math.pow(Math.max(0,.37*norm.x-.26*norm.y+.89*norm.z),110)*(gloss?49:3)
      if(tex && !skin && gloss && mat.clearcoat){
          const strip=Math.exp(-((norm.x+.255)**2/.00165+(norm.y-.12)**2/.072))
          vertices[j+4]+=strip*93*Math.max(0,norm.z)
      }
      if(tex){
          vertices[j+5]=at.uv.getX(i)*(tex.w-1);
          vertices[j+6]=at.uv.getY(i)*(tex.h-1);
          if(skin)vertices[j+3]*=Math.sqrt(at.color.getY(i))
      }else{
          vertices[j+5]=255*rgb.r*(at.color?Math.sqrt(at.color.getX(i)):1);
          vertices[j+6]=255*rgb.g*(at.color?Math.sqrt(at.color.getY(i)):1);
          vertices[j+7]=255*rgb.b*(at.color?Math.sqrt(at.color.getZ(i)):1)
      }
    }
    const A=vertices,buf=frame.data;
    for(let j=0,end=faces?.length||N;j<end;j+=3){
      let a=(faces?faces[j]:j)*9,b=(faces?faces[j+1]:j+1)*9,d=(faces?faces[j+2]:j+2)*9;
      let ax=A[a],ay=A[a+1],bx=A[b],by=A[b+1],cx=A[d],cy=A[d+1];
      let det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
      if(det>=-1e-7)continue;
      const x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.ceil(Math.max(ax,bx,cx))),
      y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.ceil(Math.max(ay,by,cy)));
      if(x0>x1||y0>y1)continue;
      let ds=0,dt=0,du=0;
      if(wire){ds=-det/Math.hypot(bx-cx,by-cy);dt=-det/Math.hypot(cx-ax,cy-ay);du=-det/Math.hypot(ax-bx,ay-by)}
      for(let y=y0;y<=y1;y++){
       let sy=(cx-bx)*(y+.5-cy),ty=(ax-cx)*(y+.5-cy);
       for(let x=x0,ii=y*W+x;x<=x1;x++,ii++){
         let s=((by-cy)*(x+.5-cx)+sy)/det,t=((cy-ay)*(x+.5-cx)+ty)/det,u=1-s-t;
         if(s<-.000001||t<-.000001||u<-.000001)continue;
         let z=s*A[a+2]+t*A[b+2]+u*A[d+2];if(z<=depth[ii])continue;depth[ii]=z;
         let l=s*A[a+3]+t*A[b+3]+u*A[d+3],spec=s*A[a+4]+t*A[b+4]+u*A[d+4],
          r=s*A[a+5]+t*A[b+5]+u*A[d+5],g=s*A[a+6]+t*A[b+6]+u*A[d+6],blue;
         if(tex){let k=((r+.5|0)+(g+.5|0)*tex.w)*4;r=tex.px[k];g=tex.px[k+1];blue=tex.px[k+2]}
         else blue=s*A[a+7]+t*A[b+7]+u*A[d+7];
         if(mat.userData.opticalCPU)[r,g,blue]=mat.userData.opticalCPU(s*A[a+5]+t*A[b+5]+u*A[d+5],s*A[a+6]+t*A[b+6]+u*A[d+6],r,g,blue,mesh.matrixWorld.elements)
         let line=wire?Math.max(0,.86-Math.min(s*ds,t*dt,u*du))*.84:0;
         let off=ii*4;
         buf[off]=(r*l+spec)*(1-line)+60*line;buf[off+1]=(g*l+spec)*(1-line)+22*line;buf[off+2]=(blue*l+spec)*(1-line)+44*line;buf[off+3]=255;
       }
      }
    }
 }
 return {domElement:el,setPixelRatio(){},setSize(w,h){let ratio=capture?1:Math.min(1.6,1050/Math.max(w,h));w=Math.round(w*ratio);h=Math.round(h*ratio);if(w===W&&h===H)return;W=el.width=w;H=el.height=h;frame=ctx.createImageData(W,H);depth=new Float32Array(W*H)},
 render(scene,camera){
    if(!frame)return;scene.updateMatrixWorld(true);const scale=H/(camera.top-camera.bottom);
    const base=[],dynamic=[];
    scene.traverseVisible(o=>{
      if(o.isMesh&&!o.userData.w)(o.userData.moving||o.parent?.userData.moving?dynamic:base).push(o)
    })
    let newkey=dynamic.length?[W,H,scale,...base.map(o=>o.id+'_'+o.geometry.id+'_'+o.matrixWorld.elements.join(',')+'_'+o.children.some(n=>n.userData.w&&n.visible))].join(':'):'';
    if(key&&key===newkey){frame.data.set(staticPixels);depth.set(staticZ)}
    else{
      depth.fill(-10);frame.data.fill(0);for(let o of base)draw(o,scale,camera);
      if(newkey){staticPixels=frame.data.slice();staticZ=depth.slice()}else{staticPixels=null;staticZ=null}
      key=newkey
    }
    for(let o of dynamic)draw(o,scale,camera);ctx.putImageData(frame,0,0)
  }
 }
}
