(()=>{var Rf=0,hh=1,If=2;var uh=1,Pf=2,fi=3,Jn=0,Zt=1,dn=2,di=0,bs=1,fh=2,dh=3,ph=4,Lf=5,Ji=100,Df=101,Nf=102,Uf=103,Ff=104,Of=200,Bf=201,kf=202,zf=203,zo=204,Vo=205,Vf=206,Gf=207,Hf=208,Wf=209,Xf=210,qf=211,Yf=212,Zf=213,Kf=214,al=0,ol=1,ll=2,Ms=3,cl=4,hl=5,ul=6,fl=7,dl=0,Jf=1,$f=2,Di=0,jf=1,Qf=2,ed=3,td=4,nd=5,id=6,sd=7,th="attached",rd="detached",mh=300,Ns=301,Us=302,pl=303,ml=304,za=306,$i=1e3,Nn=1001,mr=1002,Xt=1003,xl=1004;var Fs=1005;var Ut=1006,Lr=1007;var $n=1008;var jn=1009,xh=1010,gh=1011,Dr=1012,gl=1013,ts=1014,On=1015,Os=1016,_l=1017,yl=1018,Nr=1020,_h=35902,yh=35899,vh=1021,bh=1022,wn=1023,xr=1026,Ur=1027,vl=1028,bl=1029,Ml=1030,Sl=1031;var Tl=1033,Va=33776,Ga=33777,Ha=33778,Wa=33779,wl=35840,Al=35841,El=35842,Cl=35843,Rl=36196,Il=37492,Pl=37496,Ll=37808,Dl=37809,Nl=37810,Ul=37811,Fl=37812,Ol=37813,Bl=37814,kl=37815,zl=37816,Vl=37817,Gl=37818,Hl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,Zl=36495,Kl=36283,Jl=36284,$l=36285,jl=36286,ad=2200,od=2201,ld=2202,Ss=2300,Ts=2301,ko=2302,ys=2400,vs=2401,da=2402,Ql=2500,cd=2501,Mh=0,Xa=1,Fr=2,hd=3200,ud=3201;var ec=0,fd=1,Ni="",It="srgb",qt="srgb-linear",pa="linear",ut="srgb";var _s=7680;var nh=519,dd=512,pd=513,md=514,Sh=515,xd=516,gd=517,_d=518,yd=519,Go=35044;var Th="300 es",Zn=2e3,ma=2001;function wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=gr("canvas");return i.style.display="block",i}var Wu={},_r=null;function xa(...i){let e="THREE."+i.shift();_r?_r("log",e,...i):console.log(e,...i)}function we(...i){let e="THREE."+i.shift();_r?_r("warn",e,...i):console.warn(e,...i)}function Ke(...i){let e="THREE."+i.shift();_r?_r("error",e,...i):console.error(e,...i)}function yr(...i){let e=i.join(" ");e in Wu||(Wu[e]=!0,we(...i))}function bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=1234567,ua=Math.PI/180,ws=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Ah(i,e){return(i%e+e)%e}function gm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _m(i,e,t){return i!==e?(t-i)/(e-i):0}function fa(i,e,t){return(1-t)*i+t*e}function ym(i,e,t,n){return fa(i,e,1-Math.exp(-t*n))}function vm(i,e=1){return e-Math.abs(Ah(i,e*2)-e)}function bm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tm(i,e){return i+Math.random()*(e-i)}function wm(i){return i*(.5-Math.random())}function Am(i){i!==void 0&&(Xu=i);let e=Xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Em(i){return i*ua}function Cm(i){return i*ws}function Rm(i){return(i&i-1)===0&&i!==0}function Im(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*x,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*x,o*c);break;case"ZYZ":i.set(l*x,l*d,o*u,o*c);break;default:we("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bs={DEG2RAD:ua,RAD2DEG:ws,generateUUID:Kn,clamp:je,euclideanModulo:Ah,mapLinear:gm,inverseLerp:_m,lerp:fa,damp:ym,pingpong:vm,smoothstep:bm,smootherstep:Mm,randInt:Sm,randFloat:Tm,randFloatSpread:wm,seededRandom:Am,degToRad:Em,radToDeg:Cm,isPowerOfTwo:Rm,ceilPowerOfTwo:Im,floorPowerOfTwo:Pm,setQuaternionFromProperEuler:Lm,normalize:ht,denormalize:Yn},We=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],x=r[a+2],_=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=_;return}if(h!==_||l!==f||c!==d||u!==x){let m=l*f+c*d+u*x+h*_;m<0&&(f=-f,d=-d,x=-x,_=-_,m=-m);let p=1-o;if(m<.9995){let E=Math.acos(m),b=Math.sin(E);p=Math.sin(p*E)/b,o=Math.sin(o*E)/b,l=l*p+f*o,c=c*p+d*o,u=u*p+x*o,h=h*p+_*o}else{l=l*p+f*o,c=c*p+d*o,u=u*p+x*o,h=h*p+_*o;let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+u*h+l*d-c*f,e[t+1]=l*x+u*f+c*h-o*d,e[t+2]=c*x+u*d+o*f-l*h,e[t+3]=u*x-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"YZX":this._x=f*u*h+c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h-f*d*x;break;case"XZY":this._x=f*u*h-c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h+f*d*x;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cc.copy(this).projectOnVector(e),this.sub(Cc)}reflect(e){return this.sub(Cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new F,qu=new Wt,Ve=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],x=n[8],_=s[0],m=s[3],p=s[6],E=s[1],b=s[4],S=s[7],w=s[2],M=s[5],R=s[8];return r[0]=a*_+o*E+l*w,r[3]=a*m+o*b+l*M,r[6]=a*p+o*S+l*R,r[1]=c*_+u*E+h*w,r[4]=c*m+u*b+h*M,r[7]=c*p+u*S+h*R,r[2]=f*_+d*E+x*w,r[5]=f*m+d*b+x*M,r[8]=f*p+d*S+x*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,x=t*h+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new Ve,Yu=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){let i={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return yr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return yr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qt]:{primaries:e,whitePoint:n,transfer:pa,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var nt=Dm();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,Ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=gr("canvas")),er.width=e.width,er.height=e.height;let s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nm=0,vr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ic(s[a].image)):r.push(Ic(s[a]))}else r=Ic(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}var Um=0,Pc=new F,Ft=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=Ut,a=$n,o=wn,l=jn,c=i.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Kn(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){we(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){we(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=mh;Ft.DEFAULT_ANISOTROPY=1;var rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],x=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(d+1)/2,w=(p+1)/2,M=(u+f)/4,R=(h+_)/4,D=(x+m)/4;return b>S&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=R/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=D/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=D/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(h-_)/E,this.z=(f-u)/E,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ft(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ga=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),xo.subVectors(this.max,ia),tr.subVectors(e.a,ia),nr.subVectors(e.b,ia),ir.subVectors(e.c,ia),Hi.subVectors(nr,tr),Wi.subVectors(ir,nr),ps.subVectors(tr,ir);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-ps.z,ps.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,ps.z,0,-ps.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-ps.y,ps.x,0];return!Lc(t,tr,nr,ir,xo)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,tr,nr,ir,xo))?!1:(go.crossVectors(Hi,Wi),t=[go.x,go.y,go.z],Lc(t,tr,nr,ir,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new F,new F,new F,new F,new F,new F,new F,new F],Wn=new F,mo=new Sn,tr=new F,nr=new F,ir=new F,Hi=new F,Wi=new F,ps=new F,ia=new F,xo=new F,go=new F,ms=new F;function Lc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),u=n.dot(ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Fm=new Sn,sa=new F,Dc=new F,hn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Dc)),this.expandByPoint(sa.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new F,Nc=new F,_o=new F,Xi=new F,Uc=new F,yo=new F,Fc=new F,ji=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nc.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Nc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=Xi.dot(this.direction),l=-Xi.dot(_o),c=Xi.lengthSq(),u=Math.abs(1-a*a),h,f,d,x;if(u>0)if(h=a*l-o,f=a*o-l,x=r*u,h>=0)if(f>=-x)if(f<=x){let _=1/u;h*=_,f*=_,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nc).addScaledVector(_o,f),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){Uc.subVectors(t,e),yo.subVectors(n,e),Fc.crossVectors(Uc,yo);let a=this.direction.dot(Fc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,e);let l=o*this.direction.dot(yo.crossVectors(Xi,yo));if(l<0)return null;let c=o*this.direction.dot(Uc.cross(Xi));if(c<0||l+c>a)return null;let u=-o*Xi.dot(Fc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,x,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,x,_,m)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,x,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,x=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+x*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=x+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,x=c*u,_=c*h;t[0]=f+_*o,t[4]=x*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-x,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,x=c*u,_=c*h;t[0]=f-_*o,t[4]=-a*h,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,x=o*u,_=o*h;t[0]=l*u,t[4]=x*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,x=o*l,_=o*c;t[0]=l*u,t[4]=_-f*h,t[8]=x*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+x,t[10]=f-_*h}else if(e.order==="XZY"){let f=a*l,d=a*c,x=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=a*u,t[9]=d*h-x,t[2]=x*h-d,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Om,e,Bm)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),qi.crossVectors(n,bn),qi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),qi.crossVectors(n,bn)),qi.normalize(),vo.crossVectors(bn,qi),s[0]=qi.x,s[4]=vo.x,s[8]=bn.x,s[1]=qi.y,s[5]=vo.y,s[9]=bn.y,s[2]=qi.z,s[6]=vo.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],x=n[2],_=n[6],m=n[10],p=n[14],E=n[3],b=n[7],S=n[11],w=n[15],M=s[0],R=s[4],D=s[8],g=s[12],y=s[1],A=s[5],I=s[9],N=s[13],k=s[2],G=s[6],V=s[10],Z=s[14],U=s[3],J=s[7],te=s[11],pe=s[15];return r[0]=a*M+o*y+l*k+c*U,r[4]=a*R+o*A+l*G+c*J,r[8]=a*D+o*I+l*V+c*te,r[12]=a*g+o*N+l*Z+c*pe,r[1]=u*M+h*y+f*k+d*U,r[5]=u*R+h*A+f*G+d*J,r[9]=u*D+h*I+f*V+d*te,r[13]=u*g+h*N+f*Z+d*pe,r[2]=x*M+_*y+m*k+p*U,r[6]=x*R+_*A+m*G+p*J,r[10]=x*D+_*I+m*V+p*te,r[14]=x*g+_*N+m*Z+p*pe,r[3]=E*M+b*y+S*k+w*U,r[7]=E*R+b*A+S*G+w*J,r[11]=E*D+b*I+S*V+w*te,r[15]=E*g+b*N+S*Z+w*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],x=e[3],_=e[7],m=e[11],p=e[15];return x*(+r*l*h-s*c*h-r*o*f+n*c*f+s*o*d-n*l*d)+_*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*u-r*l*u)+m*(+t*c*h-t*o*d-r*a*h+n*a*d+r*o*u-n*c*u)+p*(-s*o*u-t*l*h+t*o*f+s*a*h-n*a*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],x=e[12],_=e[13],m=e[14],p=e[15],E=h*m*c-_*f*c+_*l*d-o*m*d-h*l*p+o*f*p,b=x*f*c-u*m*c-x*l*d+a*m*d+u*l*p-a*f*p,S=u*_*c-x*h*c+x*o*d-a*_*d-u*o*p+a*h*p,w=x*h*l-u*_*l-x*o*f+a*_*f+u*o*m-a*h*m,M=t*E+n*b+s*S+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=E*R,e[1]=(_*f*r-h*m*r-_*s*d+n*m*d+h*s*p-n*f*p)*R,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*R,e[3]=(h*l*r-o*f*r-h*s*c+n*f*c+o*s*d-n*l*d)*R,e[4]=b*R,e[5]=(u*m*r-x*f*r+x*s*d-t*m*d-u*s*p+t*f*p)*R,e[6]=(x*l*r-a*m*r-x*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*d+t*l*d)*R,e[8]=S*R,e[9]=(x*h*r-u*_*r-x*n*d+t*_*d+u*n*p-t*h*p)*R,e[10]=(a*_*r-x*o*r+x*n*c-t*_*c-a*n*p+t*o*p)*R,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*d-t*o*d)*R,e[12]=w*R,e[13]=(u*_*s-x*h*s+x*n*f-t*_*f-u*n*m+t*h*m)*R,e[14]=(x*o*s-a*_*s-x*n*l+t*_*l+a*n*m-t*o*m)*R,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*f+t*o*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,x=r*h,_=a*u,m=a*h,p=o*h,E=l*c,b=l*u,S=l*h,w=n.x,M=n.y,R=n.z;return s[0]=(1-(_+p))*w,s[1]=(d+S)*w,s[2]=(x-b)*w,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(f+p))*M,s[6]=(m+E)*M,s[7]=0,s[8]=(x+b)*R,s[9]=(m-E)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),a=sr.set(s[4],s[5],s[6]).length(),o=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);let c=1/r,u=1/a,h=1/o;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===Zn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ma)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===Zn)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===ma)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new F,Xn=new ze,Om=new F(0,0,0),Bm=new F(1,1,1),qi=new F,vo=new F,bn=new F,Ku=new ze,Ju=new Wt,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},km=0,$u=new F,rr=new Wt,Si=new ze,bo=new F,ra=new F,zm=new F,Vm=new Wt,ju=new F(1,0,0),Qu=new F(0,1,0),ef=new F(0,0,1),tf={type:"added"},Gm={type:"removed"},ar={type:"childadded",child:null},Oc={type:"childremoved",child:null},_t=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new un,n=new Wt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ve}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Qu,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Qu,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ra,bo,this.up):Si.lookAt(bo,ra,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Si),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),ar.child=e,this.dispatchEvent(ar),ar.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gm),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_t.DEFAULT_UP=new F(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new F,Ti=new F,Bc=new F,wi=new F,or=new F,lr=new F,nf=new F,kc=new F,zc=new F,Vc=new F,Gc=new rt,Hc=new rt,Wc=new rt,Ki=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),Ti.subVectors(n,t),Bc.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(Ti),l=qn.dot(Bc),c=Ti.dot(Ti),u=Ti.dot(Bc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,x=(a*u-o*l)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Gc.setScalar(0),Hc.setScalar(0),Wc.setScalar(0),Gc.fromBufferAttribute(e,t),Hc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gc,r.x),a.addScaledVector(Hc,r.y),a.addScaledVector(Wc,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),Ti.subVectors(e,t),qn.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),qn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,n),lr.subVectors(r,n),kc.subVectors(e,n);let l=or.dot(kc),c=lr.dot(kc);if(l<=0&&c<=0)return t.copy(n);zc.subVectors(e,s);let u=or.dot(zc),h=lr.dot(zc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(or,a);Vc.subVectors(e,r);let d=or.dot(Vc),x=lr.dot(Vc);if(x>=0&&d<=x)return t.copy(r);let _=d*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(lr,o);let m=u*x-d*h;if(m<=0&&h-u>=0&&d-x>=0)return nf.subVectors(r,s),o=(h-u)/(h-u+(d-x)),t.copy(s).addScaledVector(nf,o);let p=1/(m+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Ah(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xc(a,r,e+1/3),this.g=Xc(a,r,e),this.b=Xc(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&we("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:we("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);we("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=Md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):we("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return nt.workingToColorSpace($t.copy(this),e),Math.round(je($t.r*255,0,255))*65536+Math.round(je($t.g*255,0,255))*256+Math.round(je($t.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=It){nt.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Mo);let n=fa(Yi.h,Mo.h,t),s=fa(Yi.s,Mo.s,t),r=fa(Yi.l,Mo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Le;Le.NAMES=Md;var Hm=0,sn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=bs,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){we(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){we(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Tn=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new F,So=new We,Wm=0,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Go,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Go&&(e.usage=this.usage),e}};var _a=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ya=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xm=0,Dn=new ze,qc=new _t,cr=new F,Mn=new Sn,aa=new Sn,Vt=new F,Pt=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?ya:_a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(Mn.min,aa.min),Mn.expandByPoint(Vt),Vt.addVectors(Mn.max,aa.max),Mn.expandByPoint(Vt)):(Mn.expandByPoint(aa.min),Mn.expandByPoint(aa.max))}Mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Vt.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(e,c),Vt.add(cr)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;let c=new F,u=new F,h=new F,f=new We,d=new We,x=new We,_=new F,m=new F;function p(D,g,y){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,g),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,g),x.fromBufferAttribute(r,y),u.sub(c),h.sub(c),d.sub(f),x.sub(f);let A=1/(d.x*x.y-x.x*d.y);isFinite(A)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(A),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(A),o[D].add(_),o[g].add(_),o[y].add(_),l[D].add(m),l[g].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,g=E.length;D<g;++D){let y=E[D],A=y.start,I=y.count;for(let N=A,k=A+I;N<k;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new F,S=new F,w=new F,M=new F;function R(D){w.fromBufferAttribute(s,D),M.copy(w);let g=o[D];b.copy(g),b.sub(w.multiplyScalar(w.dot(g))).normalize(),S.crossVectors(M,g);let A=S.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,A)}for(let D=0,g=E.length;D<g;++D){let y=E[D],A=y.start,I=y.count;for(let N=A,k=A+I;N<k;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let p=0;p<u;p++)f[x++]=c[d++]}return new Nt(f,u,h)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new ze,xs=new ji,To=new hn,rf=new F,wo=new F,Ao=new F,Eo=new F,Yc=new F,Co=new F,af=new F,Ro=new F,at=class extends _t{constructor(e=new Pt,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Yc.fromBufferAttribute(h,e),a?Co.addScaledVector(Yc,u):Co.addScaledVector(Yc.sub(t),u))}t.add(Co)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(To.containsPoint(xs.origin)===!1&&(xs.intersectSphere(To,rf)===null||xs.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(sf.copy(r).invert(),xs.copy(e.ray).applyMatrix4(sf),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){let m=f[x],p=a[m.materialIndex],E=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=E,w=b;S<w;S+=3){let M=o.getX(S),R=o.getX(S+1),D=o.getX(S+2);s=Io(this,p,e,n,c,u,h,M,R,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let E=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);s=Io(this,a,e,n,c,u,h,E,b,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){let m=f[x],p=a[m.materialIndex],E=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=E,w=b;S<w;S+=3){let M=S,R=S+1,D=S+2;s=Io(this,p,e,n,c,u,h,M,R,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let E=m,b=m+1,S=m+2;s=Io(this,a,e,n,c,u,h,E,b,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function qm(i,e,t,n,s,r,a,o){let l;if(e.side===Zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Jn,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ro);return c<t.near||c>t.far?null:{distance:c,point:Ro.clone(),object:i}}function Io(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,wo),i.getVertexPosition(l,Ao),i.getVertexPosition(c,Eo);let u=qm(i,e,t,n,wo,Ao,Eo,af);if(u){let h=new F;Ki.getBarycoord(af,wo,Ao,Eo,h),s&&(u.uv=Ki.getInterpolatedAttribute(s,o,l,c,h,new We)),r&&(u.uv1=Ki.getInterpolatedAttribute(r,o,l,c,h,new We)),a&&(u.normal=Ki.getInterpolatedAttribute(a,o,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};Ki.getNormal(wo,Ao,Eo,f.normal),u.face=f,u.barycoord=h}return u}var Un=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function x(_,m,p,E,b,S,w,M,R,D,g){let y=S/R,A=w/D,I=S/2,N=w/2,k=M/2,G=R+1,V=D+1,Z=0,U=0,J=new F;for(let te=0;te<V;te++){let pe=te*A-N;for(let Be=0;Be<G;Be++){let $e=Be*y-I;J[_]=$e*E,J[m]=pe*b,J[p]=k,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=M>0?1:-1,u.push(J.x,J.y,J.z),h.push(Be/R),h.push(1-te/D),Z+=1}}for(let te=0;te<D;te++)for(let pe=0;pe<R;pe++){let Be=f+pe+G*te,$e=f+pe+G*(te+1),Ge=f+(pe+1)+G*(te+1),et=f+(pe+1)+G*te;l.push(Be,$e,et),l.push($e,Ge,et),U+=6}o.addGroup(d,U,g),d+=U,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let s in n)e[s]=n[s]}return e}function Ym(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Sd={clone:ks,merge:Qt},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},va=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new F,of=new We,lf=new We,Gt=class extends va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,of,lf),t.subVectors(lf,of)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hr=-90,ur=1,qo=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(hr,ur,e,t);s.layers=this.layers,this.add(s);let r=new Gt(hr,ur,e,t);r.layers=this.layers,this.add(r);let a=new Gt(hr,ur,e,t);a.layers=this.layers,this.add(a);let o=new Gt(hr,ur,e,t);o.layers=this.layers,this.add(o);let l=new Gt(hr,ur,e,t);l.layers=this.layers,this.add(l);let c=new Gt(hr,ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ba=class extends Ft{constructor(e=[],t=Ns,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yo=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Un(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:di});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=Ut),new qo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ht=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var As=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Go,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new F,Tr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var cf=new F,hf=new rt,uf=new rt,$m=new F,ff=new ze,Po=new F,Zc=new hn,df=new ze,Kc=new ji,Es=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=th,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Po),this.boundingBox.expandByPoint(Po)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Po),this.boundingSphere.expandByPoint(Po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(s),e.ray.intersectsSphere(Zc)!==!1&&(df.copy(s).invert(),Kc.copy(e.ray).applyMatrix4(df),!(this.boundingBox!==null&&Kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rd?this.bindMatrixInverse.copy(this.bindMatrix).invert():we("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;hf.fromBufferAttribute(s.attributes.skinIndex,e),uf.fromBufferAttribute(s.attributes.skinWeight,e),cf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=uf.getComponent(r);if(a!==0){let o=hf.getComponent(r);ff.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector($m.copy(cf).applyMatrix4(ff),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},wr=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ar=class extends Ft{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Xt,u=Xt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pf=new ze,jm=new ze,Ma=class i{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){we("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jm;pf.multiplyMatrices(o,t[r]),pf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ar(t,e,e,wn,On);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(we("Skeleton: No bone found with UUID:",r),a=new wr),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Qi=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new ze,mf=new ze,Lo=[],xf=new Sn,Qm=new ze,oa=new at,la=new hn,Cs=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),xf.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),la.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),e.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),mf.multiplyMatrices(n,fr),oa.matrixWorld=mf,oa.raycast(e,Lo);for(let a=0,o=Lo.length;a<o;a++){let l=Lo[a];l.instanceId=r,l.object=this,t.push(l)}Lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,vl,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jc=new F,e0=new F,t0=new Ve,si=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jc.subVectors(n,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Jc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t0.getNormalMatrix(e),s=this.coplanarPoint(Jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new hn,n0=new We(.5,.5),Do=new F,Er=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],_=r[9],m=r[10],p=r[11],E=r[12],b=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,p-x,w-E).normalize(),s[1].setComponents(c+a,d+u,p+x,w+E).normalize(),s[2].setComponents(c+o,d+h,p+_,w+b).normalize(),s[3].setComponents(c-o,d-h,p-_,w-b).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,p-m,w-S).normalize();else if(s[4].setComponents(c-l,d-f,p-m,w-S).normalize(),t===Zn)s[5].setComponents(c+l,d+f,p+m,w+S).normalize();else if(t===ma)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=n0.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cr=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zo=new F,Ko=new F,gf=new ze,ca=new ji,No=new hn,$c=new F,_f=new F,Rs=class extends _t{constructor(e=new Pt,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Zo.fromBufferAttribute(t,s-1),Ko.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Zo.distanceTo(Ko);e.setAttribute("lineDistance",new ot(n,1))}else we("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;gf.copy(s).invert(),ca.copy(e.ray).applyMatrix4(gf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=d,m=x-1;_<m;_+=c){let p=u.getX(_),E=u.getX(_+1),b=Uo(this,e,ca,l,p,E,_);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(x-1),m=u.getX(d),p=Uo(this,e,ca,l,_,m,x-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let _=d,m=x-1;_<m;_+=c){let p=Uo(this,e,ca,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Uo(this,e,ca,l,x-1,d,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Zo.fromBufferAttribute(o,s),Ko.fromBufferAttribute(o,r),t.distanceSqToSegment(Zo,Ko,$c,_f)>n)return;$c.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($c);if(!(c<e.near||c>e.far))return{distance:c,point:_f.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var yf=new F,vf=new F,Sa=class extends Rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)yf.fromBufferAttribute(t,s),vf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yf.distanceTo(vf);e.setAttribute("lineDistance",new ot(n,1))}else we("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ta=class extends Rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bf=new ze,ih=new ji,Fo=new hn,Oo=new F,wa=class extends _t{constructor(e=new Pt,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;bf.copy(s).invert(),ih.copy(e.ray).applyMatrix4(bf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let x=f,_=d;x<_;x++){let m=c.getX(x);Oo.fromBufferAttribute(h,m),Mf(Oo,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=f,_=d;x<_;x++)Oo.fromBufferAttribute(h,x),Mf(Oo,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mf(i,e,t,n,s,r,a){let o=ih.distanceSqToPoint(i);if(o<t){let l=new F;ih.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Aa=class extends Ft{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ea=class extends Ft{constructor(e,t,n=ts,s,r,a,o=Xt,l=Xt,c,u=xr,h=1){if(u!==xr&&u!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yt=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,_=[],m=n/2,p=0;E(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function E(){let S=new F,w=new F,M=0,R=(t-e)/n;for(let D=0;D<=r;D++){let g=[],y=D/r,A=y*(t-e)+e;for(let I=0;I<=s;I++){let N=I/s,k=N*l+o,G=Math.sin(k),V=Math.cos(k);w.x=A*G,w.y=-y*n+m,w.z=A*V,h.push(w.x,w.y,w.z),S.set(G,R,V).normalize(),f.push(S.x,S.y,S.z),d.push(N,1-y),g.push(x++)}_.push(g)}for(let D=0;D<s;D++)for(let g=0;g<r;g++){let y=_[g][D],A=_[g+1][D],I=_[g+1][D+1],N=_[g][D+1];(e>0||g!==0)&&(u.push(y,A,N),M+=3),(t>0||g!==r-1)&&(u.push(A,I,N),M+=3)}c.addGroup(p,M,0),p+=M}function b(S){let w=x,M=new We,R=new F,D=0,g=S===!0?e:t,y=S===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),x++;let A=x;for(let I=0;I<=s;I++){let k=I/s*l+o,G=Math.cos(k),V=Math.sin(k);R.x=g*V,R.y=m*y,R.z=g*G,h.push(R.x,R.y,R.z),f.push(0,y,0),M.x=G*.5+.5,M.y=V*.5*y+.5,d.push(M.x,M.y),x++}for(let I=0;I<s;I++){let N=w+I,k=A+I;S===!0?u.push(k,k+1,N):u.push(k+1,k,N),D+=3}c.addGroup(p,D,S===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ra=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],x=[],_=[],m=[];for(let p=0;p<u;p++){let E=p*f-a;for(let b=0;b<c;b++){let S=b*h-r;x.push(S,-E,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let b=E+c*p,S=E+c*(p+1),w=E+1+c*(p+1),M=E+1+c*p;d.push(b,S,M),d.push(S,w,M)}this.setIndex(d),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Is=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new F,f=new F,d=[],x=[],_=[],m=[];for(let p=0;p<=n;p++){let E=[],b=p/n,S=0;p===0&&a===0?S=.5/t:p===n&&l===Math.PI&&(S=-.5/t);for(let w=0;w<=t;w++){let M=w/t;h.x=-e*Math.cos(s+M*r)*Math.sin(a+b*o),h.y=e*Math.cos(a+b*o),h.z=e*Math.sin(s+M*r)*Math.sin(a+b*o),x.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(M+S,1-b),E.push(c++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let b=u[p][E+1],S=u[p][E],w=u[p+1][E],M=u[p+1][E+1];(p!==0||a>0)&&d.push(b,S,M),(p!==n-1||l<Math.PI)&&d.push(S,w,M)}this.setIndex(d),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ia=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new F,h=new F,f=new F;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let _=x/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let _=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,E=(s+1)*d+x;a.push(_,m,E),a.push(m,p,E)}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var rn=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jt=class extends rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pa=class extends sn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jo=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function i0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function s0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Sf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Td(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jo=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ys,endingEnd:ys}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vs:r=e,o=2*t-n;break;case da:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vs:a=e,l=2*n-t;break;case da:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),_=x*x,m=_*x,p=-f*m+2*f*_-f*x,E=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*x+1,b=(-1-d)*m+(1.5+d)*_+.5*x,S=d*m-d*_;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+E*a[c+w]+b*a[l+w]+S*a[h+w];return r}},La=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Qo=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bo(t,this.TimeBufferType),this.values=Bo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bo(e.times,Array),values:Bo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return we("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&i0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let x=0;x!==n;++x){let _=t[h+x];if(_!==t[f+x]||_!==t[d+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Ts;var Ri=class extends fn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ss;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="color";var li=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};li.prototype.ValueTypeName="number";var el=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ci=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends fn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Ss;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};hi.prototype.ValueTypeName="vector";var Ps=class{constructor(e="",t=-1,n=[],s=Ql){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(a0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=s0(l);l=Sf(l,1,u),c=Sf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new li(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(we("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ke("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,x,_){if(d.length!==0){let m=[],p=[];Td(d,m,p,x),m.length!==0&&_.push(new h(f,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let _=0;_<f[x].morphTargets.length;_++)d[f[x].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let E=0;E!==f[x].morphTargets.length;++E){let b=f[x];m.push(b.time),p.push(b.morphTarget===_?1:0)}s.push(new li(".morphTargetInfluence["+_+"]",m,p))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(hi,d+".position",f,"pos",s),n(ci,d+".quaternion",f,"rot",s),n(hi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function r0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return li;case"vector":case"vector2":case"vector3":case"vector4":return hi;case"color":return Da;case"quaternion":return ci;case"bool":case"boolean":return Ri;case"string":return Ii}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function a0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=r0(i.type);if(i.times===void 0){let t=[],n=[];Td(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new tl,ui=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai={},sh=class extends Error{constructor(e,t){super(e),this.response=t}},Ir=class extends ui{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ri.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ai[e]!==void 0){Ai[e].push({onLoad:t,onProgress:n,onError:s});return}Ai[e]=[],Ai[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&we("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ai[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,x=d!==0,_=0,m=new ReadableStream({start(p){E();function E(){h.read().then(({done:b,value:S})=>{if(b)p.close();else{_+=S.byteLength;let w=new ProgressEvent("progress",{lengthComputable:x,loaded:_,total:d});for(let M=0,R=u.length;M<R;M++){let D=u[M];D.onProgress&&D.onProgress(w)}p.enqueue(S),E()}},b=>{p.error(b)})}}});return new Response(m)}else throw new sh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(x=>d.decode(x))}}}).then(c=>{ri.add(`file:${e}`,c);let u=Ai[e];delete Ai[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Ai[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ai[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=new WeakMap,nl=class extends ui{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ri.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=dr.get(a);h===void 0&&(h=[],dr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=gr("img");function l(){u(),t&&t(this);let h=dr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}dr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ri.remove(`image:${e}`);let f=dr.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(h)}dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Na=class extends ui{constructor(e){super(e)}load(e,t,n,s){let r=new Ft,a=new nl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ls=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends Ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jc=new ze,Tf=new F,wf=new F,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rh=class extends Fa{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Oa=class extends Ls{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Af=new ze,ha=new F,Qc=new F,ah=class extends Fa{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ha.setFromMatrixPosition(e.matrixWorld),n.position.copy(ha),Qc.copy(n.position),Qc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qc),n.updateMatrixWorld(),s.makeTranslation(-ha.x,-ha.y,-ha.z),Af.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Af,n.coordinateSystem,n.reversedDepth)}},Ds=class extends Ls{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pi=class extends va{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends Fa{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Li=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var eh=new WeakMap,Ba=class extends ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&we("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&we("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ri.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(eh.has(a)===!0)s&&s(eh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ri.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),eh.set(l,c),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var il=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var sl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Wt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Wt.multiplyQuaternionsFlat(e,a,e,t,e,n),Wt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Ch="\\[\\]\\.:\\/",o0=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",l0="[^"+Ch.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",Rh),h0=/(WCOD+)?/.source.replace("WCOD",l0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),f0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),d0=new RegExp("^"+c0+h0+u0+f0+"$"),p0=["material","materials","bones","map"],lh=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(e){let t=d0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=lh;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:ys,endingEnd:ys};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=od,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case cd:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Ql:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===ld;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===ad){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=vs,s.endingEnd=vs):(e?s.endingStart=this.zeroSlopeAtStart?vs:ys:s.endingStart=da,t?s.endingEnd=this.zeroSlopeAtEnd?vs:ys:s.endingEnd=da)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},m0=new Float32Array(1),ka=class extends ai{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,x=u[d];if(x!==void 0)++x.referenceCount,a[h]=x;else{if(x=a[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,l,d));continue}let _=t&&t._propertyBindings[h].binding.parsedPath;x=new sl(mt.create(n,d,_),f.ValueTypeName,f.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,l,d),a[h]=x}o[h].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new La(new Float32Array(2),new Float32Array(2),1,m0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ps.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Ql),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new rl(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ps.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Ef=new ze,Pr=class{constructor(e,t,n=0,s=1/0){this.ray=new ji(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ef),this}intersectObject(e,t=!0,n=[]){return ch(e,this,n,t),n.sort(Cf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ch(e[s],this,n,t);return n.sort(Cf),n}};function Cf(i,e){return i.distance-e.distance}function ch(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ch(r[a],e,t,!0)}}function Ih(i,e,t,n){let s=x0(n);switch(t){case vh:return i*e;case vl:return i*e/s.components*s.byteLength;case bl:return i*e/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case Sl:return i*e*2/s.components*s.byteLength;case bh:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Tl:return i*e*4/s.components*s.byteLength;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case wl:case El:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ql:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $l:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x0(i){switch(i){case jn:case xh:return{byteLength:1,components:1};case Dr:case gh:case Os:return{byteLength:2,components:1};case _l:case yl:return{byteLength:2,components:4};case ts:case gl:case On:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Zd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _0(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],_=h[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let _=h[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,L0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,D0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,G0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,W0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ax=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ux=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_x=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ig=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ag=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Eg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ug=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Og=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Hg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:y0,alphahash_pars_fragment:v0,alphamap_fragment:b0,alphamap_pars_fragment:M0,alphatest_fragment:S0,alphatest_pars_fragment:T0,aomap_fragment:w0,aomap_pars_fragment:A0,batching_pars_vertex:E0,batching_vertex:C0,begin_vertex:R0,beginnormal_vertex:I0,bsdfs:P0,iridescence_fragment:L0,bumpmap_pars_fragment:D0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:O0,color_fragment:B0,color_pars_fragment:k0,color_pars_vertex:z0,color_vertex:V0,common:G0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:Z0,colorspace_fragment:K0,colorspace_pars_fragment:J0,envmap_fragment:$0,envmap_common_pars_fragment:j0,envmap_pars_fragment:Q0,envmap_pars_vertex:ex,envmap_physical_pars_fragment:ux,envmap_vertex:tx,fog_vertex:nx,fog_pars_vertex:ix,fog_fragment:sx,fog_pars_fragment:rx,gradientmap_pars_fragment:ax,lightmap_pars_fragment:ox,lights_lambert_fragment:lx,lights_lambert_pars_fragment:cx,lights_pars_begin:hx,lights_toon_fragment:fx,lights_toon_pars_fragment:dx,lights_phong_fragment:px,lights_phong_pars_fragment:mx,lights_physical_fragment:xx,lights_physical_pars_fragment:gx,lights_fragment_begin:_x,lights_fragment_maps:yx,lights_fragment_end:vx,logdepthbuf_fragment:bx,logdepthbuf_pars_fragment:Mx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:Tx,map_fragment:wx,map_pars_fragment:Ax,map_particle_fragment:Ex,map_particle_pars_fragment:Cx,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Px,morphcolor_vertex:Lx,morphnormal_vertex:Dx,morphtarget_pars_vertex:Nx,morphtarget_vertex:Ux,normal_fragment_begin:Fx,normal_fragment_maps:Ox,normal_pars_fragment:Bx,normal_pars_vertex:kx,normal_vertex:zx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Wx,iridescence_pars_fragment:Xx,opaque_fragment:qx,packing:Yx,premultiplied_alpha_fragment:Zx,project_vertex:Kx,dithering_fragment:Jx,dithering_pars_fragment:$x,roughnessmap_fragment:jx,roughnessmap_pars_fragment:Qx,shadowmap_pars_fragment:eg,shadowmap_pars_vertex:tg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:ag,skinnormal_vertex:og,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:fg,transmission_pars_fragment:dg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:xg,worldpos_vertex:gg,background_vert:_g,background_frag:yg,backgroundCube_vert:vg,backgroundCube_frag:bg,cube_vert:Mg,cube_frag:Sg,depth_vert:Tg,depth_frag:wg,distanceRGBA_vert:Ag,distanceRGBA_frag:Eg,equirect_vert:Cg,equirect_frag:Rg,linedashed_vert:Ig,linedashed_frag:Pg,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ng,meshlambert_frag:Ug,meshmatcap_vert:Fg,meshmatcap_frag:Og,meshnormal_vert:Bg,meshnormal_frag:kg,meshphong_vert:zg,meshphong_frag:Vg,meshphysical_vert:Gg,meshphysical_frag:Hg,meshtoon_vert:Wg,meshtoon_frag:Xg,points_vert:qg,points_frag:Yg,shadow_vert:Zg,shadow_frag:Kg,sprite_vert:Jg,sprite_frag:$g},le={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},pi={basic:{uniforms:Qt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Qt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Le(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Qt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Qt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Qt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Le(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Qt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Qt([le.points,le.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Qt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Qt([le.common,le.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Qt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Qt([le.sprite,le.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Qt([le.common,le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Qt([le.lights,le.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};pi.physical={uniforms:Qt([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var tc={r:0,b:0,g:0},zs=new un,jg=new ze;function Qg(i,e,t,n,s,r,a){let o=new Le(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function x(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?t:e).get(S)),S}function _(b){let S=!1,w=x(b);w===null?p(o,l):w&&w.isColor&&(p(w,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,S){let w=x(S);w&&(w.isCubeTexture||w.mapping===za)?(u===void 0&&(u=new at(new Un(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:ks(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),zs.copy(S.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(zs)),u.material.toneMapped=nt.getTransfer(w.colorSpace)!==ut,(h!==w||f!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new at(new Ra(2,2),new Fn({name:"BackgroundMaterial",uniforms:ks(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=nt.getTransfer(w.colorSpace)!==ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,S){b.getRGB(tc,Eh(i)),n.buffers.color.setClear(tc.r,tc.g,tc.b,S,a)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:m,dispose:E}}function e_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,A,I,N,k){let G=!1,V=h(N,I,A);r!==V&&(r=V,c(r.object)),G=d(y,N,I,k),G&&x(y,N,I,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(y,A,I,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,A,I){let N=I.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let G=k[A.id];G===void 0&&(G={},k[A.id]=G);let V=G[N];return V===void 0&&(V=f(l()),G[N]=V),V}function f(y){let A=[],I=[],N=[];for(let k=0;k<t;k++)A[k]=0,I[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:N,object:y,attributes:{},index:null}}function d(y,A,I,N){let k=r.attributes,G=A.attributes,V=0,Z=I.getAttributes();for(let U in Z)if(Z[U].location>=0){let te=k[U],pe=G[U];if(pe===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor)),te===void 0||te.attribute!==pe||pe&&te.data!==pe.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function x(y,A,I,N){let k={},G=A.attributes,V=0,Z=I.getAttributes();for(let U in Z)if(Z[U].location>=0){let te=G[U];te===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(te=y.instanceColor));let pe={};pe.attribute=te,te&&te.data&&(pe.data=te.data),k[U]=pe,V++}r.attributes=k,r.attributesNum=V,r.index=N}function _(){let y=r.newAttributes;for(let A=0,I=y.length;A<I;A++)y[A]=0}function m(y){p(y,0)}function p(y,A){let I=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;I[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),k[y]!==A&&(i.vertexAttribDivisor(y,A),k[y]=A)}function E(){let y=r.newAttributes,A=r.enabledAttributes;for(let I=0,N=A.length;I<N;I++)A[I]!==y[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function b(y,A,I,N,k,G,V){V===!0?i.vertexAttribIPointer(y,A,I,k,G):i.vertexAttribPointer(y,A,I,N,k,G)}function S(y,A,I,N){_();let k=N.attributes,G=I.getAttributes(),V=A.defaultAttributeValues;for(let Z in G){let U=G[Z];if(U.location>=0){let J=k[Z];if(J===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){let te=J.normalized,pe=J.itemSize,Be=e.get(J);if(Be===void 0)continue;let $e=Be.buffer,Ge=Be.type,et=Be.bytesPerElement,q=Ge===i.INT||Ge===i.UNSIGNED_INT||J.gpuType===gl;if(J.isInterleavedBufferAttribute){let K=J.data,ce=K.stride,De=J.offset;if(K.isInstancedInterleavedBuffer){for(let Te=0;Te<U.locationSize;Te++)p(U.location+Te,K.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Te=0;Te<U.locationSize;Te++)m(U.location+Te);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Te=0;Te<U.locationSize;Te++)b(U.location+Te,pe/U.locationSize,Ge,te,ce*et,(De+pe/U.locationSize*Te)*et,q)}else{if(J.isInstancedBufferAttribute){for(let K=0;K<U.locationSize;K++)p(U.location+K,J.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let K=0;K<U.locationSize;K++)m(U.location+K);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let K=0;K<U.locationSize;K++)b(U.location+K,pe/U.locationSize,Ge,te,pe*et,pe/U.locationSize*K*et,q)}}else if(V!==void 0){let te=V[Z];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(U.location,te);break;case 3:i.vertexAttrib3fv(U.location,te);break;case 4:i.vertexAttrib4fv(U.location,te);break;default:i.vertexAttrib1fv(U.location,te)}}}}E()}function w(){D();for(let y in n){let A=n[y];for(let I in A){let N=A[I];for(let k in N)u(N[k].object),delete N[k];delete A[I]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let I in A){let N=A[I];for(let k in N)u(N[k].object),delete N[k];delete A[I]}delete n[y.id]}function R(y){for(let A in n){let I=n[A];if(I[y.id]===void 0)continue;let N=I[y.id];for(let k in N)u(N[k].object),delete N[k];delete I[y.id]}}function D(){g(),a=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:g,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function t_(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)a(c[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let x=0;for(let _=0;_<h;_++)x+=u[_]*f[_];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function n_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let D=R===Os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==On&&!D)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(we("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:w,maxSamples:M}}function i_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let E=r?0:n,b=E*4,S=p.clippingState||null;l.value=S,S=u(x,f,b,d);for(let w=0;w!==b;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,x){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let p=d+_*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,S=d;b!==_;++b,S+=4)a.copy(h[b]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function s_(i){let e=new WeakMap;function t(a,o){return o===pl?a.mapping=Ns:o===ml&&(a.mapping=Us),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pl||o===ml)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Yo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ns=4,Ad=[.125,.215,.35,.446,.526,.582],Gs=20,r_=256,qa=new Pi,Ed=new Le,Ph=null,Lh=0,Dh=0,Nh=!1,a_=new F,kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=a_}=r;Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ph,Lh,Dh),this._renderer.xr.enabled=Nh,e.scissorTest=!1,Or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Os,format:wn,colorSpace:qt,depthBuffer:!1},s=Cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=o_(r)),this._blurMaterial=c_(r,e,t),this._ggxMaterial=l_(r,e,t)}return s}_compileMaterial(e){let t=new at(new Pt,e);this._renderer.compile(t,qa)}_sceneToCubeUV(e,t,n,s,r){let l=new Gt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Ed),h.toneMapping=Di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new at(new Un,new Tn({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,E=e.background;E?E.isColor&&(m.color.copy(E),e.background=null,p=!0):(m.color.copy(Ed),p=!0);for(let b=0;b<6;b++){let S=b%3;S===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):S===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let w=this._cubeSize;Or(s,S*w,b>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(_,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ns||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Or(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,qa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=.05+c*.95,d=h*f,{_lodMax:x}=this,_=this._sizeLods[n],m=3*_*(n>x-ns?n-x+ns:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=x-t,Or(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,qa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,Or(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,qa)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ke("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[s];h.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gs-1),_=r/x,m=isFinite(r)?1+Math.floor(u*_):Gs;m>Gs&&we(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);let p=[],E=0;for(let R=0;R<Gs;++R){let D=R/_,g=Math.exp(-D*D/2);p.push(g),R===0?E+=g:R<m&&(E+=2*g)}for(let R=0;R<p.length;R++)p[R]=p[R]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=x,f.mipInt.value=b-n;let S=this._sizeLods[s],w=3*S*(s>b-ns?s-b+ns:0),M=4*(this._cubeSize-S);Or(t,w,M,3*S,2*S),l.setRenderTarget(t),l.render(h,qa)}};function o_(i){let e=[],t=[],n=[],s=i,r=i-ns+1+Ad.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ns?l=Ad[a-i+ns-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,_=3,m=2,p=1,E=new Float32Array(_*x*d),b=new Float32Array(m*x*d),S=new Float32Array(p*x*d);for(let M=0;M<d;M++){let R=M%3*2/3-1,D=M>2?0:-1,g=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];E.set(g,_*x*M),b.set(f,m*x*M);let y=[M,M,M,M,M,M];S.set(y,p*x*M)}let w=new Pt;w.setAttribute("position",new Nt(E,_)),w.setAttribute("uv",new Nt(b,m)),w.setAttribute("faceIndex",new Nt(S,p)),n.push(new at(w,null)),s>ns&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Cd(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function l_(i,e,t){return new Fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:r_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function c_(i,e,t){let n=new Float32Array(Gs),s=new F(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Rd(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Id(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function sc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function h_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===pl||l===ml,u=l===Ns||l===Us;if(c||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new kr(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new kr(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function u_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yr("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,e,t,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,x=h.attributes.position,_=0;if(d!==null){let E=d.array;_=d.version;for(let b=0,S=E.length;b<S;b+=3){let w=E[b+0],M=E[b+1],R=E[b+2];f.push(w,M,M,R,R,w)}}else if(x!==void 0){let E=x.array;_=x.version;for(let b=0,S=E.length/3-1;b<S;b+=3){let w=b+0,M=b+1,R=b+2;f.push(w,M,M,R,R,w)}}else return;let m=new(wh(f)?ya:_a)(f,1);m.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function d_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*a,x),t.update(d,n,x))}function u(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,n,1)}function h(f,d,x,_){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,x);let p=0;for(let E=0;E<x;E++)p+=d[E]*_[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function p_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let g=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",g)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],b=0;d===!0&&(b=1),x===!0&&(b=2),_===!0&&(b=3);let S=o.attributes.position.count*b,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*w*4*h),R=new ga(M,S,w,h);R.type=On,R.needsUpdate=!0;let D=b*4;for(let y=0;y<h;y++){let A=m[y],I=p[y],N=E[y],k=S*w*4*y;for(let G=0;G<A.count;G++){let V=G*D;d===!0&&(s.fromBufferAttribute(A,G),M[k+V+0]=s.x,M[k+V+1]=s.y,M[k+V+2]=s.z,M[k+V+3]=0),x===!0&&(s.fromBufferAttribute(I,G),M[k+V+4]=s.x,M[k+V+5]=s.y,M[k+V+6]=s.z,M[k+V+7]=0),_===!0&&(s.fromBufferAttribute(N,G),M[k+V+8]=s.x,M[k+V+9]=s.y,M[k+V+10]=s.z,M[k+V+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new We(S,w)},n.set(o,f),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function x_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Kd=new Ft,Pd=new Ea(1,1),Jd=new ga,$d=new Xo,jd=new ba,Ld=[],Dd=[],Nd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ld[s];if(r===void 0&&(r=new Float32Array(s),Ld[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rc(i,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function g_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function b_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),Bt(t,n)}}function M_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),Bt(t,n)}}function S_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),Bt(t,n)}}function T_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function C_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function L_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pd.compareFunction=Sh,r=Pd):r=Kd,t.setTexture2D(e||r,s)}function D_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$d,s)}function N_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jd,s)}function U_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jd,s)}function F_(i){switch(i){case 5126:return g_;case 35664:return __;case 35665:return y_;case 35666:return v_;case 35674:return b_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return T_;case 35667:case 35671:return w_;case 35668:case 35672:return A_;case 35669:case 35673:return E_;case 5125:return C_;case 36294:return R_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}function O_(i,e){i.uniform1fv(this.addr,e)}function B_(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function k_(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function z_(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function V_(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G_(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function H_(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function W_(i,e){i.uniform1iv(this.addr,e)}function X_(i,e){i.uniform2iv(this.addr,e)}function q_(i,e){i.uniform3iv(this.addr,e)}function Y_(i,e){i.uniform4iv(this.addr,e)}function Z_(i,e){i.uniform1uiv(this.addr,e)}function K_(i,e){i.uniform2uiv(this.addr,e)}function J_(i,e){i.uniform3uiv(this.addr,e)}function $_(i,e){i.uniform4uiv(this.addr,e)}function j_(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kd,r[a])}function Q_(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$d,r[a])}function ey(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||jd,r[a])}function ty(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jd,r[a])}function ny(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return k_;case 35666:return z_;case 35674:return V_;case 35675:return G_;case 35676:return H_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return K_;case 36295:return J_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}var Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F_(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ny(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Od(i,e){i.seq.push(e),i.map[e.id]=e}function iy(i,e,t){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Od(t,c===void 0?new Fh(o,i,e):new Oh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Bh(o),Od(t,h)),t=h}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);iy(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Bd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sy=37297,ry=0;function ay(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kd=new Ve;function oy(i){nt._getMatrix(kd,nt.workingColorSpace,i);let e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case pa:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ay(i.getShaderSource(e),o)}else return r}function ly(i,e){let t=oy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cy(i,e){let t;switch(e){case jf:t="Linear";break;case Qf:t="Reinhard";break;case ed:t="Cineon";break;case td:t="ACESFilmic";break;case id:t="AgX";break;case sd:t="Neutral";break;case nd:t="Custom";break;default:we("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nc=new F;function hy(){nt.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function fy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ya(i){return i!==""}function Vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var py=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(py,xy)}var my=new Map;function xy(i,e){let t=qe[e];if(t===void 0){let n=my.get(e);if(n!==void 0)t=qe[n],we('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kh(t)}var gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(gy,_y)}function _y(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function vy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Us:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function by(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Us&&(e="ENVMAP_MODE_REFRACTION"),e}function My(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dl:e="ENVMAP_BLENDING_MULTIPLY";break;case Jf:e="ENVMAP_BLENDING_MIX";break;case $f:e="ENVMAP_BLENDING_ADD";break}return e}function Sy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ty(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=yy(t),c=vy(t),u=by(t),h=My(t),f=Sy(t),d=uy(t),x=fy(r),_=s.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ya).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(m=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?qe.tonemapping_pars_fragment:"",t.toneMapping!==Di?cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,ly("linearToOutputTexel",t.outputColorSpace),hy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),a=kh(a),a=Vd(a,t),a=Gd(a,t),o=kh(o),o=Vd(o,t),o=Gd(o,t),a=Hd(a),o=Hd(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=E+m+a,S=E+p+o,w=Bd(s,s.VERTEX_SHADER,b),M=Bd(s,s.FRAGMENT_SHADER,S);s.attachShader(_,w),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(M)||"",G=I.trim(),V=N.trim(),Z=k.trim(),U=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,M);else{let te=zd(s,w,"vertex"),pe=zd(s,M,"fragment");Ke("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+te+`
`+pe)}else G!==""?we("WebGLProgram: Program Info Log:",G):(V===""||Z==="")&&(J=!1);J&&(A.diagnostics={runnable:U,programLog:G,vertexShader:{log:V,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(w),s.deleteShader(M),D=new Br(s,_),g=dy(s,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let g;this.getAttributes=function(){return g===void 0&&R(this),g};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,sy)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ry++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=M,this}var wy=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=wy++,this.code=e,this.usedTimes=0}};function Ay(i,e,t,n,s,r,a){let o=new br,l=new zh,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,y,A,I,N){let k=I.fog,G=N.geometry,V=g.isMeshStandardMaterial?I.environment:null,Z=(g.isMeshStandardMaterial?t:e).get(g.envMap||V),U=Z&&Z.mapping===za?Z.image.height:null,J=x[g.type];g.precision!==null&&(d=s.getMaxPrecision(g.precision),d!==g.precision&&we("WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));let te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pe=te!==void 0?te.length:0,Be=0;G.morphAttributes.position!==void 0&&(Be=1),G.morphAttributes.normal!==void 0&&(Be=2),G.morphAttributes.color!==void 0&&(Be=3);let $e,Ge,et,q;if(J){let dt=pi[J];$e=dt.vertexShader,Ge=dt.fragmentShader}else $e=g.vertexShader,Ge=g.fragmentShader,l.update(g),et=l.getVertexShaderID(g),q=l.getFragmentShaderID(g);let K=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),De=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,Ye=!!g.map,Lt=!!g.matcap,Xe=!!Z,xt=!!g.aoMap,P=!!g.lightMap,Ze=!!g.bumpMap,He=!!g.normalMap,ft=!!g.displacementMap,ge=!!g.emissiveMap,ct=!!g.metalnessMap,Se=!!g.roughnessMap,Ae=g.anisotropy>0,C=g.clearcoat>0,v=g.dispersion>0,z=g.iridescence>0,Y=g.sheen>0,Q=g.transmission>0,X=Ae&&!!g.anisotropyMap,be=C&&!!g.clearcoatMap,oe=C&&!!g.clearcoatNormalMap,Me=C&&!!g.clearcoatRoughnessMap,_e=z&&!!g.iridescenceMap,ee=z&&!!g.iridescenceThicknessMap,se=Y&&!!g.sheenColorMap,Ue=Y&&!!g.sheenRoughnessMap,Pe=!!g.specularMap,me=!!g.specularColorMap,Oe=!!g.specularIntensityMap,L=Q&&!!g.transmissionMap,he=Q&&!!g.thicknessMap,re=!!g.gradientMap,ae=!!g.alphaMap,ne=g.alphaTest>0,$=!!g.alphaHash,ye=!!g.extensions,ke=Di;g.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ke=i.toneMapping);let vt={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:$e,fragmentShader:Ge,defines:g.defines,customVertexShaderID:et,customFragmentShaderID:q,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:De,instancingColor:De&&N.instanceColor!==null,instancingMorph:De&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:qt,alphaToCoverage:!!g.alphaToCoverage,map:Ye,matcap:Lt,envMap:Xe,envMapMode:Xe&&Z.mapping,envMapCubeUVHeight:U,aoMap:xt,lightMap:P,bumpMap:Ze,normalMap:He,displacementMap:f&&ft,emissiveMap:ge,normalMapObjectSpace:He&&g.normalMapType===fd,normalMapTangentSpace:He&&g.normalMapType===ec,metalnessMap:ct,roughnessMap:Se,anisotropy:Ae,anisotropyMap:X,clearcoat:C,clearcoatMap:be,clearcoatNormalMap:oe,clearcoatRoughnessMap:Me,dispersion:v,iridescence:z,iridescenceMap:_e,iridescenceThicknessMap:ee,sheen:Y,sheenColorMap:se,sheenRoughnessMap:Ue,specularMap:Pe,specularColorMap:me,specularIntensityMap:Oe,transmission:Q,transmissionMap:L,thicknessMap:he,gradientMap:re,opaque:g.transparent===!1&&g.blending===bs&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:ne,alphaHash:$,combine:g.combine,mapUv:Ye&&_(g.map.channel),aoMapUv:xt&&_(g.aoMap.channel),lightMapUv:P&&_(g.lightMap.channel),bumpMapUv:Ze&&_(g.bumpMap.channel),normalMapUv:He&&_(g.normalMap.channel),displacementMapUv:ft&&_(g.displacementMap.channel),emissiveMapUv:ge&&_(g.emissiveMap.channel),metalnessMapUv:ct&&_(g.metalnessMap.channel),roughnessMapUv:Se&&_(g.roughnessMap.channel),anisotropyMapUv:X&&_(g.anisotropyMap.channel),clearcoatMapUv:be&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:se&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(g.sheenRoughnessMap.channel),specularMapUv:Pe&&_(g.specularMap.channel),specularColorMapUv:me&&_(g.specularColorMap.channel),specularIntensityMapUv:Oe&&_(g.specularIntensityMap.channel),transmissionMapUv:L&&_(g.transmissionMap.channel),thicknessMapUv:he&&_(g.thicknessMap.channel),alphaMapUv:ae&&_(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(He||Ae),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Ye||ae),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ce,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Be,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ye&&g.map.isVideoTexture===!0&&nt.getTransfer(g.map.colorSpace)===ut,decodeVideoTextureEmissive:ge&&g.emissiveMap.isVideoTexture===!0&&nt.getTransfer(g.emissiveMap.colorSpace)===ut,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===dn,flipSided:g.side===Zt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ye&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&g.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function p(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)y.push(A),y.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(E(y,g),b(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function E(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function b(g,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),g.push(o.mask)}function S(g){let y=x[g.type],A;if(y){let I=pi[y];A=Sd.clone(I.uniforms)}else A=g.uniforms;return A}function w(g,y){let A;for(let I=0,N=u.length;I<N;I++){let k=u[I];if(k.cacheKey===y){A=k,++A.usedTimes;break}}return A===void 0&&(A=new Ty(i,y,g,r),u.push(A)),A}function M(g){if(--g.usedTimes===0){let y=u.indexOf(g);u[y]=u[u.length-1],u.pop(),g.destroy()}}function R(g){l.remove(g)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:u,dispose:D}}function Ey(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,f,d,x,_,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function o(h,f,d,x,_,m){let p=a(h,f,d,x,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,x,_,m){let p=a(h,f,d,x,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||Cy),n.length>1&&n.sort(f||Xd),s.length>1&&s.sort(f||Xd)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Ry(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new qd,i.set(n,[a])):s>=r.length?(a=new qd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Iy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Le};break;case"SpotLight":t={position:new F,direction:new F,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Py(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ly=0;function Dy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ny(i){let e=new Iy,t=Py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new ze,a=new ze;function o(c){let u=0,h=0,f=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let d=0,x=0,_=0,m=0,p=0,E=0,b=0,S=0,w=0,M=0,R=0;c.sort(Dy);for(let g=0,y=c.length;g<y;g++){let A=c[g],I=A.color,N=A.intensity,k=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=I.r*N,h+=I.g*N,f+=I.b*N;else if(A.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(A.sh.coefficients[V],N);R++}else if(A.isDirectionalLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,U=t.get(A);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=A.shadow.matrix,E++}n.directional[d]=V,d++}else if(A.isSpotLight){let V=e.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(I).multiplyScalar(N),V.distance=k,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,n.spot[_]=V;let Z=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,Z.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[_]=Z.matrix,A.castShadow){let U=t.get(A);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=G,S++}_++}else if(A.isRectAreaLight){let V=e.get(A);V.color.copy(I).multiplyScalar(N),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=V,m++}else if(A.isPointLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let Z=A.shadow,U=t.get(A);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,U.shadowCameraNear=Z.camera.near,U.shadowCameraFar=Z.camera.far,n.pointShadow[x]=U,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=A.shadow.matrix,b++}n.point[x]=V,x++}else if(A.isHemisphereLight){let V=e.get(A);V.skyColor.copy(A.color).multiplyScalar(N),V.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==x||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==E||D.numPointShadows!==b||D.numSpotShadows!==S||D.numSpotMaps!==w||D.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=R,D.directionalLength=d,D.pointLength=x,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=E,D.numPointShadows=b,D.numSpotShadows=S,D.numSpotMaps=w,D.numLightProbes=R,n.version=Ly++)}function l(c,u){let h=0,f=0,d=0,x=0,_=0,m=u.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let b=c[p];if(b.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(b.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let S=n.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Yd(i){let e=new Ny(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Uy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yd(i),e.set(s,[o])):r>=a.length?(o=new Yd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function By(i,e,t){let n=new Er,s=new We,r=new We,a=new rt,o=new Jo({depthPacking:ud}),l=new $o,c={},u=t.maxTextureSize,h={[Jn]:Zt,[Zt]:Jn,[dn]:dn},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Fy,fragmentShader:Oy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new Pt;x.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new at(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let p=this.type;this.render=function(M,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let g=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(di),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=p!==fi&&this.type===fi,k=p===fi&&this.type!==fi;for(let G=0,V=M.length;G<V;G++){let Z=M[G],U=Z.shadow;if(U===void 0){we("WebGLShadowMap:",Z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let J=U.getFrameExtents();if(s.multiply(J),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,U.mapSize.y=r.y)),U.map===null||N===!0||k===!0){let pe=this.type!==fi?{minFilter:Xt,magFilter:Xt}:{};U.map!==null&&U.map.dispose(),U.map=new oi(s.x,s.y,pe),U.map.texture.name=Z.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let te=U.getViewportCount();for(let pe=0;pe<te;pe++){let Be=U.getViewport(pe);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),I.viewport(a),U.updateMatrices(Z,pe),n=U.getFrustum(),S(R,D,U.camera,Z,this.type)}U.isPointLightShadow!==!0&&this.type===fi&&E(U,D),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(g,y,A)};function E(M,R){let D=e.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(R,null,D,f,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(R,null,D,d,_,null)}function b(M,R,D,g){let y=null,A=D.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)y=A;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let I=y.uuid,N=R.uuid,k=c[I];k===void 0&&(k={},c[I]=k);let G=k[N];G===void 0&&(G=y.clone(),k[N]=G,R.addEventListener("dispose",w)),y=G}if(y.visible=R.visible,y.wireframe=R.wireframe,g===fi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:h[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=i.properties.get(y);I.light=D}return y}function S(M,R,D,g,y){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===fi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,M.matrixWorld);let N=e.update(M),k=M.material;if(Array.isArray(k)){let G=N.groups;for(let V=0,Z=G.length;V<Z;V++){let U=G[V],J=k[U.materialIndex];if(J&&J.visible){let te=b(M,J,g,y);M.onBeforeShadow(i,M,R,D,N,te,U),i.renderBufferDirect(D,null,N,te,M,U),M.onAfterShadow(i,M,R,D,N,te,U)}}}else if(k.visible){let G=b(M,k,g,y);M.onBeforeShadow(i,M,R,D,N,G,null),i.renderBufferDirect(D,null,N,G,M,null),M.onAfterShadow(i,M,R,D,N,G,null)}}let I=M.children;for(let N=0,k=I.length;N<k;N++)S(I[N],R,D,g,y)}function w(M){M.target.removeEventListener("dispose",w);for(let D in c){let g=c[D],y=M.target.uuid;y in g&&(g[y].dispose(),delete g[y])}}}var ky={[al]:ol,[ll]:ul,[cl]:fl,[Ms]:hl,[ol]:al,[ul]:ll,[fl]:cl,[hl]:Ms};function zy(i,e){function t(){let L=!1,he=new rt,re=null,ae=new rt(0,0,0,0);return{setMask:function(ne){re!==ne&&!L&&(i.colorMask(ne,ne,ne,ne),re=ne)},setLocked:function(ne){L=ne},setClear:function(ne,$,ye,ke,vt){vt===!0&&(ne*=ke,$*=ke,ye*=ke),he.set(ne,$,ye,ke),ae.equals(he)===!1&&(i.clearColor(ne,$,ye,ke),ae.copy(he))},reset:function(){L=!1,re=null,ae.set(-1,0,0,0)}}}function n(){let L=!1,he=!1,re=null,ae=null,ne=null;return{setReversed:function($){if(he!==$){let ye=e.get("EXT_clip_control");$?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),he=$;let ke=ne;ne=null,this.setClear(ke)}},getReversed:function(){return he},setTest:function($){$?K(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function($){re!==$&&!L&&(i.depthMask($),re=$)},setFunc:function($){if(he&&($=ky[$]),ae!==$){switch($){case al:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=$}},setLocked:function($){L=$},setClear:function($){ne!==$&&(he&&($=1-$),i.clearDepth($),ne=$)},reset:function(){L=!1,re=null,ae=null,ne=null,he=!1}}}function s(){let L=!1,he=null,re=null,ae=null,ne=null,$=null,ye=null,ke=null,vt=null;return{setTest:function(dt){L||(dt?K(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(dt){he!==dt&&!L&&(i.stencilMask(dt),he=dt)},setFunc:function(dt,ii,Hn){(re!==dt||ae!==ii||ne!==Hn)&&(i.stencilFunc(dt,ii,Hn),re=dt,ae=ii,ne=Hn)},setOp:function(dt,ii,Hn){($!==dt||ye!==ii||ke!==Hn)&&(i.stencilOp(dt,ii,Hn),$=dt,ye=ii,ke=Hn)},setLocked:function(dt){L=dt},setClear:function(dt){vt!==dt&&(i.clearStencil(dt),vt=dt)},reset:function(){L=!1,he=null,re=null,ae=null,ne=null,$=null,ye=null,ke=null,vt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,_=!1,m=null,p=null,E=null,b=null,S=null,w=null,M=null,R=new Le(0,0,0),D=0,g=!1,y=null,A=null,I=null,N=null,k=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(U)[1]),V=Z>=1):U.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),V=Z>=2);let J=null,te={},pe=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),$e=new rt().fromArray(pe),Ge=new rt().fromArray(Be);function et(L,he,re,ae){let ne=new Uint8Array(4),$=i.createTexture();i.bindTexture(L,$),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<re;ye++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(he+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return $}let q={};q[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Ms),Ze(!1),He(hh),K(i.CULL_FACE),xt(di);function K(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function ce(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function De(L,he){return h[L]!==he?(i.bindFramebuffer(L,he),h[L]=he,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=he),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Te(L,he){let re=d,ae=!1;if(L){re=f.get(he),re===void 0&&(re=[],f.set(he,re));let ne=L.textures;if(re.length!==ne.length||re[0]!==i.COLOR_ATTACHMENT0){for(let $=0,ye=ne.length;$<ye;$++)re[$]=i.COLOR_ATTACHMENT0+$;re.length=ne.length,ae=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ae=!0);ae&&i.drawBuffers(re)}function Ye(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let Lt={[Ji]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[Nf]:i.FUNC_REVERSE_SUBTRACT};Lt[Uf]=i.MIN,Lt[Ff]=i.MAX;let Xe={[Of]:i.ZERO,[Bf]:i.ONE,[kf]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[Vf]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Gf]:i.ONE_MINUS_DST_ALPHA,[qf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Zf]:i.CONSTANT_ALPHA,[Kf]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(L,he,re,ae,ne,$,ye,ke,vt,dt){if(L===di){_===!0&&(ce(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),L!==Lf){if(L!==m||dt!==g){if((p!==Ji||S!==Ji)&&(i.blendEquation(i.FUNC_ADD),p=Ji,S=Ji),dt)switch(L){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fh:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",L);break}else switch(L){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",L);break}E=null,b=null,w=null,M=null,R.set(0,0,0),D=0,m=L,g=dt}return}ne=ne||he,$=$||re,ye=ye||ae,(he!==p||ne!==S)&&(i.blendEquationSeparate(Lt[he],Lt[ne]),p=he,S=ne),(re!==E||ae!==b||$!==w||ye!==M)&&(i.blendFuncSeparate(Xe[re],Xe[ae],Xe[$],Xe[ye]),E=re,b=ae,w=$,M=ye),(ke.equals(R)===!1||vt!==D)&&(i.blendColor(ke.r,ke.g,ke.b,vt),R.copy(ke),D=vt),m=L,g=!1}function P(L,he){L.side===dn?ce(i.CULL_FACE):K(i.CULL_FACE);let re=L.side===Zt;he&&(re=!re),Ze(re),L.blending===bs&&L.transparent===!1?xt(di):xt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ae=L.stencilWrite;o.setTest(ae),ae&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ge(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function He(L){L!==Rf?(K(i.CULL_FACE),L!==A&&(L===hh?i.cullFace(i.BACK):L===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),A=L}function ft(L){L!==I&&(V&&i.lineWidth(L),I=L)}function ge(L,he,re){L?(K(i.POLYGON_OFFSET_FILL),(N!==he||k!==re)&&(i.polygonOffset(he,re),N=he,k=re)):ce(i.POLYGON_OFFSET_FILL)}function ct(L){L?K(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Se(L){L===void 0&&(L=i.TEXTURE0+G-1),J!==L&&(i.activeTexture(L),J=L)}function Ae(L,he,re){re===void 0&&(J===null?re=i.TEXTURE0+G-1:re=J);let ae=te[re];ae===void 0&&(ae={type:void 0,texture:void 0},te[re]=ae),(ae.type!==L||ae.texture!==he)&&(J!==re&&(i.activeTexture(re),J=re),i.bindTexture(L,he||q[L]),ae.type=L,ae.texture=he)}function C(){let L=te[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function Y(){try{i.texSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Q(){try{i.texSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function oe(){try{i.texStorage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Me(){try{i.texStorage3D(...arguments)}catch(L){L("WebGLState:",L)}}function _e(){try{i.texImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function ee(){try{i.texImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function se(L){$e.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$e.copy(L))}function Ue(L){Ge.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ge.copy(L))}function Pe(L,he){let re=c.get(he);re===void 0&&(re=new WeakMap,c.set(he,re));let ae=re.get(L);ae===void 0&&(ae=i.getUniformBlockIndex(he,L.name),re.set(L,ae))}function me(L,he){let ae=c.get(he).get(L);l.get(he)!==ae&&(i.uniformBlockBinding(he,ae,L.__bindingPointIndex),l.set(he,ae))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},J=null,te={},h={},f=new WeakMap,d=[],x=null,_=!1,m=null,p=null,E=null,b=null,S=null,w=null,M=null,R=new Le(0,0,0),D=0,g=!1,y=null,A=null,I=null,N=null,k=null,$e.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ce,bindFramebuffer:De,drawBuffers:Te,useProgram:Ye,setBlending:xt,setMaterial:P,setFlipSided:Ze,setCullFace:He,setLineWidth:ft,setPolygonOffset:ge,setScissorTest:ct,activeTexture:Se,bindTexture:Ae,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:z,texImage2D:_e,texImage3D:ee,updateUBOMapping:Pe,uniformBlockBinding:me,texStorage2D:oe,texStorage3D:Me,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:be,scissor:se,viewport:Ue,reset:Oe}}function Vy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,v){return d?new OffscreenCanvas(C,v):gr("canvas")}function _(C,v,z){let Y=1,Q=Ae(C);if((Q.width>z||Q.height>z)&&(Y=z/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let X=Math.floor(Y*Q.width),be=Math.floor(Y*Q.height);h===void 0&&(h=x(X,be));let oe=v?x(X,be):h;return oe.width=X,oe.height=be,oe.getContext("2d").drawImage(C,0,0,X,be),we("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+be+")."),oe}else return"data"in C&&we("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,v,z,Y,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X=v;if(v===i.RED&&(z===i.FLOAT&&(X=i.R32F),z===i.HALF_FLOAT&&(X=i.R16F),z===i.UNSIGNED_BYTE&&(X=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.R8UI),z===i.UNSIGNED_SHORT&&(X=i.R16UI),z===i.UNSIGNED_INT&&(X=i.R32UI),z===i.BYTE&&(X=i.R8I),z===i.SHORT&&(X=i.R16I),z===i.INT&&(X=i.R32I)),v===i.RG&&(z===i.FLOAT&&(X=i.RG32F),z===i.HALF_FLOAT&&(X=i.RG16F),z===i.UNSIGNED_BYTE&&(X=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RG8UI),z===i.UNSIGNED_SHORT&&(X=i.RG16UI),z===i.UNSIGNED_INT&&(X=i.RG32UI),z===i.BYTE&&(X=i.RG8I),z===i.SHORT&&(X=i.RG16I),z===i.INT&&(X=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGB8UI),z===i.UNSIGNED_SHORT&&(X=i.RGB16UI),z===i.UNSIGNED_INT&&(X=i.RGB32UI),z===i.BYTE&&(X=i.RGB8I),z===i.SHORT&&(X=i.RGB16I),z===i.INT&&(X=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),z===i.UNSIGNED_INT&&(X=i.RGBA32UI),z===i.BYTE&&(X=i.RGBA8I),z===i.SHORT&&(X=i.RGBA16I),z===i.INT&&(X=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),v===i.RGBA){let be=Q?pa:nt.getTransfer(Y);z===i.FLOAT&&(X=i.RGBA32F),z===i.HALF_FLOAT&&(X=i.RGBA16F),z===i.UNSIGNED_BYTE&&(X=be===ut?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function S(C,v){let z;return C?v===null||v===ts||v===Nr?z=i.DEPTH24_STENCIL8:v===On?z=i.DEPTH32F_STENCIL8:v===Dr&&(z=i.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ts||v===Nr?z=i.DEPTH_COMPONENT24:v===On?z=i.DEPTH_COMPONENT32F:v===Dr&&(z=i.DEPTH_COMPONENT16),z}function w(C,v){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xt&&C.minFilter!==Ut?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function M(C){let v=C.target;v.removeEventListener("dispose",M),D(v),v.isVideoTexture&&u.delete(v)}function R(C){let v=C.target;v.removeEventListener("dispose",R),y(v)}function D(C){let v=n.get(C);if(v.__webglInit===void 0)return;let z=C.source,Y=f.get(z);if(Y){let Q=Y[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&g(C),Object.keys(Y).length===0&&f.delete(z)}n.remove(C)}function g(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let z=C.source,Y=f.get(z);delete Y[v.__cacheKey],a.memory.textures--}function y(C){let v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let Q=0;Q<v.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let z=C.textures;for(let Y=0,Q=z.length;Y<Q;Y++){let X=n.get(z[Y]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(z[Y])}n.remove(C)}let A=0;function I(){A=0}function N(){let C=A;return C>=s.maxTextures&&we("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),A+=1,C}function k(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function G(C,v){let z=n.get(C);if(C.isVideoTexture&&ct(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let Y=C.image;if(Y===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,C,v);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function V(C,v){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){q(z,C,v);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function Z(C,v){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){q(z,C,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function U(C,v){let z=n.get(C);if(C.version>0&&z.__version!==C.version){K(z,C,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let J={[$i]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},te={[Xt]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[Lr]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},pe={[dd]:i.NEVER,[yd]:i.ALWAYS,[pd]:i.LESS,[Sh]:i.LEQUAL,[md]:i.EQUAL,[_d]:i.GEQUAL,[xd]:i.GREATER,[gd]:i.NOTEQUAL};function Be(C,v){if(v.type===On&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ut||v.magFilter===Lr||v.magFilter===Fs||v.magFilter===$n||v.minFilter===Ut||v.minFilter===Lr||v.minFilter===Fs||v.minFilter===$n)&&we("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,J[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,J[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,J[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,te[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,te[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xt||v.minFilter!==Fs&&v.minFilter!==$n||v.type===On&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function $e(C,v){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",M));let Y=v.source,Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));let X=k(v);if(X!==C.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[X].usedTimes++;let be=Q[C.__cacheKey];be!==void 0&&(Q[C.__cacheKey].usedTimes--,be.usedTimes===0&&g(v)),C.__cacheKey=X,C.__webglTexture=Q[X].texture}return z}function Ge(C,v,z){return Math.floor(Math.floor(C/z)/v)}function et(C,v,z,Y){let X=C.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,Y,v.data);else{X.sort((ee,se)=>ee.start-se.start);let be=0;for(let ee=1;ee<X.length;ee++){let se=X[be],Ue=X[ee],Pe=se.start+se.count,me=Ge(Ue.start,v.width,4),Oe=Ge(se.start,v.width,4);Ue.start<=Pe+1&&me===Oe&&Ge(Ue.start+Ue.count-1,v.width,4)===me?se.count=Math.max(se.count,Ue.start+Ue.count-se.start):(++be,X[be]=Ue)}X.length=be+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),_e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ee=0,se=X.length;ee<se;ee++){let Ue=X[ee],Pe=Math.floor(Ue.start/4),me=Math.ceil(Ue.count/4),Oe=Pe%v.width,L=Math.floor(Pe/v.width),he=me,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Oe,L,he,re,z,Y,v.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function q(C,v,z){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=$e(C,v),X=v.source;t.bindTexture(Y,C.__webglTexture,i.TEXTURE0+z);let be=n.get(X);if(X.version!==be.__version||Q===!0){t.activeTexture(i.TEXTURE0+z);let oe=nt.getPrimaries(nt.workingColorSpace),Me=v.colorSpace===Ni?null:nt.getPrimaries(v.colorSpace),_e=v.colorSpace===Ni||oe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ee=_(v.image,!1,s.maxTextureSize);ee=Se(v,ee);let se=r.convert(v.format,v.colorSpace),Ue=r.convert(v.type),Pe=b(v.internalFormat,se,Ue,v.colorSpace,v.isVideoTexture);Be(Y,v);let me,Oe=v.mipmaps,L=v.isVideoTexture!==!0,he=be.__version===void 0||Q===!0,re=X.dataReady,ae=w(v,ee);if(v.isDepthTexture)Pe=S(v.format===Ur,v.type),he&&(L?t.texStorage2D(i.TEXTURE_2D,1,Pe,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ee.width,ee.height,0,se,Ue,null));else if(v.isDataTexture)if(Oe.length>0){L&&he&&t.texStorage2D(i.TEXTURE_2D,ae,Pe,Oe[0].width,Oe[0].height);for(let ne=0,$=Oe.length;ne<$;ne++)me=Oe[ne],L?re&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,se,Ue,me.data):t.texImage2D(i.TEXTURE_2D,ne,Pe,me.width,me.height,0,se,Ue,me.data);v.generateMipmaps=!1}else L?(he&&t.texStorage2D(i.TEXTURE_2D,ae,Pe,ee.width,ee.height),re&&et(v,ee,se,Ue)):t.texImage2D(i.TEXTURE_2D,0,Pe,ee.width,ee.height,0,se,Ue,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Pe,Oe[0].width,Oe[0].height,ee.depth);for(let ne=0,$=Oe.length;ne<$;ne++)if(me=Oe[ne],v.format!==wn)if(se!==null)if(L){if(re)if(v.layerUpdates.size>0){let ye=Ih(me.width,me.height,v.format,v.type);for(let ke of v.layerUpdates){let vt=me.data.subarray(ke*ye/me.data.BYTES_PER_ELEMENT,(ke+1)*ye/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ke,me.width,me.height,1,se,vt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,ee.depth,se,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Pe,me.width,me.height,ee.depth,0,me.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,ee.depth,se,Ue,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Pe,me.width,me.height,ee.depth,0,se,Ue,me.data)}else{L&&he&&t.texStorage2D(i.TEXTURE_2D,ae,Pe,Oe[0].width,Oe[0].height);for(let ne=0,$=Oe.length;ne<$;ne++)me=Oe[ne],v.format!==wn?se!==null?L?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,se,me.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Pe,me.width,me.height,0,me.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?re&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,se,Ue,me.data):t.texImage2D(i.TEXTURE_2D,ne,Pe,me.width,me.height,0,se,Ue,me.data)}else if(v.isDataArrayTexture)if(L){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Pe,ee.width,ee.height,ee.depth),re)if(v.layerUpdates.size>0){let ne=Ih(ee.width,ee.height,v.format,v.type);for(let $ of v.layerUpdates){let ye=ee.data.subarray($*ne/ee.data.BYTES_PER_ELEMENT,($+1)*ne/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,se,Ue,ye)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,se,Ue,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ee.width,ee.height,ee.depth,0,se,Ue,ee.data);else if(v.isData3DTexture)L?(he&&t.texStorage3D(i.TEXTURE_3D,ae,Pe,ee.width,ee.height,ee.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,se,Ue,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ee.width,ee.height,ee.depth,0,se,Ue,ee.data);else if(v.isFramebufferTexture){if(he)if(L)t.texStorage2D(i.TEXTURE_2D,ae,Pe,ee.width,ee.height);else{let ne=ee.width,$=ee.height;for(let ye=0;ye<ae;ye++)t.texImage2D(i.TEXTURE_2D,ye,Pe,ne,$,0,se,Ue,null),ne>>=1,$>>=1}}else if(Oe.length>0){if(L&&he){let ne=Ae(Oe[0]);t.texStorage2D(i.TEXTURE_2D,ae,Pe,ne.width,ne.height)}for(let ne=0,$=Oe.length;ne<$;ne++)me=Oe[ne],L?re&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,se,Ue,me):t.texImage2D(i.TEXTURE_2D,ne,Pe,se,Ue,me);v.generateMipmaps=!1}else if(L){if(he){let ne=Ae(ee);t.texStorage2D(i.TEXTURE_2D,ae,Pe,ne.width,ne.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,Ue,ee)}else t.texImage2D(i.TEXTURE_2D,0,Pe,se,Ue,ee);m(v)&&p(Y),be.__version=X.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function K(C,v,z){if(v.image.length!==6)return;let Y=$e(C,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let X=n.get(Q);if(Q.version!==X.__version||Y===!0){t.activeTexture(i.TEXTURE0+z);let be=nt.getPrimaries(nt.workingColorSpace),oe=v.colorSpace===Ni?null:nt.getPrimaries(v.colorSpace),Me=v.colorSpace===Ni||be===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let _e=v.isCompressedTexture||v.image[0].isCompressedTexture,ee=v.image[0]&&v.image[0].isDataTexture,se=[];for(let $=0;$<6;$++)!_e&&!ee?se[$]=_(v.image[$],!0,s.maxCubemapSize):se[$]=ee?v.image[$].image:v.image[$],se[$]=Se(v,se[$]);let Ue=se[0],Pe=r.convert(v.format,v.colorSpace),me=r.convert(v.type),Oe=b(v.internalFormat,Pe,me,v.colorSpace),L=v.isVideoTexture!==!0,he=X.__version===void 0||Y===!0,re=Q.dataReady,ae=w(v,Ue);Be(i.TEXTURE_CUBE_MAP,v);let ne;if(_e){L&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Oe,Ue.width,Ue.height);for(let $=0;$<6;$++){ne=se[$].mipmaps;for(let ye=0;ye<ne.length;ye++){let ke=ne[ye];v.format!==wn?Pe!==null?L?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,ke.width,ke.height,Pe,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,Oe,ke.width,ke.height,0,ke.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,ke.width,ke.height,Pe,me,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,Oe,ke.width,ke.height,0,Pe,me,ke.data)}}}else{if(ne=v.mipmaps,L&&he){ne.length>0&&ae++;let $=Ae(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Oe,$.width,$.height)}for(let $=0;$<6;$++)if(ee){L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,se[$].width,se[$].height,Pe,me,se[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Oe,se[$].width,se[$].height,0,Pe,me,se[$].data);for(let ye=0;ye<ne.length;ye++){let vt=ne[ye].image[$].image;L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,vt.width,vt.height,Pe,me,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,Oe,vt.width,vt.height,0,Pe,me,vt.data)}}else{L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Pe,me,se[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Oe,Pe,me,se[$]);for(let ye=0;ye<ne.length;ye++){let ke=ne[ye];L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,Pe,me,ke.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,Oe,Pe,me,ke.image[$])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),X.__version=Q.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ce(C,v,z,Y,Q,X){let be=r.convert(z.format,z.colorSpace),oe=r.convert(z.type),Me=b(z.internalFormat,be,oe,z.colorSpace),_e=n.get(v),ee=n.get(z);if(ee.__renderTarget=v,!_e.__hasExternalTextures){let se=Math.max(1,v.width>>X),Ue=Math.max(1,v.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,X,Me,se,Ue,v.depth,0,be,oe,null):t.texImage2D(Q,X,Me,se,Ue,0,be,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,ee.__webglTexture,0,ft(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,ee.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(C,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let Y=v.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,X=S(v.stencilBuffer,Q),be=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=ft(v);ge(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,X,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,C)}else{let Y=v.textures;for(let Q=0;Q<Y.length;Q++){let X=Y[Q],be=r.convert(X.format,X.colorSpace),oe=r.convert(X.type),Me=b(X.internalFormat,be,oe,X.colorSpace),_e=ft(v);z&&ge(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Me,v.width,v.height):ge(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,Me,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Me,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);let Q=Y.__webglTexture,X=ft(v);if(v.depthTexture.format===xr)ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(v.depthTexture.format===Ur)ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ye(C){let v=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Y}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?Te(v.__webglFramebuffer[0],C):Te(v.__webglFramebuffer,C)}else if(z){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),De(v.__webglDepthbuffer[Y],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),De(v.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,v,z){let Y=n.get(C);v!==void 0&&ce(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ye(C)}function Xe(C){let v=C.texture,z=n.get(C),Y=n.get(v);C.addEventListener("dispose",R);let Q=C.textures,X=C.isWebGLCubeRenderTarget===!0,be=Q.length>1;if(be||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,a.memory.textures++),X){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let Me=0;Me<v.mipmaps.length;Me++)z.__webglFramebuffer[oe][Me]=i.createFramebuffer()}else z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<v.mipmaps.length;oe++)z.__webglFramebuffer[oe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(be)for(let oe=0,Me=Q.length;oe<Me;oe++){let _e=n.get(Q[oe]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let Me=Q[oe];z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);let _e=r.convert(Me.format,Me.colorSpace),ee=r.convert(Me.type),se=b(Me.internalFormat,_e,ee,Me.colorSpace,C.isXRRenderTarget===!0),Ue=ft(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),De(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Be(i.TEXTURE_CUBE_MAP,v);for(let oe=0;oe<6;oe++)if(v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)ce(z.__webglFramebuffer[oe][Me],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Me);else ce(z.__webglFramebuffer[oe],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let oe=0,Me=Q.length;oe<Me;oe++){let _e=Q[oe],ee=n.get(_e),se=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,ee.__webglTexture),Be(se,_e),ce(z.__webglFramebuffer,C,_e,i.COLOR_ATTACHMENT0+oe,se,0),m(_e)&&p(se)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(oe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),Be(oe,v),v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)ce(z.__webglFramebuffer[Me],C,v,i.COLOR_ATTACHMENT0,oe,Me);else ce(z.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,oe,0);m(v)&&p(oe),t.unbindTexture()}C.depthBuffer&&Ye(C)}function xt(C){let v=C.textures;for(let z=0,Y=v.length;z<Y;z++){let Q=v[z];if(m(Q)){let X=E(C),be=n.get(Q).__webglTexture;t.bindTexture(X,be),p(X),t.unbindTexture()}}}let P=[],Ze=[];function He(C){if(C.samples>0){if(ge(C)===!1){let v=C.textures,z=C.width,Y=C.height,Q=i.COLOR_BUFFER_BIT,X=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(C),oe=v.length>1;if(oe)for(let _e=0;_e<v.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Me=C.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let _e=0;_e<v.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let ee=n.get(v[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,Q,i.NEAREST),l===!0&&(P.length=0,Ze.length=0,P.push(i.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.resolveDepthBuffer===!1&&(P.push(X),Ze.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ze)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,P))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let _e=0;_e<v.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let ee=n.get(v[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ft(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let v=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ct(C){let v=a.render.frame;u.get(C)!==v&&(u.set(C,v),C.update())}function Se(C,v){let z=C.colorSpace,Y=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==qt&&z!==Ni&&(nt.getTransfer(z)===ut?(Y!==wn||Q!==jn)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",z)),v}function Ae(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=U,this.rebindTextures=Lt,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ge}function Gy(i,e){function t(n,s=Ni){let r,a=nt.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===gh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Os)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===bh)return i.RGB;if(n===wn)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===Ml)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===Va||n===Ga||n===Ha||n===Wa)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Al||n===El||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Il||n===Pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Il)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Yl||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===Jl||n===$l||n===jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:Hy,fragmentShader:Wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Ra(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,x=null,_=typeof XRWebGLBinding<"u",m=new Gh,p={},E=t.getContextAttributes(),b=null,S=null,w=[],M=[],R=new We,D=null,g=new Gt;g.viewport=new rt;let y=new Gt;y.viewport=new rt;let A=[g,y],I=new il,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=w[q];return K===void 0&&(K=new Mr,w[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=w[q];return K===void 0&&(K=new Mr,w[q]=K),K.getGripSpace()},this.getHand=function(q){let K=w[q];return K===void 0&&(K=new Mr,w[q]=K),K.getHandSpace()};function G(q){let K=M.indexOf(q.inputSource);if(K===-1)return;let ce=w[K];ce!==void 0&&(ce.update(q.inputSource,q.frame,c||a),ce.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let q=0;q<w.length;q++){let K=M[q];K!==null&&(M[q]=null,w[q].disconnect(K))}N=null,k=null,m.reset();for(let q in p)delete p[q];e.setRenderTarget(b),d=null,f=null,h=null,s=null,S=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),E.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,De=null,Te=null;E.depth&&(Te=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=E.stencil?Ur:xr,De=E.stencil?Nr:ts);let Ye={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ye),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new oi(f.textureWidth,f.textureHeight,{format:wn,type:jn,depthTexture:new Ea(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ce={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new oi(d.framebufferWidth,d.framebufferHeight,{format:wn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(q){for(let K=0;K<q.removed.length;K++){let ce=q.removed[K],De=M.indexOf(ce);De>=0&&(M[De]=null,w[De].disconnect(ce))}for(let K=0;K<q.added.length;K++){let ce=q.added[K],De=M.indexOf(ce);if(De===-1){for(let Ye=0;Ye<w.length;Ye++)if(Ye>=M.length){M.push(ce),De=Ye;break}else if(M[Ye]===null){M[Ye]=ce,De=Ye;break}if(De===-1)break}let Te=w[De];Te&&Te.connect(ce)}}let U=new F,J=new F;function te(q,K,ce){U.setFromMatrixPosition(K.matrixWorld),J.setFromMatrixPosition(ce.matrixWorld);let De=U.distanceTo(J),Te=K.projectionMatrix.elements,Ye=ce.projectionMatrix.elements,Lt=Te[14]/(Te[10]-1),Xe=Te[14]/(Te[10]+1),xt=(Te[9]+1)/Te[5],P=(Te[9]-1)/Te[5],Ze=(Te[8]-1)/Te[0],He=(Ye[8]+1)/Ye[0],ft=Lt*Ze,ge=Lt*He,ct=De/(-Ze+He),Se=ct*-Ze;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Se),q.translateZ(ct),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Te[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ae=Lt+ct,C=Xe+ct,v=ft-Se,z=ge+(De-Se),Y=xt*Xe/C*Ae,Q=P*Xe/C*Ae;q.projectionMatrix.makePerspective(v,z,Y,Q,Ae,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function pe(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,ce=q.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),I.near=y.near=g.near=K,I.far=y.far=g.far=ce,(N!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,k=I.far),I.layers.mask=q.layers.mask|6,g.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;let De=q.parent,Te=I.cameras;pe(I,De);for(let Ye=0;Ye<Te.length;Ye++)pe(Te[Ye],De);Te.length===2?te(I,g,y):I.projectionMatrix.copy(g.projectionMatrix),Be(q,I,De)};function Be(q,K,ce){ce===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(ce.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ws*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(q){return p[q]};let $e=null;function Ge(q,K){if(u=K.getViewerPose(c||a),x=K,u!==null){let ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let De=!1;ce.length!==I.cameras.length&&(I.cameras.length=0,De=!0);for(let Xe=0;Xe<ce.length;Xe++){let xt=ce[Xe],P=null;if(d!==null)P=d.getViewport(xt);else{let He=h.getViewSubImage(f,xt);P=He.viewport,Xe===0&&(e.setRenderTargetTextures(S,He.colorTexture,He.depthStencilTexture),e.setRenderTarget(S))}let Ze=A[Xe];Ze===void 0&&(Ze=new Gt,Ze.layers.enable(Xe),Ze.viewport=new rt,A[Xe]=Ze),Ze.matrix.fromArray(xt.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(xt.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(P.x,P.y,P.width,P.height),Xe===0&&(I.matrix.copy(Ze.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),De===!0&&I.cameras.push(Ze)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Xe=h.getDepthInformation(ce[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Xe=0;Xe<ce.length;Xe++){let xt=ce[Xe].camera;if(xt){let P=p[xt];P||(P=new Ca,p[xt]=P);let Ze=h.getCameraImage(xt);P.sourceTexture=Ze}}}}for(let ce=0;ce<w.length;ce++){let De=M[ce],Te=w[ce];De!==null&&Te!==void 0&&Te.update(De,K,c||a)}$e&&$e(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let et=new Zd;et.setAnimationLoop(Ge),this.setAnimationLoop=function(q){$e=q},this.dispose=function(){}}},Vs=new un,Xy=new ze;function qy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Eh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,b,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),b=E.envMap,S=E.envMapRotation;b&&(m.envMap.value=b,Vs.copy(S),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),m.envMapRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(Vs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yy(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,b){let S=b.program;n.uniformBlockBinding(E,S)}function c(E,b){let S=s[E.id];S===void 0&&(x(E),S=u(E),s[E.id]=S,E.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(E,w);let M=e.render.frame;r[E.id]!==M&&(f(E),r[E.id]=M)}function u(E){let b=h();E.__bindingPointIndex=b;let S=i.createBuffer(),w=E.__size,M=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function h(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let b=s[E.id],S=E.uniforms,w=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,R=S.length;M<R;M++){let D=Array.isArray(S[M])?S[M]:[S[M]];for(let g=0,y=D.length;g<y;g++){let A=D[g];if(d(A,M,g,w)===!0){let I=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],k=0;for(let G=0;G<N.length;G++){let V=N[G],Z=_(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,I+k,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,b,S,w){let M=E.value,R=b+"_"+S;if(w[R]===void 0)return typeof M=="number"||typeof M=="boolean"?w[R]=M:w[R]=M.clone(),!0;{let D=w[R];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return w[R]=M,!0}else if(D.equals(M)===!1)return D.copy(M),!0}return!1}function x(E){let b=E.uniforms,S=0,w=16;for(let R=0,D=b.length;R<D;R++){let g=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,A=g.length;y<A;y++){let I=g[y],N=Array.isArray(I.value)?I.value:[I.value];for(let k=0,G=N.length;k<G;k++){let V=N[k],Z=_(V),U=S%w,J=U%Z.boundary,te=U+J;S+=J,te!==0&&w-te<Z.storage&&(S+=w-te),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=S,S+=Z.storage}}}let M=S%w;return M>0&&(S+=w-M),E.__size=S,E.__cache={},this}function _(E){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):we("WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){let b=E.target;b.removeEventListener("dispose",m);let S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Zy=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ui=null;function Ky(){return Ui===null&&(Ui=new Ar(Zy,32,32,Ml,Os),Ui.minFilter=Ut,Ui.magFilter=Ut,Ui.wrapS=Nn,Ui.wrapT=Nn,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var ic=class{constructor(e={}){let{canvas:t=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=new Set([Tl,Sl,bl]),_=new Set([jn,ts,Dr,Nr,_l,yl]),m=new Uint32Array(4),p=new Int32Array(4),E=null,b=null,S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,R=!1;this._outputColorSpace=It;let D=0,g=0,y=null,A=-1,I=null,N=new rt,k=new rt,G=null,V=new Le(0),Z=0,U=t.width,J=t.height,te=1,pe=null,Be=null,$e=new rt(0,0,U,J),Ge=new rt(0,0,U,J),et=!1,q=new Er,K=!1,ce=!1,De=new ze,Te=new F,Ye=new rt,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function xt(){return y===null?te:1}let P=n;function Ze(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",ye,!1),P===null){let O="webgl2";if(P=Ze(O,T),P===null)throw Ze(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let He,ft,ge,ct,Se,Ae,C,v,z,Y,Q,X,be,oe,Me,_e,ee,se,Ue,Pe,me,Oe,L,he;function re(){He=new u_(P),He.init(),Oe=new Gy(P,He),ft=new n_(P,He,e,Oe),ge=new zy(P,He),ft.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),ct=new p_(P),Se=new Ey,Ae=new Vy(P,He,ge,Se,ft,Oe,ct),C=new s_(M),v=new h_(M),z=new _0(P),L=new e_(P,z),Y=new f_(P,z,ct,L),Q=new x_(P,Y,z,ct),Ue=new m_(P,ft,Ae),_e=new i_(Se),X=new Ay(M,C,v,He,ft,L,_e),be=new qy(M,Se),oe=new Ry,Me=new Uy(He),se=new Qg(M,C,v,ge,Q,d,l),ee=new By(M,Q,ft),he=new Yy(P,ct,ft,ge),Pe=new t_(P,He,ct),me=new d_(P,He,ct),ct.programs=X.programs,M.capabilities=ft,M.extensions=He,M.properties=Se,M.renderLists=oe,M.shadowMap=ee,M.state=ge,M.info=ct}re();let ae=new Hh(M,P);this.xr=ae,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=He.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=He.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(T){T!==void 0&&(te=T,this.setSize(U,J,!1))},this.getSize=function(T){return T.set(U,J)},this.setSize=function(T,O,H=!0){if(ae.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,J=O,t.width=Math.floor(T*te),t.height=Math.floor(O*te),H===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(U*te,J*te).floor()},this.setDrawingBufferSize=function(T,O,H){U=T,J=O,te=H,t.width=Math.floor(T*H),t.height=Math.floor(O*H),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy($e)},this.setViewport=function(T,O,H,W){T.isVector4?$e.set(T.x,T.y,T.z,T.w):$e.set(T,O,H,W),ge.viewport(N.copy($e).multiplyScalar(te).round())},this.getScissor=function(T){return T.copy(Ge)},this.setScissor=function(T,O,H,W){T.isVector4?Ge.set(T.x,T.y,T.z,T.w):Ge.set(T,O,H,W),ge.scissor(k.copy(Ge).multiplyScalar(te).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(T){ge.setScissorTest(et=T)},this.setOpaqueSort=function(T){pe=T},this.setTransparentSort=function(T){Be=T},this.getClearColor=function(T){return T.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,H=!0){let W=0;if(T){let B=!1;if(y!==null){let ie=y.texture.format;B=x.has(ie)}if(B){let ie=y.texture.type,fe=_.has(ie),ve=se.getClearColor(),xe=se.getClearAlpha(),Ne=ve.r,Fe=ve.g,Ee=ve.b;fe?(m[0]=Ne,m[1]=Fe,m[2]=Ee,m[3]=xe,P.clearBufferuiv(P.COLOR,0,m)):(p[0]=Ne,p[1]=Fe,p[2]=Ee,p[3]=xe,P.clearBufferiv(P.COLOR,0,p))}else W|=P.COLOR_BUFFER_BIT}O&&(W|=P.DEPTH_BUFFER_BIT),H&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),se.dispose(),oe.dispose(),Me.dispose(),Se.dispose(),C.dispose(),v.dispose(),Q.dispose(),L.dispose(),he.dispose(),X.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ou),ae.removeEventListener("sessionend",Bu),fs.stop()};function ne(T){T.preventDefault(),xa("WebGLRenderer: Context Lost."),R=!0}function $(){xa("WebGLRenderer: Context Restored."),R=!1;let T=ct.autoReset,O=ee.enabled,H=ee.autoUpdate,W=ee.needsUpdate,B=ee.type;re(),ct.autoReset=T,ee.enabled=O,ee.autoUpdate=H,ee.needsUpdate=W,ee.type=B}function ye(T){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ke(T){let O=T.target;O.removeEventListener("dispose",ke),vt(O)}function vt(T){dt(T),Se.remove(T)}function dt(T){let O=Se.get(T).programs;O!==void 0&&(O.forEach(function(H){X.releaseProgram(H)}),T.isShaderMaterial&&X.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,H,W,B,ie){O===null&&(O=Lt);let fe=B.isMesh&&B.matrixWorld.determinant()<0,ve=um(T,O,H,W,B);ge.setMaterial(W,fe);let xe=H.index,Ne=1;if(W.wireframe===!0){if(xe=Y.getWireframeAttribute(H),xe===void 0)return;Ne=2}let Fe=H.drawRange,Ee=H.attributes.position,tt=Fe.start*Ne,pt=(Fe.start+Fe.count)*Ne;ie!==null&&(tt=Math.max(tt,ie.start*Ne),pt=Math.min(pt,(ie.start+ie.count)*Ne)),xe!==null?(tt=Math.max(tt,0),pt=Math.min(pt,xe.count)):Ee!=null&&(tt=Math.max(tt,0),pt=Math.min(pt,Ee.count));let At=pt-tt;if(At<0||At===1/0)return;L.setup(B,W,ve,H,xe);let Et,gt=Pe;if(xe!==null&&(Et=z.get(xe),gt=me,gt.setIndex(Et)),B.isMesh)W.wireframe===!0?(ge.setLineWidth(W.wireframeLinewidth*xt()),gt.setMode(P.LINES)):gt.setMode(P.TRIANGLES);else if(B.isLine){let Ce=W.linewidth;Ce===void 0&&(Ce=1),ge.setLineWidth(Ce*xt()),B.isLineSegments?gt.setMode(P.LINES):B.isLineLoop?gt.setMode(P.LINE_LOOP):gt.setMode(P.LINE_STRIP)}else B.isPoints?gt.setMode(P.POINTS):B.isSprite&&gt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)yr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))gt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ce=B._multiDrawStarts,St=B._multiDrawCounts,st=B._multiDrawCount,yn=xe?z.get(xe).bytesPerElement:1,Qs=Se.get(W).currentProgram.getUniforms();for(let vn=0;vn<st;vn++)Qs.setValue(P,"_gl_DrawID",vn),gt.render(Ce[vn]/yn,St[vn])}else if(B.isInstancedMesh)gt.renderInstances(tt,At,B.count);else if(H.isInstancedBufferGeometry){let Ce=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,St=Math.min(H.instanceCount,Ce);gt.renderInstances(tt,At,St)}else gt.render(tt,At)};function ii(T,O,H){T.transparent===!0&&T.side===dn&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,po(T,O,H),T.side=Jn,T.needsUpdate=!0,po(T,O,H),T.side=dn):po(T,O,H)}this.compile=function(T,O,H=null){H===null&&(H=T),b=Me.get(H),b.init(O),w.push(b),H.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),T!==H&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),b.setupLights();let W=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ie=B.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){let ve=ie[fe];ii(ve,H,B),W.add(ve)}else ii(ie,H,B),W.add(ie)}),b=w.pop(),W},this.compileAsync=function(T,O,H=null){let W=this.compile(T,O,H);return new Promise(B=>{function ie(){if(W.forEach(function(fe){Se.get(fe).currentProgram.isReady()&&W.delete(fe)}),W.size===0){B(T);return}setTimeout(ie,10)}He.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Hn=null;function hm(T){Hn&&Hn(T)}function Ou(){fs.stop()}function Bu(){fs.start()}let fs=new Zd;fs.setAnimationLoop(hm),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(T){Hn=T,ae.setAnimationLoop(T),T===null?fs.stop():fs.start()},ae.addEventListener("sessionstart",Ou),ae.addEventListener("sessionend",Bu),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,O,y),b=Me.get(T,w.length),b.init(O),w.push(b),De.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(De,Zn,O.reversedDepth),ce=this.localClippingEnabled,K=_e.init(this.clippingPlanes,ce),E=oe.get(T,S.length),E.init(),S.push(E),ae.enabled===!0&&ae.isPresenting===!0){let ie=M.xr.getDepthSensingMesh();ie!==null&&Ac(ie,O,-1/0,M.sortObjects)}Ac(T,O,0,M.sortObjects),E.finish(),M.sortObjects===!0&&E.sort(pe,Be),Xe=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Xe&&se.addToRenderList(E,T),this.info.render.frame++,K===!0&&_e.beginShadows();let H=b.state.shadowsArray;ee.render(H,T,O),K===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=E.opaque,B=E.transmissive;if(b.setupLights(),O.isArrayCamera){let ie=O.cameras;if(B.length>0)for(let fe=0,ve=ie.length;fe<ve;fe++){let xe=ie[fe];zu(W,B,T,xe)}Xe&&se.render(T);for(let fe=0,ve=ie.length;fe<ve;fe++){let xe=ie[fe];ku(E,T,xe,xe.viewport)}}else B.length>0&&zu(W,B,T,O),Xe&&se.render(T),ku(E,T,O);y!==null&&g===0&&(Ae.updateMultisampleRenderTarget(y),Ae.updateRenderTargetMipmap(y)),T.isScene===!0&&T.onAfterRender(M,T,O),L.resetDefaultState(),A=-1,I=null,w.pop(),w.length>0?(b=w[w.length-1],K===!0&&_e.setGlobalState(M.clippingPlanes,b.state.camera)):b=null,S.pop(),S.length>0?E=S[S.length-1]:E=null};function Ac(T,O,H,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){W&&Ye.setFromMatrixPosition(T.matrixWorld).applyMatrix4(De);let fe=Q.update(T),ve=T.material;ve.visible&&E.push(T,fe,ve,H,Ye.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){let fe=Q.update(T),ve=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ye.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ye.copy(fe.boundingSphere.center)),Ye.applyMatrix4(T.matrixWorld).applyMatrix4(De)),Array.isArray(ve)){let xe=fe.groups;for(let Ne=0,Fe=xe.length;Ne<Fe;Ne++){let Ee=xe[Ne],tt=ve[Ee.materialIndex];tt&&tt.visible&&E.push(T,fe,tt,H,Ye.z,Ee)}}else ve.visible&&E.push(T,fe,ve,H,Ye.z,null)}}let ie=T.children;for(let fe=0,ve=ie.length;fe<ve;fe++)Ac(ie[fe],O,H,W)}function ku(T,O,H,W){let{opaque:B,transmissive:ie,transparent:fe}=T;b.setupLightsView(H),K===!0&&_e.setGlobalState(M.clippingPlanes,H),W&&ge.viewport(N.copy(W)),B.length>0&&fo(B,O,H),ie.length>0&&fo(ie,O,H),fe.length>0&&fo(fe,O,H),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function zu(T,O,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[W.id]===void 0&&(b.state.transmissionRenderTarget[W.id]=new oi(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Os:jn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ie=b.state.transmissionRenderTarget[W.id],fe=W.viewport||N;ie.setSize(fe.z*M.transmissionResolutionScale,fe.w*M.transmissionResolutionScale);let ve=M.getRenderTarget(),xe=M.getActiveCubeFace(),Ne=M.getActiveMipmapLevel();M.setRenderTarget(ie),M.getClearColor(V),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),Xe&&se.render(H);let Fe=M.toneMapping;M.toneMapping=Di;let Ee=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),K===!0&&_e.setGlobalState(M.clippingPlanes,W),fo(T,H,W),Ae.updateMultisampleRenderTarget(ie),Ae.updateRenderTargetMipmap(ie),He.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let pt=0,At=O.length;pt<At;pt++){let Et=O[pt],{object:gt,geometry:Ce,material:St,group:st}=Et;if(St.side===dn&&gt.layers.test(W.layers)){let yn=St.side;St.side=Zt,St.needsUpdate=!0,Vu(gt,H,W,Ce,St,st),St.side=yn,St.needsUpdate=!0,tt=!0}}tt===!0&&(Ae.updateMultisampleRenderTarget(ie),Ae.updateRenderTargetMipmap(ie))}M.setRenderTarget(ve,xe,Ne),M.setClearColor(V,Z),Ee!==void 0&&(W.viewport=Ee),M.toneMapping=Fe}function fo(T,O,H){let W=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ie=T.length;B<ie;B++){let fe=T[B],{object:ve,geometry:xe,group:Ne}=fe,Fe=fe.material;Fe.allowOverride===!0&&W!==null&&(Fe=W),ve.layers.test(H.layers)&&Vu(ve,O,H,xe,Fe,Ne)}}function Vu(T,O,H,W,B,ie){T.onBeforeRender(M,O,H,W,B,ie),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(M,O,H,W,T,ie),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=Zt,B.needsUpdate=!0,M.renderBufferDirect(H,O,W,B,T,ie),B.side=Jn,B.needsUpdate=!0,M.renderBufferDirect(H,O,W,B,T,ie),B.side=dn):M.renderBufferDirect(H,O,W,B,T,ie),T.onAfterRender(M,O,H,W,B,ie)}function po(T,O,H){O.isScene!==!0&&(O=Lt);let W=Se.get(T),B=b.state.lights,ie=b.state.shadowsArray,fe=B.state.version,ve=X.getParameters(T,B.state,ie,O,H),xe=X.getProgramCacheKey(ve),Ne=W.programs;W.environment=T.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(T.isMeshStandardMaterial?v:C).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",ke),Ne=new Map,W.programs=Ne);let Fe=Ne.get(xe);if(Fe!==void 0){if(W.currentProgram===Fe&&W.lightsStateVersion===fe)return Hu(T,ve),Fe}else ve.uniforms=X.getUniforms(T),T.onBeforeCompile(ve,M),Fe=X.acquireProgram(ve,xe),Ne.set(xe,Fe),W.uniforms=ve.uniforms;let Ee=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ee.clippingPlanes=_e.uniform),Hu(T,ve),W.needsLights=dm(T),W.lightsStateVersion=fe,W.needsLights&&(Ee.ambientLightColor.value=B.state.ambient,Ee.lightProbe.value=B.state.probe,Ee.directionalLights.value=B.state.directional,Ee.directionalLightShadows.value=B.state.directionalShadow,Ee.spotLights.value=B.state.spot,Ee.spotLightShadows.value=B.state.spotShadow,Ee.rectAreaLights.value=B.state.rectArea,Ee.ltc_1.value=B.state.rectAreaLTC1,Ee.ltc_2.value=B.state.rectAreaLTC2,Ee.pointLights.value=B.state.point,Ee.pointLightShadows.value=B.state.pointShadow,Ee.hemisphereLights.value=B.state.hemi,Ee.directionalShadowMap.value=B.state.directionalShadowMap,Ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ee.spotShadowMap.value=B.state.spotShadowMap,Ee.spotLightMatrix.value=B.state.spotLightMatrix,Ee.spotLightMap.value=B.state.spotLightMap,Ee.pointShadowMap.value=B.state.pointShadowMap,Ee.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Fe,W.uniformsList=null,Fe}function Gu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Br.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Hu(T,O){let H=Se.get(T);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function um(T,O,H,W,B){O.isScene!==!0&&(O=Lt),Ae.resetTextureUnits();let ie=O.fog,fe=W.isMeshStandardMaterial?O.environment:null,ve=y===null?M.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:qt,xe=(W.isMeshStandardMaterial?v:C).get(W.envMap||fe),Ne=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Fe=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!H.morphAttributes.position,tt=!!H.morphAttributes.normal,pt=!!H.morphAttributes.color,At=Di;W.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(At=M.toneMapping);let Et=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,gt=Et!==void 0?Et.length:0,Ce=Se.get(W),St=b.state.lights;if(K===!0&&(ce===!0||T!==I)){let tn=T===I&&W.id===A;_e.setState(W,T,tn)}let st=!1;W.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==St.state.version||Ce.outputColorSpace!==ve||B.isBatchedMesh&&Ce.batching===!1||!B.isBatchedMesh&&Ce.batching===!0||B.isBatchedMesh&&Ce.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ce.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ce.instancing===!1||!B.isInstancedMesh&&Ce.instancing===!0||B.isSkinnedMesh&&Ce.skinning===!1||!B.isSkinnedMesh&&Ce.skinning===!0||B.isInstancedMesh&&Ce.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ce.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ce.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ce.instancingMorph===!1&&B.morphTexture!==null||Ce.envMap!==xe||W.fog===!0&&Ce.fog!==ie||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==_e.numPlanes||Ce.numIntersection!==_e.numIntersection)||Ce.vertexAlphas!==Ne||Ce.vertexTangents!==Fe||Ce.morphTargets!==Ee||Ce.morphNormals!==tt||Ce.morphColors!==pt||Ce.toneMapping!==At||Ce.morphTargetsCount!==gt)&&(st=!0):(st=!0,Ce.__version=W.version);let yn=Ce.currentProgram;st===!0&&(yn=po(W,O,B));let Qs=!1,vn=!1,na=!1,Tt=yn.getUniforms(),ln=Ce.uniforms;if(ge.useProgram(yn.program)&&(Qs=!0,vn=!0,na=!0),W.id!==A&&(A=W.id,vn=!0),Qs||I!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Tt.setValue(P,"projectionMatrix",T.projectionMatrix),Tt.setValue(P,"viewMatrix",T.matrixWorldInverse);let cn=Tt.map.cameraPosition;cn!==void 0&&cn.setValue(P,Te.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&Tt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Tt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,vn=!0,na=!0)}if(B.isSkinnedMesh){Tt.setOptional(P,B,"bindMatrix"),Tt.setOptional(P,B,"bindMatrixInverse");let tn=B.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Tt.setValue(P,"boneTexture",tn.boneTexture,Ae))}B.isBatchedMesh&&(Tt.setOptional(P,B,"batchingTexture"),Tt.setValue(P,"batchingTexture",B._matricesTexture,Ae),Tt.setOptional(P,B,"batchingIdTexture"),Tt.setValue(P,"batchingIdTexture",B._indirectTexture,Ae),Tt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Tt.setValue(P,"batchingColorTexture",B._colorsTexture,Ae));let Ln=H.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&Ue.update(B,H,yn),(vn||Ce.receiveShadow!==B.receiveShadow)&&(Ce.receiveShadow=B.receiveShadow,Tt.setValue(P,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ln.envMap.value=xe,ln.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(ln.envMapIntensity.value=O.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Ky()),vn&&(Tt.setValue(P,"toneMappingExposure",M.toneMappingExposure),Ce.needsLights&&fm(ln,na),ie&&W.fog===!0&&be.refreshFogUniforms(ln,ie),be.refreshMaterialUniforms(ln,W,te,J,b.state.transmissionRenderTarget[T.id]),Br.upload(P,Gu(Ce),ln,Ae)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Br.upload(P,Gu(Ce),ln,Ae),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Tt.setValue(P,"center",B.center),Tt.setValue(P,"modelViewMatrix",B.modelViewMatrix),Tt.setValue(P,"normalMatrix",B.normalMatrix),Tt.setValue(P,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let tn=W.uniformsGroups;for(let cn=0,Ec=tn.length;cn<Ec;cn++){let ds=tn[cn];he.update(ds,yn),he.bind(ds,yn)}}return yn}function fm(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function dm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return g},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(T,O,H){let W=Se.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Se.get(T.texture).__webglTexture=O,Se.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:H,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let H=Se.get(T);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};let pm=P.createFramebuffer();this.setRenderTarget=function(T,O=0,H=0){y=T,D=O,g=H;let W=!0,B=null,ie=!1,fe=!1;if(T){let xe=Se.get(T);if(xe.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(xe.__webglFramebuffer===void 0)Ae.setupRenderTarget(T);else if(xe.__hasExternalTextures)Ae.rebindTextures(T,Se.get(T.texture).__webglTexture,Se.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ee=T.depthTexture;if(xe.__boundDepthTexture!==Ee){if(Ee!==null&&Se.has(Ee)&&(T.width!==Ee.image.width||T.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(T)}}let Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(fe=!0);let Fe=Se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[O])?B=Fe[O][H]:B=Fe[O],ie=!0):T.samples>0&&Ae.useMultisampledRTT(T)===!1?B=Se.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?B=Fe[H]:B=Fe,N.copy(T.viewport),k.copy(T.scissor),G=T.scissorTest}else N.copy($e).multiplyScalar(te).floor(),k.copy(Ge).multiplyScalar(te).floor(),G=et;if(H!==0&&(B=pm),ge.bindFramebuffer(P.FRAMEBUFFER,B)&&W&&ge.drawBuffers(T,B),ge.viewport(N),ge.scissor(k),ge.setScissorTest(G),ie){let xe=Se.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe.__webglTexture,H)}else if(fe){let xe=O;for(let Ne=0;Ne<T.textures.length;Ne++){let Fe=Se.get(T.textures[Ne]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ne,Fe.__webglTexture,H,xe)}}else if(T!==null&&H!==0){let xe=Se.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xe.__webglTexture,H)}A=-1},this.readRenderTargetPixels=function(T,O,H,W,B,ie,fe,ve=0){if(!(T&&T.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe){ge.bindFramebuffer(P.FRAMEBUFFER,xe);try{let Ne=T.textures[ve],Fe=Ne.format,Ee=Ne.type;if(!ft.textureFormatReadable(Fe)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Ee)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&H>=0&&H<=T.height-B&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ve),P.readPixels(O,H,W,B,Oe.convert(Fe),Oe.convert(Ee),ie))}finally{let Ne=y!==null?Se.get(y).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,O,H,W,B,ie,fe,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe)if(O>=0&&O<=T.width-W&&H>=0&&H<=T.height-B){ge.bindFramebuffer(P.FRAMEBUFFER,xe);let Ne=T.textures[ve],Fe=Ne.format,Ee=Ne.type;if(!ft.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.bufferData(P.PIXEL_PACK_BUFFER,ie.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ve),P.readPixels(O,H,W,B,Oe.convert(Fe),Oe.convert(Ee),0);let pt=y!==null?Se.get(y).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,pt);let At=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await bd(P,At,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ie),P.deleteBuffer(tt),P.deleteSync(At),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,H=0){let W=Math.pow(2,-H),B=Math.floor(T.image.width*W),ie=Math.floor(T.image.height*W),fe=O!==null?O.x:0,ve=O!==null?O.y:0;Ae.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,fe,ve,B,ie),ge.unbindTexture()};let mm=P.createFramebuffer(),xm=P.createFramebuffer();this.copyTextureToTexture=function(T,O,H=null,W=null,B=0,ie=null){ie===null&&(B!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=B,B=0):ie=0);let fe,ve,xe,Ne,Fe,Ee,tt,pt,At,Et=T.isCompressedTexture?T.mipmaps[ie]:T.image;if(H!==null)fe=H.max.x-H.min.x,ve=H.max.y-H.min.y,xe=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,Fe=H.min.y,Ee=H.isBox3?H.min.z:0;else{let Ln=Math.pow(2,-B);fe=Math.floor(Et.width*Ln),ve=Math.floor(Et.height*Ln),T.isDataArrayTexture?xe=Et.depth:T.isData3DTexture?xe=Math.floor(Et.depth*Ln):xe=1,Ne=0,Fe=0,Ee=0}W!==null?(tt=W.x,pt=W.y,At=W.z):(tt=0,pt=0,At=0);let gt=Oe.convert(O.format),Ce=Oe.convert(O.type),St;O.isData3DTexture?(Ae.setTexture3D(O,0),St=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ae.setTexture2DArray(O,0),St=P.TEXTURE_2D_ARRAY):(Ae.setTexture2D(O,0),St=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let st=P.getParameter(P.UNPACK_ROW_LENGTH),yn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Qs=P.getParameter(P.UNPACK_SKIP_PIXELS),vn=P.getParameter(P.UNPACK_SKIP_ROWS),na=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Et.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Et.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ne),P.pixelStorei(P.UNPACK_SKIP_ROWS,Fe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ee);let Tt=T.isDataArrayTexture||T.isData3DTexture,ln=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Ln=Se.get(T),tn=Se.get(O),cn=Se.get(Ln.__renderTarget),Ec=Se.get(tn.__renderTarget);ge.bindFramebuffer(P.READ_FRAMEBUFFER,cn.__webglFramebuffer),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ec.__webglFramebuffer);for(let ds=0;ds<xe;ds++)Tt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(T).__webglTexture,B,Ee+ds),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(O).__webglTexture,ie,At+ds)),P.blitFramebuffer(Ne,Fe,fe,ve,tt,pt,fe,ve,P.DEPTH_BUFFER_BIT,P.NEAREST);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||Se.has(T)){let Ln=Se.get(T),tn=Se.get(O);ge.bindFramebuffer(P.READ_FRAMEBUFFER,mm),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,xm);for(let cn=0;cn<xe;cn++)Tt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ln.__webglTexture,B,Ee+cn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ln.__webglTexture,B),ln?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,tn.__webglTexture,ie,At+cn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,tn.__webglTexture,ie),B!==0?P.blitFramebuffer(Ne,Fe,fe,ve,tt,pt,fe,ve,P.COLOR_BUFFER_BIT,P.NEAREST):ln?P.copyTexSubImage3D(St,ie,tt,pt,At+cn,Ne,Fe,fe,ve):P.copyTexSubImage2D(St,ie,tt,pt,Ne,Fe,fe,ve);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ln?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(St,ie,tt,pt,At,fe,ve,xe,gt,Ce,Et.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(St,ie,tt,pt,At,fe,ve,xe,gt,Et.data):P.texSubImage3D(St,ie,tt,pt,At,fe,ve,xe,gt,Ce,Et):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ie,tt,pt,fe,ve,gt,Ce,Et.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ie,tt,pt,Et.width,Et.height,gt,Et.data):P.texSubImage2D(P.TEXTURE_2D,ie,tt,pt,fe,ve,gt,Ce,Et);P.pixelStorei(P.UNPACK_ROW_LENGTH,st),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Qs),P.pixelStorei(P.UNPACK_SKIP_ROWS,vn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,na),ie===0&&O.generateMipmaps&&P.generateMipmap(St),ge.unbindTexture()},this.initRenderTarget=function(T){Se.get(T).__webglFramebuffer===void 0&&Ae.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ae.setTextureCube(T,0):T.isData3DTexture?Ae.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ae.setTexture2DArray(T,0):Ae.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){D=0,g=0,y=null,ge.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Qd={courses:[["\u30E1\u30CB\u30E5\u30FC\u30FB\u5DE5\u7A0B","\u53D7\u3051\u308B\u6CE8\u6587\u3084\u6761\u4EF6","\u6E96\u5099\u304B\u3089\u4F5C\u696D\u307E\u3067","\u4ED5\u4E0A\u3052\u3068\u78BA\u8A8D","\u6CE8\u610F\u70B9\u30FB\u5206\u5C90"],["\u5171\u901A\u306E\u53D7\u4ED8","\u521D\u56DE\u30FB\u518D\u6765\u3068\u3082\u5DE6\u53F310\u672C\u3092\u78BA\u8A8D","\u5E0C\u671B\u5199\u771F\u3092\u5730\u8272\u3001\u9577\u3055\u3001\u5F62\u3001\u88C5\u98FE\u306B\u5206\u3051\u308B\u3002\u65E2\u5B58\u6750\u6599\u3001\u904E\u53BB\u306E\u53CD\u5FDC\u3001\u50B7\u3084\u9055\u548C\u611F\u3001\u751F\u6D3B\u4E0A\u306E\u5236\u7D04\u3092\u805E\u304F\u3002","\u6307\u5225\u306B\u6B8B\u3059\u30FB\u5916\u3059\u30FB\u76F4\u3059\u3092\u6C7A\u3081\u3001\u6642\u9593\u3084\u6599\u91D1\u306E\u7BC4\u56F2\u306B\u5408\u610F\u3059\u308B\u3002","\u7570\u5E38\u304C\u3042\u308C\u3070\u4FDD\u7559\u3002\u8A3A\u65AD\u3057\u306A\u3044\u3002"],["\u885B\u751F\u306E\u6E96\u5099","\u5BA2\u3054\u3068\u306B\u5E2D\u3068\u5668\u5177\u3092\u5165\u308C\u66FF\u3048\u308B","\u624B\u6307\u3068\u4F5C\u696D\u9762\u3092\u6574\u3048\u3001\u51E6\u7406\u6E08\u307F\u5668\u5177\u30FB\u5358\u56DE\u7528\u54C1\u30FB\u4F7F\u7528\u6E08\u307F\u306E\u7F6E\u304D\u5834\u3092\u5206\u3051\u308B\u3002","\u7D42\u4E86\u5F8C\u306F\u518D\u4F7F\u7528\u54C1\u3092\u6D17\u6D44\u3057\u3001\u6750\u8CEA\u3084\u8840\u6DB2\u4ED8\u7740\u306E\u6709\u7121\u306B\u5FDC\u3058\u305F\u65B9\u6CD5\u3067\u51E6\u7406\u30FB\u4FDD\u7BA1\u3002","\u5358\u56DE\u7528\u54C1\u3092\u518D\u4F7F\u7528\u3057\u306A\u3044\u3002\u8A73\u7D30\u306F\u885B\u751F\u3068\u5B89\u5168\u3078\u3002"],["\u81EA\u722A\u30B1\u30A2\u306E\u307F","\u9577\u3055\u3068\u5F62\u3092\u305D\u308D\u3048\u305F\u3044","\u5DE6\u53F3\u306E\u9577\u3055\u3092\u6BD4\u3079\u3066\u81EA\u7531\u7E01\u3092\u6574\u3048\u3001\u6E6F\u3092\u4F7F\u3046\u304B\u6C7A\u3081\u308B\u3002\u722A\u5468\u308A\u306E\u4E0D\u8981\u306A\u89D2\u8CEA\u3092\u6271\u3044\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u8868\u9762\u3092\u6574\u3048\u308B\u3002","\u5148\u7AEF\u306E\u5F15\u3063\u639B\u304B\u308A\u3092\u898B\u3066\u4FDD\u6E7F\u3059\u308B\u3002","\u5F8C\u3067\u5857\u5E03\u3059\u308B\u5834\u5408\u306F\u6CB9\u5206\u306E\u9806\u5E8F\u3092\u88FD\u54C1\u306B\u5408\u308F\u305B\u308B\u3002"],["\u30DD\u30EA\u30C3\u30B7\u30E5","\u81EA\u7136\u4E7E\u71E5\u306E\u8272\u3092\u5E0C\u671B","\u5FC5\u8981\u306A\u3089\u65E7\u8272\u3092\u9664\u53BB\u3002\u5F62\u3068\u8868\u9762\u3092\u6574\u3048\u3001\u4E0B\u5730\u3001\u8584\u3044\u8272\u3001\u5FC5\u8981\u306A\u91CD\u306D\u5857\u308A\u3001\u4ED5\u4E0A\u3052\u306E\u9806\u306B\u9032\u3080\u3002","\u8107\u306F\u6307\u3092\u56DE\u3057\u3066\u5857\u308A\u3001\u306F\u307F\u51FA\u3057\u3092\u4FEE\u6B63\u3002\u4E7E\u304F\u307E\u3067\u63A5\u89E6\u3092\u907F\u3051\u308B\u3002","\u901F\u4E7E\u6027\u3084\u30D9\u30FC\u30B9\u4E0D\u8981\u306E\u6307\u5B9A\u3092\u512A\u5148\u3002"],["\u30B8\u30A7\u30EB\u5358\u8272","\u65B0\u898F\u30FB\u5EF6\u9577\u306A\u3057","\u6574\u722A\u3001\u722A\u5468\u308A\u3001\u6307\u5B9A\u306E\u524D\u51E6\u7406\u3002\u4E0B\u5730\u3092\u5857\u308A\u6307\u5B9A\u786C\u5316\u3002\u8272\u3092\u8584\u304F\u5E83\u3052\u5C64\u3054\u3068\u306B\u786C\u5316\u3057\u3001\u30C8\u30C3\u30D7\u3092\u91CD\u306D\u3066\u6307\u5B9A\u786C\u5316\u3002","\u6839\u5143\u306E\u9699\u9593\u3001\u4E21\u8107\u3001\u5148\u7AEF\u3001\u6A2A\u306E\u539A\u307F\u3092\u78BA\u8A8D\u3002\u5FC5\u8981\u306A\u88FD\u54C1\u3060\u3051\u62ED\u304F\u3002","\u76AE\u819A\u4ED8\u7740\u3092\u6B8B\u3057\u3066\u7167\u5C04\u3057\u306A\u3044\u3002"],["\u30B8\u30A7\u30EB\u30D5\u30EC\u30F3\u30C1","\u5148\u7AEF\u3060\u3051\u767D\u304F\u3057\u305F\u3044","\u4E0B\u5730\u3068\u5730\u8272\u3092\u4ED5\u4E0A\u3052\u3001\u5DE6\u53F3\u306E\u7D42\u70B9\u3068\u5F27\u306E\u6DF1\u3055\u3092\u6C7A\u3081\u308B\u3002\u5148\u7AEF\u3092\u57CB\u3081\u3066\u5883\u754C\u3092\u4FEE\u6B63\u3057\u3066\u304B\u3089\u56FA\u5B9A\u3057\u4FDD\u8B77\u3002","\u4E0A\u304B\u3089\u5F27\u306E\u6DF1\u3055\u3001\u659C\u3081\u304B\u3089\u5148\u7AEF\u306E\u539A\u307F\u3092\u6BD4\u3079\u308B\u3002","\u767D\u3044\u6750\u6599\u3067\u5148\u7AEF\u81EA\u4F53\u3092\u9020\u5F62\u3059\u308B\u65B9\u6CD5\u306F\u5225\u5DE5\u7A0B\u3002"],["\u30A2\u30FC\u30C82\u672C","\u4E21\u85AC\u6307\u306B\u82B1\u3001\u4ED68\u672C\u5358\u8272\u306E\u4F8B","\u5168\u6307\u306E\u5730\u8272\u3092\u4F5C\u308B\u3002\u85AC\u6307\u3060\u3051\u82B1\u5F01\u3001\u82B1\u82AF\u3001\u88C5\u98FE\u306E\u9806\u306B\u65BD\u3059\u3002\u4ED6\u306E\u6307\u3068\u5206\u3051\u3066\u4ED5\u4E0A\u3052\u3092\u7BA1\u7406\u3002","\u4E21\u624B\u3067\u82B1\u306E\u5411\u304D\u3084\u5927\u304D\u3055\u3092\u6BD4\u8F03\u3057\u3001\u88C5\u98FE\u306E\u89D2\u3092\u78BA\u8A8D\u3002","\u914D\u7F6E\u306F\u6CE8\u6587\u4F8B\u3002\u7247\u624B\u306B2\u672C\u306E\u5E97\u3082\u3042\u308B\u3002"],["\u81EA\u722A\u306E\u88DC\u5F37","\u9577\u3055\u3092\u7DAD\u6301\u3057\u3066\u539A\u307F\u3092\u88DC\u3044\u305F\u3044","\u9069\u5408\u3059\u308B\u4E0B\u5730\u3092\u9078\u3073\u3001\u5FC5\u8981\u90E8\u306B\u9020\u5F62\u6750\u3092\u914D\u308A\u6839\u5143\u3068\u5148\u7AEF\u3078\u3064\u306A\u3050\u3002\u6750\u6599\u306B\u5408\u3046\u65B9\u6CD5\u3067\u56FA\u3081\u308B\u3002","\u6A2A\u306E\u5F27\u3068\u5148\u7AEF\u65AD\u9762\u3092\u78BA\u8A8D\u3057\u3066\u4ED5\u4E0A\u3052\u308B\u3002","\u9577\u3055\u3092\u8FFD\u52A0\u3057\u305F\u6307\u3068\u5206\u3051\u3066\u8A18\u9332\u3002"],["\u90E8\u5206\u88DC\u4FEE","1\u672C\u3060\u3051\u8EFD\u3044\u640D\u50B7\u3092\u76F8\u8AC7","\u76AE\u819A\u3084\u722A\u5E8A\u307E\u3067\u5F71\u97FF\u304C\u7591\u308F\u308C\u308B\u5834\u5408\u306F\u4E2D\u6B62\u3002\u65BD\u8853\u53EF\u80FD\u306A\u7BC4\u56F2\u3067\u3001\u88DC\u5F37\u5E03\u3092\u4F7F\u3046\u65B9\u5F0F\u304B\u5C02\u7528\u7C89\u3092\u4F7F\u3046\u65B9\u5F0F\u3092\u9078\u3076\u3002","\u88DC\u4FEE\u90E8\u306E\u6BB5\u5DEE\u3068\u7AEF\u306E\u6D6E\u304D\u3092\u78BA\u8A8D\u3057\u3001\u4F7F\u7528\u6750\u3092\u8A18\u9332\u3002","\u63A5\u7740\u5264\u3068\u5E03\u306E\u7D44\u307F\u5408\u308F\u305B\u306B\u6CE8\u610F\u3002\u5C02\u7528\u54C1\u306E\u624B\u9806\u306B\u5F93\u3046\u3002"],["\u5168\u9762\u30C1\u30C3\u30D7","10\u672C\u306E\u9577\u3055\u3092\u305D\u308D\u3048\u308B","\u6307\u5225\u306B\u5E45\u3068\u53CD\u308A\u3092\u4EEE\u5408\u308F\u305B\u3002\u63A5\u7740\u65B9\u5F0F\u306B\u5FDC\u3058\u3066\u5185\u9762\u3068\u81EA\u722A\u3092\u6E96\u5099\u3057\u3001\u7247\u7AEF\u304B\u3089\u5408\u308F\u305B\u3066\u7A7A\u6C17\u3092\u9003\u304C\u3059\u3002","\u5149\u786C\u5316\u578B\u306F\u9069\u5408\u30C1\u30C3\u30D7\u3067\u4EEE\u56FA\u5B9A\u304B\u3089\u6307\u5B9A\u786C\u5316\u3078\u3002\u5074\u9762\u304B\u3089\u9699\u9593\u3092\u78BA\u8A8D\u3002","\u4E0D\u900F\u660E\u306A\u88C5\u98FE\u3067\u5149\u304C\u906E\u3089\u308C\u308B\u7D44\u307F\u5408\u308F\u305B\u3092\u907F\u3051\u308B\u3002"],["\u30CF\u30FC\u30D5\u30C1\u30C3\u30D7","\u5148\u7AEF\u3092\u52A0\u3048\u3066\u88DC\u5F37\u3059\u308B","\u63A5\u5408\u5E45\u3092\u5408\u308F\u305B\u3066\u5148\u7AEF\u306B\u88C5\u7740\u3002\u4EBA\u5DE5\u90E8\u5206\u306E\u6BB5\u5DEE\u3092\u8ABF\u6574\u3057\u3001\u5BFE\u5FDC\u3059\u308B\u30B8\u30A7\u30EB\u3001\u30A2\u30AF\u30EA\u30EB\u3001\u30E9\u30C3\u30D7\u306E\u3044\u305A\u308C\u304B\u3067\u88DC\u3046\u3002","\u63A5\u5408\u7DDA\u3001\u4E2D\u5FC3\u8EF8\u3001\u88CF\u306E\u6BB5\u5DEE\u3092\u78BA\u8A8D\u3002","\u6BB5\u5DEE\u3092\u6D88\u3059\u305F\u3081\u306B\u81EA\u722A\u3092\u524A\u308A\u8FBC\u307E\u306A\u3044\u3002"],["\u30D5\u30A9\u30FC\u30E0\u5EF6\u9577","\u4E0B\u304B\u3089\u652F\u3048\u3066\u30B8\u30A7\u30EB\u3067\u4F5C\u308B","\u81EA\u7531\u7E01\u306E\u4E0B\u306B\u578B\u3092\u5408\u308F\u305B\u3001\u8EF8\u3068\u9699\u9593\u3092\u78BA\u8A8D\u3002\u5148\u7AEF\u306E\u571F\u53F0\u3092\u4F5C\u308A\u3001\u6307\u5B9A\u306E\u56FA\u5B9A\u5F8C\u306B\u539A\u307F\u3092\u3064\u306A\u3050\u3002","\u578B\u3092\u5916\u305B\u308B\u72B6\u614B\u3067\u5916\u3057\u3001\u5074\u9762\u3001\u88CF\u9762\u3001\u5148\u7AEF\u3092\u6574\u3048\u308B\u3002","\u4EEE\u786C\u5316\u3068\u6700\u7D42\u786C\u5316\u306E\u9806\u306F\u88FD\u54C1\u6307\u5B9A\u3002"],["\u30A2\u30AF\u30EA\u30EB\u5EF6\u9577","\u6DB2\u3068\u7C89\u3067\u5F62\u3092\u4F5C\u308B","\u578B\u3092\u5408\u308F\u305B\u3001\u7B46\u3067\u6DB2\u3068\u7C89\u3092\u5408\u308F\u305B\u308B\u3002\u7389\u3092\u7F6E\u3044\u3066\u62BC\u3057\u5E83\u3052\u3001\u5148\u7AEF\u3068\u722A\u4E0A\u306E\u6750\u6599\u3092\u3064\u306A\u3050\u3002","\u786C\u5316\u3092\u78BA\u8A8D\u3057\u3066\u5F62\u3092\u6574\u3048\u3001\u722A\u5148\u304B\u3089\u5DE6\u53F3\u306E\u539A\u307F\u3092\u898B\u308B\u3002","\u30B8\u30A7\u30EB\u306E\u7167\u5C04\u624B\u9806\u3092\u8EE2\u7528\u3057\u306A\u3044\u3002\u63DB\u6C17\u306B\u914D\u616E\u3002"],["\u4E0A\u578B\u6210\u5F62","\u4E0A\u304B\u3089\u578B\u3092\u5F53\u3066\u3066\u8F2A\u90ED\u3092\u4F5C\u308B","\u578B\u306E\u5185\u5074\u306B\u6750\u6599\u3092\u914D\u308A\u3001\u6839\u5143\u3084\u4E21\u5074\u306B\u3042\u3075\u308C\u306A\u3044\u3088\u3046\u4F4D\u7F6E\u3092\u5408\u308F\u305B\u308B\u3002\u88CF\u306E\u4F59\u5270\u3082\u78BA\u8A8D\u3057\u3066\u6307\u5B9A\u786C\u5316\u3002","\u578B\u3092\u5916\u3057\u3066\u5074\u7E01\u3068\u5148\u7AEF\u88CF\u3092\u70B9\u691C\u3002","\u6B8B\u308B\u5168\u9762\u30C1\u30C3\u30D7\u3068\u5916\u3059\u578B\u3092\u533A\u5225\u3002"],["\u30C7\u30A3\u30C3\u30D7","\u5C02\u7528\u6DB2\u3068\u7C89\u306E\u30AB\u30E9\u30FC","\u5FC5\u8981\u91CF\u3092\u5225\u306B\u53D6\u308A\u5206\u3051\u3001\u6307\u5B9A\u6DB2\u3068\u7C89\u3067\u5C64\u3092\u4F5C\u308B\u3002\u4F59\u5206\u306A\u7C89\u3092\u6255\u3044\u3001\u5C02\u7528\u306E\u786C\u5316\u4FC3\u9032\u5264\u3068\u4ED5\u4E0A\u3052\u3092\u6307\u5B9A\u9806\u3067\u4F7F\u3046\u3002","\u8272\u3080\u3089\u3001\u5074\u9762\u306E\u81A8\u3089\u307F\u3001\u5148\u7AEF\u306E\u539A\u307F\u3092\u898B\u308B\u3002","\u4F7F\u3063\u305F\u7C89\u3092\u5171\u7528\u5BB9\u5668\u306B\u623B\u3055\u306A\u3044\u3002"],["\u30D5\u30A3\u30EB\u30A4\u30F3","\u518D\u6765\u30FB\u5BC6\u7740\u3057\u305F\u5C64\u3092\u6B8B\u305B\u308B\u5834\u5408","\u65E2\u5B58\u6750\u6599\u3068\u5BC6\u7740\u3092\u78BA\u8A8D\u3057\u3001\u8272\u3084\u50B7\u3093\u3060\u90E8\u5206\u3092\u9664\u304F\u3002\u65B0\u3057\u304F\u4F38\u3073\u305F\u90E8\u5206\u3092\u6E96\u5099\u3057\u3001\u65E2\u5B58\u5C64\u3068\u306E\u5883\u3092\u3064\u306A\u3050\u3002","\u5FC5\u8981\u306A\u3089\u9802\u70B9\u3082\u4F5C\u308A\u76F4\u3057\u3066\u5F69\u8272\u3002\u6B21\u56DE\u7528\u306B\u6B8B\u3057\u305F\u5C64\u3092\u8A18\u9332\u3002","\u6D6E\u304D\u3092\u8986\u308F\u306A\u3044\u3002\u672A\u77E5\u306E\u6750\u6599\u306F\u9069\u5408\u78BA\u8A8D\u3092\u512A\u5148\u3002"],["\u30AA\u30D5\u306E\u307F","\u4F55\u3067\u4ED8\u3044\u3066\u3044\u308B\u304B\u3092\u78BA\u8A8D","\u30DD\u30EA\u30C3\u30B7\u30E5\u306F\u5C02\u7528\u9664\u53BB\u5264\u3002\u8EDF\u5316\u578B\u306F\u6307\u5B9A\u306E\u524D\u51E6\u7406\u3068\u8EDF\u5316\u3002\u524A\u308B\u578B\u306F\u4EBA\u5DE5\u5C64\u3092\u8B58\u5225\u3002\u30B7\u30FC\u30EB\u3084\u30D4\u30FC\u30EB\u30AA\u30D5\u306F\u500B\u5225\u624B\u9806\u3002","\u7121\u7406\u306B\u5265\u304C\u3055\u305A\u3001\u6B8B\u308B\u6750\u6599\u3068\u81EA\u722A\u306E\u72B6\u614B\u3092\u78BA\u8A8D\u3057\u3066\u6574\u3048\u308B\u3002","\u6642\u9593\u3084\u6EB6\u5264\u3092\u5168\u65B9\u5F0F\u3067\u5171\u901A\u306B\u3057\u306A\u3044\u3002"],["\u30D5\u30C3\u30C8","\u8DB3\u722A\u306E\u5F69\u8272\u3068\u8DB3\u808C\u306E\u30B1\u30A2","\u8DB3\u8DBE\u3068\u76AE\u819A\u306E\u72B6\u614B\u3092\u78BA\u8A8D\u3002\u6574\u722A\u3068\u722A\u5468\u308A\u306E\u30B1\u30A2\u5F8C\u3001\u5E0C\u671B\u3068\u9069\u5408\u6027\u306B\u5FDC\u3058\u3066\u8DB3\u808C\u306E\u624B\u5165\u308C\u3092\u884C\u3046\u3002\u5F69\u8272\u9762\u3092\u6E96\u5099\u3057\u8DB3\u8DBE\u3092\u5206\u3051\u3066\u5857\u308B\u3002","\u96A3\u306E\u6307\u3078\u306E\u63A5\u89E6\u3001\u9774\u3068\u306E\u5E72\u6E09\u3001\u8DB3\u6D74\u8A2D\u5099\u306E\u6D17\u6D44\u30FB\u6D88\u6BD2\u3092\u78BA\u8A8D\u3002","\u50B7\u3084\u7570\u5E38\u304C\u3042\u308B\u5834\u5408\u306F\u4FDD\u7559\u3002\u6CBB\u7642\u306F\u542B\u3081\u306A\u3044\u3002"],["\u9000\u5E97\u30FB\u6B21\u56DE","\u4ED5\u4E0A\u3052\u5F8C\u306E\u78BA\u8A8D","\u4E21\u624B\u3092\u4E0A\u3001\u6A2A\u3001\u5148\u7AEF\u3001\u88CF\u304B\u3089\u78BA\u8A8D\u3002\u6307\u5225\u306B\u88FD\u54C1\u540D\u3001\u6B8B\u3057\u305F\u6750\u6599\u3001\u8272\u3001\u88C5\u98FE\u3001\u5916\u3057\u65B9\u3092\u6B8B\u3059\u3002","\u5F15\u3063\u639B\u304B\u308A\u3084\u9055\u548C\u611F\u3092\u805E\u304D\u3001\u7121\u7406\u306B\u5265\u304C\u3055\u306A\u3044\u3088\u3046\u4F1D\u3048\u308B\u3002","\u75DB\u307F\u3001\u767A\u75B9\u3001\u816B\u308C\u306A\u3069\u306F\u4F7F\u7528\u3092\u4E2D\u6B62\u3057\u533B\u7642\u6A5F\u95A2\u3078\u76F8\u8AC7\u3002"]],issues:[["\u5834\u9762","\u6C17\u3065\u3044\u305F\u3053\u3068","\u78BA\u8A8D\u3059\u308B\u70B9","\u5BFE\u5FDC\u4F8B"],["\u53D7\u4ED8","\u300C\u30AA\u30D5\u3042\u308A\u300D\u3060\u3051\u3067\u4E88\u7D04","\u6B21\u3082\u5857\u308B\u304B\u3001\u524D\u56DE\u306E\u6750\u6599\u3001\u9577\u3055\u51FA\u3057\u3084\u5927\u578B\u30D1\u30FC\u30C4\u306E\u6709\u7121\u3092\u805E\u304F\u3002","\u30AA\u30D5\u306E\u307F\u30FB\u4ED8\u3051\u66FF\u3048\u30FB\u90E8\u5206\u88DC\u4FEE\u306B\u5206\u3051\u308B\u3002"],["\u885B\u751F","\u4F7F\u7528\u6E08\u307F\u5668\u5177\u304C\u6E05\u6F54\u306A\u5668\u5177\u3068\u6DF7\u5728","\u4F5C\u696D\u3092\u6B62\u3081\u3001\u533A\u5225\u3067\u304D\u306A\u3044\u5668\u5177\u3092\u51E6\u7406\u6E08\u307F\u6271\u3044\u3057\u306A\u3044\u3002","\u5B89\u5168\u306B\u4F7F\u7528\u3067\u304D\u308B\u5225\u306E\u5668\u5177\u3092\u6E96\u5099\u3059\u308B\u3002"],["\u65BD\u8853\u524D","\u767A\u8D64\u3001\u75DB\u307F\u3001\u50B7\u3001\u539F\u56E0\u4E0D\u660E\u306E\u5909\u8272","\u6750\u6599\u3067\u96A0\u3057\u305F\u308A\u75C5\u540D\u3092\u5224\u65AD\u3057\u305F\u308A\u3057\u306A\u3044\u3002","\u8A72\u5F53\u65BD\u8853\u3092\u4FDD\u7559\u3057\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u53D7\u8A3A\u3092\u52E7\u3081\u308B\u3002"],["\u6574\u722A","\u4E0A\u304B\u3089\u898B\u308B\u3068\u5148\u7AEF\u304C\u50BE\u304F","\u6307\u306E\u5411\u304D\u3001\u722A\u306E\u8EF8\u3001\u5DE6\u53F3\u5074\u7E01\u3092\u5206\u3051\u3066\u78BA\u8A8D\u3002","\u624B\u3092\u6B63\u9762\u306B\u623B\u3057\u3001\u6B8B\u305B\u308B\u9577\u3055\u3092\u78BA\u8A8D\u3057\u3066\u304B\u3089\u5F62\u3092\u8ABF\u6574\u3002"],["\u5857\u5E03","\u8107\u306B\u30B8\u30A7\u30EB\u304C\u6D41\u308C\u305F","\u6307\u306E\u50BE\u304D\u3001\u6750\u6599\u91CF\u3001\u7F6E\u3044\u3066\u304B\u3089\u306E\u6642\u9593\u3092\u898B\u308B\u3002","\u4ED8\u7740\u3057\u305F\u72B6\u614B\u3067\u7167\u5C04\u305B\u305A\u3001\u88FD\u54C1\u6307\u5B9A\u306B\u6CBF\u3044\u9664\u53BB\u30FB\u6E05\u6383\u3002"],["\u5857\u5E03","\u7B4B\u3084\u51F9\u51F8\u304C\u6B8B\u308B","\u659C\u3081\u304B\u3089\u53CD\u5C04\u306E\u5207\u308C\u3092\u898B\u3066\u3001\u5730\u8272\u306E\u3080\u3089\u3068\u8868\u9762\u306E\u6BB5\u5DEE\u3092\u533A\u5225\u3002","\u786C\u5316\u524D\u306A\u3089\u91CF\u3068\u7B46\u904B\u3073\u3092\u8ABF\u6574\u3002\u539A\u5857\u308A\u3057\u3066\u96A0\u3055\u306A\u3044\u3002"],["\u786C\u5316","\u7167\u5C04\u4E2D\u306B\u5F37\u3044\u71B1\u3055\u3084\u75DB\u307F","\u7167\u5C04\u3092\u4E2D\u65AD\u3057\u3001\u72B6\u614B\u3092\u78BA\u8A8D\u3059\u308B\u3002","\u7121\u7406\u306B\u7D9A\u3051\u305A\u6750\u6599\u91CF\u3068\u6307\u5B9A\u6761\u4EF6\u3092\u78BA\u8A8D\u3002\u7570\u5E38\u304C\u7D9A\u3051\u3070\u65BD\u8853\u3092\u4E2D\u6B62\u3002"],["\u786C\u5316","\u62ED\u3044\u3066\u3082\u5185\u90E8\u304C\u8EDF\u3089\u304B\u3044\u7591\u3044","\u6B63\u5E38\u306A\u8868\u9762\u306E\u7C98\u7740\u3060\u3051\u304B\u3001\u88FD\u54C1\u3068\u30E9\u30A4\u30C8\u306E\u4E0D\u4E00\u81F4\u304C\u306A\u3044\u304B\u78BA\u8A8D\u3002","\u4E0A\u5857\u308A\u3067\u5C01\u3058\u305A\u4F5C\u696D\u3092\u4E2D\u6B62\u3002\u88FD\u9020\u5143\u306E\u6307\u793A\u3092\u78BA\u8A8D\u3059\u308B\u3002"],["\u5EF6\u9577","\u30C1\u30C3\u30D7\u306E\u9699\u9593\u3084\u6C17\u6CE1","\u5E45\u4E0D\u8DB3\u3001\u53CD\u308A\u306E\u4E0D\u4E00\u81F4\u3001\u5F53\u3066\u308B\u89D2\u5EA6\u3092\u78BA\u8A8D\u3002","\u56FA\u5B9A\u524D\u306B\u5916\u3057\u3066\u4EEE\u5408\u308F\u305B\u3092\u3084\u308A\u76F4\u3059\u3002\u62BC\u3057\u3064\u3076\u3057\u3066\u5408\u308F\u305B\u306A\u3044\u3002"],["\u5EF6\u9577","\u30D5\u30A9\u30FC\u30E0\u306E\u5148\u304C\u4E0B\u3092\u5411\u304F","\u771F\u6A2A\u304B\u3089\u81EA\u722A\u3068\u306E\u63A5\u7D9A\u3068\u578B\u306E\u89D2\u5EA6\u3092\u898B\u308B\u3002","\u6750\u6599\u3092\u7F6E\u304F\u524D\u306B\u578B\u3092\u5408\u308F\u305B\u76F4\u3059\u3002"],["\u30A2\u30FC\u30C8","\u306B\u3058\u307F\u304C\u5E83\u304C\u308A\u904E\u304E\u308B","\u4E0B\u5730\u3001\u8272\u91CF\u3001\u7F6E\u3044\u305F\u9593\u9694\u3001\u56FA\u5B9A\u307E\u3067\u306E\u6642\u9593\u3092\u898B\u308B\u3002","\u8A66\u3057\u5857\u308A\u3067\u4E00\u6761\u4EF6\u305A\u3064\u5909\u3048\u3001\u8F2A\u90ED\u304C\u6B8B\u308B\u6BB5\u968E\u3092\u9078\u3076\u3002"],["\u30A2\u30FC\u30C8","\u5149\u306E\u5E2F\u304C\u72D9\u3044\u3068\u9055\u3046","\u78C1\u77F3\u306E\u5411\u304D\u3001\u8DDD\u96E2\u3001\u79FB\u52D5\u7D4C\u8DEF\u3068\u898B\u308B\u89D2\u5EA6\u3092\u5206\u3051\u308B\u3002","\u786C\u5316\u524D\u306B\u8ABF\u6574\u3057\u3001\u786C\u5316\u5F8C\u306F\u7167\u660E\u3068\u624B\u306E\u89D2\u5EA6\u3067\u6BD4\u8F03\u3002"],["\u30A2\u30FC\u30C8","\u98FE\u308A\u306E\u7AEF\u304C\u5F15\u3063\u639B\u304B\u308B","\u659C\u3081\u3068\u6A2A\u304B\u3089\u89D2\u3001\u53F0\u5EA7\u3001\u9699\u9593\u3092\u898B\u308B\u3002","\u56FA\u5B9A\u65B9\u6CD5\u3092\u898B\u76F4\u3059\u3002\u53CE\u307E\u3089\u306A\u3051\u308C\u3070\u5C0F\u3055\u3044\u98FE\u308A\u306B\u66FF\u3048\u308B\u3002"],["\u518D\u6765","\u6839\u5143\u304C\u4F38\u3073\u9802\u70B9\u304C\u524D\u3078\u305A\u308C\u305F","\u6B63\u9762\u306E\u4F38\u3073\u5E45\u306B\u52A0\u3048\u3066\u5074\u9762\u306E\u5F27\u3068\u5BC6\u7740\u3092\u78BA\u8A8D\u3002","\u6B8B\u305B\u308B\u90E8\u5206\u3092\u9078\u3073\u3001\u5FC5\u8981\u306A\u3089\u539A\u307F\u3092\u914D\u308A\u76F4\u3059\u3002"],["\u9664\u53BB","\u6EB6\u5264\u3067\u8EDF\u5316\u3057\u306A\u3044","\u6750\u6599\u306E\u7A2E\u985E\u3001\u4E0A\u5C64\u3001\u88FD\u54C1\u6307\u5B9A\u306E\u524D\u51E6\u7406\u3092\u518D\u78BA\u8A8D\u3002","\u5F37\u304F\u3053\u305D\u3052\u305A\u3001\u9664\u53BB\u65B9\u6CD5\u304C\u4E0D\u660E\u306A\u307E\u307E\u7D9A\u3051\u306A\u3044\u3002"]],arts:[["\u5206\u985E","\u30C7\u30B6\u30A4\u30F3\u30FB\u6280\u6CD5","\u898B\u305F\u76EE\u306E\u7279\u5FB4","\u624B\u9806\u4F8B\u30FB\u9053\u5177\u306E\u52D5\u304D","\u4ED5\u4E0A\u304C\u308A\u306E\u898B\u65B9"],["\u8272\u5883\u754C","\u738B\u9053\u30D5\u30EC\u30F3\u30C1","\u6DE1\u3044\u5730\u8272\u3068\u767D\u3044\u5148\u7AEF","\u5DE6\u53F3\u306E\u7AEF\u3068\u4E2D\u592E\u3092\u6C7A\u3081\u3066\u5F27\u3092\u3064\u306A\u304E\u5148\u7AEF\u3092\u57CB\u3081\u308B\u3002","\u6B63\u9762\u304B\u3089\u4E21\u7AEF\u306E\u9AD8\u3055\u3001\u771F\u4E0A\u304B\u3089\u5F27\u306E\u6DF1\u3055\u3092\u898B\u308B\u3002"],["\u8272\u5883\u754C","\u30B9\u30AD\u30CB\u30FC\uFF0F\u7D30\u30D5\u30EC\u30F3\u30C1","\u3054\u304F\u7D30\u3044\u5148\u7AEF\u8272","\u7D30\u7B46\u3067\u7AEF\u304B\u3089\u4E2D\u592E\u3078\u77ED\u3044\u533A\u9593\u3092\u3064\u306A\u3050\u3002","\u722A\u5E45\u306E\u9055\u3046\u6307\u3067\u7DDA\u306E\u592A\u3055\u3092\u898B\u6BD4\u3079\u308B\u3002"],["\u8272\u5883\u754C","\u659C\u3081\u30D5\u30EC\u30F3\u30C1","\u659C\u3081\u306B\u5207\u308A\u66FF\u308F\u308B\u5148\u7AEF","\u4E21\u5074\u306E\u8D77\u70B9\u3092\u305A\u3089\u3057\u3066\u7DDA\u3092\u5F15\u304D\u3001\u5148\u5074\u3060\u3051\u3092\u5857\u308B\u3002","\u5DE6\u53F3\u306E\u624B\u3067\u50BE\u304D\u3092\u53CD\u8EE2\u3059\u308B\u304B\u6307\u5B9A\u3059\u308B\u3002"],["\u8272\u5883\u754C","\u30C0\u30D6\u30EB\u30D5\u30EC\u30F3\u30C1","\u4E8C\u91CD\u306E\u5F27","\u6700\u521D\u306E\u5F27\u3092\u56FA\u5B9A\u3057\u3001\u9593\u9694\u3092\u6B8B\u3057\u3066\u5225\u8272\u3092\u5F15\u304F\u3002","\u4E2D\u592E\u3060\u3051\u9593\u9694\u304C\u72ED\u304F\u306A\u3063\u3066\u3044\u306A\u3044\u304B\u3002"],["\u8272\u5883\u754C","\u30CF\u30FC\u30D5\u30E0\u30FC\u30F3","\u6839\u5143\u306E\u534A\u6708\u3092\u6B8B\u3059\u3001\u307E\u305F\u306F\u5225\u8272\u306B\u3059\u308B","\u6839\u5143\u306E\u5F27\u3092\u578B\u3084\u7D30\u7B46\u3067\u533A\u5207\u308A\u3001\u5916\u5074\u3092\u5857\u308B\u3002","\u6839\u5143\u306E\u76AE\u819A\u3068\u306E\u9593\u9694\u3068\u534A\u6708\u306E\u5BFE\u79F0\u6027\u3092\u898B\u308B\u3002"],["\u8272\u5883\u754C","\u30CD\u30AC\u30C6\u30A3\u30D6\u30B9\u30DA\u30FC\u30B9","\u5730\u8272\u3084\u900F\u660E\u90E8\u5206\u3092\u610F\u56F3\u7684\u306B\u6B8B\u3059","\u5857\u3089\u306A\u3044\u9818\u57DF\u3092\u6C7A\u3081\u3066\u578B\u3092\u7F6E\u304D\u3001\u8272\u3092\u5165\u308C\u3066\u578B\u3092\u5916\u3059\u3002","\u900F\u660E\u306E\u4FDD\u8B77\u819C\u3068\u8272\u306E\u306A\u3044\u9818\u57DF\u3092\u5206\u3051\u308B\u3002"],["\u8272\u5883\u754C","\u30AC\u30E9\u30B9\u30D5\u30EC\u30F3\u30C1","\u5148\u7AEF\u306B\u7815\u3044\u305F\u30AC\u30E9\u30B9\u306E\u3088\u3046\u306A\u53CD\u5C04","\u5148\u7AEF\u306E\u30E9\u30E1\u306B\u8584\u3044\u30DB\u30ED\u30B0\u30E9\u30E0\u7247\u3092\u91CD\u306D\u3001\u89D2\u3092\u53CE\u3081\u3066\u8986\u3046\u3002","\u6A2A\u304B\u3089\u7A81\u51FA\u3092\u78BA\u8A8D\u3057\u3001\u624B\u3092\u632F\u3063\u3066\u53CD\u5C04\u3092\u898B\u308B\u3002"],["\u307C\u304B\u3057","\u30AB\u30E9\u30FC\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3","\u5148\u7AEF\u3078\u6FC3\u304F\u306A\u308B\u8272","\u8584\u3044\u8272\u3092\u5E83\u304F\u7F6E\u304D\u3001\u5148\u306B\u5411\u3051\u3066\u91CD\u306D\u308B\u7BC4\u56F2\u3092\u72ED\u3081\u308B\u3002","\u5883\u754C\u306E\u5E2F\u3068\u5DE6\u53F3\u306E\u6FC3\u5EA6\u5DEE\u3092\u898B\u308B\u3002"],["\u307C\u304B\u3057","\u7E26\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3","\u5DE6\u53F3\u3067\u8272\u304C\u5909\u308F\u308B","\u5DE6\u53F3\u3078\u5225\u8272\u3092\u7F6E\u304D\u3001\u5883\u754C\u306B\u6CBF\u3063\u3066\u6839\u5143\u304B\u3089\u5148\u3078\u7B46\u3092\u901A\u3059\u3002","\u5883\u754C\u3092\u5E83\u3052\u3059\u304E\u3066\u4E21\u8272\u304C\u6FC1\u3063\u3066\u3044\u306A\u3044\u304B\u3002"],["\u307C\u304B\u3057","\u30C1\u30FC\u30AF\uFF0F\u30AA\u30FC\u30E9","\u4E2D\u5FC3\u306B\u8272\u304C\u96C6\u307E\u308A\u5468\u8FBA\u3078\u8584\u304F\u306A\u308B","\u4E2D\u592E\u306B\u5C11\u91CF\u7F6E\u3044\u3066\u5916\u5468\u3092\u8EFD\u304F\u305F\u305F\u304D\u3001\u4E2D\u592E\u3092\u91CD\u306D\u308B\u3002","\u722A\u5468\u308A\u307E\u3067\u4E00\u8272\u306B\u306A\u3063\u3066\u3044\u306A\u3044\u304B\u3002"],["\u307C\u304B\u3057","\u30D9\u30A4\u30D3\u30FC\u30D6\u30FC\u30DE\u30FC","\u4E73\u767D\u306E\u5148\u3068\u30D4\u30F3\u30AF\u7CFB\u306E\u6839\u5143\u304C\u6EB6\u3051\u5408\u3046","\u767D\u306E\u7AEF\u3092\u8584\u304F\u5E83\u3052\u3001\u5730\u8272\u3068\u306E\u91CD\u306A\u308A\u3092\u8ABF\u6574\u3059\u308B\u3002","\u767D\u3044\u5883\u754C\u7DDA\u304C\u6B8B\u308B\u5834\u5408\u306F\u30D5\u30EC\u30F3\u30C1\u306B\u8FD1\u304F\u306A\u308B\u3002"],["\u307C\u304B\u3057","\u30E9\u30E1\u30B0\u30E9","\u7C92\u306E\u5BC6\u5EA6\u3067\u4F5C\u308B\u660E\u6697","\u5148\u7AEF\u306B\u591A\u304F\u7F6E\u304D\u3001\u6B8B\u3063\u305F\u7C92\u3092\u6839\u5143\u65B9\u5411\u3078\u6563\u3089\u3059\u3002","\u8272\u306E\u900F\u660E\u5EA6\u3068\u7C92\u6570\u3092\u5225\u306B\u898B\u308B\u3002"],["\u7DDA\u3068\u67C4","\u30C9\u30C3\u30C8","\u4E38\u3044\u70B9\u306E\u53CD\u5FA9","\u5148\u7AEF\u3092\u5782\u76F4\u306B\u7F6E\u304D\u3001\u5F15\u304D\u305A\u3089\u305A\u4E0A\u3052\u308B\u3002","\u7389\u306E\u91CF\u3068\u70B9\u306E\u76F4\u5F84\u3001\u70B9\u306E\u9593\u9694\u3092\u898B\u308B\u3002"],["\u7DDA\u3068\u67C4","\u30DC\u30FC\u30C0\u30FC","\u6A2A\u306B\u8D70\u308B\u5E73\u884C\u7DDA","\u5730\u8272\u3092\u56FA\u5B9A\u3057\u3066\u6A2A\u65B9\u5411\u306B\u578B\u307E\u305F\u306F\u7B46\u3067\u5E2F\u3092\u4F5C\u308B\u3002","\u6A2A\u304B\u3089\u898B\u305F\u4E21\u7AEF\u306E\u9014\u5207\u308C\u3092\u78BA\u8A8D\u3002"],["\u7DDA\u3068\u67C4","\u30C1\u30A7\u30C3\u30AF","\u7E26\u6A2A\u306E\u5E2F\u304C\u4EA4\u5DEE\u3059\u308B\u683C\u5B50","\u900F\u3051\u308B\u5E2F\u3092\u7E26\u3001\u6A2A\u306E\u9806\u306B\u91CD\u306D\u3001\u7D30\u7DDA\u3092\u8DB3\u3059\u3002","\u4EA4\u5DEE\u90E8\u306E\u6FC3\u3055\u3068\u5E2F\u306E\u9593\u9694\u3092\u898B\u308B\u3002"],["\u7DDA\u3068\u67C4","\u30C4\u30A4\u30FC\u30C9","\u7E54\u7269\u306E\u3088\u3046\u306A\u4E0D\u5747\u4E00\u306A\u77ED\u7DDA","\u77ED\u3044\u7E26\u6A2A\u7DDA\u3092\u8907\u6570\u8272\u3067\u91CD\u306D\u3001\u9014\u5207\u308C\u3084\u592A\u3055\u306E\u5DEE\u3092\u6B8B\u3059\u3002","\u6574\u3044\u3059\u304E\u305F\u683C\u5B50\u306B\u898B\u3048\u306A\u3044\u304B\u3002"],["\u7DDA\u3068\u67C4","\u30D4\u30FC\u30B3\u30C3\u30AF","\u7FBD\u72B6\u306B\u5F15\u304D\u8FBC\u307E\u308C\u305F\u8272","\u6D41\u52D5\u6027\u306E\u3042\u308B\u8907\u6570\u306E\u7DDA\u3092\u7F6E\u304D\u3001\u7D30\u3044\u5148\u3067\u6A2A\u5207\u308B\u3002\u7E70\u308A\u8FD4\u3059\u524D\u306B\u5148\u3092\u6E05\u6383\u3002","\u56FA\u5B9A\u524D\u306B\u8272\u304C\u4E00\u4F53\u5316\u3057\u3066\u3044\u306A\u3044\u304B\u3002"],["\u7DDA\u3068\u67C4","\u30B9\u30D1\u30A4\u30C0\u30FC\u30E9\u30A4\u30F3","\u7CF8\u72B6\u306B\u9023\u306A\u308B\u6975\u7D30\u7DDA","\u4F38\u3073\u308B\u6750\u6599\u3092\u5F15\u304D\u51FA\u3057\u3001\u722A\u4E0A\u3092\u6A2A\u5207\u3089\u305B\u3066\u7DDA\u3092\u7F6E\u304F\u3002","\u76AE\u819A\u306B\u6B8B\u308B\u6750\u6599\u304C\u306A\u3044\u304B\u78BA\u8A8D\u3002"],["\u82B1","\u30EF\u30F3\u30B9\u30C8\u30ED\u30FC\u30AF","\u82B1\u3073\u3089\u306E\u5185\u5916\u304C\u7570\u306A\u308B\u4E8C\u8272","\u5E73\u7B46\u306E\u4E21\u89D2\u306B\u8272\u3092\u53D6\u308A\u3001\u6247\u72B6\u306B\u958B\u3044\u3066\u304B\u3089\u629C\u304F\u3002","\u4E00\u7B46\u306E\u4E2D\u306B\u4E8C\u8272\u3068\u4E2D\u9593\u8272\u304C\u6B8B\u308B\u304B\u3002"],["\u82B1","\u30D6\u30EB\u30FC\u30DF\u30F3\u30B0\u30D5\u30E9\u30EF\u30FC","\u7E01\u304C\u5E83\u304C\u308B\u82B1\u3073\u3089","\u6307\u5B9A\u306E\u306B\u3058\u307F\u7528\u4E0B\u5730\u306B\u70B9\u3092\u7F6E\u304D\u3001\u5E83\u304C\u308A\u3092\u898B\u3066\u56FA\u5B9A\u3059\u308B\u3002","\u96A3\u306E\u82B1\u5F01\u3068\u3064\u306A\u304C\u308B\u524D\u306B\u8F2A\u90ED\u3092\u78BA\u8A8D\u3002"],["\u82B1","\u30DE\u30B0\u30CD\u30C3\u30C8\u30D5\u30E9\u30EF\u30FC","\u82B1\u3073\u3089\u306E\u5149\u3068\u91D1\u5C5E\u98A8\u306E\u7E01","\u82B1\u3092\u63CF\u304D\u78C1\u77F3\u3067\u5149\u3092\u6574\u3048\u3001\u56FA\u5B9A\u5F8C\u306B\u7E01\u306E\u7C89\u3084\u88C5\u98FE\u3092\u8FFD\u52A0\u3059\u308B\u3002","\u82B1\u5F01\u306E\u5149\u3068\u7E01\u306E\u53CD\u5C04\u3092\u5206\u3051\u3066\u898B\u308B\u3002"],["\u81EA\u7136\u67C4","\u3079\u3063\u7532","\u900F\u3051\u308B\u7425\u73C0\u8272\u3068\u6FC3\u3044\u6591\u70B9","\u9EC4\u8910\u8272\u306E\u4E0A\u306B\u6FC3\u6DE1\u306E\u8336\u3092\u4E0D\u898F\u5247\u306B\u7F6E\u304D\u3001\u4E00\u90E8\u3060\u3051\u307C\u304B\u3057\u3066\u900F\u3051\u308B\u8272\u3092\u91CD\u306D\u308B\u3002","\u6FC3\u3044\u82AF\u3068\u900F\u660E\u306A\u3059\u304D\u9593\u3092\u4E21\u65B9\u6B8B\u3059\u3002"],["\u81EA\u7136\u67C4","\u5927\u7406\u77F3","\u77F3\u3092\u6A2A\u5207\u308B\u7B4B\u3068\u9727\u72B6\u306E\u8272","\u5730\u8272\u306B\u7D30\u3044\u4E0D\u898F\u5247\u306A\u7B4B\u3092\u63CF\u304D\u3001\u4E00\u90E8\u3092\u307C\u304B\u3057\u3066\u679D\u7DDA\u3092\u8DB3\u3059\u3002","\u592A\u3055\u3068\u5206\u5C90\u304C\u5747\u4E00\u306B\u306A\u3063\u3066\u3044\u306A\u3044\u304B\u3002"],["\u81EA\u7136\u67C4","\u30DE\u30FC\u30D6\u30EB","\u6D41\u308C\u306E\u3042\u308B\u6DF7\u8272","\u52D5\u304F\u8272\u306E\u4E0A\u306B\u5225\u8272\u3092\u843D\u3068\u3057\u3001\u5C11\u306A\u3044\u5F80\u5FA9\u3067\u5F15\u304D\u6DF7\u305C\u308B\u3002","\u5358\u8272\u306B\u6DF7\u3056\u308A\u5207\u308B\u524D\u306B\u6B62\u3081\u308B\u3002"],["\u81EA\u7136\u67C4","\u30EC\u30AA\u30D1\u30FC\u30C9","\u4E0D\u5B8C\u5168\u306A\u8F2A\u3092\u6301\u3064\u6591\u70B9","\u5927\u5C0F\u306E\u8272\u6591\u306B\u5207\u308C\u305F\u7E01\u3092\u8DB3\u3057\u3001\u9699\u9593\u306B\u5C0F\u70B9\u3092\u6563\u3089\u3059\u3002","\u5168\u5468\u3092\u9589\u3058\u3066\u6C34\u7389\u306B\u898B\u3048\u306A\u3044\u304B\u3002"],["\u81EA\u7136\u67C4","\u30AB\u30A6\u67C4","\u5927\u304D\u306A\u4E0D\u5B9A\u5F62\u306E\u6591","\u660E\u308B\u3044\u5730\u306B\u4E38\u307F\u306E\u3042\u308B\u6FC3\u8272\u3092\u7F6E\u304D\u3001\u4E00\u90E8\u306F\u7AEF\u3067\u5207\u308B\u3002","\u6591\u306E\u5411\u304D\u3068\u4F59\u767D\u3092\u898B\u6BD4\u3079\u308B\u3002"],["\u5149","\u30AD\u30E3\u30C3\u30C4\u30A2\u30A4","\u50BE\u3051\u308B\u3068\u52D5\u3044\u3066\u898B\u3048\u308B\u5149\u306E\u5E2F","\u78C1\u6027\u7C92\u5B50\u306E\u3042\u308B\u5C64\u306B\u78C1\u77F3\u3092\u89E6\u308C\u305A\u306B\u5BC4\u305B\u3001\u5E2F\u306E\u4F4D\u7F6E\u3092\u5408\u308F\u305B\u3066\u786C\u5316\u3059\u308B\u3002","\u5149\u6E90\u3092\u52D5\u304B\u3057\u305F\u3068\u304D\u5E2F\u304C\u3069\u3046\u898B\u3048\u308B\u304B\u3002"],["\u5149","\u30DE\u30B0\u30CD\u30C3\u30C8\u30D5\u30EC\u30F3\u30C1","\u722A\u5148\u306B\u5149\u3092\u5BC4\u305B\u305F\u5F27","\u5148\u7AEF\u306E\u5F27\u3078\u7C92\u5B50\u3092\u8A98\u5C0E\u3057\u3001\u5D29\u308C\u308B\u524D\u306B\u6307\u5B9A\u3069\u304A\u308A\u56FA\u5B9A\u3002","\u5148\u7AEF\u8272\u3092\u63CF\u3044\u305F\u7DDA\u3068\u306E\u9055\u3044\u306F\u50BE\u3051\u3066\u78BA\u8A8D\u3002"],["\u5149","\u30D5\u30E9\u30C3\u30B7\u30E5","\u5F37\u3044\u76F4\u5C04\u5149\u3067\u7C92\u304C\u660E\u308B\u304F\u5199\u308B","\u5BFE\u5FDC\u8272\u3092\u5747\u4E00\u306B\u5857\u308A\u3001\u6307\u5B9A\u306E\u4ED5\u4E0A\u3052\u5F8C\u306B\u901A\u5E38\u5149\u3068\u64AE\u5F71\u5149\u3067\u6BD4\u8F03\u3002","\u78C1\u77F3\u3067\u52D5\u304F\u6A5F\u80FD\u306E\u6709\u7121\u306F\u5225\u306B\u78BA\u8A8D\u3002"],["\u5149","\u30DF\u30E9\u30FC\uFF0F\u30AF\u30ED\u30E0","\u91D1\u5C5E\u9762\u306E\u3088\u3046\u306A\u53CD\u5C04","\u9069\u5408\u3059\u308B\u4E0B\u5730\u306B\u7C89\u3092\u3053\u3059\u308A\u4ED8\u3051\u3001\u4F59\u5206\u3092\u9664\u304D\u6307\u5B9A\u306E\u5C64\u3067\u4FDD\u8B77\u3002","\u8868\u9762\u306E\u7B4B\u3001\u7C89\u306E\u6B20\u3051\u3001\u5148\u7AEF\u306E\u88AB\u8986\u3092\u898B\u308B\u3002"],["\u5149","\u30AA\u30FC\u30ED\u30E9\u30D1\u30A6\u30C0\u30FC","\u89D2\u5EA6\u3067\u53CD\u5C04\u8272\u304C\u5909\u308F\u308B\u8584\u3044\u819C","\u5730\u8272\u3092\u9078\u3073\u9069\u5408\u5C64\u306B\u7C89\u3092\u306A\u3058\u307E\u305B\u308B\u3002","\u767D\u5730\u3068\u6697\u8272\u5730\u3067\u540C\u3058\u7C89\u3092\u6BD4\u8F03\u3002"],["\u5149","\u30DB\u30A4\u30EB\u8EE2\u5199","\u91D1\u5C5E\u7B94\u3084\u67C4\u306E\u8584\u3044\u8EE2\u5199\u9762","\u5C02\u7528\u5C64\u306B\u30D5\u30A3\u30EB\u30E0\u3092\u62BC\u3057\u5F53\u3066\u5BC6\u7740\u3055\u305B\u3066\u304B\u3089\u5265\u304C\u3059\u3002","\u72D9\u3063\u305F\u304B\u3059\u308C\u3068\u8EE2\u5199\u4E0D\u8DB3\u3092\u533A\u5225\u3002"],["\u8EE2\u5199","\u30B9\u30BF\u30F3\u30D4\u30F3\u30B0","\u7248\u306E\u7D30\u7DDA\u3092\u4E00\u5EA6\u306B\u5199\u3059","\u6E9D\u306B\u8272\u3092\u5165\u308C\u4F59\u5206\u3092\u5207\u308A\u3001\u30B9\u30BF\u30F3\u30D1\u30FC\u306B\u62FE\u3063\u3066\u722A\u3078\u79FB\u3059\u3002","\u4E8C\u91CD\u5199\u308A\u3084\u66F2\u9762\u306E\u7AEF\u306E\u6B20\u3051\u3092\u898B\u308B\u3002"],["\u8EE2\u5199","\u30EA\u30D0\u30FC\u30B9\u30B9\u30BF\u30F3\u30D7","\u8F2A\u90ED\u306E\u5185\u5074\u306B\u8272\u304C\u3042\u308B\u8EE2\u5199\u67C4","\u62FE\u3063\u305F\u67C4\u306E\u88CF\u5074\u304B\u3089\u8272\u3092\u57CB\u3081\u3066\u8868\u88CF\u3092\u78BA\u8A8D\u3057\u3066\u79FB\u3059\u3002","\u6587\u5B57\u306E\u5411\u304D\u3068\u8F2A\u90ED\u306E\u306B\u3058\u307F\u3092\u898B\u308B\u3002"],["\u7ACB\u4F53","\u30A8\u30F3\u30DC\u30B9","\u722A\u306E\u4E0A\u3067\u76F4\u63A5\u4F5C\u308B\u8D77\u4F0F","\u6750\u6599\u306E\u5C0F\u7389\u3092\u7F6E\u304D\u3001\u7E01\u3092\u62BC\u3057\u5E83\u3052\u3066\u82B1\u5F01\u3092\u4F5C\u308B\u3002","\u6A2A\u304B\u3089\u539A\u307F\u3068\u4ED8\u3051\u6839\u306E\u5BC6\u7740\u3092\u78BA\u8A8D\u3002"],["\u7ACB\u4F53","\u5225\u4F5C\u308A\u306E3D\u30D1\u30FC\u30C4","\u5225\u9762\u3067\u4F5C\u3063\u3066\u53D6\u308A\u4ED8\u3051\u308B\u7ACB\u4F53\u7269","\u90E8\u54C1\u3092\u6210\u5F62\u3057\u3001\u722A\u306E\u66F2\u9762\u306B\u5408\u308F\u305B\u3066\u6307\u5B9A\u6750\u3067\u56FA\u5B9A\u3002","\u3053\u306E\u547C\u3073\u5206\u3051\u306F\u6559\u6750\u4F8B\u3002\u30B5\u30ED\u30F3\u3067\u306F\u7ACB\u4F53\u5168\u822C\u30923D\u3068\u3082\u547C\u3076\u3002"],["\u7ACB\u4F53","\u30AD\u30EB\u30C6\u30A3\u30F3\u30B0","\u7E2B\u3044\u76EE\u3092\u6B8B\u3057\u305F\u83F1\u5F62\u306E\u81A8\u3089\u307F","\u659C\u3081\u683C\u5B50\u3092\u4E0B\u63CF\u304D\u3057\u3001\u96A3\u308A\u5408\u308F\u306A\u3044\u533A\u753B\u304B\u3089\u76DB\u3063\u3066\u9806\u306B\u56FA\u5B9A\u3002","\u6E9D\u304C\u57CB\u307E\u3089\u305A\u83F1\u5F62\u304C\u72EC\u7ACB\u3057\u3066\u3044\u308B\u304B\u3002"],["\u7ACB\u4F53","\u30CB\u30C3\u30C8","\u7DE8\u307F\u76EE\u306E\u3088\u3046\u306A\u7D30\u3044\u9686\u8D77","\u7D30\u7B46\u3067\u77ED\u3044\u659C\u7DDA\u3084\u5F27\u3092\u4EA4\u4E92\u306B\u7F6E\u304D\u3001\u540C\u3058\u4F4D\u7F6E\u306B\u91CD\u306D\u308B\u3002","\u6E9D\u3068\u4EA4\u5DEE\u304C\u6B8B\u308B\u304B\u659C\u3081\u304B\u3089\u898B\u308B\u3002"],["\u7ACB\u4F53","\u4EBA\u9B5A\u306E\u9C57\uFF0F\u30DE\u30FC\u30E1\u30A4\u30C9","\u8C9D\u6BBB\u306E\u3088\u3046\u306A\u653E\u5C04\u72B6\u306E\u7B4B","\u6247\u306E\u4E2D\u5FC3\u3092\u6C7A\u3081\u3066\u592A\u3044\u5074\u304B\u3089\u7D30\u304F\u629C\u304D\u3001\u9593\u9694\u3092\u4FDD\u3063\u3066\u56FA\u5B9A\u3002","\u659C\u5149\u3067\u7B4B\u306E\u9AD8\u3055\u3068\u5E83\u304C\u308A\u3092\u898B\u308B\u3002"],["\u7ACB\u4F53","\u6C34\u6EF4","\u900F\u660E\u306A\u4E38\u3044\u76DB\u308A\u4E0A\u304C\u308A","\u4ED5\u4E0A\u3052\u9762\u306B\u9069\u5408\u3059\u308B\u9AD8\u7C98\u5EA6\u6750\u3092\u70B9\u7F6E\u304D\u3057\u3001\u6D41\u308C\u308B\u524D\u306B\u6307\u5B9A\u786C\u5316\u3002","\u5074\u9762\u306E\u4E38\u307F\u3068\u96A3\u306E\u6EF4\u306E\u5206\u96E2\u3092\u898B\u308B\u3002"],["\u5C01\u5165","\u62BC\u3057\u82B1","\u900F\u660E\u306A\u5C64\u306E\u4E2D\u306B\u82B1\u6750\u304C\u898B\u3048\u308B","\u8584\u3044\u82B1\u6750\u3092\u914D\u7F6E\u3057\u7AEF\u3092\u306A\u3058\u307E\u305B\u3001\u6307\u5B9A\u6750\u6599\u3067\u8986\u3046\u3002","\u82B1\u6750\u306E\u7AEF\u306E\u6D6E\u304D\u3068\u6C17\u6CE1\u3092\u6A2A\u304B\u3089\u898B\u308B\u3002"],["\u5C01\u5165","\u30AA\u30FC\u30ED\u30E9\u30D5\u30A3\u30EB\u30E0","\u9762\u3054\u3068\u306B\u53CD\u5C04\u8272\u304C\u7570\u306A\u308B\u8584\u7247","\u5C0F\u7247\u3092\u66F2\u9762\u306B\u5408\u308F\u305B\u3001\u89D2\u3092\u53CE\u3081\u3066\u900F\u660E\u5C64\u3067\u8986\u3046\u3002","\u7C89\u72B6\u306E\u5149\u6CA2\u3068\u7570\u306A\u308A\u3001\u9762\u306E\u5883\u304C\u898B\u3048\u308B\u3002"],["\u8907\u5408","\u30EF\u30F3\u30DB\u30F3\u7CFB","\u900F\u3051\u611F\u3084\u5149\u308B\u88C5\u98FE\u3092\u7D44\u307F\u5408\u308F\u305B\u308B\u63D0\u6848\u4F8B","\u898B\u672C\u304B\u3089\u30D9\u30FC\u30B9\u306E\u767A\u8272\u3001\u5149\u306E\u7A2E\u985E\u3001\u4E3B\u5F79\u30D1\u30FC\u30C4\u3068\u6307\u3092\u6C7A\u3081\u308B\u3002","\u547C\u3073\u540D\u3060\u3051\u3067\u914D\u7F6E\u3092\u6C7A\u3081\u305A\u753B\u50CF\u3067\u5408\u610F\u3059\u308B\u3002"],["\u81EA\u7136\u67C4","\u5929\u7136\u77F3\u98A8","\u900F\u3051\u308B\u5C64\u306E\u4E2D\u306B\u7D30\u304B\u306A\u6591\u3084\u8108\u304C\u3042\u308B","\u77F3\u8ABF\u306E\u5C02\u7528\u8272\u3092\u7F6E\u304D\u3001\u6FC3\u6DE1\u3068\u7D30\u3044\u7B4B\u3092\u5225\u306E\u5C64\u3067\u91CD\u306D\u308B\u3002","\u6A2A\u306B\u632F\u3063\u3066\u8868\u9762\u53CD\u5C04\u3068\u5185\u90E8\u306E\u6A21\u69D8\u3092\u898B\u5206\u3051\u308B\u3002"]],methods:[["\u9805\u76EE","\u4E3B\u306A\u5668\u5177\u30FB\u6750\u6599","\u624B\u306E\u52D5\u304D\u30FB\u5DE5\u7A0B","\u6CE8\u610F\u70B9"],["\u30AB\u30A6\u30F3\u30BB\u30EA\u30F3\u30B0\u3068\u4E21\u624B\u306E\u78BA\u8A8D","\u8A18\u9332\u7968\u3001\u8272\u898B\u672C\u3001\u624B\u5143\u706F","\u5DE6\u53F3\u306E\u6307\u5148\u3092\u8868\u3001\u5074\u9762\u3001\u88CF\u304B\u3089\u78BA\u8A8D\u3057\u3001\u4ED5\u4E8B\u3067\u306E\u624B\u306E\u4F7F\u3044\u65B9\u3001\u4EE5\u524D\u306E\u53CD\u5FDC\u3001\u6B8B\u308B\u6750\u6599\u3001\u5E0C\u671B\u3092\u805E\u304F\u3002","\u7570\u5E38\u3084\u904E\u53BB\u306E\u53CD\u5FDC\u304C\u3042\u308B\u5834\u5408\u306F\u4F5C\u696D\u3092\u4FDD\u7559\u3002\u30B5\u30ED\u30F3\u3067\u8A3A\u65AD\u3057\u306A\u3044\u3002"],["\u624B\u6307\u3068\u4F5C\u696D\u9762\u306E\u6E96\u5099","\u624B\u6D17\u3044\u8A2D\u5099\u3001\u6E05\u6F54\u306A\u30BF\u30AA\u30EB\u3001\u51E6\u7406\u6E08\u307F\u5668\u5177","\u624B\u3092\u6D17\u3063\u3066\u4E7E\u304B\u3057\u3001\u672A\u4F7F\u7528\u306E\u6D88\u8017\u54C1\u3068\u51E6\u7406\u6E08\u307F\u306E\u9053\u5177\u3092\u6E96\u5099\u3059\u308B\u3002\u4F7F\u7528\u5F8C\u306E\u7F6E\u304D\u5834\u3092\u5206\u3051\u308B\u3002","\u6A21\u578B\u8868\u9762\u306E\u6D88\u6BD2\u3068\u4EBA\u306E\u624B\u6D17\u3044\u3092\u5225\u306E\u5DE5\u7A0B\u3068\u3057\u3066\u6271\u3046\u3002"],["\u7DF4\u7FD2\u7528\u30CF\u30F3\u30C9\u306E\u30BB\u30C3\u30C8","\u5C02\u7528\u30C1\u30C3\u30D7\u3001\u6A21\u64EC\u7518\u76AE\u30B7\u30FC\u30EB\u3001\u56FA\u5B9A\u30C6\u30FC\u30D7","\u30C1\u30C3\u30D7\u306E\u722A\u5148\u5074\u3068\u6839\u5143\u5074\u3092\u78BA\u8A8D\u3057\u3001\u6A21\u64EC\u7518\u76AE\u3092\u4ED8\u3051\u305F\u30C1\u30C3\u30D7\u3092\u6A21\u578B\u306E\u722A\u5E8A\u306B\u56FA\u5B9A\u3059\u308B\u3002","\u65E5\u672C\u306E\u8A8D\u5B9A\u6A21\u578B\u7528\u306E\u624B\u9806\u3002\u4EBA\u4F53\u306E\u722A\u306B\u7F6E\u304D\u63DB\u3048\u306A\u3044\u3002"],["\u9577\u3055\u306E\u8ABF\u6574\u3068\u30D5\u30A1\u30A4\u30EA\u30F3\u30B0","\u722A\u5207\u308A\u3001\u722A\u7528\u30CB\u30C3\u30D1\u30FC\u3001\u7D30\u76EE\u306E\u3084\u3059\u308A","\u5148\u7AEF\u3092\u4E0B\u304B\u3089\u652F\u3048\u3001\u9577\u3044\u90E8\u5206\u3092\u5FC5\u8981\u306A\u5206\u3060\u3051\u77ED\u304F\u3059\u308B\u3002\u3084\u3059\u308A\u3067\u5148\u7AEF\u304B\u3089\u4E21\u89D2\u3078\u5F62\u3092\u3064\u306A\u3050\u3002","\u6307\u5148\u306E\u76AE\u819A\u306B\u63A5\u3057\u3066\u3044\u308B\u90E8\u5206\u3092\u5207\u3089\u306A\u3044\u3002\u4EBA\u5DE5\u722A\u3092\u524A\u308B\u9053\u5177\u3068\u533A\u5225\u3059\u308B\u3002"],["\u6E6F\u3092\u4F7F\u3046\u30B1\u30A2","\u30D5\u30A3\u30F3\u30AC\u30FC\u30DC\u30A6\u30EB\u3001\u6DB2\u4F53\u30BD\u30FC\u30D7\u3001\u30BF\u30AA\u30EB","\u6307\u5148\u3092\u6E6F\u306B\u5165\u308C\u3001\u5F15\u304D\u4E0A\u3052\u3066\u5305\u3080\u3088\u3046\u306B\u6C34\u5206\u3092\u53D6\u308B\u3002\u6A21\u578B\u306E\u4F8B\u3067\u306F\u5F8C\u306B\u30D6\u30E9\u30B7\u6D17\u6D44\u3082\u884C\u3046\u3002","\u65E5\u672C\u306E\u691C\u5B9A\u7528\u6A21\u578B\u3067\u306E\u4E00\u4F8B\u3002\u6C34\u3092\u4F7F\u308F\u306A\u3044\u6307\u5B9A\u306E\u65BD\u8853\u306B\u306F\u7D44\u307F\u8FBC\u307E\u306A\u3044\u3002"],["\u6C34\u306B\u6D78\u3055\u306A\u3044\u30B1\u30A2","\u30D1\u30C3\u30C9\u3001\u7D30\u76EE\u3084\u3059\u308A\u3001\u5C02\u7528\u6D17\u6D44\u5264","\u624B\u6D17\u3044\u3068\u4E7E\u71E5\u3092\u6E08\u307E\u305B\u3066\u3001\u9577\u3055\u3001\u722A\u5148\u3001\u8868\u9762\u306E\u9806\u306B\u70B9\u691C\u3059\u308B\u3002\u5FC5\u8981\u306A\u5DE5\u7A0B\u3060\u3051\u3092\u9078\u3076\u3002","\u624B\u6D17\u3044\u306F\u7701\u7565\u3057\u306A\u3044\u3002\u4EBA\u306E\u7518\u76AE\u306F\u4FDD\u8B77\u3059\u308B\u3002"],["\u6A21\u64EC\u7518\u76AE\u306E\u51E6\u7406","\u6A21\u578B\u7528\u30B7\u30FC\u30EB\u3001\u30D7\u30C3\u30B7\u30E3\u30FC\u3001\u30AC\u30FC\u30BC\u3001\u5C02\u7528\u30CB\u30C3\u30D1\u30FC","\u6A21\u578B\u306E\u722A\u9762\u306B\u6CBF\u3063\u3066\u6A21\u64EC\u819C\u3092\u6301\u3061\u4E0A\u3052\u3001\u6D6E\u3044\u305F\u4F59\u5206\u3060\u3051\u3092\u9664\u304F\u3002","\u7C73\u56FD\u76AE\u819A\u79D1\u5B66\u4F1A\u306F\u4EBA\u306E\u7518\u76AE\u3092\u62BC\u3057\u623B\u3057\u305F\u308A\u5207\u3063\u305F\u308A\u3057\u306A\u3044\u3088\u3046\u52E7\u3081\u308B\u3002"],["\u5149\u6CA2\u3092\u843D\u3068\u3059\u524D\u51E6\u7406","\u7D30\u76EE\u306E\u30B9\u30DD\u30F3\u30B8\u3084\u3059\u308A\u3001\u30C0\u30B9\u30C8\u30D6\u30E9\u30B7","\u5FC5\u8981\u306A\u88FD\u54C1\u3060\u3051\u3001\u722A\u304C\u4F38\u3073\u308B\u5411\u304D\u306B\u8EFD\u304F\u8868\u9762\u3092\u306A\u3067\u3001\u7C89\u3092\u6255\u3046\u3002","CND\u306E\u30AB\u30E9\u30FC\u7528\u3068\u4EBA\u5DE5\u722A\u7528\u3067\u8981\u5426\u304C\u7570\u306A\u308B\u3002\u524A\u308A\u904E\u304E\u3092\u6210\u529F\u6271\u3044\u3057\u306A\u3044\u3002"],["\u8868\u9762\u306E\u6E05\u62ED\u3068\u4E0B\u5730\u8ABF\u6574","\u6BDB\u7FBD\u306E\u51FA\u306B\u304F\u3044\u30D1\u30C3\u30C9\u3001\u6307\u5B9A\u306E\u6E05\u6D44\u6DB2\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u4E0B\u51E6\u7406\u6DB2","\u722A\u306E\u8107\u3092\u898B\u3048\u308B\u3088\u3046\u306B\u652F\u3048\u3001\u30D1\u30C3\u30C9\u306E\u9762\u3092\u5909\u3048\u306A\u304C\u3089\u62ED\u304F\u3002\u6307\u5B9A\u304C\u3042\u308C\u3070\u722A\u306E\u307F\u306B\u8FFD\u52A0\u306E\u4E0B\u51E6\u7406\u6DB2\u3092\u5857\u308B\u3002","\u63A5\u7740\u65B9\u6CD5\u3067\u8131\u6C34\u306E\u8981\u5426\u304C\u5909\u308F\u308B\u3002CND\u3067\u306F\u88C5\u7740\u6E08\u307F\u30C1\u30C3\u30D7\u306B\u4E00\u90E8\u6E05\u6D44\u6DB2\u3092\u4F7F\u3048\u306A\u3044\u3002"],["\u5148\u7AEF\u3068\u5DE6\u53F3\u3092\u5857\u308A\u5206\u3051\u308B\u7B46\u904B\u3073","\u5E73\u305F\u3044\u30DC\u30C8\u30EB\u7B46\u3001\u30DD\u30EA\u30C3\u30B7\u30E5\u307E\u305F\u306F\u5BFE\u5FDC\u30B8\u30A7\u30EB","\u7B46\u3092\u74F6\u53E3\u3067\u3057\u3054\u304D\u3001\u722A\u5148\u306E\u65AD\u9762\u306B\u8584\u304F\u5857\u308B\u3002\u4E2D\u592E\u304B\u3089\u5148\u7AEF\u3092\u5857\u308A\u3001\u652F\u3048\u308B\u624B\u3067\u6307\u3092\u53F3\u306B\u5411\u3051\u3066\u5DE6\u5074\u3001\u5DE6\u306B\u5411\u3051\u3066\u53F3\u5074\u3092\u5857\u308B\u3002","CND\u306E\u4E00\u4F8B\u3002\u77ED\u3044\u722A\u3067\u5148\u7AEF\u306E\u76AE\u819A\u306B\u5857\u6599\u304C\u4ED8\u304F\u4F4D\u7F6E\u307E\u3067\u56DE\u308A\u8FBC\u307E\u306A\u3044\u3002"],["\u81EA\u7136\u4E7E\u71E5\u306E\u30DD\u30EA\u30C3\u30B7\u30E5","\u30D9\u30FC\u30B9\u3001\u8272\u3001\u30C8\u30C3\u30D7\u3001\u30DC\u30C8\u30EB\u7B46","\u4E0B\u5730\u304C\u5FC5\u8981\u306A\u5834\u5408\u306F\u5148\u306B\u5857\u308B\u3002\u8272\u3092\u8584\u304F\u91CD\u306D\u3066\u7AEF\u3084\u900F\u3051\u3092\u78BA\u8A8D\u3057\u3001\u4ED5\u4E0A\u3052\u306E\u900F\u660E\u5C64\u3092\u8F09\u305B\u3066\u4E7E\u304B\u3059\u3002","\u4E0B\u5730\u304C\u4E0D\u8981\u306A\u88FD\u54C1\u4F8B\u3082\u3042\u308B\u3002\u4E7E\u71E5\u3068\u30E9\u30A4\u30C8\u786C\u5316\u306F\u5225\u306B\u7BA1\u7406\u3059\u308B\u3002"],["\u30DD\u30EA\u30C3\u30B7\u30E5\u306E\u8F2A\u90ED\u4FEE\u6B63","\u7DBF\u3092\u5DFB\u3044\u305F\u30A6\u30C3\u30C9\u30B9\u30C6\u30A3\u30C3\u30AF\u3001\u9664\u5149\u6DB2","\u4F59\u5206\u306A\u6DB2\u3092\u843D\u3068\u3057\u3001\u8272\u306E\u5916\u5074\u3092\u77ED\u304F\u306A\u305E\u308B\u3002\u8272\u304C\u79FB\u3063\u305F\u3089\u6E05\u6F54\u306A\u9762\u306B\u66FF\u3048\u308B\u3002","\u30DD\u30EA\u30C3\u30B7\u30E5\u306E\u4F8B\u3002\u672A\u786C\u5316\u30B8\u30A7\u30EB\u3084\u77AC\u9593\u63A5\u7740\u5264\u306B\u306F\u3053\u306E\u52D5\u4F5C\u3092\u6D41\u7528\u3057\u306A\u3044\u3002"],["\u30B8\u30A7\u30EB\u306E\u5358\u8272\u5857\u308A","\u30D9\u30FC\u30B9\u3001\u30AB\u30E9\u30FC\u30B8\u30A7\u30EB\u3001\u30C8\u30C3\u30D7\u3001\u6307\u5B9A\u30E9\u30A4\u30C8","\u722A\u9762\u306B\u30D9\u30FC\u30B9\u3092\u8584\u304F\u5857\u3063\u3066\u786C\u5316\u3002\u8272\u306F\u5C64\u3054\u3068\u306B\u56FA\u3081\u3001\u6700\u5F8C\u306B\u30C8\u30C3\u30D7\u3092\u5857\u3063\u3066\u6307\u5B9A\u6761\u4EF6\u3067\u786C\u5316\u3055\u305B\u308B\u3002","\u539A\u307F\u3001\u5149\u6E90\u3001\u6642\u9593\u306F\u7D44\u307F\u5408\u308F\u305B\u3054\u3068\u306E\u6307\u5B9A\u3092\u5B88\u308B\u3002\u76AE\u819A\u306B\u4ED8\u3044\u305F\u307E\u307E\u7167\u5C04\u3057\u306A\u3044\u3002"],["\u8868\u9762\u306E\u62ED\u304D\u53D6\u308A\u3068\u62ED\u304D\u53D6\u308A\u4E0D\u8981\u578B","\u4ED5\u4E0A\u3052\u30B8\u30A7\u30EB\u3001\u5FC5\u8981\u6642\u306B\u6307\u5B9A\u6DB2\u3068\u30D1\u30C3\u30C9","\u672C\u786C\u5316\u5F8C\u3001\u62ED\u304D\u53D6\u308A\u6307\u5B9A\u306A\u3089\u30D1\u30C3\u30C9\u3092\u722A\u3060\u3051\u306B\u5F53\u3066\u3066\u8868\u9762\u3092\u62ED\u304F\u3002\u4E0D\u8981\u578B\u306A\u3089\u3053\u306E\u64CD\u4F5C\u3092\u7701\u304F\u3002","\u4E2D\u307E\u3067\u56FA\u307E\u3063\u3066\u3044\u306A\u3044\u72B6\u614B\u306F\u3001\u62ED\u304D\u53D6\u308A\u3067\u306F\u89E3\u6C7A\u3067\u304D\u306A\u3044\u3002"],["\u30DE\u30C3\u30C8\u4ED5\u4E0A\u3052","\u3064\u3084\u6D88\u3057\u30C8\u30C3\u30D7\u3001\u7B46\u3001\u5BFE\u5FDC\u30E9\u30A4\u30C8","\u8272\u3084\u30C7\u30B6\u30A4\u30F3\u306E\u4E0A\u3092\u5747\u4E00\u306B\u8986\u3044\u3001\u6307\u5B9A\u306E\u6761\u4EF6\u3067\u56FA\u3081\u3066\u4ED5\u4E0A\u3052\u308B\u3002","\u5BFE\u5FDC\u3059\u308B\u4E0B\u5730\u3001\u8868\u9762\u306E\u5F8C\u51E6\u7406\u3092\u88FD\u54C1\u8868\u793A\u3067\u78BA\u8A8D\u3059\u308B\u3002"],["\u306F\u304C\u305B\u308B\u30D9\u30FC\u30B9","\u5BFE\u5FDC\u3059\u308B\u306F\u304C\u305B\u308B\u30D9\u30FC\u30B9\u3001\u8272\u3001\u6307\u5B9A\u30E9\u30A4\u30C8","\u6307\u5B9A\u306E\u4E0B\u5730\u3092\u5148\u306B\u5857\u3063\u3066\u786C\u5316\u3057\u3001\u5BFE\u5FDC\u8272\u3092\u91CD\u306D\u308B\u3002\u65BD\u8853\u8A18\u9332\u306B\u4E0B\u5730\u306E\u7A2E\u985E\u3092\u6B8B\u3059\u3002","\u901A\u5E38\u306E\u30B8\u30A7\u30EB\u3092\u306F\u304C\u3057\u3066\u3088\u3044\u3068\u3044\u3046\u610F\u5473\u3067\u306F\u306A\u3044\u3002"],["\u30C7\u30A3\u30C3\u30D7\u30D1\u30A6\u30C0\u30FC\u306E\u5358\u8272","\u500B\u4EBA\u7528\u306B\u5206\u3051\u305F\u7C89\u3001\u30D9\u30FC\u30B9\u6DB2\u3001\u900F\u660E\u7C89\u3001\u786C\u5316\u4FC3\u9032\u5264\u3001\u30C8\u30C3\u30D7","\u4E00\u722A\u305A\u3064\u30D9\u30FC\u30B9\u306B\u8272\u7C89\u3092\u4ED8\u3051\u3066\u4F59\u5206\u3092\u6255\u3046\u3002\u900F\u660E\u7C89\u3092\u91CD\u306D\u3001\u786C\u5316\u4FC3\u9032\u5264\u3001\u6574\u5F62\u3001\u4ED5\u4E0A\u3052\u306E\u5DE5\u7A0B\u3078\u9032\u3080\u3002","\u5171\u7528\u5BB9\u5668\u306B\u6307\u3092\u5165\u308C\u306A\u3044\u3002\u4F7F\u3063\u305F\u7C89\u3092\u623B\u3055\u306A\u3044\u3002\u786C\u5316\u6761\u4EF6\u306F\u88FD\u54C1\u3068\u5730\u57DF\u3067\u7570\u306A\u308B\u3002"],["\u30C7\u30A3\u30C3\u30D7\u30D1\u30A6\u30C0\u30FC\u306E\u30D5\u30EC\u30F3\u30C1","\u500B\u5225\u5BB9\u5668\u3001\u767D\u8272\u7C89\u3001\u5730\u8272\u7C89\u3001\u5C02\u7528\u6DB2","\u722A\u5148\u3060\u3051\u3092\u767D\u3044\u7C89\u306B\u659C\u3081\u306B\u6ED1\u3089\u305B\u3001\u540C\u3058\u8ECC\u9053\u3067\u623B\u3059\u3002\u4F59\u5206\u3092\u843D\u3068\u3057\u3001\u722A\u5168\u4F53\u3092\u5730\u8272\u7C89\u3078\u5165\u308C\u308B\u3002","OPI\u306E\u4F8B\u3002\u8272\u5225\u3001\u5BA2\u5225\u306B\u7C89\u3092\u53D6\u308A\u5206\u3051\u308B\u3002"],["\u7C98\u7740\u5C64\u4ED8\u304D\u30C1\u30C3\u30D7","\u7C98\u7740\u6750\u4ED8\u304D\u306E\u4ED8\u3051\u722A\u3001\u4ED8\u5C5E\u30D1\u30C3\u30C9","\u5E45\u3092\u5408\u308F\u305B\u3066\u88CF\u7D19\u3092\u5916\u3057\u3001\u6839\u5143\u5074\u304B\u3089\u4F4D\u7F6E\u3092\u6C7A\u3081\u308B\u3002\u4E2D\u5FC3\u3001\u5DE6\u53F3\u306E\u9806\u306B\u5727\u7740\u3057\u3001\u89AA\u6307\u306F\u6700\u5F8C\u306B\u3059\u308B\u3002","imPRESS\u306E\u624B\u9806\u4F8B\u3002\u7C98\u7740\u6750\u304C\u306F\u307F\u51FA\u3059\u30B5\u30A4\u30BA\u306F\u907F\u3051\u308B\u3002"],["\u534A\u786C\u5316\u30B8\u30A7\u30EB\u30B7\u30FC\u30EB","\u6307\u5225\u306E\u30B7\u30FC\u30EB\u3001\u306F\u3055\u307F\u3001\u5BFE\u5FDC\u30E9\u30A4\u30C8","\u6839\u5143\u306B\u5408\u308F\u305B\u3001\u4E2D\u592E\u304B\u3089\u4E21\u8107\u3078\u7A7A\u6C17\u3092\u9003\u304C\u3057\u3066\u8CBC\u308B\u3002\u5148\u7AEF\u306E\u4F59\u308A\u3092\u5207\u308A\u3001\u6307\u5B9A\u30E9\u30A4\u30C8\u3067\u786C\u5316\u3059\u308B\u3002","\u56FA\u3081\u308B\u524D\u5F8C\u306E\u5207\u308A\u65B9\u306F\u88FD\u54C1\u306B\u5F93\u3046\u3002\u7D75\u67C4\u3060\u3051\u3092\u8CBC\u308B\u30B7\u30FC\u30EB\u3068\u306F\u6271\u3044\u304C\u9055\u3046\u3002"],["\u5168\u9762\u30C1\u30C3\u30D7\u306E\u63A5\u7740\u5264\u88C5\u7740","\u5168\u9762\u30C1\u30C3\u30D7\u3001\u722A\u7528\u63A5\u7740\u5264\u3001\u3084\u3059\u308A","\u5DE6\u53F3\u306E\u5E45\u3068\u6839\u5143\u306E\u5F62\u3092\u5408\u308F\u305B\u308B\u3002\u88CF\u5074\u3092\u6307\u5B9A\u3069\u304A\u308A\u306B\u6E96\u5099\u3057\u3001\u6839\u5143\u5074\u304B\u3089\u722A\u5148\u3078\u5012\u3057\u3066\u63A5\u7740\u3059\u308B\u3002","\u63A5\u7740\u5264\u3092\u76AE\u819A\u3084\u8863\u670D\u306B\u4ED8\u3051\u306A\u3044\u3002\u3053\u307C\u308C\u305F\u63A5\u7740\u5264\u3092\u7DBF\u3084\u7D19\u3067\u62ED\u304B\u306A\u3044\u3002"],["\u5168\u9762\u30BD\u30D5\u30C8\u30B8\u30A7\u30EB\u30C1\u30C3\u30D7","\u5C02\u7528\u30C1\u30C3\u30D7\u3001\u4E0B\u51E6\u7406\u6DB2\u3001\u63A5\u7740\u30B8\u30A7\u30EB\u3001\u4EEE\u56FA\u5B9A\u706F\u3001\u6307\u5B9A\u30E9\u30A4\u30C8","\u81EA\u722A\u306E\u5E45\u3068\u30AB\u30FC\u30D6\u3067\u30C1\u30C3\u30D7\u3092\u9078\u3076\u3002\u88CF\u9762\u3092\u6E96\u5099\u3057\u63A5\u7740\u30B8\u30A7\u30EB\u3092\u5857\u308A\u3001\u62BC\u3055\u3048\u306A\u304C\u3089\u4EEE\u56FA\u5B9A\u3057\u305F\u5F8C\u306B\u5168\u4F53\u3092\u672C\u786C\u5316\u3059\u308B\u3002","Apr\xE9s\u306E\u30C1\u30C3\u30D7\u7528\u306E\u4F8B\u3002\u5149\u306E\u901A\u308A\u65B9\u3068\u6750\u6599\u306E\u9069\u5408\u3092\u78BA\u8A8D\u3059\u308B\u3002"],["\u30CF\u30FC\u30D5\u30C1\u30C3\u30D7\u306E\u88C5\u7740\u3068\u6BB5\u5DEE\u51E6\u7406","\u90E8\u5206\u30C1\u30C3\u30D7\u3001\u63A5\u7740\u5264\u3001\u30C1\u30C3\u30D7\u30AB\u30C3\u30BF\u30FC\u3001\u3084\u3059\u308A","\u63A5\u7740\u90E8\u306E\u89D2\u3068\u5E45\u3092\u5408\u308F\u305B\u3066\u5148\u7AEF\u306B\u56FA\u5B9A\u3057\u3001\u9577\u3055\u3092\u5207\u308B\u3002\u3064\u306A\u304E\u76EE\u306E\u30C1\u30C3\u30D7\u5074\u3092\u8584\u304F\u3057\u3066\u6BB5\u5DEE\u3092\u306A\u3058\u307E\u305B\u308B\u3002","\u81EA\u722A\u3092\u524A\u3063\u3066\u9AD8\u3055\u3092\u305D\u308D\u3048\u306A\u3044\u3002\u63A5\u7740\u5264\u306E\u767A\u71B1\u306B\u6CE8\u610F\u3059\u308B\u3002"],["\u30C1\u30C3\u30D7\uFF06\u30E9\u30C3\u30D7","\u30B7\u30EB\u30AF\u306A\u3069\u306E\u30E9\u30C3\u30D7\u6750\u3001\u5C02\u7528\u63A5\u7740\u5264\u3001\u30EC\u30B8\u30F3\u3001\u786C\u5316\u4FC3\u9032\u5264","\u90E8\u5206\u30C1\u30C3\u30D7\u3092\u6574\u3048\u3001\u5E45\u306B\u5408\u308F\u305B\u305F\u7E4A\u7DAD\u3092\u6E21\u3059\u3002\u6307\u5B9A\u306E\u63A5\u7740\u5264\u3092\u884C\u304D\u6E21\u3089\u305B\u3001\u4F59\u308A\u3092\u9664\u3044\u3066\u30EC\u30B8\u30F3\u5C64\u3092\u6574\u3048\u308B\u3002","\u5C02\u7528\u6750\u3068\u624B\u9806\u306B\u9650\u5B9A\u3059\u308B\u3002\u77AC\u9593\u63A5\u7740\u5264\u3092\u7D19\u3084\u8863\u985E\u306A\u3069\u306B\u67D3\u307F\u8FBC\u307E\u305B\u308B\u3068\u767A\u71B1\u3059\u308B\u3002"],["\u63A5\u7740\u5264\u306B\u3088\u308B\u8868\u9762\u88DC\u4FEE","\u722A\u7528\u63A5\u7740\u5264\u3001\u5C02\u7528\u306E\u6574\u5F62\u9053\u5177","\u88DC\u4FEE\u53EF\u80FD\u306A\u722A\u5148\u3092\u78BA\u8A8D\u3057\u3001\u8868\u9762\u306E\u5FC5\u8981\u306A\u7BC4\u56F2\u306B\u9650\u3063\u3066\u63A5\u7740\u3059\u308B\u3002\u56FA\u307E\u3063\u3066\u304B\u3089\u6BB5\u5DEE\u3092\u6574\u3048\u308B\u3002","\u50B7\u3001\u75DB\u307F\u3001\u51FA\u8840\u3001\u6DF1\u3044\u5272\u308C\u306B\u306F\u4F7F\u7528\u3057\u306A\u3044\u3002\u76AE\u819A\u306E\u63A5\u7740\u3084\u6CBB\u7642\u3092\u76EE\u7684\u306B\u3057\u306A\u3044\u3002"],["\u7C89\u3092\u4F7F\u3046\u90E8\u5206\u88DC\u4FEE","\u5C02\u7528\u30AD\u30C3\u30C8\u3001\u53D6\u308A\u5206\u3051\u305F\u88DC\u4FEE\u7528\u30D1\u30A6\u30C0\u30FC\u3001\u3084\u3059\u308A","\u88DC\u4FEE\u90E8\u306B\u63A5\u7740\u5264\u3092\u5857\u308A\u3001\u7C89\u3092\u4ED8\u3051\u3066\u4F59\u5206\u3092\u6255\u3046\u3002\u63A5\u7740\u5264\u3092\u518D\u5EA6\u8584\u304F\u91CD\u306D\u3001\u4E7E\u3044\u3066\u304B\u3089\u8868\u9762\u3092\u6574\u3048\u308B\u3002","ORLY\u306E\u4F8B\u3002\u7C89\u3092\u5171\u7528\u3057\u306A\u3044\u3002\u75C7\u72B6\u304C\u3042\u308B\u722A\u306B\u91CD\u306D\u306A\u3044\u3002"],["\u81EA\u722A\u306E\u30B8\u30A7\u30EB\u88DC\u5F37","\u9020\u5F62\u7528\u30B8\u30A7\u30EB\u3001\u7B46\u3001\u5BFE\u5FDC\u30E9\u30A4\u30C8","\u571F\u53F0\u306E\u5C64\u3092\u4F5C\u308A\u3001\u4E2D\u592E\u306B\u539A\u307F\u3092\u6B8B\u3057\u306A\u304C\u3089\u4E21\u8107\u3068\u6839\u5143\u3092\u8584\u304F\u3064\u306A\u3050\u3002\u5074\u9762\u3067\u78BA\u8A8D\u3057\u3066\u786C\u5316\u3059\u308B\u3002","\u88DC\u5F37\u7528\u30B8\u30A7\u30EB\u306B\u306F\u8EDF\u5316\u9664\u53BB\u3067\u304D\u308B\u3082\u306E\u3082\u3042\u308B\u3002\u30DC\u30C8\u30EB\u306E\u5F62\u3060\u3051\u3067\u306F\u5224\u5B9A\u3057\u306A\u3044\u3002"],["\u81EA\u722A\u306E\u30A2\u30AF\u30EA\u30EB\u88DC\u5F37","\u30A2\u30AF\u30EA\u30EB\u7528\u30EA\u30AD\u30C3\u30C9\u3068\u7C89\u3001\u5C02\u7528\u7B46","\u6DB2\u3068\u7C89\u3092\u7B46\u5148\u3067\u7389\u306B\u3057\u3066\u5148\u7AEF\u3001\u4E2D\u592E\u3001\u6839\u5143\u306E\u9806\u306B\u7F6E\u304F\u3002\u5C0F\u3055\u304F\u62BC\u3057\u5E83\u3052\u3066\u96A3\u306E\u5C64\u3078\u8584\u304F\u3064\u306A\u3050\u3002","\u76AE\u819A\u306B\u6750\u6599\u3092\u89E6\u308C\u3055\u305B\u306A\u3044\u3002\u6271\u3048\u308B\u6642\u9593\u306F\u4F7F\u3046\u6DB2\u3068\u7C89\u306E\u7D44\u307F\u5408\u308F\u305B\u306B\u5408\u308F\u305B\u308B\u3002"],["\u4E0B\u304B\u3089\u652F\u3048\u308B\u30D5\u30A9\u30FC\u30E0\u88C5\u7740","\u76EE\u76DB\u308A\u4ED8\u304D\u30D5\u30A9\u30FC\u30E0\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u306F\u3055\u307F","\u578B\u3092\u4E38\u3081\u3066\u722A\u306E\u65AD\u9762\u306B\u8FD1\u3065\u3051\u3001\u5148\u7AEF\u306E\u4E0B\u306B\u6CBF\u308F\u305B\u308B\u3002\u5DE6\u53F3\u306E\u7FBD\u3092\u7559\u3081\u3001\u4E0A\u3068\u6A2A\u304B\u3089\u8EF8\u3092\u78BA\u8A8D\u3059\u308B\u3002","\u81EA\u722A\u306E\u88CF\u306E\u76AE\u819A\u3092\u62BC\u3057\u8FBC\u307E\u306A\u3044\u3002\u88C5\u7740\u3059\u308B\u30C1\u30C3\u30D7\u3068\u9055\u3044\u3001\u578B\u306F\u6700\u5F8C\u306B\u5916\u3059\u3002"],["\u30B8\u30A7\u30EB\u30B9\u30AB\u30EB\u30D7\u30C1\u30E5\u30A2","\u30D5\u30A9\u30FC\u30E0\u3001\u571F\u53F0\u7528\u3068\u5EF6\u9577\u7528\u306E\u30B8\u30A7\u30EB\u3001\u30E9\u30A4\u30C8","\u578B\u4E0A\u306B\u5148\u7AEF\u306E\u8584\u3044\u8F2A\u90ED\u3092\u4F5C\u308A\u3001\u6307\u5B9A\u304C\u3042\u308C\u3070\u4EEE\u56FA\u5B9A\u3059\u308B\u3002\u4E2D\u592E\u306E\u539A\u307F\u3092\u8DB3\u3057\u3001\u5168\u4F53\u3092\u56FA\u3081\u305F\u5F8C\u3067\u578B\u3092\u5916\u3057\u6574\u5F62\u3059\u308B\u3002","\u65E5\u672C\u306E\u6A21\u578B\u5DE5\u7A0B\u3068\u5404\u88FD\u54C1\u3067\u9806\u5E8F\u304C\u7570\u306A\u308B\u3002\u4EEE\u56FA\u5B9A\u3060\u3051\u3067\u7D42\u3048\u306A\u3044\u3002"],["\u30A2\u30AF\u30EA\u30EB\u30B9\u30AB\u30EB\u30D7\u30C1\u30E5\u30A2","\u30D5\u30A9\u30FC\u30E0\u3001\u30A2\u30AF\u30EA\u30EB\u7528\u6DB2\u3068\u7C89\u3001\u5C02\u7528\u7B46","\u578B\u306B\u5148\u7AEF\u3092\u4F5C\u308A\u3001\u4E2D\u592E\u3068\u6839\u5143\u3078\u5225\u306E\u7389\u3092\u7F6E\u304F\u3002\u7B46\u306E\u8179\u3067\u5F62\u3092\u6574\u3048\u3001\u786C\u5316\u72B6\u614B\u306B\u5FDC\u3058\u3066\u578B\u3092\u5916\u3059\u3002","\u6A21\u578B\u3068\u4EBA\u3067\u306F\u786C\u5316\u306E\u9032\u307F\u65B9\u304C\u7570\u306A\u308B\u3002\u4ED5\u4E0A\u3052\u306B\u7528\u3044\u308B\u30B8\u30A7\u30EB\u306E\u786C\u5316\u306F\u5225\u5DE5\u7A0B\u3002"],["\u30C1\u30C3\u30D7\u4E0A\u306E\u30A2\u30AF\u30EA\u30EB\u9020\u5F62","\u30CF\u30FC\u30D5\u30C1\u30C3\u30D7\u3001\u30A2\u30AF\u30EA\u30EB\u7528\u6DB2\u3068\u7C89\u3001\u7B46\u3001\u3084\u3059\u308A","\u30C1\u30C3\u30D7\u3092\u56FA\u5B9A\u3057\u3001\u5148\u7AEF\u3068\u81EA\u722A\u306B\u307E\u305F\u304C\u3063\u3066\u6750\u6599\u3092\u7F6E\u304F\u3002\u5168\u4F53\u3092\u6ED1\u3089\u304B\u306B\u3064\u306A\u3052\u3001\u8868\u9762\u3068\u8F2A\u90ED\u3092\u6574\u3048\u308B\u3002","\u7E4A\u7DAD\u88DC\u5F37\u3084\u578B\u3092\u5916\u3059\u5EF6\u9577\u3068\u5DE5\u7A0B\u3092\u533A\u5225\u3059\u308B\u3002"],["\u30C1\u30C3\u30D7\u4E0A\u306E\u30B8\u30A7\u30EB\u9020\u5F62","\u30CF\u30FC\u30D5\u30C1\u30C3\u30D7\u3001\u63A5\u7740\u5264\u3001\u30D9\u30FC\u30B9\u3001\u5EF6\u9577\u7528\u30B8\u30A7\u30EB\u3001\u30E9\u30A4\u30C8","\u30C1\u30C3\u30D7\u3092\u5207\u308A\u6574\u3048\u3066\u7C89\u3092\u6255\u3044\u3001\u30D9\u30FC\u30B9\u3092\u56FA\u3081\u308B\u3002\u5168\u4F53\u306B\u30B8\u30A7\u30EB\u3092\u8F09\u305B\u3001\u6307\u5B9A\u306E\u786C\u5316\u5F8C\u306B\u5F62\u3092\u6574\u3048\u308B\u3002","\u63A5\u7740\u5264\u3068\u30B8\u30A7\u30EB\u306F\u786C\u5316\u65B9\u6CD5\u304C\u7570\u306A\u308B\u3002\u7167\u5C04\u6761\u4EF6\u306F\u30B8\u30A7\u30EB\u306B\u5408\u308F\u305B\u308B\u3002"],["\u9AD8\u7C98\u5EA6\u306E\u6750\u6599\u3092\u76F4\u63A5\u6210\u5F62\u3059\u308B\u65B9\u6CD5","PolyGel\u3001\u3078\u3089\u3001\u5C02\u7528\u6DB2\u3001\u77ED\u3081\u306E\u5E73\u7B46\u3001\u30E9\u30A4\u30C8","\u30C1\u30E5\u30FC\u30D6\u304B\u3089\u51FA\u3057\u305F\u6750\u6599\u3092\u3078\u3089\u3067\u5207\u308A\u5206\u3051\u3001\u722A\u306E\u4E0A\u3078\u8EE2\u304C\u3057\u3066\u7F6E\u304F\u3002\u6307\u5B9A\u306E\u6DB2\u3092\u5C11\u91CF\u542B\u3093\u3060\u7B46\u3067\u62BC\u3057\u6574\u3048\u3001\u786C\u5316\u3059\u308B\u3002","Gelish\u306E\u4F8B\u3002\u7B46\u7528\u306E\u6DB2\u306F\u30A2\u30AF\u30EA\u30EB\u3092\u56FA\u3081\u308B\u6DB2\u3068\u7528\u9014\u304C\u7570\u306A\u308B\u3002"],["\u4E0A\u304B\u3089\u304B\u3076\u305B\u308B\u578B\u3067\u306E\u6210\u5F62","\u30C7\u30E5\u30A2\u30EB\u30D5\u30A9\u30FC\u30E0\u3001\u5BFE\u5FDC\u3059\u308B\u9020\u5F62\u6750\u6599\u3001\u7B46\u3001\u30E9\u30A4\u30C8","\u722A\u306B\u5408\u3046\u578B\u3092\u9078\u3073\u3001\u5185\u5074\u3067\u6750\u6599\u3092\u5E83\u3052\u308B\u3002\u4E0A\u304B\u3089\u5408\u308F\u305B\u3066\u88CF\u306E\u4F59\u308A\u3092\u78BA\u8A8D\u3057\u3001\u786C\u5316\u3055\u305B\u3066\u304B\u3089\u578B\u3092\u5916\u3059\u3002","\u88C5\u7740\u3057\u305F\u307E\u307E\u4F7F\u3046\u5168\u9762\u30C1\u30C3\u30D7\u3068\u306F\u9055\u3046\u3002\u76AE\u819A\u3078\u306E\u306F\u307F\u51FA\u3057\u304C\u3042\u308C\u3070\u786C\u5316\u524D\u306B\u4E2D\u6B62\u3002"],["\u767D\u3044\u5148\u7AEF\u304B\u3089\u4F5C\u308B\u7ACB\u4F53\u30D5\u30EC\u30F3\u30C1","\u30D5\u30A9\u30FC\u30E0\u3001\u767D\u3068\u5730\u8272\u306E\u30A2\u30AF\u30EA\u30EB\u3001\u7B46","\u5148\u7AEF\u306B\u767D\u3044\u7389\u3092\u7F6E\u304D\u3001\u5DE6\u53F3\u306E\u89D2\u3078\u5C0F\u3055\u304F\u62BC\u3057\u5E83\u3052\u308B\u3002\u7B46\u306E\u7E01\u3067\u5F27\u3092\u6574\u3048\u3001\u5F8C\u304B\u3089\u4E2D\u592E\u3068\u6839\u5143\u3092\u4F5C\u308B\u3002","\u8868\u9762\u306B\u767D\u3092\u63CF\u304F\u3060\u3051\u306E\u30D5\u30EC\u30F3\u30C1\u3068\u306F\u539A\u307F\u306E\u4F5C\u308A\u65B9\u304C\u7570\u306A\u308B\u3002"],["\u5730\u8272\u304B\u3089\u4F5C\u308B\u7ACB\u4F53\u30D5\u30EC\u30F3\u30C1","\u30CF\u30FC\u30D5\u30C1\u30C3\u30D7\u3001\u5730\u8272\u3068\u767D\u306E\u30A2\u30AF\u30EA\u30EB\u3001\u7B46","\u4E2D\u592E\u304B\u3089\u5730\u8272\u3092\u4F38\u3070\u3057\u3001\u7B46\u306E\u5074\u9762\u3067\u5883\u306E\u58C1\u3092\u4F5C\u308B\u3002\u6839\u5143\u3092\u3064\u306A\u304E\u3001\u58C1\u306B\u6CBF\u3063\u3066\u767D\u3092\u8DB3\u3057\u3066\u6574\u5F62\u3059\u308B\u3002","\u30EA\u30D0\u30FC\u30B9\u30D5\u30EC\u30F3\u30C1\u3068\u3044\u3046\u540D\u79F0\u306B\u306F\u5225\u306E\u30C7\u30B6\u30A4\u30F3\u7528\u6CD5\u3082\u3042\u308B\u3002\u3053\u3053\u3067\u306F\u6210\u5F62\u9806\u3092\u6307\u3059\u3002"],["\u6A21\u578B\u3067\u306E\u5148\u7AEF\u30AB\u30FC\u30D6\u8ABF\u6574","\u7DF4\u7FD2\u7528\u30CF\u30F3\u30C9\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u66F2\u7387\u3092\u5408\u308F\u305B\u308B\u68D2","\u6750\u6599\u3092\u52D5\u304B\u305B\u308B\u5DE5\u7A0B\u306B\u9650\u308A\u3001\u4E21\u5074\u304B\u3089\u4EBA\u5DE5\u306E\u5148\u7AEF\u3092\u652F\u3048\u3001\u5DE6\u53F3\u306E\u4E38\u307F\u3092\u305D\u308D\u3048\u308B\u3002","\u30D4\u30F3\u30C1\u30F3\u30B0\u306F\u6A21\u578B\u8CC7\u6599\u306E\u4F8B\u3002\u5168\u88FD\u54C1\u3084\u4EBA\u306E\u722A\u306B\u4E00\u5F8B\u306B\u9069\u7528\u3057\u306A\u3044\u3002"],["\u4EBA\u5DE5\u722A\u306E\u7ACB\u4F53\u4ED5\u4E0A\u3052","\u4EBA\u5DE5\u722A\u7528\u306E\u3084\u3059\u308A\u3001\u30B9\u30DD\u30F3\u30B8\u3084\u3059\u308A\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u78E8\u304D\u5177","\u8107\u304B\u3089\u4E2D\u592E\u3078\u9762\u3092\u3064\u306A\u304E\u3001\u5148\u7AEF\u3068\u6839\u5143\u306E\u6BB5\u5DEE\u3092\u8584\u304F\u3059\u308B\u3002\u6A2A\u304B\u3089\u6700\u9AD8\u70B9\u3001\u6B63\u9762\u304B\u3089\u4E21\u5074\u306E\u9AD8\u3055\u3092\u78BA\u8A8D\u3059\u308B\u3002","\u6700\u9AD8\u70B9\u306E\u4F4D\u7F6E\u3084\u539A\u307F\u3092\u5168\u9577\u30FB\u5168\u5F62\u72B6\u3067\u56FA\u5B9A\u3057\u306A\u3044\u3002"],["\u30D5\u30EC\u30F3\u30C1\u30AB\u30E9\u30FC\u30EA\u30F3\u30B0","\u5730\u8272\u3001\u767D\u307E\u305F\u306F\u5DEE\u3057\u8272\u3001\u7D30\u7B46\u3001\u4ED5\u4E0A\u3052\u6750","\u5730\u8272\u3092\u56FA\u3081\u3001\u5148\u7AEF\u306E\u5DE6\u53F3\u3092\u7D50\u3076\u5F27\u3092\u63CF\u304F\u3002\u5148\u7AEF\u5074\u3092\u5857\u308A\u3001\u5FC5\u8981\u306A\u3089\u5883\u3092\u6574\u3048\u3001\u786C\u5316\u3057\u3066\u4ED5\u4E0A\u3052\u308B\u3002","\u3053\u3053\u3067\u306F\u8868\u9762\u306B\u63CF\u304F\u30B8\u30A7\u30EB\u306E\u4F8B\u3002\u5148\u7AEF\u3092\u7ACB\u4F53\u6210\u5F62\u3059\u308B\u5DE5\u7A0B\u3068\u533A\u5225\u3059\u308B\u3002"],["\u70B9\u63CF\u3068\u5C0F\u3055\u306A\u30E2\u30C1\u30FC\u30D5","\u5148\u7AEF\u304C\u4E38\u3044\u70B9\u63CF\u68D2\u3001\u7D30\u7B46\u3001\u8272\u6750","\u4E38\u3044\u5148\u3092\u7ACB\u3066\u3001\u7F6E\u3044\u3066\u304B\u3089\u771F\u4E0A\u306B\u96E2\u3059\u3002\u96A3\u306B\u5225\u306E\u70B9\u3092\u7F6E\u304D\u3001\u7D30\u7B46\u3067\u830E\u3084\u8449\u3092\u63CF\u304D\u8DB3\u3059\u3002","\u96A3\u63A5\u70B9\u3092\u6DF7\u305C\u308B\u304B\u3001\u524D\u306E\u8272\u3092\u4E7E\u304B\u3057\u3066\u5206\u3051\u308B\u304B\u5148\u306B\u6C7A\u3081\u308B\u3002"],["\u592A\u3055\u304C\u5909\u308F\u308B\u66F2\u7DDA","\u7D30\u3044\u30A2\u30FC\u30C8\u7B46\u3001\u8272\u30B8\u30A7\u30EB\u3001\u30E9\u30A4\u30C8","\u6955\u5186\u306E\u4E00\u90E8\u3092\u5F15\u304D\u3001\u66F2\u304C\u308A\u89D2\u3067\u5E45\u3092\u8DB3\u3059\u3002\u4F59\u5206\u306A\u529B\u3092\u629C\u304D\u306A\u304C\u3089\u5148\u7AEF\u3092\u7D30\u304F\u3057\u3001\u5225\u306E\u7DDA\u3092\u91CD\u306D\u308B\u3002","\u9014\u4E2D\u306E\u4EEE\u56FA\u5B9A\u306E\u5F8C\u3001\u4ED5\u4E0A\u3052\u307E\u3067\u306E\u672C\u786C\u5316\u304C\u5FC5\u8981\u3002"],["\u4E00\u7B46\u3067\u4E8C\u8272\u3092\u51FA\u3059\u82B1\u67C4","\u5E73\u7B46\u3001\u660E\u308B\u3044\u8272\u3001\u6697\u3044\u8272\u3001\u30D1\u30EC\u30C3\u30C8","\u7B46\u306E\u9055\u3046\u4F4D\u7F6E\u306B\u4E8C\u8272\u3092\u542B\u307E\u305B\u3001\u8A66\u3057\u5857\u308A\u3067\u5883\u3092\u306A\u3058\u307E\u305B\u308B\u3002\u62BC\u3057\u3066\u5C0F\u3055\u304F\u63FA\u3089\u3057\u3001\u5F15\u304D\u629C\u3044\u3066\u4E00\u679A\u3092\u63CF\u304F\u3002","\u4E8C\u8272\u3092\u5B8C\u5168\u306B\u6DF7\u305C\u308B\u3068\u7E01\u306E\u660E\u308B\u3055\u304C\u5931\u308F\u308C\u308B\u3002"],["\u30D4\u30FC\u30B3\u30C3\u30AF","\u8907\u6570\u8272\u306E\u30B8\u30A7\u30EB\u3001\u7D30\u7B46\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u30E9\u30E1","\u56FA\u3081\u305F\u5730\u8272\u306E\u4E0A\u306B\u8272\u306E\u7DDA\u3092\u4E26\u3079\u308B\u3002\u307E\u3060\u52D5\u304F\u7DDA\u3092\u7D30\u7B46\u3067\u4E00\u7DD2\u306B\u5F15\u304D\u3001\u5148\u306E\u7D30\u3044\u6A21\u69D8\u306B\u5909\u3048\u3066\u304B\u3089\u56FA\u3081\u308B\u3002","\u7DDA\u3092\u5148\u306B\u672C\u786C\u5316\u3059\u308B\u3068\u3001\u5F15\u304D\u305A\u3063\u305F\u6A21\u69D8\u304C\u51FA\u306A\u3044\u3002"],["\u30B9\u30DD\u30F3\u30B8\u306E\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3","\u5316\u7CA7\u7528\u30B9\u30DD\u30F3\u30B8\u3001\u8907\u6570\u8272\u306E\u30DD\u30EA\u30C3\u30B7\u30E5","\u30B9\u30DD\u30F3\u30B8\u4E0A\u306B\u8272\u3092\u8F09\u305B\u3001\u722A\u306B\u5F53\u3066\u3066\u96E2\u3059\u3002\u5C11\u3057\u305A\u3064\u7BC4\u56F2\u3092\u5909\u3048\u3066\u91CD\u306D\u3001\u6FC3\u3044\u5074\u304B\u3089\u8584\u3044\u5074\u3078\u3064\u306A\u3050\u3002","\u30DD\u30EA\u30C3\u30B7\u30E5\u3067\u306E\u4F8B\u3002\u672A\u786C\u5316\u30B8\u30A7\u30EB\u3092\u76AE\u819A\u306B\u5E83\u3052\u308B\u52D5\u304D\u306B\u8EE2\u7528\u3057\u306A\u3044\u3002"],["\u4E2D\u592E\u304B\u3089\u307C\u304B\u3059\u30C1\u30FC\u30AF\u98A8\u306E\u8272","\u5C0F\u7247\u306E\u30B9\u30DD\u30F3\u30B8\u3001\u30DD\u30EA\u30C3\u30B7\u30E5\u3001\u4ED5\u4E0A\u3052\u6750","\u4E2D\u592E\u306B\u8272\u3092\u7F6E\u304D\u3001\u6B8B\u91CF\u304C\u5C11\u306A\u304F\u306A\u3063\u305F\u9762\u3067\u5916\u5468\u3092\u8EFD\u304F\u305F\u305F\u304F\u3002\u5225\u306E\u8272\u306F\u6E05\u6F54\u306A\u9762\u306B\u66FF\u3048\u3066\u91CD\u306D\u308B\u3002","\u5148\u7AEF\u306B\u30D5\u30EC\u30F3\u30C1\u3092\u91CD\u306D\u308B\u5834\u5408\u306F\u3001\u4E0B\u306E\u8272\u3092\u4E7E\u304B\u3059\u3002"],["\u7B46\u3067\u306A\u3058\u307E\u305B\u308B\u4E8C\u8272\u3068\u98DB\u6CAB\u6A21\u69D8","\u8272\u30DD\u30EA\u30C3\u30B7\u30E5\u3001\u30DC\u30C8\u30EB\u7B46\u3001\u70B9\u63CF\u7528\u30B9\u30C6\u30A3\u30C3\u30AF","\u4E8C\u8272\u306E\u7AEF\u3092\u7B46\u3067\u91CD\u306D\u3066\u6DF7\u305C\u3001\u4E7E\u304B\u3059\u3002\u30C8\u30C3\u30D7\u304C\u4E7E\u304F\u524D\u306B\u5148\u306E\u7D30\u3044\u9053\u5177\u3067\u9055\u3046\u8272\u306E\u5C0F\u70B9\u3092\u7F6E\u304F\u3002","\u5857\u6599\u3092\u5B9F\u969B\u306B\u98DB\u3070\u3059\u52D5\u4F5C\u306F\u4F7F\u308F\u306A\u3044\u3002"],["\u30E9\u30E1\u306E\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3","\u30E9\u30E1\u5165\u308A\u30B8\u30A7\u30EB\u3001\u5E73\u7B46\u3001\u30E9\u30A4\u30C8","\u6839\u5143\u5074\u306B\u8EFD\u3044\u30BF\u30C3\u30C1\u3067\u7C92\u3092\u7F6E\u304D\u3001\u722A\u5148\u3078\u9032\u3080\u306B\u3064\u308C\u7B46\u306E\u5F53\u3066\u65B9\u3092\u5909\u3048\u3066\u8584\u304F\u6563\u3089\u3057\u3001\u56FA\u3081\u308B\u3002","\u6839\u5143\u306B\u7C92\u3092\u5BC4\u305B\u3066\u3082\u76AE\u819A\u307E\u3067\u5857\u3089\u306A\u3044\u3002"],["\u30D9\u30A4\u30D3\u30FC\u30D6\u30FC\u30DE\u30FC","\u767D\u3001\u6843\u8272\u3001\u4E2D\u9593\u8272\u306E\u9020\u5F62\u7528\u6750\u6599\u3001\u7B46\u3001\u30E9\u30A4\u30C8","\u5148\u7AEF\u306B\u767D\u3092\u7F6E\u3044\u3066\u4E2D\u592E\u3078\u8584\u304F\u5F15\u304F\u3002\u6839\u5143\u5074\u304B\u3089\u6843\u8272\u3092\u91CD\u306D\u3001\u4E2D\u9593\u8272\u3067\u3064\u306A\u3050\u3002\u4F8B\u3067\u306F\u8272\u3054\u3068\u306B\u786C\u5316\u3059\u308B\u3002","AcryGel\u3067\u4F5C\u308B\u4F8B\u3002\u4ED6\u306E\u7D20\u6750\u3067\u306F\u56FA\u3081\u308B\u9806\u5E8F\u3084\u307C\u304B\u3057\u65B9\u304C\u7570\u306A\u308B\u3002"],["\u30DD\u30EA\u30C3\u30B7\u30E5\u306E\u30DE\u30FC\u30D6\u30EB","\u8907\u6570\u8272\u306E\u30DD\u30EA\u30C3\u30B7\u30E5\u3001\u4E38\u307F\u306E\u3042\u308B\u7B46\u3001\u6307\u5B9A\u6EB6\u5264\u3001\u7D30\u7B46","\u8272\u306E\u6EF4\u3092\u96E2\u3057\u3066\u7F6E\u304D\u3001\u6EB6\u5264\u3092\u542B\u307E\u305B\u305F\u7B46\u3067\u8EFD\u304F\u62BC\u3057\u3001\u7E01\u3092\u91CD\u306D\u308B\u3002\u4E7E\u304B\u3057\u3066\u304B\u3089\u7D30\u3044\u7B4B\u3092\u8FFD\u52A0\u3059\u308B\u3002","OPI\u306E\u30DD\u30EA\u30C3\u30B7\u30E5\u4F5C\u4F8B\u3002\u6EB6\u5264\u306E\u63DB\u6C17\u3068\u88FD\u54C1\u306E\u9069\u5408\u3092\u78BA\u8A8D\u3059\u308B\u3002"],["\u306B\u3058\u307F\u7528\u30B8\u30A7\u30EB","\u30D6\u30EB\u30FC\u30DF\u30F3\u30B0\u30B8\u30A7\u30EB\u3001\u8272\u30B8\u30A7\u30EB\u3001\u7D30\u7B46\u3001\u30E9\u30A4\u30C8","\u672A\u786C\u5316\u306E\u5C02\u7528\u4E0B\u5730\u306B\u8272\u30B8\u30A7\u30EB\u3092\u7F6E\u3044\u3066\u5E83\u304C\u308A\u3092\u5F85\u3064\u3002\u72D9\u3063\u305F\u5F62\u306B\u306A\u3063\u305F\u6642\u70B9\u3067\u786C\u5316\u3057\u3066\u4FDD\u8B77\u3059\u308B\u3002","Daily Charme\u306E\u4F8B\u3002\u30A4\u30F3\u30AF\u7528\u306B\u5148\u306B\u56FA\u3081\u308B\u4E0B\u5730\u3068\u624B\u9806\u3092\u6DF7\u540C\u3057\u306A\u3044\u3002"],["\u6C34\u5F69\u98A8\u306E\u30A4\u30F3\u30AF\u30A2\u30FC\u30C8","\u5C02\u7528\u30A4\u30F3\u30AF\u3001\u307C\u304B\u3057\u6DB2\u3001\u7B46\u3001\u4E0B\u5730\u3001\u30C8\u30C3\u30D7","\u6307\u5B9A\u306E\u4E0B\u5730\u306B\u5C11\u91CF\u3092\u843D\u3068\u3057\u3001\u307C\u304B\u3057\u6DB2\u3092\u542B\u307E\u305B\u305F\u7B46\u3067\u8F2A\u90ED\u3092\u8ABF\u7BC0\u3059\u308B\u3002\u5B8C\u5168\u306B\u4E7E\u3044\u3066\u304B\u3089\u4FDD\u8B77\u5C64\u3092\u91CD\u306D\u308B\u3002","\u4E0B\u5730\u306E\u62ED\u304D\u53D6\u308A\u304C\u5FC5\u8981\u306A\u88FD\u54C1\u3068\u4E0D\u8981\u306A\u88FD\u54C1\u304C\u3042\u308B\u3002\u30A4\u30F3\u30AF\u306E\u4E7E\u71E5\u3068\u30B8\u30A7\u30EB\u306E\u786C\u5316\u3092\u5206\u3051\u308B\u3002"],["\u93E1\u9762\u4ED5\u4E0A\u3052","\u30AF\u30ED\u30FC\u30E0\u30D1\u30A6\u30C0\u30FC\u3001\u5C02\u7528\u4E0B\u5730\u3001\u5857\u5E03\u5177\u3001\u4ED5\u4E0A\u3052\u30B8\u30A7\u30EB","\u6307\u5B9A\u306E\u4E0B\u5730\u3092\u88FD\u54C1\u306E\u6761\u4EF6\u306B\u5408\u308F\u305B\u3066\u786C\u5316\u3057\u3001\u7C89\u3092\u5C0F\u3055\u306A\u5186\u3067\u3053\u3059\u308A\u4ED8\u3051\u308B\u3002\u4F59\u5206\u3092\u6255\u3044\u3001\u4FDD\u8B77\u5C64\u3092\u56FA\u3081\u308B\u3002","\u30D1\u30A6\u30C0\u30FC\u306E\u5B9A\u7740\u306B\u5FC5\u8981\u306A\u4E0B\u5730\u3068\u7167\u5C04\u6761\u4EF6\u306F\u540C\u3058\u30E1\u30FC\u30AB\u30FC\u5185\u3067\u3082\u7570\u306A\u308B\u3002"],["\u78C1\u77F3\u3067\u4F5C\u308B\u5149\u306E\u5E2F","\u30DE\u30B0\u30CD\u30C3\u30C8\u30B8\u30A7\u30EB\u3001\u78C1\u77F3\u3001\u30E9\u30A4\u30C8","\u4E00\u722A\u305A\u3064\u5857\u308A\u3001\u78C1\u77F3\u3092\u89E6\u308C\u306A\u3044\u4F4D\u7F6E\u3067\u50BE\u3051\u308B\u3002\u6A21\u69D8\u304C\u6C7A\u307E\u3063\u305F\u3089\u56FA\u3081\u308B\u3002\u786C\u5316\u524D\u306A\u3089\u7C92\u3092\u5747\u3057\u3066\u3084\u308A\u76F4\u305B\u308B\u3002","\u672A\u786C\u5316\u306E\u9762\u306B\u78C1\u77F3\u3092\u89E6\u308C\u3055\u305B\u306A\u3044\u3002\u539A\u5857\u308A\u3092\u907F\u3051\u308B\u3002"],["\u30DE\u30B0\u30CD\u30C3\u30C8\u30D5\u30EC\u30F3\u30C1","\u4E8C\u8272\u306E\u78C1\u6027\u30B8\u30A7\u30EB\u3001\u7D30\u7B46\u3001\u78C1\u77F3\u3001\u30E9\u30A4\u30C8","\u5168\u9762\u306E\u5149\u3092\u6574\u3048\u3066\u786C\u5316\u3059\u308B\u3002\u5148\u7AEF\u306B\u5225\u306E\u8272\u3067\u5F27\u3092\u63CF\u3044\u3066\u5857\u308A\u3001\u78C1\u77F3\u3092\u3082\u3046\u4E00\u5EA6\u8FD1\u3065\u3051\u3066\u56FA\u3081\u308B\u3002","\u4E00\u5C64\u76EE\u306E\u786C\u5316\u3092\u98DB\u3070\u3059\u3068\u4E8C\u3064\u306E\u6A21\u69D8\u3092\u72EC\u7ACB\u3057\u3066\u56FA\u5B9A\u3067\u304D\u306A\u3044\u3002"],["\u30DE\u30B0\u30CD\u30C3\u30C8\u306E\u7E26\u307C\u304B\u3057","\u4E8C\u8272\u306E\u78C1\u6027\u30B8\u30A7\u30EB\u3001\u7B46\u3001\u78C1\u77F3\u3001\u30E9\u30A4\u30C8","\u5DE6\u53F3\u306E\u534A\u5206\u305A\u3064\u3092\u5225\u306E\u8272\u3067\u5857\u308A\u3001\u4E2D\u592E\u3092\u306A\u3058\u307E\u305B\u308B\u3002\u56FA\u3081\u308B\u524D\u306B\u78C1\u77F3\u3092\u52D5\u304B\u3057\u3066\u4E00\u7DD2\u306B\u6A21\u69D8\u3092\u4F5C\u308B\u3002","\u4E8C\u8272\u306E\u5883\u3092\u6DF7\u305C\u308B\u524D\u306B\u7247\u5074\u3092\u56FA\u3081\u306A\u3044\u3002"],["\u81EA\u7136\u4E7E\u71E5\u306E\u30D9\u30EB\u30D9\u30C3\u30C8\u8ABF","\u5BFE\u5FDC\u3059\u308B\u78C1\u6027\u30DD\u30EA\u30C3\u30B7\u30E5\u3001\u6307\u7F6E\u304D\u5F0F\u78C1\u77F3","\u4E00\u5C64\u76EE\u3092\u4E7E\u304B\u3057\u3001\u6B21\u306E\u5857\u5E03\u6642\u306B\u5C02\u7528\u306E\u6E9D\u306B\u6307\u3092\u7F6E\u304F\u3002\u6307\u5B9A\u306E\u9593\u3001\u6307\u306E\u4F4D\u7F6E\u3092\u4FDD\u3063\u3066\u304B\u3089\u5916\u3059\u3002","ORLY\u306E\u30DD\u30EA\u30C3\u30B7\u30E5\u4F8B\u3002\u30E9\u30A4\u30C8\u3067\u56FA\u3081\u308B\u78C1\u6027\u30B8\u30A7\u30EB\u3068\u533A\u5225\u3059\u308B\u3002"],["\u7CF8\u72B6\u30B8\u30A7\u30EB\u306E\u30E1\u30BF\u30EA\u30C3\u30AF\u30E9\u30A4\u30F3","\u30B9\u30D1\u30A4\u30C0\u30FC\u30B8\u30A7\u30EB\u3001\u70B9\u63CF\u68D2\u3001\u30AF\u30ED\u30FC\u30E0\u7C89","\u7C98\u308A\u306E\u5F37\u3044\u900F\u660E\u6750\u3092\u5F15\u304D\u4E0A\u3052\u3001\u7CF8\u3092\u722A\u9762\u3078\u4E0B\u308D\u3059\u3002\u6307\u5B9A\u6761\u4EF6\u3067\u56FA\u3081\u3066\u7C89\u3092\u3053\u3059\u308A\u3001\u4F59\u308A\u3092\u6255\u3063\u3066\u4FDD\u8B77\u3059\u308B\u3002","\u7CF8\u304C\u722A\u306E\u5916\u306B\u6E21\u3089\u306A\u3044\u3088\u3046\u306B\u3059\u308B\u3002\u76AE\u819A\u306B\u4ED8\u3044\u305F\u307E\u307E\u56FA\u3081\u306A\u3044\u3002"],["\u30C6\u30FC\u30D7\u3067\u4F59\u767D\u3092\u6B8B\u3059","\u30DE\u30B9\u30AD\u30F3\u30B0\u7528\u30C6\u30FC\u30D7\u3001\u8272\u6750\u3001\u30D4\u30F3\u30BB\u30C3\u30C8","\u6B8B\u3057\u305F\u3044\u5834\u6240\u306B\u30C6\u30FC\u30D7\u3092\u7F6E\u3044\u3066\u7AEF\u3092\u62BC\u3055\u3048\u3001\u9732\u51FA\u90E8\u306B\u8272\u3092\u5857\u308B\u3002\u88FD\u54C1\u306B\u5408\u308F\u305B\u3066\u30C6\u30FC\u30D7\u3092\u5916\u3059\u3002","\u4E0B\u5730\u3092\u5265\u304C\u3055\u306A\u3044\u72B6\u614B\u3067\u4F5C\u696D\u3059\u308B\u3002"],["\u578B\u30B7\u30FC\u30EB\u3067\u5857\u308A\u5206\u3051\u308B","\u30B9\u30C6\u30F3\u30B7\u30EB\u3001\u30D4\u30F3\u30BB\u30C3\u30C8\u3001\u7B46\u307E\u305F\u306F\u30B9\u30DD\u30F3\u30B8","\u578B\u3092\u66F2\u9762\u306B\u6CBF\u308F\u305B\u3001\u7E01\u3092\u5BC6\u7740\u3055\u305B\u308B\u3002\u8584\u304F\u8272\u3092\u7F6E\u304D\u3001\u659C\u3081\u306B\u3086\u3063\u304F\u308A\u578B\u3092\u5265\u304C\u3059\u3002","OPI\u306E\u4F8B\u306F\u30B8\u30A7\u30EB\u306A\u3089\u786C\u5316\u524D\u3001\u30DD\u30EA\u30C3\u30B7\u30E5\u306A\u3089\u3084\u3084\u6E7F\u3063\u3066\u3044\u308B\u3046\u3061\u306B\u5916\u3059\u3002"],["\u30A8\u30A2\u30D6\u30E9\u30B7\u3068\u578B\u7D19","\u30A8\u30A2\u30D6\u30E9\u30B7\u3001\u5439\u4ED8\u7528\u30CD\u30A4\u30EB\u5857\u6599\u3001\u578B\u7D19\u3001\u6392\u6C17\u8A2D\u5099","\u7DF4\u7FD2\u7528\u30C1\u30C3\u30D7\u306E\u4E0A\u3067\u578B\u3092\u62BC\u3055\u3048\u3001\u4E00\u5B9A\u306E\u901F\u3055\u3067\u6A2A\u5207\u308B\u3088\u3046\u306B\u8584\u304F\u5439\u304F\u3002\u578B\u3092\u79FB\u3057\u3066\u91CD\u306D\u308B\u3002","\u5439\u4ED8\u7528\u9014\u306E\u6750\u6599\u3001\u63DB\u6C17\u3001\u4FDD\u8B77\u5177\u3092\u78BA\u8A8D\u3002\u672A\u786C\u5316\u30B8\u30A7\u30EB\u306E\u5674\u9727\u306F\u518D\u73FE\u5BFE\u8C61\u304B\u3089\u5916\u3059\u3002"],["\u30B9\u30BF\u30F3\u30D4\u30F3\u30B0","\u5F6B\u523B\u30D7\u30EC\u30FC\u30C8\u3001\u5C02\u7528\u8272\u3001\u30B9\u30AF\u30EC\u30FC\u30D1\u30FC\u3001\u30B9\u30BF\u30F3\u30D1\u30FC","\u6E9D\u3092\u8272\u3067\u6E80\u305F\u3057\u3001\u4F59\u5206\u3092\u677F\u3067\u304B\u304F\u3002\u67D4\u3089\u304B\u3044\u30D8\u30C3\u30C9\u3092\u8EFD\u304F\u8EE2\u304C\u3057\u3066\u62FE\u3044\u3001\u722A\u306B\u8EE2\u5199\u3059\u308B\u3002","\u5F37\u304F\u62BC\u3057\u3064\u3076\u3059\u3068\u5F62\u304C\u3086\u304C\u3080\u3002\u8EE2\u5199\u307E\u3067\u306E\u4E7E\u304D\u5177\u5408\u3092\u78BA\u8A8D\u3059\u308B\u3002"],["\u4E8C\u91CD\u30B9\u30BF\u30F3\u30D7","\u4E8C\u7A2E\u985E\u306E\u7248\u3001\u8272\u3001\u30B9\u30BF\u30F3\u30D1\u30FC","\u4E00\u3064\u76EE\u306E\u56F3\u67C4\u3092\u62FE\u3044\u3001\u540C\u3058\u30D8\u30C3\u30C9\u306B\u4E8C\u3064\u76EE\u3092\u4F4D\u7F6E\u5408\u308F\u305B\u3057\u3066\u91CD\u306D\u3001\u722A\u3078\u79FB\u3059\u3002","\u5148\u306B\u62FE\u3063\u305F\u7D75\u3092\u843D\u3068\u3055\u306A\u3044\u3088\u3046\u306B\u3059\u308B\u3002"],["\u88CF\u304B\u3089\u8272\u3092\u4ED8\u3051\u308B\u30B9\u30BF\u30F3\u30D7","\u30B9\u30BF\u30F3\u30D1\u30FC\u3001\u5F6B\u523B\u7248\u3001\u7D30\u7B46\u3001\u8907\u6570\u306E\u8272","\u8F2A\u90ED\u7DDA\u3092\u62FE\u3063\u305F\u30D8\u30C3\u30C9\u4E0A\u3067\u7D30\u90E8\u306B\u8272\u3092\u7F6E\u304F\u3002\u8EE2\u5199\u3067\u304D\u308B\u72B6\u614B\u306B\u306A\u3063\u3066\u304B\u3089\u722A\u306B\u79FB\u3059\u3002","\u8EE2\u5199\u6642\u306E\u53CD\u8EE2\u3092\u8003\u3048\u3066\u5DE6\u53F3\u3092\u6C7A\u3081\u308B\u3002"],["\u8EE2\u5199\u30DB\u30A4\u30EB","\u8EE2\u5199\u7528\u30B8\u30A7\u30EB\u3001\u30CD\u30A4\u30EB\u30DB\u30A4\u30EB\u3001\u62BC\u3055\u3048\u5177","\u4E0B\u5730\u3092\u6307\u5B9A\u3069\u304A\u308A\u56FA\u3081\u3001\u30DB\u30A4\u30EB\u3092\u66F2\u9762\u306B\u6CBF\u308F\u305B\u3066\u62BC\u3059\u3002\u53F0\u6750\u3060\u3051\u3092\u5F15\u304D\u623B\u3057\u3001\u8EE2\u5199\u9762\u3092\u8986\u3046\u3002","\u30D5\u30A3\u30EB\u30E0\u5168\u4F53\u3092\u57CB\u3081\u8FBC\u3080\u88C5\u98FE\u3068\u306F\u9055\u3046\u3002"],["\u7C98\u7740\u5F0F\u30A2\u30FC\u30C8\u30B7\u30FC\u30EB","\u30D4\u30F3\u30BB\u30C3\u30C8\u3001\u7D75\u67C4\u30B7\u30FC\u30EB\u3001\u306F\u3055\u307F\u3001\u30C8\u30C3\u30D7","\u53F0\u7D19\u304B\u3089\u53D6\u308A\u3001\u5411\u304D\u3092\u6C7A\u3081\u3066\u8CBC\u308B\u3002\u722A\u306E\u30AB\u30FC\u30D6\u306B\u5408\u308F\u305B\u3066\u4F59\u308A\u3092\u5207\u308A\u3001\u4FDD\u8B77\u5C64\u3092\u8F09\u305B\u308B\u3002","\u8868\u9762\u306E\u62ED\u304D\u53D6\u308A\u306E\u8981\u5426\u306F\u30B7\u30FC\u30EB\u306E\u7A2E\u985E\u3067\u7570\u306A\u308B\u3002"],["\u6C34\u8EE2\u5199\u30B7\u30FC\u30EB","\u8EE2\u5199\u7D19\u3001\u6C34\u3001\u30D4\u30F3\u30BB\u30C3\u30C8\u3001\u4ED5\u4E0A\u3052\u6750","\u7D75\u67C4\u3092\u5207\u308A\u51FA\u3057\u3066\u6C34\u306B\u6D78\u3059\u3002\u67C4\u3060\u3051\u3092\u53F0\u7D19\u304B\u3089\u6A2A\u306B\u305A\u3089\u3057\u3001\u722A\u3078\u7F6E\u3044\u3066\u4F4D\u7F6E\u3092\u6574\u3048\u3001\u7AEF\u307E\u3067\u4FDD\u8B77\u3059\u308B\u3002","\u4E0B\u5730\u3068\u5B9A\u7740\u6761\u4EF6\u306F\u4F7F\u7528\u3059\u308B\u8EE2\u5199\u7D19\u3068\u30B8\u30A7\u30EB\u4E21\u65B9\u306E\u6307\u5B9A\u306B\u5F93\u3046\u3002"],["\u30E9\u30A4\u30F3\u30B9\u30C8\u30FC\u30F3","\u77F3\u3001\u30EF\u30C3\u30AF\u30B9\u30DA\u30F3\u307E\u305F\u306F\u30D4\u30F3\u30BB\u30C3\u30C8\u3001\u5BFE\u5FDC\u63A5\u7740\u6750","\u63A5\u7740\u6750\u3092\u7F6E\u3044\u3066\u77F3\u3092\u771F\u4E0A\u304B\u3089\u4E0B\u308D\u3059\u3002\u8EFD\u304F\u62BC\u3055\u3048\u3001\u5468\u56F2\u3092\u56F2\u3046\u3088\u3046\u306B\u56FA\u5B9A\u3057\u4ED5\u4E0A\u3052\u308B\u3002","\u30D1\u30FC\u30C4\u306E\u5927\u304D\u3055\u3068\u5149\u306E\u901A\u308A\u65B9\u306B\u9069\u3057\u305F\u63A5\u7740\u65B9\u6CD5\u3092\u9078\u3076\u3002"],["\u5C0F\u3055\u306A\u91D1\u5C5E\u30B9\u30BF\u30C3\u30BA","\u30B9\u30BF\u30C3\u30BA\u3001\u30D4\u30C3\u30AF\u3001\u30DD\u30EA\u30C3\u30B7\u30E5\u7528\u30C8\u30C3\u30D7","\u4E7E\u304F\u524D\u306E\u30C8\u30C3\u30D7\u3078\u4E00\u3064\u305A\u3064\u4E0B\u308D\u3057\u3001\u722A\u306E\u5916\u5468\u306B\u6CBF\u3063\u3066\u9593\u9694\u3092\u305D\u308D\u3048\u308B\u3002","\u4E7E\u304F\u524D\u306E\u30C8\u30C3\u30D7\u3067\u7559\u3081\u308B\u5C0F\u3055\u3044\u98FE\u308A\u306E\u4F8B\u3002\u91CD\u3044\u30C1\u30E3\u30FC\u30E0\u3078\u306E\u6D41\u7528\u306F\u907F\u3051\u308B\u3002"],["\u5927\u578B\u30C1\u30E3\u30FC\u30E0","\u30C1\u30E3\u30FC\u30E0\u3001\u5BFE\u5FDC\u63A5\u7740\u6750\u3001\u30D4\u30F3\u30BB\u30C3\u30C8\u3001\u7B46","\u5148\u306B\u5411\u304D\u3068\u63A5\u5730\u9762\u3092\u78BA\u8A8D\u3057\u3001\u5BFE\u5FDC\u6750\u306B\u8F09\u305B\u308B\u3002\u5E95\u9762\u306E\u9699\u9593\u3068\u56FA\u5B9A\u72B6\u614B\u3092\u5404\u65B9\u5411\u304B\u3089\u78BA\u8A8D\u3059\u308B\u3002","\u5149\u3092\u906E\u308B\u90E8\u54C1\u306E\u4E0B\u3067\u672A\u786C\u5316\u306E\u6750\u6599\u3092\u6B8B\u3055\u306A\u3044\u3002\u56FA\u5B9A\u65B9\u6CD5\u306F\u30E1\u30FC\u30AB\u30FC\u306E\u9069\u5408\u8868\u793A\u3067\u9078\u3076\u3002"],["\u62BC\u3057\u82B1\u306E\u30B8\u30A7\u30EB\u5C01\u5165","\u30CD\u30A4\u30EB\u7528\u30C9\u30E9\u30A4\u30D5\u30E9\u30EF\u30FC\u3001\u30D4\u30F3\u30BB\u30C3\u30C8\u3001\u63A5\u7740\u6750\u3001\u9020\u5F62\u30B8\u30A7\u30EB","\u8584\u3044\u82B1\u3092\u3064\u3076\u3055\u306A\u3044\u3088\u3046\u306B\u7F6E\u304D\u3001\u7AEF\u306E\u6D6E\u304D\u3092\u76F4\u3059\u3002\u900F\u660E\u30B8\u30A7\u30EB\u3067\u8986\u3044\u786C\u5316\u3057\u3066\u8F2A\u90ED\u3092\u6574\u3048\u308B\u3002","\u539A\u3044\u8449\u3084\u4E0D\u900F\u660E\u306A\u90E8\u4F4D\u306F\u6750\u6599\u306E\u9069\u5408\u3068\u786C\u5316\u6761\u4EF6\u3092\u78BA\u8A8D\u3059\u308B\u3002"],["\u62BC\u3057\u82B1\u306E\u30A2\u30AF\u30EA\u30EB\u5C01\u5165","\u30D5\u30A9\u30FC\u30E0\u3001\u900F\u660E\u30A2\u30AF\u30EA\u30EB\u3001\u30C9\u30E9\u30A4\u30D5\u30E9\u30EF\u30FC\u3001\u306F\u3055\u307F","\u578B\u4E0A\u306B\u8584\u3044\u900F\u660E\u5C64\u3092\u4F5C\u308A\u3001\u307E\u3060\u67D4\u3089\u304B\u3044\u3046\u3061\u306B\u82B1\u3092\u7F6E\u304F\u3002\u8F2A\u90ED\u3092\u5408\u308F\u305B\u3066\u900F\u660E\u5C64\u3092\u8DB3\u3057\u3001\u56FA\u307E\u3063\u305F\u3089\u6574\u3048\u308B\u3002","\u30A2\u30AF\u30EA\u30EB\u3092\u6210\u5F62\u3067\u304D\u308B\u6642\u9593\u5185\u306B\u4F4D\u7F6E\u3092\u6C7A\u3081\u308B\u3002"],["\u30E9\u30E1\u306E\u30A2\u30AF\u30EA\u30EB\u5C01\u5165","\u900F\u660E\u30A2\u30AF\u30EA\u30EB\u3001\u30E9\u30E1\u3001\u7B46\u3001\u30D5\u30A9\u30FC\u30E0","\u8584\u3044\u571F\u53F0\u306B\u5C0F\u5206\u3051\u306E\u900F\u660E\u306A\u7389\u3092\u7F6E\u304D\u3001\u67D4\u3089\u304B\u3044\u3046\u3061\u306B\u30E9\u30E1\u3092\u5165\u308C\u308B\u3002\u900F\u660E\u6750\u3067\u8986\u3063\u3066\u304B\u3089\u8868\u9762\u3092\u6574\u3048\u308B\u3002","\u571F\u53F0\u304B\u3089\u539A\u304F\u3057\u904E\u304E\u308B\u3068\u3001\u5C01\u5165\u5F8C\u306E\u539A\u307F\u3092\u8ABF\u6574\u3057\u306B\u304F\u3044\u3002"],["\u30AA\u30FC\u30ED\u30E9\u30D5\u30A3\u30EB\u30E0\u306E\u57CB\u3081\u8FBC\u307F","\u5149\u6CA2\u30D5\u30A3\u30EB\u30E0\u3001\u306F\u3055\u307F\u3001\u30D4\u30F3\u30BB\u30C3\u30C8\u3001\u900F\u660E\u6750","\u722A\u306E\u5E45\u306B\u53CE\u307E\u308B\u5F62\u306B\u5207\u308A\u3001\u66F2\u9762\u306B\u6CBF\u308F\u305B\u3066\u900F\u660E\u306A\u5C64\u306B\u53CE\u3081\u308B\u3002","\u30DB\u30A4\u30EB\u8EE2\u5199\u3068\u7570\u306A\u308A\u3001\u5207\u3063\u305F\u30D5\u30A3\u30EB\u30E0\u81EA\u4F53\u304C\u4E2D\u306B\u6B8B\u308B\u3002"],["\u30A2\u30AF\u30EA\u30EB\u306E\u82B1\u3073\u3089\u6210\u5F62","\u8272\u4ED8\u304D\u30A2\u30AF\u30EA\u30EB\u3001\u9020\u5F62\u7B46\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u77F3","\u5C0F\u3055\u306A\u7389\u3092\u7F6E\u304D\u3001\u7B46\u3067\u62BC\u3057\u958B\u3044\u3066\u7E01\u3092\u8584\u304F\u3059\u308B\u3002\u4E2D\u5FC3\u306E\u5468\u308A\u306B\u7E70\u308A\u8FD4\u3057\u3001\u4E8C\u6BB5\u76EE\u306E\u82B1\u3073\u3089\u3092\u305A\u3089\u3057\u3066\u91CD\u306D\u308B\u3002","\u6750\u6599\u304C\u56FA\u307E\u308A\u59CB\u3081\u308B\u307E\u3067\u306E\u6642\u9593\u3092\u898B\u3066\u3001\u4E00\u679A\u305A\u3064\u4F5C\u308B\u3002"],["\u9AD8\u7C98\u5EA6\u30B8\u30A7\u30EB\u306E\u7ACB\u4F53\u98FE\u308A","\u7ACB\u4F53\u9020\u5F62\u7528\u30B8\u30A7\u30EB\u3001\u3078\u3089\u3001\u30E9\u30A4\u30C8\u3001\u4ED5\u4E0A\u3052\u6750","\u9053\u5177\u3067\u5F62\u3092\u6574\u3048\u3001\u722A\u306B\u914D\u7F6E\u3059\u308B\u3002\u6307\u5B9A\u306E\u539A\u307F\u3068\u6761\u4EF6\u3067\u786C\u5316\u3057\u3001\u5FC5\u8981\u306A\u4FDD\u8B77\u5C64\u3092\u8DB3\u3059\u3002","\u672A\u786C\u5316\u306E\u307E\u307E\u7D20\u624B\u3067\u3053\u306D\u306A\u3044\u3002\u539A\u3044\u90E8\u54C1\u3084\u6DF7\u305C\u7269\u306F\u88FD\u54C1\u306E\u5BFE\u5FDC\u7BC4\u56F2\u306B\u9650\u308B\u3002"],["\u30DF\u30C3\u30AF\u30B9\u30E1\u30C7\u30A3\u30A2\u30A2\u30FC\u30C8","\u7DF4\u7FD2\u7528\u30C1\u30C3\u30D7\u3001\u8272\u6750\u3001\u7B46\u3001\u9020\u5F62\u6750\u3001\u30D4\u30F3\u30BB\u30C3\u30C8","\u5730\u8272\u3092\u5857\u308A\u3001\u5C0F\u82B1\u306E\u7D75\u3068\u4F4E\u3044\u51F9\u51F8\u3092\u4ED8\u3051\u308B\u3002\u5225\u306B\u4F5C\u3063\u305F\u7ACB\u4F53\u306E\u82B1\u3092\u8F09\u305B\u3066\u5468\u56F2\u307E\u3067\u4ED5\u4E0A\u3052\u308B\u3002","\u65E5\u672C\u306E\u6A21\u578B\u4F5C\u4F8B\u3002\u5B9F\u7528\u3067\u306F\u5F15\u3063\u639B\u304B\u308A\u3084\u751F\u6D3B\u52D5\u4F5C\u3078\u306E\u5F71\u97FF\u3082\u78BA\u8A8D\u3059\u308B\u3002"],["\u30B8\u30A7\u30EB\u306E\u30D5\u30A3\u30EB\u30A4\u30F3","\u3084\u3059\u308A\u3001\u5BFE\u5FDC\u3059\u308B\u30D9\u30FC\u30B9\u3068\u9020\u5F62\u30B8\u30A7\u30EB\u3001\u30E9\u30A4\u30C8","\u6D6E\u304D\u3084\u5272\u308C\u3092\u8ABF\u3079\u3001\u50B7\u3093\u3060\u6750\u6599\u3092\u9664\u304F\u3002\u6B8B\u3057\u305F\u5C64\u3068\u65B0\u3057\u304F\u4F38\u3073\u305F\u6839\u5143\u3092\u3064\u306A\u304E\u3001\u539A\u307F\u306E\u9802\u70B9\u3092\u4F5C\u308A\u76F4\u3059\u3002","\u6D6E\u3044\u305F\u5C64\u3092\u9589\u3058\u8FBC\u3081\u306A\u3044\u3002\u6B8B\u305B\u308B\u306E\u306F\u72B6\u614B\u3068\u4F7F\u7528\u6750\u6599\u3092\u78BA\u8A8D\u3067\u304D\u305F\u90E8\u5206\u306B\u9650\u308B\u3002"],["\u30A2\u30AF\u30EA\u30EB\u306E\u30EA\u30D0\u30E9\u30F3\u30B9","\u4EBA\u5DE5\u722A\u7528\u3084\u3059\u308A\u3001\u30A2\u30AF\u30EA\u30EB\u7528\u6DB2\u3068\u7C89\u3001\u7B46","\u5148\u7AEF\u3092\u77ED\u304F\u3057\u3066\u53E4\u3044\u6750\u6599\u306E\u539A\u307F\u3092\u6E1B\u3089\u3059\u3002\u4EBA\u5DE5\u6750\u6599\u306E\u50B7\u307F\u3092\u9664\u304D\u3001\u4E2D\u592E\u3068\u6839\u5143\u3092\u518D\u6210\u5F62\u3059\u308B\u3002","\u4E80\u88C2\u304C\u81EA\u722A\u3084\u5468\u308A\u306E\u76AE\u819A\u306B\u53CA\u3076\u5834\u5408\u306F\u88DC\u4FEE\u3092\u4FDD\u7559\u3059\u308B\u3002"],["\u30DD\u30EA\u30C3\u30B7\u30E5\u30AA\u30D5","\u9069\u5408\u3059\u308B\u9664\u5149\u6DB2\u3001\u6BDB\u7FBD\u306E\u51FA\u306B\u304F\u3044\u30D1\u30C3\u30C9","\u722A\u306E\u5927\u304D\u3055\u306B\u5408\u308F\u305B\u3066\u30D1\u30C3\u30C9\u3092\u8F09\u305B\u3001\u306A\u3058\u307E\u305B\u3066\u304B\u3089\u5C0F\u3055\u306A\u5186\u3092\u63CF\u3044\u3066\u5148\u7AEF\u5074\u3078\u62ED\u3046\u3002\u65B0\u3057\u3044\u9762\u3067\u6B8B\u308A\u3092\u53D6\u308B\u3002","\u63A5\u7740\u5264\u3092\u62ED\u304F\u305F\u3081\u306E\u624B\u9806\u3067\u306F\u306A\u3044\u3002\u6EB6\u5264\u306E\u63DB\u6C17\u3068\u706B\u6C17\u306B\u6CE8\u610F\u3059\u308B\u3002"],["\u8EDF\u5316\u3059\u308B\u30B8\u30A7\u30EB\u306E\u30AA\u30D5","\u5C02\u7528\u9664\u53BB\u6DB2\u3001\u30B3\u30C3\u30C8\u30F3\u4ED8\u304D\u30DB\u30A4\u30EB\u3001\u30BF\u30A4\u30DE\u30FC","\u5FC5\u8981\u306A\u88FD\u54C1\u3060\u3051\u30C8\u30C3\u30D7\u3092\u8584\u304F\u3059\u308B\u3002\u6DB2\u3092\u542B\u307E\u305B\u305F\u9762\u3092\u722A\u306B\u5F53\u3066\u3001\u4E00\u672C\u305A\u3064\u5305\u307F\u3001\u6307\u5B9A\u6642\u9593\u5F8C\u306B\u5916\u3059\u3002\u6B8B\u308A\u304C\u786C\u3051\u308C\u3070\u518D\u5EA6\u5305\u3080\u3002","SHELLAC\u3067\u306F\u30C8\u30C3\u30D7\u306B\u3088\u3063\u3066\u6642\u9593\u304C\u7570\u306A\u308B\u3002\u786C\u3044\u90E8\u5206\u3092\u7121\u7406\u306B\u3053\u305D\u3052\u306A\u3044\u3002"],["\u524A\u3063\u3066\u9664\u304F\u30BF\u30A4\u30D7\u306E\u30B8\u30A7\u30EB\u30AA\u30D5","\u4EBA\u5DE5\u722A\u7528\u3084\u3059\u308A\u3001\u8A13\u7DF4\u3092\u53D7\u3051\u305F\u5834\u5408\u306E\u30DE\u30B7\u30F3\u3001\u96C6\u3058\u3093\u8A2D\u5099","\u8272\u3001\u571F\u53F0\u3001\u81EA\u722A\u306E\u5883\u3092\u78BA\u8A8D\u3057\u3001\u4EBA\u5DE5\u6750\u6599\u3092\u5C11\u3057\u305A\u3064\u6E1B\u3089\u3059\u3002\u5834\u9762\u3054\u3068\u306B\u8868\u9762\u3068\u767A\u71B1\u306E\u6709\u7121\u3092\u78BA\u8A8D\u3059\u308B\u3002","Hard BIAB\u306E\u88FD\u54C1\u4F8B\u3002\u691C\u5B9A\u306E\u6EB6\u5264\u7981\u6B62\u306F\u5225\u306E\u6761\u4EF6\u3002\u7D4C\u9A13\u3084\u9053\u5177\u3092\u7121\u8996\u3057\u305F\u56DE\u8EE2\u6570\u3092\u6307\u5B9A\u3057\u306A\u3044\u3002"],["\u524A\u308A\u3068\u8EDF\u5316\u3092\u4F75\u7528\u3059\u308B\u30B8\u30A7\u30EB\u30AA\u30D5","\u4EBA\u5DE5\u722A\u7528\u3084\u3059\u308A\u307E\u305F\u306F\u30DE\u30B7\u30F3\u3001\u5BFE\u5FDC\u9664\u53BB\u6DB2\u3001\u30DB\u30A4\u30EB","BRISA\u306E\u4F8B\u3067\u306F\u5927\u90E8\u5206\u306E\u539A\u307F\u3092\u6E1B\u3089\u3057\u3001\u8584\u3044\u5C64\u306B\u5C02\u7528\u6DB2\u3092\u4F5C\u7528\u3055\u305B\u3066\u304B\u3089\u6BB5\u968E\u7684\u306B\u53D6\u308A\u9664\u304F\u3002","\u4ED6\u793E\u306E\u30CF\u30FC\u30C9\u30B8\u30A7\u30EB\u304C\u540C\u3058\u65B9\u6CD5\u3067\u5916\u308C\u308B\u3068\u306F\u9650\u3089\u306A\u3044\u3002"],["\u30A2\u30AF\u30EA\u30EB\u30AA\u30D5","\u3084\u3059\u308A\u3001\u6307\u5B9A\u9664\u53BB\u6DB2\u3001\u30DB\u30A4\u30EB\u3001\u30A6\u30C3\u30C9\u30B9\u30C6\u30A3\u30C3\u30AF","\u5148\u306B\u4EBA\u5DE5\u6750\u6599\u3092\u8584\u304F\u6B8B\u3059\u3068\u3053\u308D\u307E\u3067\u6E1B\u3089\u3059\u3002\u6DB2\u3092\u542B\u307E\u305B\u305F\u9762\u3092\u5F53\u3066\u3066\u5305\u307F\u3001\u8EDF\u5316\u3057\u305F\u5C64\u3092\u53D6\u308A\u3001\u5FC5\u8981\u306A\u3089\u518D\u5EA6\u5305\u3080\u3002","\u81EA\u722A\u3092\u524A\u3063\u3066\u53D6\u308A\u5207\u3089\u306A\u3044\u3002\u6642\u9593\u3084\u6DB2\u306F\u30B7\u30B9\u30C6\u30E0\u56FA\u6709\u3002"],["\u30C7\u30A3\u30C3\u30D7\u30D1\u30A6\u30C0\u30FC\u30AA\u30D5","\u3084\u3059\u308A\u3001\u5BFE\u5FDC\u3059\u308B\u9664\u53BB\u6DB2\u3001\u30E9\u30C3\u30D7\u3001\u30D7\u30C3\u30B7\u30E3\u30FC","\u8868\u9762\u306E\u539A\u307F\u3092\u6E1B\u3089\u3057\u3001\u6DB2\u3092\u542B\u307E\u305B\u3066\u5305\u3080\u3002\u5916\u3059\u3068\u304D\u306B\u8EFD\u304F\u3072\u306D\u308A\u3001\u52D5\u304B\u306A\u3044\u90E8\u5206\u306F\u518D\u5EA6\u5305\u3080\u3002","\u7C89\u3092\u6255\u3046\u3060\u3051\u3067\u306F\u5916\u308C\u306A\u3044\u3002\u76AE\u819A\u306B\u5668\u5177\u3092\u5F53\u3066\u306A\u3044\u3002"],["\u7C98\u7740\u30C1\u30C3\u30D7\u30FB\u534A\u786C\u5316\u30B7\u30FC\u30EB\u306E\u53D6\u308A\u5916\u3057","\u5404\u88FD\u54C1\u306E\u6307\u5B9A\u6DB2\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u6728\u88FD\u30B9\u30C6\u30A3\u30C3\u30AF\u3001\u30D1\u30C3\u30C9","\u7C98\u7740\u30C1\u30C3\u30D7\u306F\u5DE6\u53F3\u304B\u3089\u3086\u3063\u304F\u308A\u7DE9\u3081\u308B\u3002ohora\u306E\u30B7\u30FC\u30EB\u306F\u6307\u5B9A\u6DB2\u3092\u9699\u9593\u306B\u306A\u3058\u307E\u305B\u3001\u7AEF\u304B\u3089\u5C11\u3057\u305A\u3064\u6D6E\u304B\u305B\u3066\u6B8B\u308A\u3092\u62ED\u304F\u3002","\u62B5\u6297\u304C\u5F37\u3044\u3068\u304D\u306F\u5F15\u304B\u306A\u3044\u3002\u63A5\u7740\u5264\u3084\u30B8\u30A7\u30EB\u3067\u56FA\u5B9A\u3057\u305F\u30C1\u30C3\u30D7\u3078\u6D41\u7528\u3057\u306A\u3044\u3002"],["\u306F\u304C\u305B\u308B\u30D9\u30FC\u30B9\u306E\u30AA\u30D5","\u5BFE\u5FDC\u3059\u308B\u4E0B\u5730\u306E\u4F7F\u7528\u8A18\u9332\u3001\u5FC5\u8981\u6642\u306B\u6307\u5B9A\u9664\u53BB\u6DB2","\u5BFE\u5FDC\u88FD\u54C1\u3067\u3042\u308B\u3068\u78BA\u8A8D\u3057\u3066\u304B\u3089\u3001\u8107\u306E\u6D6E\u3044\u305F\u7BC4\u56F2\u304B\u3089\u7A7A\u6C17\u3092\u5165\u308C\u308B\u3088\u3046\u306B\u512A\u3057\u304F\u5916\u3059\u3002","Gel Me1\u3067\u306F\u6D6E\u304B\u306A\u3044\u3068\u304D\u306F\u7121\u7406\u306B\u306F\u304C\u3055\u305A\u3001\u6307\u5B9A\u306E\u9664\u53BB\u6DB2\u3092\u4F7F\u3046\u3002"],["\u624B\u3068\u524D\u8155\u306E\u30B9\u30AF\u30E9\u30D6","\u5C02\u7528\u30B9\u30AF\u30E9\u30D6\u3001\u88FD\u54C1\u6307\u5B9A\u306E\u4ED5\u4E0A\u3052\u7528\u5264\u3001\u30BF\u30AA\u30EB","\u7247\u624B\u3067\u624B\u9996\u3092\u652F\u3048\u3001\u3082\u3046\u4E00\u65B9\u306E\u624B\u3092\u524D\u8155\u306B\u6CBF\u308F\u305B\u3066\u9577\u304F\u52D5\u304B\u3059\u3002\u6307\u306B\u306F\u5C0F\u3055\u306A\u5186\u3092\u63CF\u304D\u3001\u6307\u5B9A\u3069\u304A\u308A\u7C92\u3092\u9664\u304F\u3002","\u523A\u6FC0\u3084\u50B7\u306E\u3042\u308B\u72B6\u614B\u3067\u306F\u9032\u3081\u306A\u3044\u3002\u88FD\u54C1\u306B\u3088\u3063\u3066\u7C92\u3092\u843D\u3068\u3059\u65B9\u6CD5\u304C\u9055\u3046\u3002"],["\u624B\u306E\u4FDD\u6E7F\u3068\u8EFD\u3044\u30DE\u30C3\u30B5\u30FC\u30B8","\u30CF\u30F3\u30C9\u30ED\u30FC\u30B7\u30E7\u30F3\u3001\u30BF\u30AA\u30EB","\u65BD\u8853\u8005\u306E\u624B\u306E\u3072\u3089\u3067\u30ED\u30FC\u30B7\u30E7\u30F3\u3092\u5E83\u3052\u3001\u304A\u5BA2\u69D8\u306E\u624B\u304B\u3089\u524D\u8155\u3078\u624B\u306E\u3072\u3089\u3092\u6ED1\u3089\u305B\u3001\u63A5\u89E6\u3092\u4FDD\u3061\u306A\u304C\u3089\u6301\u3061\u66FF\u3048\u308B\u3002","\u30EA\u30E9\u30AF\u30BC\u30FC\u30B7\u30E7\u30F3\u306E\u6F14\u51FA\u3002\u6CBB\u7642\u52B9\u679C\u3084\u5727\u529B\u306E\u6570\u5024\u3092\u8A2D\u5B9A\u3057\u306A\u3044\u3002"],["\u30D5\u30C3\u30C8\u30B1\u30A2\u3068\u30DA\u30C7\u30A3\u30AD\u30E5\u30A2","\u8DB3\u7528\u306E\u722A\u3084\u3059\u308A\u3001\u5C02\u7528\u30B9\u30AF\u30E9\u30D6\u3001\u4FDD\u6E7F\u5264\u3001\u30BF\u30AA\u30EB","\u7247\u624B\u3067\u8DB3\u9996\u3092\u652F\u3048\u3001\u8DB3\u306E\u722A\u3068\u5468\u56F2\u3092\u78BA\u8A8D\u3059\u308B\u3002\u88FD\u54C1\u306B\u5FDC\u3058\u3066\u6C34\u3092\u4F7F\u3046\u5DE5\u7A0B\u3092\u5206\u3051\u3001\u8DB3\u3068\u4E0B\u817F\u306B\u4FDD\u6E7F\u5264\u3092\u306A\u3058\u307E\u305B\u308B\u3002","\u8DB3\u306E\u5225\u30E2\u30C7\u30EB\u5411\u3051\u53C2\u8003\u3002\u722A\u3084\u76AE\u819A\u306E\u554F\u984C\u306E\u8A3A\u65AD\u3084\u6CBB\u7642\u306F\u6271\u308F\u306A\u3044\u3002"],["\u4ED5\u4E0A\u304C\u308A\u306E\u78BA\u8A8D\u3068\u65BD\u8853\u5F8C\u306E\u8AAC\u660E","\u624B\u5143\u706F\u3001\u65BD\u8853\u8A18\u9332\u3001\u4F7F\u7528\u88FD\u54C1\u306E\u624B\u9806\u66F8","\u624B\u3092\u56DE\u3057\u3066\u5DE6\u53F3\u5DEE\u3001\u6BB5\u5DEE\u3001\u5F15\u3063\u639B\u304B\u308A\u3092\u78BA\u8A8D\u3059\u308B\u3002\u51FA\u305F\u75C7\u72B6\u3084\u4F7F\u3063\u305F\u6750\u6599\u3001\u6B8B\u3057\u305F\u5C64\u3001\u5916\u3057\u65B9\u3092\u8A18\u9332\u3057\u8AAC\u660E\u3059\u308B\u3002","\u75DB\u307F\u3084\u767A\u75B9\u306A\u3069\u306E\u7570\u5E38\u304C\u3042\u308C\u3070\u65BD\u8853\u3092\u7D9A\u3051\u305A\u3001\u533B\u7642\u6A5F\u95A2\u3078\u306E\u76F8\u8AC7\u3092\u52E7\u3081\u308B\u3002"]]};var{courses:Kt,issues:is,arts:pn,methods:mi}=Qd,op=["\u89AA\u6307","\u4EBA\u5DEE\u3057\u6307","\u4E2D\u6307","\u85AC\u6307","\u5C0F\u6307"],Oi=i=>(i[0]==="R"?"\u53F3":"\u5DE6")+op[+i[1]],lp=["R","L"].flatMap(i=>op.map((e,t)=>i+t)),cp=[["\u30B1\u30A2\u3068\u30AB\u30E9\u30FC",[3,4,5,6,7]],["\u88DC\u5F37\u3068\u9577\u3055\u51FA\u3057",[8,9,10,11,12,13,14,15]],["\u30E1\u30F3\u30C6\u30CA\u30F3\u30B9",[16,17]],["\u624B\u9806\u3092\u898B\u308B",[18]]],ss={3:["\u30C9\u30E9\u30A4\u30B1\u30A2","\u30A6\u30A9\u30FC\u30BF\u30FC\u30B1\u30A2"],5:["\u62ED\u304D\u53D6\u308A\u30BF\u30A4\u30D7","\u30CE\u30F3\u30EF\u30A4\u30D7","\u30D4\u30FC\u30EB\u30AA\u30D5\u30D9\u30FC\u30B9"],6:["\u30C4\u30E4","\u30DE\u30C3\u30C8"],8:["\u30B8\u30A7\u30EB","\u30A2\u30AF\u30EA\u30EB"],9:["\u88DC\u5F37\u5E03","\u5C02\u7528\u7C89"],10:["\u30BD\u30D5\u30C8\u30B8\u30A7\u30EB\u30C1\u30C3\u30D7","\u63A5\u7740\u5264","\u7C98\u7740\u30B7\u30FC\u30C8"],11:["\u30B8\u30A7\u30EB","\u30A2\u30AF\u30EA\u30EB","\u30E9\u30C3\u30D7"],15:["\u30EF\u30F3\u30AB\u30E9\u30FC","\u30D5\u30EC\u30F3\u30C1"],16:["\u30B8\u30A7\u30EB","\u30A2\u30AF\u30EA\u30EB"],17:["\u30DD\u30EA\u30C3\u30B7\u30E5","\u8EDF\u5316\u3059\u308B\u30B8\u30A7\u30EB","\u524A\u3063\u3066\u5916\u3059\u30B8\u30A7\u30EB","\u524A\u308A\u3068\u8EDF\u5316\u306E\u4F75\u7528\u578B","\u30A2\u30AF\u30EA\u30EB","\u30C7\u30A3\u30C3\u30D7","\u7C98\u7740\u30C1\u30C3\u30D7\u30FB\u534A\u786C\u5316\u30B7\u30FC\u30EB","\u30D4\u30FC\u30EB\u30AA\u30D5"]},hp={3:"\u30B1\u30A2\u65B9\u6CD5",5:"\u4F7F\u7528\u3059\u308B\u88FD\u54C1",6:"\u4ED5\u4E0A\u3052",8:"\u88DC\u5F37\u6750",9:"\u88DC\u4FEE\u65B9\u6CD5",10:"\u88C5\u7740\u65B9\u6CD5",11:"\u30C1\u30C3\u30D7\u306E\u4E0A\u306B\u91CD\u306D\u308B\u6750\u6599",15:"\u4ED5\u4E0A\u304C\u308A",16:"\u6B8B\u3059\u6750\u6599",17:"\u9664\u53BB\u3059\u308B\u6750\u6599"},an=(i,e,t,n=[],s=[],r={})=>({type:i,title:e,help:t,p:n,risk:s,...r}),En=(i,e,t,n)=>an("check",i,e,t,n),Bn=(i,e,t,n=[],s="wipe",r=60)=>an("rub",i,e,t,n,{effect:s,minimum:r}),up=(i,e,t,n,s=[])=>an("inspect",i,e,n,s,{v:t}),An=(i="\u30E9\u30A4\u30C8\u3067\u786C\u5316",e="\u76AE\u819A\u306B\u6750\u6599\u304C\u4ED8\u3044\u3066\u3044\u306A\u3044\u304B\u78BA\u8A8D\u3057\u3001\u6307\u5B9A\u306E\u7167\u5C04\u3092\u6A21\u578B\u3067\u518D\u73FE\u3057\u307E\u3059\u3002")=>an("light",i,e,[13],[5,7,8]),Hs=(i,e,t)=>an("wait",i,e,t),ac=()=>Hs("\u81EA\u7136\u4E7E\u71E5","\u5857\u819C\u306B\u89E6\u308C\u305A\u3001\u4E7E\u3044\u305F\u3053\u3068\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002\u30E9\u30A4\u30C8\u306F\u4F7F\u3044\u307E\u305B\u3093\u3002",[11]),ep=()=>Bn("\u8868\u9762\u3092\u6E05\u62ED","\u30D1\u30C3\u30C9\u3067\u6839\u5143\u304B\u3089\u5148\u3078\u62ED\u3044\u3001\u4E21\u8107\u3082\u306A\u305E\u308A\u307E\u3059\u3002\u767D\u3044\u7C92\u306F\u6B8B\u3063\u305F\u7C89\u306E\u898B\u672C\u3067\u3059\u3002",[9],[2],"dust",80),tp=()=>En("\u722A\u5468\u308A\u3092\u6574\u3048\u308B","\u6839\u5143\u3068\u4E21\u8107\u3092\u89B3\u5BDF\u3002\u751F\u304D\u305F\u76AE\u819A\u3068\u3001\u8868\u9762\u306B\u6B8B\u3063\u305F\u89D2\u8CEA\u3092\u533A\u5225\u3057\u307E\u3059\u3002",[6,7],[3]),Fi=(i,e,t="base")=>Bn(i,"\u900F\u660E\u306A\u5C64\u3092\u4E2D\u592E\u304B\u3089\u4E21\u8107\u3078\u5857\u308A\u5E83\u3052\u307E\u3059\u3002\u6307\u3092\u6ED1\u3089\u305B\u3066\u3001\u5168\u4F53\u3092\u8986\u3063\u3066\u304F\u3060\u3055\u3044\u3002",e,[5,6],t,90),Za=(i=1,e=!1)=>an("paint",i+"\u5C64\u76EE\u306E\u30AB\u30E9\u30FC","\u5E73\u7B46\u3092\u6839\u5143\u8FD1\u304F\u304B\u3089\u5148\u7AEF\u3078\u3002\u4E2D\u592E\u3001\u5DE6\u3001\u53F3\u3092\u5C11\u3057\u305A\u3064\u91CD\u306D\u307E\u3059\u3002\u5168\u9762\u5857\u308A\u3082\u4F7F\u3048\u307E\u3059\u3002",[10,e?11:13],e?[6]:[5,6]),np=()=>[Fi("\u30D9\u30FC\u30B9\u30B8\u30A7\u30EB",[13]),An("\u30D9\u30FC\u30B9\u3092\u786C\u5316")],ip=(i=!1,e=!1)=>[Fi(i?"\u30DE\u30C3\u30C8\u30C8\u30C3\u30D7":"\u30C8\u30C3\u30D7\u30B8\u30A7\u30EB",[i?15:14],i?"matte":"top"),An("\u30C8\u30C3\u30D7\u3092\u672C\u786C\u5316"),...e?[Bn("\u8868\u9762\u3092\u62ED\u304D\u53D6\u308B","\u6307\u5B9A\u306E\u6DB2\u3092\u4F7F\u3046\u30BF\u30A4\u30D7\u3002\u65B0\u3057\u3044\u9762\u3067\u722A\u5168\u4F53\u3092\u62ED\u304D\u53D6\u308A\u307E\u3059\u3002",[14],[8])]:[]],oc=(i,e=!1)=>an("arch",e?"\u30A2\u30AF\u30EA\u30EB\u3092\u6210\u5F62":"\u539A\u307F\u3092\u3064\u306A\u3050","\u6A2A\u304B\u3089\u9802\u70B9\u306E\u9AD8\u3055\u3068\u4F4D\u7F6E\u3092\u8ABF\u6574\u3002\u6839\u5143\u3001\u4E21\u8107\u3068\u5148\u7AEF\u306B\u6BB5\u5DEE\u304C\u306A\u3044\u304B\u78BA\u8A8D\u3057\u307E\u3059\u3002",[i,39],[6,14]),Xh=()=>Hs("\u30A2\u30AF\u30EA\u30EB\u306E\u786C\u5316","\u6DB2\u3068\u7C89\u306E\u53CD\u5FDC\u3067\u56FA\u307E\u308B\u6750\u6599\u3067\u3059\u3002\u6210\u5F62\u3092\u7D42\u3048\u3001\u786C\u5316\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",[31]),sp=(i,e,t)=>an("fit",i,t==="form"?"\u4E0B\u304B\u3089\u652F\u3048\u308B\u578B\u3092\u81EA\u7531\u7E01\u306B\u5408\u308F\u305B\u307E\u3059\u3002\u76EE\u76DB\u308A\u3068\u6307\u306E\u8EF8\u3092\u898B\u3066\u50BE\u304D\u3092\u8ABF\u6574\u3057\u307E\u3059\u3002":"\u5E45\u3068\u50BE\u304D\u3092\u5408\u308F\u305B\u307E\u3059\u3002\u6A2A\u304B\u3089\u9699\u9593\u3092\u898B\u3066\u3001\u7121\u7406\u306B\u62BC\u3057\u8FBC\u307E\u306A\u3044\u3088\u3046\u306B\u3057\u307E\u3059\u3002",[e],[t==="form"?10:9],{kind:t}),rp=()=>an("file","\u5148\u7AEF\u3092\u6574\u3048\u308B","\u30E4\u30B9\u30EA\u3067\u5148\u7AEF\u4ED8\u8FD1\u3092\u5DE6\u53F3\u306B\u306A\u305E\u308A\u307E\u3059\u3002\u4E0A\u304B\u3089\u8EF8\u3068\u8F2A\u90ED\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",[4,39],[4]),$y=()=>an("french","\u30D5\u30EC\u30F3\u30C1\u306E\u5148\u7AEF","\u7D30\u7B46\u3067\u4E21\u7AEF\u304B\u3089\u4E2D\u592E\u3078\u5F27\u3092\u3064\u306A\u304E\u3001\u5148\u7AEF\u3092\u57CB\u3081\u307E\u3059\u3002\u88DC\u52A9\u3092\u4F7F\u3046\u3068\u5883\u754C\u3067\u8272\u304C\u6B62\u307E\u308A\u307E\u3059\u3002",[40,42],[5,6]),jy=(i=!1)=>Bn(i?"\u5148\u7AEF\u306B\u7C89\u3092\u91CD\u306D\u308B":"\u5C02\u7528\u7C89\u3092\u91CD\u306D\u308B",i?"\u722A\u5148\u306E\u5F27\u306B\u6CBF\u3063\u3066\u7C89\u3092\u306E\u305B\u307E\u3059\u3002":"\u5225\u306B\u53D6\u308A\u5206\u3051\u305F\u7C89\u3092\u5C02\u7528\u6DB2\u306E\u4E0A\u306B\u306E\u305B\u307E\u3059\u3002\u5171\u7528\u306E\u5BB9\u5668\u306B\u6307\u3092\u5165\u308C\u307E\u305B\u3093\u3002",[i?18:17],[2],i?"tipPowder":"powder",80),Qy=()=>up("\u4ED5\u4E0A\u304C\u308A\u3092\u78BA\u8A8D","\u5074\u9762\u3068\u5148\u7AEF\u306B\u5207\u308A\u66FF\u3048\u3001\u6BB5\u5DEE\u3001\u539A\u307F\u3084\u5F15\u3063\u639B\u304B\u308A\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",[1,2],[91],[4,13]),ev=()=>Bn("\u4EBA\u5DE5\u6750\u6599\u3092\u8584\u304F\u3059\u308B","\u8868\u9762\u306E\u8272\u3084\u539A\u307F\u3092\u5C11\u3057\u305A\u3064\u6E1B\u3089\u3057\u3001\u81EA\u722A\u307E\u3067\u524A\u3089\u305A\u306B\u6B62\u3081\u307E\u3059\u3002",[82,83],[7],"thin",85),tv=i=>Hs("\u6307\u5B9A\u6DB2\u3067\u8EDF\u5316","\u6750\u6599\u306B\u5408\u3046\u88FD\u54C1\u306E\u6307\u5B9A\u4F4D\u7F6E\u306B\u5F53\u3066\u3066\u5305\u307F\u3001\u8EDF\u5316\u3092\u78BA\u8A8D\u3002\u786C\u3044\u307E\u307E\u306A\u3089\u7121\u7406\u306B\u52D5\u304B\u3057\u307E\u305B\u3093\u3002",[i]);function nv(i){let e=80+i,t=[En("\u9664\u53BB\u65B9\u6CD5\u3092\u78BA\u8A8D",mi[e][3],[e],[1,3])];return[2,3,4,5].includes(i)&&t.push(ev()),[1,3,4,5].includes(i)&&t.push(tv(e),En("\u8EDF\u5316\u3092\u78BA\u8A8D","\u786C\u3044\u7B87\u6240\u306F\u52D5\u304B\u3055\u305A\u3001\u6307\u5B9A\u65B9\u6CD5\u3092\u518D\u78BA\u8A8D\u3057\u307E\u3059\u3002",[e],[15])),(i===6||i===7)&&t.push(En("\u7AEF\u306E\u6D6E\u304D\u3092\u78BA\u8A8D",mi[e][2],[e],[3])),t.push(Bn(mi[e][0],mi[e][2],[e],i===2?[7]:[15],"off",94),up("\u9664\u53BB\u5F8C\u306E\u78BA\u8A8D","\u5148\u7AEF\u3068\u8868\u9762\u306B\u6750\u6599\u304C\u6B8B\u3063\u3066\u3044\u306A\u3044\u304B\u3001\u75DB\u307F\u3084\u9055\u548C\u611F\u304C\u306A\u3044\u304B\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",[2],[91],[3])),t}var ap=[[40],[40,42],[40],[40,42],[60],[59],[40,48],[45,47],[47],[46],[49],[48],[41],[59],[42],[42],[44],[58],[43],[51],[54,53],[51],[52],[50],[41,42],[41],[54,56],[55],[48],[53],[53],[65],[62,63],[64],[75],[70],[76],[76],[76],[76],[71,72],[74],[68,69,77],[52,65]];function iv(i,e=0,t=1){if(!Number.isInteger(i)||i<3||i>17||!Number.isInteger(e)||e<0||e>=(ss[i]?.length||1)||!pn[t]||!Number.isInteger(t)||t<1)throw Error("\u30B3\u30FC\u30B9\u306E\u6761\u4EF6\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");let n=En("\u65BD\u8853\u524D\u306E\u78BA\u8A8D","\u5E0C\u671B\u3068\u4F7F\u3046\u6750\u6599\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002\u75DB\u307F\u30FB\u50B7\u30FB\u7570\u5E38\u3001\u904E\u53BB\u306E\u53CD\u5FDC\u304C\u3042\u308C\u3070\u4E2D\u6B62\u3057\u307E\u3059\u3002",[1],[1,3]),s=En("\u885B\u751F\u306E\u78BA\u8A8D","\u624B\u6307\u3068\u4F5C\u696D\u9762\u3092\u6574\u3048\u3001\u51E6\u7406\u6E08\u307F\u306E\u5668\u5177\u3068\u4F7F\u3044\u6368\u3066\u7528\u54C1\u3092\u6E96\u5099\u3002\u4F7F\u7528\u6E08\u307F\u306E\u5668\u5177\u306F\u5206\u3051\u307E\u3059\u3002",[2],[2]),r=[n,s];if(i===17)r.push(...nv(e));else{if(i===16?r.push(En("\u6B8B\u305B\u308B\u5C64\u3092\u9078\u3076","\u5BC6\u7740\u3057\u305F\u5C64\u3068\u6750\u6599\u306E\u9069\u5408\u3092\u78BA\u8A8D\u3002\u6D6E\u304D\u3084\u4E80\u88C2\u3092\u8986\u308F\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002",[78,79],[3,14]),Bn("\u8272\u3092\u843D\u3068\u3057\u3066\u571F\u53F0\u3092\u6B8B\u3059","\u4EBA\u5DE5\u306E\u8272\u3092\u306A\u305E\u3063\u3066\u6E1B\u3089\u3057\u307E\u3059\u3002\u5BC6\u7740\u3057\u305F\u5C64\u306F\u6B8B\u3057\u307E\u3059\u3002",[78,79],[7,14],"fill",90)):i!==3&&r.push(tp()),i===3?r.push(an("shape","\u81EA\u722A\u306E\u5F62\u3092\u6574\u3048\u308B","\u5DE6\u53F3\u306E\u9AD8\u3055\u3092\u898B\u6BD4\u3079\u3001\u81EA\u7531\u7E01\u306E\u7BC4\u56F2\u3067\u5148\u7AEF\u3092\u8ABF\u6574\u3057\u307E\u3059\u3002",[4],[4]),e?En("\u30A6\u30A9\u30FC\u30BF\u30FC\u30B1\u30A2",mi[5][2],[5],[3]):tp(),ep(),Bn("\u4FDD\u6E7F","\u722A\u5468\u308A\u306E\u4FDD\u6E7F\u3092\u6A21\u578B\u3067\u8868\u73FE\u3057\u307E\u3059\u3002\u8868\u9762\u306B\u6CBF\u3063\u3066\u6307\u3092\u52D5\u304B\u3057\u307E\u3059\u3002",[89],[3],"oil")):r.push(ep()),i===4&&r.push(Fi("\u30D9\u30FC\u30B9\u30B3\u30FC\u30C8",[11]),ac(),Za(1,!0),ac(),Za(2,!0),En("\u8F2A\u90ED\u3092\u898B\u76F4\u3059",mi[12][2],[12],[6]),ac(),Fi("\u30C8\u30C3\u30D7\u30B3\u30FC\u30C8",[11],"top"),ac()),i>=5&&i<=7&&(r.push(...i===5&&e===2?[Fi("\u30D4\u30FC\u30EB\u30AA\u30D5\u30D9\u30FC\u30B9",[16]),An("\u30D9\u30FC\u30B9\u3092\u786C\u5316")]:np(),Za(),An("\u30AB\u30E9\u30FC\u3092\u786C\u5316")),i===5&&r.push(Za(2),An("\u91CD\u306D\u305F\u8272\u3092\u786C\u5316")),i===6&&r.push($y(),An("\u5148\u7AEF\u3092\u786C\u5316")),i===7&&r.push(an("art",pn[t][1],pn[t][3],ap[t-1],[11,12,13],{art:t}),En("\u88C5\u98FE\u3092\u78BA\u8A8D",pn[t][4]+" \u6750\u6599\u306B\u5FDC\u3058\u305F\u56FA\u5B9A\u30FB\u786C\u5316\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",ap[t-1],[13])),r.push(...ip(i===6&&e===1,i===5&&e===0))),(i===8||i===16)&&(e||r.push(...np()),r.push(oc(i===16?78+e:27+e,!!e),e?Xh():An("\u9020\u5F62\u5C64\u3092\u786C\u5316")),i===16&&r.push(Za(),An("\u30AB\u30E9\u30FC\u3092\u786C\u5316"),...ip())),i===9&&r.push(En("\u88DC\u4FEE\u7BC4\u56F2\u306E\u78BA\u8A8D","\u6A21\u578B\u4E0A\u306E\u6D45\u3044\u4E80\u88C2\u3092\u88DC\u3044\u307E\u3059\u3002\u50B7\u3084\u75DB\u307F\u3001\u722A\u5E8A\u3078\u306E\u5F71\u97FF\u304C\u7591\u308F\u308C\u308B\u5834\u5408\u306F\u4E2D\u6B62\u3057\u307E\u3059\u3002",[24,25,26],[3]),Bn(e?"\u7C89\u3067\u88DC\u3046":"\u88DC\u5F37\u5E03\u3092\u306A\u3058\u307E\u305B\u308B","\u4E2D\u592E\u306E\u30AC\u30A4\u30C9\u90E8\u5206\u3092\u6A2A\u5207\u308B\u3088\u3046\u306B\u306A\u305E\u308A\u3001\u88DC\u4FEE\u7B87\u6240\u3092\u8986\u3044\u307E\u3059\u3002",[e?26:24,25],[3],e?"patchPowder":"patch",80),Hs("\u88DC\u4FEE\u6750\u3092\u56FA\u5B9A","\u5C02\u7528\u54C1\u306E\u624B\u9806\u306B\u5408\u308F\u305B\u3066\u786C\u5316\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",[e?26:24])),i===10||i===11){let a=i===11?23:[22,21,19][e];r.push(sp(i===11?"\u90E8\u5206\u30C1\u30C3\u30D7\u306E\u4EEE\u5408\u308F\u305B":"\u5168\u9762\u30C1\u30C3\u30D7\u306E\u4EEE\u5408\u308F\u305B",a,i===11?"half":"tip"),an("seat","\u30C1\u30C3\u30D7\u3092\u5BC6\u7740",mi[a][2],[a],[9])),i===10&&e===0?r.push(An("\u4EEE\u56FA\u5B9A","\u9069\u5408\u3059\u308B\u30C1\u30C3\u30D7\u3092\u652F\u3048\u305F\u72B6\u614B\u3067\u4EEE\u56FA\u5B9A\u3057\u307E\u3059\u3002\u3053\u3053\u3067\u306F\u307E\u3060\u5B8C\u6210\u3057\u307E\u305B\u3093\u3002"),An("\u30C1\u30C3\u30D7\u3092\u672C\u786C\u5316","\u5149\u304C\u5C4A\u304F\u7D44\u307F\u5408\u308F\u305B\u3092\u4F7F\u3044\u3001\u6307\u5B9A\u3069\u304A\u308A\u5168\u4F53\u3092\u7167\u5C04\u3057\u307E\u3059\u3002")):r.push(En("\u63A5\u5408\u90E8\u3092\u78BA\u8A8D","\u6C17\u6CE1\u3001\u6D6E\u304D\u3001\u305A\u308C\u304C\u306A\u3044\u304B\u3001\u6A2A\u304B\u3089\u78BA\u8A8D\u3057\u307E\u3059\u3002",[a],[9])),i===11&&(r.push(Bn("\u63A5\u5408\u6BB5\u5DEE\u3092\u306A\u3089\u3059","\u30C1\u30C3\u30D7\u3068\u81EA\u722A\u306E\u5883\u76EE\u3092\u6A2A\u306B\u306A\u305E\u308A\u307E\u3059\u3002\u4EBA\u5DE5\u5074\u3060\u3051\u3092\u6574\u3048\u307E\u3059\u3002",[23],[4],"seam",76)),e===2?r.push(Fi("\u30E9\u30C3\u30D7\u3067\u8986\u3046",[24]),Hs("\u88DC\u5F37\u5C64\u306E\u56FA\u5B9A",mi[24][2],[24])):r.push(oc(e?32:33,!!e),e?Xh():An())),r.push(rp())}if(i>=12&&i<=14){let a=[30,31,35][i-12];r.push(sp(i===14?"\u4E0A\u578B\u3092\u5408\u308F\u305B\u308B":"\u30D5\u30A9\u30FC\u30E0\u3092\u5408\u308F\u305B\u308B",i===14?35:29,i===14?"upper":"form")),i===14?r.push(oc(35),an("seat","\u4E0A\u578B\u3092\u5408\u308F\u305B\u3066\u62BC\u3055\u3048\u308B","\u6750\u6599\u306E\u306F\u307F\u51FA\u3057\u3068\u88CF\u5074\u3092\u78BA\u8A8D\u3057\u3066\u304B\u3089\u56FA\u5B9A\u3057\u307E\u3059\u3002",[35],[5,9])):(r.push(Bn(i===13?"\u5148\u7AEF\u306B\u30A2\u30AF\u30EA\u30EB\u3092\u914D\u308B":"\u5148\u7AEF\u306B\u571F\u53F0\u3092\u4F5C\u308B","\u76EE\u76DB\u308A\u306E\u3042\u308B\u578B\u306E\u4E0A\u3067\u3001\u5148\u7AEF\u306E\u7BC4\u56F2\u3092\u306A\u305E\u3063\u3066\u3064\u306A\u3052\u307E\u3059\u3002",[a],[5,10],"extend",86)),i===12&&r.push(An("\u5148\u7AEF\u3092\u4EEE\u56FA\u5B9A")),r.push(oc(a,i===13))),r.push(i===13?Xh():An("\u5168\u4F53\u3092\u672C\u786C\u5316"),an("release",i===14?"\u4E0A\u578B\u3092\u5916\u3059":"\u30D5\u30A9\u30FC\u30E0\u3092\u5916\u3059","\u4EBA\u5DE5\u306E\u5148\u7AEF\u304C\u6B8B\u308B\u3053\u3068\u3092\u78BA\u8A8D\u3057\u3001\u578B\u3060\u3051\u3092\u5916\u3057\u307E\u3059\u3002",[a],[4]),rp())}i===15&&r.push(Fi("\u5C02\u7528\u6DB2\u3092\u5857\u308B",[17]),jy(!!e),Bn("\u4F59\u5206\u306A\u7C89\u3092\u6255\u3046","\u6839\u5143\u304B\u3089\u5148\u3078\u3001\u4F59\u3063\u305F\u7C89\u3092\u6255\u3044\u307E\u3059\u3002",[17],[2],"dust"),Fi("\u786C\u5316\u4FC3\u9032\u5264",[17]),Hs("\u6750\u6599\u306E\u786C\u5316","\u6307\u5B9A\u3069\u304A\u308A\u786C\u5316\u3057\u305F\u3089\u4ED5\u4E0A\u3052\u3078\u9032\u307F\u307E\u3059\u3002",[17]),Fi("\u4ED5\u4E0A\u3052\u306E\u5C02\u7528\u6DB2",[17],"top"),Hs("\u4ED5\u4E0A\u3052\u3092\u4E7E\u304B\u3059","\u88FD\u54C1\u6307\u5B9A\u306E\u5DE5\u7A0B\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",[17])),r.push(Qy())}return r.push(En("\u4ED5\u4E0A\u3052\u3068\u6B21\u56DE\u306E\u78BA\u8A8D","\u9055\u548C\u611F\u3084\u5F15\u3063\u639B\u304B\u308A\u3092\u78BA\u8A8D\u3002\u4F7F\u7528\u3057\u305F\u6750\u6599\u3068\u3001\u6B21\u306B\u5916\u3059\u65B9\u6CD5\u3092\u898B\u76F4\u3057\u307E\u3059\u3002",[91],[3,13])),r}var lc=i=>({...i,natural:i.natural?{...i.natural}:void 0}),rs=i=>i.cap?i:i.natural??={cap:!0,naturalBase:!0,E:.6,j:2,col:0,art:0};function Ka(i,e){if(e.blocked)return!1;switch(i.type){case"inspect":return i.v.every(t=>e.seen.includes(t));case"fit":return Math.abs(e.tilt)<=2&&Math.abs(e.width-100)<=2;case"seat":return e.seat===100;case"rub":return e.cover>=i.minimum;case"paint":case"art":case"french":case"file":return e.changed;default:return!!e.done}}function fp(i,e,t,n,s){let r=iv(i,e,t),a=i>=16?lc(n):{...n,cap:!1,natural:{cap:!0,naturalBase:!0,E:.6,j:2,col:0,art:0}};return{c:i,v:e,art:t,draft:a,steps:r,target:s,index:0,previous:[],form:null}}function Ja(i){let e=i;e.steps[e.index].type==="fit"&&!e.draft.cap&&(e.draft={...e.draft,cap:!0,layer:null,col:0,art:0,finish:0,rise:0,file:null});let n=rs(e.draft);e.startForm=e.form,e.u={done:!1,seen:[],blocked:!1,cover:0,changed:!1,width:106,tilt:8,seat:0,peak:n.peak??48,rise:n.rise??24,length:e.draft.E,shape:e.draft.j,round:n.round??0},e.start=lc(e.draft)}function dp(i){let e=i.steps[i.index];return Ka(e,i.u)?i.index===i.steps.length-1?"finish":(i.previous.push({draft:i.start,form:i.startForm,index:i.index}),i.previous.length>3&&i.previous.shift(),e.type==="fit"&&(i.form=e.kind),(e.type==="release"||e.type==="seat"&&i.form!=="upper")&&(i.form=null),e.effect==="off"&&(i.draft={...i.draft,cap:!1,natural:null,layer:null,file:null,rise:0,art:0,finish:0}),i.index++,Ja(i),"next"):"incomplete"}function pp(i){let e=i.previous.pop();return e?(Object.assign(i,e),Ja(i),!0):!1}var mp={2:[3],9:[8],19:[20],35:[34],40:[36,37],39:[38],11:[57],60:[61],62:[66,67],48:[73],89:[88]};function Qn(i=512,e=896){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function cc(i,e,t,n=3){let s=360,r=()=>(s=s*16807%2147483647)/2147483647;for(let a=0;a<e;a++)i.fillStyle=t[a%t.length],i.beginPath(),i.arc(r()*512,r()*896,.6+n*r(),0,7),i.fill()}function sv(i,e){let t=Qn(128,224),n=t.getContext("2d");return n.scale(.25,.25),n.fillStyle="#fff",i==="patch"||i==="patchPowder"?n.fillRect(80,365,352,132):i==="seam"?n.fillRect(0,e-60,512,95):i==="extend"?n.fillRect(0,0,512,e):i==="tipPowder"?(n.beginPath(),n.moveTo(0,0),n.lineTo(0,205),n.quadraticCurveTo(256,6,512,205),n.lineTo(512,0),n.fill()):n.fillRect(0,0,512,896),t}function rv(i){let e=i.createLinearGradient(0,0,0,896);["#ffede2","#de9895","#eaa6a1","#e49a9a","#f7c7c0"].forEach((t,n)=>e.addColorStop([0,.1,.43,.82,1][n],t)),i.fillStyle=e,i.fillRect(0,0,512,896)}function xp(i,e){let t=e.getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,32,56),t.drawImage(i,0,0,32,56);let n=t.getImageData(0,0,32,56).data,s=0;for(let r=3;r<n.length;r+=4)s+=n[r];return s}var gp={dust:85,wipe:90,oil:95,base:80,top:82,matte:82,thin:71,fill:69,patch:54,patchPowder:54,powder:100,tipPowder:68,extend:72,off:82,seam:53};function _p(i,e,t,n,s){let r=i,a=Qn(),o=Qn(),l=a.getContext("2d"),c=o.getContext("2d"),u=Qn(32,56),h=Math.min(760,Math.round(896*(t.E+1.55)/(n.L+t.E))),f=sv(r,h),d=xp(f,u),x=Qn(128,224),_=Qn(),m=Qn(),p=x.getContext("2d"),E=_.getContext("2d"),b=m.getContext("2d");if(l.drawImage(e,0,0),c.drawImage(e,0,0),r==="dust")cc(l,670,["#fff8ebac","#fffbe4d4","#77485882"],4);else if(r==="patch"||r==="patchPowder")if(l.strokeStyle="#97465d",l.lineWidth=5,l.beginPath(),l.moveTo(87,420),l.lineTo(201,447),l.lineTo(262,420),l.lineTo(356,451),l.lineTo(431,437),l.stroke(),c.fillStyle="#f8decc77",c.fillRect(0,0,512,896),r==="patch"){c.strokeStyle="#fff8e55f",c.lineWidth=2;for(let R=-200;R<700;R+=10)c.beginPath(),c.moveTo(R,365),c.lineTo(R+132,497),c.moveTo(R,365),c.lineTo(R-132,497),c.stroke()}else cc(c,2200,["#fffbef75","#99696452"]);else if(r==="off"||r==="fill"||r==="thin")rv(c),r!=="off"&&(c.globalAlpha=r==="thin"?.45:.12,c.drawImage(a,0,0),c.globalAlpha=1,cc(c,2e3,["#fffde94f","#ae80644d"],1.3));else if(r==="seam")l.fillStyle="#f1cacc",l.fillRect(0,0,512,h),l.fillStyle="#935f6377",l.fillRect(0,h-8,512,9);else if(r==="extend"){l.fillStyle="#e0b378",l.fillRect(0,0,512,h),l.fillStyle="#875d3f";for(let R=0;R<512;R+=32)l.fillRect(R,0,R===256?4:1.5,h);for(let R=h;R>=0;R-=40)l.fillRect(0,R,512,2);c.fillStyle="#ffebdfb8",c.fillRect(0,0,512,h)}else r==="powder"||r==="tipPowder"?(c.fillStyle=r==="tipPowder"?"#fff8ef":s,c.fillRect(0,0,512,896),cc(c,16e3,["#fffae75f","#fff8ed61","#37172d21"],2)):(c.fillStyle=r==="oil"?"#ffdcab30":r==="base"?"#fff4e72a":"#ffffff09",c.fillRect(0,0,512,896));l.save(),l.globalAlpha=.19,l.drawImage(f,0,0,512,896),l.restore();function S(R=!1){return b.drawImage(a,0,0),E.clearRect(0,0,512,896),E.drawImage(o,0,0),E.globalCompositeOperation="destination-in",E.drawImage(R?f:x,0,0,512,896),E.globalCompositeOperation="source-over",b.drawImage(_,0,0),m}function w(R,D,g=R,y=D){p.save(),p.scale(.25,.25),p.lineCap="round",p.lineWidth=gp[r]*2,p.strokeStyle="#fff",p.beginPath(),p.moveTo(g,y),p.lineTo(R+.01,D+.01),p.stroke(),p.restore(),p.save(),p.globalCompositeOperation="destination-in",p.drawImage(f,0,0),p.restore()}function M(){let R=Qn(),D=R.getContext("2d");if(D.drawImage(o,0,0),["patch","patchPowder","seam","tipPowder","extend"].includes(r)&&(D.clearRect(0,0,512,896),D.drawImage(a,0,0),S(!0),D.drawImage(_,0,0)),t.layer?.heightMap){let g=t.layer.heightMap;R.heightMap=["thin","fill"].includes(r)?g.map(y=>Math.round(y*(r==="thin"?.5:.18))):g}return R}return{paint:S,line:w,finish:M,full(){p.drawImage(f,0,0)},save(){let R=Qn(128,224);return R.getContext("2d").drawImage(x,0,0),R},undo(R){p.clearRect(0,0,512,896),p.drawImage(R,0,0)},coverage:()=>Math.min(100,Math.round(100*xp(x,u)/d)),radius:gp[r]}}function av(i){return 171-322*i*(1-i)}function yp(i){for(let e=0;e<448;e++)for(let t=0;t<256;t++)2*e>av(t/255)&&(i[e*256+t]=0)}function vp(i,e,t){if(!(!t.rise&&!t.round))for(let n=0;n<i.length;n++){let[s,r]=e[n],a=1-r,o=Math.abs(2*s-1);if(t.round&&(i[n][1]-=t.round*.01*a**6*(.38+.62*o**2)),n>=i.length/2||!t.rise)continue;let l=t.peak/100,c=a<l?a/l:(1-a)/(1-l);i[n][2]+=t.rise*.01*(1-o**2)**1.5*(c*c*(3-2*c))}}function bp(i,e,t,n,s){let r=i.getContext("2d");if(r.save(),e===27||e===28){let a=(t/512-.5)*Math.PI*.8;r.translate(256,n),r.rotate(a),r.fillStyle=s+"46",r.fillRect(-1500,-1500,3e3,3e3);for(let o=-115;o<=115;o+=2)r.beginPath(),r.moveTo(-900,o+(e===28?560:0)),r.quadraticCurveTo(0,o-(e===28?560:0),900,o+(e===28?560:0)),r.strokeStyle="rgba(255,243,214,"+.85*Math.exp(-(o*o)/1820)+")",r.lineWidth=2.5,r.stroke()}else if(e===30||e===31){let a=r.createLinearGradient(t-330,n-120,t+330,n+120);(e===30?["#715661","#ffe1cf","#956645","#fff9e5","#775548"]:["#6bc9d5","#febaea","#ffffbf","#afa7fc","#52e8d1"]).forEach((o,l)=>a.addColorStop(l/4,o)),r.fillStyle=a,r.globalAlpha=e===30?.91:.6,r.fillRect(0,0,512,896)}r.restore()}var ja=i=>document.getElementById(i),hc=ja("serviceDlg"),Cn=ja("svcBody");function ue(i,e="",t=Cn,n=""){let s=document.createElement(i);return s.textContent=e,s.className=n,t.append(s),s}function en(i,e,t=Cn,n=""){let s=ue("button",i,t,n);return s.onclick=e,s}function $a(i,e,t,n=Cn,s=0){let r=ue("label",i,n),a=ue("select","",r);return e.forEach((o,l)=>a.add(new Option(o,l))),a.selectedIndex=s,a.onchange=()=>t(a.selectedIndex),a}function Vr(i){Cn.replaceChildren(),ja("svcHeading").textContent=i,hc.open||hc.showModal(),hc.scrollTop=0,ja("svcClose").focus({preventScroll:!0})}function as(){hc.close()}ja("svcClose").onclick=as;function Mp(i,e,t,n){let s=()=>{Vr("\u65BD\u8853\u30B3\u30FC\u30B9"),ue("p",Oi(i)+"\u306B\u65BD\u8853\u3057\u307E\u3059\u3002\u9014\u4E2D\u3067\u4E2D\u6B62\u3059\u308B\u3068\u3001\u958B\u59CB\u524D\u306E\u72B6\u614B\u306B\u623B\u308A\u307E\u3059\u3002");for(let[a,o]of cp){ue("h3",a);let l=ue("div","",Cn,"choices");for(let c of o)en(Kt[c][0],()=>r(c),l)}ue("small","\u53D7\u4ED8\u30FB\u885B\u751F\u30FB\u4ED5\u4E0A\u3052\u78BA\u8A8D\u306F\u5404\u30B3\u30FC\u30B9\u5171\u901A\u3067\u3059\u3002\u7DF4\u7FD2\u306E\u8A18\u9332\u306F\u3053\u306E\u753B\u9762\u3092\u958B\u3044\u3066\u3044\u308B\u9593\u3060\u3051\u6B8B\u308A\u307E\u3059\u3002")};function r(a){if(Vr(Kt[a][0]),en("\u30B3\u30FC\u30B9\u4E00\u89A7",s),a===18){ue("h3","\u8DB3\u306E\u65BD\u8853\u624B\u9806"),ue("p","\u8DB3\u306E\u6A21\u578B\u306F\u306A\u3044\u305F\u3081\u3001\u3053\u3053\u3067\u306F\u624B\u9806\u3092\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002");for(let[h,f]of[[1,"\u53D7\u4ED8"],[2,"\u885B\u751F"],[18,"\u8DB3\u306E\u30B1\u30A2\u3068\u5F69\u8272"],[19,"\u4ED5\u4E0A\u3052"]])ue("h3",f),ue("p",Kt[h][2]),ue("p",Kt[h][3]),ue("small",Kt[h][4]);qh(90);return}if(ue("h3",Oi(i)+"\u3000"+Kt[a][1]),ue("p",Kt[a][2]),ue("small",Kt[a][4]),a>=16&&!t){ue("p","\u6750\u6599\u306E\u4ED8\u3044\u3066\u3044\u308B\u6307\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002\u81EA\u722A\u3078\u306E\u65BD\u8853\u304C\u7D42\u308F\u3063\u305F\u5F8C\u3082\u9078\u3079\u307E\u3059\u3002",Cn,"issue");return}let o=0,l=1,c=null;if(a===7){let h=lp.filter(d=>d!==i&&!n(d));if(!h.length){ue("p","\u5225\u306E\u6307\u3067\u9032\u884C\u4E2D\u306E\u65BD\u8853\u3092\u7D42\u3048\u3066\u304F\u3060\u3055\u3044\u3002");return}c=h.find(d=>d[0]!==i[0]&&d[1]===i[1])||h[0],$a("\u3082\u30461\u672C\u306E\u6307",h.map(Oi),d=>c=h[d],Cn,h.indexOf(c)),$a("\u30A2\u30FC\u30C8\u306E\u624B\u9806",pn.slice(1).map(d=>d[0]+" \uFF0F "+d[1]),d=>{l=d+1,f.textContent=pn[l][2]},Cn,18),l=19;let f=ue("small",pn[l][2]);ue("p","\u3053\u306E2\u672C\u3092\u9806\u756A\u306B\u4ED5\u4E0A\u3052\u307E\u3059\u30021\u672C\u3054\u3068\u306B\u78BA\u5B9A\u3057\u3001\u4ED6\u306E8\u672C\u306F\u5909\u66F4\u3057\u307E\u305B\u3093\u3002")}if(ss[a]){let h=a===17||a===16,f=ss[a];h&&(f=["\u6750\u6599\u3092\u9078\u629E\uFF08\u4E0D\u660E\u306A\u3089\u4E2D\u6B62\uFF09",...f],o=-1),$a(hp[a],f,d=>{o=d-Number(h),u.disabled=o<0})}ue("p",a<16?"\u65B0\u3057\u3044\u81EA\u722A\u304B\u3089\u7DF4\u7FD2\u3057\u307E\u3059\u3002\u78BA\u5B9A\u3059\u308B\u3068\u5BFE\u8C61\u306E\u6307\u306E\u4ED5\u4E0A\u304C\u308A\u304C\u7F6E\u304D\u63DB\u308F\u308A\u307E\u3059\u3002":"\u9078\u3093\u3060\u6307\u306E\u73FE\u5728\u306E\u4ED5\u4E0A\u304C\u308A\u3092\u4F7F\u3044\u307E\u3059\u3002\u6750\u6599\u306E\u7A2E\u985E\u306F\u81EA\u52D5\u5224\u5B9A\u3055\u308C\u307E\u305B\u3093\u3002");let u=en("\u3053\u306E\u5185\u5BB9\u3067\u59CB\u3081\u308B",()=>{o<0||(as(),e(a,o,l,c))},Cn,"primary svgo");u.disabled=o<0,ue("small","\u6A21\u578B\u306B\u3088\u308B\u7DF4\u7FD2\u3067\u3059\u3002\u5B9F\u7269\u306E\u7167\u5C04\u3084\u4E7E\u71E5\u306E\u6642\u9593\u3001\u9664\u53BB\u306E\u6761\u4EF6\u306F\u4F7F\u7528\u88FD\u54C1\u306E\u6307\u793A\u306B\u5F93\u3063\u3066\u304F\u3060\u3055\u3044\u3002")}s()}function qh(i,e=Cn){let[t,n,s,r]=mi[i];ue("h3","P"+("0"+i).slice(-2)+"\u3000"+t,e),ue("small",n,e),ue("p",s,e),ue("p",r,e,"issue")}function Sp(i,e){Vr("\u9053\u5177\u3068\u624B\u9806");let t=i.index<2?i.index+1:i.index===i.steps.length-1?19:i.c,n=Kt[t];ue("h3",n[0]),ue("p",n[2]),ue("p",n[3]),ue("small",n[4]),e.art&&(ue("h3",pn[e.art][1]),pn[e.art].slice(2).forEach(o=>ue("p",o))),e.p.forEach(o=>qh(o));let s=e.p.flatMap(o=>mp[o]||[]);if(s.length){let o=ue("details");ue("summary","\u95A2\u9023\u3059\u308B\u5225\u306E\u624B\u9806\u3092\u898B\u308B",o),ue("small","\u6BD4\u8F03\u7528\u306E\u624B\u9806\u3067\u3059\u3002\u4ECA\u56DE\u306E\u5DE5\u7A0B\u306B\u306F\u542B\u3081\u307E\u305B\u3093\u3002",o),s.forEach(l=>qh(l,o))}let r=ue("details");ue("summary","\u30B3\u30FC\u30B9\u306E\u5168\u5DE5\u7A0B",r);let a=ue("ol","",r);i.steps.forEach((o,l)=>ue("li",o.title+(i.index===l?"\uFF08\u73FE\u5728\uFF09":""),a)),ue("small","Nail Atlas \u7B2C2\u7248\u306B\u57FA\u3065\u304F\u6A21\u578B\u3067\u3059\u3002\u6750\u6599\u306E\u539A\u307F\u3084\u9032\u6357\u8868\u793A\u306F\u76EE\u5B89\u3067\u3059\u3002")}function Tp(i,e,t,n){Vr("\u56F0\u3063\u305F\u3068\u304D"),ue("small","\u8A72\u5F53\u3059\u308B\u5834\u9762\u3092\u9078\u3076\u3068\u5BFE\u5FDC\u3092\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002\u7570\u5E38\u304C\u3042\u308B\u5834\u5408\u306F\u4E2D\u6B62\u3057\u3066\u304F\u3060\u3055\u3044\u3002");let s=[...new Set([...e.risk,3,...is.slice(1).map((r,a)=>a+1)])];for(let[r,a]of s.entries()){r===new Set([...e.risk,3]).size&&ue("h3","\u305D\u306E\u4ED6\u306E\u5834\u9762");let o=ue("details");ue("summary",is[a][1],o),ue("p",is[a][2],o),ue("p",is[a][3],o,"issue"),en([3,7,8].includes(a)?"\u65BD\u8853\u3092\u4E2D\u6B62\u3057\u3066\u5143\u306B\u623B\u3059":"\u3053\u306E\u72B6\u614B\u3067\u4F5C\u696D\u3092\u4FDD\u7559",()=>{as(),[3,7,8].includes(a)?n():t(a)},o,"primary")}}function wp(i){Vr("\u65BD\u8853\u3092\u4E2D\u6B62\u3057\u307E\u3059\u304B\uFF1F"),ue("p","\u3053\u306E\u6307\u3067\u9032\u3081\u305F\u5DE5\u7A0B\u3092\u7834\u68C4\u3057\u3001\u958B\u59CB\u524D\u306B\u623B\u3057\u307E\u3059\u3002\u307B\u304B\u306E\u6307\u306E\u78BA\u5B9A\u6E08\u307F\u306E\u65BD\u8853\u306F\u6B8B\u308A\u307E\u3059\u3002"),en("\u65BD\u8853\u3092\u7D9A\u3051\u308B",as),en("\u4E2D\u6B62\u3057\u3066\u5143\u306B\u623B\u3059",()=>{as(),i()},Cn,"primary svgo")}function Ap(i,e,t,n){Vr(Oi(i)+"\u306E\u65BD\u8853\u304C\u5B8C\u4E86"),ue("h3",Kt[e.c][0]+(ss[e.c]?" \uFF0F "+ss[e.c][e.v]:"")),e.c===7&&ue("p",pn[e.art][1]),ue("p",Kt[e.c][3]),ue("small",Kt[19][4]),e.target?en(Oi(e.target)+"\u306E\u65BD\u8853\u3078",()=>{as(),t()},Cn,"primary svgo"):en("\u624B\u5168\u4F53\u3067\u78BA\u8A8D\u3059\u308B",()=>{as(),n()},Cn,"primary svgo"),en("\u81EA\u7531\u65BD\u8853\u306B\u623B\u308B",as)}var Ws=["\u30B9\u30AF\u30A8\u30A2","\u30B9\u30AF\u30A8\u30A2\u30AA\u30D5","\u30E9\u30A6\u30F3\u30C9","\u30AA\u30FC\u30D0\u30EB","\u30DD\u30A4\u30F3\u30C8","\u30A2\u30FC\u30E2\u30F3\u30C9","\u30B9\u30C6\u30A3\u30EC\u30C3\u30C8","\u30B3\u30D5\u30A3\u30F3","\u30EA\u30C3\u30D7\u30B9\u30C6\u30A3\u30C3\u30AF","\u30D5\u30EC\u30A2"];var Hr=["\u89AA\u6307","\u4EBA\u5DEE\u3057\u6307","\u4E2D\u6307","\u85AC\u6307","\u5C0F\u6307"],Yh=i=>Math.max(0,Math.min(1,i)),Gr=i=>(i=Yh(i),i*i*(3-2*i));function Ep(i,e,t,n,s){let r=Math.abs(e),a=Math.max(0,1-e*e),o=Math.min(s+.1,n*.54);return t+s-[.035*r**12,.23*o*(1-Math.sqrt(Math.max(0,1-e**10))),.72*o*(1-Math.sqrt(a)),.79*o*(1-Math.sqrt(a)),.46*o*r**1.42,.68*o*(1-Math.sqrt(a)),.28*o*r,.04*r**8,o*.46*(1-e),.16*o*(1-Math.sqrt(Math.max(0,1-e**8)))][i]}function Bi(i,e,t,n,s,r=!0){let{L:a,W:o,R:l}=i,c=(1-Math.sqrt(Math.max(0,1-n*n)))*o*.24+(r?.16:0),u=r?Ep(e,n,a,o,t):a+t-o*.235*(1-Math.sqrt(Math.max(0,1-n*n))),h=c+(u-c)*s,f=Yh((h-a+.9)/(t+.9)),d=Yh((h-a+1.3)/(Ep(e,0,a,o,t)-a+1.3)),x=1-[0,0,0,.23*d**1.3,.75*d**1.31,.57*d**1.45,.965*d**1.13,.47*f**1.16,0,-.29*f**1.17][e],_=o*.5*(r?x:1-.1*Gr((h-a+4)/4))*(1-.066*(1-Gr(h/(.46*a))))*(r?1.02:1),m=n*_,p=Math.sqrt(Math.max(.02,l*l-m*m))-l-.009*(h-.52*a)**2+(r?.56:0);return[m,h,p]}function Zh(i,e=2,t=.6,n=!0){let a=[],o=[],l=[],c=[],u=n?.46:.41;for(let d=0;d<2;d++)for(let x=0;x<=54;x++)for(let _=0;_<=48;_++){let m=Math.sin((_/48-.5)*Math.PI),p=x/54,[E,b,S]=Bi(i,e,t,m,p,n),w=Gr(Math.min((1-Math.abs(m))*13,p*23,(1-p)*24)),M=u*(.54+.46*Gr(p*6))+.21*Math.sin(Math.PI*p)*(1-m*m)-.084*(1-w);S+=d?.032*(1-w):M,a.push([E,b,S]),o.push([m*.5+.5,1-p]);let R=Gr((b-i.L+.82+m*m*1.95)*4),D=Gr((.12-p-.19*m*m)*25);c.push(n?[.5,.069,.107]:[.845+.1*R+.043*D,.41+.37*R+.13*D,.397+.287*R+.095*D]);let g=a.length-1;if(x&&_){let y=g-1,A=g-48-1,I=A-1;l.push(...d?[[I,g,A],[I,y,g]]:[[I,A,g],[I,g,y]])}}let h=[];for(let d=0;d<48;d++)h.push(d);for(let d=0;d<54;d++)h.push(d*49+48);for(let d=48;d>0;d--)h.push(2646+d);for(let d=54;d>0;d--)h.push(d*49);let f=2695;for(let d=0;d<h.length;d++){let x=h[d],_=h[(d+1)%h.length];l.push([x,x+f,_+f],[x,_+f,_])}return{v:a,uv:o,f:l,c}}var Re=i=>document.getElementById(i),kn=new Map,uc=i=>["paint","french","art","file"].includes(i?.type),Cp=null;function Qa(i){Re("stage").classList.remove("activeLight","drying"),clearTimeout(Cp),i&&(Re("stage").classList.add(i.type==="light"?"activeLight":"drying"),Cp=setTimeout(()=>Qa(null),680))}function ov(i,e,t){let n=new Ht,s=(a,o=1)=>new rn({color:a,roughness:.48,transparent:o<1,opacity:o,side:dn}),r=e.E+3;if(t){let a=[],o=[];for(let u=0;u<=18;u++)for(let h=0;h<=18;h++){let f=i.W*.55*(h/9-1),d=(i.L+e.E)*(u/18),x=Math.sqrt(Math.max(0,i.R**2-f*f))-i.R-.009*(d-.52*i.L)**2+1.48;a.push(f,d,x);let _=u*19+h;u*h&&o.push(_-20,_-19,_,_-20,_,_-1)}let l=new Pt;l.setAttribute("position",new ot(a,3)),l.setIndex(o),l.computeVertexNormals();let c=new at(l,s("#b4e5f4",.34));n.add(c)}else{let o=function(l,c,u,h,f,d=0){let x=new at(new Un(u,h,.085),s(f));x.position.set(l,c,d),n.add(x)},a=i.W+4;o(0,r/2,a,r,"#dbac6f");for(let l=-Math.floor(a/2);l<=Math.floor(a/2);l++)o(l,r/2,l===0?.16:.046,r,"#805434",.05);for(let l=1;l<r;l++)o(0,l,a,.052,"#74492b",.05);n.position.set(0,(i.L-.6)*.001,-.0014),n.rotation.x=-.15}return n.scale.setScalar(.001),n.traverse(a=>a.userData.moving=!0),n}function Rp(i){let e=()=>i.key(),t=()=>i.mode()===3?kn.get(e()):null,n=()=>{let g=t();return g?.steps[g.index]},s=null,r=!1,a=0;function o(){cancelAnimationFrame(a),a=0,Qa(null),s=null,Re("practice").hidden=i.mode()!==3,Re("coursePanel").hidden=!0,Re("chooseService").hidden=!1,Re("studio").hidden=i.mode()!==3;for(let g of[Re("clearArt"),Re("coat"),Re("file"),Re("see"),Re("scope"),Re("tools"),Re("ink"),Re("studio").querySelector(":scope > .small")])g.hidden=!1;Re("practice").classList.remove("gesture"),i.protectLayer(!1)}function l(){i.remount(),p()}function c(g=!0){i.show(g),document.querySelector("aside").scrollTop=0}function u(g,y,A,I,N=e()){let k=i.stored(N),G=fp(g,y,A,k,I);return Ja(G),kn.set(N,G),G}function h(){let g=[...kn.entries()].find(([A,I])=>I.target===e());if(g){i.note(Oi(g[0])+"\u3092\u5148\u306B\u4ED5\u4E0A\u3052\u3066\u304F\u3060\u3055\u3044");return}let y=i.stored(e());Mp(e(),(A,I,N,k)=>{u(A,I,N,k),i.beginMode()},!!(y.cap||y.natural?.layer),A=>kn.has(A)||[...kn.values()].some(I=>I.target===A))}Re("chooseService").onclick=h,Re("fromDemo").onclick=()=>{kn.has(e())?i.beginMode():h()};function f(){kn.delete(e()),c(),i.note("\u958B\u59CB\u524D\u306B\u623B\u3057\u307E\u3057\u305F")}function d(){let g=t();g.draft=lc(g.start),g.form=g.startForm,Ja(g),c()}Re("cancelCourse").onclick=()=>wp(f),Re("retryJob").onclick=d,Re("prevJob").onclick=()=>{let g=t();!g.u.blocked&&pp(g)&&c()},Re("jobInfo").onclick=()=>Sp(t(),n()),Re("jobIssues").onclick=()=>Tp(t(),n(),g=>{let y=t();y.u.blocked=g,Qa(null),m()},f);function x(){let g=t(),y=n();if(!g||r||!Ka(y,g.u)||i.busy())return;if(y.type==="rub"){let I=rs(g.draft);I.layer=s.finish(),(y.effect==="top"||y.effect==="oil")&&(I.finish=0),y.effect==="matte"&&(I.finish=1),y.effect==="fill"&&(I.finish=0,I.art=0,I.rise=10,I.peak=65),y.effect==="thin"&&(I.rise=(I.rise||0)*.5)}let A=dp(g);if(r=!0,setTimeout(()=>{r=!1,_()},250),A==="finish"){let I=e();g.draft.lastService={name:Kt[g.c][0],material:ss[g.c]?.[g.v]||"",art:g.c===7?pn[g.art][1]:""},g.c<16&&g.draft.cap&&(g.draft.natural=null),i.commit(g.draft),kn.delete(I),g.target&&!kn.has(g.target)&&u(7,0,g.art,null,g.target),c(),Ap(I,g,()=>i.move(g.target),i.hand);return}(y.type==="light"||y.type==="wait")&&Qa(null),c()}Re("nextJob").onclick=x;function _(){let g=t(),y=n();if(!g||!y)return;let A=g.u;if(Re("nextJob").disabled=r||!Ka(y,A),Re("prevJob").disabled=A.blocked||!g.previous.length,Re("retryJob").disabled=!!A.blocked,A.blocked)return;let I=Re("jobStatus");if(I){if(y.type==="fit"&&(I.textContent=Ka(y,A)?"\u5E45\u3068\u50BE\u304D\u304C\u5408\u3044\u307E\u3057\u305F\u3002":"\u5E45\u3092100%\u4ED8\u8FD1\u3001\u50BE\u304D\u30920\xB0\u4ED8\u8FD1\u306B\u8ABF\u6574\u3057\u307E\u3059\u3002"),y.type==="inspect"&&(I.textContent=y.v.map(N=>["\u6B63\u9762","\u5074\u9762","\u5148\u7AEF","\u88CF\u5074"][N]+(A.seen.includes(N)?" \u2713":" \u672A\u78BA\u8A8D")).join("\u3000")),y.type==="rub"&&(Re("completePass").disabled=A.cover<55||A.cover>=100,Re("completePass").textContent=A.cover<55?"55%\u304B\u3089\u6B8B\u308A\u3092\u4ED5\u4E0A\u3052\u3089\u308C\u307E\u3059":A.cover>=100?"\u5168\u9762\u3092\u4ED5\u4E0A\u3052\u307E\u3057\u305F":"\u6B8B\u308A\u3092\u4ED5\u4E0A\u3052\u308B"),y.type==="rub"&&(I.textContent="\u4F5C\u696D\u7BC4\u56F2 "+A.cover+"%\u3000\u76EE\u6A19 "+y.minimum+"%"+(A.cover>=y.minimum&&A.cover<100?"\u3000\u6B8B\u308A\u306F\u6B21\u306E\u5DE5\u7A0B\u3067\u4ED5\u4E0A\u3052\u307E\u3059\u3002":"")),y.type==="paint"){I.textContent="\u5857\u3063\u305F\u7BC4\u56F2 "+(A.painted||0)+"%\u3000\u76EE\u6A19 70%\uFF08\u5168\u9762\u5857\u308A\u3082\u53EF\uFF09";return}uc(y)&&(I.textContent=A.changed?"\u64CD\u4F5C\u3092\u53CD\u6620\u3057\u307E\u3057\u305F\u3002\u78BA\u8A8D\u3057\u3066\u9032\u3081\u307E\u3059\u3002":y.type==="file"?"\u5148\u7AEF\u3092\u6A2A\u306B\u306A\u305E\u3063\u3066\u524A\u308A\u307E\u3059\u3002":"\u6A21\u578B\u306E\u8868\u9762\u306B\u63CF\u304F\u3068\u6B21\u3078\u9032\u3081\u307E\u3059\u3002")}}function m(){let g=t(),y=n(),A=g.u,I=Re("jobControls");I.replaceChildren();let N=rs(g.draft),k=uc(y)&&!A.blocked;if(Re("studio").hidden=!k,i.protectLayer(k),Re("practice").classList.toggle("gesture",k),Re("coat").hidden=y.type!=="paint",Re("file").hidden=y.type!=="file",Re("tools").hidden=Re("ink").hidden=y.type==="file",Re("clearArt").hidden=Re("see").hidden=Re("scope").hidden=!0,Re("studio").querySelector(":scope > .small").hidden=!0,Re("courseName").textContent=Oi(e())+"\u3000"+Kt[g.c][0]+(g.c===7?g.target?" 1/2":" 2/2":""),Re("courseProgress").max=g.steps.length,Re("courseProgress").value=g.index+1,Re("jobCount").textContent=g.index+1+" / "+g.steps.length,Re("jobTitle").textContent=y.title,Re("jobHelp").textContent=y.help,Re("nextJob").textContent=g.index===g.steps.length-1?"\u78BA\u5B9A\u3059\u308B":"\u6B21\u306E\u5DE5\u7A0B",Re("serviceAlert").textContent="",A.blocked){ue("p",is[A.blocked][1]+"\u3002"+is[A.blocked][3],I,"issue"),en("\u89E3\u6D88\u3092\u78BA\u8A8D\u3057\u3066\u5DE5\u7A0B\u3092\u3084\u308A\u76F4\u3059",d,I,"primary"),_();return}function G(Z,U,J,te,pe,Be){let $e=ue("label",Z,I),Ge=ue("input","",$e),et=ue("output",A[U]+pe,$e);Ge.type="range",Ge.min=J,Ge.max=te,Ge.value=A[U],U==="length"&&(Ge.step=".5"),Ge.setAttribute("aria-label",Z);let q=K=>["round","rise"].includes(U)?(K/100).toFixed(2)+" mm":K+pe;et.textContent=q(A[U]),Ge.oninput=()=>{A[U]=+Ge.value,et.textContent=q(Ge.value),A.done=!0,Be(),_()}}function V(Z){let U=ue("div","",I,"svline");Z.forEach(J=>en(["\u6B63\u9762","\u5074\u9762","\u5148\u7AEF","\u88CF\u5074"][J]+"\u3092\u898B\u308B",()=>i.view(J),U))}switch(y.type){case"check":{let Z=ue("label","",I),U=ue("input","",Z);U.type="checkbox",U.checked=A.done,Z.append(g.index===0?"\u7570\u5E38\u306A\u3057\u30FB\u5E0C\u671B\u3068\u4F7F\u7528\u6750\u6599\u3092\u78BA\u8A8D":g.index===1?"\u885B\u751F\u72B6\u614B\u3068\u5668\u5177\u306E\u533A\u5225\u3092\u78BA\u8A8D":"\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u307E\u3057\u305F"),U.onchange=()=>{A.done=U.checked,_()},g.index===0&&en("\u7570\u5E38\u3042\u308A\u30FB\u65BD\u8853\u3092\u4E2D\u6B62",f,I),g.index===1&&en("\u6E05\u6F54\u306A\u5668\u5177\u3068\u6DF7\u5728\u3057\u3066\u3044\u308B",()=>{A.blocked=2,m()},I),g.index===g.steps.length-1&&ue("small",Kt[g.c][3],I);break}case"arch":G("\u539A\u307F","rise",5,60," \xD7 0.01\u339C",()=>{N.rise=A.rise,N.peak=A.peak,l()}),G("\u9802\u70B9\u306E\u4F4D\u7F6E","peak",30,70,"%",()=>{N.rise=A.rise,N.peak=A.peak,l()}),ue("small","\u6839\u5143\u30920%\u3001\u5148\u7AEF\u3092100%\u3068\u3057\u305F\u6A21\u578B\u3067\u3059\u3002\u4F4D\u7F6E\u304B\u539A\u307F\u3092\u52D5\u304B\u3057\u3066\u8ABF\u6574\u3057\u307E\u3059\u3002",I);break;case"shape":G("\u5148\u7AEF\u306E\u8ABF\u6574","round",0,26," \xD7 0.01\u339C",()=>{N.round=A.round,l()}),ue("small","\u5148\u7AEF\u306E\u4E38\u307F\u3092\u30B9\u30E9\u30A4\u30C0\u30FC\u3067\u6574\u3048\u307E\u3059\u3002",I);break;case"fit":$a("\u5F62",Ws,Z=>{N.j=Z,A.shape=Z,l()},I,A.shape),G("\u9577\u3055","length",3,13,"\u339C",()=>{N.E=A.length,l(),i.size()}),G("\u5E45","width",85,115,"%",()=>l()),G("\u50BE\u304D","tilt",-15,15,"\xB0",()=>l());break;case"seat":G("\u5BC6\u7740","seat",0,100,"%",()=>l()),ue("small","\u6A2A\u304B\u3089\u78BA\u8A8D\u3057\u3001100%\u307E\u3067\u4E0B\u308D\u3057\u307E\u3059\u3002",I);break;case"inspect":V(y.v);break;case"light":case"wait":case"release":{let Z=en(y.type==="light"?"\u6A21\u578B\u306B\u7167\u5C04\u3059\u308B":y.type==="release"?"\u578B\u3092\u53D6\u308A\u5916\u3059":"\u7D4C\u904E\u3092\u518D\u73FE\u3059\u308B",()=>{y.type==="release"?(g.form=null,l()):Qa(y),A.done=!0,Z.textContent=y.type==="release"?"\u578B\u3092\u5916\u3057\u307E\u3057\u305F":y.type==="light"?"\u7167\u5C04\u3092\u518D\u73FE\u3057\u307E\u3057\u305F":"\u7D4C\u904E\u3092\u78BA\u8A8D\u3057\u307E\u3057\u305F",Z.disabled=!0,_()},I,"primary");A.done&&(Z.textContent=y.type==="release"?"\u578B\u3092\u5916\u3057\u307E\u3057\u305F":y.type==="light"?"\u7167\u5C04\u3092\u518D\u73FE\u3057\u307E\u3057\u305F":"\u7D4C\u904E\u3092\u78BA\u8A8D\u3057\u307E\u3057\u305F",Z.disabled=!0),y.type!=="release"&&ue("small","\u6A21\u578B\u4E0A\u306E\u6F14\u51FA\u3067\u3059\u3002\u5B9F\u969B\u306E\u6642\u9593\u30FB\u6761\u4EF6\u3068\u306F\u7570\u306A\u308A\u307E\u3059\u3002",I);break}case"rub":if(y.effect==="powder"){let Z=ue("label","\u7C89\u306E\u8272",I),U=ue("input","",Z);U.type="color",U.value=i.ink(),U.oninput=()=>{i.setInk(U.value),A.powder=U.value,A.mask=null,A.cover=0,l(),_()}}break;case"french":{let Z=ue("label","",I),U=ue("input","",Z);U.type="checkbox",U.checked=A.guide!==!1,Z.append("\u5883\u754C\u306E\u88DC\u52A9\u3092\u4F7F\u3046"),U.onchange=()=>A.guide=U.checked;break}case"art":if(ue("small",pn[y.art][4],I),[27,28,30,31].includes(y.art)){let Z=ue("label","",I),U=ue("input","",Z);U.type="checkbox",U.checked=A.special!==!1,Z.append(y.art<30?"\u6307\u3067\u5149\u306E\u5E2F\u3092\u52D5\u304B\u3059":"\u6307\u3067\u53CD\u5C04\u306E\u4F4D\u7F6E\u3092\u8ABF\u6574"),U.onchange=()=>A.special=U.checked}break}y.type==="rub"&&(en("\u6B8B\u308A\u3092\u4ED5\u4E0A\u3052\u308B",()=>{A.cover<55||(s.full(),E(),A.cover=100,A.mask=s.save(),_())},I).id="completePass"),ue("small","",I).id="jobStatus",_()}function p(){let g=t(),y=n();if(!g)return;let A=g.u,I=i.solo(),N=i.spec(),k=rs(g.draft),G=y.kind||g.form;if(G==="half"||y.kind==="half"){let V=I.material.map,Z=V.image.getContext("2d"),U=Math.floor(896*(k.E+1.55)/(N.L+k.E));Z.fillStyle="#edccc1",Z.fillRect(0,0,512,U),Z.fillStyle="#955f6699",Z.fillRect(0,U-6,512,7),V.needsUpdate=!0}if(G==="form"||G==="upper"){let V=ov(N,k,G==="upper");I.add(V),y.type==="fit"&&G==="form"&&(V.rotation.x+=A.tilt*Math.PI/180,V.scale.x*=A.width/100)}y.type==="fit"&&G!=="form"&&(I.scale.x=A.width/100,I.rotation.x=A.tilt*Math.PI/180,I.position.z=.0012),y.type==="seat"&&(I.rotation.x=.32*(1-A.seat/100),I.position.z=8e-4*(1-A.seat/100)),y.type==="rub"&&(s=_p(y.effect,I.material.map.image,k,N,i.ink()),A.mask&&s.undo(A.mask),E())}function E(){let g=i.solo().material.map;g.image.getContext("2d").drawImage(s.paint(),0,0),g.needsUpdate=!0,i.render()}function b(){o();let g=t(),y=n();if(!g)return;Re("coursePanel").hidden=!1,Re("chooseService").hidden=!0;let A=g.u;if(y.type==="file"&&i.tool(6),y.type==="paint"&&i.tool(0,g.ink||"#ba4266"),y.type==="french"&&i.tool(1,g.detailInk||"#fff6ed",76),y.type==="art"){let I=y.art;i.tool([13,20,25,26,36,40,43].includes(I)?2:[8,9,10,11,22,23,24].includes(I)?3:[7,12,29].includes(I)?4:1,g.detailInk||"#fff3e0")}y.type==="rub"&&i.tool(["base","top","matte","extend","patch","powder","tipPowder"].includes(y.effect)?0:3,y.effect==="powder"?A.powder||"#c06978":void 0),["arch","seat"].includes(y.type)&&i.view(1),p(),m()}function S(g){let y=t();n()?.type==="rub"&&(Re("serviceAlert").textContent=g?"\u6B63\u9762\u306B\u623B\u3059\u3068\u4F5C\u696D\u3092\u518D\u958B\u3067\u304D\u307E\u3059\u3002":""),n()?.type==="inspect"&&!y.u.blocked&&!y.u.seen.includes(g)&&(y.u.seen.push(g),_())}function w(){let g=t(),y=n();return g?g.u.blocked?"camera":y.type==="rub"?"rub":y.type==="art"&&g.u.special!==!1&&[27,28,30,31].includes(y.art)?"light":uc(y)?"draw":"camera":"draw"}function M(){let g=t(),y=n();if(!g||!uc(y))return;let A=rs(g.draft),I=rs(g.start);if(g.u.changed=A.file!==I.file||A.layer!==I.layer,y.type==="paint"&&g.u.changed){let G=function(J){return k.clearRect(0,0,24,42),J&&k.drawImage(J,0,0,24,42),k.getImageData(0,0,24,42).data},N=Qn(24,42),k=N.getContext("2d",{willReadFrequently:!0}),V=G(A.layer),Z=G(I.layer),U=0;for(let J=0;J<V.length;J+=4){let te=Math.floor(((J/96|0)+.5)*448/42)*256+Math.floor((J/4%24+.5)*256/24);([0,1,2,3].some(pe=>Math.abs(V[J+pe]-Z[J+pe])>1)||A.layer?.heightMap?.[te]>(I.layer?.heightMap?.[te]||0))&&U++}g.u.painted=Math.round(U/10.08),g.u.changed=g.u.painted>=70}else y.type==="paint"&&(g.u.painted=0);y.type==="paint"&&(g.ink=i.ink()),["art","french"].includes(y.type)&&(g.detailInk=i.ink()),_()}function R(){cancelAnimationFrame(a),a=0,!(!s||!t())&&(E(),t().u.cover=s.coverage(),_())}function D(g,y,A){let I=t();if(g.action==="rub")g.backup||(g.backup=I.u.mask||s.save()),s.line(y,A,g.last?.[0]??y,g.last?.[1]??A),a||(a=requestAnimationFrame(R));else{let N=g.layer.getContext("2d");N.clearRect(0,0,512,896);let k=rs(I.draft).layer;k&&(N.drawImage(k,0,0),g.layer.heightMap=k.heightMap),bp(g.layer,n().art,y,A,i.ink());let G=i.solo().material.map,V=G.image.getContext("2d");V.drawImage(g.base,0,0),V.drawImage(g.layer,0,0),G.needsUpdate=!0,i.render()}g.last=[y,A],g.mark=!0}return{session:t,job:n,enter:b,inspect:S,gesture:w,mark:M,runStroke:D,has:g=>kn.has(g),reset(){kn.clear(),o()},keepPass(){R(),t().u.mask=s.save()},rollback(g){g.action==="rub"&&s&&(g.backup&&s.undo(g.backup),R())},guidedTip:()=>n()?.type==="french"&&t().u.guide!==!1,isLocked:()=>kn.size>0}}function Ip(i,e,t,n,s,r,a,o,l){let c=Math.ceil(Math.abs(t-e)/8)||1,u=!1;for(let h=1;h<=c;h++){let f=e+(t-e)*(h-.5)/c;for(let d=0;d<49;d++){let x=(256+256*Math.sin((d/48-.5)*Math.PI)-f)/Math.max(32,s*1.9);if(Math.abs(x)>=1)continue;let _=Math.min(l*.45,i[d]+n/c*(1-x*x)**2*o*(.3+a)*(.45+.55*Math.sin(r)));_>i[d]+1e-8&&(i[d]=_,u=!0)}}return u}function Pp(i,e,t,n,s){for(let r=0;r<i.length;r++){let a=r%49,o=1-e[r][1],l=r+49*(54-Math.floor(r/49)%55),u=Math.max(0,Math.min(t[a],i[l][1]-n.L-.24))*o**2;i[r][1]-=u,e[r][1]+=u/(n.L+s.E)}}function Lp(i,e,t,n,s,r){let a=Math.cos(e*Math.PI/180),o=Math.max(0,Math.min(160,t)),l=n===22.76?2.372:n===7.5?1.858:n===.735?.64:n*.25,c=l+(n-l)/(1+(o*(1+i)/12)**1.24),u=(.68+.62*i)*(.76+.36*a),h=90*s*Math.exp(-r/48)*(1.32-.73*i)*(.84+.23*a)*(1.34/(1+o/55))*(.76+.24*Math.sqrt(c/10));return{width:u,aspect:.23+.38*a,depth:Math.min(200,h),mu:c}}function Dp(i,e,t){let n=new Float32Array(i.length);for(let s=0;s<t;s++){for(let r=0;r<i.length;r++){let a=r%e,o=i[r];n[r]=o+.2*((a?i[r-1]:o)+(a<e-1?i[r+1]:o)+(i[r-e]??o)+(i[r+e]??o)-4*o)}i.set(n)}}var Np=i=>1-Math.exp(-i/46);function Up(i,e,t,n,s,r,a){for(let l=Math.max(0,Math.floor(t-s));l<=Math.min(447,t+s);l++)for(let c=Math.max(0,Math.floor(e-n));c<=Math.min(255,e+n);c++){let u=(c-e)/n,h=(l-t)/s,f=1-u*u-h*h;if(f<=0)continue;let d=r*Math.min(1,f*4)*(.97-.12*u*u+a*Math.sin(c*1.34));i[l*256+c]=Math.max(i[l*256+c],d)}}function lv(i){let e=i/255,t=.018+.982*(e<=.04045?e/12.92:((e+.055)/1.055)**2.4);return(1-t)**2/(2*t)}function cv(i){let e=Math.max(0,(1/(1+i+Math.sqrt(i*i+2*i))-.018)/.982);return Math.round(255*(e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055))}var fc=i=>i.map(lv);function eo(i,e,t){return i.map((n,s)=>cv(n+(e[s]-n)*t))}function Wr(i,e){let t=(i[0]+e[0])/512;return(2+t)*(i[0]-e[0])**2+4*(i[1]-e[1])**2+(3-t)*(i[2]-e[2])**2}function Fp(i,e){let t=1/0,n;for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++){let l=function(c,u,h,f){let d=0;for(let p=0;p<3;p++){let E=Math.max(0,Math.min(h[p],f[p])-e[p],e[p]-Math.max(h[p],f[p]));d+=(p===1?4:2)*E*E}if(d>=t)return;let x=c+u>>1,_=eo(a,o,x/100),m=Wr(_,e);m<t&&(t=m,n=[s,r,x]),x>c&&l(c,x-1,h,_),x<u&&l(x+1,u,_,f)},a=i[s],o=i[r];if(l(0,100,eo(a,o,0),eo(a,o,1)),!t)return n}return n}function Op(i){let e=[];for(let n=0;n<i.length;n+=4)i[n+3]>=240&&e.push([...i.slice(n,n+3)]);if(!e.length)return null;let t=[0,1,2].map(n=>e.map(s=>s[n]).sort((s,r)=>s-r)[e.length>>1]);return e.sort((n,s)=>Wr(n,t)-Wr(s,t)),{color:e[0],noisy:Wr(e.at(-1),e[0])>3600}}var Je=i=>document.getElementById(i),hv=i=>Math.min(255,Math.max(0,Math.round(i))),Kh=i=>"#"+i.map(e=>hv(e).toString(16).padStart(2,"0")).join(""),Xr=i=>i.match(/../g)&&i.slice(1).match(/../g).map(e=>parseInt(e,16)),to=["#ffffff","#f9ece4","#ebc3ad","#ca9880","#956a54","#624135","#402532","#18121e","#000000","#fcdce3","#d78d91","#a93558"];for(let i of[354,13,32,49,85,142,171,198,220,257,287,326])for(let[e,t]of[[.65,.91],[.52,.78],[.37,.62],[.73,.64],[.85,.49],[.62,.37],[.46,.22]]){let n=s=>{let r=(s+i/30)%12;return 255*(t-e*Math.min(t,1-t)*Math.max(-1,Math.min(r-3,9-r,1)))};to.push(Kh([n(0),n(8),n(4)]))}var uv=to.map(i=>fc(Xr(i)));function fv(i){let[e,t,n]=Fp(uv,Xr(i));return[to[e],to[t],n]}function Bp(i,e){let t=Je("mix");t.onclose=()=>Je("removePhoto").click();let n=0,s,r,a,o,l,c=0;function u(b,S){let w=b.getContext("2d"),M=r,R=a,D=R.j,g=R.E;w.clearRect(0,0,180,220),w.save(),w.translate(90,208);let y=Math.min(12,192/(M.L+g));w.scale(y,-y),w.beginPath();let A=(N,k)=>{let[G,V]=Bi(M,D,g,N,k);w.lineTo(G,V)};for(let N=0;N<=80;N++)A(-1,N/80);for(let N=0;N<=80;N++)A(N/40-1,1);for(let N=80;N>=0;N--)A(1,N/80);for(let N=80;N>=0;N--)A(N/40-1,0);w.closePath(),w.shadowColor="#45132938",w.shadowBlur=8,w.shadowOffsetY=5,w.fillStyle=S,w.fill(),w.shadowColor="transparent";let I=w.createLinearGradient(-M.W*.53,0,M.W*.55,1);["#2b0a2055","#ffffff00","#ffffff25","#ffffff00","#30071726","#370b2755"].forEach((N,k)=>I.addColorStop([0,.13,.3,.5,.86,1][k],N)),w.fillStyle=I,w.fill(),w.clip(),w.fillStyle="#ffffff96",w.beginPath(),w.ellipse(-M.W*.27,(M.L+g)*.54,.26,(M.L+g)*.27,-.045,0,Math.PI*2),w.fill(),w.restore()}let h=Je("aMix"),f=Je("bMix"),d=Je("ratio");function x(){o=Kh(eo(fc(Xr(h.value)),fc(Xr(f.value)),d.value/100)),Je("recipe").textContent=h.value+" \xD7 "+(100-d.value)+"%  \uFF0B  "+f.value+" \xD7 "+d.value+"%",Je("diff").textContent="\u76EE\u6A19\u3068\u306E\u8272\u5DEE\uFF08\u76EE\u5B89\uFF09 "+(Math.sqrt(Wr(Xr(o),Xr(l)))/3).toFixed(1)+" / 255",Je("newHex").textContent=o,u(Je("after"),o),Je("pickA").classList.toggle("on",!n),Je("pickB").classList.toggle("on",!!n);for(let b of Je("tray").children)b.classList.toggle("chosen",b.title===(n?f:h).value)}function _(b){l=b,Je("target").value=b,Je("code").value=b,Je("exact").textContent="\u305D\u306E\u307E\u307E\u4F7F\u3046",Je("code").setCustomValidity("")}function m(){[h.value,f.value,d.value]=fv(l),x()}for(let b of to){let S=document.createElement("button");S.style.background=S.title=b,S.setAttribute("aria-label",b),S.onclick=()=>{(n?f:h).value=b,x()},Je("tray").append(S)}Je("pickA").onclick=()=>{n=0,x()},Je("pickB").onclick=()=>{n=1,x()};for(let b of[h,f,d])b.oninput=x;Je("target").oninput=b=>{_(b.target.value),m()},Je("code").oninput=b=>{let S=b.target.value.trim().replace(/^#/,"");/^[a-f0-9]{6}$/i.test(S)?(_("#"+S.toLowerCase()),m()):b.target.setCustomValidity("6\u6841\u306E\u8272\u756A\u53F7\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044")},Je("auto").onclick=()=>{Je("code").reportValidity()&&m()},Je("exact").onclick=()=>{Je("code").reportValidity()&&(h.value=l,d.value=0,x())},Je("cancelMix").onclick=()=>t.close(),Je("applyMix").onclick=()=>{e(o),t.close()};let p=Je("shot"),E=p.getContext("2d",{willReadFrequently:!0});return Je("photo").onchange=async b=>{let S=b.target.files[0];if(!S)return;if(b.target.value="",p.hidden=!0,p.width=1,++c,!/^image\/(png|jpeg|webp|avif|heic|heif|gif)$/i.test(S.type)||S.size>24e6){Je("photoMsg").textContent="24MB\u4EE5\u4E0B\u306E\u5199\u771F\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044";return}let w=URL.createObjectURL(S),M=new Image,R=++c;try{if(M.src=w,await M.decode(),R!==c)return;let D=Math.min(1,1100/Math.max(M.width,M.height));p.width=Math.max(1,Math.round(M.width*D)),p.height=Math.max(1,Math.round(M.height*D)),E.drawImage(M,0,0,p.width,p.height),p.hidden=!1,Je("photoMsg").textContent="\u5199\u771F\u3092\u30BF\u30C3\u30D7\u3057\u3066\u76EE\u6A19\u8272\u3092\u9078\u629E"}catch{R===c&&(Je("photoMsg").textContent="\u3053\u306E\u5199\u771F\u306F\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F")}finally{URL.revokeObjectURL(w)}},p.onclick=b=>{let S=p.getBoundingClientRect();if(!S.width||!S.height)return;let w=(I,N)=>Math.max(0,Math.min(N-1,Math.floor(I*N))),M=w((b.clientX-S.left)/S.width,p.width),R=w((b.clientY-S.top)/S.height,p.height),D=+Je("area").value,g=Math.max(0,M-D),y=Math.max(0,R-D);if(E.getImageData(M,R,1,1).data[3]<240){Je("photoMsg").textContent="\u900F\u660E\u306A\u5834\u6240\u306F\u907F\u3051\u3066\u304F\u3060\u3055\u3044";return}let A=Op(E.getImageData(g,y,Math.min(p.width,M+D+1)-g,Math.min(p.height,R+D+1)-y).data);A&&(_(Kh(A.color)),m(),Je("photoMsg").textContent=l+(A.noisy?" \u8272\u3080\u3089\u3042\u308A\u3002\u53CD\u5C04\u3084\u5883\u754C\u3092\u907F\u3051\u3066\u304F\u3060\u3055\u3044":" \u3092\u9078\u629E"))},Je("removePhoto").onclick=()=>{++c,p.hidden=!0,p.width=1,Je("photoMsg").textContent="\u5199\u771F\u306F\u7AEF\u672B\u5185\u3067\u51E6\u7406\u3057\u307E\u3059"},()=>{[s,r,a]=i(),n=0,h.value=s,f.value="#ffffff",d.value=0,_(s),Je("oldHex").textContent=s,u(Je("before"),s),x(),t.showModal(),t.scrollTop=0}}function kp(){let i=document.createElement("canvas"),e=i.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"low-power"});if(e)return new ic({canvas:i,context:e,alpha:!0,antialias:!0});let t=document.createElement("canvas"),n=t.getContext("2d"),s,r,a,o,l="",c,u,h=new WeakMap,f=new WeakMap;function d(b){if(!b)return null;let S=h.get(b);if(S&&S.version===b.version)return S;let w=b.image;if(!w||!w.width)return null;if(!S){let M=document.createElement("canvas");M.width=w.width,M.height=w.height,S={w:M.width,h:M.height,context:M.getContext("2d",{willReadFrequently:!0})},h.set(b,S)}return S.context.drawImage(w,0,0),S.px=S.context.getImageData(0,0,S.w,S.h).data,S.version=b.version,S}let x=new F,_=new F,m=new Ve,p=new ze;function E(b,S){let w=b.geometry,M=w.attributes,R=M.position.count,D=w.index?.array,g=b.isSkinnedMesh,y=b.material,A=d(y.map),I=b.children.some(U=>U.userData.w&&U.visible),N=y.color.clone().convertLinearToSRGB(),k=f.get(w),G=y.roughness<.48;k||(k=new Float32Array(R*9),f.set(w,k)),g&&b.skeleton.update(),m.getNormalMatrix(b.matrixWorld);for(let U=0,J=0;U<R;U++,J+=9){x.fromBufferAttribute(M.position,U),_.fromBufferAttribute(M.normal,U),g&&(b.applyBoneTransform(U,x),p.fromArray(b.skeleton.boneMatrices,M.skinIndex.getX(U)*16),_.transformDirection(p)),x.applyMatrix4(b.matrixWorld),_.applyNormalMatrix(m),k[J]=s*.5+x.x*S,k[J+1]=r*.5-x.y*S,k[J+2]=x.z;let te=.735+.29*Math.max(-.26,-.47*_.x+.5*_.y+.72*_.z)+.07*Math.max(0,_.x)+.032*_.z;if(k[J+3]=te,k[J+4]=Math.pow(Math.max(0,-.31*_.x+.18*_.y+.933*_.z),G?68:23)*(G?82:9)+Math.pow(Math.max(0,.37*_.x-.26*_.y+.89*_.z),110)*(G?49:3),A&&!g&&G&&y.clearcoat){let pe=Math.exp(-((_.x+.255)**2/.00165+(_.y-.12)**2/.072));k[J+4]+=pe*93*Math.max(0,_.z)}A?(k[J+5]=M.uv.getX(U)*(A.w-1),k[J+6]=M.uv.getY(U)*(A.h-1),g&&(k[J+3]*=Math.sqrt(M.color.getY(U)))):(k[J+5]=255*N.r*(M.color?Math.sqrt(M.color.getX(U)):1),k[J+6]=255*N.g*(M.color?Math.sqrt(M.color.getY(U)):1),k[J+7]=255*N.b*(M.color?Math.sqrt(M.color.getZ(U)):1))}let V=k,Z=a.data;for(let U=0,J=D?.length||R;U<J;U+=3){let te=(D?D[U]:U)*9,pe=(D?D[U+1]:U+1)*9,Be=(D?D[U+2]:U+2)*9,$e=V[te],Ge=V[te+1],et=V[pe],q=V[pe+1],K=V[Be],ce=V[Be+1],De=(q-ce)*($e-K)+(K-et)*(Ge-ce);if(De>=-1e-7)continue;let Te=Math.max(0,Math.floor(Math.min($e,et,K))),Ye=Math.min(s-1,Math.ceil(Math.max($e,et,K))),Lt=Math.max(0,Math.floor(Math.min(Ge,q,ce))),Xe=Math.min(r-1,Math.ceil(Math.max(Ge,q,ce)));if(Te>Ye||Lt>Xe)continue;let xt=0,P=0,Ze=0;I&&(xt=-De/Math.hypot(et-K,q-ce),P=-De/Math.hypot(K-$e,ce-Ge),Ze=-De/Math.hypot($e-et,Ge-q));for(let He=Lt;He<=Xe;He++){let ft=(K-et)*(He+.5-ce),ge=($e-K)*(He+.5-ce);for(let ct=Te,Se=He*s+ct;ct<=Ye;ct++,Se++){let Ae=((q-ce)*(ct+.5-K)+ft)/De,C=((ce-Ge)*(ct+.5-K)+ge)/De,v=1-Ae-C;if(Ae<-1e-6||C<-1e-6||v<-1e-6)continue;let z=Ae*V[te+2]+C*V[pe+2]+v*V[Be+2];if(z<=o[Se])continue;o[Se]=z;let Y=Ae*V[te+3]+C*V[pe+3]+v*V[Be+3],Q=Ae*V[te+4]+C*V[pe+4]+v*V[Be+4],X=Ae*V[te+5]+C*V[pe+5]+v*V[Be+5],be=Ae*V[te+6]+C*V[pe+6]+v*V[Be+6],oe;if(A){let ee=((X+.5|0)+(be+.5|0)*A.w)*4;X=A.px[ee],be=A.px[ee+1],oe=A.px[ee+2]}else oe=Ae*V[te+7]+C*V[pe+7]+v*V[Be+7];let Me=I?Math.max(0,.86-Math.min(Ae*xt,C*P,v*Ze))*.84:0,_e=Se*4;Z[_e]=(X*Y+Q)*(1-Me)+60*Me,Z[_e+1]=(be*Y+Q)*(1-Me)+22*Me,Z[_e+2]=(oe*Y+Q)*(1-Me)+44*Me,Z[_e+3]=255}}}}return{domElement:t,setPixelRatio(){},setSize(b,S){let w=Math.min(1.6,1050/Math.max(b,S));b=Math.round(b*w),S=Math.round(S*w),!(b===s&&S===r)&&(s=t.width=b,r=t.height=S,a=n.createImageData(s,r),o=new Float32Array(s*r))},render(b,S){if(!a)return;b.updateMatrixWorld(!0);let w=r/(S.top-S.bottom),M=[],R=[];b.traverseVisible(g=>{g.isMesh&&!g.userData.w&&(g.userData.moving||g.parent?.userData.moving?R:M).push(g)});let D=R.length?[s,r,w,...M.map(g=>g.id+"_"+g.geometry.id+"_"+g.matrixWorld.elements.join(",")+"_"+g.children.some(y=>y.userData.w&&y.visible))].join(":"):"";if(l&&l===D)a.data.set(c),o.set(u);else{o.fill(-10),a.data.fill(0);for(let g of M)E(g,w);D?(c=a.data.slice(),u=o.slice()):(c=null,u=null),l=D}for(let g of R)E(g,w);n.putImageData(a,0,0)}}}function Jh(i,e){if(e===Mh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Fr||e===Xa){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Fr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var dc=class extends ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new gu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Li.extractUrlBase(e);a=Li.resolveURL(c,this.path)}else a=Li.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ir(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Wp){try{a[Qe.KHR_BINARY_GLTF]=new _u(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new wu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Qe.KHR_MATERIALS_UNLIT:a[h]=new tu;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[h]=new yu(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[h]=new vu;break;case Qe.KHR_MESH_QUANTIZATION:a[h]=new bu;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function dv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},eu=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Le(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],qt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new es(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ds(u),c.distance=h;break;case"spot":c=new Oa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},tu=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Tn}extendParams(e,t,n){let s=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},nu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(o,o)}return Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ru=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],qt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,It)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(o[0],o[1],o[2],qt),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},hu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(o[0],o[1],o[2],qt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,It)),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},pu=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},mu=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},xu=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},gu=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==zn.TRIANGLES&&c.mode!==zn.TRIANGLE_STRIP&&c.mode!==zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let x of h){let _=new ze,m=new F,p=new Wt,E=new F(1,1,1),b=new Cs(x.geometry,x.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,S),l.SCALE&&E.fromBufferAttribute(l.SCALE,S),b.setMatrixAt(S,_.compose(m,p,E));for(let S in l)if(S==="_COLOR_0"){let w=l[S];b.instanceColor=new Qi(w.array,w.itemSize,w.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&x.geometry.setAttribute(S,l[S]);_t.prototype.copy.call(b,x),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Wp="glTF",no=12,zp={JSON:1313821514,BIN:5130562},_u=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,no),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-no,r=new DataView(e,no),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===zp.JSON){let c=new Uint8Array(e,no+a,o);this.content=n.decode(c)}else if(l===zp.BIN){let c=no+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Su[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Su[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=qr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let x in d.attributes){let _=d.attributes[x],m=l[x];m!==void 0&&(_.normalized=m)}h(d)},o,c,qt,f)})})}},vu=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bu=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},pc=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,x=e*c,_=x-c,m=-2*d+3*f,p=d-f,E=1-m,b=p-f+h;for(let S=0;S!==o;S++){let w=a[_+S+o],M=a[_+S+l]*u,R=a[x+S+o],D=a[x+S]*u;r[S]=E*w+b*M+m*R+p*D}return r}},pv=new Wt,Mu=class extends pc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return pv.fromArray(r).normalize().toArray(r),r}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vp={9728:Xt,9729:Ut,9984:xl,9985:Lr,9986:Fs,9987:$n},Gp={33071:Nn,33648:mr,10497:$i},$h={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Su={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mv={CUBICSPLINE:void 0,LINEAR:Ts,STEP:Ss},jh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),i.DefaultMaterial}function Xs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function _v(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yv(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qh(t.attributes):e=i.indices+":"+Qh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Qh(i.targets[n]);return e}function Qh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Tu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var bv=new ze,wu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Na(this.options.manager):this.textureLoader=new Ba(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ir(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Xs(r,o,s),xi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Li.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=$h[s.type],o=qr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Nt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=$h[s.type],c=qr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,_,m;if(d&&d!==h){let p=Math.floor(f/d),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(E);b||(_=new c(o,p*d,s.count*d/u),b=new Sr(_,d/u),t.cache.add(E,b)),m=new Tr(b,l,f%d/u,x)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),m=new Nt(_,l,x);if(s.sparse!==void 0){let p=$h.SCALAR,E=qr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,w=new E(a[1],b,s.sparse.count*p),M=new c(a[2],S,s.sparse.count*l);o!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,D=w.length;R<D;R++){let g=w[R];if(m.setX(g,M[R*l]),l>=2&&m.setY(g,M[R*l+1]),l>=3&&m.setZ(g,M[R*l+2]),l>=4&&m.setW(g,M[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Vp[f.magFilter]||Ut,u.minFilter=Vp[f.minFilter]||$n,u.wrapS=Gp[f.wrapS]||$i,u.wrapT=Gp[f.wrapT]||$i,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Xt&&u.minFilter!==Ut,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let x=f;t.isImageBitmapLoader===!0&&(x=function(_){let m=new Ft(_);m.needsUpdate=!0,f(m)}),t.load(Li.resolveURL(h,r.path),x,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),xi(h,a),h.userData.mimeType=a.mimeType||vv(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Rr,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Cr,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let h=s[Qe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],qt),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,It)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=dn);let u=r.alphaMode||jh.OPAQUE;if(u===jh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===jh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Tn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Tn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Tn){let h=r.emissiveFactor;o.emissive=new Le().setRGB(h[0],h[1],h[2],qt)}return r.emissiveTexture!==void 0&&a!==Tn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),xi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Xs(s,h,r),h})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Hp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=yv(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Hp(new Pt,c,t),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?xv(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,x=u.length;d<x;d++){let _=u[d],m=a[d],p,E=c[d];if(m.mode===zn.TRIANGLES||m.mode===zn.TRIANGLE_STRIP||m.mode===zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Es(_,E):new at(_,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===zn.TRIANGLE_STRIP?p.geometry=Jh(p.geometry,Xa):m.mode===zn.TRIANGLE_FAN&&(p.geometry=Jh(p.geometry,Fr));else if(m.mode===zn.LINES)p=new Sa(_,E);else if(m.mode===zn.LINE_STRIP)p=new Rs(_,E);else if(m.mode===zn.LINE_LOOP)p=new Ta(_,E);else if(m.mode===zn.POINTS)p=new wa(_,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&_v(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),xi(p,r),m.extensions&&Xs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,x=h.length;d<x;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Xs(s,h[0],r),h[0];let f=new Ht;r.extensions&&Xs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,x=h.length;d<x;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt(Bs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Pi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ma(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],x=s.samplers[d.sampler],_=d.target,m=_.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,E=s.parameters!==void 0?s.parameters[x.output]:x.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",E)),c.push(x),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],x=h[2],_=h[3],m=h[4],p=[];for(let b=0,S=f.length;b<S;b++){let w=f[b],M=d[b],R=x[b],D=_[b],g=m[b];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let y=n._createAnimationTracks(w,M,R,D,g);if(y)for(let A=0;A<y.length;A++)p.push(y[A])}let E=new Ps(r,void 0,p);return xi(E,s),E})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,bv)});for(let d=0,x=h.length;d<x;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new wr:c.length>1?u=new Ht:c.length===1?u=c[0]:u=new _t,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),xi(u,r),r.extensions&&Xs(n,u,r),r.matrix!==void 0){let h=new ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ht;n.name&&(r.name=s.createUniqueName(n.name)),xi(r,n),n.extensions&&Xs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof sn||f instanceof Ft)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];os[r.path]===os.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(os[r.path]){case os.weights:c=li;break;case os.rotation:c=ci;break;case os.translation:case os.scale:c=hi;break;default:n.itemSize===1?c=li:c=hi;break}let u=s.interpolation!==void 0?mv[s.interpolation]:Ts,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let x=new c(l[f]+"."+os[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ci?Mu:pc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Mv(i,e,t){let n=e.attributes,s=new Sn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){let u=Tu(qr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,l=new F;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,x=f.max;if(d!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(x[2]))),f.normalized){let _=Tu(qr[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new hn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Hp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Su[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return nt.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),xi(i,e),Mv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?gv(i,e.targets,t):i})}var mc=class extends As{constructor(){super();let e=new Un;e.deleteAttribute("uv");let t=new rn({side:Zt}),n=new rn,s=new Ds(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new at(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Cs(e,n,6),o=new _t;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new at(e,Yr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new at(e,Yr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new at(e,Yr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new at(e,Yr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new at(e,Yr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new at(e,Yr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Yr(i){return new Pa({color:0,emissive:16777215,emissiveIntensity:i})}var j=i=>document.getElementById(i),ti=i=>[...j(i).children],Xp=(...i)=>new F(...i),on=(i,e)=>ti(i).forEach((t,n)=>{t.classList.toggle("on",n===e),t.setAttribute("aria-pressed",n===e)}),Js=(i,e)=>ti(i).forEach((t,n)=>t.onclick=()=>e(n,t)),Zs=(i,e,t)=>{j(i).replaceChildren(...e.map(n=>{let s=document.createElement("button");return s.textContent=n,s})),Js(i,t)},Sv={book:"M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20",fit:"M3 9V4H8M16 4H21V9M21 15V20H16M8 20H3V15",reset:"M3 4V10H9M3.5 10A9 9 0 1 1 5 18",mesh:"M12 2L22 8V17L12 22L2 17V8ZM12 2V22M2 8L12 14L22 8M2 17L12 14L22 17M2 8L8 5L12 14L16 5L22 8",hand:"M7 13V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v7-4a1.6 1.6 0 0 1 3.2 0v7q0 7-7 7q-4 0-7-4l-3-5q-1-4 2-2l2.2 2",play:"M7 4L20 12L7 20Z",pause:"M8 5V19M16 5V19"},Pu=i=>'<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+Sv[i]+'"/></svg>';document.querySelectorAll("i").forEach(i=>i.innerHTML=Pu(i.dataset.icon));var _i=["#e8b7ab","#cf8691","#a93558","#8b1636","#c23731","#a38ab6","#547270","#372d40"],bc=["\u30B7\u30A7\u30EB\u30D4\u30F3\u30AF","\u30C0\u30B9\u30C6\u30A3\u30ED\u30FC\u30BA","\u30E9\u30BA\u30D9\u30EA\u30FC","\u30DC\u30EB\u30C9\u30FC","\u30DD\u30D4\u30FC","\u30E9\u30A4\u30E9\u30C3\u30AF","\u30E6\u30FC\u30AB\u30EA","\u30D7\u30E9\u30E0"],_c=()=>Array.from({length:5},()=>({j:5,E:7,col:2,art:0,cap:!0}));function Mt(i=Gi()){return i.cap?i:i.natural??={cap:!0,naturalBase:!0,E:.6,j:2,col:0,art:0}}var vi="R",Ie=0,it=1,ls=!0,$r={R:_c(),L:_c()},Ys=!1,gi=0,Vn=0,zi=0,so=1,ni=!1,_n=0,bt=0,yc=0,kt=!0;var wt,ki,qp,Tv,ei,Lu,Vi,Eu=-1,vc,Jp=0,Ct,lo={},Gi=()=>Ct?.session()?.draft??$r[vi][it],Rt=()=>lo[vi],zt=j("viewport"),us=new As,xn=new Pi(-1,1,1,-1,.01,6),Ks=kp();zt.append(Ks.domElement);xn.position.z=2;Ks.setPixelRatio(Math.min(devicePixelRatio,2));var $p=new es(16774639,1.62);$p.position.set(-3,4,6);us.add($p,new Ua(16775935,16767700,1.48));var jp=new es(16772071,.84);jp.position.set(4,1,-3);us.add(jp);if(Ks.isWebGLRenderer){let i=new kr(Ks),e=new mc;us.environment=i.fromScene(e,.028).texture,us.environmentIntensity=.52,e.dispose(),i.dispose()}var Rn=new Ht,ro=new Ht;us.add(Rn);Rn.add(ro);var wv=new dc,Au={};async function Av(i){return Au[i]||(Au[i]=Promise.all([wv.loadAsync("./Salon_"+i+".glb"),fetch("./"+i+".json").then(e=>e.json())]).then(([e,t])=>{let n=e.scene,s=n.getObjectByName(i+"_Skin"),r=t.map(c=>n.getObjectByName(i+"_Nail_"+c.name)),a=new ka(n);a.clipAction(e.animations[0]).play(),s.material.roughness=.71,s.material.color.setRGB(1,.94,.95),s.material.envMapIntensity=.37;let l=lo[i]={root:n,skin:s,nails:r,spec:t,mixer:a,caps:[],s:i};return ro.add(n),n.visible=!1,r.forEach((c,u)=>{c.userData.f=u,c.material.roughness=.33,Cu(c),co(l,u)}),Cu(s),l})),Au[i]}function Cu(i){let e=new Tn({wireframe:!0,transparent:!0,opacity:i.isSkinnedMesh?.21:.44,color:4661305,depthWrite:!1}),t=i.isSkinnedMesh?new Es(i.geometry,e):new at(i.geometry,e);i.isSkinnedMesh&&(t.bind(i.skeleton,i.bindMatrix),t.frustumCulled=!1),t.userData.w=!0,t.visible=Ys,t.renderOrder=3,i.add(t)}function yi(i){i&&(i.removeFromParent(),i.traverse(e=>{e.geometry&&!e.userData.w&&e.geometry.dispose(),e.material&&(e.material.map?.dispose(),e.material.dispose())}))}function xc(i,e,t,n,s,r=6,a=!0){i.fillStyle=s;for(let o=0;o<r;o++){let l=o*2*Math.PI/6;i.beginPath(),i.ellipse(e+Math.cos(l)*n*.58,t+Math.sin(l)*n*.58,n*.52,n*.285,l,0,Math.PI*2),i.fill()}a&&(i.fillStyle="#dfaa52",i.beginPath(),i.arc(e,t,n*.31,0,Math.PI*2),i.fill())}function Qp(i,e=1){i.fillStyle="#fff8ed",i.beginPath(),i.moveTo(0,0),i.lineTo(0,170),i.quadraticCurveTo(256,13,512,170),i.lineTo(512,0),i.closePath(),i.save(),i.clip(),i.fillRect(0,0,e*512,230),i.restore()}function em(i,e=!1){let t=document.createElement("canvas");t.width=512,t.height=896;let n=t.getContext("2d");if(n.fillStyle=_i[i.col],n.fillRect(0,0,512,896),(!e||!bt)&&i.art===1&&Qp(n),(!e||!bt)&&i.art===2){let r=n.createLinearGradient(0,0,0,896);r.addColorStop(.04,_i[i.col]),r.addColorStop(.91,"#f9d1c7"),n.fillStyle=r,n.fillRect(0,0,512,896)}if((!e||!bt)&&i.art===3&&(xc(n,163,300,103,"#fff5db"),xc(n,382,532,74,"#fff4e8"),xc(n,185,680,45,"#ffdabf")),!e||!bt){if(i.finish===2){let r=n.createLinearGradient(0,0,512,240);["#26074933","#ffccfb55","#fff9dba0","#58c4ff49","#92369845"].forEach((a,o)=>r.addColorStop(o/4,a)),n.fillStyle=r,n.fillRect(0,0,512,896)}if(i.layer&&n.drawImage(i.layer,0,0),i.finish===3){let r=231,a=()=>(r=r*16807%2147483647)/2147483647;for(let o=0;o<3800;o++)n.fillStyle=["#fff2c394","#fffcfdbb","#41053047","#ffaff569"][o%4],n.beginPath(),n.arc(a()*512,a()*896,a()**3*2.5+.45,0,7),n.fill()}}let s=new Aa(t);return s.colorSpace=It,s.flipY=!1,e&&(Tv=t,ei=n,Lu=s,s.generateMipmaps=!1,s.minFilter=Ut),s}function Mc(i,e,t=!1,n=null){let{v:s,f:r,uv:a,c:o}=Zh(i,e.cap?e.j:2,e.cap?e.E:.6,e.cap),l=new Pt;if(e.naturalBase){({v:s,f:r,uv:a,c:o}=Zh(i,2,.6,!1));for(let h=0;h<s.length;h++)s[h][2]+=.065}if(e.file&&Pp(s,a,e.file,i,e),vp(s,a,e),e.cap&&e.layer?.heightMap)for(let h=0;h<s.length/2;h++){let[f,d]=a[h];s[h][2]+=e.layer.heightMap[Math.round(d*447)*256+Math.round(f*255)]/1e3}l.setAttribute("position",new ot(s.flat(),3)),l.scale(.001,.001,.001),l.setAttribute("uv",new ot(a.flat(),2)),l.setIndex(r.flat()),l.computeVertexNormals(),e.cap||l.setAttribute("color",new ot(o.flat(),3));let c=n||new jt({roughness:e.finish===1?.8:.22,clearcoat:e.finish===1?.03:.85,clearcoatRoughness:.12,envMapIntensity:1.08,vertexColors:!e.cap,map:e.cap?em(e,t):null});if(e.cap){let f=c.map.image.getContext("2d");f.fillStyle=_i[e.col],f.fillRect(0,0,5,5);let d=l.index.array,x=s.length/2,_=l.attributes,m=Array.from(_.position.array),p=Array.from(_.normal.array),E=Array.from(_.uv.array);for(let S=x;S<s.length;S++)E[2*S]=.004,E[2*S+1]=.002;let b=new Map;for(let S=0;S<d.length;S+=3)if(d[S]<x&&d[S+1]>=x||d[S]<x&&d[S+2]>=x)for(let w=S;w<S+3;w++){let M=d[w];M>=x||(b.has(M)||(b.set(M,m.length/3),m.push(...m.slice(M*3,M*3+3)),p.push(...p.slice(M*3,M*3+3)),E.push(.004,.002)),d[w]=b.get(M))}l.setAttribute("position",new ot(m,3)),l.setAttribute("normal",new ot(p,3)),l.setAttribute("uv",new ot(E,2))}let u=new at(l,c);return Cu(u),u}function co(i,e){yi(i.caps[e]);let t=$r[i.s][e];if(!t.cap&&!t.natural?.layer){i.caps[e]=null;return}t=Mt(t);let n=Mc(i.spec[e],t);i.nails[e].add(n),n.userData.f=e,i.caps[e]=n}function tm(i,e){let t=i.skin;if(i.nails.forEach((n,s)=>n.visible=!e||s===it),i.baseGeom||(i.baseGeom=t.geometry,i.parts=[]),e&&!i.parts[it]){let n=i.baseGeom,s=n.clone(),r=[],a=n.attributes.skinIndex,o=i.spec[it].k,l=n.index.array;for(let c=0;c<l.length;c+=3){let u=!0;for(let h=0;h<3;h++){let f=a.getX(l[c+h]);(f<o-2||f>o)&&(u=!1)}u&&r.push(l[c],l[c+1],l[c+2])}s.setIndex(r),i.parts[it]=s}t.geometry=e?i.parts[it]:i.baseGeom,t.children.forEach(n=>{n.userData.w&&(n.geometry=t.geometry)})}var Yp;function Du(i){j("loadernote").textContent=i,clearTimeout(Yp),Yp=setTimeout(()=>j("loadernote").textContent="",2100)}function Sc(){let i=zt.clientWidth,e=zt.clientHeight;if(!i||!e)return;let t=i/e;Ks.setSize(i,e,!1);let n=(Ie===0&&zi!==4?Math.max(.226,.16/t):Ie===2?.041:Ie===3?Rt()?Math.max(.023,(Rt().spec[it].L+Mt().E)*.00149):.033:Ie===1?.038:.035)/so;xn.left=-n*t/2,xn.right=-xn.left,xn.top=n*.5,xn.bottom=-xn.top,xn.updateProjectionMatrix(),kt=!0}new ResizeObserver(Sc).observe(zt);function ho(i=0,e=!0){zi=i,e&&(so=1,Rn.position.set(0,0,0));let t=Rt();if(!t)return;tm(t,Ie===2||Ie===3&&!Kr||Ie===0&&i===4);let n=t.spec[it],s=new Wt,r=Xp(),a=vi==="R"?1:-1;if(Ie===0&&i!==4)r.set(-.01*a,.083,-.005);else{Ie!==1&&(s.fromArray(n.q),r.fromArray(n.o).multiplyScalar(.001));let l=Ie===2?bt===0?3:0:Mt().E;r.add(Xp(0,(n.L*.5+l*.5)*.001,-.0017).applyQuaternion(s))}ro.quaternion.copy(s.invert()),ro.position.copy(r).negate().applyQuaternion(s);let o=Ie===0?[[0,0,0],[0,Math.PI,0],[0,a*1.47,0],[-1.38,0,0],[.05,-.16,0]]:[[0,0,0],[0,1.47,0],[-1.51,0,0],[0,Math.PI,0]];Rn.rotation.set(...o[i]),on("viewbar",i),Sc()}function ta(){let i=Gi(),e=Rt();if(!e)return;j("film").hidden=Ie!==3,j("studio").hidden=Ie!==3,j("style").hidden=Ie===3||Ie===2,j("mixBase").hidden=j("surface").hidden=!i.cap,on("surface",i.finish||0),Ie===3&&(Pn(),Ct.session()&&(j("studio").hidden=!["art","file","paint","french"].includes(Ct.job().type)||!!Ct.session().u.blocked)),on("lr",vi==="R"?0:1),on("modes",Ie),on("wear",+i.cap),on("finishes",i.art),on("colors",i.col),on("shapes",i.j),j("lr").style.visibility=Ie===1?"hidden":"visible",j("wire").classList.toggle("on",Ys),j("wire").setAttribute("aria-pressed",Ys),j("pose").hidden=Ie!==0,j("lesson").hidden=Ie!==2,j("config").hidden=j("paint").hidden=!i.cap,j("len").value=i.E,j("desc").textContent=Ws[i.j],j("cname").textContent=bc[i.col],j("mm").textContent=i.E+" mm",j("title").textContent=["\u30CD\u30A4\u30EB\u30C7\u30B6\u30A4\u30F3","\u722A\u306E\u7ACB\u4F53\u898B\u672C","\u65BD\u8853\u30C7\u30E2","\u81EA\u7531\u65BD\u8853"][Ie];let t=e.spec[it];j("note").textContent=Ie===1||Ie===3?Hr[it]+"\u306E\u81EA\u722A\u5E45 "+t.W+" mm \u30FB \u6A2A\u65AD\u9762\u306E\u534A\u5F84 "+t.R+" mm\u3002\u30C9\u30E9\u30C3\u30B0\u3067\u88CF\u5074\u307E\u3067\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002":(ls?"5\u672C\u3092\u307E\u3068\u3081\u3066\u5909\u66F4\u3057\u307E\u3059\u3002\u6307\u3092\u9078\u3076\u30681\u672C\u305A\u3064\u5909\u3048\u3089\u308C\u307E\u3059\u3002":Hr[it]+"\u3060\u3051\u3092\u5909\u66F4\u3057\u307E\u3059\u3002\u722A\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u3001\u305D\u306E\u6307\u306B\u5207\u308A\u66FF\u308F\u308A\u307E\u3059\u3002")+" \u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u3001\u30D4\u30F3\u30C1\u3067\u62E1\u5927\u3067\u304D\u307E\u3059\u3002";let n=Ie===0;Zs("fingers",n?["\u5168\u6307",...Hr]:Hr,s=>{ls=n&&s===0,ls||(it=s-Number(n)),jr(!1)}),on("fingers",n?ls?0:it+1:it),Ie===3&&ti("fingers").forEach((s,r)=>{Ct.has(vi+r)&&(s.classList.add("hasWork"),s.title="\u65BD\u8853\u4E2D")}),j("pose").innerHTML=Pu("hand")+(Vn?"\u6307\u3092\u4F38\u3070\u3059":"\u6307\u3092\u66F2\u3052\u308B"),j("pose").classList.toggle("on",!!Vn),Zs("viewbar",n?["\u624B\u306E\u7532","\u624B\u306E\u3072\u3089","\u5074\u9762","\u5148\u7AEF","\u722A\u62E1\u5927"]:["\u6B63\u9762","\u5074\u9762","\u5148\u7AEF","\u88CF\u5074"],s=>{Ie===3&&(In=s!==0,Pn(),Ct.inspect(s)),s===4&&(Vn||gi)&&(gi=Vn=0,e.mixer.setTime(0),ta()),ho(s)}),on("viewbar",zi),kt=!0}function Ev(){ni=!1,yi(Vi),Vi=null,yi(ki),ki=null,yi(qp),qp=null,Lu=null}function jr(i=!0){let e=Rt();e&&(j("film").textContent="",de=null,hs=[],Qr=[],yt=null,In=!1,Ev(),yi(wt),wt=null,Object.values(lo).forEach(t=>{t.root.visible=t===e&&Ie!==1,t.caps.forEach(n=>{n&&(n.visible=!0)})}),Ie!==0&&(gi=Vn=0,e.mixer.setTime(0),ls=!1),(Ie===1||Ie===3)&&uo(),Ie===3&&(lt===6&&!Gi().cap&&(lt=0),js(),zi=0,so=1,Rn.position.set(0,0,0)),Ie===2&&Pv(),i&&(zi=0),ta(),ho(zi,i),Ct.enter(),Ie===2&&i&&Rn.rotation.set(.14,bt===0?-.62:-.28,.06))}var Zp=0;async function Tc(i){let e=++Zp;j("load").hidden=!1;try{if(await Av(i),e!==Zp)return;vi=i,j("load").hidden=!0,jr()}catch(t){console.error(t),j("load").textContent="\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}}function $s(i){("j"in i||"E"in i)&&(i.file=null);let e=Rt();if(e){for(let t=0;t<5;t++)if(ls&&Ie===0||it===t){if(Ct.has(vi+t)){Du("\u65BD\u8853\u4E2D\u306E\u6307\u306F\u81EA\u7531\u65BD\u8853\u3067\u5909\u66F4\u3067\u304D\u307E\u3059");continue}Object.assign($r[vi][t],i),co(e,t)}if(Ie===1||Ie===3){yi(wt),uo();let t=Rn.quaternion.clone();ho(zi,!1),Rn.quaternion.copy(t)}ta()}}Js("modes",i=>{Ie=i,jr(),document.querySelector("aside").scrollTop=0});Js("lr",i=>{gi=Vn=0,Object.values(lo).forEach(e=>e.mixer.setTime(0)),Tc(i?"L":"R")});Js("wear",i=>$s({cap:!!i}));Js("finishes",i=>$s({art:i}));j("len").oninput=i=>$s({E:+i.target.value});Zs("colors",bc,i=>$s({col:i}));ti("colors").forEach((i,e)=>{i.setAttribute("aria-label",bc[e]),i.textContent="",i.style.background=_i[e]});Zs("shapes",Ws,i=>$s({j:i}));ti("shapes").forEach((i,e)=>{let t=[],n={L:12,W:10.25,R:7.65};for(let r=0;r<=40;r++)t.push(Bi(n,e,11,-1,r/40));for(let r=0;r<=40;r++)t.push(Bi(n,e,11,r/20-1,1));for(let r=40;r>=0;r--)t.push(Bi(n,e,11,1,r/40));for(let r=40;r>=0;r--)t.push(Bi(n,e,11,r/20-1,0));let s=t.map(([r,a])=>(r*1.3+10).toFixed(2)+","+(25-a).toFixed(2)).join(" ");i.innerHTML='<svg viewBox="0 0 20 27"><defs><linearGradient id="g'+e+'"><stop stop-color="#c47480"/><stop offset=".29" stop-color="#f9cdd0"/><stop offset=".63" stop-color="#dfa4aa"/><stop offset="1" stop-color="#bf7886"/></linearGradient></defs><polygon points="'+s+'" fill="url(#g'+e+')" stroke="#ad6775" stroke-width=".45"/></svg><span>'+["\u30B9\u30AF\u30A8\u30A2","\u89D2\u4E38\u30B9\u30AF\u30A8\u30A2","\u30E9\u30A6\u30F3\u30C9","\u30AA\u30FC\u30D0\u30EB","\u30DD\u30A4\u30F3\u30C8","\u30A2\u30FC\u30E2\u30F3\u30C9","\u30B9\u30C6\u30A3\u30EC\u30C3\u30C8","\u30B3\u30D5\u30A3\u30F3","\u30EA\u30C3\u30D7\u5F62","\u30D5\u30EC\u30A2"][e]+"</span>",i.setAttribute("aria-label",Ws[e]),i.title=Ws[e]});j("wire").onclick=()=>{Ys=!Ys,us.traverse(i=>{i.userData.w&&(i.visible=Ys)}),ta()};j("pose").onclick=()=>{zi===4&&ho(),Vn=Vn?0:1,ta()};j("reset").onclick=()=>{Ct.isLocked()&&!confirm("\u9032\u884C\u4E2D\u306E\u65BD\u8853\u3092\u542B\u3081\u3001\u4E21\u624B\u3092\u521D\u671F\u72B6\u614B\u306B\u623B\u3057\u307E\u3059\u304B\uFF1F")||(Ct.reset(),Ys=!1,Ie=zi=gi=Vn=bt=0,it=1,ls=!0,$r={R:_c(),L:_c()},Object.values(lo).forEach(i=>{i.mixer.setTime(0),i.nails.forEach((e,t)=>co(i,t)),i.root.traverse(e=>{e.userData.w&&(e.visible=!1)})}),Tc("R"))};j("center").onclick=()=>{Ie===3&&(In=!1,Pn(),Ct.inspect(0)),ho()};function wc(i){so=Bs.clamp(so*i,.51,6),Sc()}j("zplus").onclick=()=>wc(1.24);j("zminus").onclick=()=>wc(1/1.24);var Gn=new Map,cs,gc=0;function nm(){let[i,e]=Gn.values();return Math.hypot(i.x-e.x,i.y-e.y)}zt.onpointerdown=i=>{zt.setPointerCapture(i.pointerId),Gn.set(i.pointerId,i),cs=Gn.size===1?i:null,Gn.size===2&&(gc=nm())};zt.onpointermove=i=>{let e=Gn.get(i.pointerId);if(!e)return;if(Gn.set(i.pointerId,i),Gn.size===2){let s=nm();if(Ie===3){let r=(xn.top-xn.bottom)/zt.clientHeight;Rn.position.x=Bs.clamp(Rn.position.x+(i.x-e.x)*r/2,-.015,.015),Rn.position.y=Bs.clamp(Rn.position.y-(i.y-e.y)*r/2,-.025,.025)}gc>0&&wc(s/gc),gc=s;return}if(Ie===3&&!In&&Ct.gesture()!=="camera"||Gn.size!==1)return;let t=i.x-e.x,n=i.y-e.y;cs&&Math.hypot(i.x-cs.x,i.y-cs.y)>4&&(cs=null),Rn.quaternion.premultiply(new Wt().setFromEuler(new un(n*.009,t*.009,0))).normalize(),on("viewbar",-1),kt=!0};document.addEventListener("visibilitychange",()=>{yc=performance.now(),kt=!0});Ks.domElement.addEventListener("webglcontextrestored",()=>{kt=!0});zt.onlostpointercapture=zt.onpointercancel=i=>{Gn.delete(i.pointerId),cs=null};zt.onpointerup=i=>{if(Gn.delete(i.pointerId),cs&&Ie===0&&Rt()){let e=zt.getBoundingClientRect(),t=new Pr;t.setFromCamera(new We((i.x-e.left)/e.width*2-1,1-(i.y-e.top)/e.height*2),xn);let n=t.intersectObjects([...Rt().nails,...Rt().caps.filter(Boolean)],!1)[0];n&&n.object.parent.visible&&n.object.visible&&(it=n.object.userData.f,ls=!1,ta(),Du(Hr[it]+"\u3092\u9078\u629E"))}cs=null};zt.addEventListener("wheel",i=>{i.preventDefault(),wc(Math.exp(-i.deltaY*.0016))},{passive:!1});var qs=[["\u30C1\u30C3\u30D7\u88C5\u7740",9,["\u5E45\u3092\u5408\u308F\u305B\u308B","\u6839\u5143\u3092\u5408\u308F\u305B\u308B","\u5148\u7AEF\u3092\u4E0B\u308D\u3059","\u78BA\u8A8D"],["\u4ED8\u3051\u722A\u3092\u6D6E\u304B\u305B\u3066\u3001\u81EA\u722A\u306E\u4E21\u7AEF\u3068\u5E45\u3092\u898B\u6BD4\u3079\u307E\u3059\u3002","\u30C1\u30C3\u30D7\u306E\u4E2D\u5FC3\u3092\u6307\u306E\u5411\u304D\u306B\u305D\u308D\u3048\u3001\u6839\u5143\u306B\u8FD1\u3065\u3051\u307E\u3059\u3002","\u6839\u5143\u3092\u652F\u70B9\u306B\u50BE\u304D\u3092\u623B\u3057\u307E\u3059\u3002\u5074\u9762\u306B\u5207\u308A\u66FF\u3048\u308B\u3068\u9699\u9593\u304C\u898B\u3048\u307E\u3059\u3002","\u4E21\u7AEF\u3084\u5148\u7AEF\u306E\u4F4D\u7F6E\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002\u81EA\u722A\u306B\u623B\u3059\u306B\u306F\u624B\u306E\u30E2\u30C7\u30EB\u3067\u300C\u81EA\u722A\u300D\u3092\u9078\u3073\u307E\u3059\u3002"]],["\u30EF\u30F3\u30AB\u30E9\u30FC",12,["\u4E2D\u592E","\u5DE6\u5074","\u53F3\u5074","\u78BA\u8A8D"],["\u5E73\u7B46\u3092\u6839\u5143\u5BC4\u308A\u306B\u7F6E\u304D\u3001\u6BDB\u5148\u3092\u5C11\u3057\u5E83\u3052\u3066\u4E2D\u592E\u3092\u5148\u7AEF\u307E\u3067\u5857\u308A\u307E\u3059\u3002","\u7B46\u3092\u6301\u3061\u4E0A\u3052\u3066\u623B\u3057\u3001\u4E2D\u592E\u3068\u5C11\u3057\u91CD\u306A\u308B\u3088\u3046\u306B\u5DE6\u5074\u3092\u5857\u308A\u307E\u3059\u3002","\u722A\u306E\u4E38\u307F\u306B\u7B46\u306E\u9762\u3092\u5408\u308F\u305B\u3001\u53F3\u5074\u3092\u5148\u7AEF\u307E\u3067\u5857\u308A\u307E\u3059\u3002","\u5074\u9762\u304B\u3089\u3082\u898B\u3066\u5857\u308A\u6B8B\u3057\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002\u3053\u3053\u3067\u306F\u5857\u5E03\u52D5\u4F5C\u3060\u3051\u3092\u793A\u3057\u307E\u3059\u3002"]],["\u30D5\u30EC\u30F3\u30C1",9,["\u5DE6\u306E\u7AEF","\u4E2D\u592E","\u53F3\u306E\u7AEF","\u78BA\u8A8D"],["\u7D30\u7B46\u3067\u5148\u7AEF\u306E\u5DE6\u304B\u3089\u3001\u767D\u3044\u7E01\u3092\u63CF\u304D\u59CB\u3081\u307E\u3059\u3002","\u4E2D\u592E\u3067\u767D\u3044\u90E8\u5206\u304C\u7D30\u304F\u306A\u308B\u3088\u3046\u5F27\u3092\u63CF\u304D\u307E\u3059\u3002","\u53CD\u5BFE\u5074\u3078\u3064\u306A\u3052\u3066\u5148\u7AEF\u3092\u767D\u304F\u4ED5\u4E0A\u3052\u307E\u3059\u3002","\u6307\u306E\u4E2D\u5FC3\u306B\u5BFE\u3057\u3066\u5DE6\u53F3\u306E\u9AD8\u3055\u3068\u5883\u76EE\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002"]],["\u30D5\u30E9\u30EF\u30FC",11,["\u524D\u534A\u306E\u82B1\u3073\u3089","\u5F8C\u534A\u306E\u82B1\u3073\u3089","\u82B1\u306E\u4E2D\u5FC3","\u78BA\u8A8D"],["\u5148\u304C\u4E38\u3044\u9053\u5177\u3092\u4E0B\u308D\u3057\u3001\u5C0F\u3055\u306A\u70B9\u3092\u77ED\u304F\u5F15\u3044\u3066\u82B1\u3073\u3089\u306B\u3057\u307E\u3059\u3002","\u4E2D\u5FC3\u3092\u56F2\u3080\u3088\u3046\u306B\u624B\u3092\u79FB\u3057\u3001\u6B8B\u308A\u306E\u82B1\u3073\u3089\u3092\u63CF\u304D\u307E\u3059\u3002","\u91D1\u8272\u306E\u70B9\u3092\u4E2D\u5FC3\u306B\u7F6E\u304D\u3001\u307E\u3063\u3059\u3050\u6301\u3061\u4E0A\u3052\u307E\u3059\u3002","\u4E0A\u304B\u3089\u82B1\u3073\u3089\u306E\u9593\u9694\u3068\u4E2D\u5FC3\u306E\u4F4D\u7F6E\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002"]]];function im(i){let e=new Ht;e.scale.setScalar(.001);function t(n,s,r,a=.08,o=1,l=1){let c=new at(n,new rn({color:s,roughness:.28,metalness:a}));return c.position.y=r,c.scale.set(o,1,l),e.add(c),c}if(i>=4){if(i===4)t(new Is(1.59,28,20),"#fadbb0",1.59,.01,1.14,1),t(new Yt(.93,.84,5,24),"#c6916e",4.86,.7);else if(i===5)for(let n=-8;n<=8;n++){let s=t(new Yt(.12,.19,6,9),n%2?"#be8d4b":"#ffdda4",3.14,.26);s.position.x=n*.18,s.rotation.z=n*.041}else t(new Yt(1.18,1.1,4,32),"#e3a3af",2.2,.01),t(new Is(1.1,28,14),"#e3a3af",.24,.01).scale.y=.22,t(new Yt(1.2,1.17,3,24),"#d9af85",5.5,.75);t(new Yt(1.26,1.02,4.5,32),"#be8763",8.15,.8)}else if(i===3)t(new Is(.67,24,16),"#e8c290",.66,.62),t(new Yt(1.1,.32,8,22),"#d9ad86",5,.77);else{let n=i===2?.14:1.38,s=t(new Yt(i===2?.41:.74,n,6.5,32),i===2?"#f9ece5":_i[Gi().col],3.28,.04,1.24,.34);e.userData.bristles=s;for(let r=-4;r<=4;r++){let a=t(new Yt(.045,.03,5.7,6),i===2?"#ffe8db":"#572734",3.26,.03);a.position.x=r*n*.19,a.position.z=.36,a.rotation.z=r*.014}t(new Yt(1.24,1,4,24),"#e2b088",8.3,.78)}t(new Yt(1.67,1.23,30,40),"#481c33",24.4,.2);for(let n=0;n<5;n++)t(new Yt(1.33,1.33,.105,32),"#e9be88",12+n*.38,.7);for(let n=0;n<3;n++)t(new Ia(1.16,.075,8,30),"#c89254",8.1+n*.38,.65).rotation.x=Math.PI/2;return t(new Yt(1.47,1.43,1.85,40),"#bd8763",19,.64),t(new Yt(1.4,1.39,.65,32),"#edc887",11.33,.73),e}var Kr=!1;function uo(){let i=Rt();wt=Mc(i.spec[it],Mt()),Ie===3?(i.caps[it]&&(i.caps[it].visible=!1),i.nails[it].add(wt),wt.userData.moving=!0):ro.add(wt)}j("scope").onclick=()=>{Kr=!Kr,tm(Rt(),!Kr),kt=!0,Pn()};var gn="#fff0dc",lt=0,In=!1,de=null,yt=null,hs=[],Qr=[],Cv=[125,15,56,115,84,73],sm=["\u5E73\u7B46","\u7D30\u7B46","\u30C9\u30C3\u30C8","\u307C\u304B\u3057","\u30E9\u30E1","\u6D88\u3057\u30B4\u30E0"],Rv=Bp(()=>[Ie===3?gn:_i[Gi().col],Rt().spec[it],Mt()],i=>{Ie===3?(gn=i,Pn(),js()):(_i.includes(i)||(_i.push(i),bc.push(i)),$s({col:_i.indexOf(i)}))});j("ink").onclick=j("mixBase").onclick=Rv;Js("surface",i=>$s({finish:i}));function Pn(){j("ink").firstElementChild.style.background=gn,j("file").title=Gi().cap?"\u5148\u7AEF\u3092\u524A\u308B":"\u4ED8\u3051\u722A\u3067\u4F7F\u3048\u307E\u3059",j("scope").textContent=Kr?"\u6307\u3060\u3051":"\u624B\u5168\u4F53",j("file").classList.toggle("on",lt===6&&!In),j("file").disabled=!Gi().cap,j("filing").hidden=lt!==6,j("flow").disabled=lt===6,j("rotate").textContent=In?"\u63CF\u304F":"\u56DE\u8EE2",j("rotate").classList.toggle("on",In),j("wval").textContent=(+j("width").value*Rt().spec[it].W/512).toFixed(2)+"\u339C",j("fval").textContent=j("flow").value+"%",j("undo").disabled=!hs.length,j("redo").disabled=!Qr.length,on("tools",In?-1:lt)}function js(){if(yi(yt),yt=null,Ie===3){if(lt===6){yt=new Ht;for(let i=-1;i<=1;i++){let e=new at(new Un(.014,.002,22e-5),new rn({color:i?"#b9aeb9":"#743452",roughness:.93}));e.position.set(0,9e-4,36e-5+i*22e-5),yt.add(e)}}else yt=im(lt===2?3:lt===1?2:lt>=3?lt+1:1);yt.userData.bristles&&yt.userData.bristles.material.color.set(lt===5?"#f8e4cd":gn),yt.visible=!1,yt.userData.moving=!0,wt.add(yt)}}Zs("tools",sm,i=>{lt=i,In=!1,j("width").value=Cv[i],Pn(),js()});ti("tools").forEach((i,e)=>{let t=["M9 36H21L23 52Q15 54 7 52Z","M11 36H19Q18 49 15 56Q12 49 11 36","M14 36H16V46H14Z M20 50A5 5 0 1 1 10 50A5 5 0 1 1 20 50","M10 36Q1 53 15 54Q29 53 20 36Z","M11 36L4 50Q15 55 26 50L19 36Z","M9 36H21V51Q15 56 9 51Z"];i.innerHTML='<svg viewBox="0 0 30 58"><defs><linearGradient id="metal'+e+'"><stop stop-color="#986043"/><stop offset=".4" stop-color="#fff1ce"/><stop offset="1" stop-color="#a05c3c"/></linearGradient></defs><rect x="10" y="1" width="10" height="30" rx="4" fill="#472034"/><path fill="'+["#8d4a39","#672538","#ba8862","#e8b499","#be974e","#e5a6b0"][e]+'" d="'+t[e]+'"/><path fill="url(#metal'+e+')" d="M10 23H20L22 38H8Z"/></svg>'+sm[e]});j("width").oninput=j("flow").oninput=Pn;j("rotate").onclick=()=>{In=!In,Pn()};j("see").onclick=()=>ti("modes")[0].click();function Ru(){let i=document.createElement("canvas");return i.width=512,i.height=896,i}document.addEventListener("pointerdown",i=>{de&&!zt.contains(i.target)&&om()},!0);function Nu(){return{file:Mt().file,layer:Mt().layer}}function rm(i){Mt().file=i.file,j("film").textContent="",Jr(i.layer)}function io(){hs.push(Nu()),hs.length>15&&hs.shift(),Qr=[],Pn()}function Jr(i){Mt().layer=i,Ct.session()||co(Rt(),it),yi(wt),uo(),js(),Pn(),Ct.mark(),kt=!0}j("undo").onclick=()=>{hs.length&&(Qr.push(Nu()),rm(hs.pop()))};j("redo").onclick=()=>{Qr.length&&(hs.push(Nu()),rm(Qr.pop()))};j("clearArt").onclick=()=>{j("film").textContent="",io(),Jr(null)};for(let i of["force","angle"]){let e=j(i);e.oninput=()=>j(i+"Val").textContent=e.value+(i==="force"?"%":"\xB0"),e.oninput()}var ao=256*448;function Uu(i,e,t,n,s){Dp(i,256,n);let r=s||Ru(),a=r.getContext("2d"),o=r.mask||document.createElement("canvas");a.clearRect(0,0,512,896),s&&(r.mask=o),o.width!==256&&(o.width=256,o.height=448);let l=o.getContext("2d"),c=l.createImageData(256,448),u=t.slice(1).match(/../g).map(f=>parseInt(f,16)),h=r.heightMap??=new Uint16Array(ao);for(let f=0;f<ao;f++){let d=e?.heightMap?.[f]||0,x=Math.min(600-d,i[f]);h[f]=Math.round(d+x);let _=4*f;c.data[_]=u[0],c.data[_+1]=u[1],c.data[_+2]=u[2],c.data[_+3]=255*Np(x)}return l.putImageData(c,0,0),e&&a.drawImage(e,0,0),a.drawImage(o,0,0,512,896),r}j("coat").onclick=()=>{if(de)return;io();let i=85*j("flow").value/100;j("film").textContent="\u5747\u4E00 \u7D04"+Math.round(i)+" \xB5m",Jr(Uu(new Float32Array(ao).fill(i),Mt().layer,gn,0))};j("file").onclick=()=>{lt=6,In=!1,j("width").value=125,Pn(),js()};function Iv(i,e,t,n){if(i.fillStyle=gn,lt===4){for(let s=0;s<12;s++){let r=Math.random()*6.28,a=Math.random()**.5*n;i.fillStyle=s%4?gn:"#fff4c4",i.beginPath(),i.arc(e+a*Math.cos(r),t+a*Math.sin(r),.6+Math.random()*3,0,7),i.fill()}return}if(lt===3){let s=i.createRadialGradient(e,t,0,e,t,n);s.addColorStop(0,gn+"45"),s.addColorStop(1,gn+"00"),i.fillStyle=s}i.beginPath(),i.ellipse(e,t,n,lt===0?n*.36:n,0,0,7),i.fill()}function am(i){de.pointer=i;let e=zt.getBoundingClientRect(),t=new Pr;xn.updateMatrixWorld(),us.updateMatrixWorld(!0),t.setFromCamera(new We((i.clientX-e.left)/e.width*2-1,1-(i.clientY-e.top)/e.height*2),xn);let n=t.intersectObject(wt,!1)[0];if(!n||n.face.normal.z<=0||Math.max(n.face.a,n.face.b,n.face.c)>=2695){yt.visible=!1,kt=!0,de.last=null;return}let s=n.uv.x*512,r=n.uv.y*896,a=+j("width").value/2;if(de.action!=="draw"){Ct.runStroke(de,s,r),yt.visible=!0,yt.position.copy(wt.worldToLocal(n.point)),yt.rotation.set(.85,0,-.66,"ZXY");return}if(lt===6){yt.visible=!0,yt.position.copy(wt.worldToLocal(n.point));let w=+j("fileAngle").value*Math.PI/180;yt.rotation.set(w,0,(s/512-.5)*-.75,"ZXY"),kt=!0;let M=Rt().spec[it],R=de.last;if(de.last=[s,r],!R||r>896*2.8/(M.L+Mt().E))return;let D=Math.hypot((s-R[0])*M.W/512,(r-R[1])*(M.L+Mt().E)/896);if(!D||(de.file??=Mt().file?.slice()||new Float32Array(49),!Ip(de.file,R[0],s,D,a,w,+j("force").value/100,+j("grit").value,Mt().E)))return;de.mark=!0,j("film").textContent="\u6700\u5927 \u2212"+Math.max(...de.file).toFixed(2)+" mm";let y=Mc(M,{...Mt(),file:de.file},!1,wt.material);wt.geometry.dispose(),wt.geometry=y.geometry;for(let A of wt.children)A.userData.w&&(A.geometry=wt.geometry);y.children[0].material.dispose();return}if(Ct.guidedTip()&&lt!==5&&r-a>171&&!de.mark||lt===2&&de.mark)return;let[o,l,c]=de.last||[s,r,i.timeStamp],u=Rt().spec[it],h=Math.hypot((s-o)*u.W/512,(r-l)*(u.L+Mt().E)/896),f=lt<2,d=+j("angle").value,x=+j("eta").value,_=+j("force").value/100;i.pointerType==="pen"&&i.pressure>0&&(_=Math.min(1,_*2*i.pressure)),de.distance+=h;let m=Math.max(1,i.timeStamp-c);h>0&&(de.speed+=(Math.min(160,h*1e3/m)-de.speed)*(1-Math.exp(-m/32)));let p=Lp(_,d,de.speed,x,j("flow").value/100,de.distance);f&&(a*=p.width);let E=Math.max(1,Math.ceil(Math.hypot(s-o,r-l)/Math.max(1,a*(lt===4?.45:.16))));for(let w=1;w<=E;w++){let M=o+(s-o)*w/E,R=l+(r-l)*w/E;f?Up(de.field,M/2,R/2,Math.max(.85,a/2),Math.max(.85,a*(lt===0?p.aspect:1)/2),p.depth,.04+.09*_):Iv(de.c,M,R,a)}if(Ct.guidedTip()&&lt!==5)if(f){if(yp(de.field),!de.mark&&!de.field.some(w=>w>0)){de.last=[s,r,i.timeStamp];return}}else{let w=de.c;if(w.save(),w.globalCompositeOperation="destination-in",w.fillStyle="#fff",w.beginPath(),w.moveTo(0,0),w.lineTo(0,171),w.quadraticCurveTo(256,10,512,171),w.lineTo(512,0),w.fill(),w.restore(),!de.mark&&Math.min(r,l)-a>171){de.last=[s,r,i.timeStamp];return}}if(de.last=[s,r,i.timeStamp],de.mark=!0,yt.visible=!0,yt.position.copy(wt.worldToLocal(n.point)),yt.rotation.set(f?(90-d)*Math.PI/180:.86,0,-.86,"ZXY"),yt.scale.x=.001*Math.max(.28,Math.min(2,a/(lt===2?32:lt===1?17:75))),f)j("film").textContent=Math.round(de.speed)+" mm/s \u30FB \u7D04"+Math.round(p.depth)+" \xB5m",de.layer=Uu(de.field,Mt().layer,gn,0,de.layer);else{j("film").textContent="";let w=de.layer.getContext("2d");w.clearRect(0,0,512,896),Mt().layer&&w.drawImage(Mt().layer,0,0),w.save(),w.globalAlpha=j("flow").value/100,lt===5&&(w.globalCompositeOperation="destination-out"),w.drawImage(de.c.canvas,0,0),w.restore()}let b=wt.material.map,S=b.image.getContext("2d");S.drawImage(de.base,0,0),S.drawImage(de.layer,0,0),b.needsUpdate=!0,kt=!0}function om(){if(de){if(de.action!=="draw"){de.action==="rub"&&de.mark&&Ct.keepPass(),de.action==="light"&&de.mark&&(io(),Jr(de.layer)),yt.visible=!1,de=null,kt=!0;return}if(lt===6){de.mark&&(io(),Mt().file=de.file,Jr(Mt().layer)),yt&&(yt.visible=!1),kt=!0,de=null;return}if(de.mark){if(lt<2)de.layer=Uu(de.field,Mt().layer,gn,Math.round(24/Math.sqrt(+j("eta").value)));else if(Mt().layer?.heightMap){let i=de.layer.heightMap=Mt().layer.heightMap.slice();if(lt===5){let e=de.c.getImageData(0,0,512,896).data;for(let t=0;t<ao;t++){let n=8*((t>>8)*512+t%256);i[t]=Math.round(i[t]*(1-j("flow").value/100*(e[n+3]+e[n+7]+e[n+2051]+e[n+2055])/1020))}}}io(),Jr(de.layer)}de=null}}zt.addEventListener("pointerdown",i=>{if(Ie!==3||In||!wt||Ct.gesture()==="camera")return;if(de){Gn.set(de.id,de.pointer),lm();return}if(Gn.size)return;i.stopImmediatePropagation(),zt.setPointerCapture(i.pointerId);let e=Ct.gesture();if(de={action:e,pointer:i,distance:0,speed:10,id:i.pointerId},e!=="rub"){let t=em({...Mt(),layer:null});Object.assign(de,{field:new Float32Array(ao),c:Ru().getContext("2d"),layer:Ru(),base:t.image}),t.dispose()}am(i)},!0);zt.addEventListener("pointermove",i=>{de?.id===i.pointerId&&am(i)},!0);for(let i of["pointerup","pointercancel","lostpointercapture"])zt.addEventListener(i,e=>{de?.id===e.pointerId&&(i==="pointerup"?om():lm())},!0);function lm(){let i=de;de=null,i.action==="rub"?(Ct.rollback(i),yt.visible=!1):(yi(wt),uo(),js()),kt=!0,j("film").textContent=""}function ea(){j("play").innerHTML=Pu(ni?"pause":_n>=1?"reset":"play"),j("play").setAttribute("aria-label",ni?"\u4E00\u6642\u505C\u6B62":_n>=1?"\u3082\u3046\u4E00\u5EA6\u518D\u751F":"\u518D\u751F")}function Pv(){let i=Rt(),e=i.spec[it],t={...Gi(),cap:!0};bt&&(t.j=3,t.E=4,t.art=0),i.caps.forEach(n=>{n&&(n.visible=!1)}),Vi=Mc(e,t,!!bt),Vi.userData.moving=!0,i.nails[it].add(Vi),bt&&(ki=im(bt),ki.userData.moving=!0,i.nails[it].add(ki)),_n=0,yc=performance.now(),ni=!0,Eu=-1,ea(),on("demos",bt),Zs("steps",qs[bt][2],n=>{_n=n/4,ni=!1,oo(),ea()}),oo()}var Iu=i=>Math.max(0,Math.min(1,i)),mn=i=>(i=Iu(i),i*i*(3-2*i));function oo(){if(!Vi)return;let i=Rt(),e=i.spec[it],t=_n*4,n=Math.min(3,Math.floor(t)),s=t-n;if(Eu!==n&&(j("step").textContent=qs[bt][2][n],j("hint").textContent=qs[bt][3][n],on("steps",n),Eu=n),j("time").textContent=(_n*qs[bt][1]).toFixed(1)+" / "+qs[bt][1]+" \u79D2",j("progress").value=_n*1e3,!bt)Vi.position.set(.005*(1-mn(t)),.001*(1-mn(t)),.005*(1-mn(t-1))),Vi.rotation.set(.35*(1-mn(t-2)),0,.22*(1-mn(t)));else{let r=0,a=.5,o=0,l=_i[Gi().col];if(ki.visible=t<3,ei.fillStyle=bt===1?"#edc1b7":l,ei.fillRect(0,0,512,896),bt===1){let u=[0,-.63,.63],h=mn((s-.15)/.69);r=u[Math.min(2,n)],a=.028+.96*h,o=2.8*(1-mn(s/.15)+mn((s-.84)/.16)),ei.fillStyle=l;for(let f=0;f<3;f++){let d=Iu(t-f),x=(1-(.028+.96*mn((d-.15)/.69)))*896;if(d>.15){let _=(u[f]+1)*256,m=ei.createLinearGradient(_-105,0,_+105,0);[0,.055,.19,.79,.945,1].forEach((p,E)=>m.addColorStop(p,l+["00","db","ff","ff","db","00"][E])),ei.fillStyle=m,ei.beginPath(),ei.roundRect(_-105,x-24,210,950-x,24),ei.fill()}}ki.userData.bristles.scale.x=1.05+.4*(1-o/2.8)}else if(bt===2){let u=Iu(t/3);r=u*2-1,a=1-(170-314*u*(1-u))/896,Qp(ei,u),o=.9*(1-mn(t*6)+mn((t-2.9)*10))}else{let u=Math.min(5,Math.floor(t*3)),h=u*Math.PI/3,f=t<2?t*3-u:t-2,d=t<2?(.87-.52*mn((f-.3)/.36))*117:0;r=d*Math.cos(h)/256,a=1-(416+d*Math.sin(h))/896,o=2.25*(1-mn(f/.27)+mn((f-.68)/.32)),xc(ei,256,416,117,"#fff7e4",t>=2?6:u+ +(f>.46),t>2.34)}let c=Bi(e,3,4,r,a,!0);ki.position.set(c[0]*.001,c[1]*.001,(c[2]+.45+o)*.001),ki.rotation.set(bt===3?1.05:.65,r*.35,bt===2?-.78:-.28,"ZXY"),Lu.needsUpdate=!0}kt=!0}Zs("demos",qs.map(i=>i[0]),i=>{bt=i,jr()});j("play").onclick=()=>{_n>=1&&(_n=0),ni=!ni,ea()};j("restart").onclick=()=>{_n=0,ni=!0,ea(),oo()};j("progress").oninput=i=>{_n=+i.target.value/1e3,ni=!1,ea(),oo()};function cm(i){let e=Math.min(.27,(i-yc)/1e3);yc=i,Ie===2&&ni&&Vi&&!j("book").open&&(_n=Math.min(1,_n+e/qs[bt][1]),oo(),_n===1&&(ni=!1,ea())),Ie===0&&Rt()&&gi!==Vn&&(gi+=Math.sign(Vn-gi)*Math.min(Math.abs(Vn-gi),e*1.25),Rt().mixer.setTime(gi*1.11),kt=!0),kt&&(Ks.render(us,xn),kt=!1),requestAnimationFrame(cm)}Ct=Rp({protectLayer:i=>{let e=ti("tools")[5];e.disabled=i,e.title=i?"\u524D\u306E\u5C64\u3092\u4FDD\u8B77\u3057\u3066\u3044\u307E\u3059\u3002\u4FEE\u6B63\u306F\u300C\u623B\u3059\u300D\u3092\u4F7F\u3044\u307E\u3059\u3002":""},key:()=>vi+it,mode:()=>Ie,spec:()=>Rt().spec[it],solo:()=>wt,stored:i=>$r[i[0]][+i[1]],beginMode:()=>{Ie=3,Kr=!1,jr(),document.querySelector("aside").scrollTop=0},commit:i=>{$r[vi][it]=i,co(Rt(),it)},move:i=>{it=+i[1],Tc(i[0]),document.querySelector("aside").scrollTop=0},show:jr,remount:()=>{yi(wt),uo(),js(),kt=!0},note:Du,hand:()=>ti("modes")[0].click(),view:i=>ti("viewbar")[i].click(),tool:(i,e,t)=>{e&&(gn=e),ti("tools")[i]?.click(),i===6&&j("file").click(),t&&(j("width").value=t,Pn())},ink:()=>gn,setInk:i=>{gn=i,Pn()},render:()=>kt=!0,size:Sc,busy:()=>!!de});Tc("R");requestAnimationFrame(cm);var Kp=i=>i.normalize("NFKC").toLowerCase().replaceAll(/\s/g,""),Zr=(i,e)=>{let t=document.createElement(i);return t.textContent=e,t};function Fu(){if(!vc)return;let i=vc[Jp],e=Kp(j("search").value),t=j("items"),n=i.rows.filter(s=>Kp(s.join(" ")).includes(e));t.replaceChildren(Zr("p",n.length+"\u4EF6")),n.forEach(s=>{let r=document.createElement("details"),a=Zr("summary",s[1]);a.append(Zr("small",s[0])),r.append(a),s.slice(2,-1).forEach((o,l)=>{let c=Zr("p",o);c.prepend(Zr("b",i.labels[l])),r.append(c)});for(let o of s.at(-1).split(/\s+/)){let l=i.sources.find(c=>c[0]===o);if(l){let c=Zr("a",o+"\u3000"+l[1]+" \uFF0F "+l[2]);c.href=l[3],c.target="_blank",c.rel="noopener noreferrer",r.append(c)}}t.append(r)}),j("book").scrollTop=0}j("search").oninput=Fu;Js("filters",i=>{Jp=i,on("filters",i),Fu()});j("openbook").onclick=async()=>{if(j("book").showModal(),!vc)try{vc=await fetch("./book.json").then(i=>i.json()),Fu()}catch{j("items").textContent="\u8CC7\u6599\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002"}};j("close").onclick=()=>j("book").close();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
