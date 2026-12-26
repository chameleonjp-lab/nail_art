export const forms=['スクエア','スクエアオフ','ラウンド','オーバル','ポイント','アーモンド','スティレット','コフィン','リップスティック','フレア',
 'アーモンデット','マウンテンピーク','アローヘッド','スリムアーモンド','ゴシックアーモンド',
 'ロシアンアーモンド','パイプ','エッジ','マリリン','アーチドスクエア'];
export const en=['Square','Squoval','Round','Oval','Point','Almond','Stiletto','Coffin','Lipstick','Flare',
 'Almondetto','Mountain peak','Arrowhead','Slim almond','Gothic almond','Russian almond','Pipe','Edge','Marilyn','Arched square']
export const formNotes=[
 '上から見て両脇が平行で、先端がまっすぐです。','スクエアの角に丸みをつけます。',
 '指先に沿う浅い弧です。','先に向けて細く、丸く整えます。',
 '先端が中央に向かって尖ります。','先端に丸みを残しながら左右を絞ります。',
 '長く細い先端を「正面」で確認できます。','左右を絞り、先端に平らな幅を残します。',
 '左右の長さを変えた斜めの切り口です。','指よりも先端が幅広くなります。',
 '丸みを残しつつ、アーモンドより先端を鋭くします。','指先から山形に絞ります。',
 '両脇の直線から、途中で角度を変えて細くします。','自爪の幅を保ち、先端へ長く絞ります。',
 '側面を細くし、先端に小さな尖りを残します。','長めにして側面を確認すると、上面と下縁がほぼ平行です。',
 '先端から見ると深い筒状のカーブがあります。','先端から見ると中央に屋根のような稜線があります。',
 '角を残した輪郭と、先端の馬蹄形のカーブを確認できます。','側面から見ると縦のアーチが高くなります。']
export const names=['親指','人差し指','中指','薬指','小指'];
const sat=t=>Math.max(0,Math.min(1,t));
const sm=t=>(t=sat(t),t*t*(3-2*t));
export const MAX_LENGTH=40
// Continue the curve past the nail bed with a bounded slope on very long tips.
export function bow(y,L){
 const d=y-.52*L,k=.48*L+1
 return d<=k?.009*d*d:.009*k*k+.018*k*(d-k)+.0006*(d-k)**2
}
export function edge(j,x,L,W,E){
 const a=Math.abs(x),q=Math.max(0,1-x*x),s=Math.min(E+.1,W*.54);
 return L+E-[.035*a**12,.23*s*(1-Math.sqrt(Math.max(0,1-x**10))),.72*s*(1-Math.sqrt(q)),.79*s*(1-Math.sqrt(q)),.46*s*a**1.42,.68*s*(1-Math.sqrt(q)),.28*s*a,.04*a**8,s*.46*(1-x),.16*s*(1-Math.sqrt(Math.max(0,1-x**8))),
  .40*s*a**1.65,.56*s*a,.53*s*a,.54*s*(1-Math.sqrt(q)),.30*s*a**1.3,
  .46*s*(1-Math.sqrt(q)),.36*s*(1-Math.sqrt(q)),.76*s*a,.09*s*a**8,.035*a**12][j]
}
export function surface(p,j,E,x,t,cap=true){
 const {L,W,R}=p;
 const root=(1-Math.sqrt(Math.max(0,1-x*x)))*W*.24+(cap?.16:0)
 const end=cap?edge(j,x,L,W,E):L+E-W*.235*(1-Math.sqrt(Math.max(0,1-x*x)))
 const y=root+(end-root)*t
 const r=sat((y-L+.9)/(E+.9))
 const r2=sat((y-L+1.3)/(edge(j,0,L,W,E)-L+1.3))
 const factor=1-[0,0,0,.23*r2**1.3,.75*r2**1.31,.57*r2**1.45,.965*r2**1.13,.47*r**1.16,0,-.29*r**1.17,
   .84*r2**1.34,.77*r2,.81*sat((r2-.49)/.51),.75*r2**1.13,.918*r2**1.17,
   .71*r2**1.58,.035*r,.03*r,.045*r,0][j];
 const w=W*.5*(cap?factor:1-.10*sm((y-L+4)/4))*(1-.066*(1-sm(y/(.46*L))))*(cap?1.02:1)
 const X=x*w
 // Structural styles change the cross-section or side profile beyond the bed.
 // Move both surfaces together so a high ridge cannot expose the underside.
 const barrel=Math.sqrt(Math.max(.02,R*R-X*X))-R
 let z=barrel-bow(y,L)+(cap?.56:0)
 if(cap&&j>=10){
  const blend=sm((y-L)/Math.min(E,5)),a=Math.abs(x)
  if(j===14)z+=blend*.43*(1-a)*Math.sin(Math.PI*r2)
  if(j===15)z+=blend*(bow(y,L)-bow(L,L)-.042*(y-L))
  if(j===16||j===18){
   const arch=(j===16?.43:.48)*W*(Math.sqrt(Math.max(0,1-(j===16?.96:.994)*x*x))-1)
   z+=blend*(arch-barrel)
  }
  if(j===17)z+=blend*(W*(.09-.265*a)-barrel)
  if(j===19)z+=W*.103*Math.sin(Math.PI*t)**2*(1-.16*a*a)
 }
 return [X,y,z]
}
export function shape(p,j=2,E=.6,cap=true){
 const N=48,M=54,v=[],uv=[],f=[],c=[],th=cap?.46:.41;
 for(let layer=0;layer<2;layer++)for(let i=0;i<=M;i++)for(let k=0;k<=N;k++){
    const x=Math.sin((k/N-.5)*Math.PI),t=i/M
    let [X,y,z]=surface(p,j,E,x,t,cap);
    const rim=sm(Math.min((1-Math.abs(x))*13,t*23,(1-t)*24)), top=th*(.54+.46*sm(t*6))+.21*Math.sin(Math.PI*t)*(1-x*x)-.084*(1-rim)
    z+=layer?.032*(1-rim):top;
    v.push([X,y,z]);uv.push([x*.5+.5,1-t])
    const white=sm((y-p.L+.82+x*x*1.95)*4),moon=sm((.12-t-.19*x*x)*25)
    c.push(cap?[.50,.069,.107]:[.845+.1*white+.043*moon,.41+.37*white+.13*moon,.397+.287*white+.095*moon])
    const a=v.length-1
    if(i&&k){const b=a-1,d=a-N-1,e=d-1;f.push(...(layer?[[e,a,d],[e,b,a]]:[[e,d,a],[e,a,b]]))}
 }
 let loop=[];for(let k=0;k<N;k++)loop.push(k);
 for(let i=0;i<M;i++)loop.push(i*(N+1)+N);
 for(let k=N;k>0;k--)loop.push(M*(N+1)+k);
 for(let i=M;i>0;i--)loop.push(i*(N+1));
 const count=(M+1)*(N+1);
 for(let k=0;k<loop.length;k++){
   let a=loop[k], b=loop[(k+1)%loop.length];f.push([a,a+count,b+count],[a,b+count,b])
 }
 return {v,uv,f,c}
}
