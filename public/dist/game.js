(()=>{var qg=0,sp=1,Yg=2;var Fc=1,$g=2,Ti=3,oi=0,cn=1,ke=2,as=0,Tr=1,oc=2,rp=3,op=4,Zg=5,Ns=100,Kg=101,jg=102,Jg=103,Qg=104,tx=200,ex=201,nx=202,ix=203,zh=204,Hh=205,sx=206,rx=207,ox=208,ax=209,cx=210,lx=211,hx=212,ux=213,fx=214,Vh=0,Gh=1,Wh=2,Cr=3,Xh=4,qh=5,Yh=6,$h=7,tf=0,dx=1,px=2,ri=0,mx=1,gx=2,xx=3,_x=4,yx=5,vx=6,Mx=7,ap="attached",bx="detached",Tm=300,Ir=301,Pr=302,Zh=303,Kh=304,kc=306,Ii=1e3,Ai=1001,Uo=1002,$e=1003,ef=1004;var wr=1005;var Be=1006,Po=1007;var Tn=1008;var Pi=1009,Em=1010,Am=1011,Oo=1012,nf=1013,Os=1014,Zn=1015,Xo=1016,sf=1017,rf=1018,Lr=1020,Rm=35902,Cm=1021,Im=1022,dn=1023,Pm=1024,Lm=1025,Er=1026,Dr=1027,of=1028,af=1029,Dm=1030,cf=1031;var lf=1033,ec=33776,nc=33777,ic=33778,sc=33779,jh=35840,Jh=35841,Qh=35842,tu=35843,eu=36196,nu=37492,iu=37496,su=37808,ru=37809,ou=37810,au=37811,cu=37812,lu=37813,hu=37814,uu=37815,fu=37816,du=37817,pu=37818,mu=37819,gu=37820,xu=37821,rc=36492,_u=36494,yu=36495,Nm=36283,vu=36284,Mu=36285,bu=36286;var Nr=2300,Ur=2301,sh=2302,cp=2400,lp=2401,hp=2402,wx=2500;var Um=0,Bc=1,qo=2,Sx=3200,Tx=3201;var hf=0,Ex=1,ss="",fe="srgb",ln="srgb-linear",zc="linear",ue="srgb";var sr=7680;var Om=7682;var Fm=514;var up=519,Ax=512,Rx=513,Cx=514,km=515,Ix=516,Px=517,Lx=518,Dx=519,wu=35044,zs=35048;var fp="300 es",Ri=2e3,ac=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,Lo=Math.PI/180,Or=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function uf(i,t){return(i%t+t)%t}function Nx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ux(i,t,e){return i!==t?(e-i)/(t-i):0}function Do(i,t,e){return(1-e)*i+e*t}function Ox(i,t,e,n){return Do(i,t,1-Math.exp(-e*n))}function Fx(i,t=1){return t-Math.abs(uf(i,t*2)-t)}function kx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hx(i,t){return i+Math.random()*(t-i)}function Vx(i){return i*(.5-Math.random())}function Gx(i){i!==void 0&&(dp=i);let t=dp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wx(i){return i*Lo}function Xx(i){return i*Or}function qx(i){return(i&i-1)===0&&i!==0}function Yx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $x(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function he(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var tn={DEG2RAD:Lo,RAD2DEG:Or,generateUUID:Kn,clamp:Ye,euclideanModulo:uf,mapLinear:Nx,inverseLerp:Ux,lerp:Do,damp:Ox,pingpong:Fx,smoothstep:kx,smootherstep:Bx,randInt:zx,randFloat:Hx,randFloatSpread:Vx,seededRandom:Gx,degToRad:Wx,radToDeg:Xx,isPowerOfTwo:qx,ceilPowerOfTwo:Yx,floorPowerOfTwo:$x,setQuaternionFromProperEuler:Zx,normalize:he,denormalize:$n},Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],_=s[4],v=s[7],C=s[2],S=s[5],E=s[8];return r[0]=o*x+a*y+c*C,r[3]=o*m+a*_+c*S,r[6]=o*p+a*v+c*E,r[1]=l*x+h*y+u*C,r[4]=l*m+h*_+u*S,r[7]=l*p+h*v+u*E,r[2]=f*x+d*y+g*C,r[5]=f*m+d*_+g*S,r[8]=f*p+d*v+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rh.makeScale(t,e)),this}rotate(t){return this.premultiply(rh.makeRotation(-t)),this}translate(t,e){return this.premultiply(rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rh=new Ht;function Bm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kx(){let i=Fo("canvas");return i.style.display="block",i}var pp={};function Co(i){i in pp||(pp[i]=!0,console.warn(i))}function jx(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jx(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qx(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Yt={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=Ar(i.r),i.g=Ar(i.g),i.b=Ar(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ss?zc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mp=[.64,.33,.3,.6,.15,.06],gp=[.2126,.7152,.0722],xp=[.3127,.329],_p=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yp=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[ln]:{primaries:mp,whitePoint:xp,transfer:zc,toXYZ:_p,fromXYZ:yp,luminanceCoefficients:gp,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:mp,whitePoint:xp,transfer:ue,toXYZ:_p,fromXYZ:yp,luminanceCoefficients:gp,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}});var rr,Su=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rr===void 0&&(rr=Fo("canvas")),rr.width=t.width,rr.height=t.height;let n=rr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t_=0,cc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oh(s[o].image)):r.push(oh(s[o]))}else r=oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Su.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var e_=0,ze=class i extends cs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=Be,o=Tn,a=dn,c=Pi,l=i.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Kn(),this.name="",this.source=new cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Tm;ze.DEFAULT_ANISOTROPY=1;var se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(d+1)/2,C=(p+1)/2,S=(h+f)/4,E=(u+x)/4,A=(g+m)/4;return _>v&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=E/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tu=class extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new cc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends Tu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lc=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eu=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let C=Math.sqrt(_),S=Math.atan2(C,p*y);m=Math.sin(m*S)/C,a=Math.sin(a*S)/C}let v=a*y;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ah.copy(this).projectOnVector(t),this.sub(ah)}reflect(t){return this.sub(ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new P,vp=new Pe,kn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_o),Ta.subVectors(this.max,_o),or.subVectors(t.a,_o),ar.subVectors(t.b,_o),cr.subVectors(t.c,_o),Ji.subVectors(ar,or),Qi.subVectors(cr,ar),As.subVectors(or,cr);let e=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-As.z,As.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,As.z,0,-As.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-As.y,As.x,0];return!ch(e,or,ar,cr,Ta)||(e=[1,0,0,0,1,0,0,0,1],!ch(e,or,ar,cr,Ta))?!1:(Ea.crossVectors(Ji,Qi),e=[Ea.x,Ea.y,Ea.z],ch(e,or,ar,cr,Ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new P,new P,new P,new P,new P,new P,new P,new P],Xn=new P,Sa=new kn,or=new P,ar=new P,cr=new P,Ji=new P,Qi=new P,As=new P,_o=new P,Ta=new P,Ea=new P,Rs=new P;function ch(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=t.dot(Rs),l=e.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var n_=new kn,yo=new P,lh=new P,En=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(lh)),this.expandByPoint(yo.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new P,hh=new P,Aa=new P,ts=new P,uh=new P,Ra=new P,fh=new P,Fr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hh.copy(t).add(e).multiplyScalar(.5),Aa.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Aa),a=ts.dot(this.direction),c=-ts.dot(Aa),l=ts.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hh).addScaledVector(Aa,f),d}intersectSphere(t,e){vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,r){uh.subVectors(e,t),Ra.subVectors(n,t),fh.crossVectors(uh,Ra);let o=this.direction.dot(fh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,t);let c=a*this.direction.dot(Ra.crossVectors(ts,Ra));if(c<0)return null;let l=a*this.direction.dot(uh.cross(ts));if(l<0||c+l>o)return null;let h=-a*ts.dot(fh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i_,t,s_)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),es.crossVectors(n,wn),es.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),es.crossVectors(n,wn)),es.normalize(),Ca.crossVectors(wn,es),s[0]=es.x,s[4]=Ca.x,s[8]=wn.x,s[1]=es.y,s[5]=Ca.y,s[9]=wn.y,s[2]=es.z,s[6]=Ca.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],C=n[15],S=s[0],E=s[4],A=s[8],M=s[12],b=s[1],L=s[5],D=s[9],N=s[13],z=s[2],$=s[6],q=s[10],tt=s[14],X=s[3],rt=s[7],mt=s[11],ot=s[15];return r[0]=o*S+a*b+c*z+l*X,r[4]=o*E+a*L+c*$+l*rt,r[8]=o*A+a*D+c*q+l*mt,r[12]=o*M+a*N+c*tt+l*ot,r[1]=h*S+u*b+f*z+d*X,r[5]=h*E+u*L+f*$+d*rt,r[9]=h*A+u*D+f*q+d*mt,r[13]=h*M+u*N+f*tt+d*ot,r[2]=g*S+x*b+m*z+p*X,r[6]=g*E+x*L+m*$+p*rt,r[10]=g*A+x*D+m*q+p*mt,r[14]=g*M+x*N+m*tt+p*ot,r[3]=y*S+_*b+v*z+C*X,r[7]=y*E+_*L+v*$+C*rt,r[11]=y*A+_*D+v*q+C*mt,r[15]=y*M+_*N+v*tt+C*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,C=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,S=e*y+n*_+s*v+r*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=y*E,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*E,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,t[4]=_*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*E,t[8]=v*E,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*E,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*E,t[12]=C*E,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*E,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=c*l,_=c*h,v=c*u,C=n.x,S=n.y,E=n.z;return s[0]=(1-(x+p))*C,s[1]=(d+v)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+_)*E,s[9]=(m-y)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);let l=1/r,h=1/o,u=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ri){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===Ri)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ac)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ri){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,g,x;if(a===Ri)g=(o+r)*u,x=-2*u;else if(a===ac)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},lr=new P,qn=new Et,i_=new P(0,0,0),s_=new P(1,1,1),es=new P,Ca=new P,wn=new P,Mp=new Et,bp=new Pe,Qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bp.setFromEuler(this),this.setFromQuaternion(bp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var hc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r_=0,wp=new P,hr=new Pe,Mi=new Et,Ia=new P,vo=new P,o_=new P,a_=new Pe,Sp=new P(1,0,0),Tp=new P(0,1,0),Ep=new P(0,0,1),Ap={type:"added"},c_={type:"removed"},ur={type:"childadded",child:null},dh={type:"childremoved",child:null},Ee=class i extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Qe,n=new Pe,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ht}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Sp,t)}rotateY(t){return this.rotateOnAxis(Tp,t)}rotateZ(t){return this.rotateOnAxis(Ep,t)}translateOnAxis(t,e){return wp.copy(t).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sp,t)}translateY(t){return this.translateOnAxis(Tp,t)}translateZ(t){return this.translateOnAxis(Ep,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(vo,Ia,this.up):Mi.lookAt(Ia,vo,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Mi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ap),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c_),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ap),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,o_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,a_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new P(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new P,bi=new P,ph=new P,wi=new P,fr=new P,dr=new P,Rp=new P,mh=new P,gh=new P,xh=new P,_h=new se,yh=new se,vh=new se,rs=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),bi.subVectors(n,e),ph.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(bi),c=Yn.dot(ph),l=bi.dot(bi),h=bi.dot(ph),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return _h.setScalar(0),yh.setScalar(0),vh.setScalar(0),_h.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,n),vh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_h,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(vh,r.z),o}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),bi.subVectors(t,e),Yn.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Yn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),dr.subVectors(r,n),mh.subVectors(t,n);let c=fr.dot(mh),l=dr.dot(mh);if(c<=0&&l<=0)return e.copy(n);gh.subVectors(t,s);let h=fr.dot(gh),u=dr.dot(gh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(fr,o);xh.subVectors(t,r);let d=fr.dot(xh),g=dr.dot(xh);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(dr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Rp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Rp,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function Mh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=uf(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mh(o,r,t+1/3),this.g=Mh(o,r,t),this.b=Mh(o,r,t-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(t,e=fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){let n=zm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return Yt.fromWorkingColorSpace(an.copy(this),t),Math.round(Ye(an.r*255,0,255))*65536+Math.round(Ye(an.g*255,0,255))*256+Math.round(Ye(an.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=fe){Yt.fromWorkingColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Pa);let n=Do(ns.h,Pa.h,e),s=Do(ns.s,Pa.s,e),r=Do(ns.l,Pa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new pt;pt.NAMES=zm;var l_=0,pn=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Kn(),this.name="",this.blending=Tr,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Hh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zh&&(n.blendSrc=this.blendSrc),this.blendDst!==Hh&&(n.blendDst=this.blendDst),this.blendEquation!==Ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==up&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ae=class extends pn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new P,La=new Ct,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wu&&(t.usage=this.usage),t}};var uc=class extends Te{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var fc=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dc=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},h_=0,Fn=new Et,bh=new Ee,pr=new P,Sn=new kn,Mo=new kn,qe=new P,ye=class i extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bm(t)?dc:fc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Sn.min,Mo.min),Sn.expandByPoint(qe),qe.addVectors(Sn.max,Mo.max),Sn.expandByPoint(qe)):(Sn.expandByPoint(Mo.min),Sn.expandByPoint(Mo.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qe.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(t,l),qe.add(pr)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new P,c[A]=new P;let l=new P,h=new P,u=new P,f=new Ct,d=new Ct,g=new Ct,x=new P,m=new P;function p(A,M,b){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[A].add(x),a[M].add(x),a[b].add(x),c[A].add(m),c[M].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,M=y.length;A<M;++A){let b=y[A],L=b.start,D=b.count;for(let N=L,z=L+D;N<z;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new P,v=new P,C=new P,S=new P;function E(A){C.fromBufferAttribute(s,A),S.copy(C);let M=a[A];_.copy(M),_.sub(C.multiplyScalar(C.dot(M))).normalize(),v.crossVectors(S,M);let L=v.dot(c[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,L)}for(let A=0,M=y.length;A<M;++A){let b=y[A],L=b.start,D=b.count;for(let N=L,z=L+D;N<z;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cp=new Et,Cs=new Fr,Da=new En,Ip=new P,Na=new P,Ua=new P,Oa=new P,wh=new P,Fa=new P,Pp=new P,ka=new P,$t=class extends Ee{constructor(t=new ye,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(wh.fromBufferAttribute(u,t),o?Fa.addScaledVector(wh,h):Fa.addScaledVector(wh.sub(e),h))}e.add(Fa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(Da.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Da,Ip)===null||Cs.origin.distanceToSquared(Ip)>(t.far-t.near)**2))&&(Cp.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(Cp),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,C=_;v<C;v+=3){let S=a.getX(v),E=a.getX(v+1),A=a.getX(v+2);s=Ba(this,p,t,n,l,h,u,S,E,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Ba(this,o,t,n,l,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,C=_;v<C;v+=3){let S=v,E=v+1,A=v+2;s=Ba(this,p,t,n,l,h,u,S,E,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,v=m+2;s=Ba(this,o,t,n,l,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function u_(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===oi,a),c===null)return null;ka.copy(a),ka.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ka);return l<e.near||l>e.far?null:{distance:l,point:ka.clone(),object:i}}function Ba(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Na),i.getVertexPosition(c,Ua),i.getVertexPosition(l,Oa);let h=u_(i,t,e,n,Na,Ua,Oa,Pp);if(h){let u=new P;rs.getBarycoord(Pp,Na,Ua,Oa,u),s&&(h.uv=rs.getInterpolatedAttribute(s,a,c,l,u,new Ct)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,c,l,u,new Ct)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new P,materialIndex:0};rs.getNormal(Na,Ua,Oa,f.normal),h.face=f,h.barycoord=u}return h}var An=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(x,m,p,y,_,v,C,S,E,A,M){let b=v/E,L=C/A,D=v/2,N=C/2,z=S/2,$=E+1,q=A+1,tt=0,X=0,rt=new P;for(let mt=0;mt<q;mt++){let ot=mt*L-N;for(let Vt=0;Vt<$;Vt++){let ie=Vt*b-D;rt[x]=ie*y,rt[m]=ot*_,rt[p]=z,l.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=S>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Vt/E),u.push(1-mt/A),tt+=1}}for(let mt=0;mt<A;mt++)for(let ot=0;ot<E;ot++){let Vt=f+ot+$*mt,ie=f+ot+$*(mt+1),Z=f+(ot+1)+$*(mt+1),et=f+(ot+1)+$*mt;c.push(Vt,ie,et),c.push(ie,Z,et),X+=6}a.addGroup(d,X,M),d+=X,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function kr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=kr(i[e]);for(let s in n)t[s]=n[s]}return t}function f_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hm(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var ff={clone:kr,merge:fn},d_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends pn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d_,this.fragmentShader=p_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=f_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Br=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new P,Lp=new Ct,Dp=new Ct,Fe=class extends Br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Lp,Dp),e.subVectors(Dp,Lp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mr=-90,gr=1,Au=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new Fe(mr,gr,t,e);r.layers=this.layers,this.add(r);let o=new Fe(mr,gr,t,e);o.layers=this.layers,this.add(o);let a=new Fe(mr,gr,t,e);a.layers=this.layers,this.add(a);let c=new Fe(mr,gr,t,e);c.layers=this.layers,this.add(c);let l=new Fe(mr,gr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ac)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pc=class extends ze{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ir,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ru=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Be}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:as});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Tn&&(e.minFilter=Be),new Au(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Sh=new P,m_=new P,g_=new Ht,Ei=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sh.subVectors(n,e).cross(m_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||g_.getNormalMatrix(t),s=this.coplanarPoint(Sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new En,za=new P,ko=class{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,m-d,v-p).normalize(),n[1].setComponents(c+r,f+l,m+d,v+p).normalize(),n[2].setComponents(c+o,f+h,m+g,v+y).normalize(),n[3].setComponents(c-o,f-h,m-g,v-y).normalize(),n[4].setComponents(c-a,f-u,m-x,v-_).normalize(),e===Ri)n[5].setComponents(c+a,f+u,m+x,v+_).normalize();else if(e===ac)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(za.x=s.normal.x>0?t.max.x:t.min.x,za.y=s.normal.y>0?t.max.y:t.min.y,za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function x_(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Rn=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<l;_++){let v=_*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let _=y+l*p,v=y+l*(p+1),C=y+1+l*(p+1),S=y+1+l*p;d.push(_,v,S),d.push(v,C,S)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},__=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y_=`#ifdef USE_ALPHAHASH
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
#endif`,v_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E_=`#ifdef USE_BATCHING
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
#endif`,A_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P_=`#ifdef USE_IRIDESCENCE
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
#endif`,L_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H_=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,V_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G_=`vec3 transformedNormal = objectNormal;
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
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ry=`#ifdef USE_GRADIENTMAP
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
}`,oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ly=`uniform bool receiveShadow;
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
#endif`,hy=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,my=`PhysicalMaterial material;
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
#endif`,gy=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,xy=`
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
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
#endif`,yy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,My=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ay=`#if defined( USE_POINTS_UV )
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
#endif`,Ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Py=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zy=`#ifdef USE_NORMALMAP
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
#endif`,Hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nv=`float getShadowMask() {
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Tv=`#define DISTANCE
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
}`,Ev=`#define DISTANCE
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`uniform float scale;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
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
}`,Uv=`#define MATCAP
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
}`,Ov=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,Bv=`#define PHONG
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
}`,zv=`#define PHONG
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
}`,Hv=`#define STANDARD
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
}`,Vv=`#define STANDARD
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
}`,Gv=`#define TOON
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
}`,Wv=`#define TOON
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
}`,Xv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,Zv=`uniform float rotation;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:__,alphahash_pars_fragment:y_,alphamap_fragment:v_,alphamap_pars_fragment:M_,alphatest_fragment:b_,alphatest_pars_fragment:w_,aomap_fragment:S_,aomap_pars_fragment:T_,batching_pars_vertex:E_,batching_vertex:A_,begin_vertex:R_,beginnormal_vertex:C_,bsdfs:I_,iridescence_fragment:P_,bumpmap_pars_fragment:L_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:N_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:O_,color_fragment:F_,color_pars_fragment:k_,color_pars_vertex:B_,color_vertex:z_,common:H_,cube_uv_reflection_fragment:V_,defaultnormal_vertex:G_,displacementmap_pars_vertex:W_,displacementmap_vertex:X_,emissivemap_fragment:q_,emissivemap_pars_fragment:Y_,colorspace_fragment:$_,colorspace_pars_fragment:Z_,envmap_fragment:K_,envmap_common_pars_fragment:j_,envmap_pars_fragment:J_,envmap_pars_vertex:Q_,envmap_physical_pars_fragment:hy,envmap_vertex:ty,fog_vertex:ey,fog_pars_vertex:ny,fog_fragment:iy,fog_pars_fragment:sy,gradientmap_pars_fragment:ry,lightmap_pars_fragment:oy,lights_lambert_fragment:ay,lights_lambert_pars_fragment:cy,lights_pars_begin:ly,lights_toon_fragment:uy,lights_toon_pars_fragment:fy,lights_phong_fragment:dy,lights_phong_pars_fragment:py,lights_physical_fragment:my,lights_physical_pars_fragment:gy,lights_fragment_begin:xy,lights_fragment_maps:_y,lights_fragment_end:yy,logdepthbuf_fragment:vy,logdepthbuf_pars_fragment:My,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:wy,map_fragment:Sy,map_pars_fragment:Ty,map_particle_fragment:Ey,map_particle_pars_fragment:Ay,metalnessmap_fragment:Ry,metalnessmap_pars_fragment:Cy,morphinstance_vertex:Iy,morphcolor_vertex:Py,morphnormal_vertex:Ly,morphtarget_pars_vertex:Dy,morphtarget_vertex:Ny,normal_fragment_begin:Uy,normal_fragment_maps:Oy,normal_pars_fragment:Fy,normal_pars_vertex:ky,normal_vertex:By,normalmap_pars_fragment:zy,clearcoat_normal_fragment_begin:Hy,clearcoat_normal_fragment_maps:Vy,clearcoat_pars_fragment:Gy,iridescence_pars_fragment:Wy,opaque_fragment:Xy,packing:qy,premultiplied_alpha_fragment:Yy,project_vertex:$y,dithering_fragment:Zy,dithering_pars_fragment:Ky,roughnessmap_fragment:jy,roughnessmap_pars_fragment:Jy,shadowmap_pars_fragment:Qy,shadowmap_pars_vertex:tv,shadowmap_vertex:ev,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:ov,specularmap_fragment:av,specularmap_pars_fragment:cv,tonemapping_fragment:lv,tonemapping_pars_fragment:hv,transmission_fragment:uv,transmission_pars_fragment:fv,uv_pars_fragment:dv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:xv,background_frag:_v,backgroundCube_vert:yv,backgroundCube_frag:vv,cube_vert:Mv,cube_frag:bv,depth_vert:wv,depth_frag:Sv,distanceRGBA_vert:Tv,distanceRGBA_frag:Ev,equirect_vert:Av,equirect_frag:Rv,linedashed_vert:Cv,linedashed_frag:Iv,meshbasic_vert:Pv,meshbasic_frag:Lv,meshlambert_vert:Dv,meshlambert_frag:Nv,meshmatcap_vert:Uv,meshmatcap_frag:Ov,meshnormal_vert:Fv,meshnormal_frag:kv,meshphong_vert:Bv,meshphong_frag:zv,meshphysical_vert:Hv,meshphysical_frag:Vv,meshtoon_vert:Gv,meshtoon_frag:Wv,points_vert:Xv,points_frag:qv,shadow_vert:Yv,shadow_frag:$v,sprite_vert:Zv,sprite_frag:Kv},at={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},si={basic:{uniforms:fn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:fn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new pt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:fn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:fn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:fn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new pt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:fn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:fn([at.points,at.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:fn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:fn([at.common,at.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:fn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:fn([at.sprite,at.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:fn([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:fn([at.lights,at.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};si.physical={uniforms:fn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Ha={r:0,b:0,g:0},Ps=new Qe,jv=new Et;function Jv(i,t,e,n,s,r,o){let a=new pt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=g(y);v===null?p(a,c):v&&v.isColor&&(p(v,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===kc)?(h===void 0&&(h=new $t(new An(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:kr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ps.copy(_.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler(Ps)),h.material.toneMapped=Yt.getTransfer(v.colorSpace)!==ue,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $t(new Rn(2,2),new mn({name:"BackgroundMaterial",uniforms:kr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Ha,Hm(i)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m}}function Qv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,L,D,N,z){let $=!1,q=u(N,D,L);r!==q&&(r=q,l(r.object)),$=d(b,N,D,z),$&&g(b,N,D,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(b,L,D,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,L,D){let N=D.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let $=z[L.id];$===void 0&&($={},z[L.id]=$);let q=$[N];return q===void 0&&(q=f(c()),$[N]=q),q}function f(b){let L=[],D=[],N=[];for(let z=0;z<e;z++)L[z]=0,D[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,L,D,N){let z=r.attributes,$=L.attributes,q=0,tt=D.getAttributes();for(let X in tt)if(tt[X].location>=0){let mt=z[X],ot=$[X];if(ot===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),mt===void 0||mt.attribute!==ot||ot&&mt.data!==ot.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function g(b,L,D,N){let z={},$=L.attributes,q=0,tt=D.getAttributes();for(let X in tt)if(tt[X].location>=0){let mt=$[X];mt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor));let ot={};ot.attribute=mt,mt&&mt.data&&(ot.data=mt.data),z[X]=ot,q++}r.attributes=z,r.attributesNum=q,r.index=N}function x(){let b=r.newAttributes;for(let L=0,D=b.length;L<D;L++)b[L]=0}function m(b){p(b,0)}function p(b,L){let D=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;D[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),z[b]!==L&&(i.vertexAttribDivisor(b,L),z[b]=L)}function y(){let b=r.newAttributes,L=r.enabledAttributes;for(let D=0,N=L.length;D<N;D++)L[D]!==b[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function _(b,L,D,N,z,$,q){q===!0?i.vertexAttribIPointer(b,L,D,z,$):i.vertexAttribPointer(b,L,D,N,z,$)}function v(b,L,D,N){x();let z=N.attributes,$=D.getAttributes(),q=L.defaultAttributeValues;for(let tt in $){let X=$[tt];if(X.location>=0){let rt=z[tt];if(rt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),rt!==void 0){let mt=rt.normalized,ot=rt.itemSize,Vt=t.get(rt);if(Vt===void 0)continue;let ie=Vt.buffer,Z=Vt.type,et=Vt.bytesPerElement,yt=Z===i.INT||Z===i.UNSIGNED_INT||rt.gpuType===nf;if(rt.isInterleavedBufferAttribute){let ct=rt.data,st=ct.stride,wt=rt.offset;if(ct.isInstancedInterleavedBuffer){for(let It=0;It<X.locationSize;It++)p(X.location+It,ct.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let It=0;It<X.locationSize;It++)m(X.location+It);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let It=0;It<X.locationSize;It++)_(X.location+It,ot/X.locationSize,Z,mt,st*et,(wt+ot/X.locationSize*It)*et,yt)}else{if(rt.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)p(X.location+ct,rt.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ct=0;ct<X.locationSize;ct++)m(X.location+ct);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ct=0;ct<X.locationSize;ct++)_(X.location+ct,ot/X.locationSize,Z,mt,ot*et,ot/X.locationSize*ct*et,yt)}}else if(q!==void 0){let mt=q[tt];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(X.location,mt);break;case 3:i.vertexAttrib3fv(X.location,mt);break;case 4:i.vertexAttrib4fv(X.location,mt);break;default:i.vertexAttrib1fv(X.location,mt)}}}}y()}function C(){A();for(let b in n){let L=n[b];for(let D in L){let N=L[D];for(let z in N)h(N[z].object),delete N[z];delete L[D]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let D in L){let N=L[D];for(let z in N)h(N[z].object),delete N[z];delete L[D]}delete n[b.id]}function E(b){for(let L in n){let D=n[L];if(D[b.id]===void 0)continue;let N=D[b.id];for(let z in N)h(N[z].object),delete N[z];delete D[b.id]}}function A(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function tM(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function eM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==dn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===Xo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Pi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zn&&!A)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:S}}function nM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ei,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,_=y*4,v=p.clippingState||null;c.value=v,v=h(g,f,_,d);for(let C=0;C!==_;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function iM(i){let t=new WeakMap;function e(o,a){return a===Zh?o.mapping=Ir:a===Kh&&(o.mapping=Pr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zh||a===Kh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ru(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var zr=class extends Br{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sr=4,Np=[.125,.215,.35,.446,.526,.582],Us=20,Th=new zr,Up=new pt,Eh=null,Ah=0,Rh=0,Ch=!1,Ds=(1+Math.sqrt(5))/2,xr=1/Ds,Op=[new P(-Ds,xr,0),new P(Ds,xr,0),new P(-xr,0,Ds),new P(xr,0,Ds),new P(0,Ds,-xr),new P(0,Ds,xr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],mc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Eh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eh,Ah,Rh),this._renderer.xr.enabled=Ch,t.scissorTest=!1,Va(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===Pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:Xo,format:dn,colorSpace:ln,depthBuffer:!1},s=Fp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sM(r)),this._blurMaterial=rM(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Th)}_sceneToCubeUV(t,e,n,s){let a=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Up),h.toneMapping=ri,h.autoClear=!1;let d=new Ae({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new $t(new An,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Up),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Va(s,y*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ir||t.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Va(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Th)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Op[(s-r-1)%Op.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Us-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Us;m>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Us}`);let p=[],y=0;for(let E=0;E<Us;++E){let A=E/x,M=Math.exp(-A*A/2);p.push(M),E===0?y+=M:E<m&&(y+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],C=3*v*(s>_-Sr?s-_+Sr:0),S=4*(this._cubeSize-v);Va(e,C,S,3*v,2*v),c.setRenderTarget(e),c.render(u,Th)}};function sM(i){let t=[],e=[],n=[],s=i,r=i-Sr+1+Np.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Sr?c=Np[o-i+Sr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,A=S>2?0:-1,M=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];y.set(M,x*g*S),_.set(f,m*g*S);let b=[S,S,S,S,S,S];v.set(b,p*g*S)}let C=new ye;C.setAttribute("position",new Te(y,x)),C.setAttribute("uv",new Te(_,m)),C.setAttribute("faceIndex",new Te(v,p)),t.push(C),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fp(i,t,e){let n=new Li(i,t,e);return n.texture.mapping=kc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Va(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rM(i,t,e){let n=new Float32Array(Us),s=new P(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:df(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function kp(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:df(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Bp(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function df(){return`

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
	`}function oM(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zh||c===Kh,h=c===Ir||c===Pr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new mc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new mc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function aM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cM(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let C=y[_+0],S=y[_+1],E=y[_+2];f.push(C,S,S,E,E,C)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let C=_+0,S=_+1,E=_+2;f.push(C,S,S,E,E,C)}}else return;let m=new(Bm(f)?dc:fc)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function lM(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function uM(i,t,e){let n=new WeakMap,s=new se;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*C*4*u),E=new lc(S,v,C,u);E.type=Zn,E.needsUpdate=!0;let A=_*4;for(let b=0;b<u;b++){let L=m[b],D=p[b],N=y[b],z=v*C*4*b;for(let $=0;$<L.count;$++){let q=$*A;d===!0&&(s.fromBufferAttribute(L,$),S[z+q+0]=s.x,S[z+q+1]=s.y,S[z+q+2]=s.z,S[z+q+3]=0),g===!0&&(s.fromBufferAttribute(D,$),S[z+q+4]=s.x,S[z+q+5]=s.y,S[z+q+6]=s.z,S[z+q+7]=0),x===!0&&(s.fromBufferAttribute(N,$),S[z+q+8]=s.x,S[z+q+9]=s.y,S[z+q+10]=s.z,S[z+q+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Ct(v,C)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function fM(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var gc=class extends ze{constructor(t,e,n,s,r,o,a,c,l,h=Er){if(h!==Er&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Er&&(n=Os),n===void 0&&h===Dr&&(n=Lr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=c!==void 0?c:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gm=new ze,zp=new gc(1,1),Wm=new lc,Xm=new Eu,qm=new pc,Hp=[],Vp=[],Gp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function Zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=Vp[t];e===void 0&&(e=new Int32Array(t),Vp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function mM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function gM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function xM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Xp.set(n),i.uniformMatrix2fv(this.addr,!1,Xp),Ve(e,n)}}function _M(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),Ve(e,n)}}function yM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Gp.set(n),i.uniformMatrix4fv(this.addr,!1,Gp),Ve(e,n)}}function vM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function MM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function bM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function wM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function SM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function TM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function EM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function AM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function RM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zp.compareFunction=km,r=zp):r=Gm,e.setTexture2D(t||r,s)}function CM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xm,s)}function IM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qm,s)}function PM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wm,s)}function LM(i){switch(i){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return xM;case 35675:return _M;case 35676:return yM;case 5124:case 35670:return vM;case 35667:case 35671:return MM;case 35668:case 35672:return bM;case 35669:case 35673:return wM;case 5125:return SM;case 36294:return TM;case 36295:return EM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return PM}}function DM(i,t){i.uniform1fv(this.addr,t)}function NM(i,t){let e=Zr(t,this.size,2);i.uniform2fv(this.addr,e)}function UM(i,t){let e=Zr(t,this.size,3);i.uniform3fv(this.addr,e)}function OM(i,t){let e=Zr(t,this.size,4);i.uniform4fv(this.addr,e)}function FM(i,t){let e=Zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kM(i,t){let e=Zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function BM(i,t){let e=Zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zM(i,t){i.uniform1iv(this.addr,t)}function HM(i,t){i.uniform2iv(this.addr,t)}function VM(i,t){i.uniform3iv(this.addr,t)}function GM(i,t){i.uniform4iv(this.addr,t)}function WM(i,t){i.uniform1uiv(this.addr,t)}function XM(i,t){i.uniform2uiv(this.addr,t)}function qM(i,t){i.uniform3uiv(this.addr,t)}function YM(i,t){i.uniform4uiv(this.addr,t)}function $M(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gm,r[o])}function ZM(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xm,r[o])}function KM(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qm,r[o])}function jM(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wm,r[o])}function JM(i){switch(i){case 5126:return DM;case 35664:return NM;case 35665:return UM;case 35666:return OM;case 35674:return FM;case 35675:return kM;case 35676:return BM;case 5124:case 35670:return zM;case 35667:case 35671:return HM;case 35668:case 35672:return VM;case 35669:case 35673:return GM;case 5125:return WM;case 36294:return XM;case 36295:return qM;case 36296:return YM;case 35678:case 36198:case 36298:case 36306:case 35682:return $M;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return jM}}var Cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=LM(e.type)}},Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=JM(e.type)}},Pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function qp(i,t){i.seq.push(t),i.map[t.id]=t}function QM(i,t,e){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qp(e,l===void 0?new Cu(a,i,t):new Iu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Pu(a),qp(e,u)),e=u}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);QM(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t1=37297,e1=0;function n1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $p=new Ht;function i1(i){Yt._getMatrix($p,Yt.workingColorSpace,i);let t=`mat3( ${$p.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case zc:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+n1(i.getShaderSource(t),o)}else return s}function s1(i,t){let e=i1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function r1(i,t){let e;switch(t){case mx:e="Linear";break;case gx:e="Reinhard";break;case xx:e="Cineon";break;case _x:e="ACESFilmic";break;case vx:e="AgX";break;case Mx:e="Neutral";break;case yx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ga=new P;function o1(){Yt.getLuminanceCoefficients(Ga);let i=Ga.x.toFixed(4),t=Ga.y.toFixed(4),e=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function c1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Io(i){return i!==""}function Kp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(h1,f1)}var u1=new Map;function f1(i,t){let e=Wt[t];if(e===void 0){let n=u1.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lu(e)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jp(i){return i.replace(d1,p1)}function p1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function m1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$g?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function g1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ir:case Pr:t="ENVMAP_TYPE_CUBE";break;case kc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Pr&&(t="ENVMAP_MODE_REFRACTION"),t}function _1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tf:t="ENVMAP_BLENDING_MULTIPLY";break;case dx:t="ENVMAP_BLENDING_MIX";break;case px:t="ENVMAP_BLENDING_ADD";break}return t}function y1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function v1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=m1(e),l=g1(e),h=x1(e),u=_1(e),f=y1(e),d=a1(e),g=c1(r),x=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Io).join(`
`),p.length>0&&(p+=`
`)):(m=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),p=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ri?r1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,s1("linearToOutputTexel",e.outputColorSpace),o1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),o=Lu(o),o=Kp(o,e),o=jp(o,e),a=Lu(a),a=Kp(a,e),a=jp(a,e),o=Jp(o),a=Jp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+a,C=Yp(s,s.VERTEX_SHADER,_),S=Yp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(L){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(C).trim(),z=s.getShaderInfoLog(S).trim(),$=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,S);else{let tt=Zp(s,C,"vertex"),X=Zp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+tt+`
`+X)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||z==="")&&(q=!1);q&&(L.diagnostics={runnable:$,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(C),s.deleteShader(S),A=new Rr(s,x),M=l1(s,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,t1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=S,this}var M1=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nu(t),e.set(t,n)),n}},Nu=class{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}};function b1(i,t,e,n,s,r,o){let a=new hc,c=new Du,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,L,D,N){let z=D.fog,$=N.geometry,q=M.isMeshStandardMaterial?D.environment:null,tt=(M.isMeshStandardMaterial?e:t).get(M.envMap||q),X=tt&&tt.mapping===kc?tt.image.height:null,rt=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ot=mt!==void 0?mt.length:0,Vt=0;$.morphAttributes.position!==void 0&&(Vt=1),$.morphAttributes.normal!==void 0&&(Vt=2),$.morphAttributes.color!==void 0&&(Vt=3);let ie,Z,et,yt;if(rt){let le=si[rt];ie=le.vertexShader,Z=le.fragmentShader}else ie=M.vertexShader,Z=M.fragmentShader,c.update(M),et=c.getVertexShaderID(M),yt=c.getFragmentShaderID(M);let ct=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),wt=N.isInstancedMesh===!0,It=N.isBatchedMesh===!0,Xt=!!M.map,Ot=!!M.matcap,pe=!!tt,k=!!M.aoMap,hn=!!M.lightMap,Kt=!!M.bumpMap,jt=!!M.normalMap,Lt=!!M.displacementMap,be=!!M.emissiveMap,Pt=!!M.metalnessMap,I=!!M.roughnessMap,w=M.anisotropy>0,H=M.clearcoat>0,j=M.dispersion>0,Q=M.iridescence>0,K=M.sheen>0,St=M.transmission>0,ht=w&&!!M.anisotropyMap,gt=H&&!!M.clearcoatMap,Qt=H&&!!M.clearcoatNormalMap,nt=H&&!!M.clearcoatRoughnessMap,xt=Q&&!!M.iridescenceMap,Dt=Q&&!!M.iridescenceThicknessMap,Ft=K&&!!M.sheenColorMap,_t=K&&!!M.sheenRoughnessMap,Jt=!!M.specularMap,Gt=!!M.specularColorMap,ge=!!M.specularIntensityMap,O=St&&!!M.transmissionMap,lt=St&&!!M.thicknessMap,Y=!!M.gradientMap,J=!!M.alphaMap,dt=M.alphaTest>0,ut=!!M.alphaHash,Bt=!!M.extensions,Ce=ri;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let rn={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:Z,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:yt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:It,batchingColor:It&&N._colorsTexture!==null,instancing:wt,instancingColor:wt&&N.instanceColor!==null,instancingMorph:wt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ln,alphaToCoverage:!!M.alphaToCoverage,map:Xt,matcap:Ot,envMap:pe,envMapMode:pe&&tt.mapping,envMapCubeUVHeight:X,aoMap:k,lightMap:hn,bumpMap:Kt,normalMap:jt,displacementMap:f&&Lt,emissiveMap:be,normalMapObjectSpace:jt&&M.normalMapType===Ex,normalMapTangentSpace:jt&&M.normalMapType===hf,metalnessMap:Pt,roughnessMap:I,anisotropy:w,anisotropyMap:ht,clearcoat:H,clearcoatMap:gt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:nt,dispersion:j,iridescence:Q,iridescenceMap:xt,iridescenceThicknessMap:Dt,sheen:K,sheenColorMap:Ft,sheenRoughnessMap:_t,specularMap:Jt,specularColorMap:Gt,specularIntensityMap:ge,transmission:St,transmissionMap:O,thicknessMap:lt,gradientMap:Y,opaque:M.transparent===!1&&M.blending===Tr&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:dt,alphaHash:ut,combine:M.combine,mapUv:Xt&&x(M.map.channel),aoMapUv:k&&x(M.aoMap.channel),lightMapUv:hn&&x(M.lightMap.channel),bumpMapUv:Kt&&x(M.bumpMap.channel),normalMapUv:jt&&x(M.normalMap.channel),displacementMapUv:Lt&&x(M.displacementMap.channel),emissiveMapUv:be&&x(M.emissiveMap.channel),metalnessMapUv:Pt&&x(M.metalnessMap.channel),roughnessMapUv:I&&x(M.roughnessMap.channel),anisotropyMapUv:ht&&x(M.anisotropyMap.channel),clearcoatMapUv:gt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(M.sheenRoughnessMap.channel),specularMapUv:Jt&&x(M.specularMap.channel),specularColorMapUv:Gt&&x(M.specularColorMap.channel),specularIntensityMapUv:ge&&x(M.specularIntensityMap.channel),transmissionMapUv:O&&x(M.transmissionMap.channel),thicknessMapUv:lt&&x(M.thicknessMap.channel),alphaMapUv:J&&x(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(jt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!$.attributes.uv&&(Xt||J),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:st,skinning:N.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Vt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Xt&&M.map.isVideoTexture===!0&&Yt.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ke,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return rn.vertexUv1s=l.has(1),rn.vertexUv2s=l.has(2),rn.vertexUv3s=l.has(3),l.clear(),rn}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=g[M.type],L;if(b){let D=si[b];L=ff.clone(D.uniforms)}else L=M.uniforms;return L}function C(M,b){let L;for(let D=0,N=h.length;D<N;D++){let z=h[D];if(z.cacheKey===b){L=z,++L.usedTimes;break}}return L===void 0&&(L=new v1(i,b,M,r),h.push(L)),L}function S(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function w1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function S1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function em(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||S1),n.length>1&&n.sort(f||tm),s.length>1&&s.sort(f||tm)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function T1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new em,i.set(n,[o])):s>=r.length?(o=new em,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function E1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new pt};break;case"SpotLight":e={position:new P,direction:new P,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function A1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var R1=0;function C1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I1(i){let t=new E1,e=A1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Et,o=new Et;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,C=0,S=0,E=0;l.sort(C1);for(let M=0,b=l.length;M<b;M++){let L=l[M],D=L.color,N=L.intensity,z=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],N);E++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let tt=L.shadow,X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=q,d++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(D).multiplyScalar(N),q.distance=z,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[x]=q;let tt=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,tt.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[x]=tt.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=$,v++}x++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(D).multiplyScalar(N),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=q,m++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let tt=L.shadow,X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,X.shadowCameraNear=tt.camera.near,X.shadowCameraFar=tt.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,_++}n.point[g]=q,g++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(N),q.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==C||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-S,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=C,A.numLightProbes=E,n.version=R1++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function nm(i){let t=new I1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function P1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nm(i),t.set(s,[a])):r>=o.length?(a=new nm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Uu=class extends pn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ou=class extends pn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`;function N1(i,t,e){let n=new ko,s=new Ct,r=new Ct,o=new se,a=new Uu({depthPacking:Tx}),c=new Ou,l={},h=e.maxTextureSize,u={[oi]:cn,[cn]:oi,[ke]:ke},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:L1,fragmentShader:D1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let p=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(as),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==Ti&&this.type===Ti,z=p===Ti&&this.type!==Ti;for(let $=0,q=S.length;$<q;$++){let tt=S[$],X=tt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let rt=X.getFrameExtents();if(s.multiply(rt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,X.mapSize.y=r.y)),X.map===null||N===!0||z===!0){let ot=this.type!==Ti?{minFilter:$e,magFilter:$e}:{};X.map!==null&&X.map.dispose(),X.map=new Li(s.x,s.y,ot),X.map.texture.name=tt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let mt=X.getViewportCount();for(let ot=0;ot<mt;ot++){let Vt=X.getViewport(ot);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),D.viewport(o),X.updateMatrices(tt,ot),n=X.getFrustum(),v(E,A,X.camera,tt,this.type)}X.isPointLightShadow!==!0&&this.type===Ti&&y(X,A),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,L)};function y(S,E){let A=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Li(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,A,d,x,null)}function _(S,E,A,M){let b=null,L=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)b=L;else if(b=A.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=b.uuid,N=E.uuid,z=l[D];z===void 0&&(z={},l[D]=z);let $=z[N];$===void 0&&($=b.clone(),z[N]=$,E.addEventListener("dispose",C)),b=$}if(b.visible=E.visible,b.wireframe=E.wireframe,M===Ti?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=A}return b}function v(S,E,A,M,b){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Ti)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let N=t.update(S),z=S.material;if(Array.isArray(z)){let $=N.groups;for(let q=0,tt=$.length;q<tt;q++){let X=$[q],rt=z[X.materialIndex];if(rt&&rt.visible){let mt=_(S,rt,M,b);S.onBeforeShadow(i,S,E,A,N,mt,X),i.renderBufferDirect(A,null,N,mt,S,X),S.onAfterShadow(i,S,E,A,N,mt,X)}}}else if(z.visible){let $=_(S,z,M,b);S.onBeforeShadow(i,S,E,A,N,$,null),i.renderBufferDirect(A,null,N,$,S,null),S.onAfterShadow(i,S,E,A,N,$,null)}}let D=S.children;for(let N=0,z=D.length;N<z;N++)v(D[N],E,A,M,b)}function C(S){S.target.removeEventListener("dispose",C);for(let A in l){let M=l[A],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var U1={[Vh]:Gh,[Wh]:Yh,[Xh]:$h,[Cr]:qh,[Gh]:Vh,[Yh]:Wh,[$h]:Xh,[qh]:Cr};function O1(i,t){function e(){let O=!1,lt=new se,Y=null,J=new se(0,0,0,0);return{setMask:function(dt){Y!==dt&&!O&&(i.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){O=dt},setClear:function(dt,ut,Bt,Ce,rn){rn===!0&&(dt*=Ce,ut*=Ce,Bt*=Ce),lt.set(dt,ut,Bt,Ce),J.equals(lt)===!1&&(i.clearColor(dt,ut,Bt,Ce),J.copy(lt))},reset:function(){O=!1,Y=null,J.set(-1,0,0,0)}}}function n(){let O=!1,lt=!1,Y=null,J=null,dt=null;return{setReversed:function(ut){if(lt!==ut){let Bt=t.get("EXT_clip_control");lt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Ce=dt;dt=null,this.setClear(Ce)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?ct(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!O&&(i.depthMask(ut),Y=ut)},setFunc:function(ut){if(lt&&(ut=U1[ut]),J!==ut){switch(ut){case Vh:i.depthFunc(i.NEVER);break;case Gh:i.depthFunc(i.ALWAYS);break;case Wh:i.depthFunc(i.LESS);break;case Cr:i.depthFunc(i.LEQUAL);break;case Xh:i.depthFunc(i.EQUAL);break;case qh:i.depthFunc(i.GEQUAL);break;case Yh:i.depthFunc(i.GREATER);break;case $h:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ut}},setLocked:function(ut){O=ut},setClear:function(ut){dt!==ut&&(lt&&(ut=1-ut),i.clearDepth(ut),dt=ut)},reset:function(){O=!1,Y=null,J=null,dt=null,lt=!1}}}function s(){let O=!1,lt=null,Y=null,J=null,dt=null,ut=null,Bt=null,Ce=null,rn=null;return{setTest:function(le){O||(le?ct(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(le){lt!==le&&!O&&(i.stencilMask(le),lt=le)},setFunc:function(le,Gn,xi){(Y!==le||J!==Gn||dt!==xi)&&(i.stencilFunc(le,Gn,xi),Y=le,J=Gn,dt=xi)},setOp:function(le,Gn,xi){(ut!==le||Bt!==Gn||Ce!==xi)&&(i.stencilOp(le,Gn,xi),ut=le,Bt=Gn,Ce=xi)},setLocked:function(le){O=le},setClear:function(le){rn!==le&&(i.clearStencil(le),rn=le)},reset:function(){O=!1,lt=null,Y=null,J=null,dt=null,ut=null,Bt=null,Ce=null,rn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,C=null,S=null,E=new pt(0,0,0),A=0,M=!1,b=null,L=null,D=null,N=null,z=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,tt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=tt>=2);let rt=null,mt={},ot=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),ie=new se().fromArray(ot),Z=new se().fromArray(Vt);function et(O,lt,Y,J){let dt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(O,ut),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<Y;Bt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(lt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ut}let yt={};yt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Cr),Kt(!1),jt(sp),ct(i.CULL_FACE),k(as);function ct(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function st(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function wt(O,lt){return u[O]!==lt?(i.bindFramebuffer(O,lt),u[O]=lt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function It(O,lt){let Y=d,J=!1;if(O){Y=f.get(lt),Y===void 0&&(Y=[],f.set(lt,Y));let dt=O.textures;if(Y.length!==dt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Bt=dt.length;ut<Bt;ut++)Y[ut]=i.COLOR_ATTACHMENT0+ut;Y.length=dt.length,J=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,J=!0);J&&i.drawBuffers(Y)}function Xt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Ot={[Ns]:i.FUNC_ADD,[Kg]:i.FUNC_SUBTRACT,[jg]:i.FUNC_REVERSE_SUBTRACT};Ot[Jg]=i.MIN,Ot[Qg]=i.MAX;let pe={[tx]:i.ZERO,[ex]:i.ONE,[nx]:i.SRC_COLOR,[zh]:i.SRC_ALPHA,[cx]:i.SRC_ALPHA_SATURATE,[ox]:i.DST_COLOR,[sx]:i.DST_ALPHA,[ix]:i.ONE_MINUS_SRC_COLOR,[Hh]:i.ONE_MINUS_SRC_ALPHA,[ax]:i.ONE_MINUS_DST_COLOR,[rx]:i.ONE_MINUS_DST_ALPHA,[lx]:i.CONSTANT_COLOR,[hx]:i.ONE_MINUS_CONSTANT_COLOR,[ux]:i.CONSTANT_ALPHA,[fx]:i.ONE_MINUS_CONSTANT_ALPHA};function k(O,lt,Y,J,dt,ut,Bt,Ce,rn,le){if(O===as){x===!0&&(st(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),O!==Zg){if(O!==m||le!==M){if((p!==Ns||v!==Ns)&&(i.blendEquation(i.FUNC_ADD),p=Ns,v=Ns),le)switch(O){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.ONE,i.ONE);break;case rp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case op:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case op:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,_=null,C=null,S=null,E.set(0,0,0),A=0,m=O,M=le}return}dt=dt||lt,ut=ut||Y,Bt=Bt||J,(lt!==p||dt!==v)&&(i.blendEquationSeparate(Ot[lt],Ot[dt]),p=lt,v=dt),(Y!==y||J!==_||ut!==C||Bt!==S)&&(i.blendFuncSeparate(pe[Y],pe[J],pe[ut],pe[Bt]),y=Y,_=J,C=ut,S=Bt),(Ce.equals(E)===!1||rn!==A)&&(i.blendColor(Ce.r,Ce.g,Ce.b,rn),E.copy(Ce),A=rn),m=O,M=!1}function hn(O,lt){O.side===ke?st(i.CULL_FACE):ct(i.CULL_FACE);let Y=O.side===cn;lt&&(Y=!Y),Kt(Y),O.blending===Tr&&O.transparent===!1?k(as):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let J=O.stencilWrite;a.setTest(J),J&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),be(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function jt(O){O!==qg?(ct(i.CULL_FACE),O!==L&&(O===sp?i.cullFace(i.BACK):O===Yg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),L=O}function Lt(O){O!==D&&(q&&i.lineWidth(O),D=O)}function be(O,lt,Y){O?(ct(i.POLYGON_OFFSET_FILL),(N!==lt||z!==Y)&&(i.polygonOffset(lt,Y),N=lt,z=Y)):st(i.POLYGON_OFFSET_FILL)}function Pt(O){O?ct(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function I(O){O===void 0&&(O=i.TEXTURE0+$-1),rt!==O&&(i.activeTexture(O),rt=O)}function w(O,lt,Y){Y===void 0&&(rt===null?Y=i.TEXTURE0+$-1:Y=rt);let J=mt[Y];J===void 0&&(J={type:void 0,texture:void 0},mt[Y]=J),(J.type!==O||J.texture!==lt)&&(rt!==Y&&(i.activeTexture(Y),rt=Y),i.bindTexture(O,lt||yt[O]),J.type=O,J.texture=lt)}function H(){let O=mt[rt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(O){ie.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ie.copy(O))}function _t(O){Z.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function Jt(O,lt){let Y=l.get(lt);Y===void 0&&(Y=new WeakMap,l.set(lt,Y));let J=Y.get(O);J===void 0&&(J=i.getUniformBlockIndex(lt,O.name),Y.set(O,J))}function Gt(O,lt){let J=l.get(lt).get(O);c.get(lt)!==J&&(i.uniformBlockBinding(lt,J,O.__bindingPointIndex),c.set(lt,J))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,mt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,C=null,S=null,E=new pt(0,0,0),A=0,M=!1,b=null,L=null,D=null,N=null,z=null,ie.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:st,bindFramebuffer:wt,drawBuffers:It,useProgram:Xt,setBlending:k,setMaterial:hn,setFlipSided:Kt,setCullFace:jt,setLineWidth:Lt,setPolygonOffset:be,setScissorTest:Pt,activeTexture:I,bindTexture:w,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:Q,texImage2D:xt,texImage3D:Dt,updateUBOMapping:Jt,uniformBlockBinding:Gt,texStorage2D:Qt,texStorage3D:nt,texSubImage2D:K,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Ft,viewport:_t,reset:ge}}function im(i,t,e,n){let s=F1(n);switch(e){case Cm:return i*t;case Pm:return i*t;case Lm:return i*t*2;case of:return i*t/s.components*s.byteLength;case af:return i*t/s.components*s.byteLength;case Dm:return i*t*2/s.components*s.byteLength;case cf:return i*t*2/s.components*s.byteLength;case Im:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case lf:return i*t*4/s.components*s.byteLength;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jh:case tu:return Math.max(i,16)*Math.max(t,8)/4;case jh:case Qh:return Math.max(i,8)*Math.max(t,8)/2;case eu:case nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case iu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case su:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ou:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case du:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rc:case _u:case yu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nm:case vu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mu:case bu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F1(i){switch(i){case Pi:case Em:return{byteLength:1,components:1};case Oo:case Am:case Xo:return{byteLength:2,components:1};case sf:case rf:return{byteLength:2,components:4};case Os:case nf:case Zn:return{byteLength:4,components:1};case Rm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function k1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return d?new OffscreenCanvas(I,w):Fo("canvas")}function x(I,w,H){let j=1,Q=Pt(I);if((Q.width>H||Q.height>H)&&(j=H/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(j*Q.width),St=Math.floor(j*Q.height);u===void 0&&(u=g(K,St));let ht=w?g(K,St):u;return ht.width=K,ht.height=St,ht.getContext("2d").drawImage(I,0,0,K,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+St+")."),ht}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,w,H,j,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=w;if(w===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),w===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),w===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),w===i.RGBA){let St=Q?zc:Yt.getTransfer(j);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=St===ue?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(I,w){let H;return I?w===null||w===Os||w===Lr?H=i.DEPTH24_STENCIL8:w===Zn?H=i.DEPTH32F_STENCIL8:w===Oo&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Os||w===Lr?H=i.DEPTH_COMPONENT24:w===Zn?H=i.DEPTH_COMPONENT32F:w===Oo&&(H=i.DEPTH_COMPONENT16),H}function C(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==$e&&I.minFilter!==Be?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),A(w),w.isVideoTexture&&h.delete(w)}function E(I){let w=I.target;w.removeEventListener("dispose",E),b(w)}function A(I){let w=n.get(I);if(w.__webglInit===void 0)return;let H=I.source,j=f.get(H);if(j){let Q=j[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(I),Object.keys(j).length===0&&f.delete(H)}n.remove(I)}function M(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let H=I.source,j=f.get(H);delete j[w.__cacheKey],o.memory.textures--}function b(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let Q=0;Q<w.__webglFramebuffer[j].length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[j][Q]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=I.textures;for(let j=0,Q=H.length;j<Q;j++){let K=n.get(H[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[j])}n.remove(I)}let L=0;function D(){L=0}function N(){let I=L;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function z(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function $(I,w){let H=n.get(I);if(I.isVideoTexture&&Lt(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){let j=I.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,I,w);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function q(I,w){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Z(H,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function tt(I,w){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Z(H,I,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function X(I,w){let H=n.get(I);if(I.version>0&&H.__version!==I.version){et(H,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let rt={[Ii]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},mt={[$e]:i.NEAREST,[ef]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},ot={[Ax]:i.NEVER,[Dx]:i.ALWAYS,[Rx]:i.LESS,[km]:i.LEQUAL,[Cx]:i.EQUAL,[Lx]:i.GEQUAL,[Ix]:i.GREATER,[Px]:i.NOTEQUAL};function Vt(I,w){if(w.type===Zn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Be||w.magFilter===Po||w.magFilter===wr||w.magFilter===Tn||w.minFilter===Be||w.minFilter===Po||w.minFilter===wr||w.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,rt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,rt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,rt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,mt[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,mt[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$e||w.minFilter!==wr&&w.minFilter!==Tn||w.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ie(I,w){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let j=w.source,Q=f.get(j);Q===void 0&&(Q={},f.set(j,Q));let K=z(w);if(K!==I.__cacheKey){Q[K]===void 0&&(Q[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[K].usedTimes++;let St=Q[I.__cacheKey];St!==void 0&&(Q[I.__cacheKey].usedTimes--,St.usedTimes===0&&M(w)),I.__cacheKey=K,I.__webglTexture=Q[K].texture}return H}function Z(I,w,H){let j=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=i.TEXTURE_3D);let Q=ie(I,w),K=w.source;e.bindTexture(j,I.__webglTexture,i.TEXTURE0+H);let St=n.get(K);if(K.version!==St.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);let ht=Yt.getPrimaries(Yt.workingColorSpace),gt=w.colorSpace===ss?null:Yt.getPrimaries(w.colorSpace),Qt=w.colorSpace===ss||ht===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let nt=x(w.image,!1,s.maxTextureSize);nt=be(w,nt);let xt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),Ft=_(w.internalFormat,xt,Dt,w.colorSpace,w.isVideoTexture);Vt(j,w);let _t,Jt=w.mipmaps,Gt=w.isVideoTexture!==!0,ge=St.__version===void 0||Q===!0,O=K.dataReady,lt=C(w,nt);if(w.isDepthTexture)Ft=v(w.format===Dr,w.type),ge&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Ft,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,nt.width,nt.height,0,xt,Dt,null));else if(w.isDataTexture)if(Jt.length>0){Gt&&ge&&e.texStorage2D(i.TEXTURE_2D,lt,Ft,Jt[0].width,Jt[0].height);for(let Y=0,J=Jt.length;Y<J;Y++)_t=Jt[Y],Gt?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,xt,Dt,_t.data):e.texImage2D(i.TEXTURE_2D,Y,Ft,_t.width,_t.height,0,xt,Dt,_t.data);w.generateMipmaps=!1}else Gt?(ge&&e.texStorage2D(i.TEXTURE_2D,lt,Ft,nt.width,nt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,xt,Dt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,nt.width,nt.height,0,xt,Dt,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Gt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Ft,Jt[0].width,Jt[0].height,nt.depth);for(let Y=0,J=Jt.length;Y<J;Y++)if(_t=Jt[Y],w.format!==dn)if(xt!==null)if(Gt){if(O)if(w.layerUpdates.size>0){let dt=im(_t.width,_t.height,w.format,w.type);for(let ut of w.layerUpdates){let Bt=_t.data.subarray(ut*dt/_t.data.BYTES_PER_ELEMENT,(ut+1)*dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ut,_t.width,_t.height,1,xt,Bt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,nt.depth,xt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ft,_t.width,_t.height,nt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,nt.depth,xt,Dt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ft,_t.width,_t.height,nt.depth,0,xt,Dt,_t.data)}else{Gt&&ge&&e.texStorage2D(i.TEXTURE_2D,lt,Ft,Jt[0].width,Jt[0].height);for(let Y=0,J=Jt.length;Y<J;Y++)_t=Jt[Y],w.format!==dn?xt!==null?Gt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,xt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ft,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,xt,Dt,_t.data):e.texImage2D(i.TEXTURE_2D,Y,Ft,_t.width,_t.height,0,xt,Dt,_t.data)}else if(w.isDataArrayTexture)if(Gt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Ft,nt.width,nt.height,nt.depth),O)if(w.layerUpdates.size>0){let Y=im(nt.width,nt.height,w.format,w.type);for(let J of w.layerUpdates){let dt=nt.data.subarray(J*Y/nt.data.BYTES_PER_ELEMENT,(J+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,xt,Dt,dt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Dt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,nt.width,nt.height,nt.depth,0,xt,Dt,nt.data);else if(w.isData3DTexture)Gt?(ge&&e.texStorage3D(i.TEXTURE_3D,lt,Ft,nt.width,nt.height,nt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Dt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,nt.width,nt.height,nt.depth,0,xt,Dt,nt.data);else if(w.isFramebufferTexture){if(ge)if(Gt)e.texStorage2D(i.TEXTURE_2D,lt,Ft,nt.width,nt.height);else{let Y=nt.width,J=nt.height;for(let dt=0;dt<lt;dt++)e.texImage2D(i.TEXTURE_2D,dt,Ft,Y,J,0,xt,Dt,null),Y>>=1,J>>=1}}else if(Jt.length>0){if(Gt&&ge){let Y=Pt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,lt,Ft,Y.width,Y.height)}for(let Y=0,J=Jt.length;Y<J;Y++)_t=Jt[Y],Gt?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,xt,Dt,_t):e.texImage2D(i.TEXTURE_2D,Y,Ft,xt,Dt,_t);w.generateMipmaps=!1}else if(Gt){if(ge){let Y=Pt(nt);e.texStorage2D(i.TEXTURE_2D,lt,Ft,Y.width,Y.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Dt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,xt,Dt,nt);m(w)&&p(j),St.__version=K.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function et(I,w,H){if(w.image.length!==6)return;let j=ie(I,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let K=n.get(Q);if(Q.version!==K.__version||j===!0){e.activeTexture(i.TEXTURE0+H);let St=Yt.getPrimaries(Yt.workingColorSpace),ht=w.colorSpace===ss?null:Yt.getPrimaries(w.colorSpace),gt=w.colorSpace===ss||St===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,nt=w.image[0]&&w.image[0].isDataTexture,xt=[];for(let J=0;J<6;J++)!Qt&&!nt?xt[J]=x(w.image[J],!0,s.maxCubemapSize):xt[J]=nt?w.image[J].image:w.image[J],xt[J]=be(w,xt[J]);let Dt=xt[0],Ft=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),Jt=_(w.internalFormat,Ft,_t,w.colorSpace),Gt=w.isVideoTexture!==!0,ge=K.__version===void 0||j===!0,O=Q.dataReady,lt=C(w,Dt);Vt(i.TEXTURE_CUBE_MAP,w);let Y;if(Qt){Gt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Jt,Dt.width,Dt.height);for(let J=0;J<6;J++){Y=xt[J].mipmaps;for(let dt=0;dt<Y.length;dt++){let ut=Y[dt];w.format!==dn?Ft!==null?Gt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ut.width,ut.height,Ft,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,Jt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ut.width,ut.height,Ft,_t,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,Jt,ut.width,ut.height,0,Ft,_t,ut.data)}}}else{if(Y=w.mipmaps,Gt&&ge){Y.length>0&&lt++;let J=Pt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Jt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){Gt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xt[J].width,xt[J].height,Ft,_t,xt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,xt[J].width,xt[J].height,0,Ft,_t,xt[J].data);for(let dt=0;dt<Y.length;dt++){let Bt=Y[dt].image[J].image;Gt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,Bt.width,Bt.height,Ft,_t,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,Jt,Bt.width,Bt.height,0,Ft,_t,Bt.data)}}else{Gt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ft,_t,xt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,Ft,_t,xt[J]);for(let dt=0;dt<Y.length;dt++){let ut=Y[dt];Gt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,Ft,_t,ut.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,Jt,Ft,_t,ut.image[J])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),K.__version=Q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function yt(I,w,H,j,Q,K){let St=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),gt=_(H.internalFormat,St,ht,H.colorSpace),Qt=n.get(w),nt=n.get(H);if(nt.__renderTarget=w,!Qt.__hasExternalTextures){let xt=Math.max(1,w.width>>K),Dt=Math.max(1,w.height>>K);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,gt,xt,Dt,w.depth,0,St,ht,null):e.texImage2D(Q,K,gt,xt,Dt,0,St,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),jt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,nt.__webglTexture,0,Kt(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,nt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(I,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let j=w.depthTexture,Q=j&&j.isDepthTexture?j.type:null,K=v(w.stencilBuffer,Q),St=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Kt(w);jt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,K,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,I)}else{let j=w.textures;for(let Q=0;Q<j.length;Q++){let K=j[Q],St=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),gt=_(K.internalFormat,St,ht,K.colorSpace),Qt=Kt(w);H&&jt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,gt,w.width,w.height):jt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,gt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,gt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),$(w.depthTexture,0);let Q=j.__webglTexture,K=Kt(w);if(w.depthTexture.format===Er)jt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Dr)jt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function wt(I){let w=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let j=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=j}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");st(w.__webglFramebuffer,I)}else if(H){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=i.createRenderbuffer(),ct(w.__webglDepthbuffer[j],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ct(w.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(I,w,H){let j=n.get(I);w!==void 0&&yt(j.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&wt(I)}function Xt(I){let w=I.texture,H=n.get(I),j=n.get(w);I.addEventListener("dispose",E);let Q=I.textures,K=I.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=w.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let gt=0;gt<w.mipmaps.length;gt++)H.__webglFramebuffer[ht][gt]=i.createFramebuffer()}else H.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)H.__webglFramebuffer[ht]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(St)for(let ht=0,gt=Q.length;ht<gt;ht++){let Qt=n.get(Q[ht]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&jt(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let gt=Q[ht];H.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);let Qt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),xt=_(gt.internalFormat,Qt,nt,gt.colorSpace,I.isXRRenderTarget===!0),Dt=Kt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,xt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,w);for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)yt(H.__webglFramebuffer[ht][gt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else yt(H.__webglFramebuffer[ht],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ht=0,gt=Q.length;ht<gt;ht++){let Qt=Q[ht],nt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Vt(i.TEXTURE_2D,Qt),yt(H.__webglFramebuffer,I,Qt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,j.__webglTexture),Vt(ht,w),w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)yt(H.__webglFramebuffer[gt],I,w,i.COLOR_ATTACHMENT0,ht,gt);else yt(H.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ht,0);m(w)&&p(ht),e.unbindTexture()}I.depthBuffer&&wt(I)}function Ot(I){let w=I.textures;for(let H=0,j=w.length;H<j;H++){let Q=w[H];if(m(Q)){let K=y(I),St=n.get(Q).__webglTexture;e.bindTexture(K,St),p(K),e.unbindTexture()}}}let pe=[],k=[];function hn(I){if(I.samples>0){if(jt(I)===!1){let w=I.textures,H=I.width,j=I.height,Q=i.COLOR_BUFFER_BIT,K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(I),ht=w.length>1;if(ht)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let Qt=n.get(w[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,Q,i.NEAREST),c===!0&&(pe.length=0,k.length=0,pe.push(i.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(pe.push(K),k.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let Qt=n.get(w[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Kt(I){return Math.min(s.maxSamples,I.samples)}function jt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Lt(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function be(I,w){let H=I.colorSpace,j=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==ln&&H!==ss&&(Yt.getTransfer(H)===ue?(j!==dn||Q!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Pt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=tt,this.setTextureCube=X,this.rebindTextures=It,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=jt}function B1(i,t){function e(n,s=ss){let r,o=Yt.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===sf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Em)return i.BYTE;if(n===Am)return i.SHORT;if(n===Oo)return i.UNSIGNED_SHORT;if(n===nf)return i.INT;if(n===Os)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Xo)return i.HALF_FLOAT;if(n===Cm)return i.ALPHA;if(n===Im)return i.RGB;if(n===dn)return i.RGBA;if(n===Pm)return i.LUMINANCE;if(n===Lm)return i.LUMINANCE_ALPHA;if(n===Er)return i.DEPTH_COMPONENT;if(n===Dr)return i.DEPTH_STENCIL;if(n===of)return i.RED;if(n===af)return i.RED_INTEGER;if(n===Dm)return i.RG;if(n===cf)return i.RG_INTEGER;if(n===lf)return i.RGBA_INTEGER;if(n===ec||n===nc||n===ic||n===sc)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jh||n===Jh||n===Qh||n===tu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eu||n===nu||n===iu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eu||n===nu)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===iu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===su||n===ru||n===ou||n===au||n===cu||n===lu||n===hu||n===uu||n===fu||n===du||n===pu||n===mu||n===gu||n===xu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===su)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ru)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ou)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===au)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===du)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===_u||n===yu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nm||n===vu||n===Mu||n===bu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fu=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},z1={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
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

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:H1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends cs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=new ku,m=e.getContextAttributes(),p=null,y=null,_=[],v=[],C=new Ct,S=null,E=new Fe;E.viewport=new se;let A=new Fe;A.viewport=new se;let M=[E,A],b=new Fu,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=_[Z];return et===void 0&&(et=new No,_[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=_[Z];return et===void 0&&(et=new No,_[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=_[Z];return et===void 0&&(et=new No,_[Z]=et),et.getHandSpace()};function N(Z){let et=v.indexOf(Z.inputSource);if(et===-1)return;let yt=_[et];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,l||o),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<_.length;Z++){let et=v[Z];et!==null&&(v[Z]=null,_[Z].disconnect(et))}L=null,D=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Li(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,yt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Dr:Er,yt=m.stencil?Lr:Os);let st={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(st),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Li(f.textureWidth,f.textureHeight,{format:dn,type:Pi,depthTexture:new gc(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Z){for(let et=0;et<Z.removed.length;et++){let yt=Z.removed[et],ct=v.indexOf(yt);ct>=0&&(v[ct]=null,_[ct].disconnect(yt))}for(let et=0;et<Z.added.length;et++){let yt=Z.added[et],ct=v.indexOf(yt);if(ct===-1){for(let wt=0;wt<_.length;wt++)if(wt>=v.length){v.push(yt),ct=wt;break}else if(v[wt]===null){v[wt]=yt,ct=wt;break}if(ct===-1)break}let st=_[ct];st&&st.connect(yt)}}let q=new P,tt=new P;function X(Z,et,yt){q.setFromMatrixPosition(et.matrixWorld),tt.setFromMatrixPosition(yt.matrixWorld);let ct=q.distanceTo(tt),st=et.projectionMatrix.elements,wt=yt.projectionMatrix.elements,It=st[14]/(st[10]-1),Xt=st[14]/(st[10]+1),Ot=(st[9]+1)/st[5],pe=(st[9]-1)/st[5],k=(st[8]-1)/st[0],hn=(wt[8]+1)/wt[0],Kt=It*k,jt=It*hn,Lt=ct/(-k+hn),be=Lt*-k;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(be),Z.translateZ(Lt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),st[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Pt=It+Lt,I=Xt+Lt,w=Kt-be,H=jt+(ct-be),j=Ot*Xt/I*Pt,Q=pe*Xt/I*Pt;Z.projectionMatrix.makePerspective(w,H,j,Q,Pt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let et=Z.near,yt=Z.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),b.near=A.near=E.near=et,b.far=A.far=E.far=yt,(L!==b.near||D!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,D=b.far),E.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,b.layers.mask=E.layers.mask|A.layers.mask;let ct=Z.parent,st=b.cameras;rt(b,ct);for(let wt=0;wt<st.length;wt++)rt(st[wt],ct);st.length===2?X(b,E,A):b.projectionMatrix.copy(E.projectionMatrix),mt(Z,b,ct)};function mt(Z,et,yt){yt===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Or*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ot=null;function Vt(Z,et){if(h=et.getViewerPose(l||o),g=et,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ct=!1;yt.length!==b.cameras.length&&(b.cameras.length=0,ct=!0);for(let wt=0;wt<yt.length;wt++){let It=yt[wt],Xt=null;if(d!==null)Xt=d.getViewport(It);else{let pe=u.getViewSubImage(f,It);Xt=pe.viewport,wt===0&&(t.setRenderTargetTextures(y,pe.colorTexture,f.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(y))}let Ot=M[wt];Ot===void 0&&(Ot=new Fe,Ot.layers.enable(wt),Ot.viewport=new se,M[wt]=Ot),Ot.matrix.fromArray(It.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(It.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),wt===0&&(b.matrix.copy(Ot.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ct===!0&&b.cameras.push(Ot)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let wt=u.getDepthInformation(yt[0]);wt&&wt.isValid&&wt.texture&&x.init(t,wt,s.renderState)}}for(let yt=0;yt<_.length;yt++){let ct=v[yt],st=_[yt];ct!==null&&st!==void 0&&st.update(ct,et,l||o)}ot&&ot(Z,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let ie=new Vm;ie.setAnimationLoop(Vt),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}},Ls=new Qe,G1=new Et;function W1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Ls.copy(v),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),m.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Ls)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(y,C);let S=t.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),C=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,E=v.length;S<E;S++){let A=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,b=A.length;M<b;M++){let L=A[M];if(d(L,S,M,C)===!0){let D=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],z=0;for(let $=0;$<N.length;$++){let q=N[$],tt=x(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,D+z,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,z),z+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,C){let S=y.value,E=_+"_"+v;if(C[E]===void 0)return typeof S=="number"||typeof S=="boolean"?C[E]=S:C[E]=S.clone(),!0;{let A=C[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return C[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(y){let _=y.uniforms,v=0,C=16;for(let E=0,A=_.length;E<A;E++){let M=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,L=M.length;b<L;b++){let D=M[b],N=Array.isArray(D.value)?D.value:[D.value];for(let z=0,$=N.length;z<$;z++){let q=N[z],tt=x(q),X=v%C,rt=X%tt.boundary,mt=X+rt;v+=rt,mt!==0&&C-mt<tt.storage&&(v+=C-mt),D.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=tt.storage}}}let S=v%C;return S>0&&(v+=C-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var xc=class{constructor(t={}){let{canvas:e=Kx(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fe,this.toneMapping=ri,this.toneMappingExposure=1;let v=this,C=!1,S=0,E=0,A=null,M=-1,b=null,L=new se,D=new se,N=null,z=new pt(0),$=0,q=e.width,tt=e.height,X=1,rt=null,mt=null,ot=new se(0,0,q,tt),Vt=new se(0,0,q,tt),ie=!1,Z=new ko,et=!1,yt=!1,ct=new Et,st=new Et,wt=new P,It=new se,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function pe(){return A===null?X:1}let k=n;function hn(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),k===null){let F="webgl2";if(k=hn(F,T),k===null)throw hn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Kt,jt,Lt,be,Pt,I,w,H,j,Q,K,St,ht,gt,Qt,nt,xt,Dt,Ft,_t,Jt,Gt,ge,O;function lt(){Kt=new aM(k),Kt.init(),Gt=new B1(k,Kt),jt=new eM(k,Kt,t,Gt),Lt=new O1(k,Kt),jt.reverseDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),be=new hM(k),Pt=new w1,I=new k1(k,Kt,Lt,Pt,jt,Gt,be),w=new iM(v),H=new oM(v),j=new x_(k),ge=new Qv(k,j),Q=new cM(k,j,be,ge),K=new fM(k,Q,j,be),Ft=new uM(k,jt,I),nt=new nM(Pt),St=new b1(v,w,H,Kt,jt,ge,nt),ht=new W1(v,Pt),gt=new T1,Qt=new P1(Kt),Dt=new Jv(v,w,H,Lt,K,d,c),xt=new N1(v,K,jt),O=new X1(k,be,jt,Lt),_t=new tM(k,Kt,be),Jt=new lM(k,Kt,be),be.programs=St.programs,v.capabilities=jt,v.extensions=Kt,v.properties=Pt,v.renderLists=gt,v.shadowMap=xt,v.state=Lt,v.info=be}lt();let Y=new Bu(v,k);this.xr=Y,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(q,tt,!1))},this.getSize=function(T){return T.set(q,tt)},this.setSize=function(T,F,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,tt=F,e.width=Math.floor(T*X),e.height=Math.floor(F*X),V===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(q*X,tt*X).floor()},this.setDrawingBufferSize=function(T,F,V){q=T,tt=F,X=V,e.width=Math.floor(T*V),e.height=Math.floor(F*V),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(ot)},this.setViewport=function(T,F,V,G){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,F,V,G),Lt.viewport(L.copy(ot).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(Vt)},this.setScissor=function(T,F,V,G){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,F,V,G),Lt.scissor(D.copy(Vt).multiplyScalar(X).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(T){Lt.setScissorTest(ie=T)},this.setOpaqueSort=function(T){rt=T},this.setTransparentSort=function(T){mt=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(T=!0,F=!0,V=!0){let G=0;if(T){let B=!1;if(A!==null){let it=A.texture.format;B=it===lf||it===cf||it===af}if(B){let it=A.texture.type,ft=it===Pi||it===Os||it===Oo||it===Lr||it===sf||it===rf,vt=Dt.getClearColor(),Mt=Dt.getClearAlpha(),kt=vt.r,zt=vt.g,bt=vt.b;ft?(g[0]=kt,g[1]=zt,g[2]=bt,g[3]=Mt,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=kt,x[1]=zt,x[2]=bt,x[3]=Mt,k.clearBufferiv(k.COLOR,0,x))}else G|=k.COLOR_BUFFER_BIT}F&&(G|=k.DEPTH_BUFFER_BIT),V&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),gt.dispose(),Qt.dispose(),Pt.dispose(),w.dispose(),H.dispose(),K.dispose(),ge.dispose(),O.dispose(),St.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Kd),Y.removeEventListener("sessionend",jd),Es.stop()};function J(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=be.autoReset,F=xt.enabled,V=xt.autoUpdate,G=xt.needsUpdate,B=xt.type;lt(),be.autoReset=T,xt.enabled=F,xt.autoUpdate=V,xt.needsUpdate=G,xt.type=B}function ut(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){let F=T.target;F.removeEventListener("dispose",Bt),Ce(F)}function Ce(T){rn(T),Pt.remove(T)}function rn(T){let F=Pt.get(T).programs;F!==void 0&&(F.forEach(function(V){St.releaseProgram(V)}),T.isShaderMaterial&&St.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,G,B,it){F===null&&(F=Xt);let ft=B.isMesh&&B.matrixWorld.determinant()<0,vt=Gg(T,F,V,G,B);Lt.setMaterial(G,ft);let Mt=V.index,kt=1;if(G.wireframe===!0){if(Mt=Q.getWireframeAttribute(V),Mt===void 0)return;kt=2}let zt=V.drawRange,bt=V.attributes.position,te=zt.start*kt,xe=(zt.start+zt.count)*kt;it!==null&&(te=Math.max(te,it.start*kt),xe=Math.min(xe,(it.start+it.count)*kt)),Mt!==null?(te=Math.max(te,0),xe=Math.min(xe,Mt.count)):bt!=null&&(te=Math.max(te,0),xe=Math.min(xe,bt.count));let we=xe-te;if(we<0||we===1/0)return;ge.setup(B,G,vt,V,Mt);let xn,ae=_t;if(Mt!==null&&(xn=j.get(Mt),ae=Jt,ae.setIndex(xn)),B.isMesh)G.wireframe===!0?(Lt.setLineWidth(G.wireframeLinewidth*pe()),ae.setMode(k.LINES)):ae.setMode(k.TRIANGLES);else if(B.isLine){let Tt=G.linewidth;Tt===void 0&&(Tt=1),Lt.setLineWidth(Tt*pe()),B.isLineSegments?ae.setMode(k.LINES):B.isLineLoop?ae.setMode(k.LINE_LOOP):ae.setMode(k.LINE_STRIP)}else B.isPoints?ae.setMode(k.POINTS):B.isSprite&&ae.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ae.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ae.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Tt=B._multiDrawStarts,_i=B._multiDrawCounts,ce=B._multiDrawCount,Wn=Mt?j.get(Mt).bytesPerElement:1,ir=Pt.get(G).currentProgram.getUniforms();for(let bn=0;bn<ce;bn++)ir.setValue(k,"_gl_DrawID",bn),ae.render(Tt[bn]/Wn,_i[bn])}else if(B.isInstancedMesh)ae.renderInstances(te,we,B.count);else if(V.isInstancedBufferGeometry){let Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_i=Math.min(V.instanceCount,Tt);ae.renderInstances(te,we,_i)}else ae.render(te,we)};function le(T,F,V){T.transparent===!0&&T.side===ke&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,wa(T,F,V),T.side=oi,T.needsUpdate=!0,wa(T,F,V),T.side=ke):wa(T,F,V)}this.compile=function(T,F,V=null){V===null&&(V=T),p=Qt.get(V),p.init(F),_.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==V&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let G=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let it=B.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let vt=it[ft];le(vt,V,B),G.add(vt)}else le(it,V,B),G.add(it)}),_.pop(),p=null,G},this.compileAsync=function(T,F,V=null){let G=this.compile(T,F,V);return new Promise(B=>{function it(){if(G.forEach(function(ft){Pt.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){B(T);return}setTimeout(it,10)}Kt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Gn=null;function xi(T){Gn&&Gn(T)}function Kd(){Es.stop()}function jd(){Es.start()}let Es=new Vm;Es.setAnimationLoop(xi),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(T){Gn=T,Y.setAnimationLoop(T),T===null?Es.stop():Es.start()},Y.addEventListener("sessionstart",Kd),Y.addEventListener("sessionend",jd),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,F,A),p=Qt.get(T,_.length),p.init(F),_.push(p),st.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(st),yt=this.localClippingEnabled,et=nt.init(this.clippingPlanes,yt),m=gt.get(T,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){let it=v.xr.getDepthSensingMesh();it!==null&&ih(it,F,-1/0,v.sortObjects)}ih(T,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(rt,mt),Ot=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ot&&Dt.addToRenderList(m,T),this.info.render.frame++,et===!0&&nt.beginShadows();let V=p.state.shadowsArray;xt.render(V,T,F),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let it=F.cameras;if(B.length>0)for(let ft=0,vt=it.length;ft<vt;ft++){let Mt=it[ft];Qd(G,B,T,Mt)}Ot&&Dt.render(T);for(let ft=0,vt=it.length;ft<vt;ft++){let Mt=it[ft];Jd(m,T,Mt,Mt.viewport)}}else B.length>0&&Qd(G,B,T,F),Ot&&Dt.render(T),Jd(m,T,F);A!==null&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(v,T,F),ge.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],et===!0&&nt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ih(T,F,V,G){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){G&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(st);let ft=K.update(T),vt=T.material;vt.visible&&m.push(T,ft,vt,V,It.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){let ft=K.update(T),vt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),It.copy(ft.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(st)),Array.isArray(vt)){let Mt=ft.groups;for(let kt=0,zt=Mt.length;kt<zt;kt++){let bt=Mt[kt],te=vt[bt.materialIndex];te&&te.visible&&m.push(T,ft,te,V,It.z,bt)}}else vt.visible&&m.push(T,ft,vt,V,It.z,null)}}let it=T.children;for(let ft=0,vt=it.length;ft<vt;ft++)ih(it[ft],F,V,G)}function Jd(T,F,V,G){let B=T.opaque,it=T.transmissive,ft=T.transparent;p.setupLightsView(V),et===!0&&nt.setGlobalState(v.clippingPlanes,V),G&&Lt.viewport(L.copy(G)),B.length>0&&ba(B,F,V),it.length>0&&ba(it,F,V),ft.length>0&&ba(ft,F,V),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Qd(T,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Li(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Xo:Pi,minFilter:Tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let it=p.state.transmissionRenderTarget[G.id],ft=G.viewport||L;it.setSize(ft.z,ft.w);let vt=v.getRenderTarget();v.setRenderTarget(it),v.getClearColor(z),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Ot&&Dt.render(V);let Mt=v.toneMapping;v.toneMapping=ri;let kt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),et===!0&&nt.setGlobalState(v.clippingPlanes,G),ba(T,V,G),I.updateMultisampleRenderTarget(it),I.updateRenderTargetMipmap(it),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let bt=0,te=F.length;bt<te;bt++){let xe=F[bt],we=xe.object,xn=xe.geometry,ae=xe.material,Tt=xe.group;if(ae.side===ke&&we.layers.test(G.layers)){let _i=ae.side;ae.side=cn,ae.needsUpdate=!0,tp(we,V,G,xn,ae,Tt),ae.side=_i,ae.needsUpdate=!0,zt=!0}}zt===!0&&(I.updateMultisampleRenderTarget(it),I.updateRenderTargetMipmap(it))}v.setRenderTarget(vt),v.setClearColor(z,$),kt!==void 0&&(G.viewport=kt),v.toneMapping=Mt}function ba(T,F,V){let G=F.isScene===!0?F.overrideMaterial:null;for(let B=0,it=T.length;B<it;B++){let ft=T[B],vt=ft.object,Mt=ft.geometry,kt=G===null?ft.material:G,zt=ft.group;vt.layers.test(V.layers)&&tp(vt,F,V,Mt,kt,zt)}}function tp(T,F,V,G,B,it){T.onBeforeRender(v,F,V,G,B,it),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(v,F,V,G,T,it),B.transparent===!0&&B.side===ke&&B.forceSinglePass===!1?(B.side=cn,B.needsUpdate=!0,v.renderBufferDirect(V,F,G,B,T,it),B.side=oi,B.needsUpdate=!0,v.renderBufferDirect(V,F,G,B,T,it),B.side=ke):v.renderBufferDirect(V,F,G,B,T,it),T.onAfterRender(v,F,V,G,B,it)}function wa(T,F,V){F.isScene!==!0&&(F=Xt);let G=Pt.get(T),B=p.state.lights,it=p.state.shadowsArray,ft=B.state.version,vt=St.getParameters(T,B.state,it,F,V),Mt=St.getProgramCacheKey(vt),kt=G.programs;G.environment=T.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(T.isMeshStandardMaterial?H:w).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",Bt),kt=new Map,G.programs=kt);let zt=kt.get(Mt);if(zt!==void 0){if(G.currentProgram===zt&&G.lightsStateVersion===ft)return np(T,vt),zt}else vt.uniforms=St.getUniforms(T),T.onBeforeCompile(vt,v),zt=St.acquireProgram(vt,Mt),kt.set(Mt,zt),G.uniforms=vt.uniforms;let bt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(bt.clippingPlanes=nt.uniform),np(T,vt),G.needsLights=Xg(T),G.lightsStateVersion=ft,G.needsLights&&(bt.ambientLightColor.value=B.state.ambient,bt.lightProbe.value=B.state.probe,bt.directionalLights.value=B.state.directional,bt.directionalLightShadows.value=B.state.directionalShadow,bt.spotLights.value=B.state.spot,bt.spotLightShadows.value=B.state.spotShadow,bt.rectAreaLights.value=B.state.rectArea,bt.ltc_1.value=B.state.rectAreaLTC1,bt.ltc_2.value=B.state.rectAreaLTC2,bt.pointLights.value=B.state.point,bt.pointLightShadows.value=B.state.pointShadow,bt.hemisphereLights.value=B.state.hemi,bt.directionalShadowMap.value=B.state.directionalShadowMap,bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,bt.spotShadowMap.value=B.state.spotShadowMap,bt.spotLightMatrix.value=B.state.spotLightMatrix,bt.spotLightMap.value=B.state.spotLightMap,bt.pointShadowMap.value=B.state.pointShadowMap,bt.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=zt,G.uniformsList=null,zt}function ep(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Rr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function np(T,F){let V=Pt.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Gg(T,F,V,G,B){F.isScene!==!0&&(F=Xt),I.resetTextureUnits();let it=F.fog,ft=G.isMeshStandardMaterial?F.environment:null,vt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ln,Mt=(G.isMeshStandardMaterial?H:w).get(G.envMap||ft),kt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,zt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),bt=!!V.morphAttributes.position,te=!!V.morphAttributes.normal,xe=!!V.morphAttributes.color,we=ri;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(we=v.toneMapping);let xn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ae=xn!==void 0?xn.length:0,Tt=Pt.get(G),_i=p.state.lights;if(et===!0&&(yt===!0||T!==b)){let On=T===b&&G.id===M;nt.setState(G,T,On)}let ce=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==_i.state.version||Tt.outputColorSpace!==vt||B.isBatchedMesh&&Tt.batching===!1||!B.isBatchedMesh&&Tt.batching===!0||B.isBatchedMesh&&Tt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Tt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Tt.instancing===!1||!B.isInstancedMesh&&Tt.instancing===!0||B.isSkinnedMesh&&Tt.skinning===!1||!B.isSkinnedMesh&&Tt.skinning===!0||B.isInstancedMesh&&Tt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Tt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Tt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Tt.instancingMorph===!1&&B.morphTexture!==null||Tt.envMap!==Mt||G.fog===!0&&Tt.fog!==it||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==kt||Tt.vertexTangents!==zt||Tt.morphTargets!==bt||Tt.morphNormals!==te||Tt.morphColors!==xe||Tt.toneMapping!==we||Tt.morphTargetsCount!==ae)&&(ce=!0):(ce=!0,Tt.__version=G.version);let Wn=Tt.currentProgram;ce===!0&&(Wn=wa(G,F,B));let ir=!1,bn=!1,go=!1,Se=Wn.getUniforms(),ii=Tt.uniforms;if(Lt.useProgram(Wn.program)&&(ir=!0,bn=!0,go=!0),G.id!==M&&(M=G.id,bn=!0),ir||b!==T){Lt.buffers.depth.getReversed()?(ct.copy(T.projectionMatrix),Jx(ct),Qx(ct),Se.setValue(k,"projectionMatrix",ct)):Se.setValue(k,"projectionMatrix",T.projectionMatrix),Se.setValue(k,"viewMatrix",T.matrixWorldInverse);let Ki=Se.map.cameraPosition;Ki!==void 0&&Ki.setValue(k,wt.setFromMatrixPosition(T.matrixWorld)),jt.logarithmicDepthBuffer&&Se.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Se.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,bn=!0,go=!0)}if(B.isSkinnedMesh){Se.setOptional(k,B,"bindMatrix"),Se.setOptional(k,B,"bindMatrixInverse");let On=B.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Se.setValue(k,"boneTexture",On.boneTexture,I))}B.isBatchedMesh&&(Se.setOptional(k,B,"batchingTexture"),Se.setValue(k,"batchingTexture",B._matricesTexture,I),Se.setOptional(k,B,"batchingIdTexture"),Se.setValue(k,"batchingIdTexture",B._indirectTexture,I),Se.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&Se.setValue(k,"batchingColorTexture",B._colorsTexture,I));let xo=V.morphAttributes;if((xo.position!==void 0||xo.normal!==void 0||xo.color!==void 0)&&Ft.update(B,V,Wn),(bn||Tt.receiveShadow!==B.receiveShadow)&&(Tt.receiveShadow=B.receiveShadow,Se.setValue(k,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ii.envMap.value=Mt,ii.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(ii.envMapIntensity.value=F.environmentIntensity),bn&&(Se.setValue(k,"toneMappingExposure",v.toneMappingExposure),Tt.needsLights&&Wg(ii,go),it&&G.fog===!0&&ht.refreshFogUniforms(ii,it),ht.refreshMaterialUniforms(ii,G,X,tt,p.state.transmissionRenderTarget[T.id]),Rr.upload(k,ep(Tt),ii,I)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Rr.upload(k,ep(Tt),ii,I),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Se.setValue(k,"center",B.center),Se.setValue(k,"modelViewMatrix",B.modelViewMatrix),Se.setValue(k,"normalMatrix",B.normalMatrix),Se.setValue(k,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let On=G.uniformsGroups;for(let Ki=0,ji=On.length;Ki<ji;Ki++){let ip=On[Ki];O.update(ip,Wn),O.bind(ip,Wn)}}return Wn}function Wg(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Xg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,F,V){Pt.get(T.texture).__webglTexture=F,Pt.get(T.depthTexture).__webglTexture=V;let G=Pt.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){let V=Pt.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,V=0){A=T,S=F,E=V;let G=!0,B=null,it=!1,ft=!1;if(T){let Mt=Pt.get(T);if(Mt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(k.FRAMEBUFFER,null),G=!1;else if(Mt.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Mt.__hasExternalTextures)I.rebindTextures(T,Pt.get(T.texture).__webglTexture,Pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let bt=T.depthTexture;if(Mt.__boundDepthTexture!==bt){if(bt!==null&&Pt.has(bt)&&(T.width!==bt.image.width||T.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(ft=!0);let zt=Pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?B=zt[F][V]:B=zt[F],it=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?B=Pt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?B=zt[V]:B=zt,L.copy(T.viewport),D.copy(T.scissor),N=T.scissorTest}else L.copy(ot).multiplyScalar(X).floor(),D.copy(Vt).multiplyScalar(X).floor(),N=ie;if(Lt.bindFramebuffer(k.FRAMEBUFFER,B)&&G&&Lt.drawBuffers(T,B),Lt.viewport(L),Lt.scissor(D),Lt.setScissorTest(N),it){let Mt=Pt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,V)}else if(ft){let Mt=Pt.get(T.texture),kt=F||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.__webglTexture,V||0,kt)}M=-1},this.readRenderTargetPixels=function(T,F,V,G,B,it,ft){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){Lt.bindFramebuffer(k.FRAMEBUFFER,vt);try{let Mt=T.texture,kt=Mt.format,zt=Mt.type;if(!jt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-G&&V>=0&&V<=T.height-B&&k.readPixels(F,V,G,B,Gt.convert(kt),Gt.convert(zt),it)}finally{let Mt=A!==null?Pt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(k.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(T,F,V,G,B,it,ft){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){let Mt=T.texture,kt=Mt.format,zt=Mt.type;if(!jt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-G&&V>=0&&V<=T.height-B){Lt.bindFramebuffer(k.FRAMEBUFFER,vt);let bt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,bt),k.bufferData(k.PIXEL_PACK_BUFFER,it.byteLength,k.STREAM_READ),k.readPixels(F,V,G,B,Gt.convert(kt),Gt.convert(zt),0);let te=A!==null?Pt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(k.FRAMEBUFFER,te);let xe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await jx(k,xe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,bt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,it),k.deleteBuffer(bt),k.deleteSync(xe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,V=0){T.isTexture!==!0&&(Co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-V),B=Math.floor(T.image.width*G),it=Math.floor(T.image.height*G),ft=F!==null?F.x:0,vt=F!==null?F.y:0;I.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,ft,vt,B,it),Lt.unbindTexture()},this.copyTextureToTexture=function(T,F,V=null,G=null,B=0){T.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],F=arguments[2],B=arguments[3]||0,V=null);let it,ft,vt,Mt,kt,zt,bt,te,xe,we=T.isCompressedTexture?T.mipmaps[B]:T.image;V!==null?(it=V.max.x-V.min.x,ft=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Mt=V.min.x,kt=V.min.y,zt=V.isBox3?V.min.z:0):(it=we.width,ft=we.height,vt=we.depth||1,Mt=0,kt=0,zt=0),G!==null?(bt=G.x,te=G.y,xe=G.z):(bt=0,te=0,xe=0);let xn=Gt.convert(F.format),ae=Gt.convert(F.type),Tt;F.isData3DTexture?(I.setTexture3D(F,0),Tt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(I.setTexture2DArray(F,0),Tt=k.TEXTURE_2D_ARRAY):(I.setTexture2D(F,0),Tt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let _i=k.getParameter(k.UNPACK_ROW_LENGTH),ce=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Wn=k.getParameter(k.UNPACK_SKIP_PIXELS),ir=k.getParameter(k.UNPACK_SKIP_ROWS),bn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,we.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Mt),k.pixelStorei(k.UNPACK_SKIP_ROWS,kt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,zt);let go=T.isDataArrayTexture||T.isData3DTexture,Se=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ii=Pt.get(T),xo=Pt.get(F),On=Pt.get(ii.__renderTarget),Ki=Pt.get(xo.__renderTarget);Lt.bindFramebuffer(k.READ_FRAMEBUFFER,On.__webglFramebuffer),Lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let ji=0;ji<vt;ji++)go&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.get(T).__webglTexture,B,zt+ji),T.isDepthTexture?(Se&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.get(F).__webglTexture,B,xe+ji),k.blitFramebuffer(Mt,kt,it,ft,bt,te,it,ft,k.DEPTH_BUFFER_BIT,k.NEAREST)):Se?k.copyTexSubImage3D(Tt,B,bt,te,xe+ji,Mt,kt,it,ft):k.copyTexSubImage2D(Tt,B,bt,te,xe+ji,Mt,kt,it,ft);Lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Se?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Tt,B,bt,te,xe,it,ft,vt,xn,ae,we.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Tt,B,bt,te,xe,it,ft,vt,xn,we.data):k.texSubImage3D(Tt,B,bt,te,xe,it,ft,vt,xn,ae,we):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,B,bt,te,it,ft,xn,ae,we.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,B,bt,te,we.width,we.height,xn,we.data):k.texSubImage2D(k.TEXTURE_2D,B,bt,te,it,ft,xn,ae,we);k.pixelStorei(k.UNPACK_ROW_LENGTH,_i),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ce),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Wn),k.pixelStorei(k.UNPACK_SKIP_ROWS,ir),k.pixelStorei(k.UNPACK_SKIP_IMAGES,bn),B===0&&F.generateMipmaps&&k.generateMipmap(Tt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(T,F,V=null,G=null,B=0){return T.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,T=arguments[2],F=arguments[3],B=arguments[4]||0),Co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,V,G,B)},this.initRenderTarget=function(T){Pt.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),Lt.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,Lt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var _c=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hr=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new P,Fs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bo=class extends pn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,bo=new P,yr=new P,vr=new P,Mr=new Ct,wo=new Ct,Ym=new Et,Wa=new P,So=new P,Xa=new P,sm=new Ct,Ph=new Ct,rm=new Ct,yc=class extends Ee{constructor(t=new Bo){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vr(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Fs(n,3,0,!1)),_r.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=_r,this.material=t,this.center=new Ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),Ym.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;qa(Wa.set(-.5,-.5,0),vr,o,yr,s,r),qa(So.set(.5,-.5,0),vr,o,yr,s,r),qa(Xa.set(.5,.5,0),vr,o,yr,s,r),sm.set(0,0),Ph.set(1,0),rm.set(1,1);let a=t.ray.intersectTriangle(Wa,So,Xa,!1,bo);if(a===null&&(qa(So.set(-.5,.5,0),vr,o,yr,s,r),Ph.set(0,1),a=t.ray.intersectTriangle(Wa,Xa,So,!1,bo),a===null))return;let c=t.ray.origin.distanceTo(bo);c<t.near||c>t.far||e.push({distance:c,point:bo.clone(),uv:rs.getInterpolation(bo,Wa,So,Xa,sm,Ph,rm,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function qa(i,t,e,n,s,r){Mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wo.x=r*Mr.x-s*Mr.y,wo.y=s*Mr.x+r*Mr.y):wo.copy(Mr),i.copy(t),i.x+=wo.x,i.y+=wo.y,i.applyMatrix4(Ym)}var om=new P,am=new se,cm=new se,q1=new P,lm=new Et,Ya=new P,Lh=new En,hm=new Et,Dh=new Fr,vc=class extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ap,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ya),this.boundingBox.expandByPoint(Ya)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ya),this.boundingSphere.expandByPoint(Ya)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lh.copy(this.boundingSphere),Lh.applyMatrix4(s),t.ray.intersectsSphere(Lh)!==!1&&(hm.copy(s).invert(),Dh.copy(t.ray).applyMatrix4(hm),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ap?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;am.fromBufferAttribute(s.attributes.skinIndex,t),cm.fromBufferAttribute(s.attributes.skinWeight,t),om.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=cm.getComponent(r);if(o!==0){let a=am.getComponent(r);lm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(q1.copy(om).applyMatrix4(lm),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},zo=class extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}},ks=class extends ze{constructor(t=null,e=1,n=1,s,r,o,a,c,l=$e,h=$e,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},um=new Et,Y1=new Et,Mc=class i{constructor(t=[],e=[]){this.uuid=Kn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Et;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Y1;um.multiplyMatrices(a,e[r]),um.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ks(e,t,t,dn,Zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new zo),this.bones.push(o),this.boneInverses.push(new Et().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Di=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new Et,fm=new Et,$a=[],dm=new kn,$1=new Et,To=new $t,Eo=new En,_n=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),dm.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(dm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),Eo.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),fm.multiplyMatrices(n,br),To.matrixWorld=fm,To.raycast(t,$a);for(let o=0,a=$a.length;o<a;o++){let c=$a[o];c.instanceId=r,c.object=this,e.push(c)}$a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,of,Zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ho=class extends pn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bc=new P,wc=new P,pm=new Et,Ao=new Fr,Za=new En,Nh=new P,mm=new P,Gr=class extends Ee{constructor(t=new ye,e=new Ho){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)bc.fromBufferAttribute(e,s-1),wc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bc.distanceTo(wc);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,t.ray.intersectsSphere(Za)===!1)return;pm.copy(s).invert(),Ao.copy(t.ray).applyMatrix4(pm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),y=h.getX(x+1),_=Ka(this,t,Ao,c,p,y);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Ka(this,t,Ao,c,x,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Ka(this,t,Ao,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Ka(this,t,Ao,c,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ka(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(bc.fromBufferAttribute(o,s),wc.fromBufferAttribute(o,r),e.distanceSqToSegment(bc,wc,Nh,mm)>n)return;Nh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Nh);if(!(c<t.near||c>t.far))return{distance:c,point:mm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var gm=new P,xm=new P,Sc=class extends Gr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)gm.fromBufferAttribute(e,s),xm.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gm.distanceTo(xm);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Tc=class extends Gr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Bs=class extends pn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_m=new Et,zu=new Fr,ja=new En,Ja=new P,Wr=class extends Ee{constructor(t=new ye,e=new Bs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,t.ray.intersectsSphere(ja)===!1)return;_m.copy(s).invert(),zu.copy(t.ray).applyMatrix4(_m);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Ja.fromBufferAttribute(u,m),ym(Ja,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ja.fromBufferAttribute(u,g),ym(Ja,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ym(i,t,e,n,s,r,o){let a=zu.distanceSqToPoint(i);if(a<e){let c=new P;zu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ec=class extends ze{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=$e,this.minFilter=$e,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ni=class extends ze{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hu=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ct:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],o=[],a=new P,c=new Et;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ye(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function pf(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Qa=new P,Uh=new pf,Oh=new pf,Fh=new pf,Ac=class extends Hu{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Qa.subVectors(s[0],s[1]).add(s[0]),l=Qa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Uh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Oh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Fh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Oh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Fh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Uh.calc(c),Oh.calc(c),Fh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Xr=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function y(){let v=new P,C=new P,S=0,E=(e-t)/n;for(let A=0;A<=r;A++){let M=[],b=A/r,L=b*(e-t)+t;for(let D=0;D<=s;D++){let N=D/s,z=N*c+a,$=Math.sin(z),q=Math.cos(z);C.x=L*$,C.y=-b*n+m,C.z=L*q,u.push(C.x,C.y,C.z),v.set($,E,q).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-b),M.push(g++)}x.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let b=x[M][A],L=x[M+1][A],D=x[M+1][A+1],N=x[M][A+1];(t>0||M!==0)&&(h.push(b,L,N),S+=3),(e>0||M!==r-1)&&(h.push(L,D,N),S+=3)}l.addGroup(p,S,0),p+=S}function _(v){let C=g,S=new Ct,E=new P,A=0,M=v===!0?t:e,b=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let L=g;for(let D=0;D<=s;D++){let z=D/s*c+a,$=Math.cos(z),q=Math.sin(z);E.x=M*q,E.y=m*b,E.z=M*$,u.push(E.x,E.y,E.z),f.push(0,b,0),S.x=$*.5+.5,S.y=q*.5*b+.5,d.push(S.x,S.y),g++}for(let D=0;D<s;D++){let N=C+D,z=L+D;v===!0?h.push(z,z+1,N):h.push(z+1,z,N),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rc=class i extends Xr{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vu=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new P,v=new P,C=new P;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],v),d(e[S+2],C),c(_,v,C,y)}function c(y,_,v,C){let S=C+1,E=[];for(let A=0;A<=S;A++){E[A]=[];let M=y.clone().lerp(v,A/S),b=_.clone().lerp(v,A/S),L=S-A;for(let D=0;D<=L;D++)D===0&&A===S?E[A][D]=M:E[A][D]=M.clone().lerp(b,D/L)}for(let A=0;A<S;A++)for(let M=0;M<2*(S-A)-1;M++){let b=Math.floor(M/2);M%2===0?(f(E[A][b+1]),f(E[A+1][b]),f(E[A][b])):(f(E[A][b+1]),f(E[A+1][b+1]),f(E[A+1][b]))}}function l(y){let _=new P;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new P;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(v,1-C)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],C=o[y+4],S=Math.max(_,v,C),E=Math.min(_,v,C);S>.9&&E<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let y=new P,_=new P,v=new P,C=new P,S=new Ct,E=new Ct,A=new Ct;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),C.copy(y).add(_).add(v).divideScalar(3);let L=m(C);x(S,b+0,y,L),x(E,b+2,_,L),x(A,b+4,v,L)}}function x(y,_,v,C){C<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Vo=class i extends Vu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var qr=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,f=new P,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let S=C/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+v,1-_),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],v=h[p][y],C=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&d.push(_,v,S),(p!==n-1||c<Math.PI)&&d.push(v,C,S)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Cn=class extends pn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},In=class extends Cn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ai=class extends pn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function tc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Z1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function K1(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function vm(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function $m(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gu=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cp,endingEnd:cp}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lp:r=t,a=2*e-n;break;case hp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lp:o=t,c=2*n-e;break;case hp:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+y*o[l+C]+_*o[c+C]+v*o[u+C];return r}},Wu=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Xu=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tc(e,this.TimeBufferType),this.values=tc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tc(t.times,Array),values:tc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Nr:e=this.InterpolantFactoryMethodDiscrete;break;case Ur:e=this.InterpolantFactoryMethodLinear;break;case sh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Ur;case this.InterpolantFactoryMethodSmooth:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Z1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sh,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Ur;var hs=class extends Bn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Nr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends Bn{};Cc.prototype.ValueTypeName="color";var Ui=class extends Bn{};Ui.prototype.ValueTypeName="number";var qu=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Pe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oi=class extends Bn{InterpolantFactoryMethodLinear(t){return new qu(this.times,this.values,this.getValueSize(),t)}};Oi.prototype.ValueTypeName="quaternion";Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Bn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Nr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Bn{};Fi.prototype.ValueTypeName="vector";var Ic=class{constructor(t="",e=-1,n=[],s=wx){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Kn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(J1(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=K1(c);c=vm(c,1,h),l=vm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ui(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];$m(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let _=f[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new Ui(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(Fi,d+".position",f,"pos",s),n(Oi,d+".quaternion",f,"rot",s),n(Fi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function j1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ui;case"vector":case"vector2":case"vector3":case"vector4":return Fi;case"color":return Cc;case"quaternion":return Oi;case"bool":case"boolean":return hs;case"string":return us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function J1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=j1(i.type);if(i.times===void 0){let e=[],n=[];$m(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var os={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},mf=new Yu,ki=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},$u=class extends Error{constructor(t,e){super(t),this.response=e}},Go=class extends ki{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=os.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Si[t]!==void 0){Si[t].push({onLoad:e,onProgress:n,onError:s});return}Si[t]=[],Si[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Si[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let S=0,E=h.length;S<E;S++){let A=h[S];A.onProgress&&A.onProgress(C)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(m)}else throw new $u(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{os.add(t,l);let h=Si[t];delete Si[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Si[t];if(h===void 0)throw this.manager.itemError(t),l;delete Si[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Zu=class extends ki{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=os.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Fo("img");function c(){h(),os.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Pc=class extends ki{constructor(t){super(t)}load(t,e,n,s){let r=new ze,o=new Zu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Yr=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lc=class extends Yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},kh=new Et,Mm=new P,bm=new P,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Mm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mm),bm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bm),e.updateMatrixWorld(),kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ku=class extends Wo{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Or*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Dc=class extends Yr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ku}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},wm=new Et,Ro=new P,Bh=new P,ju=class extends Wo{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ro.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ro),Bh.copy(n.position),Bh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bh),n.updateMatrixWorld(),s.makeTranslation(-Ro.x,-Ro.y,-Ro.z),wm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wm)}},Nc=class extends Yr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ju}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ju=class extends Wo{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Ju}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fs=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Uc=class extends ki{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=os.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return os.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),os.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});os.add(t,c),r.manager.itemStart(t)}};var Oc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Sm();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Sm(){return performance.now()}var gf="\\[\\]\\.:\\/",Q1=new RegExp("["+gf+"]","g"),xf="[^"+gf+"]",tb="[^"+gf.replace("\\.","")+"]",eb=/((?:WC+[\/:])*)/.source.replace("WC",xf),nb=/(WCOD+)?/.source.replace("WCOD",tb),ib=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),sb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),rb=new RegExp("^"+eb+nb+ib+sb+"$"),ob=["material","materials","bones","map"],Qu=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Q1,"")}static parseTrackName(t){let e=rb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ob.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Qu;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bw=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Pn=8,Kr=1.6,ve=15;function _f(i){Pn=i.half,ve=i.wall}var jn={day:{name:"\u0413\u043E\u0440\u043D\u0430\u044F \u0434\u043E\u043B\u0438\u043D\u0430",about:"\u0413\u043E\u0440\u043E\u0434, \u0433\u043E\u0440\u044B, \u043F\u043E\u043B\u044F, \u043F\u043E\u0434\u0437\u0435\u043C\u043A\u0430",half:10,wall:17,open:42,city:205,control:[[-200,0,-150],[0,2,-175],[200,6,-150],[285,10,-60],[265,13,60],[180,9,125],[100,4,95],[35,2,150],[60,6,240],[-40,11,285],[-185,8,235],[-265,4,120],[-235,1,10],[-285,0,-85]],tunnels:[{a:735,in:782,out:888,b:935,depth:7}],ramps:[{i:192,off:-3.7,w:5.4,len:11,h:1.7},{i:218,off:3.7,w:5.4,len:11,h:1.7},{i:966,off:0,w:6,len:10,h:1.3}]},canyon:{name:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043A\u0430\u043D\u044C\u043E\u043D",about:"\u0421\u043A\u0430\u043B\u044B, \u0430\u0440\u043A\u0438, \u043F\u0443\u0441\u0442\u044B\u043D\u044F, \u043F\u043E\u0434\u0437\u0435\u043C\u043A\u0430",half:10,wall:17,open:44,narrow:[120,640,1090],control:[[-230,0,-150],[-40,0,-175],[150,4,-170],[290,12,-110],[300,20,10],[190,22,60],[130,16,140],[215,12,230],[170,14,330],[30,18,350],[-60,14,260],[-50,8,140],[-150,5,70],[-260,6,130],[-370,4,90],[-390,1,-30],[-330,0,-120]],tunnels:[{a:1268,in:1304,out:1392,b:1428,depth:6}],ramps:[{i:205,off:3.7,w:5.4,len:11,h:1.8},{i:236,off:-3.7,w:5.4,len:11,h:1.8},{i:798,off:0,w:6,len:10,h:1.3}]},snow:{name:"\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B",about:"\u0421\u043D\u0435\u0436\u043D\u044B\u0435 \u043F\u043E\u043B\u044F, \u0441\u043A\u043E\u043B\u044C\u0437\u043A\u043E, \u0447\u0451\u0440\u043D\u044B\u0439 \u0445\u043E\u0434",half:12,wall:19,open:54,grip:.74,laps:2,control:[[-290,0,-215],[-80,4,-240],[120,10,-200],[300,16,-240],[430,22,-120],[390,30,30],[240,34,70],[205,30,200],[340,24,310],[260,18,430],[60,16,400],[-60,22,260],[-180,26,330],[-340,16,300],[-450,8,150],[-370,4,20],[-420,0,-110]],tunnels:[{a:1424,in:1460,out:1592,b:1628,depth:7,dark:!0,split:!0}],ramps:[{i:190,off:-5,w:6.4,len:11,h:1.7},{i:224,off:5,w:6.4,len:11,h:1.7},{i:1096,off:0,w:6.4,len:11,h:1.3}],pads:[{i:90,off:0,w:4.6,len:36},{i:1500,off:-5.8,w:4.6,len:36},{i:330,off:5,w:4.6,len:36}]},drift:{name:"\u041E\u0441\u0435\u043D\u043D\u0438\u0439 \u0441\u0435\u0440\u043F\u0430\u043D\u0442\u0438\u043D",about:"\u0414\u0440\u0438\u0444\u0442, \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B, \u0447\u0451\u0440\u043D\u044B\u0439 \u0445\u043E\u0434",half:12,wall:19,open:46,grip:.92,laps:2,control:[[-260,0,-200],[0,2,-220],[240,6,-200],[310,10,-130],[230,14,-60],[0,18,-70],[-130,22,-50],[-160,26,20],[-90,30,85],[80,34,70],[240,38,70],[320,40,140],[250,38,215],[60,32,205],[-100,26,225],[-250,18,190],[-340,10,60],[-350,4,-90]],tunnels:[{a:1304,in:1340,out:1500,b:1536,depth:7,dark:!0,split:!0}],ramps:[{i:150,off:5,w:6.4,len:11,h:1.7},{i:560,off:0,w:6.4,len:11,h:1.3},{i:930,off:-5,w:6.4,len:11,h:1.5},{i:1660,off:5,w:6.4,len:11,h:1.7}],pads:[{i:60,off:0,w:4.6,len:36},{i:1390,off:5.8,w:4.6,len:36},{i:1010,off:0,w:4.6,len:36},{i:1760,off:-4,w:4.6,len:36}]},peak:{name:"\u0413\u043E\u0440\u043D\u0430\u044F \u0432\u0435\u0440\u0448\u0438\u043D\u0430",about:"\u041F\u043E\u0434\u044A\u0451\u043C, \u043B\u0443\u0433\u0430, 2 \u0447\u0451\u0440\u043D\u044B\u0445 \u0445\u043E\u0434\u0430",half:12,wall:19,open:54,laps:2,control:[[-320,0,-260],[-60,8,-300],[200,22,-280],[400,38,-180],[430,52,20],[290,62,110],[110,68,50],[-20,70,150],[60,66,300],[240,58,350],[270,46,490],[70,36,540],[-140,28,450],[-250,22,300],[-420,14,260],[-490,8,60],[-450,2,-140]],tunnels:[{a:1400,in:1436,out:1560,b:1596,depth:7,dark:!0,split:!0},{a:1960,in:1994,out:2090,b:2124,depth:6,dark:!0}],ramps:[{i:190,off:-5,w:6.4,len:11,h:1.7},{i:226,off:5,w:6.4,len:11,h:1.7},{i:1664,off:0,w:6.4,len:11,h:1.7},{i:2180,off:-4,w:6.4,len:11,h:1.7}],pads:[{i:420,off:0,w:4.6,len:36},{i:1480,off:-5.8,w:4.6,len:36},{i:2030,off:0,w:4.6,len:36}]},coast:{name:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0431\u0435\u0440\u0435\u0433",about:"\u041C\u043E\u0440\u0435, \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C, \u0441\u0430\u043C\u044B\u0435 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u043E\u043B\u044F",half:13,wall:20,open:64,laps:2,control:[[-600,0,-300],[-300,2,-380],[0,4,-330],[260,8,-400],[560,10,-340],[700,8,-120],[620,6,80],[420,10,130],[380,14,300],[560,12,460],[420,8,620],[120,6,580],[-60,10,420],[-260,12,470],[-460,8,600],[-680,4,480],[-640,2,240],[-460,4,100],[-560,2,-60],[-720,0,-160]],tunnels:[{a:1640,in:1676,out:1830,b:1866,depth:7,dark:!0,split:!0},{a:2130,in:2164,out:2270,b:2304,depth:6,dark:!0}],ramps:[{i:260,off:-5.5,w:6.4,len:11,h:1.7},{i:296,off:5.5,w:6.4,len:11,h:1.7},{i:800,off:0,w:6.4,len:11,h:2},{i:1946,off:0,w:6.4,len:11,h:1.7},{i:2430,off:4,w:6.4,len:11,h:1.7}],pads:[{i:120,off:0,w:4.6,len:36},{i:620,off:-5,w:4.6,len:36},{i:1740,off:5.8,w:4.6,len:36},{i:2210,off:0,w:4.6,len:36},{i:2920,off:0,w:4.6,len:36}]}},yf=Object.keys(jn);function yn(i,t,e){let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}var Hs=class{constructor(t="day"){this.id=jn[t]?t:"day",this.map=jn[this.id],this.tunnels=this.map.tunnels,this.ramps=this.map.ramps.slice(),this.pads=(this.map.pads||[]).slice(),this.open=this.map.open||this.map.wall||15,this.half=this.map.half||8,this.wall=this.map.wall||15,this.grip=this.map.grip||1,this.laps=this.map.laps||3;let e=this.map.control.map(([h,u,f])=>new P(h,u,f));this.curve=new Ac(e,!0,"centripetal"),this.length=this.curve.getLength();let n=this.N=Math.round(this.length/1.5);this.seg=this.length/n,this.pts=this.curve.getSpacedPoints(n).slice(0,n);for(let h of this.tunnels)for(let u=h.a;u<=h.b;u++)this.pts[u].y-=h.depth*yn(h.a,h.in+8,u)*(1-yn(h.out-8,h.b,u));this.tan=[],this.side=[];for(let h=0;h<n;h++){let u=this.pts[(h-1+n)%n],f=this.pts[(h+1)%n],d=new P(f.x-u.x,0,f.z-u.z).normalize();this.tan.push(d),this.side.push(new P(d.z,0,-d.x))}let s=h=>Math.atan2(h.x,h.z);this.curv=[];for(let h=0;h<n;h++){let u=s(this.tan[(h+3)%n])-s(this.tan[(h-3+n)%n]);this.curv.push(Math.atan2(Math.sin(u),Math.cos(u))/(6*this.seg))}this.corner=this.curv.map((h,u)=>{let f=0;for(let d=-14;d<=14;d++)f=Math.max(f,Math.abs(this.curv[(u+d+n)%n]));return yn(1/110,1/55,f)}),this.edges=[this.room(1),this.room(-1)],this.fields(),this.reach=(this.open+10)**2;let r=1/0,o=-1/0,a=1/0,c=-1/0,l=1/0;for(let h of this.pts)r=Math.min(r,h.x),o=Math.max(o,h.x),a=Math.min(a,h.z),c=Math.max(c,h.z),l=Math.min(l,h.y);this.bounds={minX:r,maxX:o,minZ:a,maxZ:c},this.cx=(r+o)/2,this.cz=(a+c)/2,this.groundY=l-.6}room(t){let{N:e,pts:n,side:s,curv:r,map:o,wall:a,open:c}=this,l=new Float32Array(e);for(let u=0;u<e;u++){let f=c;if((u<24||u>e-36||u<(o.city||0))&&(f=a),this.tunnels.some(d=>u>d.in-24&&u<d.out+24)&&(f=a),(o.narrow||[]).some(d=>Math.abs(u-d)<16)&&(f=a),r[u]*t>1e-4&&(f=Math.min(f,.78/(r[u]*t)-3)),f>a)for(let d=0;d<e;d+=3){if(Math.min(Math.abs(u-d),e-Math.abs(u-d))<40)continue;let g=n[d].x-n[u].x,x=n[d].z-n[u].z,m=Math.hypot(g,x);m<c*2+24&&(g*s[u].x+x*s[u].z)*t>m*.35&&(f=Math.min(f,m/2-10))}l[u]=Math.max(a,f)}let h=this.seg*.32;for(let u=1;u<2*e;u++)l[u%e]=Math.min(l[u%e],l[(u-1)%e]+h);for(let u=2*e;u>0;u--)l[u%e]=Math.min(l[u%e],l[(u+1)%e]+h);return l}edgeAt(t,e,n=0){let s=this.edges[e<0?1:0],r=s[(t+(n<0?-1:1)+this.N)%this.N];return s[t]+(r-s[t])*Math.min(1,Math.abs(n)/this.seg)}fields(){for(let t=60,e=0;t<this.N-60;t+=70,e++){let n=e%2?1:-1,s=Math.min(this.edgeAt(t,n),this.edgeAt(t+12,n));if(s<this.half+20)continue;let r=n*(this.half+(s-this.half)*(.42+e*7%5*.05));e%3===2?this.pads.push({i:t,off:r,w:6,len:36}):this.ramps.push({i:t,off:r,w:7.5,len:12,h:1.6+e*3%4*.25})}this.ramps.sort((t,e)=>t.i-e.i)}at(t,e,n=0){let s=this.pts[t],r=this.side[t];return new P(s.x+r.x*e,s.y+n,s.z+r.z*e)}rampNear(t,e,n,s=0,r=0,o=0){for(let a of this.ramps){let c=(t-a.i)*this.seg+e;if(c>-s&&c<a.len+r&&Math.abs(n-a.off)<a.w/2+o)return{r:a,s:c,d:n-a.off}}return null}rampH(t,e){return e<=0?0:e<=t.len?t.h*(e/t.len)**1.25:t.h*(1+1.25*(e-t.len)/t.len)}rampAt(t,e,n){let s=this.rampNear(t,e,n);return s?this.rampH(s.r,s.s):0}under(t){return this.tunnels.find(e=>t>=e.in&&t<=e.out)}splitAt(t){let e=this.under(t);return e&&e.split?1*Math.max(0,Math.min(1,(t-e.in-10)/9,(e.out-10-t)/9)):0}splitAhead(t){return this.tunnels.some(e=>e.split&&t>e.in-45&&t<e.out-6)}padAt(t,e,n){return this.pads.some(s=>{let r=(t-s.i)*this.seg+e;return r>0&&r<s.len&&Math.abs(n-s.off)<s.w/2})}isCurb(t){return this.corner[t]>.3}project(t,e,n=-1){let s=this.N,r=0,o=1/0;if(n>=0)for(let p=-30;p<=30;p++){let y=(n+p+s)%s,_=this.pts[y],v=(_.x-t)**2+(_.z-e)**2;v<o&&(o=v,r=y)}(n<0||o>this.reach)&&({best:r,bd:o}=this.nearestGlobal(t,e));let a=this.pts[r],c=this.tan[r],l=this.side[r],h=t-a.x,u=e-a.z,f=h*c.x+u*c.z,d=h*l.x+u*l.z,g=this.pts[(r+1)%s],x=this.pts[(r-1+s)%s],m=(g.y-x.y)/(2*this.seg);return{i:r,off:d,along:f,y:a.y+m*f,slope:m,t:c,s:l}}nearestGlobal(t,e){let n=this.N,s=0,r=1/0;for(let a=0;a<n;a+=4){let c=this.pts[a],l=(c.x-t)**2+(c.z-e)**2;l<r&&(r=l,s=a)}let o=s;for(let a=-4;a<=4;a++){let c=(o+a+n)%n,l=this.pts[c],h=(l.x-t)**2+(l.z-e)**2;h<r&&(r=h,s=c)}return{best:s,bd:r}}gridPose(t){let e=Math.floor(t/2),n=t%2,s=8+e*9,r=(-Math.round(s/this.seg)%this.N+this.N)%this.N,o=this.tan[r];return{pos:this.at(r,n?3.4:-3.4,0),yaw:Math.atan2(o.x,o.z),i:r}}ranges(t){let e=this.N,n=[],s=-1;for(let r=0;r<=e;r++){let o=r<e&&t(r);o&&s<0&&(s=r),!o&&s>=0&&(n.push([s,r-s]),s=-1)}return n}};var Zm=typeof document<"u",Ln={plain:0,asphalt:1,grass:2,rock:3,sand:4,snow:5};function Km(i){let t=i;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}var Jn=null;function vf(){if(Jn||!Zm)return Jn;let i=256,t=Km(77),e=new Map,n=(o,a)=>{let c=o*100+a;return e.has(c)||e.set(c,Float32Array.from({length:o*o},t)),e.get(c)},s=(o,a,c,l,h=1)=>{let u=n(c,l),f=o/i*c,d=a/i*c*h%c,g=Math.floor(f)%c,x=Math.floor(d)%c,m=(g+1)%c,p=(x+1)%c,y=f-Math.floor(f),_=d-Math.floor(d);return y=y*y*(3-2*y),_=_*_*(3-2*_),(u[x*c+g]*(1-y)+u[x*c+m]*y)*(1-_)+(u[p*c+g]*(1-y)+u[p*c+m]*y)*_},r=new Uint8Array(i*i*4);for(let o=0;o<i;o++)for(let a=0;a<i;a++){let c=(o*i+a)*4,l=s(a,o,128,0)*.55+s(a,o,64,1)*.3+t()*.25,h=s(a,o,128,2)*.6+s(a,o,64,3)*.35+s(a,o,16,4)*.15,u=0,f=.5,d=8;for(let x=0;x<4;x++,d*=2,f*=.55)u+=(1-Math.abs(s(a,o,d,5+x)*2-1))*f;let g=0;for(let x=0,m=.5,p=4;x<5;x++,p*=2,m*=.5)g+=s(a,o,p,9+x)*m;r[c]=Math.min(255,l*250),r[c+1]=Math.min(255,h*240),r[c+2]=Math.min(255,u*235),r[c+3]=Math.min(255,g*262)}return Jn=new ks(r,i,i,dn),Jn.wrapS=Jn.wrapT=Ii,Jn.magFilter=Be,Jn.minFilter=Tn,Jn.generateMipmaps=!0,Jn.anisotropy=4,Jn.needsUpdate=!0,Jn}function jm(i){let t=new ai({vertexColors:!0}),e=vf();if(!e)return t;let n=new Ct(i.x,i.z).normalize();return t.onBeforeCompile=s=>{s.uniforms.uN={value:e},s.uniforms.uSun={value:n},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aKind;
varying float vKind;
varying vec3 vP;
varying vec3 vN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKind = aKind;
vP = position;
vN = normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uN;
uniform vec2 uSun;
varying float vKind;
varying vec3 vP;
varying vec3 vN;
// \u0440\u0435\u043B\u044C\u0435\u0444: \u0441\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0435\u043C \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u0441 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u0442\u043E\u0447\u043A\u043E\u0439 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0441\u043E\u043B\u043D\u0446\u0430 \u2014 \u0432\u044B\u0441\u0442\u0443\u043F\u044B \u0441\u0432\u0435\u0442\u043B\u0435\u0435, \u044F\u043C\u043A\u0438 \u0442\u0435\u043C\u043D\u0435\u0435
float relief(vec2 uv, float e, vec4 ch) { return dot(texture2D(uN, uv) - texture2D(uN, uv + uSun * e), ch); }`).replace("#include <color_fragment>",`#include <color_fragment>
{
  float k = floor(vKind + 0.5);
  vec2 g = vP.xz;
  vec3 c = diffuseColor.rgb;
  float far = smoothstep(30.0, 190.0, length(vViewPosition));
  if (k < 0.5) c *= 0.93 + 0.14 * texture2D(uN, vec2(g.x + g.y, vP.y) * 0.11).a;
  else if (k < 1.5) {
    // \u0430\u0441\u0444\u0430\u043B\u044C\u0442: \u0437\u0435\u0440\u043D\u043E, \u0437\u0430\u043F\u043B\u0430\u0442\u044B, \u0442\u0440\u0435\u0449\u0438\u043D\u044B
    float grain = texture2D(uN, g * 0.42).r, patchy = texture2D(uN, g * 0.021).a, crack = texture2D(uN, g * 0.055 + 0.3).b;
    c *= mix(0.8 + 0.48 * grain, 1.06, far) * (0.9 + 0.34 * patchy);
    c *= 1.0 - 0.34 * smoothstep(0.8, 0.9, crack) * (1.0 - far);
    c += relief(g * 0.42, 0.004, vec4(1.0, 0.0, 0.0, 0.0)) * 0.10 * (1.0 - far);
  } else if (k < 2.5) {
    // \u0442\u0440\u0430\u0432\u0430: \u0442\u0440\u0430\u0432\u0438\u043D\u043A\u0438, \u0441\u0443\u0445\u0438\u0435 \u0438 \u0441\u043E\u0447\u043D\u044B\u0435 \u043F\u044F\u0442\u043D\u0430
    float blade = texture2D(uN, g * 0.27).g, tuft = mix(texture2D(uN, g * 0.06).a, texture2D(uN, g * 0.0117 + 0.7).a, smoothstep(90.0, 420.0, length(vViewPosition))), field = texture2D(uN, g * 0.0037).a;
    c *= mix(0.55 + 0.9 * blade, 1.0, far * 0.8) * (0.72 + 0.56 * tuft);
    c = mix(c, c * vec3(1.32, 1.12, 0.62), smoothstep(0.5, 0.74, field) * 0.65);
    c = mix(c, vec3(0.20, 0.145, 0.085), smoothstep(0.66, 0.78, tuft) * (1.0 - smoothstep(0.35, 0.6, blade)) * 0.55 * (1.0 - far));
    c *= 1.0 + relief(g * 0.27, 0.006, vec4(0.0, 1.0, 0.0, 0.0)) * 1.3 * (1.0 - far);
  } else if (k < 3.5) {
    // \u0441\u043A\u0430\u043B\u0430: \u0441\u043B\u043E\u0438 \u0438 \u0442\u0440\u0435\u0449\u0438\u043D\u044B; \u043D\u0430 \u043A\u0440\u0443\u0442\u044B\u0445 \u0441\u043A\u043B\u043E\u043D\u0430\u0445 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u0438\u0434\u0451\u0442 \u043F\u043E \u0441\u0442\u0435\u043D\u0435
    vec3 an = abs(vN);
    vec2 w = an.y > 0.72 ? g : (an.x > an.z ? vec2(vP.z, vP.y) : vec2(vP.x, vP.y));
    // \u0432\u0434\u0430\u043B\u0438 \u043C\u0435\u043B\u043A\u0438\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u0441\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0441\u0435\u0442\u043A\u0443 \u2014 \u0431\u0435\u0440\u0451\u043C \u043A\u0440\u0443\u043F\u043D\u044B\u0439
    float away = smoothstep(120.0, 520.0, length(vViewPosition));
    float ridge = mix(texture2D(uN, w * 0.045).b, texture2D(uN, w * 0.0061 + texture2D(uN, w * 0.0013).ra * 0.35).b, away), small = mix(texture2D(uN, w * 0.19).b, texture2D(uN, w * 0.0173 + 0.4).b, away), layer = texture2D(uN, vec2(w.x * 0.012, vP.y * 0.085)).a;
    c *= (0.52 + 0.62 * ridge) * (0.74 + 0.38 * small) * (0.78 + 0.46 * layer) * 1.12;
    c *= 1.0 + relief(w * mix(0.09, 0.0093, away), 0.012, vec4(0.0, 0.0, 1.0, 0.0)) * 1.1;
  } else if (k < 4.5) {
    // \u043F\u0435\u0441\u043E\u043A: \u0440\u044F\u0431\u044C \u043E\u0442 \u0432\u0435\u0442\u0440\u0430 \u0438 \u0437\u0435\u0440\u043D\u043E
    float rip = texture2D(uN, vec2(g.x * 0.05 + g.y * 0.02, g.y * 0.16)).b, grain = texture2D(uN, g * 0.5).r, big = texture2D(uN, g * 0.012).a;
    c *= (0.84 + 0.22 * rip) * mix(0.84 + 0.3 * grain, 1.0, far) * (0.84 + 0.32 * big);
    c *= 1.0 + relief(vec2(g.x * 0.05 + g.y * 0.02, g.y * 0.16), 0.02, vec4(0.0, 0.0, 1.0, 0.0)) * 0.45 * (1.0 - far);
  } else {
    // \u0441\u043D\u0435\u0433: \u043C\u044F\u0433\u043A\u0438\u0435 \u043D\u0430\u043D\u043E\u0441\u044B, \u0433\u043E\u043B\u0443\u0431\u044B\u0435 \u0442\u0435\u043D\u0438, \u0438\u0441\u043A\u0440\u044B
    float drift = mix(texture2D(uN, g * vec2(0.035, 0.06)).a, texture2D(uN, g * 0.0058).a, smoothstep(90.0, 420.0, length(vViewPosition))), grain = texture2D(uN, g * 0.6).r;
    c *= 0.86 + 0.24 * drift;
    c = mix(c, c * vec3(0.8, 0.9, 1.08), smoothstep(0.55, 0.3, drift) * 0.7);
    c *= 1.0 + relief(g * vec2(0.035, 0.06), 0.02, vec4(0.0, 0.0, 0.0, 1.0)) * (1.0 - far);
    c += smoothstep(0.93, 1.0, grain) * 0.22 * (1.0 - far);
  }
  diffuseColor.rgb = c;
}`)},t}var zi=(i,t=1,e=1)=>{let n=new pt(i).convertLinearToSRGB();return`rgba(${Math.min(255,n.r*255*t)|0},${Math.min(255,n.g*255*t)|0},${Math.min(255,n.b*255*t)|0},${e})`},Jm={round:[0,0,256,320],pine:[256,0,192,320],poplar:[448,0,128,320],palm:[576,0,320,320],bush:[0,320,256,192],grass:[256,320,256,128],dry:[512,320,256,128],cactus:[896,0,128,320]};function ab(i,t){if(!Zm)return null;let e=document.createElement("canvas");e.width=1024,e.height=512;let n=e.getContext("2d"),s=Km(t.length*991+5),r=t==="snow",o=(m,p,y,_)=>{n.fillStyle=_,n.beginPath(),n.ellipse(m,p,y,y*(.45+s()*.3),s()*3.14,0,6.3),n.fill()},a=(m,p,y,_,v)=>{for(let C=0;C<14;C++){let S=C/13-.5;n.strokeStyle=zi(i.trunk,.5+(.5+S)*.8*(.8+s()*.4)),n.lineWidth=_/11,n.beginPath(),n.moveTo(m+S*_,p),n.lineTo(m+S*v,y),n.stroke()}},c=(m,p,y,_,v,C,S,E)=>{let A=Array.from({length:26},()=>{let M=s()*6.283,b=Math.sqrt(s())*.74;return[m+Math.cos(M)*y*b,p+Math.sin(M)*_*b,.26+s()*.2]}).sort((M,b)=>b[1]-M[1]);for(let M of[.42,.7,1,1.28])for(let b=0;b<S;b++){let[L,D,N]=A[s()*A.length|0],z=s()*6.283,$=Math.sqrt(s())*(M>1.1?.8:1.05),q=L+Math.cos(z)*y*N*$-(M-.8)*y*.13,tt=D+Math.sin(z)*_*N*$-(M-.8)*_*.18,X=1-(tt-(p-_))/(_*2);o(q,tt,E*(.7+s()*.7),zi(s()>.5?v:C,M*(.55+.5*X)*(.85+s()*.3)))}},l=m=>{let[p,y,_,v]=Jm[m];return n.save(),n.beginPath(),n.rect(p+1,y+1,_-2,v-2),n.clip(),n.translate(p,y),[_,v]},[h,u]=l("round");a(h/2,u,u*.45,20,9);for(let m of[-1,1])n.strokeStyle=zi(i.trunk,.6),n.lineWidth=6,n.beginPath(),n.moveTo(h/2,u*.7),n.lineTo(h/2+m*50,u*.45),n.stroke();c(h/2,u*.4,h*.45,u*.37,i.poplar,i.poplarLight,1500,4.2),n.restore(),[h,u]=l("pine"),a(h/2,u,20,13,2);for(let m=u*.9;m>12;m-=5.5){let p=(m/u)**.92*h*.47*(.86+s()*.2);for(let y=0;y<74;y++){let _=s()*2-1,v=h/2+_*p,C=Math.abs(_)*p*.34+s()*7;n.strokeStyle=zi(i.pine,(.42+s()*.75)*(1.05-_*.2)),n.lineWidth=1.3,n.beginPath(),n.moveTo(v,m+C-6),n.lineTo(v+_*8+(s()-.5)*5,m+C+5+s()*5),n.stroke()}if(r)for(let y=0;y<30;y++){let _=s()*2-1;o(h/2+_*p*.94,m+Math.abs(_)*p*.34-5+s()*3,3.4,zi(16186109,.86+s()*.16))}}n.restore(),[h,u]=l("poplar"),a(h/2,u,u*.5,11,5),c(h/2,u*.46,h*.4,u*.46,i.poplar,i.poplarLight,1100,3.4),n.restore(),[h,u]=l("palm"),n.strokeStyle=zi(9268040,.8);for(let m=0;m<40;m++){let p=m/39,y=h/2+26*(1-p)*(1-p)-4;n.strokeStyle=zi(9859917,.62+m%2*.3),n.lineWidth=15-p*5,n.beginPath(),n.moveTo(y,u-p*u*.66),n.lineTo(y-.8,u-(p+.03)*u*.66),n.stroke()}for(let m=0;m<17;m++){let p=-Math.PI*.5+(m/16*2-1)*2.15+(s()-.5)*.12,y=h*(.4+s()*.08),_=h/2-4,v=u*.33,C=.62+s()*.55;for(let S=0;S<46;S++){let E=S/45,A=_+Math.cos(p)*y*E,M=v+Math.sin(p)*y*E+E*E*y*.62,b=Math.sin(Math.min(1,E*1.15+.12)*3.1)*27;for(let L of[-1,1])n.strokeStyle=zi(5216828,C*(L<0?1.12:.72)*(.85+s()*.3)),n.lineWidth=2,n.beginPath(),n.moveTo(A,M),n.lineTo(A+Math.cos(p+L*1.15)*b*.8,M+Math.abs(Math.sin(p+L))*5+b*.55),n.stroke()}}n.restore(),[h,u]=l("bush"),c(h/2,u*.6,h*.46,u*.42,i.bush,r?15923195:i.poplar,1100,4),n.restore();for(let[m,p,y]of[["grass",i.grass,.35],["dry",i.grassDry,.8]]){[h,u]=l(m);for(let _=0;_<330;_++){let v=h*(.06+s()*.88),C=u*(.35+s()*.62)*(1-Math.abs(v/h-.5)*.8),S=(s()-.5)*44;n.strokeStyle=zi(s()<y?11902808:p,.5+s()*.75),n.lineWidth=1.4+s()*1.4,n.beginPath(),n.moveTo(v,u),n.quadraticCurveTo(v+S*.2,u-C*.6,v+S,u-C),n.stroke()}n.restore()}let f=n.getImageData(0,0,1024,512),d=f.data,g=new pt(i.poplar).convertLinearToSRGB();for(let m=0;m<d.length;m+=4)d[m+3]<8&&(d[m]=g.r*200,d[m+1]=g.g*200,d[m+2]=g.b*200,d[m+3]=0);let x=new ks(new Uint8Array(d.buffer.slice(0)),1024,512,dn);return x.colorSpace=fe,x.magFilter=Be,x.minFilter=Tn,x.generateMipmaps=!0,x.anisotropy=4,x.needsUpdate=!0,x}var Yo=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.w=[]}add(t,e,n,s,r,o,a,c,l=1){let[h,u,f,d]=Jm[t],g=(h+2)/1024,x=(h+f-2)/1024,m=(u+2)/512,p=(u+d-2)/512;for(let y=0;y<a;y++){let _=c+y/a*Math.PI,v=Math.cos(_)*r/2,C=Math.sin(_)*r/2,S=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]];for(let[E,A]of S){this.p.push(e+v*E,n+A*o,s+C*E);let M=Math.cos(_)*E*.6,b=Math.sin(_)*E*.6,L=.75+A*.4,D=Math.hypot(M,L,b);this.n.push(M/D,L/D,b/D),this.u.push(E<0?g:x,A?m:p),this.c.push(l,l,l),this.w.push(A*Math.min(1.4,o*.12))}}}mesh(t){let e=new ye;e.setAttribute("position",new Zt(this.p,3)),e.setAttribute("normal",new Zt(this.n,3)),e.setAttribute("uv",new Zt(this.u,2)),e.setAttribute("color",new Zt(this.c,3)),e.setAttribute("aSway",new Zt(this.w,1)),e.computeBoundingSphere();let n=new $t(e,t);return n.matrixAutoUpdate=!1,n}};function Qm(i,t,e){let n=new ai({map:ab(i,t),vertexColors:!0,alphaTest:.42,side:ke});return n.onBeforeCompile=s=>{s.uniforms.uT=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;
attribute float aSway;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = position.x * 0.13 + position.z * 0.17;
transformed.x += sin(uT * 1.5 + ph) * aSway * 0.13;
transformed.z += cos(uT * 1.2 + ph * 1.3) * aSway * 0.09;`),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`float faceDirection = 1.0;
vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`)},n}function t0(i,t,e,n={}){let s=r=>new pt(r);return new mn({side:cn,depthWrite:!1,fog:!1,uniforms:{uN:{value:vf()},uT:e,uTop:{value:s(i.skyTop)},uMid:{value:s(i.skyMid)},uLow:{value:s(i.skyLow)},uCloud:{value:s(i.cloud)},uSun:{value:t.clone().normalize()},uCover:{value:n.cover??.5},uWarm:{value:n.warm??0}},vertexShader:`varying vec3 vD;
void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D uN; uniform float uT, uCover, uWarm; uniform vec3 uTop, uMid, uLow, uCloud, uSun; varying vec3 vD;
void main() {
  vec3 d = normalize(vD);
  float h = max(d.y, 0.0), s = max(dot(d, uSun), 0.0);
  vec3 col = mix(mix(uLow, uMid, smoothstep(0.0, 0.2, h)), uTop, smoothstep(0.14, 0.72, h));
  col += (vec3(1.0, 0.86, 0.62) * pow(s, 9.0) * 0.22 + vec3(1.0, 0.94, 0.82) * pow(s, 90.0) * 0.6 + vec3(1.0) * smoothstep(0.9993, 0.9997, s));
  // \u0434\u0432\u0430 \u0441\u043B\u043E\u044F \u043E\u0431\u043B\u0430\u043A\u043E\u0432 \u043F\u043B\u044B\u0432\u0443\u0442 \u0441 \u0440\u0430\u0437\u043D\u043E\u0439 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C\u044E; \u0441\u043D\u0438\u0437\u0443 \u0438 \u043A \u0441\u043E\u043B\u043D\u0446\u0443 \u043E\u043D\u0438 \u0441\u0432\u0435\u0442\u043B\u0435\u0435
  vec2 p = d.xz / (h + 0.16);
  float a = texture2D(uN, p * 0.055 + uT * 0.0007).a * 0.62 + texture2D(uN, p * 0.15 - uT * 0.0011).a * 0.27 + texture2D(uN, p * 0.42 + 0.2).a * 0.11;
  float b = texture2D(uN, (p + uSun.xz * 0.55) * 0.055 + uT * 0.0007).a * 0.62 + texture2D(uN, (p + uSun.xz * 0.3) * 0.15 - uT * 0.0011).a * 0.38;
  float edge = mix(0.55, 0.3, uCover), m = smoothstep(edge, edge + 0.13, a) * smoothstep(0.02, 0.16, h);
  float lit = clamp(0.62 + (a - b) * 3.2, 0.0, 1.0);
  vec3 cl = mix(uCloud * vec3(0.6, 0.66, 0.76), uCloud * vec3(1.04, 1.02, 0.99), lit) + vec3(1.0, 0.8, 0.5) * pow(s, 6.0) * (0.12 + uWarm * 0.3);
  col = mix(col, cl, m * 0.93);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`})}function e0(i,t,e){let n=r=>new pt(r),s=ff.clone(at.fog);return new mn({fog:!0,uniforms:{...s,uN:{value:vf()},uT:e,uDeep:{value:n(i.waterDeep).multiplyScalar(.55)},uShal:{value:n(i.water).multiplyScalar(.75)},uSky:{value:n(i.skyMid)},uLow:{value:n(i.skyLow)},uSun:{value:t.clone().normalize()}},vertexShader:`#include <fog_pars_vertex>
varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,fragmentShader:`#include <fog_pars_fragment>
uniform sampler2D uN; uniform float uT; uniform vec3 uDeep, uShal, uSky, uLow, uSun; varying vec3 vW;
float wave(vec2 p) { return texture2D(uN, p * 0.018 + vec2(uT * 0.011, uT * 0.004)).a + texture2D(uN, p * 0.05 - vec2(uT * 0.013, uT * 0.018)).a * 0.6 + texture2D(uN, p * 0.17 + uT * 0.02).a * 0.22; }
void main() {
  vec3 V = normalize(cameraPosition - vW);
  float dist = length(cameraPosition - vW), e = 0.7, h0 = wave(vW.xz), k = 1.5 / (1.0 + dist * 0.012);
  vec3 n = normalize(vec3((h0 - wave(vW.xz + vec2(e, 0.0))) * k, e * 0.62, (h0 - wave(vW.xz + vec2(0.0, e))) * k));
  float f = 0.03 + 0.97 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  vec3 R = reflect(-V, n);
  vec3 sky = mix(uLow, uSky, smoothstep(0.0, 0.45, abs(R.y)));
  vec3 col = mix(mix(uDeep, uShal, smoothstep(0.75, 1.15, h0)), sky, clamp(f, 0.0, 0.85));
  float s = max(dot(R, uSun), 0.0);
  col += vec3(1.0, 0.93, 0.78) * (pow(s, 180.0) * 1.6 + pow(s, 22.0) * 0.12);
  col += smoothstep(1.2, 1.36, h0) * 0.16;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`})}var s0={skyTop:684e3,skyMid:3120372,skyLow:11132152,cloud:16777215,road:6053734,roadDark:5461597,shoulder:8092798,apron:8685452,pave:13882059,paveDark:12763837,line:16777215,center:16762394,ink:1843760,red:14689838,white:16250092,rail:13226198,railDark:9279392,grass:7320124,grassDark:5215794,grassDry:10730828,verge:8700743,sand:15126419,rock:9667183,rockDark:7562840,snow:16514559,mid:8231498,high:9410477,pineTop:3443280,water:1688518,waterDeep:826804,poplar:4165423,poplarLight:6073141,trunk:8016435,pine:2914885,bush:5742902,wallA:15979914,wallB:15774860,wallC:16181968,wallD:15044460,roof:11883066,window:2785175,frame:4481164,door:9065008,dome:1484725,tile:1929144,green:3116878},Gc={day:{fog:11132152,fogNear:260,fogFar:1500,sky:14478591,bounce:11578260,hemi:1.8,sun:16773330,sunPower:2.8},snow:{fog:14674676,fogNear:160,fogFar:1250,sky:15397887,bounce:12175064,hemi:1.95,sun:16774112,sunPower:2.3,air:{color:16777215,size:.2,fall:5,drift:2},dust:16777215,pal:{skyTop:7316440,skyMid:11127272,skyLow:15134711,cloud:16054524,road:9872047,roadDark:9148325,shoulder:12109008,apron:12832473,pave:15134195,paveDark:14016488,grass:15857403,grassDark:14543090,grassDry:15200246,verge:16054524,sand:14477296,rock:9279398,rockDark:7437453,snow:16777215,mid:11846354,high:14674161,water:10474730,waterDeep:8241116,poplar:4157276,poplarLight:15331831,pine:3105616,pineTop:15988988,bush:15003124,trunk:6112824,roof:15988988,wallA:13209694,wallB:11561541,wallC:14201994,wallD:10246718}},drift:{fog:16176038,fogNear:200,fogFar:1300,sky:16772301,bounce:11045474,hemi:1.8,sun:16768942,sunPower:2.8,air:{color:15764012,size:.24,fall:1.6,drift:3},pal:{skyTop:4886486,skyMid:10274020,skyLow:16507837,cloud:16774370,road:5592670,roadDark:4934741,grass:12034622,grassDark:9734458,grassDry:13806408,verge:13085510,rock:9402984,rockDark:7495504,mid:11567162,high:10193536,poplar:14711330,poplarLight:15771950,pine:6126133,pineTop:8032060,bush:13190943,trunk:6111280}},peak:{fog:12901615,fogNear:240,fogFar:1700,sky:14741247,bounce:10134432,hemi:1.8,sun:16773850,sunPower:2.8,pal:{skyTop:2060240,skyMid:6269931,skyLow:13625078,grass:8365651,grassDark:6260549,grassDry:10725491,verge:9219676,rock:9146264,rockDark:7172733,mid:8161912,high:10989499,poplar:3832387,poplarLight:5214544,pine:2911045,pineTop:4163159,bush:6131525}},coast:{fog:12577014,fogNear:320,fogFar:2600,sky:14874111,bounce:12760206,hemi:1.85,sun:16774100,sunPower:2.9,pal:{skyTop:1015776,skyMid:4633844,skyLow:13168378,grass:9289804,grassDark:6923582,grassDry:14208892,verge:14930326,sand:15982502,rock:11573886,rockDark:9468770,water:1623503,waterDeep:758717,mid:9087066,high:10727092,wallA:16777215,wallB:16767416,wallC:16248800,wallD:15903116,roof:14709578}},canyon:{fog:16762255,fogNear:200,fogFar:1300,sky:16769992,bounce:12089678,hemi:1.75,sun:16767392,sunPower:2.9,pal:{skyTop:4157380,skyMid:16095835,skyLow:16767392,cloud:16770767,road:6445402,roadDark:5853009,shoulder:9075312,apron:10521208,pave:14468002,paveDark:13414540,grass:14457430,grassDark:13008706,grassDry:15250026,verge:14260826,sand:15780234,rock:12869690,rockDark:10307372,snow:14846550,mid:14252616,high:10307372,poplar:5212741,poplarLight:6987084,pine:4685898,bush:9280074}}},W={...s0};function n0(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ke(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Ze(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(Ke(e,n)*(1-o)+Ke(e+1,n)*o)*(1-a)+(Ke(e,n+1)*(1-o)+Ke(e+1,n+1)*o)*a}var Vc=new Map,cb=["grass","grassDark","grassDry","verge","sand","rock","rockDark","mid","high","snow","road","roadDark","poplar","poplarLight","pine","pineTop","bush"];function lb(i){Object.assign(W,s0,Gc[i].pal);let t=new pt,e={},[n,s]=i==="snow"?[.8,.97]:i==="canyon"?[.8,.88]:[.66,.8];for(let a of cb)t.set(W[a]).getHSL(e,fe),W[a]=t.setHSL(e.h,e.s*n,e.l*(e.l>.85?.97:s),fe).getHex();Vc.clear();let r=i==="snow"?Ln.snow:i==="canyon"?Ln.sand:Ln.grass,o=(a,...c)=>c.forEach(l=>Vc.set(W[l],a));if(o(Ln.asphalt,"road","roadDark","shoulder","apron"),o(r,"grass","grassDark","grassDry"),o(i==="coast"?Ln.sand:r,"verge"),o(Ln.sand,"sand"),o(i==="canyon"||i==="snow"?Ln.rock:Ln.grass,"mid"),o(Ln.rock,"rock","rockDark","high"),o(i==="canyon"?Ln.rock:Ln.snow,"snow"),i==="canyon")for(let a of[12145455,14252616,12869690,15243874,11028779,13659200])Vc.set(a,Ln.rock)}var i0=new Map;function hb(i){let t=i0.get(i);return t||i0.set(i,t=new pt(i)),t}var ds=class{constructor(){this.p=[],this.c=[],this.k=[]}tri(t,e,n,s,r=1){let o=hb(s);this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let c=0;c<3;c++)this.c.push(o.r*r,o.g*r,o.b*r);let a=Vc.get(s)||0;this.k.push(a,a,a)}quad(t,e,n,s,r,o=1){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}soften(t){let e=t.attributes.position.array,n=t.attributes.normal.array,s=t.attributes.color.array,r=this.k,o=r.length,a=new Map,c=u=>(Math.round(e[u*3]*6)+6e4)*137438953472+(Math.round(e[u*3+2]*6)+6e4)*262144+Math.round(e[u*3+1]*6)+6e4,l=[];for(let u=0;u<o;u++){if(r[u]<2)continue;let f=c(u),d=u*3,g=a.get(f);g===void 0&&(a.set(f,g=l.length/7),l.push(0,0,0,0,0,0,0));let x=g*7;for(let m=0;m<3;m++)l[x+m]+=n[d+m],l[x+3+m]+=s[d+m];l[x+6]++}let h=n.slice();for(let u=0;u<o;u++){if(r[u]<2)continue;let f=u*3,d=a.get(c(u))*7,g=Math.hypot(l[d],l[d+1],l[d+2])||1,x=l[d]/g,m=l[d+1]/g,p=l[d+2]/g;x*n[f]+m*n[f+1]+p*n[f+2]>.45&&(h[f]=x,h[f+1]=m,h[f+2]=p);for(let y=0;y<3;y++)s[f+y]=s[f+y]*.25+l[d+3+y]/l[d+6]*.75}n.set(h)}box(t,e,n,s,r,o,a,c,l=c){let h=t(e,s,o),u=t(n,s,o),f=t(n,s,a),d=t(e,s,a),g=t(e,r,o),x=t(n,r,o),m=t(n,r,a),p=t(e,r,a);this.quad(d,f,m,p,c),this.quad(u,h,g,x,c),this.quad(f,u,x,m,c),this.quad(h,d,p,g,c),this.quad(p,m,x,g,l)}lathe(t,e,n,s,r=0){let o=(a,c)=>{let[l,h]=n[a],u=(c+a%2*r)/e*Math.PI*2;return t(Math.cos(u)*l,h,Math.sin(u)*l)};for(let a=0;a<n.length-1;a++)for(let c=0;c<e;c++){let l=o(a,c),h=o(a,c+1),u=o(a+1,c+1),f=o(a+1,c),d=typeof s=="function"?s(a,c):s;n[a][0]>.001&&this.tri(l,f,h,d),n[a+1][0]>.001&&this.tri(h,f,u,d)}}mesh(t){let e=new ye;e.setAttribute("position",new Zt(this.p,3)),e.setAttribute("color",new Zt(this.c,3)),e.computeVertexNormals(),this.soften(e),e.setAttribute("aKind",new uc(this.k,1)),e.computeBoundingSphere();let n=new $t(e,t);return n.matrixAutoUpdate=!1,n}},jr=14,Vs=2,$o=class{constructor(t,e,n){this.track=t,this.sunDir=n,this.canyon=t.id==="canyon",this.home=t.id==="day";let s=t.bounds,r=Math.max(s.maxX-s.minX,s.maxZ-s.minZ)/2;this.big=Math.max(1,(r+87)/372),this.half=r,this.group=new Ie,lb(t.id),this.time={value:0},this.leaves=Array.from({length:jr},()=>new Yo),this.rnd=n0(20261218),this.mat=jm(n),this.chunks=Array.from({length:jr},()=>new ds),this.shade=new ds,this.groundY=Math.min(...t.pts.map(c=>c.y))-.6,this.lake=this.home?{x:-72,z:2,r:92,y:this.groundY-1.2}:t.id==="coast"?{x:0,z:-1130,r:690,y:this.groundY-1.2}:{x:1e5,z:1e5,r:1,y:this.groundY-1.2},this.taken=[],this.road(),this.rails(),this.signs(),this.ramps(),this.pads();for(let c of t.tunnels)this.tunnel(c);this.start(),this.lamps(),this.skidArt(),this.canyon?(this.cliffs(),this.arches(),this.desert()):this.home?(this.bazaar(),this.village(),this.madrasa(),this.rocks(),this.trees()):(this.hamlets(),this.boulders(),this.forest());let o=[...this.chunks.map(c=>c.mesh(this.mat)),this.ground()];for(let c of o)c.receiveShadow=!0;this.group.add(...o,this.mountains(),this.sky()),this.meadow(),this.lake.r>1&&this.group.add(this.water()),this.group.add(this.sky2=this.balloons());let a=this.shade.mesh(new Ae({color:1318972,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,stencilWrite:!0,stencilFunc:Fm,stencilRef:0,stencilZPass:Om}));a.renderOrder=1,this.group.add(a),e.add(this.group),this.chunks=this.shade=null}update(t){this.t=(this.t||0)+t,this.time.value=this.t,this.sky2.position.y=Math.sin(this.t*.35)*5,this.sky2.updateMatrix()}setDetail(t){this.turf.visible=t}meadow(){let t=n0(4242),{N:e}=this.track,n=this.track.id,s=Array.from({length:jr},()=>new Yo),r=Math.min(1.6,(n==="canyon"?1300:n==="snow"?1100:5200)/(2*e));for(let a=0;a<e;a++)for(let c of[-1,1])for(let l=r;l>0;l--){if(t()>l||this.track.under(a))continue;let h=this.e(a,c),u=Pn+Kr+1.2;if(this.paved(a)&&h<ve+5)continue;let f=c*(u+t()**1.7*Math.min(34,h+9-u)),d=this.v(a,f),g=Math.abs(f);if(g>h-1.2&&g<h+1.2||this.track.ramps.some(p=>a>p.i-14&&a<p.i+14&&Math.abs(f-p.off)<p.w/2+1.5)||this.track.pads.some(p=>a>p.i-3&&a<p.i+28&&Math.abs(f-p.off)<p.w))continue;let x=d[1]-(g>h?.5+Math.max(0,(g-h-4.5)/7.5)*5:.06),m=.35+t()*.55;s[Math.floor(a/e*jr)].add(n==="canyon"||n==="snow"||t()<.3?"dry":"grass",d[0],x,d[2],m*2.6,m,2,t()*3.14,.8+t()*.35)}let o=Qm(W,n,this.time);this.turf=new Ie;for(let a of s)a.p.length&&this.turf.add(a.mesh(o));this.group.add(this.turf);for(let a of this.leaves)a.p.length&&this.group.add(a.mesh(o));this.leaves=null}balloons(){let t=new ds,e=this.rnd,{cx:n,cz:s,N:r}=this.track,o=[[14689838,16250092],[16762394,2385120],[1226173,16250092],[15763996,8138618],[3123279,16762394]];for(let a=0;a<7;a++){let c=this.v(Math.floor(a/7*r),(e()>.5?1:-1)*(70+e()*90)),l=c[1]+48+e()*55,h=8+e()*5,[u,f]=o[a%5],d=(g,x,m)=>[c[0]+g,l+x,c[2]+m];t.lathe(d,12,[[h*.22,-h*1.25],[h*.6,-h*.75],[h*.95,-h*.1],[h,h*.35],[h*.78,h*.85],[h*.35,h*1.12],[0,h*1.18]],(g,x)=>x%2?u:f),t.box(d,-1.1,1.1,-h*1.25-4.4,-h*1.25-2.6,-1.1,1.1,9067568,6111280);for(let g of[-1,1])for(let x of[-1,1])t.box(d,g-.05,g+.05,-h*1.25-2.6,-h*1.25,x-.05,x+.05,6111280)}return t.mesh(this.mat)}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}cliffs(){let{N:t,pts:e}=this.track,n=[12145455,14252616,12869690,15243874,11028779,13659200],s=4;for(let r of[-1,1]){let o=[];for(let h=0;h<t;h+=s){let u=this.v(h,r*(this.e(h,r)+43)),f=1e9;for(let y=0;y<t;y+=4)Math.min(Math.abs(h-y),t-Math.abs(h-y))>45&&(f=Math.min(f,(e[y].x-u[0])**2+(e[y].z-u[2])**2));let d=yn(.34,.5,Ze(h*.021+r*9,3.3)),g=yn(26,44,Math.sqrt(f)),x=h<40||h>t-40?0:1,m=yn(1/40,1/70,Math.max(0,this.track.curv[h]*r)),p=this.track.under(h+14)||this.track.under(h-14)?0:1;o.push((14+Ze(h*.05,r*5)*26)*d*g*x*m*p)}let a=o.length,c=o.map((h,u)=>(o[(u-1+a)%a]+o[u]*2+o[(u+1)%a])/4),l=[[0,0],[.3,1.6],[.34,4.2],[.66,5.6],[.7,8.6],[1,10],[1.02,20],[.4,34],[-.1,40]];for(let h=0;h<a;h++){let u=h*s,f=u+s>t?t:u+s,d=c[h],g=c[(h+1)%a],x=this.chunk(u);if(d<2.5&&g<2.5)continue;let m=(y,_,v)=>this.v(y,r*(this.e(y,r)+4.5+l[_][1]+(Ke(y%t,_*3+r)-.5)*2.2),-1.5+l[_][0]*v);for(let y=0;y<l.length-1;y++){let _=m(u,y,d),v=m(f,y,g),C=m(f,y+1,g),S=m(u,y+1,d),A=y===1||y===3||y>4?W.grass:n[(y+Math.floor(d/7))%n.length],M=.92+Ke(h,y)*.16;r>0?x.quad(_,v,C,S,A,M):x.quad(_,S,C,v,A,M)}let p=m(u,2,d);this.taken.push([p[0],p[2],13])}}}arches(){for(let t of[120,640,1090]){let e=this.frame(t,1e-4),n=this.chunk(t),s=12,r=ve+5,o=(a,c,l)=>{let h=a/s*Math.PI,u=.9+Ke(a,t)*.25;return e(l*u,Math.sin(h)*(c-4)*.92-1,Math.cos(h)*c)};for(let a=0;a<s;a++){let c=a%2?W.rock:14252616,l=r+5+Ke(a,t)*1.5,h=r+5+Ke(a+1,t)*1.5,u=3.4;n.quad(o(a,r,-u),o(a+1,r,-u),o(a+1,h,-u),o(a,l,-u),c),n.quad(o(a,l,u),o(a+1,h,u),o(a+1,r,u),o(a,r,u),c),n.quad(o(a,l,-u),o(a+1,h,-u),o(a+1,h,u),o(a,l,u),W.grass),n.quad(o(a,r,u),o(a+1,r,u),o(a+1,r,-u),o(a,r,-u),W.rockDark)}for(let a of[-1,1]){let c=e(0,0,a*(r+2));this.taken.push([c[0],c[2],7])}}}desert(){let t=this.rnd,{N:e,cx:n,cz:s}=this.track;for(let a=0;a<e;a+=4)for(let c of[-1,1]){if(t()>.6)continue;let l=c*(this.e(a,c)+3+t()*t()*60),[h,,u]=this.v(a,l),f=t();if(!this.free(h,u,1,1))continue;this.taken.push([h,u,1.2]);let d=this.height(h,u),g=this.chunk(a),x=t()*6.28,m=Math.cos(x),p=Math.sin(x),y=(_,v,C)=>[h+_*m-C*p,d+v,u+_*p+C*m];if(f<.45){let _=2.6+t()*3,v=4164172,C=3438145,S=(E,A)=>A%2?v:C;g.lathe(y,6,[[.42,-.5],[.46,_*.8],[.3,_*.96],[0,_]],S);for(let E of[-1,1]){if(t()>.75)continue;let A=_*(.35+t()*.2),M=_*(.25+t()*.15);g.box((b,L,D)=>y(b,L,D),Math.min(0,E*1.15),Math.max(0,E*1.15),A-.22,A+.22,-.22,.22,v),g.lathe((b,L,D)=>y(b+E*1.05,L,D),6,[[.27,A-.2],[.29,A+M],[0,A+M+.3]],S)}this.shadowTree(h,u,.5,_)}else if(f<.75){let _=.5+t()*.8;g.lathe(y,6,[[_*.7,-.3],[_*1.1,_*.5],[0,_]],(v,C)=>C%2?W.bush:11045448,.5)}else{let _=.8+t()*2.4;g.lathe(y,6,[[_,-.6],[_*.9,_*.5],[_*.4,_*1.05],[0,_*1.1]],(v,C)=>(v+C)%2?W.rock:W.rockDark,.5)}}let r=this.chunk(0),o=[W.rockDark,13659200,W.rock,15243874,12145455];for(let a=0;a<16;a++){let c=a/16*6.283+t()*.3,l=420+t()*260,h=n+Math.cos(c)*l,u=s+Math.sin(c)*l,f=34+t()*46,d=60+t()*80,g=this.groundY+8,x=(m,p,y)=>{let _=.85+Ze(m*.06+a,y*.06)*.35;return[h+m*_,g+p,u+y*_]};r.lathe(x,9,[[f*1.7,-30],[f*1.25,d*.3],[f,d*.36],[f*.96,d*.6],[f*.9,d*.64],[f*.86,d],[0,d*1.01]],(m,p)=>m>4?W.grass:o[(m+p%2)%5])}}chunk(t){let e=this.track.N;return this.chunks[Math.floor((t%e+e)%e/e*jr)]}e(t,e){let n=this.track.N;return this.track.edgeAt((Math.round(t)%n+n)%n,e)}v(t,e,n=0){let s=this.track.N,r=(t%s+s)%s,o=this.track.pts[r],a=this.track.side[r];return[o.x+a.x*e,o.y+n,o.z+a.z*e]}frame(t,e,n=0,s=0){let r=this.track.N,o=(t%r+r)%r,a=this.v(o,e,n),c=this.track.side[o],l=-Math.sign(e)||1,h=Math.cos(s),u=Math.sin(s),f=c.x*l,d=c.z*l,g=f*h+d*u,x=d*h-f*u;return(m,p,y)=>[a[0]+x*m+g*y,a[1]+p,a[2]-g*m+x*y]}free(t,e,n,s=3){let r=this.track.nearestGlobal(t,e),o=this.track.project(t,e,r.best);if(Math.sqrt(r.bd)<this.e(o.i,o.off)+s+n)return!1;for(let a of this.track.tunnels)if(r.best>a.in-10&&r.best<a.out+10&&r.bd<(ve+47)**2)return!1;return this.taken.every(([a,c,l])=>(a-t)**2+(c-e)**2>(l+n)**2)}paved(t){let e=this.track,n=e.N,s=(t%n+n)%n;if(s>n-34||s<(this.home?196:40))return!0;for(let r=-24;r<=24;r+=8)if(e.corner[(s+r+n)%n]>.3)return!0;return!1}curb(t){let e=this.track.N;return this.track.isCurb((t%e+e)%e)}road(){let{N:t}=this.track,e=Pn,n=Pn+Kr,s=n+2.6,r=e/2,o=[-n,-e,-e+.35,-e+.7,-r-.25,-r,-.42,-.16,.16,.42,r,r+.25,e-.7,e-.35,e,n],a=(x,m)=>{let p=this.e(x,m);return[s,s+(p-s)*.33,s+(p-s)*.67,p+.6,p+4.5,p+12].map(y=>y*m)},c=x=>[...a(x,-1).reverse(),...o,...a(x,1)],l=[-5.5,-.5,-.3,-.02,-.02,-.02],h=l.length,u=h*2+o.length,f=(x,m)=>x<h?l[x]:x>=u-h?l[u-1-x]:x===h||x===u-h-1?this.curb(m)?.1:-.02:0,d=(x,m,p,y)=>{let _=Math.abs(x),v=Math.min(y,u-2-y);if(v<2)return[v?W.grass:W.grassDark,.94+Ke(m,Math.sign(x)*3)*.12];if(v<h){let C=this.track.under(p),S=this.e(p,x)<ve+5;if(C||S&&this.paved(p))return v===5?[W.apron,1]:[m%2?W.pave:W.paveDark,1];if(v===5)return[W.verge,.95+Ke(m,Math.sign(x))*.1];let E=Ze(p*.045+x*.03,x*.06+5);return[E>.64?W.grassDry:E>.36||this.track.id==="coast"?W.grass:W.verge,.93+Ke(m,y)*.1]}return _>e?this.curb(p)?[m%2?W.red:W.white,1]:[W.shoulder,1]:_>e-.7&&_<e-.35?[W.line,1]:_>r&&_<r+.25?[m%4<2?W.line:W.road,1]:_>.16&&_<.42?[W.center,1]:[_>1&&_<r-.1?W.road:W.roadDark,1]},g=Math.floor(t/Vs);for(let x=0;x<g;x++){let m=x*Vs,p=x===g-1?t:m+Vs,y=this.chunk(m),_=this.track.under(m),v=c(m),C=c(p%t);for(let S=0;S<u-1;S++){let[E,A]=d((v[S]+v[S+1])/2,x,m,S);if(_&&(S<3||S>u-5))continue;let M=_?A*(_.dark?.24:.5):A;y.quad(this.v(m,v[S],f(S,m)),this.v(p,C[S],f(S,p)),this.v(p,C[S+1],f(S+1,p)),this.v(m,v[S+1],f(S+1,m)),E,M)}}}rails(){let{N:t}=this.track,e=[[.14,.42],[-.04,.6],[.06,.72],[-.04,.84],[.14,1.02]];for(let n of[-1,1])for(let s=0;s<t;s+=Vs){let r=Math.min(t,s+Vs),o=this.chunk(s),a=n*this.e(s,n),c=n*this.e(r%t,n),l=this.curb(s)?Math.floor(s/(Vs*2))%2?W.red:W.white:W.rail,h=(u,f,d,g,x,m,p)=>{let y=this.v(s,a+n*u,f),_=this.v(r,c+n*u,f),v=this.v(r,c+n*d,g),C=this.v(s,a+n*d,g);n>0===x?o.quad(y,_,v,C,m,p):o.quad(y,C,v,_,m,p)};for(let u=0;u<e.length-1;u++)h(...e[u],...e[u+1],!0,l,u%2?.8:1);h(.15,.4,.15,1.03,!1,W.railDark,1),s%(Vs*2)===0&&o.box(this.frame(s,a+n*.25),-.08,.08,-.6,.95,-.08,.08,W.railDark)}}ramps(){for(let t of this.track.ramps){let e=this.track,n=this.chunk(t.i),s=8,r=(l,h,u)=>{let f=t.i+l/e.seg,d=Math.floor(f),g=f-d,x=this.v(d,t.off+h,u),m=this.v(d+1,t.off+h,u);return x.map((p,y)=>p+(m[y]-p)*g)},o=l=>.03+t.h*(l/t.len)**1.25,a=t.w/2;for(let l=0;l<s;l++){let h=l/s*t.len,u=(l+1)/s*t.len,f=l%2?W.center:W.ink;n.quad(r(h,-a,o(h)),r(u,-a,o(u)),r(u,a,o(u)),r(h,a,o(h)),l===s-1?W.red:f),n.quad(r(h,a,-.1),r(h,a,o(h)),r(u,a,o(u)),r(u,a,-.1),W.red,.9),n.quad(r(h,-a,o(h)),r(h,-a,-.1),r(u,-a,-.1),r(u,-a,o(u)),W.red,.9)}let c=t.len;n.quad(r(c,a,-.1),r(c,a,o(c)),r(c,-a,o(c)),r(c,-a,-.1),W.railDark);for(let l of[-20,-13,-6])for(let h of[-1,1]){let u=r(l,0,.04),f=r(l+1.6,0,.04),d=r(l-1.8,h*a*.6,.04),g=r(l-.2,h*a*.6,.04);h>0?n.quad(u,f,g,d,W.white):n.quad(d,g,f,u,W.white)}}}tunnel(t){let{in:e,out:n}=t,s=t.dark?.34:1,r=ve+.75,o=3,a=[[r,-.6],[r,4.2],[r*.86,6.4],[r*.55,7.8],[0,8.4],[-r*.55,7.8],[-r*.86,6.4],[-r,4.2],[-r,-.6]],c=[[ve+43,-9],[ve+25,.5],[ve+12,6.5],[ve,10.6],[0,11.8],[-ve,10.6],[-ve-12,6.5],[-ve-25,.5],[-ve-43,-9]],l=(h,u,f,d,g,x,m,p)=>{let[y,_]=d[g],[v,C]=d[g+1],S=this.v(u,y,_),E=this.v(f,y,_),A=this.v(f,v,C),M=this.v(u,v,C);p?h.quad(S,E,A,M,x,m):h.quad(S,M,A,E,x,m)};for(let h=e;h<n;h+=o){let u=Math.min(n,h+o),f=this.chunk(h),d=(h-e)/o;for(let g=0;g<a.length-1;g++)l(f,h,u,a,g,d%4===0?9278623:6121077,(g>1&&g<6?.75:.9)*s,!0);for(let g of[-1,1]){let x=g>0?16762394:2610175,m=[[g*(r-.08),1.5],[g*(r-.08),1.8]];if(g<0&&m.reverse(),l(f,h,u,m,0,x,2.2,!0),!t.dark&&d%2===0){let p=[[g*4.2+.5,7.85],[g*4.2-.5,7.85]];l(f,h,u,p,0,W.white,2.4,!0)}}for(let g=0;g<c.length-1;g++)l(f,h,u,c,g,W.grass,.93+Ke(d,g)*.09,!1)}t.split&&this.divider(t);for(let[h,u]of[[e,!1],[n,!0]]){let f=this.chunk(h===e?e:n-1),d=x=>{for(let m=0;m<c.length-1;m++)if(x<=c[m][0]&&x>=c[m+1][0])return c[m+1][1]+(c[m][1]-c[m+1][1])*(x-c[m+1][0])/(c[m][0]-c[m+1][0]);return-9},g=(x,m,p,y,_)=>{let v=[this.v(h,x,m),this.v(h,x,d(x)+.5),this.v(h,p,d(p)+.5),this.v(h,p,y)];u||v.reverse(),f.quad(...v,_)};for(let x=0;x<a.length-1;x++)a[x][0]!==a[x+1][0]&&g(a[x][0],a[x][1],a[x+1][0],a[x+1][1],12167829);for(let x of[-1,1]){let m=[r,ve+6,ve+12,ve+25,ve+43].map(p=>p*x);for(let p=0;p<m.length-1;p++){let[y,_]=x>0?[m[p+1],m[p]]:[m[p],m[p+1]];g(y,-14,_,-14,p?W.rock:12167829)}for(let p=0;p<6;p++){let y=-.4+p*.8,_=[this.v(h,x*(r-.02),y),this.v(h,x*(r-.02),y+.8),this.v(h,x*(r+.7),y+.8),this.v(h,x*(r+.7),y)],v=this.track.tan[h],C=u?.06:-.06;for(let S of _)S[0]+=v.x*C,S[2]+=v.z*C;x>0===u&&_.reverse(),f.quad(..._,p%2?W.white:W.red)}}}}divider(t){for(let s=t.in+10;s<t.out-10;s+=2){let r=Math.min(t.out-10,s+2),o=this.chunk(s),a=Math.max(.05,this.track.splitAt(s)),c=Math.max(.05,this.track.splitAt(r)),l=(s-t.in-10)/2;for(let h of[-1,1]){let u=(d,g,x,m,p=0)=>{let y=[this.v(s,h*(a+p),d),this.v(r,h*(c+p),d),this.v(r,h*(c+p),g),this.v(s,h*(a+p),g)];h>0&&y.reverse(),o.quad(...y,x,m)},f=l<5||r>t.out-20;u(-.2,7.9,f?l%2?W.center:W.ink:6121077,f?1.6:.3),u(1.3,1.6,h>0?16732064:5632138,2.2,.04)}}}pads(){for(let t of this.track.pads){let e=this.track,n=t.w/2,s=(r,o)=>{let a=t.i+r/e.seg,c=Math.floor(a),l=a-c,h=this.v(c,t.off+o,.04),u=this.v(c+1,t.off+o,.04);return h.map((f,d)=>f+(u[d]-f)*l)};for(let r=0;r+3<=t.len;r+=3){let o=this.chunk(t.i+Math.floor(r/e.seg));o.quad(s(r,0),s(r+1.5,0),s(r,n),s(r-1.5,n),2610175,1.7),o.quad(s(r-1.5,-n),s(r,-n),s(r+1.5,0),s(r,0),2610175,1.7)}}}hamlets(){let t=this.rnd,{N:e,corner:n}=this.track,s=[W.wallA,W.wallB,W.wallC,W.wallD];for(let r=50,o=0;r<e-60;r+=13+Math.floor(t()*5)){if(Ze(r*.008,7)<.55||n[r]>.4)continue;let a=o++%2?1:-1;this.house(r,a*(this.e(r,a)+13+t()*9),8+t()*4,7+t()*2,t()>.5?2:1,s[o%4],{gable:t()>.2,turn:(t()-.5)*.4})}}boulders(){let t=this.rnd,e=this.track.id==="peak"?.75:.35;for(let n=0;n<this.track.N;n+=7)for(let s of[-1,1]){if(t()>e)continue;let r=(this.track.id==="peak"?2.5:1.4)+t()*t()*7,o=this.v(n,s*(this.e(n,s)+5+r+t()*16)),a=o[0],c=o[2];if(!this.free(a,c,r*1.15,1.5)||Math.hypot(a-this.lake.x,c-this.lake.z)<this.lake.r+6)continue;this.taken.push([a,c,r*.8]);let l=this.height(a,c)-r*.2,h=t()*9,u=r*(.9+t()*1.1),f=(d,g,x)=>{let m=.82+Ze(d*.9+h,x*.9+g)*.4;return[a+d*m,l+g,c+x*m]};this.chunk(n).lathe(f,7,[[r,-3],[r*.95,u*.35],[r*.7,u*.75],[r*.3,u],[0,u*1.02]],(d,g)=>d>1?W.grass:(d+g)%2?W.rock:W.rockDark,.5)}}forest(){let t=this.rnd,e=this.track.id,n=this.track.N,s={snow:()=>t()<.86?"pine":"bush",drift:()=>t()<.45?"round":t()<.6?"poplar":t()<.5?"pine":"bush",peak:()=>t()<.8?"pine":"bush",coast:()=>t()<.62?"palm":t()<.4?"round":"bush"}[e];for(let r=0;r<n;r+=2)for(let o of[-1,1]){let a=yn(.32,.62,Ze(r*.016+o*7,2.5));t()>(e==="coast"?.12+a*.5:.2+a*.75)||this.tree(r,o*(this.e(r,o)+3.6+t()*t()*74),s(),6+t()*7)}}signs(){let t=this.track;for(let[e,n]of t.ranges(s=>t.corner[s]>.3)){let s=0;for(let a=e;a<e+n;a++)Math.abs(t.curv[a])>Math.abs(s)&&(s=t.curv[a]);let r=s>0,o=r?-1:1;for(let a=0;a<5;a++)this.arrow(e-2+a*8,o*(this.e(e-2+a*8,o)+2.6),r);for(let a of[-1,1])this.arrow(e-34,a*(this.e(e-34,a)+2.2),r);for(let a=0;a<4;a++){let c=this.frame(e-14+a*2,o*(this.e(e-14+a*2,o)+1.1),-.3);this.chunk(e).lathe(c,8,[[.55,0],[.6,.45],[.6,.85],[.55,1.3],[0,1.32]],l=>l===1?W.white:W.center)}}}arrow(t,e,n){let s=this.track.N,r=(t%s+s)%s,o=this.track.tan[r],a=this.track.side[r],c=this.v(r,e,-.3),l=this.chunk(t),h=-o.x-a.x*Math.sign(e)*.35,u=-o.z-a.z*Math.sign(e)*.35,f=Math.hypot(h,u);h/=f,u/=f;let d=(N,z,$)=>[c[0]+u*N+h*$,c[1]+z,c[2]-h*N+u*$],g=2.1,x=1.7,m=5;this.taken.push([c[0],c[2],2.2]);for(let N of[-g*.72,g*.72])l.box(d,N-.11,N+.11,-.8,m-.2,-.32,-.12,W.railDark);l.box(d,-g,g,x,m,-.1,.06,10134701),l.quad(d(-g+.1,x+.1,.09),d(g-.1,x+.1,.09),d(g-.1,m-.1,.09),d(-g+.1,m-.1,.09),W.white,2);let p=n?-1:1,y=x+.45,_=(N,z)=>d(N*p,y+z,.14),v=(N,z,$,q)=>p>0?l.quad(N,z,$,q,W.red,1.4):l.quad(q,$,z,N,W.red,1.4);v(_(-1.4,0),_(-.75,0),_(-.75,.7),_(-1.4,.7));let C=.05,S=.7,E=1.45,A=.8;for(let N=0;N<4;N++){let z=Math.PI-N*Math.PI/8,$=Math.PI-(N+1)*Math.PI/8,q=Math.cos(z),tt=Math.sin(z),X=Math.cos($),rt=Math.sin($);v(_(C+E*q,S+E*tt),_(C+A*q,S+A*tt),_(C+A*X,S+A*rt),_(C+E*X,S+E*rt))}v(_(C,S+A),_(C+.45,S+A),_(C+.45,S+E),_(C,S+E));let M=_(C+.45,S+A-.4),b=_(C+1.4,S+(A+E)/2),L=_(C+.45,S+E+.4);p>0?l.tri(M,b,L,W.red,1.4):l.tri(L,b,M,W.red,1.4);let D=(N,z)=>this.drop(c[0]+u*N,c[2]-h*N,z);this.shadowPoly([D(-g,x),D(g,x),D(g,m),D(-g,m)])}lamps(){for(let e=8,n=0;e<this.track.N-6;e+=22,n++){if(this.track.under(e))continue;let s=n%2?1:-1;if(this.e(e,s)>ve+7)continue;let r=this.chunk(e),o=this.frame(e,s*(this.e(e,s)+.9),-.3),a=o(0,0,0);this.taken.push([a[0],a[2],.5]),r.lathe(o,5,[[.16,-.6],[.09,8.4]],W.railDark),r.box(o,-.07,.07,8.4-.12,8.4,0,2.6,W.railDark),r.box(o,-.16,.16,8.4-.3,8.4-.1,2,3.1,W.white)}}skidArt(){let t=this.track,e=this.rnd,n=t.N,s=(r,o,a)=>{for(let c of[-.82,.82])for(let l=0;l<o;l+=2){let h=r+l,u=r+l+2,f=m=>.14*Math.min(1,m/8,(o-m)/8)+.02,d=(m,p)=>this.v(m,p,.05),g=a(l/o)+c,x=a((l+2)/o)+c;this.shadowPoly([d(h,g-f(l)),d(u,x-f(l+2)),d(u,x+f(l+2)),d(h,g+f(l))])}};for(let[r,o]of t.ranges(a=>t.corner[a]>.3)){let a=0;for(let l=r;l<r+o;l++)Math.abs(t.curv[l])>Math.abs(a)&&(a=t.curv[l]);let c=Math.sign(a);for(let l=0;l<3;l++){let h=-c*(2+e()*4.5),u=c*(1+e()*5),f=-c*(1+e()*5),d=Math.floor(e()*26);s(r-22+d,44+Math.floor(e()*26),g=>g<.5?h+(u-h)*yn(0,.5,g):u+(f-u)*yn(.5,1,g))}}for(let r=0;r<6;r++)s(n-34+r*6,14+Math.floor(e()*10),()=>r%2?3.4:-3.4)}start(){let t=this.chunk(0),e=14,n=(Pn*2-1.4)/e,s=this.track.tan[0],r=(l,h)=>{let u=this.v(0,h,.03);return[u[0]+s.x*l*n,u[1],u[2]+s.z*l*n]};for(let l=0;l<3;l++)for(let h=0;h<e;h++){let u=-Pn+.7+h*n;t.quad(r(l,u),r(l+1,u),r(l+1,u+n),r(l,u+n),(l+h)%2?W.ink:W.white)}let o=this.frame(1,1e-4),a=7.4,c=ve+1.4;for(let l of[-1,1])t.box(o,-.9,.9,-.5,a+2,l*c-.7,l*c+.7,W.red),t.box(o,-1.2,1.2,-.5,1.2,l*c-1,l*c+1,W.white);t.box(o,-.7,.7,a,a+2,-c,c,W.red);for(let l of[-.75,.75])for(let h=0;h<20;h++)for(let u=0;u<2;u++){let f=-7+h*.7,d=a+.3+u*.7,g=(h+u)%2?W.ink:W.white,x=[o(l,d,f),o(l,d,f+.7),o(l,d+.7,f+.7),o(l,d+.7,f)];l>0&&x.reverse(),t.quad(...x,g)}for(let l of[-1,1])this.flag(t,o,0,a+2,l*(c-.2),l>0?W.center:W.dome);for(let l of[-9,-5,5,9])this.flag(t,o,0,a+2,l,W.white);this.startPos=new P(...this.v(0,0))}flag(t,e,n,s,r,o){t.box(e,n-.06,n+.06,s,s+2.6,r-.06,r+.06,W.railDark);let a=e(n,s+2.6,r),c=e(n,s+1.5,r),l=e(n-.4,s+2.1,r+1.9);t.tri(a,c,l,o),t.tri(l,c,a,o)}house(t,e,n,s,r,o,a={}){let c=this.chunk(t),l=this.frame(t,e,-.5,a.turn||0),h=l(0,0,0),u=3.1,f=r*u+.5,d=n/2,g=s/2;if(!this.free(h[0],h[2],Math.max(d,g)*.9,1))return;if(this.taken.push([h[0],h[2],Math.hypot(d,g)*.8]),c.box(l,-d,d,-4,f,-g,g,o),c.box(l,-d-.08,d+.08,-4,.9,-g-.08,g+.08,12167829),a.gable){let y=f+s*.28,_=f-.05,v=l(-d-.5,_,g+.5),C=l(d+.5,_,g+.5),S=l(d+.5,_,-g-.5),E=l(-d-.5,_,-g-.5),A=l(-d-.5,y,0),M=l(d+.5,y,0);c.quad(v,C,M,A,a.roof||W.roof),c.quad(S,E,A,M,a.roof||W.roof),c.tri(C,S,M,o),c.tri(E,v,A,o),c.quad(C,v,E,S,9071184)}else c.box(l,-d-.35,d+.35,f,f+.45,-g-.35,g+.35,a.roof||W.frame,13616820);let x=(p,y,_,v,C,S)=>{let E=(A,M,b)=>c.quad(p(y-v/2-A,_-A,M),p(y+v/2+A,_-A,M),p(y+v/2+A,_+C+A,M),p(y-v/2-A,_+C+A,M),b);E(.16,.06,W.frame),E(0,.12,S)};[[(p,y,_)=>l(p,y,g+_),n],[(p,y,_)=>l(d+_,y,-p),s],[(p,y,_)=>l(-d-_,y,p),s]].forEach(([p,y],_)=>{let v=Math.max(1,Math.floor(y/3));for(let C=0;C<v;C++)for(let S=0;S<r;S++){let E=(C-(v-1)/2)*(y/v);_===0&&S===0&&C===v>>1?x(p,E,.95,1.4,1.9,W.door):x(p,E,1.35+S*u,1.2,1.4,Ke(C+t,S)>.8?9426656:W.window)}}),this.shadowBox(l,d,g,f)}stall(t,e,n){let s=this.chunk(t),r=this.frame(t,e,-.4),o=r(0,0,0);if(!this.free(o[0],o[2],1.2,.6))return;this.taken.push([o[0],o[2],2.6]);let a=2.6,c=1.6;for(let f of[-a,a])for(let d of[-c,c])s.box(r,f-.07,f+.07,-1,d>0?2.5:3.2,d-.07,d+.07,W.trunk);let l=8,h=(a*2+.6)/l;for(let f=0;f<l;f++){let d=-a-.3+f*h,g=f%2?W.white:n,x=r(d,2.45,c+.6),m=r(d+h,2.45,c+.6),p=r(d+h,3.3,-c-.2),y=r(d,3.3,-c-.2);s.quad(x,m,p,y,g),s.quad(y,p,m,x,g,.6),s.quad(r(d,2.1,c+.62),r(d+h,2.1,c+.62),m,x,g)}s.box(r,-a,a,-1,1,.3,c,12157512,9067568);let u=[15763996,W.red,16043807,7058734,8138618];for(let f=0;f<5;f++){let d=-a+.55+f*1.02;s.lathe((g,x,m)=>r(d+g,1+x,.95+m),6,[[.46,0],[.34,.25],[0,.42]],u[(f+t)%5])}this.shadowBox(r,a,c,2.9)}bazaar(){let t=[W.wallA,W.wallB,W.wallC,W.wallD],e=[W.red,W.dome,W.center,W.green],n=this.rnd;this.taken.push([...this.madrasaAt(),27]);for(let r of[-1,1]){let o=r>0?1:0;for(let a=14,c=0;a<190;a+=9,c++)this.house(a,r*(ve+12),11+n()*2,9,1+Math.floor(n()*3),t[(c+o*2)%4],{gable:n()>.6,roof:n()>.5?W.roof:W.frame});for(let a=20,c=0;a<180;a+=6,c++)c%4!==3&&this.stall(a,r*(ve+3.2),e[(c+o)%4])}let s=[W.red,W.center,W.white,W.dome,W.green];for(let r of[34,62,90,118,146]){let o=this.chunk(r),a=22,c=ve+1,l=this.frame(r,1e-4);for(let u of[-1,1])o.box(l,-.12,.12,-.8,8,u*c-.12,u*c+.12,W.trunk);let h=u=>{let f=u/a*2-1;return[f*c,6.3+f*f*1.6]};for(let u=0;u<a;u++){let[f,d]=h(u),[g,x]=h(u+1),m=l(0,d,f),p=l(0,x,g),y=l(0,(d+x)/2-1,(f+g)/2);o.tri(m,y,p,s[u%5]),o.tri(p,y,m,s[u%5])}}}village(){let t=[W.wallC,W.wallA,W.wallD,W.wallB],e=this.rnd;for(let[n,s,r]of[[405,490,15],[520,600,16],[700,800,19],[980,1060,18]])for(let o=n,a=0;o<s;o+=r,a++)for(let c of[-1,1])e()>.78||this.house(o+Math.floor(e()*5),c*(this.e(o,c)+11+e()*7),8+e()*4,7+e()*2,e()>.45?2:1,t[(a+(c>0?1:0))%4],{gable:e()>.3,turn:(e()-.5)*.3})}madrasaAt(){let t=this.v(150,-(ve+34));return[t[0],t[2]]}madrasa(){let t=this.chunk(150),e=this.frame(150,-(ve+34),-1.2),n=15784358,s=14270604,r=1200254;t.box(e,-21,21,-5,9,-9,7,n,s),t.box(e,-21.3,21.3,8.6,9.8,-9.3,7.3,W.tile,s),t.box(e,-8,8,-5,18,-5,8.5,n,s),t.box(e,-8.3,8.3,17,18.6,-5.3,8.8,W.tile,s);let o=(c,l,h,u,f)=>{let d=[[-l,0],[l,0],[l,h*.55],[l*.8,h*.76],[l*.4,h*.92],[0,h],[-l*.4,h*.92],[-l*.8,h*.76],[-l,h*.55]].map(([g,x])=>e(c+g,x,u));for(let g=1;g<d.length-1;g++)t.tri(d[0],d[g],d[g+1],f)};t.quad(e(-6.8,0,8.6),e(6.8,0,8.6),e(6.8,16,8.6),e(-6.8,16,8.6),W.tile),o(0,5.6,14.6,8.72,W.center),o(0,5.1,14,8.84,r),o(0,2,5,8.96,W.door);for(let c of[-17,-12.5,12.5,17])o(c,1.75,6.8,7.12,W.tile),o(c,1.4,6.2,7.24,r);let a=(c,l,h,u)=>{let f=(d,g,x)=>e(c+d,h+g,l+x);t.lathe(f,12,[[u*.92,-2],[u*.92,1.4]],(d,g)=>g%2?W.tile:n),t.lathe(f,12,[[u,1.4],[u*1.08,3],[u*.98,u*.75+1],[u*.66,u*1.1+1],[u*.25,u*1.36+1],[0,u*1.5+1]],(d,g)=>g%2?W.dome:2079172),t.lathe(f,4,[[.16,u*1.45+1],[.05,u*1.5+4]],W.center)};a(0,-3,19.5,6.4),a(-15,-1,10.5,3.6),a(15,-1,10.5,3.6);for(let c of[-24,24]){let l=(h,u,f)=>e(c+h,u,4+f);t.lathe(l,8,[[2.1,-5],[1.7,10],[1.5,23]],(h,u)=>(h+u)%2?n:14926984),t.lathe(l,8,[[1.5,23],[2.2,24],[2.2,25],[1.4,25.2],[1.4,27.4]],h=>h<3?W.tile:n),t.lathe(l,8,[[1.7,27.4],[1.3,29.2],[0,31]],W.dome)}}rocks(){let t=this.track,e=this.rnd,n=(s,r,o)=>{let a=this.v(s,r),c=a[0],l=a[2];if(!this.free(c,l,o*1.15,1.5))return;this.taken.push([c,l,o*.8]);let h=a[1]-1.5-o*.15,u=e()*9,f=o*(.9+e()*.9),d=(g,x,m)=>{let p=.82+Ze(g*.9+u,m*.9+x)*.4;return[c+g*p,h+x,l+m*p]};this.chunk(s).lathe(d,7,[[o,-3],[o*.95,f*.35],[o*.7,f*.75],[o*.3,f],[0,f*1.02]],(g,x)=>g>1?W.grass:(g+x)%2?W.rock:W.rockDark,.5)};for(let[s,r]of[[215,390],[600,700],[820,960],[1070,1150]])for(let o=s;o<r;o+=5)e()>.25&&n(o,this.e(o,1)+8+e()*5,4+e()*5);for(let s=0;s<t.N;s+=23){let r=e()>.5?1:-1;n(s,r*(this.e(s,r)+8+e()*14),1.6+e()*2)}}trees(){let t=this.rnd;for(let[e,n,s]of[[195,400,[-1]],[400,490,[1,-1]],[560,660,[1]],[700,960,[-1,1]],[1070,1185,[1,-1]]])for(let r=e;r<n;r+=7)for(let o of s)t()>.12&&this.tree(r,o*(this.e(r,o)+3.6+t()*1.2),"poplar",9+t()*5);for(let e=0;e<this.track.N;e+=5)for(let n of[-1,1]){if(t()>.55)continue;let s=t();this.tree(e,n*(this.e(e,n)+5+t()*t()*70),s<.35?"pine":s<.6?"poplar":s<.8?"round":"bush",5+t()*5)}}tree(t,e,n,s){let[r,,o]=this.v(t,e),a=this.rnd,c=this.lake;if(!this.free(r,o,n==="bush"?.8:1.1,1.2)||Math.hypot(r-c.x,o-c.z)<c.r+14)return;this.taken.push([r,o,1]);let l=this.height(r,o),h=a()*6.28,u=this.leaves[Math.floor((t%this.track.N+this.track.N)%this.track.N/this.track.N*jr)],f=.82+a()*.3;if(n==="bush"){let y=1.5+a()*1.8;u.add("bush",r,l-.2,o,y*1.7,y*1.15,2,h,f);return}let d=s*1.25,[g,x]={poplar:["poplar",.36],pine:["pine",.56],palm:["palm",.98],round:["round",.8]}[n],m=Math.sqrt(this.track.nearestGlobal(r,o).bd)>this.e(t,e)+11?1.3:.3;u.add(g,r,l-m,o,d*x*(.9+a()*.25),d+m,3,h,f);let p=d*x*.34;s=d,this.shadowTree(r,o,p,s)}drop(t,e,n){let s=this.sunDir,r=n/s.y,o=t-s.x*r,a=e-s.z*r,c=this.track.project(o,a);return Math.abs(c.off)>this.e(c.i,c.off)+4?null:[o,c.y+.07,a]}shadowPoly(t){if(t.some(n=>!n))return;let e=[0,0,0];for(let n of t)n.forEach((s,r)=>e[r]+=s/t.length);for(let n=0;n<t.length;n++){let s=t[n],r=t[(n+1)%t.length];(s[2]-e[2])*(r[0]-e[0])-(s[0]-e[0])*(r[2]-e[2])>0?this.shade.tri(e,s,r,16777215):this.shade.tri(e,r,s,16777215)}}shadowTree(t,e,n,s){let r=this.sunDir,o=Math.hypot(r.x,r.z),a=-r.z/o*n,c=r.x/o*n,l=[[.12,.45],[.3,1],[.52,1.02],[.78,.7],[1,.05]],h=([u,f],d)=>this.drop(t+a*f*d,e+c*f*d,s*u);for(let u=0;u<l.length-1;u++)this.shadowPoly([h(l[u],1),h(l[u+1],1),h(l[u+1],-1),h(l[u],-1)])}shadowBox(t,e,n,s){for(let[r,o]of[[[-e,n],[e,n]],[[e,n],[e,-n]],[[-e,-n],[-e,n]]])for(let a=0;a<5;a++)for(let c=0;c<3;c++){let l=(g,x)=>{let m=t(r[0]+(o[0]-r[0])*g,0,r[1]+(o[1]-r[1])*g);return this.drop(m[0],m[2],x)},h=c/3,u=(c+1)/3,f=s*a/5,d=s*(a+1)/5;this.shadowPoly([l(h,f),l(u,f),l(u,d),l(h,d)])}}inside(t,e){let n=this.track.pts,s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let a=n[r],c=n[o];a.z>e!=c.z>e&&t<(c.x-a.x)*(e-a.z)/(c.z-a.z)+a.x&&(s=!s)}return s}terrain(t,e){let{best:n,bd:s}=this.track.nearestGlobal(t,e),r=Math.sqrt(s),o=this.lake,a=this.groundY+Ze(t*.02,e*.02)*5;this.inside(t,e)||(a+=yn(50,330,r)*(46+Ze(t*.011+5,e*.011)*60));let c=Math.hypot(t-o.x,e-o.z)-(o.r+(Ze(t*.03,e*.03)-.5)*34),l=yn(-6,45,c);a=a*l+(o.y+1.6)*(1-l)-(1-yn(-14,8,c))*6,a+=(Ze(t*.045+9,e*.045)-.5)*9*l+(Ze(t*.11,e*.11+4)-.5)*3.4*l;let h=this.e(n,this.track.project(t,e,n).off),u=yn(h+14,h+50,r);return(this.track.pts[n].y-3.2)*(1-u)+a*u}height(t,e){let n=this.track.project(t,e),s=Math.abs(n.off),r=this.e(n.i,n.off),o=s>r+12?-99:n.y-(s<r+4.5?.45:.5+(s-r-4.5)/7.5*5);return Math.max(o,this.terrain(t,e)-.5)}ground(){let t=new ds,e=this.big>1.05?96:76,n=Math.max(864/e,(this.half+200)*2/e),s=this.track.cx-e*n/2,r=this.track.cz-e*n/2,o=[],a=this.lake;for(let l=0;l<=e;l++)for(let h=0;h<=e;h++){let u=s+h*n+(Ke(h,l)-.5)*n*.5,f=r+l*n+(Ke(l,h+7)-.5)*n*.5;o.push([u,this.terrain(u,f),f])}let c=(l,h,u)=>{let f=(l[1]+h[1]+u[1])/3,d=(l[0]+h[0]+u[0])/3,g=(l[2]+h[2]+u[2])/3,x=Math.max(l[1],h[1],u[1])-Math.min(l[1],h[1],u[1]),m=Ze(d*.025+3,g*.025),p=m>.66?W.grassDry:m>.42?W.grass:W.grassDark;Math.hypot(d-a.x,g-a.z)<a.r+40&&f<a.y+2?p=W.sand:x>n*13/18&&(p=Ze(d*.012,g*.012+9)>.5?W.rock:W.rockDark),t.tri(l,h,u,p)};for(let l=0;l<e;l++)for(let h=0;h<e;h++){let u=l*(e+1)+h,f=o[u],d=o[u+1],g=o[u+e+2],x=o[u+e+1];(h+l)%2?(c(f,x,d),c(d,x,g)):(c(f,x,g),c(f,g,d))}return t.mesh(this.mat)}water(){let t=new ds,e=this.lake,n=26,s=[0,.35,.62,.84,1],r=(a,c)=>{let l=c%n/n*6.2832+a%2*.12,h=s[a]*(e.r+26);return[e.x+Math.cos(l)*h,e.y,e.z+Math.sin(l)*h]};for(let a=0;a<s.length-1;a++)for(let c=0;c<n;c++){let l=h=>Ke(c+h*31,a)>.5?W.water:a<2?W.waterDeep:2872015;t.tri(r(a,c),r(a+1,c+1),r(a+1,c),l(0)),a&&t.tri(r(a,c),r(a,c+1),r(a+1,c+1),l(1))}let o=t.mesh(e0(W,this.sunDir,this.time));return o.renderOrder=-5,o}mountains(){let t=new ds,e=168,n=15,{cx:s,cz:r}=this.track,o=[372,450,550,670,820,1e3],a=[-60,66,132,176,96,-20],c=[0,.22,.62,1,.3,0],l=[[-.1,.24,290],[.9,.12,120],[1.75,.16,190],[2.6,.13,130],[3.6,.17,210],[4.5,.12,120],[5.4,.14,160]],h=(x,m)=>{let p=Math.min(4.999,m*5),y=Math.floor(p),_=p-y;return x[y]+(x[y+1]-x[y])*_},u=(x,m)=>1-Math.abs(Ze(x,m)*2-1),f=40,d=(x,m)=>{let p=x/n,y=m%e,_=(y+x%2*.5)/e*6.2832,v=h(o,p)*this.big*(.985+Ke(y,x)*.03),C=h(c,p),S=Math.cos(_)*f+90,E=Math.sin(_)*f+90,A=v*.012,M=h(a,p)*(.5+Ze(S*.32,E*.32+p*2)*.95);for(let[L,D,N]of l)M+=N*C*Math.max(0,1-Math.abs(Math.atan2(Math.sin(_-L),Math.cos(_-L)))/D)**1.15;let b=Math.sin(Math.min(1,p*1.25)*Math.PI)*(26+M*.3);return M+=(u(S*.55+A,E*.55)-.6)*b+(u(S*1.3,E*1.3+A)-.55)*b*.42,[s+Math.cos(_)*v,this.groundY+M,r+Math.sin(_)*v]},g=(x,m,p)=>{let y=(x[1]+m[1]+p[1])/3+(Ze(x[0]*.02,m[2]*.02)-.5)*70,_=m[0]-x[0],v=m[1]-x[1],C=m[2]-x[2],S=p[0]-x[0],E=p[1]-x[1],A=p[2]-x[2],M=v*A-C*E,b=C*S-_*A,L=_*E-v*S,D=Math.abs(b)/(Math.hypot(M,b,L)||1),N=y>190&&D>.42?W.snow:y>150||D<.5?y>120?W.high:W.rock:y>95?W.rock:y>55?W.mid:W.grassDark;t.tri(x,m,p,N)};for(let x=0;x<n;x++)for(let m=0;m<e;m++){let p=d(x,m),y=d(x,m+1),_=d(x+1,m+1),v=d(x+1,m);x%2?(g(p,y,_),g(p,_,v)):(g(p,y,v),g(y,_,v))}return t.mesh(this.mat)}sky(){let t=this.track.id,e=new $t(new qr(2700,32,18),t0(W,this.sunDir,this.time,{cover:{day:.5,canyon:.42,snow:.72,drift:.55,peak:.6,coast:.45}[t],warm:t==="canyon"||t==="drift"?1:0}));return e.position.set(this.track.cx,0,this.track.cz),e.renderOrder=-10,e.frustumCulled=!1,e}};var ps={launch:15,power:420,air:.00134,nitro:27,nitroTop:105,brake:36,shift:.13},Gs=[0,13,24,36,48,59,90],Jr=1.34,ub=1.02;function Xc(i,t){let e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>24)return null;let s=Math.sin(i.yaw),r=Math.cos(i.yaw),o=Math.sin(t.yaw),a=Math.cos(t.yaw),c=f=>Math.min(Jr,Math.max(-Jr,f)),l=null,h=(f,d)=>{let g=e+s*f-o*d,x=n+r*f-a*d,m=Math.hypot(g,x);(!l||m<l.d)&&(l={d:m,x:g,z:x})};for(let f of[Jr,-Jr])h(f,c((e+s*f)*o+(n+r*f)*a));for(let f of[Jr,-Jr])h(c((o*f-e)*s+(a*f-n)*r),f);let u=ub*2-l.d;if(u<=0)return null;if(l.d<.05){let f=Math.hypot(e,n)||1;return{depth:u,nx:e/f||1,nz:n/f}}return{depth:u,nx:l.x/l.d,nz:l.z/l.d}}var Wc={side:33,downforce:.27},r0={sport:{v:1.05,a:1.02,g:.99,n:.95},coupe:{v:1.02,a:1,g:.99,n:1},hatch:{v:.97,a:1.04,g:1.05,n:.96},sedan:{v:1.01,a:.97,g:1,n:1.04},jeep:{v:.96,a:1.05,g:1,n:1},bus:{v:.95,a:.98,g:1.03,n:1.06},police:{v:1.03,a:1.03,g:.98,n:.97}},qc={v:1,a:1,g:1,n:1},Yc=i=>Math.min(ps.launch,ps.power/Math.max(1,i)),$c=i=>ps.air*i*i,Mf=i=>ps.nitro*Math.min(1,Math.max(0,(ps.nitroTop-i)/25)),o0=i=>Wc.side+Wc.downforce*i,Qr=(i,t=1)=>{let e=Math.max(1e-4,Math.abs(i))/t,n=Wc.downforce;return(n+Math.sqrt(n*n+4*e*Wc.side))/(2*e)};function bf(i,t){if(t===Um)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===qo||t===Bc){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===qo)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var Zc=class extends ki{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Cf(e)}),this.register(function(e){return new If(e)}),this.register(function(e){return new Bf(e)}),this.register(function(e){return new zf(e)}),this.register(function(e){return new Hf(e)}),this.register(function(e){return new Lf(e)}),this.register(function(e){return new Df(e)}),this.register(function(e){return new Nf(e)}),this.register(function(e){return new Uf(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new Of(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new kf(e)}),this.register(function(e){return new Ff(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new Vf(e)}),this.register(function(e){return new Gf(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=fs.extractUrlBase(t);o=fs.resolveURL(l,this.path)}else o=fs.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Go(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===u0){try{o[qt.KHR_BINARY_GLTF]=new Wf(t)}catch(u){s&&s(u);return}r=JSON.parse(o[qt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new jf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case qt.KHR_MATERIALS_UNLIT:o[u]=new Af;break;case qt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xf(r,this.dracoLoader);break;case qt.KHR_TEXTURE_TRANSFORM:o[u]=new qf;break;case qt.KHR_MESH_QUANTIZATION:o[u]=new Yf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function fb(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}var qt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ef=class{constructor(t){this.parser=t,this.name=qt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new pt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ln);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new $r(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Nc(h),l.distance=u;break;case"spot":l=new Dc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Af=class{constructor(){this.name=qt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ae}extendParams(t,e,n){let s=[];t.color=new pt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],ln),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,fe))}return Promise.all(s)}},Rf=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Cf=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Ct(a,a)}return Promise.all(r)}},If=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Pf=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Lf=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new pt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],ln)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,fe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Df=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Nf=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new pt().setRGB(a[0],a[1],a[2],ln),Promise.all(r)}},Uf=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Of=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new pt().setRGB(a[0],a[1],a[2],ln),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,fe)),Promise.all(r)}},Ff=class{constructor(t){this.parser=t,this.name=qt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},kf=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Bf=class{constructor(t){this.parser=t,this.name=qt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},zf=class{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Hf=class{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Vf=class{constructor(t){this.name=qt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Gf=class{constructor(t){this.name=qt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new Et,m=new P,p=new Pe,y=new P(1,1,1),_=new _n(g.geometry,g.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,x.compose(m,p,y));for(let v in c)if(v==="_COLOR_0"){let C=c[v];_.instanceColor=new Di(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);Ee.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},u0="glTF",Zo=12,a0={JSON:1313821514,BIN:5130562},Wf=class{constructor(t){this.name=qt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==u0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Zo,r=new DataView(t,Zo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===a0.JSON){let l=new Uint8Array(t,Zo+o,a);this.content=n.decode(l)}else if(c===a0.BIN){let l=Zo+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Zf[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Zf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=to[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,ln,f)})})}},qf=class{constructor(){this.name=qt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Yf=class{constructor(){this.name=qt.KHR_MESH_QUANTIZATION}},Kc=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,g=t*l,x=g-l,m=-2*d+3*f,p=d-f,y=1-m,_=p-f+u;for(let v=0;v!==a;v++){let C=o[x+v+a],S=o[x+v+c]*h,E=o[g+v+a],A=o[g+v]*h;r[v]=y*C+_*S+m*E+p*A}return r}},db=new Pe,$f=class extends Kc{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return db.fromArray(r).normalize().toArray(r),r}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},to={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},c0={9728:$e,9729:Be,9984:ef,9985:Po,9986:wr,9987:Tn},l0={33071:Ai,33648:Uo,10497:Ii},wf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pb={CUBICSPLINE:void 0,LINEAR:Ur,STEP:Nr},Sf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Cn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:oi})),i.DefaultMaterial}function Ws(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Hi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function gb(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function xb(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _b(i){let t,e=i.extensions&&i.extensions[qt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Tf(e.attributes):t=i.indices+":"+Tf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Tf(i.targets[n]);return t}function Tf(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Kf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vb=new Et,jf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new fb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Pc(this.options.manager):this.textureLoader=new Uc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Go(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ws(r,a,s),Hi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[qt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(fs.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=wf[s.type],a=to[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Te(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=wf[s.type],l=to[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=e.cache.get(y);_||(x=new l(a,p*d,s.count*d/h),_=new Vr(x,d/h),e.cache.add(y,_)),m=new Fs(_,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Te(x,c,g);if(s.sparse!==void 0){let p=wf.SCALAR,y=to[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,C=new y(o[1],_,s.sparse.count*p),S=new l(o[2],v,s.sparse.count*c);a!==null&&(m=new Te(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,A=C.length;E<A;E++){let M=C[E];if(m.setX(M,S[E*c]),c>=2&&m.setY(M,S[E*c+1]),c>=3&&m.setZ(M,S[E*c+2]),c>=4&&m.setW(M,S[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=c0[f.magFilter]||Be,h.minFilter=c0[f.minFilter]||Tn,h.wrapS=l0[f.wrapS]||Ii,h.wrapT=l0[f.wrapT]||Ii,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$e&&h.minFilter!==Be,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){let m=new ze(x);m.needsUpdate=!0,f(m)}),e.load(fs.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Hi(u,o),u.userData.mimeType=o.mimeType||yb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[qt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[qt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[qt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Bs,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ho,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Cn}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[qt.KHR_MATERIALS_UNLIT]){let u=s[qt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new pt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ln),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,fe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=ke);let h=r.alphaMode||Sf.OPAQUE;if(h===Sf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Sf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ae&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ct(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ae&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ae){let u=r.emissiveFactor;a.emissive=new pt().setRGB(u[0],u[1],u[2],ln)}return r.emissiveTexture!==void 0&&o!==Ae&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,fe)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Hi(u,r),e.associations.set(u,{materials:t}),r.extensions&&Ws(s,u,r),u})}createUniqueName(t){let e=_e.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[qt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return h0(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=_b(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[qt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=h0(new ye,l,e),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?mb(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,y=l[d];if(m.mode===zn.TRIANGLES||m.mode===zn.TRIANGLE_STRIP||m.mode===zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new vc(x,y):new $t(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===zn.TRIANGLE_STRIP?p.geometry=bf(p.geometry,Bc):m.mode===zn.TRIANGLE_FAN&&(p.geometry=bf(p.geometry,qo));else if(m.mode===zn.LINES)p=new Sc(x,y);else if(m.mode===zn.LINE_STRIP)p=new Gr(x,y);else if(m.mode===zn.LINE_LOOP)p=new Tc(x,y);else if(m.mode===zn.POINTS)p=new Wr(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&xb(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Hi(p,r),m.extensions&&Ws(s,p,m),e.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&Ws(s,u[0],r),u[0];let f=new Ie;r.extensions&&Ws(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Fe(tn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new zr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Hi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Et;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Mc(a,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,_=f.length;y<_;y++){let v=f[y],C=d[y],S=g[y],E=x[y],A=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let M=n._createAnimationTracks(v,C,S,E,A);if(M)for(let b=0;b<M.length;b++)p.push(M[b])}return new Ic(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,vb)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new zo:l.length>1?h=new Ie:l.length===1?h=l[0]:h=new Ee,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Hi(h,r),r.extensions&&Ws(n,h,r),r.matrix!==void 0){let u=new Et;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Ie;n.name&&(r.name=s.createUniqueName(n.name)),Hi(r,n),n.extensions&&Ws(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof pn||f instanceof ze)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,c=[];ms[r.path]===ms.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ms[r.path]){case ms.weights:l=Ui;break;case ms.rotation:l=Oi;break;case ms.position:case ms.scale:l=Fi;break;default:n.itemSize===1?l=Ui:l=Fi;break}let h=s.interpolation!==void 0?pb[s.interpolation]:Ur,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+ms[r.path],e.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Kf(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Oi?$f:Kc;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Mb(i,t,e){let n=t.attributes,s=new kn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=Kf(to[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Kf(to[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new En;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function h0(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Zf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return Yt.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Yt.workingColorSpace}" not supported.`),Hi(i,t),Mb(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?gb(i,t.targets,e):i})}var d0=.52,p0=.112,Jc=.5,f0=.25,Qc=.5,el=["01","02","03","04","05","06","07","08","09"],bb="#f8c300",jc='"Bahnschrift", "DIN Alternate", "Arial Narrow", Arial, sans-serif',wb=/[^A-Z]/g;function Ko(i){if(i=i&&typeof i=="object"?i:{},i.style==="custom")return{style:"custom",text:String(i.text??"").toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").replace(/\s+/g," ").trim().slice(0,9)||"NITRO"};let t=String(i.num??"").replace(/\D/g,"").slice(0,4).padStart(4,"0"),e=String(i.ser??"").toUpperCase().replace(wb,"").slice(0,2).padEnd(2,"A"),n=el.includes(i.reg)?i.reg:"01";return{style:"tj",num:t,ser:e,reg:n}}function jo(){let i="ABCEHKMOPTXY",t=e=>Math.floor(Math.random()*e);return{style:"tj",num:String(1e3+t(9e3)),ser:i[t(i.length)]+i[t(i.length)],reg:el[t(5)]}}function nl(i){return["wave","emblem","none"].includes(i)?i:"wave"}function Sb(i,t,e,n){i.beginPath();for(let s=0;s<10;s++){let r=-Math.PI/2+s*Math.PI/5,o=s%2?n*.42:n;i.lineTo(t+Math.cos(r)*o,e+Math.sin(r)*o)}i.closePath(),i.fill()}function m0(i,t,e,n,s){let r=s*2/7,o=s*3/7;i.fillStyle="#cc0000",i.fillRect(t,e,n,r),i.fillStyle="#ffffff",i.fillRect(t,e+r,n,o),i.fillStyle="#006600",i.fillRect(t,e+r+o,n,s-r-o);let a=t+n/2,c=o,l=c*.36,h=e+r+c*.78;i.fillStyle=bb,i.fillRect(a-l/2,h-c*.07,l,c*.07);for(let[d,g]of[[0,.11],[-.12,.075],[.12,.075]])i.beginPath(),i.arc(a+d*c,h-c*.08,g*c,Math.PI,0),i.fill(),i.beginPath(),i.arc(a+d*c,h-c*.08-g*c-c*.025,c*.022,0,Math.PI*2),i.fill();let u=h+c*.02,f=c*.5;for(let d=0;d<7;d++){let g=-Math.PI/2+(d-3)*.33;Sb(i,a+Math.cos(g)*f,u+Math.sin(g)*f,c*.062)}}function il(i,t){let e=Ko(t),n=i.getContext("2d"),s=i.width,r=i.height;return n.clearRect(0,0,s,r),n.fillStyle="#f7f7f4",n.beginPath(),n.roundRect(3,3,s-6,r-6,12),n.fill(),n.lineWidth=5,n.strokeStyle="#111",n.stroke(),n.fillStyle="#111",n.textBaseline="middle",n.textAlign="center",e.style==="custom"?(n.font=`700 74px ${jc}`,n.fillText(e.text,s/2,r/2+3,s-40),e):(m0(n,14,14,70,40),n.strokeStyle="#333",n.lineWidth=1.5,n.strokeRect(14,14,70,40),n.fillStyle="#0a2a7a",n.font=`700 32px ${jc}`,n.fillText("TJ",49,80),n.fillStyle="#111",n.font=`700 80px ${jc}`,n.fillText(`${e.num} ${e.ser}`,252,r/2+4,300),n.fillRect(410,12,3,r-24),n.font=`700 64px ${jc}`,n.fillText(e.reg,462,r/2+4),e)}var g0=new Rn(d0,p0),x0=new An(d0+.02,p0+.02,.012),_0=new Cn({color:723723,roughness:.6,metalness:0});function Tb(i){let t=document.createElement("canvas");t.width=512,t.height=112;let e=new Ni(t);e.colorSpace=fe,e.anisotropy=4;let n=new Cn({map:e,roughness:.38,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=()=>{let o=new Ie,a=new $t(x0,_0);a.position.z=-.008;let c=new $t(g0,n);return o.add(a,c),o},r={front:s(),rear:s(),set(o){r.value=il(t,o),e.needsUpdate=!0}};return r.set(i),r}var Xs=null;function y0(){if(Xs)return Xs;let i=document.createElement("canvas");return i.width=512,i.height=256,m0(i.getContext("2d"),0,0,512,256),Xs=new Ni(i),Xs.colorSpace=fe,Xs.anisotropy=4,Xs.userData.shared=!0,Xs}var v0=new Rn(Jc,f0,20,6).translate(Jc/2,-f0/2,0),M0=new Xr(.011,.013,Qc,8).translate(0,Qc/2,0),b0=new qr(.022,10,8),w0=new Xr(.035,.045,.04,12),tl=new Cn({color:13225686,metalness:0,roughness:.5}),S0=new Cn({color:16302848,metalness:0,roughness:.5}),T0=new Rn(.3,.15),E0=new An(.32,.17,.014),A0=[g0,x0,_0,v0,M0,b0,w0,tl,S0,T0,E0];function Eb(i){let t={uTime:{value:0},uAmp:{value:.02},uStretch:{value:0},uFreq:{value:4}},e=new Cn({map:y0(),side:ke,roughness:.62,metalness:0});e.onBeforeCompile=l=>{Object.assign(l.uniforms,t),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uAmp, uStretch, uFreq;`).replace("#include <beginnormal_vertex>",`float fk = position.x / ${Jc.toFixed(3)};
         float ph = position.x * 13.0 - uTime * uFreq + position.y * 3.0;
         float dz = cos(ph) * 13.0 * uAmp * fk + sin(ph) * uAmp / ${Jc.toFixed(3)};
         vec3 objectNormal = normalize(vec3(-dz, 0.0, 1.0));
         #ifdef USE_TANGENT
           vec3 objectTangent = vec3(tangent.xyz);
         #endif`).replace("#include <begin_vertex>",`vec3 transformed = position;
         transformed.z += sin(ph) * uAmp * fk;
         // \u0431\u0435\u0437 \u0432\u0435\u0442\u0440\u0430 \u043F\u043E\u043B\u043E\u0442\u043D\u043E \u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442 \u0432\u043D\u0438\u0437, \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0437\u0430\u0434
         float hang = 1.0 - uStretch;
         transformed.y -= position.x * hang * 0.85;
         transformed.x *= mix(0.55, 1.0, uStretch);`)};let n=new Ie,s=new $t(M0,tl),r=new $t(b0,S0);r.position.y=Qc+.015;let o=new $t(w0,tl),a=new $t(v0,e);a.position.set(.012,Qc-.01,0),a.rotation.y=Math.PI/2,a.castShadow=!i,s.castShadow=!0,n.add(o,s,r,a);let c=0;return{object:n,update(l,h){let u=Math.abs(h);c+=(Math.min(1,u/18)-c)*Math.min(1,l*2.5),t.uStretch.value=c,t.uAmp.value=.012+c*.045,t.uFreq.value=3+u*.32,t.uTime.value+=l},dispose(){e.dispose()}}}function Ab(){let i=new Ie,t=new $t(E0,tl);t.position.z=-.004;let e=new $t(T0,new Cn({map:y0(),roughness:.25,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return e.position.z=.0045,i.add(t,e),{object:i,update(){},dispose(){e.material.dispose()}}}function R0(i,t,e){let n=Tb(t.plate),s=(a,c,l)=>{a.position.copy(c.pos),a.rotation.set(c.rotX||0,l?Math.PI:0,0),i.body.add(a)};e.plateF&&s(n.front,e.plateF,!1),e.plateR&&s(n.rear,e.plateR,!0),i.plates=n,i.setPlate=a=>n.set(a);let r=nl(t.flag),o=null;if(r==="wave"&&e.flagWave)o=Eb(t.lowQuality),o.object.position.copy(e.flagWave);else if(r==="emblem"&&e.emblem){o=Ab();let{pos:a,normal:c}=e.emblem;o.object.position.copy(a),o.object.lookAt(a.clone().add(c))}return o&&i.body.add(o.object),i.flag=o,i}function C0(i){let t=i.getCenter(new P),e=i.max.y-i.min.y;return{plateF:{pos:new P(t.x,i.min.y+e*.28,i.max.z+.02)},plateR:{pos:new P(t.x,i.min.y+e*.32,i.min.z-.02)},flagWave:new P(i.min.x+.3,i.max.y-.02,i.min.z+.45),emblem:{pos:new P(t.x,i.min.y+e*.55,i.min.z-.02),normal:new P(0,0,-1)}}}var ol=68,Vi={sport:"\u041A\u043E\u043C\u0435\u0442\u0430",coupe:"\u0421\u0442\u0440\u0435\u043B\u0430",hatch:"\u0418\u0441\u043A\u0440\u0430",sedan:"\u0411\u0430\u0440\u0441",jeep:"\u041F\u0430\u043C\u0438\u0440",bus:"\u041A\u0430\u0440\u0430\u0432\u0430\u043D",police:"\u041F\u0430\u0442\u0440\u0443\u043B\u044C"},L0={sport:"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430",coupe:"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u043E\u0435 \u043A\u0443\u043F\u0435",hatch:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",sedan:"\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0435\u0434\u0430\u043D",jeep:"\u0413\u043E\u0440\u043D\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",bus:"\u0412\u0435\u0441\u0451\u043B\u044B\u0439 \u0444\u0443\u0440\u0433\u043E\u043D",police:"\u041F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0438\u0439 \u0441\u0435\u0434\u0430\u043D \u0441 \u043C\u0438\u0433\u0430\u043B\u043A\u043E\u0439"},D0=["police"],al="coupe",ci={red:{name:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439",hex:14886446},orange:{name:"\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439",hex:16747038},yellow:{name:"\u0416\u0451\u043B\u0442\u044B\u0439",hex:16763167},green:{name:"\u0417\u0435\u043B\u0451\u043D\u044B\u0439",hex:3123279},teal:{name:"\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0439",hex:1226173},blue:{name:"\u0421\u0438\u043D\u0438\u0439",hex:2385120},white:{name:"\u0411\u0435\u043B\u044B\u0439",hex:16053488},black:{name:"\u0427\u0451\u0440\u043D\u044B\u0439",hex:2961981}},ea="red",cl=i=>"#"+(ci[i]||ci[ea]).hex.toString(16).padStart(6,"0"),xs=new ai({vertexColors:!0});xs.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
    float gloss = vColor.a;
    vec3 eyeD = normalize(vViewPosition), refl = reflect(-eyeD, normal);
    float upR = dot(refl, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz));
    float edge = pow(1.0 - max(dot(normal, eyeD), 0.0), 3.0);
    vec3 sky = mix(vec3(0.16, 0.17, 0.18), mix(vec3(0.72, 0.84, 0.95), vec3(0.22, 0.55, 0.95), smoothstep(0.1, 0.85, upR)), smoothstep(-0.04, 0.08, upR));
    outgoingLight = mix(outgoingLight, sky, gloss * (0.05 + 0.5 * edge));
    #if NUM_DIR_LIGHTS > 0
      outgoingLight += gloss * pow(max(dot(refl, directionalLights[0].direction), 0.0), 70.0) * vec3(1.0, 0.95, 0.85);
    #endif
    #include <opaque_fragment>`)};var N0=new ai({vertexColors:!0,color:3814706,flatShading:!0}),U0=new Ae({color:16722460}),O0=new Ae({color:16758062}),Jf=new An(1,1,1),td=new Ae({vertexColors:!0,transparent:!0,blending:oc,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-.5,polygonOffsetUnits:-2}),F0=(()=>{let i=new ye,t=[],e=[],n=[[2.3,.4,.1],[6,1.6,.42],[14,3.2,.24],[27,5.4,0]];for(let s of[-.62,.62])for(let r=0;r<n.length-1;r++){let[o,a,c]=n[r],[l,h,u]=n[r+1];for(let f of[-1,1]){let d=[[s,o,c],[s+f*a,o,0],[s+f*h,l,0],[s,o,c],[s+f*h,l,0],[s,l,u]];f>0&&d.reverse();for(let[g,x,m]of d)t.push(g,.07,x),e.push(m,m*.93,m*.72)}}return i.setAttribute("position",new Zt(t,3)),i.setAttribute("color",new Zt(e,3)),i})();td.side=ke;var k0=new Rc(.15,.95,5).rotateX(-Math.PI/2).translate(0,0,-.45),Qo=new Set([xs,N0,U0,O0,td,F0,Jf,k0,...A0]),qs={},Rb=0;async function B0(i){let t=new Zc,e=Object.keys(Vi);await Promise.all(e.map(async n=>{let s=await t.loadAsync(`/models/${n}.glb`),r={};for(let o of["body","wheel","far"]){let a=s.scene.getObjectByName(o);r[o]=a.geometry,o==="body"&&Object.assign(r,a.userData),a.geometry.computeBoundingBox(),Qo.add(a.geometry)}qs[n]=r,i&&i(++Rb/e.length)}))}var z0=()=>Object.keys(qs).length>0,rl=new Map;function eo(i,t,e){let n=i+t+e,s=rl.get(n);if(s)return s;let r=qs[i][t],o=r.attributes.color.clone(),a=r.attributes._paint,c=new pt((ci[e]||ci[ea]).hex);for(let l=0;l<a.count;l++){let h=a.getX(l);h>0&&o.setXYZ(l,c.r*h,c.g*h,c.b*h)}return s=new ye,s.setIndex(r.index),s.setAttribute("position",r.attributes.position),s.setAttribute("normal",r.attributes.normal),s.setAttribute("color",o),s.boundingBox=r.boundingBox,s.computeBoundingSphere(),rl.set(n,s),Qo.add(s),s}var H0=["front","rear","mirrorL","mirrorR","top"],ta=32,_s=512;function Cb(i,t,e){let n=qs[i].parts||{},s=H0.filter((r,o)=>e&1<<o&&n[r]);return s.length?V0(i,t,"no"+s.join(),r=>!s.some(o=>r>=n[o][0]&&r<n[o][0]+n[o][1])):eo(i,"body",t)}function V0(i,t,e,n){let s=`${i}body${t}${e}`,r=rl.get(s);if(r)return r;let o=eo(i,"body",t);r=new ye,r.setIndex(new Te(o.index.array.filter((a,c)=>n(c)),1));for(let a in o.attributes)r.setAttribute(a,o.attributes[a]);return r.boundingBox=o.boundingBox,r.boundingSphere=o.boundingSphere,rl.set(s,r),Qo.add(r),r}function G0(i,t){let e=qs[i.model],n=t>=ta?Math.log2(t/ta):-1;if(n>=0)return{geo:e.wheel,mat:xs,at:e.wheels[n],c:[0,0,0],r:e.R};let s=H0[Math.log2(t)],r=e.parts&&e.parts[s];return r&&{geo:V0(i.model,i.paint(),"only"+s,o=>o>=r[0]&&o<r[0]+r[1]),mat:xs,at:r.slice(2),c:r.slice(2),r:.12}}function Ys(i,t){t&&t.flag&&t.flag.dispose(),i.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&!Qo.has(e.geometry)&&e.geometry.dispose();for(let n of[].concat(e.material||[]))Qo.has(n)||(n.map&&!n.map.userData.shared&&n.map.dispose(),n.dispose())})}var sl=i=>new P(...i);function Ib(i,t){let e=C0(t);return i.plateF&&(e.plateF.pos=sl(i.plateF)),i.plateR&&(e.plateR.pos=sl(i.plateR),e.emblem.pos=sl([i.plateR[0],i.plateR[1]+.21,i.plateR[2]])),i.flag&&(e.flagWave=sl(i.flag)),e}function $s(i,t,e={}){let n=t==="police",s=qs[t]?t:al,r=qs[s],o=new Ie,a=new Ie,c=new Ie;o.add(a);let l=n?"white":ci[e.paint]?e.paint:ea,h=(A,M,b)=>{let L=new $t(A,M);return L.castShadow=b,L},u=h(eo(s,"body",l),xs,!0),f=h(eo(s,"far",l),xs,!1);f.visible=!1,a.add(u,c),o.add(f);let d=new _n(r.wheel,xs,4);d.castShadow=!0,d.frustumCulled=!1,o.add(d);let g=r.body.boundingBox,x=g.max.x-g.min.x,m=g.max.y-g.min.y,p=r.brake||[x*.29,g.min.y+m*.5,g.min.z-.01,x*.17,.08],y=r.exhaust||[.4,g.min.y+.18,g.min.z],_=new Ie;for(let A of[-1,1]){let M=h(Jf,U0,!1);M.scale.set(p[3]+.02,p[4]+.02,.05),M.position.set(A*p[0],p[1],p[2]),_.add(M)}_.visible=!1;let v=[-1,1].map(A=>{let M=h(k0,O0,!1);return M.position.set(A*y[0],y[1],y[2]),M.visible=!1,M});a.add(_,...v);let C=h(F0,td,!1);C.visible=!1,o.add(C);let S={group:o,body:a,shell:u,far:f,detail:c,wheels:d,brake:_,flames:v,beams:C,wheelR:r.R,hubs:r.wheels,spin:0,steerA:0,model:s,lost:0,paint:()=>l};S.setLost=A=>{A!==S.lost&&(S.lost=A,u.geometry=Cb(s,l,A),c.scale.setScalar(A&3?1e-4:1),u.material=A&_s?N0:xs,Qf(S))};let E=R0({body:c},e,Ib(r,g));if(S.flag=E.flag,S.setPlate=E.setPlate,S.setPaint=A=>{n||!ci[A]||(l=A,u.geometry=eo(s,"body",A),f.geometry=eo(s,"far",A))},n){let A=r.body.attributes.position,M=0,b=0;for(let L=0;L<A.count;L++)A.getY(L)>g.max.y-.04&&(M+=A.getZ(L),b++);M/=b||1,S.siren=[16722474,2780159].map((L,D)=>{let N=h(Jf,new Ae({color:L}),!1);return N.scale.set(.46,.15,.34),N.position.set(D?.25:-.25,g.max.y-.03,M),N.userData={on:new pt(L),off:new pt(L).multiplyScalar(.25)},a.add(N),N})}return Qf(S),S}function W0(i,t){let e=t>55;i.far.visible=e,i.body.visible=i.wheels.visible=!e,i.detail.visible=t<13,i.shell.castShadow=i.wheels.castShadow=t<35}var Pb=new Et,Lb=new Pe,I0=new Qe(0,0,0,"YXZ"),Db=new P,P0=new P(1,1,1);function Qf(i){for(let t=0;t<4;t++){P0.setScalar(i.lost&ta<<t?0:1);let e=i.hubs[t],n=t%2===1;I0.set(n?-i.spin:i.spin,(t<2?i.steerA:0)+(n?Math.PI:0),0),i.wheels.setMatrixAt(t,Pb.compose(Db.set(e[0],e[1],e[2]),Lb.setFromEuler(I0),P0))}i.wheels.instanceMatrix.needsUpdate=!0}function io(i,t,e,n,s,r){if(i.body.visible){i.spin=(i.spin+e/i.wheelR*t)%(Math.PI*2);let o=Math.max(-.56,Math.min(.56,n));i.steerA+=(o-i.steerA)*Math.min(1,t*14),Qf(i),i.flag&&i.detail.visible&&i.flag.update(t,e);for(let a of i.flames)a.visible=s,s&&a.scale.set(1,1,.7+Math.random()*.7);i.brake.visible=!!r&&!(i.lost&_s)}if(Ub(i,t,e),i.siren){let o=performance.now()/1e3%.5<.25?0:1;i.siren.forEach((a,c)=>a.material.color.copy(c===o?a.userData.on:a.userData.off))}}var Nb={stiffness:95,damping:13,pitchPerAcc:.003,rollPerAcc:.0021,maxPitch:.055,maxRoll:.09};function Ub(i,t,e){let n=Nb,s=i._susp??(i._susp={spd:e,yaw:i.group.rotation.y,acc:0,lat:0,p:0,pv:0,r:0,rv:0});if(t<=0)return;let r=i.group.rotation.y-s.yaw;r=Math.atan2(Math.sin(r),Math.cos(r));let o=(e-s.spd)/t,a=e*(r/t);s.spd=e,s.yaw=i.group.rotation.y;let c=Math.min(1,t*8);s.acc+=(tn.clamp(o,-60,60)-s.acc)*c,s.lat+=(tn.clamp(a,-55,55)-s.lat)*c;let l=tn.clamp(-s.acc*n.pitchPerAcc,-n.maxPitch*.7,n.maxPitch),h=tn.clamp(s.lat*n.rollPerAcc,-n.maxRoll,n.maxRoll),u=Math.min(t,.1);for(;u>0;){let f=Math.min(u,.008333333333333333);s.pv+=(n.stiffness*(l-s.p)-n.damping*s.pv)*f,s.rv+=(n.stiffness*(h-s.r)-n.damping*s.rv)*f,s.p+=s.pv*f,s.r+=s.rv*f,u-=f}i.body.rotation.x=s.p,i.body.rotation.z=s.r,i.body.position.y=-Math.abs(s.p)*.6}function ll(i,t){let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d");n.font='bold 56px "Segoe UI", Arial, sans-serif';let s=Math.min(500,n.measureText(i).width+70),r=(512-s)/2;n.fillStyle="rgba(8,10,16,0.72)",n.beginPath(),n.roundRect(r,20,s,88,22),n.fill(),n.fillStyle=t,n.fillRect(r+16,44,12,40),n.fillStyle="#fff",n.textBaseline="middle",n.fillText(i,r+42,66,s-56);let o=new Ni(e);o.colorSpace=fe;let a=new yc(new Bo({map:o,transparent:!0,fog:!1,depthWrite:!1}));return a.scale.set(4.4,1.1,1),a.position.y=2.9,a}var Jo={boostAfter:.55,minSpeed:9,powerSpeed:18,tapMax:.45,grip:7,gripOff:6,gripHandbrake:.9,gripDrift:1.9,gripDriftLift:4.2,counterGrip:1.4,maxSlip:.95,exitSlip:.1,handbrakeYaw:1.5,angle:.36,angleSteer:.24,angleGas:.08,angleHold:3.2,keepYaw:.75,carry:.32,regain:3.2},Ob={steerIn:9,steerInFast:5.5,steerBack:10,yawMax:2.2,inertia:13,scrub:.16,returnAngle:.26,returnPull:2.6,align:.9},Fb=24;function ed(i,t,e,n){if(i.y===void 0||Math.abs(i.y-t)>14)return Object.assign(i,{y:t,vy:0,air:0,ramp:0}),0;let s=0;if(i.air>0||i.ramp>.25&&t<i.y-.12)i.air+=n,i.vy-=Fb*n,i.y+=i.vy*n,i.y<=t&&(s=Math.max(0,-i.vy),Object.assign(i,{y:t,vy:0,air:0}));else{let r=(t-i.y)/Math.max(n,.001);i.vy=e>0?i.vy+(Math.min(14,Math.max(0,r))-i.vy)*Math.min(1,n*40):0,i.y=t}return i.ramp=e,s}var gs=1.4;function nd(i,t,e,n,s,r){let o=Math.sin(n),a=Math.cos(n),c=x=>x.y-.02*Math.min(1,Math.max(0,Math.abs(x.off)-Pn)),l=i.project(t+o*gs,e+a*gs,s),h=i.project(t-o*gs,e-a*gs,s),u=c(l),f=c(h),d=0,g=i.rampNear(r.i,r.along,r.off,gs,gs);if(g){let x=y=>(y.i-g.r.i)*i.seg+y.along,m=x(l),p=x(h);if(Math.min(m,p)<g.r.len){let y=i.rampH(g.r,m),_=i.rampH(g.r,p);u+=y,f+=_,d=(y+_)/2}}return{ground:(u+f)/2-d,ramp:d,pitch:-Math.atan2(u-f,gs*2)}}var id=(i,t)=>{let e=Math.asin(Math.min(.5,Math.max(0,t/gs)));return Math.max(-e,Math.min(e,i))},no=class{constructor(){this.pos=new P,this.yaw=0,this.vx=0,this.vz=0,this.fwd=0,this.lat=0,this.steer=0,this.nitro=1,this.nitroLock=!1,this.hint=-1,this.pitch=0,this.onRoad=!0,this.boosting=!1,this.braking=!1,this.drifting=!1,this.wallHit=0,this.proj=null,this.driftMode=!1,this.driftT=0,this.charge=0,this.miniT=0,this.grip=Jo.grip,this.yawV=0,this.ride={},this.land=0,this.pull=0,this.help=!1,this.sens=1,this.spec=qc,this.gear=1,this.shiftT=0,this.brakeT=0,this.kick=0}reset(t,e){this.pos.copy(t),this.yaw=e,this.vx=this.vz=this.fwd=this.lat=this.steer=0,this.hint=-1,this.ride={},this.driftMode=!1,this.charge=this.miniT=0,this.yawV=this.shiftT=this.brakeT=this.kick=this.feint=this.driftT=0,this.gear=1,this.grip=Jo.grip}update(t,e,n){let s=this.ride.air>0;s&&(e={steer:.25*(e.steer??(e.left?1:0)-(e.right?1:0)),nitro:e.nitro});let r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=Math.cos(this.yaw),c=-Math.sin(this.yaw),l=this.vx*r+this.vz*o,h=this.vx*a+this.vz*c,u=n.project(this.pos.x,this.pos.z,this.hint);this.hint=u.i,this.onRoad=Math.abs(u.off)<Pn+Kr,this.nitro<=.001?this.nitroLock=!0:this.nitro>=.15&&(this.nitroLock=!1);let f=!!(e.nitro&&!e.down&&!this.nitroLock&&l>1);this.miniT=e.down?0:Math.max(0,this.miniT-t),this.boosting=f||this.miniT>0;let d=e.draft||0;f?this.nitro=Math.max(0,this.nitro-.3*t):this.nitro=Math.min(1,this.nitro+((this.drifting?.14:.05)+d*.08)*t),f&&!this.wasNitro&&(this.kick=.35),this.wasNitro=f,this.kick=Math.max(0,this.kick-t),n.padAt(u.i,u.along,u.off)&&(this.nitro=Math.min(1,this.nitro+1.6*t));let g=Math.abs(u.off);this.onCurb=g>Pn&&g<Pn+Kr&&n.isCurb(u.i);let x=Math.max(0,l);this.gear<6&&x>Gs[this.gear]?(this.gear++,e.up&&(this.shiftT=ps.shift)):this.gear>1&&x<Gs[this.gear-1]-2.5&&this.gear--,this.shiftT=Math.max(0,this.shiftT-t);let m=this.spec,p=-Math.sign(l)*$c(l)*(m.a/m.v**3)*(1-d*.35);(e.up||f)&&(p+=Yc(x)*m.a*(this.shiftT>0&&!f?.2:1)+d*2,l<0&&(p+=20)),f&&(p+=Mf(x)*m.n*(this.kick>0?1.5:1)),this.miniT>0&&(p+=Mf(x+8)*.9),e.down&&(p-=l>1?ps.brake:l>-14?15:0),this.braking=!!(e.down&&l>1),l+=p*t;let y=(this.onRoad?0:.13)+(this.onCurb?.1:0)+(e.up||e.down||f||s?0:.16)+(e.handbrake?.75:0);l-=l*y*t;let _=Ob,v=e.steer!==void 0?e.steer:(e.left?1:0)-(e.right?1:0),C=Math.min(1,Math.abs(l)/ol),E=Math.abs(v)>Math.abs(this.steer)&&v*this.steer>=0?_.steerIn+(_.steerInFast-_.steerIn)*C:_.steerBack;this.steer+=(v-this.steer)*Math.min(1,t*E*this.sens*(this.driftMode?1.5:1));let A=Math.max(this.onRoad||Math.abs(l)<.8?0:.45,Math.min(1,Math.abs(l)/8)),M=o0(Math.abs(l))*m.g*n.grip*(this.onRoad?1:.9)*(this.help?1.3:1),b=this.sens<1?.5+.5*this.sens:1+(this.sens-1)*.18,L=this.steer*b*Math.min(_.yawMax*A,M/Math.max(1,Math.abs(l)))*(l<0?-1:1),D=Jo,N=Math.abs(l),z=Math.atan2(Math.abs(h),Math.max(1,N));this.feint=Math.max(0,(this.feint||0)-t),e.down?this.brakeT+=t:(this.brakeT>0&&this.brakeT<D.tapMax&&Math.abs(this.steer)>.45&&N>D.powerSpeed&&(this.feint=.3),this.brakeT=0);let $=Math.atan2(-h,Math.max(1,N));!this.driftMode&&N>D.minSpeed&&(e.handbrake||this.feint>0&&e.up&&!e.down)&&(this.driftMode=!0,this.driftDir=Math.sign(Math.abs(this.steer)>.2?this.steer:$)||1),this.driftMode&&e.handbrake&&Math.abs($)>.05&&(this.driftDir=Math.sign($)),this.driftMode&&(N<D.minSpeed-2||$*this.driftDir<D.exitSlip&&!e.handbrake&&this.driftT>.3)&&(this.driftMode=!1),this.driftT=this.driftMode?this.driftT+t:0;let q=Math.sign(h)||1,tt=this.driftMode&&this.steer*q>.15;if(e.handbrake)L*=D.handbrakeYaw;else if(this.driftMode){let st=this.driftDir,wt=Math.atan2(-h,Math.max(1,Math.abs(l))),It=Math.min(1,Math.max(0,this.steer*st*2.5)),Xt=st*Math.max(0,(D.angle+(e.up?D.angleGas:-D.angleGas))*It+D.angleSteer*this.steer*st);L=L*D.keepYaw+(Xt-wt)*D.angleHold}let X=(this.onRoad?D.grip:D.gripOff)*n.grip;e.handbrake?X=D.gripHandbrake:this.driftMode&&(X=e.up?D.gripDrift:D.gripDriftLift),tt&&(X+=D.counterGrip),z>D.maxSlip&&(X+=(z-D.maxSlip)*14),this.grip+=(X-this.grip)*Math.min(1,t*(X>this.grip?D.regain:12));let rt=Math.abs(h),mt=Math.min(rt*(1-Math.exp(-this.grip*t)),M*(this.driftMode?1.5:1.15)*t);if(h-=Math.sign(h)*mt,!this.driftMode&&N>12&&(l-=l*_.scrub*Math.min(1,(mt/t/M)**2)*t),this.driftMode&&e.up&&l>0&&!e.handbrake&&(l+=(rt-Math.abs(h))*D.carry),this.vx=r*l+a*h,this.vz=o*l+c*h,this.help&&!this.driftMode&&!s&&this.onRoad&&l>8){let st=Math.atan2(u.t.x,u.t.z)-this.yaw;if(st=Math.atan2(Math.sin(st),Math.cos(st)),Math.abs(st)<.9){let Xt=n.N,Ot=n.curv[(u.i+Math.round(l*.12/n.seg))%Xt],pe=1-Math.min(1,Math.abs(this.steer))*.55;L+=Ot*l*(.55+.45*pe)+st*2.4*pe;let k=Math.abs(u.off)-(Pn-2.5);k>0&&v===0&&(L-=Math.sign(u.off)*Math.min(.35,k*.12));let hn=M*1.15/Math.max(8,l);L=Math.max(-Math.max(hn,.4),Math.min(Math.max(hn,.4),L))}let wt=0;for(let Xt=4;Xt<l*1.05/n.seg;Xt+=3)wt=Math.max(wt,Math.abs(n.curv[(u.i+Xt)%n.N]));let It=Qr(wt,n.grip*m.g*1.3)*.97;l>It&&!e.handbrake&&(l-=Math.min(20,(l-It)*4)*t)}else if(!this.driftMode&&v===0&&!s&&this.onRoad&&l>10){let st=Math.atan2(u.t.x,u.t.z)-this.yaw;st=Math.atan2(Math.sin(st),Math.cos(st)),Math.abs(st)<.35&&(L+=st*_.align*Math.min(1,l/30))}if(!this.onRoad&&!this.driftMode&&!s&&l>1&&v===0){let st=Math.atan2(u.t.x,u.t.z)-Math.sign(u.off)*_.returnAngle-this.yaw;st=Math.atan2(Math.sin(st),Math.cos(st)),Math.abs(st)<1.7&&(L+=Math.max(-.6,Math.min(.6,st))*_.returnPull)}this.pull&&!s&&(L+=this.pull*Math.min(1,l/20)),this.yawV+=(L-this.yawV)*Math.min(1,t*_.inertia),this.yaw+=this.yawV*t,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,this.fwd=l,this.lat=h,this.drifting=this.driftMode&&Math.abs(h)>3&&Math.abs(l)>9,this.drifting&&this.onRoad&&(this.charge=Math.min(2,this.charge+t)),this.charge>0&&!e.handbrake&&(this.heldBrake&&this.charge>=Jo.boostAfter||!this.driftMode)&&(this.charge>=Jo.boostAfter&&e.up&&(this.miniT=.6+this.charge*.4),this.charge=0),this.heldBrake=!!e.handbrake;let ot=n.project(this.pos.x,this.pos.z,this.hint);this.hint=ot.i;let Vt=n.edgeAt(ot.i,ot.off,ot.along)-1.1;if(this.wallHit=0,this.scrape=null,Math.abs(ot.off)>Vt){this.scrape={x:this.pos.x+ot.s.x*Math.sign(ot.off)*1,z:this.pos.z+ot.s.z*Math.sign(ot.off)*1,y:ot.y};let st=Math.sign(ot.off),wt=Math.abs(ot.off)-Vt,It=ot.s.x*st,Xt=ot.s.z*st;this.pos.x-=It*wt,this.pos.z-=Xt*wt;let Ot=this.vx*It+this.vz*Xt;if(Ot>0){this.vx-=It*Ot*1.25,this.vz-=Xt*Ot*1.25;let pe=1-Math.min(.35,Math.max(0,Ot-4)*.014);this.vx*=pe,this.vz*=pe,this.wallHit=Ot}}let ie=n.splitAt(ot.i);if(ie>0&&Math.abs(ot.off)<ie+1.15){let st=Math.sign(ot.off)||1,wt=-ot.s.x*st,It=-ot.s.z*st,Xt=ie+1.15-Math.abs(ot.off);this.pos.x-=wt*Xt,this.pos.z-=It*Xt;let Ot=this.vx*wt+this.vz*It;this.scrape={x:this.pos.x+wt,z:this.pos.z+It,y:ot.y},Ot>0&&(this.vx-=wt*Ot*1.25,this.vz-=It*Ot*1.25,this.wallHit=Math.max(this.wallHit,Ot))}if(this.sides(n),this.wallHit>3&&(this.charge=this.miniT=0),this.scrape&&this.fwd>.5){this.vx-=this.vx*.25*t,this.vz-=this.vz*.25*t;let st=Math.atan2(ot.t.x,ot.t.z)-this.yaw;st=Math.atan2(Math.sin(st),Math.cos(st)),Math.abs(st)<1.55&&(this.yaw+=st*Math.min(1,t*4))}let Z=n.project(this.pos.x,this.pos.z,this.hint),et=nd(n,this.pos.x,this.pos.z,this.yaw,this.hint,Z);this.ground=et.ground,this.land=ed(this.ride,et.ground+et.ramp,et.ramp,t),this.pos.y=this.ride.y;let yt=this.ride.air>0,ct=yt?-Math.atan2(this.ride.vy,Math.max(10,Math.abs(this.fwd))):et.pitch;this.pitch+=(ct-this.pitch)*(yt?Math.min(1,t*5):et.ramp>0?1:Math.min(1,t*30)),yt&&(this.pitch=id(this.pitch,this.pos.y-et.ground)),this.proj=Z}block(t,e,n,s,r,o){this.pos.x-=t*n,this.pos.z-=e*n;let a=this.vx*t+this.vz*e;a>0&&(this.vx-=t*a*1.2,this.vz-=e*a*1.2,this.wallHit=Math.max(this.wallHit,a)),this.scrape||(this.scrape={x:s,y:r,z:o})}sides(t){for(let u=0;u<2;u++){let f=Math.sin(this.yaw),d=Math.cos(this.yaw),g=t.project(this.pos.x,this.pos.z,this.hint),x=Math.sign(g.off)||1,m=null,p=null;for(let y of[2.32,-2.32])for(let _ of[.97,-.97]){let v=this.pos.x+f*y+d*_,C=this.pos.z+d*y-f*_,S=t.project(v,C,this.hint),E=Math.abs(S.off)-(t.edgeAt(S.i,S.off,S.along)-.08);E>0&&(!m||E>m.over)&&(m={over:E,p:S,x:v,z:C});let A=t.splitAt(S.i),M=A+.06-x*S.off;A>0&&M>0&&(!p||M>p.over)&&(p={over:M,p:S,x:v,z:C})}if(m){let y=Math.sign(m.p.off);this.block(m.p.s.x*y,m.p.s.z*y,m.over,m.x,m.p.y,m.z)}if(p&&this.block(-p.p.s.x*x,-p.p.s.z*x,Math.min(p.over,.6),p.x,p.p.y,p.z),!m&&!p)break}if(this.ride.air>0)return;let e=t.project(this.pos.x,this.pos.z,this.hint),n=t.rampNear(e.i,e.along,e.off,2.3,2.4,1.05);if(!n)return;let{r:s,s:r,d:o}=n,a=this.ride.ramp>.02,c=s.w/2,l=t.rampH(s,Math.min(s.len,r+2.3)),h=Math.sign(o)||1;if(!a&&r>s.len-.5&&Math.abs(o)<c+.9){let u=s.len+2.4-r;u>0&&this.block(-e.t.x,-e.t.z,Math.min(u,.8),this.pos.x,e.y,this.pos.z)}else if(l>.1&&r<s.len+2){if(Math.abs(o)>c-(a?0:.3)){let u=c+1.05-Math.abs(o);u>0&&this.block(-e.s.x*h,-e.s.z*h,u,this.pos.x-e.s.x*h,e.y,this.pos.z-e.s.z*h)}else if(Math.abs(o)>c-.98){let u=Math.abs(o)-(c-.98);this.pos.x-=e.s.x*h*u,this.pos.z-=e.s.z*h*u}}}};var rd=6,kb=["\u0420\u0443\u0441\u0442\u0430\u043C","\u04B6\u0430\u043C\u0448\u0435\u0434","\u0492\u0430\u0439\u0440\u0430\u0442","\u049A\u043E\u0441\u0438\u043C","\u0414\u0430\u043B\u0435\u0440","\u0424\u0438\u0440\u0443\u0437","\u0428\u0443\u0445\u0440\u0430\u0442","\u0421\u043E\u043C\u043E\u043D","\u041F\u0430\u0440\u0432\u0438\u0437","\u0411\u0430\u04B3\u0440\u043E\u043C"],Bb=["coupe","hatch","sport","sedan","jeep"],zb=[["blue","#2464e0"],["yellow","#ffc91f"],["green","#2fa84f"],["orange","#ff8a1e"],["teal","#12b5bd"],["white","#f4f4f0"],["black","#2d323d"],["red","#e3262e"]],ys=(i,t,e)=>Math.min(e,Math.max(t,i)),sd=i=>i.map(t=>[Math.random(),t]).sort((t,e)=>t[0]-e[0]).map(t=>t[1]);function X0(i,t){let e=sd(kb),n=sd(zb),s=sd(Bb);return Array.from({length:i},(r,o)=>({id:t(),bot:!0,name:"\u0411\u043E\u0442 "+e[o%e.length],color:n[o%n.length][1],model:s[o%s.length],look:{paint:n[o%n.length][0],flag:"wave",plate:{style:"tj",num:String(1e3+Math.floor(Math.random()*9e3)),ser:"BT",reg:"0"+(1+Math.floor(Math.random()*9))}},role:"race",ready:!0,racing:!0,finished:!1,place:0,time:null}))}function Hb(i){if(i.botLine)return i.botLine;let t=i.N,e=i.curv.map(s=>Math.min(68,Qr(s,i.grip)*1.06));for(let s=2*t;s>0;s--){let r=s%t,o=(r+1)%t;e[r]=Math.min(e[r],Math.sqrt(e[o]*e[o]+40*i.seg))}let n=i.curv.map((s,r)=>{let o=0;for(let a=-16;a<=16;a+=2)o+=i.curv[(r+a+t)%t];return ys(o/17*260,-4.2,4.2)});return i.botLine={v:e,off:n}}var hl=class{constructor(t,e){this.track=t,this.line=Hb(t),this.t=0,this.cars=e.map((n,s)=>{let r=t.gridPose(n.slot);return{b:n,q:(r.i>t.N/2?r.i-t.N:r.i)*t.seg,off:n.slot%2?3.4:-3.4,vo:0,v:0,yaw:r.yaw,skill:.74+s/Math.max(1,e.length-1)*.16,hold:s*16-24,lane:(Math.random()-.5)*3.6,phase:Math.random()*6.28,wait:.1+Math.random()*.35,brake:0}})}add(t,e){let n=this.track.N,s=this.track.project(e.p[0],e.p[2]),o=((e.prog>=n?Math.floor(e.prog/n)-1:s.i>n/2?-1:0)*n+s.i)*this.track.seg+s.along,a=ys(s.off,-8,8);this.cars.push({b:t,q:o,q0:o,off:a,vo:0,v:Math.max(0,e.s),yaw:e.r,skill:.78,hold:40,lane:ys(a,-2,2),phase:0,wait:0,brake:0})}remove(t){this.cars=this.cars.filter(e=>e.b.id!==t)}step(t,e){let{track:n,line:s}=this,r=n.N,o=r*n.seg;this.t+=t;let a=this.cars.map(l=>({c:l,q:(l.q%o+o)%o,off:l.off,v:l.v})),c=-1/0;for(let l of e){let h=n.project(l.p[0],l.p[2],l.hint??-1);l.hint=h.i,Math.abs(h.off)<n.open&&a.push({q:h.i*n.seg+h.along,off:h.off,v:l.s,human:!0}),l.finished||(c=Math.max(c,(l.prog>=r?l.prog-r:l.prog)*n.seg))}for(let l of this.cars){if(this.t<l.wait)continue;let h=(Math.floor(l.q/n.seg)%r+r)%r,u=c===-1/0?0:l.q-c+Math.max(0,l.q/o-1)*22,f=u>l.hold?1-Math.min(.32,(u-l.hold)/160):u<-30?1+Math.min(.08,-u/1500):1,d=s.v[(h+2)%r]*l.skill*f*(l.b.finished?.6:1),g=ys(s.off[(h+14)%r]+l.lane+Math.sin(this.t*.25+l.phase)*.8,-5.8,5.8);for(let p of a){if(p.c===l)continue;let y=p.q-(l.q%o+o)%o;y-=Math.round(y/o)*o;let _=l.off-p.off;if(p.human&&Math.abs(y)<4.6&&Math.abs(_)<2.2&&(l.vo=(Math.sign(_)||1)*3.5,l.v=y<0?l.v+Math.max(0,p.v-l.v)*.3:l.v*.96),y>0&&y<7+Math.max(0,l.v-p.v)*1.4&&Math.abs(_)<2.9){let v=Math.abs(_)>.8?Math.sign(_):p.off>0?-1:1;g=p.off+v*3.3,Math.abs(g)>6.6&&(g=p.off-v*3.3),y<7&&Math.abs(_)<2.2&&(d=Math.min(d,Math.max(3,p.v*.96)))}else Math.abs(y)<5.2&&Math.abs(_)<3.1&&(g=p.off+(Math.sign(_)||1)*3.4)}n.splitAhead(h)&&(g=(Math.sign(l.off)||1)*Math.max(3.6,Math.abs(g)));for(let p of n.ramps){let y=(p.i-h)*n.seg;if(y>120||y<-p.len-3||Math.abs(p.off)>n.half+3||n.ramps.some(v=>v!==p&&Math.abs(v.off)<=n.half+3&&v.i<p.i&&(v.i-h)*n.seg>-v.len-3&&v.i>h-20))continue;let _=l.off-p.off;g=Math.abs(_)<p.w/2-.4?p.off:p.off+Math.sign(_)*Math.max(p.w/2+1.8,Math.abs(g-p.off)),Math.abs(g)>6.6&&Math.abs(p.off+Math.sign(_)*(p.w/2+1.8))>n.wall-4&&(g=p.off)}g=ys(g,-Math.max(6.6,n.half-1),Math.max(6.6,n.half-1));let x=l.v<d?Math.max(1,Yc(l.v)*.95-$c(l.v)):-Math.min(30,(l.v-d)*6);l.brake=x<-6?1:0,l.v=Math.max(0,l.v+x*t);let m=ys((g-l.off)*1.6,-1,1)*Math.min(5,Math.max(this.t>6?1.5:0,l.v*.2));l.vo+=(m-l.vo)*Math.min(1,t*5),l.off+=l.vo*t,l.q+=l.v*t/Math.max(.6,1-n.curv[h]*l.off)}}done(t){return this.cars.filter(e=>!e.b.finished&&e.q>=t*this.track.N*this.track.seg).map(e=>e.b)}rest(t){let e=t*this.track.N*this.track.seg;return this.cars.filter(n=>!n.b.finished).sort((n,s)=>s.q-n.q).map(n=>({b:n.b,prog:this.prog(n),left:(e-n.q)/ys(n.q/Math.max(1,this.t),25,60)}))}prog(t){let e=Math.floor(t.q/this.track.seg);return e<0?e:this.track.N+e}states(){let{track:t}=this,e=t.N,n=s=>Math.round(s*100)/100;return this.cars.map(s=>{let r=s.q/t.seg,o=Math.floor(r),a=r-o,c=(o%e+e)%e,l=(c+1)%e,h=t.pts[c],u=t.pts[l],f=t.side[c],d=t.side[l],g=(y,_)=>y+(_-y)*a,x=g(t.tan[c].x,t.tan[l].x),m=g(t.tan[c].z,t.tan[l].z),p=Math.atan2(x,m)+Math.atan2(s.vo,Math.max(6,s.v))+ys(t.curv[c]*s.v*.16,-.22,.22);return{id:s.b.id,p:[n(g(h.x,u.x)+g(f.x,d.x)*s.off),n(g(h.y,u.y)),n(g(h.z,u.z)+g(f.z,d.z)*s.off)],r:Math.round(p*1e3)/1e3,s:n(s.v),prog:this.prog(s),n:0,b:s.brake}})}};var q0=window.__ASSETS||{};mf.setURLModifier(i=>{let t=i.match(/([a-z-]+\.glb|colormap\.png|[a-z0-9_]+\.jpg)$/i);return t&&q0[t[1]]?q0[t[1]]:i});var Y0=4e3,Vb=1e4,ul=class{constructor(){this.handlers={},this.offline=!0,this.me=null,this.phase="lobby",this.startAt=0,this.seq=0,this.botId=0,this.canOnline=!1}use(){}get open(){return!0}botStep(){let t=Date.now(),e=this.me,n=Math.min(.25,(t-(this.botT||t))/1e3);if(this.botT=t,t>=this.startAt&&this.field.step(n,e.state?[Object.assign(e.state,{finished:e.finished})]:[]),this.phase==="race")for(let s of this.field.done(this.laps))Object.assign(s,{finished:!0,place:++this.order,time:t-this.startAt}),this.emit("finished",{id:s.id,time:s.time,place:s.place});this.emit("snap",{t,players:this.field.states()})}connect(){return Promise.resolve()}on(t,e){var n;((n=this.handlers)[t]??(n[t]=[])).push(e)}emit(t,e){for(let n of this.handlers[t]||[])n(e)}out(t){setTimeout(()=>this.emit(t.type,t),0)}lobby(){let t=this.me;this.out({type:"lobby",phase:this.phase,startAt:this.startAt,laps:this.laps,map:this.map,players:[...this.bots||[],{id:t.id,name:t.name,color:t.color,model:t.model,look:t.look,ready:t.ready,racing:t.racing,finished:t.finished,place:t.place,time:t.time}]})}send(t){var n;let e=this.me;switch(t.type){case"join":this.map=t.map||"day",this.laps=((n=jn[this.map])==null?void 0:n.laps)||3,this.me={id:"me",name:t.name,color:t.color,model:t.model,look:t.look,ready:!1,racing:!1,finished:!1,place:0,time:null},this.out({type:"welcome",id:"me",map:this.map,serverTime:Date.now(),laps:this.laps}),this.lobby();break;case"state":e&&(e.state=t);break;case"ping":this.out({type:"pong",c:t.c,s:Date.now()});break;case"ready":{if(!e||this.phase!=="lobby")return;if(e.ready=!!t.value,!e.ready)return this.lobby();let s=++this.seq;this.phase="countdown",this.startAt=Date.now()+Y0,Object.assign(e,{racing:!0,finished:!1,place:0,time:null}),this.bots=X0(rd-1,()=>"b"+ ++this.botId),this.bots.forEach((r,o)=>r.slot=o),this.field=new hl(new Hs(this.map),this.bots),this.order=0,this.out({type:"countdown",startAt:this.startAt,slots:{me:rd-1}}),clearInterval(this.botTimer),this.botTimer=setInterval(()=>this.botStep(),50),this.lobby(),setTimeout(()=>{s!==this.seq||this.phase!=="countdown"||(this.phase="race",this.lobby())},Y0);break}case"finish":{if(!e||this.phase!=="race"||e.finished)return;e.finished=!0,e.place=++this.order,e.time=Date.now()-this.startAt,this.out({type:"finished",id:"me",time:e.time,place:e.place}),this.phase="results";for(let r of this.field.rest(this.laps))Object.assign(r.b,{finished:!0,place:++this.order,time:e.time+Math.max(0,r.left)*1e3});this.out({type:"results",list:[e,...this.bots].sort((r,o)=>r.place-o.place).map(({id:r,name:o,color:a,place:c,time:l})=>({id:r,name:o,color:a,place:c,time:l}))}),this.lobby();let s=this.seq;setTimeout(()=>{s===this.seq&&(this.phase="lobby",clearInterval(this.botTimer),this.bots=[],Object.assign(e,{ready:!1,racing:!1,finished:!1,place:0,time:null}),this.lobby())},Vb);break}}}};var od=class{constructor(){this.ws=null,this.open=!1,this.handlers={},this.heard=0}connect(t=15e3){if(this.pending)return this.pending;let e=this.dial(t).finally(()=>this.pending=null);return this.pending=e}dial(t){return new Promise((e,n)=>{let s=location.protocol==="https:"?"wss":"ws",r=this.ws=new WebSocket(`${s}://${location.host}`),o=setTimeout(()=>{if(!this.open){n(new Error("timeout"));try{r.close()}catch{}}},t);r.onopen=()=>{if(clearTimeout(o),r!==this.ws)return r.close();this.open=!0,this.heard=Date.now(),e()},r.onerror=a=>{this.open||n(a)},r.onclose=a=>{if(r!==this.ws)return n(new Error("replaced"));let c=this.open;this.open=!1,c?this.emit("close",{reason:a.reason}):n(new Error(a.reason||"closed"))},r.onmessage=a=>{if(r!==this.ws)return;this.heard=Date.now();let c;try{c=JSON.parse(a.data)}catch{return}c&&typeof c.type=="string"&&this.emit(c.type,c)}})}quiet(){let t=this.ws;this.ws=null,this.open=!1,t&&t.close()}drop(){let t=this.ws;if(this.open){this.ws=null,this.open=!1;try{t.close()}catch{}this.emit("close",{})}}on(t,e){var n;((n=this.handlers)[t]??(n[t]=[])).push(e)}emit(t,e){for(let n of this.handlers[t]||[])n(e)}send(t){this.open&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}},fl=class{constructor(){this.online=new od,this.local=new ul,this.cur=this.online,this.canOnline=!0}use(t){this.cur=t==="offline"?this.local:this.online}get offline(){return this.cur.offline===!0}get open(){return this.cur.open}get heard(){return this.cur.heard}on(t,e){this.online.on(t,e),this.local.on(t,e)}emit(t,e){this.cur.emit(t,e)}connect(t){return this.cur.connect(t)}send(t){this.cur.send(t)}drop(){this.cur.drop&&this.cur.drop()}quiet(){this.cur.quiet&&this.cur.quiet()}};var en=i=>document.getElementById(i);function vs(i){if(!Number.isFinite(i)||i<0)return"\u2014";let t=Math.floor(i/6e4),e=Math.floor(i%6e4/1e3),n=Math.floor(i%1e3);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}var $0="#ffc61a",dl="#101b34",Z0='"NR", "Arial Black", sans-serif',pl=class{constructor(){this.el={hud:en("hud"),posNum:en("posNum"),posOf:en("posOf"),lapNum:en("lapNum"),lapTotal:en("lapTotal"),timer:en("timer"),speed:en("speed"),nitroFill:en("nitroFill"),nitroBar:en("nitroBar"),center:en("center"),msg:en("msg"),raceInfo:en("raceInfo"),help:en("help"),nitroBtn:document.querySelector("#touch .n")},this.map=en("minimap"),this.mctx=this.map.getContext("2d"),this.centerTimer=0,this.msgTimer=0,this.lastGauge=0,this.lastMap=0,this.last={}}show(t){this.el.hud.classList.toggle("hidden",!t),t&&this.resize()}resize(){let t=Math.min(devicePixelRatio||1,2),e=!1;for(let n of[this.map]){let s=n.getBoundingClientRect();if(!s.width)continue;n===this.map&&(this.mapCss=s.width);let r=Math.round(s.width*t),o=Math.round(s.height*t);(n.width!==r||n.height!==o)&&(n.width=r,n.height=o,e=!0)}e&&this.track&&this.initMap(this.track),this.lastGauge=this.lastMap=0}initMap(t){this.track=t;let{minX:e,maxX:n,minZ:s,maxZ:r}=t.bounds,o=this.map.width,a=o*.09,c=(o-a*2)/Math.max(n-e,r-s),l=(o-(n-e)*c)/2,h=(o-(r-s)*c)/2;this.mscale=o/220,this.tx=_=>l+(_-e)*c,this.tz=_=>h+(_-s)*c;let u=document.createElement("canvas");u.width=u.height=o;let f=u.getContext("2d");f.lineJoin="round";let d=()=>{f.beginPath(),t.pts.forEach((_,v)=>v?f.lineTo(this.tx(_.x),this.tz(_.z)):f.moveTo(this.tx(_.x),this.tz(_.z))),f.closePath()},g=this.mscale;f.strokeStyle=dl,f.lineWidth=15*g,d(),f.stroke(),f.strokeStyle="#ffffff",f.lineWidth=7*g,d(),f.stroke();let x=t.pts[0],m=this.tx(x.x),p=this.tz(x.z),y=3*g;for(let _=0;_<2;_++)for(let v=0;v<2;v++)f.fillStyle=(_+v)%2?"#111":"#fff",f.fillRect(m-y+_*y,p-y+v*y,y,y);this.mapBg=u,this.lastMap=0}label(t,e,n){let s=`${t}|${e}|${n?1:0}`,r=(this.labels??(this.labels=new Map)).get(s);if(r)return r;this.labels.size>80&&this.labels.clear();let o=document.createElement("canvas"),a=o.getContext("2d"),c=`800 ${e}px ${Z0}`;a.font=c;let l=a.measureText(t).width+e*.4;return o.width=Math.ceil(l+4),o.height=Math.ceil(e*1.6),a.font=c,a.textAlign="center",a.textBaseline="bottom",a.lineJoin="round",a.lineWidth=e*.32,a.strokeStyle=dl,a.strokeText(t,o.width/2,o.height-e*.25),a.fillStyle=n?$0:"#ffffff",a.fillText(t,o.width/2,o.height-e*.25),this.labels.set(s,r={c:o,w:l}),r}drawMap(t){let e=performance.now();if(e-this.lastMap<66)return;this.lastMap=e;let n=this.mctx,s=this.mscale;n.clearRect(0,0,this.map.width,this.map.height),n.drawImage(this.mapBg,0,0);for(let a of t){let c=this.tx(a.x),l=this.tz(a.z);a.me?(n.save(),n.translate(c,l),n.rotate(Math.PI-a.yaw),n.beginPath(),n.moveTo(0,-14*s),n.lineTo(10*s,10*s),n.lineTo(0,5*s),n.lineTo(-10*s,10*s),n.closePath(),n.fillStyle=$0,n.fill(),n.lineWidth=3*s,n.lineJoin="round",n.strokeStyle=dl,n.stroke(),n.restore()):(n.beginPath(),n.arc(c,l,7*s,0,Math.PI*2),n.fillStyle=a.color,n.fill(),n.lineWidth=2.5*s,n.strokeStyle=dl,n.stroke())}let r=Math.round(12*this.map.width/(this.mapCss||220));n.font=`800 ${r}px ${Z0}`,n.textAlign="center",n.textBaseline="bottom",n.lineJoin="round";let o=[];for(let a of[...t].sort((c,l)=>(l.me?1:0)-(c.me?1:0))){if(!a.name)continue;let c=a.name.length>11?a.name.slice(0,10)+"\u2026":a.name,l=this.map.width,h=this.map.height,u=this.label(c,r,a.me),f=u.w/2,d=this.tz(a.z)-(a.me?14:9)*s,g=Math.sqrt(Math.max(0,(h*.46)**2-f*f));d=Math.max(h/2-g+r,Math.min(h/2+g,d));let x=Math.max(Math.abs(d-h/2),Math.abs(d-r-h/2)),m=Math.sqrt(Math.max(0,(h/2)**2-x*x))*.92,p=Math.max(l/2-m+f,Math.min(l/2+m-f,this.tx(a.x))),y=_=>o.some(v=>Math.abs(v.x-p)<v.half+f&&Math.abs(v.z-_)<r*1.05);y(d)&&(d=Math.min(h/2+g,this.tz(a.z)+9*s+r),y(d))||(o.push({x:p,z:d,half:f}),n.drawImage(u.c,Math.round(p-u.c.width/2),Math.round(d-u.c.height+r*.25)))}}setStartLights(t,e){let n=this.lights??(this.lights=en("lights"));n.classList.toggle("hidden",t<0),n.classList.toggle("go",!!e),[...n.children].forEach((s,r)=>s.classList.toggle("on",!e&&r<t))}setDrift(t,e){let n=this.driftEl??(this.driftEl=en("drift"));n.classList.toggle("hidden",t<1),n.classList.toggle("ready",!!e),t>=1&&((this.driftPts??(this.driftPts=en("driftPts"))).textContent=`+${Math.round(t)}`)}setSpeed(t,e,n,s){let r=this.last,o=this.el,a=Math.round(t);r.sp!==a&&(o.speed.textContent=r.sp=a);let c=Math.round(e*100);r.n!==c&&(o.nitroFill.style.width=`${c}%`,o.nitroBtn&&o.nitroBtn.style.setProperty("--n",String(c/100)),r.n=c),r.boost!==n&&(o.nitroBar.classList.toggle("on",n),r.boost=n),r.lock!==!!s&&(o.nitroBar.classList.toggle("lock",!!s),o.nitroBtn&&o.nitroBtn.classList.toggle("lock",!!s),r.lock=!!s)}setRace(t,e,n,s,r,o){if(this.el.raceInfo.classList.toggle("hidden",!t),!t)return;let a=`${e}/${n}/${s}/${r}`;this.last.race!==a&&(this.last.race=a,this.el.posNum.textContent=e,this.el.posOf.textContent=`/${n}`,this.el.lapNum.textContent=s,this.el.lapTotal.textContent=r),this.el.timer.textContent=vs(o)}center(t,e=0,n=""){let s=this.el.center,r=s.textContent;s.textContent=t,s.className=n,s.classList.toggle("hidden",!t),t&&t!==r&&(s.style.animation="none",s.offsetWidth,s.style.animation=""),clearTimeout(this.centerTimer),t&&e&&(this.centerTimer=setTimeout(()=>s.classList.add("hidden"),e))}message(t,e=3500){let n=this.el.msg;n.textContent=t,n.classList.add("show"),clearTimeout(this.msgTimer),this.msgTimer=setTimeout(()=>n.classList.remove("show"),e)}helpHint(){let t=!localStorage.getItem("nr_hint");document.body.classList.toggle("hints",t),this.el.help.classList.toggle("hidden",!t),clearTimeout(this.helpTimer),this.helpTimer=setTimeout(()=>this.el.help.classList.add("hidden"),15e3)}hintsDone(){localStorage.setItem("nr_hint","1"),this.helpHint()}};var ml=class{constructor(){this.ctx=null,this.muted=localStorage.getItem("nr_mute")==="1",this.lastGear=1,this.lastThrottle=0,this.popCd=0,this.lastT=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.55;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=4,n.attack.value=.005,n.release.value=.2,this.slowLp=e.createBiquadFilter(),this.slowLp.type="lowpass",this.slowLp.frequency.value=2e4,this.master.connect(this.slowLp).connect(n).connect(e.destination),this.bus=e.createGain(),this.bus.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.4,2.6),this.verbSend=e.createGain(),this.verbSend.gain.value=.18,this.verbSend.connect(this.verb).connect(this.master);let s=e.sampleRate*2,r=e.createBuffer(1,s,e.sampleRate),o=r.getChannelData(0);for(let N=0;N<s;N++)o[N]=Math.random()*2-1;this.noiseBuf=r;let a=e.createBuffer(1,s,e.sampleRate),c=a.getChannelData(0),l=0;for(let N=0;N<s;N++)l=(l+.02*(Math.random()*2-1))/1.02,c[N]=l*3.5;this.brownBuf=a;let h=this.eng={};h.out=e.createGain(),h.out.gain.value=0,h.out.connect(this.bus),h.out.connect(this.verbSend),h.lp=e.createBiquadFilter(),h.lp.type="lowpass",h.lp.Q.value=.9,h.lp.frequency.value=600,h.drive=e.createWaveShaper(),h.drive.curve=this.satCurve(2.2),h.drive.oversample="2x",h.am=e.createGain(),h.am.gain.value=.75,h.mix=e.createGain(),h.mix.gain.value=.5,h.mix.connect(h.drive).connect(h.am).connect(h.lp).connect(h.out),h.o1=e.createOscillator(),h.o1.type="sawtooth",h.o2=e.createOscillator(),h.o2.type="sawtooth",h.o2.detune.value=9,h.sub=e.createOscillator(),h.sub.type="triangle";let u=e.createGain(),f=e.createGain(),d=e.createGain();u.gain.value=.55,f.gain.value=.25,d.gain.value=.7,h.o1.connect(u).connect(h.mix),h.o2.connect(f).connect(h.mix),h.sub.connect(d).connect(h.mix),h.lfo=e.createOscillator(),h.lfo.type="sine",h.lfoDepth=e.createGain(),h.lfoDepth.gain.value=.25,h.lfo.connect(h.lfoDepth).connect(h.am.gain),h.exh=this.noise(this.brownBuf),h.exhBp=e.createBiquadFilter(),h.exhBp.type="bandpass",h.exhBp.Q.value=1.2,h.exhG=e.createGain(),h.exhG.gain.value=0,h.exh.connect(h.exhBp).connect(h.exhG).connect(h.lp);for(let N of[h.o1,h.o2,h.sub,h.lfo])N.start();this.turbo=e.createOscillator(),this.turbo.type="sine",this.turboG=e.createGain(),this.turboG.gain.value=0,this.turbo.connect(this.turboG).connect(this.bus),this.turbo.start(),this.sq=e.createGain(),this.sq.gain.value=0,this.sq.connect(this.bus),this.sq.connect(this.verbSend);let g=this.noise(this.noiseBuf),x=e.createBiquadFilter();x.type="bandpass",x.frequency.value=1150,x.Q.value=10;let m=e.createGain();m.gain.value=1.6,g.connect(x).connect(m).connect(this.sq),this.sqTone=e.createOscillator(),this.sqTone.type="triangle",this.sqTone.frequency.value=950;let p=e.createOscillator();p.frequency.value=9;let y=e.createGain();y.gain.value=35,p.connect(y).connect(this.sqTone.frequency);let _=e.createGain();_.gain.value=.06,this.sqTone.connect(_).connect(this.sq),this.sqTone.start(),p.start();let v=this.noise(this.noiseBuf);this.windLp=e.createBiquadFilter(),this.windLp.type="lowpass",this.windLp.frequency.value=300,this.windG=e.createGain(),this.windG.gain.value=0,v.connect(this.windLp).connect(this.windG).connect(this.bus);let C=this.noise(this.brownBuf);this.roadLp=e.createBiquadFilter(),this.roadLp.type="lowpass",this.roadLp.frequency.value=160,this.roadG=e.createGain(),this.roadG.gain.value=0,C.connect(this.roadLp).connect(this.roadG).connect(this.bus);let S=this.noise(this.noiseBuf),E=e.createBiquadFilter();E.type="bandpass",E.frequency.value=700,E.Q.value=.8,this.gravG=e.createGain(),this.gravG.gain.value=0,S.connect(E).connect(this.gravG).connect(this.bus);let A=this.noise(this.brownBuf),M=e.createBiquadFilter();M.type="lowpass",M.frequency.value=220,this.curbGate=e.createGain(),this.curbGate.gain.value=.5,this.curbLfo=e.createOscillator(),this.curbLfo.type="square",this.curbLfo.frequency.value=10;let b=e.createGain();b.gain.value=.5,this.curbLfo.connect(b).connect(this.curbGate.gain),this.curbG=e.createGain(),this.curbG.gain.value=0,A.connect(M).connect(this.curbGate).connect(this.curbG).connect(this.bus),this.curbLfo.start();let L=this.noise(this.noiseBuf),D=e.createBiquadFilter();D.type="highpass",D.frequency.value=2600,this.nitG=e.createGain(),this.nitG.gain.value=0,L.connect(D).connect(this.nitG).connect(this.bus)}siren(t){if(!this.ctx)return;let e=this.ctx,n=e.currentTime;if(!this.sir){if(t<=0)return;let s=e.createOscillator();s.type="sawtooth",s.frequency.value=900;let r=e.createOscillator();r.type="triangle",r.frequency.value=.32;let o=e.createGain();o.gain.value=330,r.connect(o).connect(s.frequency);let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1100,a.Q.value=.8;let c=e.createGain();c.gain.value=0,s.connect(a).connect(c),c.connect(this.bus),c.connect(this.verbSend),s.start(),r.start(),this.sir={o:s,lfo:r,g:c}}this.sir.g.gain.setTargetAtTime(Math.max(0,t)*.07,n,.2)}slowmo(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.slowLp.frequency.cancelScheduledValues(e),this.slowLp.frequency.setTargetAtTime(t?520:2e4,e,t?.12:.3),t&&this.burst(.8)}noise(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*1.5),e}satCurve(t){let n=new Float32Array(1024);for(let s=0;s<1024;s++){let r=s/1023*2-1;n[s]=Math.tanh(t*r)/Math.tanh(t)}return n}impulse(t,e){let n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(2,s,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let c=0;c<s;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/s,e)}return r}update(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=Math.min(.1,Math.max(0,e-this.lastT));this.lastT=e;let s=t.speed>.6,r=s?(t.rpm-.25)/.75:0,o=s?1200+r*6300:850+t.throttle*1800,a=o/30,c=t.throttle,l=.035,h=this.eng;h.o1.frequency.setTargetAtTime(a,e,l),h.o2.frequency.setTargetAtTime(a*2,e,l),h.sub.frequency.setTargetAtTime(a*.5,e,l),h.lfo.frequency.setTargetAtTime(a*.5,e,l),h.lfoDepth.gain.setTargetAtTime(.32-r*.18,e,.1),h.exhBp.frequency.setTargetAtTime(a*3,e,l),h.exhG.gain.setTargetAtTime(.25+c*.55,e,.06),h.lp.frequency.setTargetAtTime(180+o*.16+c*(600+r*1600),e,.06),h.mix.gain.setTargetAtTime(.35+c*.45,e,.05);let u=.13+c*.1+r*.05;t.gear>this.lastGear&&c>.5&&t.speed>8&&(h.out.gain.cancelScheduledValues(e),h.out.gain.setValueAtTime(h.out.gain.value,e),h.out.gain.linearRampToValueAtTime(u*.3,e+.05),h.out.gain.linearRampToValueAtTime(u,e+.16),this.hiss(.22,.35),this.shiftUntil=e+.16),this.lastGear=t.gear,this.shiftUntil>e||h.out.gain.setTargetAtTime(u,e,.05),this.popCd-=n,c<.5&&r>.45&&this.popCd<=0&&Math.random()<n*9&&(this.pop(.25+Math.random()*.35),this.popCd=.06+Math.random()*.12),this.lastThrottle>.5&&c<.5&&r>.6&&(this.popCd=.05),this.lastThrottle=c,this.turbo.frequency.setTargetAtTime(1800+r*2600,e,.15),this.turboG.gain.setTargetAtTime(c*r*r*.012,e,.25);let f=t.skid||0;this.sq.gain.setTargetAtTime(f*.22,e,f>.05?.04:.09),this.sqTone.frequency.setTargetAtTime(820+f*260+(t.speed||0)*2,e,.1);let d=Math.min(1,t.speed/80);this.windLp.frequency.setTargetAtTime(300+d*1300,e,.2),this.windG.gain.setTargetAtTime(d*d*.12,e,.2),this.roadLp.frequency.setTargetAtTime(110+d*220,e,.2),this.roadG.gain.setTargetAtTime(Math.min(1,t.speed/25)*(t.offroad?.45:.16),e,.12),this.gravG.gain.setTargetAtTime(t.offroad?Math.min(1,t.speed/20)*.1:0,e,.08),this.curbLfo.frequency.setTargetAtTime(Math.max(2,t.speed/2),e,.05),this.curbG.gain.setTargetAtTime(t.curb?.55:0,e,.03),this.nitG.gain.setTargetAtTime(t.boost?.05:0,e,t.boost?.05:.15)}pop(t){let e=this.ctx,n=e.currentTime,s=e.createBufferSource();s.buffer=this.noiseBuf;let r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=180+Math.random()*260,r.Q.value=1.5;let o=e.createGain();o.gain.setValueAtTime(t*1.4,n),o.gain.exponentialRampToValueAtTime(.001,n+.07),s.connect(r).connect(o),o.connect(this.bus),o.connect(this.verbSend),s.start(n,Math.random()*1.5),s.stop(n+.08)}hiss(t,e){let n=this.ctx,s=n.currentTime,r=n.createBufferSource();r.buffer=this.noiseBuf;let o=n.createBiquadFilter();o.type="bandpass",o.Q.value=2,o.frequency.setValueAtTime(4200,s),o.frequency.exponentialRampToValueAtTime(1600,s+e);let a=n.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(t*.25,s+.02),a.gain.exponentialRampToValueAtTime(.001,s+e),r.connect(o).connect(a).connect(this.bus),r.start(s,Math.random()*1.5),r.stop(s+e)}beep(t=440,e=.18){if(!this.ctx)return;let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.value=t,r.type="sine",r.frequency.value=t*2;let a=this.ctx.createGain();a.gain.value=.25,o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.22,n+.01),o.gain.setValueAtTime(.22,n+e*.7),o.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(o),r.connect(a).connect(o),o.connect(this.bus),o.connect(this.verbSend),s.start(n),r.start(n),s.stop(n+e),r.stop(n+e)}burst(t,e="crash"){if(!this.ctx)return;let n=this.ctx,s=n.currentTime,r=Math.min(1,Math.max(.05,t));if(e!=="crash"){this.hiss(.9,.5);return}let o=n.createOscillator();o.type="sine",o.frequency.setValueAtTime(110+r*40,s),o.frequency.exponentialRampToValueAtTime(38,s+.25);let a=n.createGain();a.gain.setValueAtTime(.9*r,s),a.gain.exponentialRampToValueAtTime(.001,s+.3),o.connect(a).connect(this.bus),o.start(s),o.stop(s+.32);let c=n.createBufferSource();c.buffer=this.noiseBuf;let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=900+r*1500;let h=n.createGain();h.gain.setValueAtTime(.7*r,s),h.gain.exponentialRampToValueAtTime(.001,s+.18),c.connect(l).connect(h).connect(this.bus),c.start(s,Math.random()*1.5),c.stop(s+.2);let u=n.createBufferSource();u.buffer=this.noiseBuf;let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=2200+Math.random()*1400,f.Q.value=14;let d=n.createGain();d.gain.setValueAtTime(1.4*r,s),d.gain.exponentialRampToValueAtTime(.001,s+.45),u.connect(f).connect(d),d.connect(this.bus),d.connect(this.verbSend),u.start(s,Math.random()*1.5),u.stop(s+.5)}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of[this.eng.out.gain,this.sq.gain,this.windG.gain,this.roadG.gain,this.gravG.gain,this.curbG.gain,this.nitG.gain,this.turboG.gain])e.setTargetAtTime(0,t,.1);this.siren(0)}toggleMute(){return this.muted=!this.muted,localStorage.setItem("nr_mute",this.muted?"1":"0"),this.master&&(this.master.gain.value=this.muted?0:.55),this.muted}};var na=new Et().makeScale(0,0,0),gl=class{constructor(t,e=1200){let n=new Rn(.3,.72).rotateX(-Math.PI/2),s=new Ae({color:2369068,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.mesh=new _n(n,s,e),this.mesh.instanceMatrix.setUsage(zs),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.count=0,this.max=e,this.next=0,this.m=new Et,this.q=new Pe,this.p=new P,this.s=new P(1,1,1),this.up=new P(0,1,0),t.add(this.mesh)}add(t,e,n,s){this.m.compose(this.p.set(t,e+.03,n),this.q.setFromAxisAngle(this.up,s),this.s),this.mesh.setMatrixAt(this.next,this.m),this.next=(this.next+1)%this.max,this.mesh.count=Math.max(this.mesh.count,this.next),this.mesh.instanceMatrix.needsUpdate=!0}clear(){this.mesh.count=this.next=0}},xl=class{constructor(t,e=60){this.mesh=new _n(new An(.06,.06,.34),new Ae({color:16763194}),e),this.mesh.instanceMatrix.setUsage(zs),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.parts=Array.from({length:e},()=>({p:new P,v:new P,life:1,max:1})),this.next=0,this.m=new Et,this.q=new Pe,this.s=new P,this.fwd=new P(0,0,1),this.dir=new P,t.add(this.mesh)}emit(t,e,n,s,r,o=6){for(let a=0;a<o;a++){let c=this.parts[this.next++%this.parts.length];c.p.set(t,e+.5,n),c.v.set(s*.4+(Math.random()-.5)*8,2+Math.random()*5,r*.4+(Math.random()-.5)*8),c.life=0,c.max=.3+Math.random()*.4}this.mesh.visible=!0}update(t){if(!this.mesh.visible)return;let e=!1;for(let n=0;n<this.parts.length;n++){let s=this.parts[n];if(s.life+=t,s.life<s.max){e=!0,s.v.y-=18*t,s.p.addScaledVector(s.v,t),this.q.setFromUnitVectors(this.fwd,this.dir.copy(s.v).normalize());let r=1-s.life/s.max;this.mesh.setMatrixAt(n,this.m.compose(s.p,this.q,this.s.set(r,r,r)))}else this.mesh.setMatrixAt(n,na)}this.mesh.visible=e,this.mesh.instanceMatrix.needsUpdate=!0}},_l=class{constructor(t,e=40){let n=new Vo(1,1);this.fade=new Di(new Float32Array(e),1),this.fade.setUsage(zs),n.setAttribute("aFade",this.fade);let s=new ai({flatShading:!0,transparent:!0,opacity:.62,depthWrite:!1,emissive:16777215,emissiveIntensity:.34});s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float aFade;
varying float vFade;
varying vec3 vRound;
varying vec3 vEye;`).replace("#include <project_vertex>",`#include <project_vertex>
vFade = aFade;
vRound = normalize((modelViewMatrix * instanceMatrix * vec4(position, 0.0)).xyz);
vEye = -mvPosition.xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFade;
varying vec3 vRound;
varying vec3 vEye;`).replace("#include <opaque_fragment>",`float soft = max(dot(normalize(vRound), normalize(vEye)), 0.0);
diffuseColor.a *= vFade * soft * soft;
#include <opaque_fragment>`)},this.mesh=new _n(n,s,e),this.mesh.instanceMatrix.setUsage(zs),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.parts=Array.from({length:e},(r,o)=>({p:new P,v:new P,life:9,max:1,size:1,q:new Pe().setFromEuler(new Qe(o*1.7,o*2.3,o))})),this.col=new pt;for(let r=0;r<e;r++)this.mesh.setColorAt(r,this.col.set(16777215)),this.mesh.setMatrixAt(r,na);this.next=0,this.skip=0,this.every=2,this.m=new Et,this.s=new P,t.add(this.mesh)}emit(t,e,n,s,r,o=16777215){if(this.skip++%this.every)return;let a=this.next++%this.parts.length,c=this.parts[a];c.p.set(t+(Math.random()-.5)*.5,e+.35,n+(Math.random()-.5)*.5),c.v.set(s*.12+(Math.random()-.5)*2,.9+Math.random()*1.1,r*.12+(Math.random()-.5)*2),c.life=0,c.max=.9+Math.random()*.5,c.size=.75+Math.random()*.55,this.mesh.setColorAt(a,this.col.set(o)),this.mesh.instanceColor.needsUpdate=!0,this.mesh.visible=!0}clear(){for(let t of this.parts)t.life=9;this.mesh.visible=!1}update(t){if(!this.mesh.visible)return;let e=!1,n=Math.exp(-t*1.8);for(let s=0;s<this.parts.length;s++){let r=this.parts[s];if(r.life+=t,r.life>=r.max){this.mesh.setMatrixAt(s,na);continue}e=!0,r.p.addScaledVector(r.v,t),r.v.multiplyScalar(n);let o=r.life/r.max,a=r.size*(.4+o*1.5);this.fade.array[s]=Math.min(1,o*8)*(1-o),this.mesh.setMatrixAt(s,this.m.compose(r.p,r.q,this.s.set(a,a*.85,a)))}this.mesh.visible=e,this.fade.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0}},yl=class{constructor(t,e=22){let n=new An(.02,.02,1);this.mat=new Ae({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.mesh=new _n(n,this.mat,e),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=8,this.parts=Array.from({length:e},(s,r)=>({a:r/e*6.283+Math.random()*.2,r:3.6+Math.random()*3,z:-Math.random()*34,len:1.5+Math.random()*3})),this.m=new Et,t.add(this.mesh)}update(t,e,n){let s=Math.min(1,Math.max(0,(e-34)/26))*.4+(n?.3:0);if(this.mat.opacity+=(s-this.mat.opacity)*Math.min(1,t*4),this.mesh.visible=this.mat.opacity>.02,!!this.mesh.visible){for(let r=0;r<this.parts.length;r++){let o=this.parts[r];o.z+=(e*.9+12)*t,o.z>-2&&(o.z-=34),this.m.makeScale(1,1,o.len).setPosition(Math.cos(o.a)*o.r,Math.sin(o.a)*o.r*.62,o.z),this.mesh.setMatrixAt(r,this.m)}this.mesh.instanceMatrix.needsUpdate=!0}}},vl=class{constructor(){this.k=0,this.size=new Ct,this.tex=null,this.mat=new mn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{map:{value:null},k:{value:0},c:{value:new Ct(.5,.5)}},vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D map; uniform float k; uniform vec2 c; varying vec2 u;
        void main() {
          vec2 d = u - c;
          float edge = smoothstep(0.2, 0.62, length(d * vec2(1.0, 0.85)));
          float a = edge * min(1.0, k * 2.5);
          if (a < 0.01) discard;
          // \u0441\u0434\u0432\u0438\u0433 \u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u0441\u0447\u0451\u0442\u0430 \u043E\u0442 \u0442\u043E\u0447\u043A\u0438 \u043A \u0442\u043E\u0447\u043A\u0435 \u0443\u0431\u0438\u0440\u0430\u0435\u0442 \xAB\u043F\u043E\u043B\u043E\u0441\u044B\xBB \u043C\u0435\u0436\u0434\u0443 \u043A\u043E\u043F\u0438\u044F\u043C\u0438
          float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec3 s = vec3(0.0);
          for (int i = 0; i < 8; i++) s += texture2D(map, u - d * (float(i) + n) / 8.0 * 0.2 * k * edge).rgb;
          gl_FragColor = vec4(s / 8.0, a);
        }`});let t=new $t(new Rn(2,2),this.mat);t.frustumCulled=!1,this.scene=new Hr,this.scene.add(t),this.cam=new Br}render(t,e,n){if(this.k+=(n-this.k)*Math.min(1,e*5),this.k<.03)return;t.getDrawingBufferSize(this.size),(!this.tex||this.tex.image.width!==this.size.x||this.tex.image.height!==this.size.y)&&(this.tex&&this.tex.dispose(),this.tex=new Ec(this.size.x,this.size.y),this.tex.minFilter=this.tex.magFilter=Be,this.mat.uniforms.map.value=this.tex),t.copyFramebufferToTexture(this.tex),this.mat.uniforms.k.value=this.k;let s=t.autoClear;t.autoClear=!1,t.render(this.scene,this.cam),t.autoClear=s}},Ml=class{constructor(t,e=16){let n=document.createElement("canvas");n.width=64,n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(0,0,0,.7)"),r.addColorStop(.55,"rgba(0,0,0,.35)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.setTransform(1,0,0,2,0,0),s.fillStyle=r,s.fillRect(0,0,64,64);let o=new Rn(2.9,5.6).rotateX(-Math.PI/2);this.mesh=new _n(o,new Ae({map:new Ni(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1712448}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.count=0,this.m=new Et,this.q=new Pe,this.up=new P(0,1,0),this.p=new P,this.s=new P(1,1,1),t.add(this.mesh)}update(t){let e=0;for(let n of t){if(e>=this.mesh.instanceMatrix.count)break;this.mesh.setMatrixAt(e++,this.m.compose(this.p.set(n.x,n.y+.04,n.z),this.q.setFromAxisAngle(this.up,n.yaw),this.s))}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}},bl=class{constructor(t,e=70){this.mesh=new _n(new Rn(.07,.11),new Ae({side:ke,fog:!1,depthTest:!1}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.visible=!1;let n=[16762394,16777215,14886446,2385120,3123279,1226173],s=new pt;this.parts=Array.from({length:e},(r,o)=>(this.mesh.setColorAt(o,s.set(n[o%n.length])),{p:new P,v:new P,a:0,w:0})),this.t=9,this.m=new Et,this.q=new Pe,this.e=new Qe,this.s=new P(1,1,1),t.add(this.mesh)}burst(){this.t=0,this.mesh.visible=!0;for(let t of this.parts)t.p.set((Math.random()-.5)*3.2,1.2+Math.random()*1.4,-2.2-Math.random()*1.5),t.v.set((Math.random()-.5)*1.2,-.4-Math.random()*.8,0),t.a=Math.random()*6,t.w=4+Math.random()*8}update(t){if(this.mesh.visible){if(this.t+=t,this.t>3.5)return this.mesh.visible=!1;this.parts.forEach((e,n)=>{e.p.addScaledVector(e.v,t),e.p.x+=Math.sin(this.t*3+n)*t*.3,e.a+=e.w*t,this.mesh.setMatrixAt(n,this.m.compose(e.p,this.q.setFromEuler(this.e.set(e.a,e.a*.7,0)),this.s))}),this.mesh.instanceMatrix.needsUpdate=!0}}},wl=class{constructor(t,e=20){this.scene=t,this.max=e,this.list=[],this.m=new Et,this.q=new Pe,this.one=new P(1,1,1)}add(t,e,n,s){this.list.length>=this.max&&this.drop(0);let r=new $t(t.geo,t.mat);r.matrixAutoUpdate=!1,r.frustumCulled=!1,this.scene.add(r);let o=new P(...t.at).applyMatrix4(e),a=new Pe().setFromRotationMatrix(e),c=t.r>.2?14:8;this.list.push({mesh:r,p:o,rot:a,v:n,c:t.c,r:t.r,w:new P((Math.random()-.5)*c,(Math.random()-.5)*c,(Math.random()-.5)*c),life:0,ground:s})}drop(t){this.scene.remove(this.list[t].mesh),this.list.splice(t,1)}clear(){for(;this.list.length;)this.drop(0)}update(t){for(let e=this.list.length-1;e>=0;e--){let n=this.list[e];if((n.life+=t)>5){this.drop(e);continue}n.v.y-=20*t,n.p.addScaledVector(n.v,t);let s=n.ground(n.p.x,n.p.z)+n.r;if(n.p.y<s){n.p.y=s,n.v.y=n.v.y<-1.5?-n.v.y*.45:0;let a=Math.exp(-t*(n.r>.2?.9:5));n.v.x*=a,n.v.z*=a,n.w.multiplyScalar(n.r>.2?.97:.85)}let r=n.w.length()*t;r>1e-5&&n.rot.premultiply(this.q.setFromAxisAngle(this.m0?this.m0.copy(n.w).normalize():this.m0=n.w.clone().normalize(),r));let o=n.life>4.4?Math.max(.01,(5-n.life)/.6):1;n.mesh.matrix.compose(n.p,n.rot,this.one.setScalar(o)).multiply(this.m.makeTranslation(-n.c[0],-n.c[1],-n.c[2])),n.mesh.matrixWorldNeedsUpdate=!0}}},Sl=class{constructor(t,e=64){let n=new Vo(1,0),s=[];for(let r=0;r<20;r++){let o=.72+r*7%10*.036;for(let a=0;a<3;a++)s.push(o,o*(.9+o*.1),o)}n.setAttribute("color",new Zt(s,3)),this.mesh=new _n(n,new Ae({vertexColors:!0}),e),this.mesh.instanceMatrix.setUsage(zs),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.parts=Array.from({length:e},(r,o)=>({p:new P,v:new P,life:9,max:1,size:1,q:new Pe().setFromEuler(new Qe(o,o*2,o*3))})),this.c=new pt;for(let r=0;r<e;r++)this.mesh.setColorAt(r,this.c),this.mesh.setMatrixAt(r,na);this.next=0,this.m=new Et,this.s=new P,this.ramp=[16774856,16762170,16742940,12070938,3814454].map(r=>new pt(r)),t.add(this.mesh)}emit(t,e,n,s,r,o,a=1){for(let c=0;c<o;c++){let l=this.parts[this.next++%this.parts.length],h=Math.random()*6.283,u=(2+Math.random()*9)*a;l.p.set(t,e+.5,n),l.v.set(s+Math.cos(h)*u,(1+Math.random()*9)*a,r+Math.sin(h)*u),l.life=-Math.random()*.08,l.max=(.5+Math.random()*.9)*(.5+a*.5),l.size=(.25+Math.random()*.5)*a}this.mesh.visible=!0}update(t){if(!this.mesh.visible)return;let e=!1,n=Math.exp(-t*3);for(let s=0;s<this.parts.length;s++){let r=this.parts[s];if(r.life+=t,r.life>=r.max){this.mesh.setMatrixAt(s,na);continue}e=!0;let o=Math.max(0,r.life/r.max),a=o*3.99,c=Math.floor(a),l=r.size*Math.sin(Math.min(1,o*1.15+.15)*Math.PI)*1.5;r.p.addScaledVector(r.v,t),r.v.multiplyScalar(n),this.mesh.setColorAt(s,this.c.copy(this.ramp[c]).lerp(this.ramp[c+1],a-c)),this.mesh.setMatrixAt(s,this.m.compose(r.p,r.q,this.s.setScalar(Math.max(.01,l))))}this.mesh.visible=e,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}},Tl=class{constructor(t,e=520,n=46){this.box=n;let s=new Float32Array(e*3);for(let r=0;r<s.length;r++)s[r]=Math.random()*n;this.seed=s.slice(),this.geo=new ye,this.geo.setAttribute("position",new Te(s,3).setUsage(zs)),this.mat=new Bs({color:16777215,size:.3,transparent:!0,opacity:.9,depthWrite:!1}),this.pts=new Wr(this.geo,this.mat),this.pts.frustumCulled=!1,this.pts.visible=!1,this.t=0,t.add(this.pts)}set(t){this.cfg=t,this.pts.visible=!!t,t&&(this.mat.color.set(t.color),this.mat.size=t.size)}update(t,e,n){if(!this.cfg)return;this.t+=t;let{seed:s,box:r,t:o}=this,a=this.geo.attributes.position,c=r/2,l=this.cfg,h=n?200:s.length/3,u=(f,d)=>d+((f-d+c)%r+r)%r-c;this.geo.setDrawRange(0,h);for(let f=0;f<h;f++){let d=f*3,g=Math.sin(o*.9+f)*l.drift*.4;a.array[d]=u(s[d]+o*l.drift+g,e.x),a.array[d+1]=u(s[d+1]-o*l.fall*(.7+f%7*.1),e.y),a.array[d+2]=u(s[d+2]+g,e.z)}a.needsUpdate=!0}};var ad=1/120,cd=150,K0=180,Zs=(i,t,e)=>Math.max(t,Math.min(e,i)),j0=i=>Math.atan2(Math.sin(i),Math.cos(i)),so=i=>document.getElementById(i),El=class{constructor({scene:t,track:e,hud:n,engine:s,smoke:r,skids:o,onHit:a,onRestart:c}){Object.assign(this,{scene:t,track:e,hud:n,engine:s,smoke:r,skids:o,onHit:a,onRestart:c}),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el={box:so("chaseHud"),role:so("chRole"),time:so("chTime"),dist:so("chDist"),meter:so("chMeter"),meterBox:so("chMeterBox")}}start(t,e,n){this.stop();let{track:s}=this;Object.assign(this,{role:t,active:!0,state:"go",t:0,meter:0,result:null,stuck:0,rev:0,side:0,blockT:0,slowT:0,endT:0,timeScale:1,cine:null,lockPlayer:!1,acc:0,smokeAcc:0,skidAcc:0,weave:Math.random()*10,mistakeT:void 0,impact:0,hitCd:0,lastInp:{},lowT:0,shown:!1,hinted:!1});let r=s.N,o=e.proj?e.proj.i:s.project(e.pos.x,e.pos.z).i,a=t==="runner"?-Math.round(75/s.seg):Math.round(45/s.seg),c=((o+a)%r+r)%r,l=s.tan[c];this.phys=new no,this.phys.reset(s.at(c,t==="runner"?3.5:-3.5,0),Math.atan2(l.x,l.z)),this.phys.proj=s.project(this.phys.pos.x,this.phys.pos.z);let h=["black","white","red","blue","green","orange"];this.car=$s(t==="runner"?"#2a5bff":"#ff2a4d",n,{plate:jo(),flag:"wave",paint:h[Math.floor(Math.random()*h.length)]}),this.car.group.add(ll(t==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446",t==="runner"?"#2a5bff":"#ff2a4d")),this.scene.add(this.car.group),this.place();let u=this.el;u.box.classList.remove("hidden"),u.box.classList.toggle("cop",t==="cop"),u.role.textContent=t==="runner"?"\u0422\u044B \u0443\u0431\u0435\u0433\u0430\u0435\u0448\u044C":"\u0422\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u044F",u.meterBox.classList.toggle("hidden",t!=="cop"),this.hud.center(t==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430 \u0445\u0432\u043E\u0441\u0442\u0435! \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C ${Math.round(cd/60*10)/10} \u043C\u0438\u043D \u2014 \u043D\u0435 \u0434\u0430\u0439 \u0441\u0435\u0431\u044F \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C`:"\u0414\u043E\u0433\u043E\u043D\u0438 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0440\u044F\u0434\u043E\u043C, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",5e3)}startOnline(t,e,n){this.stop(),Object.assign(this,{role:t,online:!0,active:!0,state:"go",t:0,meter:0,result:null,timeScale:1,cine:null,lockPlayer:!1,shown:!1,hinted:!1,endT:0,slowT:0,startAt:e,limit:n/1e3,oppPos:new P,caughtCd:0});let s=this.el;s.box.classList.remove("hidden"),s.box.classList.toggle("cop",t==="cop"),s.role.textContent=t==="runner"?"\u0422\u044B \u0443\u0431\u0435\u0433\u0430\u0435\u0448\u044C":"\u0422\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u044F",s.meterBox.classList.remove("hidden"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0441\u0442\u0430\u0440\u0442\u0443\u0435\u0442 \u043F\u043E\u0437\u0430\u0434\u0438 \u0442\u0435\u0431\u044F. \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C ${Math.round(this.limit/60*10)/10} \u043C\u0438\u043D \u0438 \u043D\u0435 \u0434\u0430\u0439 \u043F\u0440\u0438\u0436\u0430\u0442\u044C \u0441\u0435\u0431\u044F!`:"\u0414\u043E\u0433\u043E\u043D\u0438 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",6e3)}updateOnline(t,e){let n=t*this.timeScale,s=this.now();this.state==="go"&&s>=this.startAt&&(this.state="run",this.hud.center(this.role==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small")),this.state!=="done"&&(this.t=Math.max(0,(s-this.startAt)/1e3));let r=this.getOpp?this.getOpp():null,o=1/0;if(r&&(this.oppPos.set(r.x,r.y,r.z),o=Math.hypot(e.pos.x-r.x,e.pos.z-r.z)),this.state==="run")if(this.role==="runner"){let a=Math.hypot(e.vx,e.vz);o<10?this.meter=Math.min(1,this.meter+n/(a<10?1.4:3)):this.meter=Math.max(0,this.meter-n/4),this.caughtCd-=n,this.meter>=1&&this.caughtCd<=0&&(this.caughtCd=1,this.onCaught())}else this.meter=r&&r.m||0;this.engine.siren(this.role==="cop"?.45:r&&this.state!=="done"?Zs(1.1-o/260,.12,1):0),this.state==="done"&&this.finishLogic(t,n,e,o),this.updateHud(o)}endOnline(t){!this.online||this.state==="done"||(this.state="done",this.result=t,this.lockPlayer=!0,this.endT=0,this.shown=!1,t==="caught"||t==="arrested"?(this.slowT=0,this.cine={a:Math.random()*Math.PI*2,pos:new P},this.engine.slowmo(!0)):(this.slowT=99,this.hud.center(t==="escaped"?"\u0423\u0414\u0410\u041B\u041E\u0421\u042C \u0423\u0419\u0422\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small")))}stop(){this.online=!1,this.car&&(this.scene.remove(this.car.group),Ys(this.car.group,this.car),this.car=null),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el.box.classList.add("hidden"),this.engine.siren(0),this.engine.slowmo(!1)}gapAlong(t,e){let n=this.track.length,s=(t.proj.i-e.proj.i)*this.track.seg;return s-=Math.round(s/n)*n,s}aim(t,e,n){let s=this.phys,r=this.track,o=r.N,a=s.proj,c=Math.max(0,s.fwd),l=Math.round((7+c*.42)/r.seg);r.splitAhead(a.i)&&(t=(Math.sign(a.off)||1)*Math.max(3.8,Math.abs(t)));let h=r.at((a.i+l)%o,Zs(t,-6.2,6.2)),u=j0(Math.atan2(h.x-s.pos.x,h.z-s.pos.z)-s.yaw),f=0,d=Math.round((18+c*1.7)/r.seg);for(let m=0;m<d;m+=3)f=Math.max(f,Math.abs(r.curv[(a.i+m)%o]));let g=Math.min(85,Qr(f,r.grip)*.93*e),x={steer:Zs(u*2.6,-1,1)};return Math.abs(u)>1.6&&c>8?x.down=!0:c<g?x.up=!0:c>g+2.5&&(x.down=!0),x.nitro=n&&x.up&&Math.abs(u)<.25,this.ang=u,x}update(t,e){if(!this.active)return;if(this.online)return this.updateOnline(t,e);let n=t*this.timeScale,s=this.phys;if(this.t+=n,this.hitCd-=n,!e.proj)return;let r=Math.hypot(e.pos.x-s.pos.x,e.pos.z-s.pos.z),o=Math.hypot(e.vx,e.vz),a;this.role==="runner"?a=this.copBrain(n,e,r,o):a=this.runnerBrain(n,e,r);let c=["pursue","overtake","flee"].includes(this.state);c&&Math.abs(s.fwd)<2&&a.up?this.stuck+=n:this.rev<=0&&(this.stuck=0),this.stuck>1.2&&this.rev<=0&&(this.rev=1.1),this.rev>0&&(this.rev-=n,a={down:!0,steer:-Math.sign(this.ang||1)},this.rev<=0&&(this.stuck=0)),this.lowT=c&&Math.abs(s.fwd)<3?this.lowT+n:0,this.lowT>6&&r>90&&!this.inView(e)&&(this.respawnBot(),this.lowT=0),this.acc+=n;let l=0;for(;this.acc>=ad&&l<30;)s.update(ad,a,this.track),this.acc-=ad,l++;l===30&&(this.acc=0),this.lastInp=a,this.collide(e),this.place(n,a),this.effects(n,a);let h=this.role==="runner"?this.state!=="done"||this.result==="caught":!0;this.engine.siren(this.role==="cop"?.45:h?Zs(1.1-r/260,.12,1):0),this.finishLogic(t,n,e,r),this.updateHud(r)}copBrain(t,e,n,s){let r=this.phys,o=this.gapAlong(e,r);switch(this.state){case"go":return this.t>2.5&&(this.state="pursue",this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0435\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435!",2e3)),{handbrake:!0};case"pursue":{let a=this.aim(e.proj.off*.8,1.04,o>30);return o>30&&(r.nitro=1),o<22&&o>-6&&(this.state="overtake",this.side=e.proj.off>0?-1:1),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"overtake":{r.nitro=Math.max(r.nitro,.5);let a=this.aim(e.proj.off+this.side*4.6,1.12,!0);return o<-9&&r.fwd>12&&(this.state="block",this.blockT=0,this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0434\u043E\u0440\u043E\u0433\u0443!",1600)),o>50&&(this.state="pursue"),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"block":{this.blockT+=t;let a=r.proj.t,c=Math.abs(j0(r.yaw-Math.atan2(a.x,a.z))),l;return this.blockT<1.1&&c<1.25?l={handbrake:!0,steer:this.side,up:this.blockT<.2}:l={down:!0,handbrake:!0,steer:0},n<8&&s<9&&this.arrest(),this.blockT>2&&n<22&&s<2.5&&this.arrest(),(o>14&&this.blockT>1.2||this.blockT>8)&&(this.state="pursue",this.hud.message("\u0423\u0448\u043B\u0438 \u043E\u0442 \u043A\u043E\u0440\u0434\u043E\u043D\u0430! \u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0440\u0430\u0437\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F",1600)),l}default:return{down:!0,handbrake:!0}}}nearArrest(t,e,n){e<7&&n<6?this.meter+=t/1.2:this.meter=Math.max(0,this.meter-t),this.meter>=1&&this.arrest()}runnerBrain(t,e,n){let s=this.phys,r=this.gapAlong(s,e);if(this.state==="go"&&(this.state="flee"),this.state!=="flee")return{down:!0,handbrake:Math.abs(s.fwd)>3};let o=r>150?.68:r>90?.8:r>30?.9:.86;this.mistakeT=(this.mistakeT??12+Math.random()*10)-t,this.mistakeT<0&&(o*=.45,this.mistakeT<-1.3&&(this.mistakeT=12+Math.random()*12));let a=Math.sin(this.t*.33+this.weave)*4.2,c=this.aim(a,o,r<45);return n<11?this.meter+=t/2.6:this.meter=Math.max(0,this.meter-t/6),this.meter>=1&&this.arrest(),c}inView(t){let e=this.phys,n=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z,r=Math.hypot(n,s)||1;return(n*Math.sin(t.yaw)+s*Math.cos(t.yaw))/r>.34&&r<220}respawnBot(){let t=this.phys,e=this.track,n=t.proj.i,s=e.tan[n];t.reset(e.at(n,0,0),Math.atan2(s.x,s.z)),t.proj=e.project(t.pos.x,t.pos.z),this.stuck=0,this.rev=0}collide(t){let e=this.phys,n=0,s=Xc({x:t.pos.x,z:t.pos.z,yaw:t.yaw},{x:e.pos.x,z:e.pos.z,yaw:e.yaw});if(s){let{nx:r,nz:o}=s,a=s.depth/2;t.pos.x+=r*a,t.pos.z+=o*a,e.pos.x-=r*a,e.pos.z-=o*a;let c=(t.vx-e.vx)*r+(t.vz-e.vz)*o;if(c<0){let l=-1.3*c/2;t.vx+=r*l,t.vz+=o*l,e.vx-=r*l,e.vz-=o*l,n=-c}}n>3&&this.hitCd<=0&&(this.hitCd=.35,this.onHit(n),this.state==="block"&&n>3&&this.arrest(),this.role==="cop"&&this.state==="flee"&&(this.meter+=Math.min(.35,n/25)))}place(t=0,e={}){let n=this.phys,s=this.car;s.group.position.copy(n.pos),s.group.rotation.set(n.pitch,n.yaw,0,"YXZ");let r=Zs(n.lat*.012+n.steer*Math.abs(n.fwd)*.0018,-.09,.09);s.body.rotation.z+=(r-s.body.rotation.z)*Math.min(1,t*6),io(s,t,n.fwd,n.steer*.45,n.boosting,n.braking||e.handbrake&&Math.abs(n.fwd)<2)}effects(t,e){let n=this.phys;if(!(n.drifting||e.handbrake&&Math.abs(n.fwd)>6)){this.smokeAcc=0,this.skidAcc=0;return}let r=Math.sin(n.yaw),o=Math.cos(n.yaw),a=Math.cos(n.yaw),c=-Math.sin(n.yaw);for(this.smokeAcc+=t*30;this.smokeAcc>=1;){this.smokeAcc-=1;for(let h of[-1,1])this.smoke.emit(n.pos.x-r*1.4+a*h*.9,n.pos.y,n.pos.z-o*1.4+c*h*.9,n.vx,n.vz)}this.skidAcc+=Math.hypot(n.vx,n.vz)*t;let l=Math.atan2(n.vx,n.vz);for(;this.skidAcc>=.5;){this.skidAcc-=.5;for(let h of[-1,1])this.skids.add(n.pos.x-r*1.45+a*h*.8,n.pos.y,n.pos.z-o*1.45+c*h*.8,l)}}arrest(){this.state!=="done"&&(this.state="done",this.result=this.role==="runner"?"caught":"arrested",this.slowT=0,this.endT=0,this.lockPlayer=!0,this.cine={a:Math.random()*Math.PI*2,pos:new P},this.engine.slowmo(!0))}finishLogic(t,e,n,s){if(this.state!=="done"){let r=this.role==="runner"?cd:K0;this.t>=r&&(this.state="done",this.result=this.role==="runner"?"escaped":"lost",this.lockPlayer=!0,this.endT=0,this.slowT=99,this.hud.center(this.role==="runner"?"\u041F\u041E\u0411\u0415\u0413 \u0423\u0414\u0410\u041B\u0421\u042F: \u0423\u0414\u0410\u041B\u041E\u0421\u042C \u0423\u0419\u0422\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small"));return}if(this.cine){this.slowT+=t;let r=this.online?this.oppPos:this.phys.pos,o=this.cine.pos.copy(n.pos).add(r).multiplyScalar(.5);o.y=Math.max(n.pos.y,r.y),this.cine.a+=t*.55,this.cine.r=Zs(Number.isFinite(s)?s*.6+7:18,8,18);let a=this.slowT<2.4?.18:1;this.timeScale+=(a-this.timeScale)*Math.min(1,t*6),this.slowT>=2.4&&!this.shown&&(this.shown=!0,this.engine.slowmo(!1),this.hud.center(this.result==="caught"?"\u0422\u0415\u0411\u042F \u041F\u041E\u0419\u041C\u0410\u041B\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0417\u0410\u0414\u0415\u0420\u0416\u0410\u041D!",0,this.result==="caught"?"warn big":"small")),this.slowT>4.5&&(this.cine=null)}this.endT+=t,this.endT>2.5&&!this.hinted&&(this.hinted=!0,this.hud.message(this.online?"\u0421\u043A\u043E\u0440\u043E \u0441\u043D\u043E\u0432\u0430 \u043B\u043E\u0431\u0431\u0438 \u2014 \u043D\u0430\u0436\u043C\u0438 \xAB\u0413\u043E\u0442\u043E\u0432\xBB \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0439 \u043F\u043E\u0433\u043E\u043D\u0438":"Enter \u2014 \u0435\u0449\u0451 \u0440\u0430\u0437, Esc \u2014 \u0432 \u043C\u0435\u043D\u044E",6e3)),this.endT>8&&!this.online&&this.restart()}restart(){this.shown=!1,this.hinted=!1,this.hud.center(""),this.onRestart()}updateHud(t){let e=this.el,n=this.online?this.limit:this.role==="runner"?cd:K0,s=Math.max(0,n-this.t),r=Math.floor(s/60),o=Math.floor(s%60);e.time.textContent=`${r}:${String(o).padStart(2,"0")}`;let a=this.role==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446";e.dist.textContent=Number.isFinite(t)?`${a}: ${Math.round(t)} \u043C`:`${a}: \u2014`,e.dist.classList.toggle("near",t<40),(this.role==="cop"||this.online)&&(e.meter.style.width=`${Math.round(Zs(this.meter,0,1)*100)}%`)}mapDot(){return!this.active||this.online?null:{x:this.phys.pos.x,z:this.phys.pos.z,color:this.role==="runner"?"#2a5bff":"#ff2a4d",name:this.role==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446"}}};var U=i=>document.getElementById(i),er=U("game"),pi=new xc({canvas:er,antialias:!0,stencil:!0,powerPreference:"high-performance"});pi.setPixelRatio(Math.min(devicePixelRatio,1.5));pi.setSize(innerWidth,innerHeight);pi.debug.checkShaderErrors=!1;pi.toneMapping=ri;pi.shadowMap.enabled=!0;pi.shadowMap.type=Fc;var de=new Hr;de.fog=new _c(11132152,260,1500);var ee=new Fe(70,innerWidth/innerHeight,.3,3800),Zl=new P().setFromSphericalCoords(1,tn.degToRad(48),tn.degToRad(215)),Ul=new Lc(14478591,11578260,1.8);de.add(Ul);var Vn=new $r(16773330,2.8);Vn.castShadow=!0;var oa=34,Md=1024;Vn.shadow.mapSize.set(Md,Md);Object.assign(Vn.shadow.camera,{left:-oa,right:oa,top:oa,bottom:-oa,near:1,far:260});Vn.shadow.bias=-6e-4;Vn.shadow.normalBias=.04;de.add(Vn,Vn.target);var qi=["low","high"].includes(localStorage.getItem("nr_gfx"))?localStorage.getItem("nr_gfx"):"auto",ca=!1,Ms=qi!=="low",Qn=1;function la(){Ms=qi!=="low"&&!(qi==="auto"&&ca),Nn&&(Nn.every=Ms?2:5),Vn.castShadow=Ms,ws&&ws.setDetail(Ms);let i=(qi==="low"?1:Math.min(devicePixelRatio,1.5))*Qn;pi.setPixelRatio(i),Od()}function Od(){pi.setSize(innerWidth,innerHeight),ee.aspect=innerWidth/innerHeight,ee.updateProjectionMatrix(),Ut&&Ut.resize()}addEventListener("resize",Od);var oo=jn[localStorage.getItem("nr_map")]?localStorage.getItem("nr_map"):"day",Rt=new Hs(oo);_f(Rt);var ws=new $o(Rt,de,Zl);function hg(){let i=Gc[Rt.id];de.fog.color.set(i.fog),de.fog.near=i.fogNear,de.fog.far=i.fogFar,Ul.color.set(i.sky),Ul.groundColor.set(i.bounce),Ul.intensity=i.hemi,Vn.color.set(i.sun),Vn.intensity=i.sunPower,Ol.set(i.air)}var Ol=new Tl(de);hg();function Fd(i){if(!jn[i]||i===Rt.id)return;ws.dispose(),Rt=new Hs(i),_f(Rt),ws=new $o(Rt,de,Zl),ws.setDetail(Ms),hg(),Ut.initMap(Rt),Nt.track=Rt,uo.clear(),Nn.clear(),Kl.clear(),ro=null,Ss=[],lo=1/0;let t=Rt.gridPose(0);R.reset(t.pos,t.yaw),R.proj=Rt.project(t.pos.x,t.pos.z),Ts=t.i,ui=t.yaw;for(let e of Ne.values())e.buf.length=0,e.hint=-1,e.shown=!1;me||mo()}var Ut=new pl;Ut.initMap(Rt);var Nn=new _l(de),uo=new gl(de),bs=new xl(de),Kl=new wl(de),pa=new Sl(de);de.add(ee);var Gb=new yl(ee),Wb=new vl,Xb=new Ml(de),ug=new bl(ee),kd=(localStorage.getItem("nr_blur")||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on"))==="on",J0=!1,li=0,ld=0,ha=0,Q0=!1,ia=0,Al=0,Rl=0,Ss=[],ro=null,gn=null,hd=0;function qb(){gn&&de.remove(gn.group),gn=$s("#ffffff",De,{plate:Me.plate,flag:"none"}),gn.group.traverse(i=>{i.isMesh&&(i.castShadow=!1,i.material=i.material.clone(),i.material.transparent=!0,i.material.opacity=.3,i.material.depthWrite=!1)}),gn.group.visible=!1,de.add(gn.group)}function Yb(i,t){let e=Le&&!Oe&&nn>=1&&t>=Dn;if(e&&(hd+=i,hd>=.05&&(hd=0,Ss.push([t-Hl,R.pos.x,R.pos.y,R.pos.z,R.yaw,R.pitch]))),!gn||(gn.group.visible=!!(e&&ro),!gn.group.visible))return;let n=t-Hl,s=ro.findIndex(l=>l[0]>n);if(s<0){gn.group.visible=!1;return}let r=ro[s],o=ro[Math.max(0,s-1)],a=r[0]>o[0]?(n-o[0])/(r[0]-o[0]):0,c=r[4]-o[4];c=Math.atan2(Math.sin(c),Math.cos(c)),gn.group.position.set(o[1]+(r[1]-o[1])*a,o[2]+(r[2]-o[2])*a,o[3]+(r[3]-o[3])*a),gn.group.rotation.set(o[5]+(r[5]-o[5])*a,o[4]+c*a,0,"YXZ")}function $b(i){i>0&&i<=lo&&Ss.length>20&&(ro=Ss,gn||qb(),Ut.message(`\u041B\u0443\u0447\u0448\u0438\u0439 \u043A\u0440\u0443\u0433 ${vs(i)} \u2014 \u0442\u0435\u043F\u0435\u0440\u044C \u0441 \u0442\u043E\u0431\u043E\u0439 \u0435\u0434\u0435\u0442 \u043F\u0440\u0438\u0437\u0440\u0430\u043A`,2500)),Ss=[]}var sn=new ml,At=new fl,Mn="race",Nt=new El({scene:de,track:Rt,hud:Ut,engine:sn,smoke:Nn,skids:uo,onHit:i=>{je=Math.max(je,Math.min(.9,i/20)),sn.burst(i/30)},onRestart:()=>fg()});Nt.onCaught=()=>At.send({type:"caught"});Nt.now=()=>fo();Nt.getOpp=()=>{let i=null,t=1/0;for(let[e,n]of Ne){let s=hi[e];if(!n.shown||!s||s===Nt.role||nr.has(e))continue;let r=Math.hypot(n.x-R.pos.x,n.z-R.pos.z);r<t&&(t=r,i={x:n.x,y:n.car.group.position.y,z:n.z,m:n.m||0})}return i};var vn="race",Cl="race",hi={},nr=new Set;function Zb(){if(!me||Mn==="race"||Le||Je!=="lobby")return;!(Un.length<=1)&&Nt.active&&!Nt.online&&(Nt.stop(),Ut.center(""),Ut.message("\u0414\u0440\u0443\u0433 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435!",3e3))}function fg(){let i=Rt.gridPose(0);R.reset(i.pos,i.yaw),R.nitro=1,R.proj=Rt.project(i.pos.x,i.pos.z),Ts=i.i,ui=i.yaw,uo.clear(),Nn.clear(),Ut.center("");let t=["sport","coupe","hatch","sedan","jeep"].filter(e=>e!==De);Nt.start(Mn,R,Mn==="runner"?"police":t[Math.floor(Math.random()*t.length)])}var ei="MAIN",mi="",co=null,Bl=!1,zl=i=>i.slice(0,3)+" "+i.slice(3);location.search&&history.replaceState(null,"",location.pathname);la();var me=!1,Re=null,ma=0,Wi=3,Je="lobby",Yi="",ni="#e3262e",Le=!1,Dn=0,nn=0,Ts=0,Qs=!1,Oe=!1,jl=0,Hl=0,lo=1/0,Vl=0,bd=0,ua=!1,Un=[],tg="",eg=0,Il=0,Gl=0,ui=0,je=0,sa=0,ud=0,fd=0,Gi="",Ne=new Map,R=new no,Xe=null,fo=()=>Date.now()+ma,We={};addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(We[i.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!(i.repeat||!me)&&(i.code==="Enter"&&Nt.active&&!Nt.online&&Nt.state==="done"&&Nt.restart(),i.code==="Escape"&&va(U("settings").classList.contains("hidden")),i.code==="KeyR"&&Jl(),i.code==="KeyC"&&(Gl^=1),i.code==="KeyF"&&Hd(),i.code==="KeyM"&&Ut.message(sn.toggleMute()?"\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D":"\u0417\u0432\u0443\u043A \u0432\u043A\u043B\u044E\u0447\u0451\u043D",1500),i.code==="KeyQ"&&(mg(qi==="low"?"high":"low"),Ut.message(qi!=="low"?"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u0432\u044B\u0441\u043E\u043A\u0430\u044F":"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u043D\u0438\u0437\u043A\u0430\u044F (\u0431\u044B\u0441\u0442\u0440\u0435\u0435)",1500))))});addEventListener("keyup",i=>We[i.code]=!1);var ya=()=>{for(let i in We)We[i]=!1;for(let i of Wl)i();for(let i of document.querySelectorAll("#touch b.on"))i.classList.remove("on")};addEventListener("blur",ya);document.addEventListener("visibilitychange",()=>{ya(),Hg.getDelta()});var wd=!1,Kb=()=>{let i={up:We.KeyW||We.ArrowUp,down:We.KeyS||We.ArrowDown,left:We.KeyA||We.ArrowLeft,right:We.KeyD||We.ArrowRight,handbrake:We.Space,nitro:We.KeyT||We.ShiftLeft||We.ShiftRight};return(i.left||i.right||i.handbrake||Fl)&&(wd=!0),re.ctl!=="keys"&&re.gas==="auto"&&!i.down&&!Oe&&(wd||Le||Nt.active)&&(i.up=!0),!i.left&&!i.right&&Fl!==0&&(i.steer=Fl),i},Wl=[],jb="ontouchstart"in window||navigator.maxTouchPoints>0,tr=jb&&matchMedia("(pointer: coarse)").matches;{for(let t of document.querySelectorAll("#touch b")){let e=t.dataset.k,n=new Set,s=o=>{o.preventDefault(),n.add(o.pointerId),We[e]=!0,t.classList.add("on"),e==="KeyR"&&me&&Jl(),e==="KeyC"&&me&&(Gl^=1)},r=o=>{o.preventDefault(),n.delete(o.pointerId),!n.size&&(We[e]=!1,t.classList.remove("on"))};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),Wl.push(()=>{n.clear(),We[e]=!1,t.classList.remove("on")})}let i=t=>{if(!t.touches||t.touches.length===0)for(let e of Wl)e()};document.addEventListener("touchend",i,{passive:!0}),document.addEventListener("touchcancel",i,{passive:!0}),U("touch").addEventListener("contextmenu",t=>t.preventDefault())}document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var re={ctl:localStorage.getItem("nr_ctl"),side:localStorage.getItem("nr_side")==="right"?"right":"left",sens:Number(localStorage.getItem("nr_sens"))||1,help:localStorage.getItem("nr_help")!=="off",gas:localStorage.getItem("nr_gas")==="manual"?"manual":"auto"};tr?["buttons","wheel"].includes(re.ctl)||(re.ctl="buttons"):re.ctl="keys";re.sens=Math.min(2,Math.max(.5,re.sens));var Sd=2.4,di=U("wheel"),Fl=0,Js=0,fi=null,dg=i=>{let t=di.getBoundingClientRect();return Math.atan2(i.clientY-(t.top+t.height/2),i.clientX-(t.left+t.width/2))};di.addEventListener("pointerdown",i=>{i.preventDefault();try{di.setPointerCapture(i.pointerId)}catch{}fi={id:i.pointerId,last:dg(i)},di.classList.add("on")});di.addEventListener("pointermove",i=>{if(!fi||i.pointerId!==fi.id)return;i.preventDefault();let t=dg(i),e=t-fi.last;e=Math.atan2(Math.sin(e),Math.cos(e)),fi.last=t,Js=Math.max(-Sd,Math.min(Sd,Js+e))});var Jb=i=>{!fi||i.pointerId!==fi.id||(fi=null,di.classList.remove("on"))};for(let i of["pointerup","pointercancel","lostpointercapture"])di.addEventListener(i,Jb);Wl.push(()=>{fi=null,di.classList.remove("on")});function Qb(i){fi||(Js*=Math.exp(-i*9)),Math.abs(Js)<.002&&(Js=0);let t=-Js/Sd*re.sens;Fl=re.ctl==="wheel"&&Math.abs(t)>.03?Math.max(-1,Math.min(1,t)):0,di.firstElementChild.style.transform=`rotate(${Js}rad)`}var fa=document.documentElement,Bd=!!(fa.requestFullscreen||fa.webkitRequestFullscreen),zd=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone===!0,tw=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)||zd;async function Hd(i){var t,e;try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):Bd?(fa.requestFullscreen?await fa.requestFullscreen({navigationUI:"hide"}):fa.webkitRequestFullscreen(),tr&&await((e=(t=screen.orientation)==null?void 0:t.lock)==null?void 0:e.call(t,"landscape").catch(()=>{}))):!i&&!zd&&va(!0)}catch{}}U("fsHint").textContent=zd?"\u0418\u0433\u0440\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D.":Bd?tr?"":"\u041A\u043B\u0430\u0432\u0438\u0448\u0430 F \u2014 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E.":"\u041D\u0430 iPhone: \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB \u2192 \xAB\u041D\u0430 \u044D\u043A\u0440\u0430\u043D \u0414\u043E\u043C\u043E\u0439\xBB. \u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0439 \u0438\u0433\u0440\u0443 \u0441 \u044D\u0442\u043E\u0439 \u0438\u043A\u043E\u043D\u043A\u0438 \u2014 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D, \u043A\u0430\u043A \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435.";U("fsBtn2").classList.toggle("hidden",!Bd);function gi(){let i=re.ctl!=="keys";document.body.classList.toggle("touch",i),document.body.classList.toggle("autogas",i&&re.gas==="auto"),U("gasRow").classList.toggle("hidden",!tr);for(let t of U("gasSeg").children)t.classList.toggle("on",t.dataset.v===re.gas);document.body.classList.toggle("wheelmode",re.ctl==="wheel"),document.body.classList.toggle("swapped",i&&re.side==="right"),U("ctlRow").classList.toggle("hidden",!tr),U("sideRow").classList.toggle("hidden",!tr);for(let t of U("sideSeg").children)t.classList.toggle("on",t.dataset.v===re.side);U("touch").classList.toggle("hidden",!i),di.classList.toggle("hidden",re.ctl!=="wheel");for(let t of U("ctlSeg").children)t.classList.toggle("on",t.dataset.v===re.ctl);R.sens=re.ctl==="wheel"?1:re.sens,R.help=re.help;for(let t of U("helpSeg").children)t.classList.toggle("on",t.dataset.v==="on"===re.help);U("sens").value=re.sens,U("sensVal").textContent="\xD7"+re.sens.toFixed(1);for(let t of U("blurSeg").children)t.classList.toggle("on",t.dataset.v==="on"===kd);for(let t of U("gfxSeg").children)t.classList.toggle("on",t.dataset.v===qi);for(let t of U("sndSeg").children)t.classList.toggle("on",t.dataset.v==="off"==!!sn.muted)}function va(i){U("settings").classList.toggle("hidden",!i),U("exitBtn").classList.toggle("hidden",!me),i&&gi()}U("setBtn").onclick=i=>{i.currentTarget.blur(),va(U("settings").classList.contains("hidden"))};U("fsBtn2").onclick=i=>{i.currentTarget.blur(),Hd()};U("homeSet").onclick=()=>va(!0);var pg=!1,Vd=()=>{pg=!0,sessionStorage.removeItem("nr_back"),location.reload()};U("exitBtn").onclick=Vd;U("setClose").onclick=i=>{i.currentTarget.blur(),va(!1)};U("ctlSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;!t||i.target.disabled||(i.target.blur(),re.ctl=t,localStorage.setItem("nr_ctl",t),ya(),gi(),Od())};U("sideSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),re.side=t,localStorage.setItem("nr_side",t),ya(),gi())};U("gasSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),re.gas=t,localStorage.setItem("nr_gas",t),ya(),gi())};U("helpSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),re.help=t==="on",localStorage.setItem("nr_help",t),gi())};U("sens").oninput=i=>{re.sens=Number(i.target.value),localStorage.setItem("nr_sens",String(re.sens)),R.sens=re.ctl==="wheel"?1:re.sens,gi()};function mg(i){qi=i,ca=!1,localStorage.setItem("nr_gfx",i),la(),gi()}U("blurSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),kd=t==="on",localStorage.setItem("nr_blur",t),gi())};U("gfxSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),mg(t))};U("sndSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),t==="off"!=!!sn.muted&&sn.toggleMute(),gi())};gi();var Xi={from:9,perHit:1.35,heal:3,healAfter:4,wheelToBoom:1.1,boomTime:1.9},ne={hp:100,mask:0,cd:0,calm:99,wheelT:0,boomT:0},ew=(i,t)=>Rt.project(i,t).y;function nw(i,t,e,n,s,r,o=4){let a=G0(i,t);if(!a)return;i.group.updateMatrixWorld();let c=()=>(Math.random()-.5)*4;Kl.add(a,i.group.matrixWorld,new P(e*.65+s*5+c(),o+Math.random()*3,n*.65+r*5+c()),ew)}function iw(i,t,e,n,s){pa.emit(i,t,e,n*.25,s*.25,52,1.25),bs.emit(i,t+.4,e,n*.5,s*.5,30);let r=Math.hypot(i-ee.position.x,e-ee.position.z);r<120&&(sn.burst(1.2-r/120),sn.burst(1-r/130)),r<60&&(je=Math.max(je,1.1-r/70))}function gg(i,t,e,n,s,r,o,a=0,c=0){let l=t&~i.lost;if(l){for(let h=1;h<_s;h<<=1)l&h&&nw(i,h,r,o,a,c,l&_s?7:3.5);l&_s&&iw(e,n,s,r,o)}i.setLost(t)}var sw=_s-1;function Td(){Object.assign(ne,{hp:100,mask:0,cd:0,calm:99,wheelT:0,boomT:0}),R.pull=0,Xe&&Xe.setLost(0)}function Ed(i,t,e,n){let s=Math.sin(i)*t+Math.cos(i)*e,r=Math.cos(i)*t-Math.sin(i)*e;return(s>.55?1:s<-.55?2:r>0?4:8)|(n>20?16:0)}function xg(i,t,e){if(ne.boomT>0||ne.cd>0||i<Xi.from||Oe||Nt.cine)return;ne.cd=.3,ne.calm=0,ne.hp=Math.max(0,ne.hp-(i-Xi.from+3)*Xi.perHit);let n=ne.mask;if(i>11&&(n|=Ed(R.yaw,t,e,i)),ne.hp<45&&(n|=Ed(R.yaw,-t,-e,0)),ne.hp<=0&&!ne.wheelT){let s=Math.sin(R.yaw)*t+Math.cos(R.yaw)*e,r=Math.cos(R.yaw)*t-Math.sin(R.yaw)*e;n|=ta<<(s<0?2:0)+(r<0?1:0),ne.wheelT=Xi.wheelToBoom,R.pull=(r<0?-1:1)*.5,Ut.message("\u041A\u043E\u043B\u0435\u0441\u043E \u043E\u0442\u043B\u0435\u0442\u0435\u043B\u043E!",1200)}_g(n,t,e)}function _g(i,t=0,e=0){ne.mask=i,gg(Xe,i,R.pos.x,R.pos.y,R.pos.z,R.vx,R.vz,t,e)}function rw(i){ne.cd-=i,ne.calm+=i,ne.wheelT>0?(bs.emit(R.pos.x,R.pos.y-.4,R.pos.z,R.vx*.3,R.vz*.3,1),Math.random()<i*22&&pa.emit(R.pos.x,R.pos.y+.3,R.pos.z,R.vx*.8,R.vz*.8,1,.6),(ne.wheelT-=i)<=0&&(ne.wheelT=0,ne.boomT=Xi.boomTime,_g(sw|_s),R.vx=R.vz=R.yawV=0,Ut.center("\u0412\u0417\u0420\u042B\u0412!",1200,"small"))):ne.boomT>0?(R.vx=R.vz=0,Math.random()<i*14&&pa.emit(R.pos.x,R.pos.y+.4,R.pos.z,0,0,1,.7),(ne.boomT-=i)<=0&&(Td(),Jl())):ne.calm>Xi.healAfter&&ne.hp<100&&(ne.hp=Math.min(100,ne.hp+Xi.heal*i),ne.hp>=100&&Td());let t=U("hpBar"),e=Math.round(ne.hp);t.dataset.w!==String(e)&&(t.dataset.w=e,t.classList.toggle("hidden",e>=100),t.classList.toggle("low",e<40),t.firstElementChild.style.width=`${e}%`)}function Jl(){if(Le&&fo()<Dn||ne.boomT>0)return;let i=R.proj||Rt.project(R.pos.x,R.pos.z),t=Rt.N,e=i.i;for(let r=0;r<20;r++){let o=Rt.pts[e],a=!1;for(let c of Ne.values())c.shown&&Math.hypot(c.x-o.x,c.z-o.z)<7&&(a=!0);if(!a)break;e=(e-4+t)%t}let n=Rt.tan[e],s=R.nitro;R.reset(Rt.at(e,0,0),Math.atan2(n.x,n.z)),R.nitro=s,ui=R.yaw,li=0}var Hn=U("nameInput");Hn.value=localStorage.getItem("nr_name")||"";var Ql=i=>String(i??"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,16),Me=(()=>{try{return JSON.parse(localStorage.getItem("nr_look"))||{}}catch{return{}}})();Me={paint:ci[Me.paint]?Me.paint:ea,plate:Me.plate?Ko(Me.plate):jo(),flag:nl(Me.flag)};ni=cl(Me.paint);var th=()=>localStorage.setItem("nr_look",JSON.stringify(Me)),Gd="home";function po(i){Gd=i;for(let t of document.querySelectorAll("#menu .screen"))t.hidden=t.dataset.screen!==i;i==="friends"&&eh("list"),i==="garage"&&Yd(),oe&&mo()}for(let i of document.querySelectorAll("#menu .back"))i.onclick=()=>po("home");U("friendsBtn").onclick=()=>po("friends");U("offlineBtn").onclick=()=>Wd()||po("maps");U("soloGo").onclick=()=>{At.use("offline"),nh("SOLO","race",!0)};var yg=(i,t)=>{let e=document.createElement("button"),n=document.createElement("b");if(e.type="button",e.dataset.v=i,n.textContent=jn[i].name,t)e.append(n);else{let s=new Image(320,160),r=document.createElement("small");s.alt="",s.src=(window.__ASSETS||{})[i+".webp"]||`/maps/${i}.webp`,r.textContent=jn[i].about,e.append(s,n,r)}return e};U("mapCards").append(...yf.map(i=>yg(i)));var vg=()=>{for(let i of U("mapCards").children)i.classList.toggle("sel",i.dataset.v===oo)};vg();U("mapCards").onclick=i=>{let t=i.target.closest("button");t&&(oo=t.dataset.v,localStorage.setItem("nr_map",oo),vg(),Fd(oo))};var ga=0;for(let i of yf){let t=yg(i),e=document.createElement("span"),n=document.createElement("i");e.className="who",n.className="n",t.append(n,e),U("voteCards").append(t)}U("voteCards").onclick=i=>{let t=i.target.closest("button");t&&At.send({type:"vote",value:t.dataset.v})};function Mg(i){var s;let t=!!i&&me;if(U("vote").classList.toggle("hidden",!t),!t)return ga=0;ga=i.picked?0:i.at;let e=Un.filter(r=>!r.bot),n=(s=e.find(r=>r.id===Re))==null?void 0:s.vote;for(let r of U("voteCards").children){let o=r.dataset.v,a=e.filter(c=>c.vote===o);r.classList.toggle("sel",i.picked?o===i.picked:o===n),r.classList.toggle("off",!!i.picked&&o!==i.picked),r.disabled=!!i.picked,r.querySelector(".n").textContent=a.length||"",r.querySelector(".who").textContent=a.map(c=>c.name).join(", ")}U("voteTitle").textContent=i.picked?`\u0415\u0434\u0435\u043C: ${jn[i.picked].name}`:"\u0413\u043E\u043B\u043E\u0441\u0443\u0435\u043C \u0437\u0430 \u043A\u0430\u0440\u0442\u0443",bg()}function bg(){let i=Un.filter(e=>!e.bot),t=Math.max(0,Math.ceil((ga-fo())/1e3));U("voteTime").textContent=ga?`${i.filter(e=>e.vote).length} \u0438\u0437 ${i.length} \xB7 ${t} \u0441`:""}setInterval(()=>ga&&bg(),250);if(!At.canOnline)for(let i of["offlineBtn","friendsBtn"])U(i).classList.add("hidden");U("garageBtn").onclick=()=>po("garage");Hn.addEventListener("input",()=>localStorage.setItem("nr_name",Ql(Hn.value)));Hn.addEventListener("keydown",i=>i.key==="Enter"&&(Hn.blur(),U("playBtn").click()));Hn.addEventListener("input",()=>Hn.classList.remove("need"));function Wd(){return Ql(Hn.value)?!1:(po("home"),Hn.classList.add("need"),U("menuErr").textContent="\u041D\u0430\u043F\u0438\u0448\u0438 \u0441\u0432\u043E\u0439 \u043D\u0438\u043A \u2014 \u0435\u0433\u043E \u0443\u0432\u0438\u0434\u044F\u0442 \u0434\u0440\u0443\u0437\u044C\u044F",Hn.focus(),!0)}var Ad=!1,Xd="list";function eh(i){Xd=i;let t=Ad=i==="join";for(let e of U("roomSeg").children)e.classList.toggle("on",e.dataset.v===i);U("roomsBox").hidden=i!=="list",U("roomForm").hidden=U("friendsGo").hidden=i==="list",i==="list"&&wg(),U("idRow").hidden=!t,U("passInput").placeholder=t?"\u0415\u0441\u043B\u0438 \u0435\u0441\u0442\u044C":"\u041C\u043E\u0436\u043D\u043E \u0431\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u044F",U("friendsGo").textContent=t?"\u0412\u043E\u0439\u0442\u0438":"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",U("roomErr").textContent=""}U("roomSeg").onclick=i=>i.target.dataset.v&&eh(i.target.dataset.v);var dd=!1;async function wg(){if(!(me||dd||Gd!=="friends"||Xd!=="list")){if(At.use("online"),!At.open){dd=!0,U("roomsList").children.length||(U("roomsHint").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026");try{await At.connect()}catch{U("roomsHint").textContent="\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451 \u0440\u0430\u0437\u2026";return}finally{dd=!1}}At.send({type:"rooms"})}}setInterval(wg,3e3);At.on("rooms",i=>{U("roomsHint").textContent=i.list.length?"":"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0445 \u043A\u043E\u043C\u043D\u0430\u0442 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442. \u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E \u0438 \u0441\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0437\u044C\u044F\u043C ID.",U("roomsList").replaceChildren(...i.list.map(t=>{let e=document.createElement("li"),n=document.createElement("button"),s=document.createElement("b"),r=document.createElement("span"),o=document.createElement("i");return n.type="button",s.textContent=zl(t.id),r.textContent=t.host+(t.race?" \xB7 \u0435\u0434\u0443\u0442":"")+(t.lock?" \xB7 \u043F\u0430\u0440\u043E\u043B\u044C":""),o.textContent=`${t.n}/${i.max}`,n.append(s,o,r),n.disabled=t.n>=i.max,n.onclick=()=>{t.lock?(eh("join"),U("codeInput").value=zl(t.id),U("passInput").focus()):(mi="",nh(t.id,"race",!1))},e.append(n),e}))});U("codeInput").addEventListener("input",()=>{let i=U("codeInput").value.replace(/\D/g,"").slice(0,6);U("codeInput").value=i.length>3?zl(i):i,U("roomErr").textContent=""});for(let i of["codeInput","passInput"])U(i).addEventListener("keydown",t=>t.key==="Enter"&&(U(i).blur(),U("friendsGo").click()));function Ma(i,t){if($i(!1),U("menuErr").textContent="",Gd!=="friends")return void(U("menuErr").textContent=i);Xd==="list"&&eh("join"),U("roomErr").textContent=i,t&&U(t).focus()}var Rd=U("paints");for(let[i,t]of Object.entries(ci)){let e=document.createElement("button");e.type="button",e.className="swatch"+(i===Me.paint?" sel":""),e.dataset.id=i,e.style.background=cl(i),e.title=t.name,e.setAttribute("aria-label",t.name),e.onclick=()=>{Me.paint=i,ni=cl(i),th();for(let n of Rd.children)n.classList.toggle("sel",n===e);oe&&oe.setPaint&&oe.setPaint(i),Sg()},Rd.append(e)}function Sg(){let i=D0.includes(De);for(let t of Rd.children)t.disabled=i;U("paintName").textContent=i?"\u2014 \u043F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0430\u044F \u0440\u0430\u0441\u043A\u0440\u0430\u0441\u043A\u0430":ci[Me.paint].name}for(let i of el)U("plReg").append(new Option(i,i));var Tg=U("platePreview");function Eg(){let i=Me.plate;for(let t of U("plateStyle").children)t.classList.toggle("on",t.dataset.v===i.style);U("plateTj").hidden=i.style!=="tj",U("plateCustom").hidden=i.style!=="custom",i.style==="tj"?(U("plNum").value=i.num,U("plSer").value=i.ser,U("plReg").value=i.reg):U("plText").value=i.text,il(Tg,i)}function qd(){var t;let i=((t=U("plateStyle").querySelector(".on"))==null?void 0:t.dataset.v)||"tj";U("plNum").value=U("plNum").value.replace(/\D/g,"").slice(0,4),U("plSer").value=U("plSer").value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,2),U("plText").value=U("plText").value.toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9),Me.plate=Ko(i==="tj"?{style:i,num:U("plNum").value,ser:U("plSer").value,reg:U("plReg").value}:{style:i,text:U("plText").value}),th(),il(Tg,Me.plate),oe&&oe.setPlate&&oe.setPlate(Me.plate)}for(let i of["plNum","plSer","plText"])U(i).addEventListener("input",qd);U("plReg").onchange=qd;U("plateStyle").onclick=i=>{let t=i.target.closest("button");t&&t.dataset.v!==Me.plate.style&&(Me.plate=t.dataset.v==="tj"?jo():{style:"custom",text:Ql(Hn.value).toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9)||"NITRO"},Me.plate=Ko(Me.plate),Eg(),qd())};Eg();function Ag(){for(let i of U("flagSel").children)i.classList.toggle("on",i.dataset.v===Me.flag)}U("flagSel").onclick=i=>{let t=i.target.closest("button");t&&(Me.flag=nl(t.dataset.v),th(),Ag(),mo())};Ag();var aa=Object.keys(Vi),De=Vi[localStorage.getItem("nr_model")]?localStorage.getItem("nr_model"):al,oe=null;function mo(){if(!z0())return;oe&&(de.remove(oe.group),Ys(oe.group,oe)),oe=$s(ni,De,Me);let i=Rt.gridPose(0);oe.group.position.copy(i.pos),oe.group.rotation.y=i.yaw,de.add(oe.group),U("carName").textContent=Vi[De],U("carSpec").textContent=L0[De]||"",U("garageCar").textContent=Vi[De],Yd(),Sg(),cw()}var Cd=5,ow=.012,ao=Math.max(0,Math.floor(Number(localStorage.getItem("nr_coins")??500))||0),da={};try{da=JSON.parse(localStorage.getItem("nr_ups"))||{}}catch{}var Id=(i,t)=>{var e;return Math.min(Cd,Math.max(0,Math.floor(Number((e=da[i])==null?void 0:e[t])||0)))},aw=i=>150+i*100;function Rg(i){ao+=i,localStorage.setItem("nr_coins",ao)}var Cg=i=>Object.fromEntries(Object.entries(r0[i]||qc).map(([t,e])=>[t,e+Id(i,t)*ow]));function Yd(){U("coins").textContent=`${ao} \u043C\u043E\u043D\u0435\u0442`,U("stats").replaceChildren(...[["v","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C"],["a","\u0420\u0430\u0437\u0433\u043E\u043D"],["g","\u0420\u0443\u043B\u044C"],["n","\u041D\u0438\u0442\u0440\u043E"]].flatMap(([i,t])=>{let e=document.createElement("dt"),n=document.createElement("dd"),s=document.createElement("i"),r=document.createElement("button"),o=Id(De,i),a=aw(o);return e.textContent=t,s.style.width=`${Math.round((Cg(De)[i]-.92)/.2*100)}%`,n.append(s),r.type="button",r.textContent=o>=Cd?"\u043C\u0430\u043A\u0441":`+ ${a}`,r.disabled=o>=Cd||ao<a,r.setAttribute("aria-label",`\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C: ${t}, ${a} \u043C\u043E\u043D\u0435\u0442`),r.onclick=()=>{ao<a||Id(De,i)!==o||(Rg(-a),da[De]={...da[De],[i]:o+1},localStorage.setItem("nr_ups",JSON.stringify(da)),Yd())},[e,n,r]}))}var Ig=i=>Pg(aa[(aa.indexOf(De)+i+aa.length)%aa.length]),Pg=i=>{De=i,localStorage.setItem("nr_model",i),mo()};for(let i of aa){let t=document.createElement("button"),e=new Image(208,112);t.type="button",t.dataset.id=i,t.setAttribute("aria-label",Vi[i]),e.alt="",e.loading="lazy",e.src=(window.__ASSETS||{})[i+".webp"]||`/cars/${i}.webp`,t.append(e),t.onclick=()=>Pg(i),U("cars").append(t)}function cw(){for(let i of U("cars").children){let t=i.dataset.id===De;i.classList.toggle("sel",t),i.setAttribute("aria-pressed",t),t&&i.offsetWidth&&(U("cars").scrollLeft=i.offsetLeft-U("cars").offsetLeft-(U("cars").clientWidth-i.offsetWidth)/2)}}U("carPrev").onclick=()=>Ig(-1);U("carNext").onclick=()=>Ig(1);var $i=i=>{for(let t of["playBtn","friendsGo"])U(t).disabled=i};$i(!1);U("menuErr").textContent="";var Lg=!1,Dg=0,Ng=B0(i=>Dg=Math.round(i*100)).then(()=>{Lg=!0,U("menuErr").textContent.startsWith("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430")&&(U("menuErr").textContent=""),mo(),hw()},()=>{U("menuErr").textContent="\u041C\u0430\u0448\u0438\u043D\u044B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."});Ng.catch(()=>{});po("home");var ti={yaw:.7,pitch:.16,dist:6.9,idle:99,drag:null};er.addEventListener("pointerdown",i=>{me||(ti.drag={x:i.clientX,y:i.clientY,id:i.pointerId},er.setPointerCapture(i.pointerId))});er.addEventListener("pointermove",i=>{let t=ti.drag;!t||t.id!==i.pointerId||(ti.yaw-=(i.clientX-t.x)*.008,ti.pitch=Math.max(.04,Math.min(1.1,ti.pitch+(i.clientY-t.y)*.005)),t.x=i.clientX,t.y=i.clientY,ti.idle=0)});var Ug=()=>ti.drag=null;er.addEventListener("pointerup",Ug);er.addEventListener("pointercancel",Ug);er.addEventListener("wheel",i=>{me||(i.preventDefault(),ti.dist=Math.max(4.2,Math.min(13,ti.dist*(1+Math.sign(i.deltaY)*.1))),ti.idle=0)},{passive:!1});var Xl=!1;async function nh(i,t,e){if(Wd())return;if($i(!0),!Lg){let r=setInterval(()=>U("menuErr").textContent=`\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u0430\u0448\u0438\u043D ${Dg}%`,150);try{await Ng}catch{clearInterval(r),$i(!1);return}finally{clearInterval(r)}}ei=i||"MAIN",Mn=t,Xl=e,Yi=Ql(Hn.value),localStorage.setItem("nr_name",Yi),i!=="SOLO"&&At.use("online"),localStorage.setItem("nr_color",ni),th(),sn.start(),tr&&!tw()&&await Promise.race([Hd(!0),new Promise(r=>setTimeout(r,800))]);let n=Date.now(),s=setInterval(()=>{let r=Math.round((Date.now()-n)/1e3);U("menuErr").textContent=r<4?"\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026":`\u0421\u0435\u0440\u0432\u0435\u0440 \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F: ${r} \u0441 (\u0431\u044B\u0432\u0430\u0435\u0442 \u0434\u043E \u043C\u0438\u043D\u0443\u0442\u044B)`},250);try{At.open||await At.connect()}catch{U("menuErr").textContent="\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.",$i(!1);return}finally{clearInterval(s)}At.send({type:"join",name:Yi,color:ni,model:De,look:Me,room:i||void 0,map:oo,create:!i,pass:mi,role:Mn})}U("playBtn").onclick=()=>Wd()?0:At.canOnline?nh("MAIN","race",!0):U("offlineBtn").onclick();U("friendsGo").onclick=()=>{let i=U("codeInput").value.replace(/\D/g,"");if(Ad&&i.length!==6)return Ma("ID \u2014 \u044D\u0442\u043E 6 \u0446\u0438\u0444\u0440. \u0421\u043F\u0440\u043E\u0441\u0438 \u0443 \u0434\u0440\u0443\u0433\u0430.","codeInput");mi=U("passInput").value.trim(),nh(Ad?i:null,"race",!1)};U("leaveBtn").onclick=Vd;U("lostBtn").onclick=U("menuBtn").onclick=Vd;U("againBtn").onclick=()=>{Xl=!0,U("againBtn").disabled=!0,Je==="lobby"&&Og()};function Og(){!Xl||Je!=="lobby"||ua||!me||(Xl=!1,At.send({type:"ready",value:!0}))}U("readyBtn").onclick=i=>{let t=co===Re;t&&Un.length<2&&Mn!=="race"?(fg(),Zd()):t?At.send({type:"start"}):At.send({type:"ready",value:!ua}),i.currentTarget.blur()};var Zi="",js=0,xa=!1,ql=!1,Pd=()=>Nt.active&&!Nt.online;At.on("welcome",i=>{if(Fd(i.map),Re=i.id,Zi=i.token||"",$d(),ql){ql=!1,i.room&&(ei=i.room),ma=i.serverTime-Date.now();return}mi=i.pass||"",i.room&&(ei=i.room),wd=!1,ma=i.serverTime-Date.now(),At.send({type:"ping",c:Date.now()}),Wi=i.laps,me=!0,oe&&(de.remove(oe.group),Ys(oe.group,oe),oe=null),Fg();let t=Rt.gridPose(Math.floor(Math.random()*8));R.reset(t.pos,t.yaw),Ts=t.i,ui=t.yaw,U("menuErr").textContent="",U("menu").classList.add("hidden"),document.body.classList.add("ingame"),Ut.show(!0),Ut.helpHint()});var pd=1/0;setInterval(()=>me&&At.send({type:"ping",c:Date.now()}),2e3);setInterval(()=>me&&!At.offline&&At.open&&Date.now()-At.heard>6e3&&At.drop(),1e3);At.on("pong",i=>{let t=Date.now(),e=t-i.c;if(e<0||e>5e3)return;let n=i.s+e/2-t;e<=pd*1.5&&(ma+=(n-ma)*.3),pd=Math.min(pd*1.05,e)});var Yl=0;At.on("lobby",i=>{Fd(i.map);let t=Je;Je=i.phase,Wi=i.laps,Dn=i.startAt,i.game&&(vn=i.game),Un=i.players,uw(i.players),Je==="lobby"&&(U("results").classList.add("hidden"),t!=="lobby"&&(Le=!1,Oe=!1,Nt.online&&Nt.stop(),nr.clear(),Ut.center(""))),Yl=i.goAt||0,co=i.host??null,Bl=!!i.bots,Zb(),Zd(),Mg(i.vote),Og()});At.on("countdown",i=>{Dn=i.startAt,Je="countdown",Mg(null),vn=i.game||"race",hi=i.roles||{},nr.clear();let t=i.slots[Re];if(t===void 0)return;Le=!0,Cl=hi[Re]||"race",Oe=!1,nn=0,Qs=!1,lo=1/0,jl=0;let e=Rt.gridPose(t);if(vn==="chase"){let n=Object.keys(hi).filter(r=>hi[r]===Cl).map(Number).sort((r,o)=>r-o),s=Math.max(0,n.indexOf(Re));if(e=Rt.gridPose(s),Cl==="cop"){let r=Rt.N,o=((e.i-Math.round(52/Rt.seg))%r+r)%r,a=Rt.tan[o];e={pos:Rt.at(o,s%2?3.4:-3.4,0),yaw:Math.atan2(a.x,a.z),i:o}}Nt.startOnline(Cl,i.startAt,i.chaseMs||15e4)}else Nt.active&&Nt.stop();xa=!1,Td(),Kl.clear(),R.reset(e.pos,e.yaw),R.nitro=1,Ts=e.i,ui=e.yaw,Gi="",uo.clear(),Nn.clear(),li=0,je=0,Zd()});At.on("snap",i=>{for(let t of i.players){if(t.id===Re)continue;let e=Ne.get(t.id);if(!e)continue;t.t=t.t||i.t,e.seen=i.t,e.prog=t.prog,e.m=t.m||0;let n=e.buf[e.buf.length-1];n&&t.t<=n.t||(e.buf.push(t),e.buf.length>40&&e.buf.shift(),e.prog=t.prog,e.m=t.m||0)}});At.on("caught",i=>{if(nr.add(i.id),i.id===Re)Nt.endOnline("caught");else{let t=Ne.get(i.id);Ut.message(`${t?t.name:"\u0411\u0435\u0433\u043B\u0435\u0446"} \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D!`,3e3)}});At.on("chaseEnd",i=>{let t=Object.keys(hi).map(Number),e=i.result==="caught"?t.filter(r=>hi[r]==="cop"):t.filter(r=>hi[r]==="runner"&&!nr.has(r)),n=e.map(ho).join(", "),s=i.result==="caught"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442: ${n}`:`${n} ${e.length>1?"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u044E\u0442 \u2014 \u0443\u0448\u043B\u0438 \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!":"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u2014 \u0443\u0448\u0451\u043B \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!"}`;Nt.online&&(Nt.role==="cop"?Nt.endOnline(i.result==="caught"?"arrested":"lost"):Nt.endOnline(i.result==="escaped"?"escaped":"caught")),setTimeout(()=>{Je==="results"&&(U("resTitle").textContent="\u0418\u0442\u043E\u0433\u0438 \u043F\u043E\u0433\u043E\u043D\u0438",U("resMe").classList.add("hidden"),U("againBtn").disabled=!1,U("resWinner").textContent=n?s:"",U("resTable").replaceChildren(...t.map(r=>{let o=document.createElement("tr");r===Re&&(o.className="me");let a=document.createElement("td");a.textContent=e.includes(r)?"1":"";let c=document.createElement("td");c.textContent=ho(r);let l=document.createElement("td");return l.textContent=hi[r]==="cop"?"\u043F\u043E\u043B\u0438\u0446\u0438\u044F":nr.has(r)?"\u043F\u043E\u0439\u043C\u0430\u043D":"\u0443\u0448\u0451\u043B",o.append(a,c,l),o})),U("results").classList.remove("hidden"))},4600)});function ho(i){if(i===Re)return Yi;let t=Ne.get(i);if(t)return t.name;let e=Un.find(n=>n.id===i);return e?e.name:"\u0418\u0433\u0440\u043E\u043A"}At.on("noFinish",i=>{!Le||vn!=="race"||(Oe=!1,nn=i.prog>=Rt.N?Math.min(Wi,Math.floor(i.prog/Rt.N)):0,Qs=(i.prog%Rt.N+Rt.N)%Rt.N>Rt.N*.4,xa=!0,Ut.center(`\u041A\u0420\u0423\u0413 ${Math.max(1,nn)} \u0418\u0417 ${Wi}`,2e3,"small"))});At.on("finished",i=>{if(i.id===Re)Oe||(Vl=i.time),Oe=!0,jl=i.place,Ut.center(i.place===1?"\u041F\u041E\u0411\u0415\u0414\u0410!":`\u0424\u0418\u041D\u0418\u0428! ${i.place} \u041C\u0415\u0421\u0422\u041E`,5e3,"small"),i.place<=3&&ug.burst();else{let t=Ne.get(i.id);t&&(t.finished=!0,t.place=i.place),i.place===1&&Ut.center(`${ho(i.id).toUpperCase()} \u041F\u041E\u0411\u0415\u0416\u0414\u0410\u0415\u0422!`,3500,"small"),Ut.message(`${ho(i.id)} \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B ${i.place}-\u043C \u2014 ${vs(i.time)}`)}});At.on("results",i=>{U("resTable").replaceChildren(...i.list.map(s=>{let r=document.createElement("tr");s.id===Re&&(r.className="me");let o=document.createElement("td");o.textContent=s.place??"\u2014";let a=document.createElement("td"),c=document.createElement("span");c.className="dot",c.style.background=s.color,a.append(c,document.createTextNode(s.name));let l=document.createElement("td");return l.textContent=s.place?vs(s.time):"\u043D\u0435 \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B",r.append(o,a,l),r}));let e=i.list.find(s=>s.place===1),n=i.list.find(s=>s.id===Re);if(U("resTitle").textContent="\u0424\u0438\u043D\u0438\u0448",U("resMe").classList.toggle("hidden",!n),U("resPos").textContent=n&&n.place||"\u2014",U("resTime").textContent=n&&n.place?vs(n.time):"\u2014",U("resBest").textContent=vs(lo),n&&rg!==Dn){rg=Dn;let s=n.place?[300,220,170,130,100,80][n.place-1]??60:30;Rg(s),U("resCoins").textContent=`+${s} (\u0432\u0441\u0435\u0433\u043E ${ao})`}U("againBtn").disabled=!1,Ut.hintsDone(),U("resWinner").textContent=e?`${e.name} \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442!`:"\u041D\u0438\u043A\u0442\u043E \u043D\u0435 \u0434\u043E\u0435\u0445\u0430\u043B \u0434\u043E \u0444\u0438\u043D\u0438\u0448\u0430",U("results").classList.remove("hidden"),Ut.center("")});At.on("left",i=>_a(i.id));At.on("full",()=>{Ma("\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0443\u0436\u0435 14 \u0438\u0433\u0440\u043E\u043A\u043E\u0432. \u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E.")});At.on("noRoom",()=>Ma("\u041D\u0435\u0442 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0441 \u0442\u0430\u043A\u0438\u043C ID. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0446\u0438\u0444\u0440\u044B \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E.","codeInput"));At.on("needPass",()=>Ma("\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0441 \u043F\u0430\u0440\u043E\u043B\u0435\u043C. \u0412\u043F\u0438\u0448\u0438 \u043F\u0430\u0440\u043E\u043B\u044C.","passInput"));At.on("badPass",()=>Ma("\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442.","passInput"));U("inviteBtn").onclick=async i=>{let t=i.currentTarget,e=t.querySelector("span");t.blur();let n=`NITRO RUSH: ID ${ei}`+(mi?`, \u043F\u0430\u0440\u043E\u043B\u044C ${mi}`:"");try{await navigator.clipboard.writeText(n),e.textContent="\u0413\u043E\u0442\u043E\u0432\u043E!"}catch{prompt("\u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0434\u0440\u0443\u0433\u0443:",n)}setTimeout(()=>e.textContent="\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",2e3)};function Fg(){Xe&&(de.remove(Xe.group),Ys(Xe.group,Xe));let i=Mn==="cop"?"police":De;R.spec=Cg(i),Xe=$s(ni,i,Me),de.add(Xe.group)}U("roleSeg").onclick=i=>{let t=i.target.dataset.v;!t||t===Mn||(Mn=t,Fg(),At.send({type:"role",value:t,model:t==="cop"?"police":De}))};U("botsBtn").onclick=()=>At.send({type:"bots",value:!Bl});var kl=15e3,lw=i=>new Promise(t=>setTimeout(t,i)),Ld=null;function $d(){js=0,clearInterval(Ld),U("rejoin").classList.add("hidden")}At.on("close",async()=>{if(!me)return $i(!1);if(!Zi)return ig();if(!js){js=Date.now();let t=()=>{U("rejoin").classList.toggle("hidden",Pd());let e=Math.max(0,Math.ceil((js+kl-Date.now())/1e3));U("rejoinTxt").textContent=`\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C ${Le?"\u0432 \u0433\u043E\u043D\u043A\u0443":"\u0432 \u0438\u0433\u0440\u0443"}: ${e} \u0441`};t(),clearInterval(Ld),Ld=setInterval(t,250)}let i=js;for(;js===i&&(Pd()||Date.now()-i<kl);){try{return await At.connect(4e3),At.send({type:"resume",token:Zi})}catch{}await lw(Date.now()-i<kl?600:3e3)}js===i&&ig()});At.on("resumed",i=>{me||(At.emit("welcome",{...i,token:Zi}),i.racing&&(At.emit("countdown",{...i,slots:{[i.id]:0}}),Oe=!0)),$d();for(let t of Ne.values())t.buf.length=0;for(let t of i.caught||[])nr.add(t);Le&&i.racing&&vn==="race"?i.finished?(Oe=!0,Vl=i.time,jl=i.place):i.state&&ng(i.state):Le&&i.racing&&i.state&&ng(i.state),Ut.message("\u0421\u0432\u044F\u0437\u044C \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C",1500)});setInterval(()=>{pg||!me||(Le&&!Oe&&Zi?sessionStorage.setItem("nr_back",JSON.stringify({token:Zi,room:ei,pass:mi,name:Yi,model:De,color:ni,mode:Mn,t:Date.now()})):sessionStorage.removeItem("nr_back"))},1e3);async function hw(){let i=null;try{i=JSON.parse(sessionStorage.getItem("nr_back"))}catch{}if(!(!i||!i.token||Date.now()-i.t>kl)){$i(!0),U("menuErr").textContent="\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C \u0432 \u0433\u043E\u043D\u043A\u0443\u2026",mi=i.pass||"",{token:Zi,room:ei,name:Yi,color:ni,mode:Mn}=i,Vi[i.model]&&(De=i.model);try{await At.connect(8e3),At.send({type:"resume",token:Zi})}catch{U("menuErr").textContent="",$i(!1)}for(let t of["pointerdown","keydown"])addEventListener(t,()=>sn.start(),{once:!0})}}function ng(i){if(!Oe&&Math.hypot(i.p[0]-R.pos.x,i.p[2]-R.pos.z)<60)return;let t=Rt.N,e=R.nitro;R.reset(new P(...i.p),i.r),R.nitro=e,R.vx=Math.sin(i.r)*i.s,R.vz=Math.cos(i.r)*i.s,R.proj=Rt.project(i.p[0],i.p[2]),Ts=R.proj.i,ui=i.r,Oe=!1,vn==="race"&&(nn=i.prog>=t?Math.min(Wi,Math.floor(i.prog/t)):0,Qs=Ts>t*.4,xa=!0,Ss=[])}At.on("resumeFail",()=>{if(Zi="",!me)return sessionStorage.removeItem("nr_back"),U("menuErr").textContent="",$i(!1),At.quiet();ql=Pd();for(let i of[...Ne.keys()])_a(i);Le=Oe=!1,Nt.active&&!ql&&Nt.stop(),Ut.setStartLights(-1),Ut.center(""),Je="lobby",At.send({type:"join",name:Yi,color:ni,model:De,look:Me,room:ei,create:/^\d{6}$/.test(ei),pass:mi,role:Mn})});At.on("away",i=>{i.id!==Re&&Ut.message(i.on?`${ho(i.id)}: \u043F\u0440\u043E\u043F\u0430\u043B\u0430 \u0441\u0432\u044F\u0437\u044C, \u0435\u0434\u0435\u0442 \u0431\u043E\u0442`:`${ho(i.id)} \u0441\u043D\u043E\u0432\u0430 \u0432 \u0438\u0433\u0440\u0435`,2500)});function ig(){$d(),me=!1,document.body.classList.remove("ingame"),sn.silence(),Ut.show(!1),U("lobbyPanel").classList.add("hidden"),U("results").classList.add("hidden");for(let i of[...Ne.keys()])_a(i);Xe&&(de.remove(Xe.group),Xe=null),Le=!1,Nt.stop(),gn&&(gn.group.visible=!1),Ut.setStartLights(-1),Ut.center(""),uo.clear(),Nn.clear(),mo(),U("menu").classList.remove("hidden"),U("lost").classList.remove("hidden")}function uw(i){let t=new Set;for(let e of i){if(e.id===Re)continue;t.add(e.id);let n=Ne.get(e.id);if(n&&n.model!==e.model&&(_a(e.id),n=null),!n){let s=$s(e.color,e.model,e.look||{});s.tag=ll(e.name,e.color),s.group.add(s.tag),s.group.visible=!1,de.add(s.group),n={car:s,buf:[],hint:-1,name:e.name,color:e.color,model:e.model,bot:!!e.bot,prog:-1e9,x:0,z:0,yaw:0,shown:!1},Ne.set(e.id,n)}n.racing=e.racing,n.finished=e.finished,n.place=e.place}for(let e of[...Ne.keys()])t.has(e)||_a(e)}function _a(i){let t=Ne.get(i);t&&(de.remove(t.car.group),Ys(t.car.group,t.car),Ne.delete(i))}function Zd(){let i=/^\d{6}$/.test(ei)&&!At.offline,t=i&&Je==="lobby",e=co===Re,n=c=>(window.__ASSETS||{})[c+".webp"]||`/cars/${c}.webp`;U("lobbyList").replaceChildren(...Un.map(c=>{let l=document.createElement("li");c.id===Re&&(l.className="me");let h;t?(h=new Image(208,112),h.alt="",h.src=n(Vi[c.model]?c.model:al)):(h=document.createElement("span"),h.className="dot"),t?h.style.borderBottom=`4px solid ${c.color}`:h.style.background=c.color;let u=document.createElement("span");u.className="lname",u.textContent=c.name+(c.id===Re?" (\u0442\u044B)":"");let f=document.createElement("span");f.className="st";let d={cop:"\u043F\u043E\u043B\u0438\u0446\u0438\u044F",runner:"\u0443\u0431\u0435\u0433\u0430\u0435\u0442"};if(Je==="lobby"){let g=c.id===co;f.textContent=(g?"\u0445\u043E\u0437\u044F\u0438\u043D":c.ready?"\u0433\u043E\u0442\u043E\u0432":"\u0436\u0434\u0451\u0442")+(vn==="chase"||t&&d[c.role]?` \xB7 ${d[c.role]||"\u043B\u044E\u0431\u0430\u044F \u0440\u043E\u043B\u044C"}`:""),(c.ready||g)&&f.classList.add("ok")}else c.racing?f.textContent=vn==="chase"?d[hi[c.id]]||"\u0432 \u043F\u043E\u0433\u043E\u043D\u0435":"\u0432 \u0433\u043E\u043D\u043A\u0435":f.textContent="\u0437\u0440\u0438\u0442\u0435\u043B\u044C";return l.append(h,u,f),l}));let s=Un.find(c=>c.id===Re);ua=!!(s&&s.ready);let r=U("readyBtn");r.textContent=i&&e?"\u0421\u0442\u0430\u0440\u0442":ua?"\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C":"\u0413\u043E\u0442\u043E\u0432",r.classList.toggle("on",ua),r.disabled=Je!=="lobby",U("lobbyTitle").textContent=ei==="SOLO"?"\u041E\u0444\u043B\u0430\u0439\u043D":i?"\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0434\u0440\u0443\u0437\u0435\u0439":"\u041E\u0431\u0449\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430",U("lobbyCount").textContent=i?`${Un.filter(c=>!c.bot).length} \u0438\u0437 14`:"",U("roomId").textContent=i?zl(ei):"",U("roomPass").textContent=mi||"\u043D\u0435\u0442";for(let c of U("roleSeg").children)c.classList.toggle("on",c.dataset.v===Mn);U("botsBtn").textContent=`\u0411\u043E\u0442\u044B: ${Bl?"\u0434\u0430":"\u043D\u0435\u0442"}`,U("botsBtn").setAttribute("aria-pressed",Bl),U("botsBtn").classList.toggle("hidden",!e||Un.length<2||vn==="chase"),kg();let o=Nt.active&&!Nt.online,a=me&&!Le&&Je!=="results"&&Je!=="vote"&&!o;U("lobbyPanel").classList.toggle("hidden",!a),U("lobbyPanel").classList.toggle("room",t),document.body.classList.toggle("lobbyOpen",a),document.body.classList.toggle("roomOpen",a&&t)}function kg(){let i=Math.ceil((Yl-fo())/1e3);U("lobbyHint").textContent=Je!=="lobby"?"\u0418\u0434\u0451\u0442 \u0437\u0430\u0435\u0437\u0434. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u2014 \u0441\u0440\u0430\u0437\u0443 \u043F\u043E\u0441\u043B\u0435 \u043D\u0435\u0433\u043E, \u043F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F.":Yl&&i>0?`\u0421\u0442\u0430\u0440\u0442 \u0447\u0435\u0440\u0435\u0437 ${i} \u0441`:co===null?"\u0421\u0442\u0430\u0440\u0442, \u043A\u043E\u0433\u0434\u0430 \u0432\u0441\u0435 \u043D\u0430\u0436\u043C\u0443\u0442 \xAB\u0413\u043E\u0442\u043E\u0432\xBB. \u041F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F.":co!==Re?"\u041D\u0430\u0436\u043C\u0438 \xAB\u0413\u043E\u0442\u043E\u0432\xBB. \u0417\u0430\u0435\u0437\u0434 \u043D\u0430\u0447\u043D\u0451\u0442 \u0445\u043E\u0437\u044F\u0438\u043D \u0438\u043B\u0438 \u0441\u0430\u043C, \u043A\u043E\u0433\u0434\u0430 \u0433\u043E\u0442\u043E\u0432\u044B \u0432\u0441\u0435.":Un.length>1?`\u0413\u043E\u0442\u043E\u0432\u044B: ${Un.filter(t=>t.ready&&t.id!==Re).length} \u0438\u0437 ${Un.length-1}. \u041C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u0441\u0440\u0430\u0437\u0443.`:Mn==="race"?"\u0421\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0433\u0443 ID. \u041D\u0430\u0447\u043D\u0451\u0448\u044C \u043E\u0434\u0438\u043D \u2014 \u043F\u043E\u0435\u0434\u0435\u0448\u044C \u0441 \u0431\u043E\u0442\u0430\u043C\u0438. \u041A\u0430\u0440\u0442\u0443 \u0432\u044B\u0431\u0438\u0440\u0430\u044E\u0442 \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u0435\u043C.":"\u0421\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0433\u0443 ID. \u041D\u0430\u0447\u043D\u0451\u0448\u044C \u043E\u0434\u0438\u043D \u2014 \u043F\u043E\u0433\u043E\u043D\u044F \u0431\u0443\u0434\u0435\u0442 \u0441 \u0431\u043E\u0442\u043E\u043C."}setInterval(()=>Yl&&Je==="lobby"&&kg(),250);var fw={handbrake:!0},md=1/120;function Bg(i,t,e,n){let s=Math.cos(n)*3,r=-Math.sin(n)*3;for(let o of[-1,1])for(let a=0;a<7;a++)pa.emit(i+s*o,t-.6+a*.5,e+r*o,0,0,1,.75)}var sg=!1,gd=0,Pl=0,Ll=0,rg=0,Ge=new P;function dw(i,t){var L;let e=Le&&t<Dn||Nt.lockPlayer||ne.boomT>0||Je==="vote"||document.body.classList.contains("roomOpen"),n=e?fw:{...Kb(),draft:pw()};Pl+=i;let s=0,r=0,o=null,a=0;for(;Pl>=md&&s<30;)R.update(md,n,Rt),r=Math.max(r,R.wallHit),a=Math.max(a,R.land),R.ride.air>0&&(Ll=R.ride.air),o=R.scrape||o,Pl-=md,s++;if(s===30&&(Pl=0),R.wallHit=r,R.scrape=o,R.proj||(R.proj=Rt.project(R.pos.x,R.pos.z)),ne.boomT<=0&&gw(i,t,!!n.up),R.wallHit>Xi.from&&R.scrape){let D=R.scrape.x-R.pos.x,N=R.scrape.z-R.pos.z,z=Math.hypot(D,N)||1;xg(R.wallHit,D/z,N/z)}rw(i),R.ride.air>0&&!sg&&R.ride.vy>2&&Bg(R.pos.x,R.pos.y,R.pos.z,R.yaw),sg=R.ride.air>0;let c=(L=Rt.under(R.proj.i))==null?void 0:L.dark;if(Xe.beams.visible=!!c&&ne.boomT<=0,Rt.id==="snow"&&!c&&R.ride.air<=0&&Math.abs(R.fwd)>14)for(gd+=i*Math.min(16,Math.abs(R.fwd)*.3);gd>=1;){gd-=1;let D=Math.random()>.5?.9:-.9,N=R.yaw;Nn.emit(R.pos.x-Math.sin(N)*1.7+Math.cos(N)*D,R.pos.y,R.pos.z-Math.cos(N)*1.7-Math.sin(N)*D,R.vx*.7,R.vz*.7,16777215)}if(Rt.padAt(R.proj.i,R.proj.along,R.proj.off)&&R.ride.air<=0&&bs.emit(R.pos.x,R.pos.y-.3,R.pos.z,R.vx,R.vz,1),a>3&&Ll>.25){let D=Math.round(Ll*Math.hypot(R.vx,R.vz));je=Math.max(je,Math.min(.5,a/32)),sn.burst(a/40);for(let N=0;N<6;N++)Nn.emit(R.pos.x,R.pos.y,R.pos.z,R.vx*.5,R.vz*.5);D>12&&(R.nitro=Math.min(1,R.nitro+.12),Ut.message(`\u041F\u0440\u044B\u0436\u043E\u043A ${D} \u043C \u2014 \u043D\u0438\u0442\u0440\u043E!`,1500)),Ll=0}let l=Xe.group;l.position.copy(R.pos),l.rotation.set(R.pitch,R.yaw,0,"YXZ"),io(Xe,i,R.fwd,R.steer*.45,R.boosting,R.braking||e);let h=Math.sin(R.yaw),u=Math.cos(R.yaw),f=Math.cos(R.yaw),d=-Math.sin(R.yaw),g=n.up&&!e&&R.fwd>.5&&R.fwd<9,x=R.drifting||g||n.handbrake&&Math.abs(R.fwd)>8,m=Math.hypot(R.vx,R.vz),p=!R.onRoad&&Math.abs(R.fwd)>8,y=(D,N=0)=>[R.pos.x-h*1.4+f*D*.95-R.vx/(m||1)*N,R.pos.z-u*1.4+d*D*.95-R.vz/(m||1)*N];if(x||p)for(Al+=i*(x?30:14);Al>=1;){Al-=1;for(let D of[-1,1]){let[N,z]=y(D);Nn.emit(N,R.pos.y,z,R.vx,R.vz,R.onRoad||ws.paved(R.proj.i)?16777215:Gc[Rt.id].dust||14731402)}}else Al=0;if(x&&R.onRoad){ia+=m*i;let D=Math.atan2(R.vx,R.vz);for(;ia>=.5;){ia-=.5;for(let N of[-1,1]){let[z,$]=y(N,ia);uo.add(z,R.pos.y,$,D)}}}else ia=0;if(ha-=i,R.wallHit>6&&(je=Math.max(je,Math.min(.8,(R.wallHit-5)/22)),ha<=0&&(sn.burst(R.wallHit/30),R.scrape&&bs.emit(R.scrape.x,R.scrape.y,R.scrape.z,R.vx,R.vz,16),ha=.3)),R.boosting&&!Q0){sn.burst(1,"nitro"),je=Math.max(je,.18);for(let D of[-.4,.4]){let N=R.pos.x-h*2.3+f*D,z=R.pos.z-u*2.3+d*D;bs.emit(N,R.pos.y+.35,z,-R.vx*.3,-R.vz*.3,10),Nn.emit(N,R.pos.y,z,-R.vx*.2,-R.vz*.2)}}if(R.miniT>0&&!J0&&Ut.message("\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435!",900),J0=R.miniT>0,document.body.classList.toggle("boosting",R.boosting),Q0=R.boosting,Yb(i,t),R.scrape&&Math.abs(R.fwd)>5){Rl+=i*50;let D=Math.floor(Rl);Rl-=D,D&&bs.emit(R.scrape.x,R.scrape.y,R.scrape.z,R.vx,R.vz,D)}else Rl=0;Xe.body.position.y=R.onCurb&&Math.abs(R.fwd)>5?(Math.random()-.5)*.06:0,R.drifting&&R.onRoad?(li+=Math.abs(R.lat)*Math.abs(R.fwd)*i*.5,ld=0):li>0&&(ld+=i,R.wallHit>3?(li=0,Ut.message("\u0414\u0440\u0438\u0444\u0442 \u0441\u043E\u0440\u0432\u0430\u043D \u0443\u0434\u0430\u0440\u043E\u043C",1200)):ld>.7&&(li>50&&(R.nitro=Math.min(1,R.nitro+Math.min(.35,li/3e3))),li=0)),Ut.setDrift(li>30?li:0,R.charge>=.55||R.miniT>0);let _=Rt.N,v=R.proj.i;if(Le&&vn==="race"&&!Oe&&t>=Dn){let D=v-Ts;if(D<-_/2){if(nn===0||Qs){if(nn++,Qs=!1,nn>=2){let N=t-Hl;xa?Ss=[]:(N<lo&&(lo=N),$b(N)),xa=!1}else Ss=[];Hl=t,nn>Wi?(Oe=!0,Vl=t-Dn,At.send({type:"finish"}),Ut.center("\u0424\u0418\u041D\u0418\u0428!",2500,"small")):nn===Wi?Ut.center("\u041F\u041E\u0421\u041B\u0415\u0414\u041D\u0418\u0419 \u041A\u0420\u0423\u0413",2e3,"small"):nn>1&&Ut.center(`\u041A\u0420\u0423\u0413 ${nn}`,1500,"small")}}else D>_/2&&nn>0&&(nn--,Qs=!0);Math.abs(v-_/2)<_*.1&&(Qs=!0)}Ts=v,bd=nn*_+(nn===0&&v>_/2?v-_:v),sa=(h*R.proj.t.x+u*R.proj.t.z)*R.fwd<-5?sa+i:0,Il=Le&&vn==="race"&&!Oe&&t>Dn+1500&&n.up&&Math.abs(R.fwd)<2?Il+i:0,Le&&vn==="race"&&!Oe&&(Il>2||sa>2.5)&&(Il=sa=0,Jl(),Ut.message("\u0412\u0435\u0440\u043D\u0443\u043B\u0438 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",1500));let S=Math.abs(R.fwd),E=R.gear,A=.25+.75*tn.clamp((S-Gs[E-1])/(Gs[E]-Gs[E-1]),0,1);sn.update({rpm:A,gear:E,speed:S,throttle:n.up&&!e&&R.shiftT<=0?1:0,boost:R.boosting,brake:R.braking,skid:x&&R.onRoad?Math.min(1,S/20):0,curb:R.onCurb&&S>5,offroad:p}),Ut.setSpeed(S*3.6,R.nitro,R.boosting,R.nitroLock);let M=Le&&vn==="race",b=Oe?Vl:Math.max(0,t-Dn);if(fd+=i,fd>.25){fd=0;let D=mw(),N=D.findIndex(z=>z.me)+1;Ut.setRace(M,N||1,D.length||1,Math.min(Math.max(nn,1),Wi),Wi,b)}else M&&performance.now()-eg>60&&(eg=performance.now(),U("timer").textContent=vs(b));if(Le&&t<Dn+1e3){let D=Dn-t,N=D>0?Math.min(5,Math.floor((4e3-D)/700)+1):5;Ut.setStartLights(N,D<=0);let z=D>0?`L${N}`:"GO!";z!==Gi&&(Gi=z,sn.beep(D>0?440:880,D>0?.18:.6),D<=0&&Ut.center("GO!",900));let $=D>0&&D<=3e3?String(Math.ceil(D/1e3)):"";$&&$!==tg&&(tg=$,Ut.center($,950,"count"))}else Gi==="GO!"?(Ut.setStartLights(-1),Gi=""):sa>1.2&&!Oe?(Gi!=="WRONG"&&Ut.center("\u041D\u0415\u0412\u0415\u0420\u041D\u041E\u0415 \u041D\u0410\u041F\u0420\u0410\u0412\u041B\u0415\u041D\u0418\u0415",0,"warn"),Gi="WRONG"):Gi==="WRONG"&&(Ut.center(""),Gi="");if(ud+=i,ud>=.05){ud=0;let D=N=>Math.round(N*100)/100;At.send({type:"state",t:Math.round(fo()),p:[D(R.pos.x),D(R.pos.y),D(R.pos.z)],r:Math.round(R.yaw*1e3)/1e3,s:D(R.fwd),prog:bd,n:R.boosting?1:0,b:R.braking?1:0,d:ne.mask||void 0,m:Nt.online&&Nt.role==="runner"&&Nt.meter>0?Math.round(Nt.meter*100)/100:void 0})}}function pw(){let i=Math.sin(R.yaw),t=Math.cos(R.yaw),e=0;if(Math.abs(R.fwd)<20)return 0;for(let n of Ne.values()){if(!n.shown)continue;let s=n.x-R.pos.x,r=n.z-R.pos.z,o=Math.hypot(s,r);if(o<3||o>24)continue;let a=(s*i+r*t)/o,c=Math.cos(n.yaw-R.yaw);a>.96&&c>.9&&(e=Math.max(e,1-o/24))}return e}var Dd=new Map;function mw(){let i=[];Le&&i.push({id:Re,name:Yi,color:ni,prog:bd,place:jl,me:!0});for(let[t,e]of Ne)e.racing&&i.push({id:t,name:e.name,color:e.color,prog:e.prog,place:e.place||0});return i.sort((t,e)=>t.place&&e.place?t.place-e.place:t.place?-1:e.place?1:e.prog-t.prog),Dd=vn==="race"&&(Le||Je==="race")?new Map(i.map((t,e)=>[t.id,e+1])):new Map,i}function gw(i,t,e){for(let n of Ne.values()){if(!n.shown)continue;let s=t<(n.ghostTill||0)||Math.abs(R.pos.y-n.car.group.position.y)>1.3?null:Xc({x:R.pos.x,z:R.pos.z,yaw:R.yaw},n);if(!s){n.touchT=Math.max(0,(n.touchT||0)-i*2);continue}let{nx:r,nz:o,depth:a}=s,c=Math.min(a,.9)*(1-Math.exp(-i*22));R.pos.x+=r*c,R.pos.z+=o*c;let l=Math.sin(R.yaw),h=Math.cos(R.yaw),u=l*r+h*o,f=Math.abs(u)<.7,d=(R.vx-n.vx)*r+(R.vz-n.vz)*o,g=Math.min(.3,c*.5+Math.max(0,-d)*.012);if(n.bx=tn.clamp((n.bx||0)-r*g,-.45,.45),n.bz=tn.clamp((n.bz||0)-o*g,-.45,.45),d<1){let m=d<0?-d*(f?.9:.6):0,p=f?(1-Math.max(0,d))*Math.min(1,i*12):0;R.vx+=r*(m+p),R.vz+=o*(m+p)}let x=Math.sign(h*r-l*o)||1;f&&u<0?R.yaw+=x*Math.min(1,-u*4)*1.3*i:u<=-.7&&e&&(R.vx+=h*x*9*i,R.vz-=l*x*9*i),n.touchT=(n.touchT||0)+i,n.touchT>.8&&e&&Math.hypot(R.vx,R.vz)<10&&(n.ghostTill=t+1500,n.touchT=0),-d>4&&bs.emit(R.pos.x-r*1.05,R.pos.y+.5,R.pos.z-o*1.05,R.vx*.5,R.vz*.5,Math.min(14,Math.round(-d))),-d>Xi.from&&(xg(-d*.8,-r,-o),n.bot&&-d>10&&t>(n.hurtAt||0)&&(n.hurtAt=t+400,n.botLost=(n.botLost||0)|Ed(n.yaw,r,o,-d),n.fixAt=t+12e3)),-d>9&&(je=Math.max(je,Math.min(.45,-d/40)),ha<=0&&(sn.burst(-d/35),ha=.35))}}var zg=.5;function xw(i,t){let e=i.buf,n=e[e.length-1],s=n;for(let g=e.length-2;g>=0&&n.t-s.t<90;g--)s=e[g];let r=(n.t-s.t)/1e3,o=Math.min(zg,Math.max(0,(t-n.t)/1e3)),a={x:n.p[0],y:n.p[1],z:n.p[2],r:n.r,s:n.s,n:n.n,b:n.b,vx:0,vz:0};if(r<.02||r>1)return a;let c=(n.p[0]-s.p[0])/r,l=(n.p[2]-s.p[2])/r;if(Math.hypot(c,l)>130)return a;let h=tn.clamp(Math.atan2(Math.sin(n.r-s.r),Math.cos(n.r-s.r))/r,-2,2),u=h*(r+o)*.5,f=Math.cos(u),d=Math.sin(u);return[c,l]=[c*f+l*d,l*f-c*d],a.x+=c*o,a.z+=l*o,a.r+=h*o,t-n.t<900&&(a.vx=c,a.vz=l),a}function _w(i,t){var e;for(let n of Ne.values()){let s=n.buf[n.buf.length-1],r=s&&t-(n.seen||s.t)<3e3?xw(n,t):null,o=n.shown;if(n.shown=!!r,n.car.group.visible=n.shown,!r)continue;n.vx=r.vx,n.vz=r.vz;let a=Math.hypot(r.x-(n.x??r.x),r.z-(n.z??r.z));if(!o||n.x===void 0||a>30)n.x=r.x,n.z=r.z,n.yaw=r.r;else{let x=1-Math.exp(-i*9),m=t-s.t<zg*1e3?i:0;n.x+=n.vx*m,n.z+=n.vz*m,n.x+=(r.x-n.x)*x,n.z+=(r.z-n.z)*x;let p=r.r-n.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),n.yaw+=p*(1-Math.exp(-i*14))}r.x=n.x,r.z=n.z,r.r=n.yaw;let c=Rt.project(r.x,r.z,n.hint);n.hint=c.i,n.ride??(n.ride={});let l=nd(Rt,r.x,r.z,r.r,n.hint,c);ed(n.ride,l.ground+l.ramp,l.ramp,Math.min(i,.05));let h=n.ride.air>0,u=h?-Math.atan2(n.ride.vy,Math.max(10,Math.abs(r.s))):l.pitch,f=n.pitch=(n.pitch??u)+(u-(n.pitch??u))*(h?Math.min(1,i*5):l.ramp>0?1:Math.min(1,i*25));h&&(n.pitch=id(n.pitch,n.ride.y-l.ground)),n.bx=(n.bx||0)*Math.exp(-i*4),n.bz=(n.bz||0)*Math.exp(-i*4),n.ground=l.ground,r.y=n.ride.y,n.car.group.position.set(r.x+n.bx,r.y,r.z+n.bz),n.car.group.rotation.set(h?n.pitch:f,r.r,0,"YXZ");let d=Math.hypot(r.x-ee.position.x,r.z-ee.position.z);W0(n.car,d*(Ms?1:2.2)),n.car.tag&&(n.car.tag.visible=d>11&&d<140),io(n.car,i,r.s,0,!!r.n,!!r.b),n.car.beams.visible=d<90&&!!((e=Rt.under(c.i))!=null&&e.dark),h&&!n.wasFly&&n.ride.vy>2&&d<90&&Bg(r.x,r.y,r.z,r.r),n.wasFly=h,n.botLost&&t>n.fixAt&&(n.botLost=0);let g=s.d||n.botLost||0;if(g!==n.car.lost&&gg(n.car,g,r.x,r.y,r.z,n.vx,n.vz),n.prevYaw!==void 0&&i>0){let x=r.r-n.prevYaw;if(x=Math.atan2(Math.sin(x),Math.cos(x)),Math.abs(x/i)>.9&&Math.abs(r.s)>12)for(n.smokeAcc=(n.smokeAcc||0)+i*24;n.smokeAcc>=1;)n.smokeAcc-=1,Nn.emit(r.x-Math.sin(r.r)*1.4,r.y,r.z-Math.cos(r.r)*1.4,0,0)}n.prevYaw=r.r}}var og=0,xd=0,_d=0,ag=0;function yw(i){var l;if(Nt.cine){let h=Nt.cine;Ge.set(h.pos.x+Math.sin(h.a)*h.r,h.pos.y+3.2,h.pos.z+Math.cos(h.a)*h.r);let u=Rt.project(Ge.x,Ge.z,R.hint),f=Rt.edgeAt(u.i,u.off)+4;if(Math.abs(u.off)>f){let d=Math.sign(u.off)*(Math.abs(u.off)-f);Ge.x-=u.s.x*d,Ge.z-=u.s.z*d}ee.position.lerp(Ge,1-Math.exp(-i*4)),ee.lookAt(h.pos.x,h.pos.y+.8,h.pos.z),ee.fov+=(55-ee.fov)*Math.min(1,i*3),ee.updateProjectionMatrix(),Ud(h.pos);return}let t=R.pos,e=Math.abs(R.fwd)>8?tn.clamp(Math.atan2(R.lat,Math.abs(R.fwd)),-.7,.7):0,n=R.yaw+e*.45-ui;n=Math.atan2(Math.sin(n),Math.cos(n)),ui+=n*(1-Math.exp(-i*5));let s=Math.min(1.3,Math.abs(R.fwd)/ol),r=Math.sin(R.yaw),o=Math.cos(R.yaw);if(Gl===0){let h=i>0?tn.clamp((R.fwd-ag)/i,-40,32):0;ag=R.fwd,xd+=(h*(h>0?.034:.022)-xd)*(1-Math.exp(-i*3.5));let u=5.5+s*.9+xd,f=1.9+s*.12;Ge.set(t.x-Math.sin(ui)*u,t.y+f,t.z-Math.cos(ui)*u);let d=Rt.project(Ge.x,Ge.z,R.hint),g=Rt.edgeAt(d.i,d.off)-.8;if(Math.abs(d.off)>g){let _=Math.sign(d.off)*(Math.abs(d.off)-g);Ge.x-=d.s.x*_,Ge.z-=d.s.z*_}let x=Rt.splitAt(d.i),m=Math.sign((l=R.proj)==null?void 0:l.off)||1;if(x>0&&d.off*m<x+.6){let _=m*(x+.6)-d.off;Ge.x+=d.s.x*_,Ge.z+=d.s.z*_}Ge.y=Math.max(Ge.y,d.y+Rt.rampAt(d.i,d.along,d.off)+1.2),ee.position.lerp(Ge,1-Math.exp(-i*17));let p=Math.sin(R.yaw+e*.5),y=Math.cos(R.yaw+e*.5);ee.lookAt(t.x+p*5,t.y+1.1,t.z+y*5),_d+=(tn.clamp(-R.yawV*R.fwd*8e-4,-.035,.035)-_d)*(1-Math.exp(-i*4)),ee.rotateZ(_d)}else ee.position.set(t.x+r*.4,t.y+1.45,t.z+o*.4),ee.lookAt(t.x+r*20,t.y+1,t.z+o*20);if(je>.01){let h=performance.now()/1e3;ee.position.x+=Math.sin(h*47.3)*Math.sin(h*13.1)*je*.35,ee.position.y+=Math.sin(h*39.7+1.3)*je*.3,je*=Math.exp(-i*7)}else je=0;let a=og+=((R.boosting?1:0)-og)*Math.min(1,i*5),c=Gl?Math.min(80,72+s*6+a*4):62+s*s*13+a*9;ee.fov+=(c-ee.fov)*Math.min(1,i*4),ee.updateProjectionMatrix(),Ud(t)}var $l=Zl.clone().negate(),Nd=new P(0,1,0).cross($l).normalize(),cg=$l.clone().cross(Nd),yd=new P;function Ud(i){let t=oa*2/Md,e=Math.round(i.dot(Nd)/t)*t,n=Math.round(i.dot(cg)/t)*t,s=i.dot($l);yd.copy(Nd).multiplyScalar(e).addScaledVector(cg,n).addScaledVector($l,s),Vn.target.position.copy(yd),Vn.position.copy(yd).addScaledVector(Zl,120)}function vw(i){let t=ti;t.idle+=i,t.idle>4&&!t.drag&&(t.yaw+=i*.22);let e=innerWidth<innerHeight,n=oe?oe.group.position:ws.startPos,s=oe?oe.group.rotation.y:0,r=innerWidth/innerHeight,o=t.dist*(e?1.35:Math.max(1,1.75/r)),a=s+t.yaw,c=Math.cos(t.pitch)*o;ee.position.set(n.x+Math.sin(a)*c,n.y+.55+Math.sin(t.pitch)*o,n.z+Math.cos(a)*c);let l=document.querySelector("#menu .screen:not([hidden])"),u=(l&&!e?l.getBoundingClientRect().right/innerWidth:0)*Math.tan(ee.fov*Math.PI/360)*r*o;Ge.set(Math.cos(a),0,-Math.sin(a)).multiplyScalar(-u),ee.lookAt(n.x+Ge.x,n.y+.6-(e?o*.16:0),n.z+Ge.z),ee.fov!==45&&(ee.fov=45,ee.updateProjectionMatrix()),oe&&io(oe,i,0,0,!1,!1),Ud(n)}var Dl=0,Nl=0,vd=0,lg=0,ra=0;function Mw(i){if(!me||document.hidden||(Nl+=i,vd++,Nl<2))return;let t=Nl/vd*1e3;if(Nl=0,vd=0,Dl){t>Dl*.9&&(ca=!1,ra=t,la()),Dl=0;return}let e=Qn;if(Qn===1&&(lg=t),!(ra&&t<ra*1.4)){if(ra=0,Qn<.85&&t>24&&t>lg*.92){if(qi==="auto"&&!ca){ca=!0,Dl=t,Qn=1,la();return}ra=t,e=1}else t>24&&Qn>.55?e=Math.max(.55,Qn-.1):t<18&&Qn<1&&(e=Math.min(1,Qn+.05));e!==Qn&&(Qn=e,la())}}var Ks=[],Hg=new Oc;function Vg(){requestAnimationFrame(Vg);let i=Math.min(Hg.getDelta(),1/15);Mw(i),Qb(i);let t=fo(),e=Nt.active?Nt.timeScale:1;if(me&&Xe?(dw(i*e,t),Nt.update(i,R),yw(i)):vw(i),_w(i,t),Nn.update(i*e),bs.update(i*e),Kl.update(i*e),ws.update(i*e),Ol.pts.visible=!!Ol.cfg&&!(me&&R.proj&&Rt.under(R.proj.i)),Ol.update(i*e,ee.position,!Ms),pa.update(i*e),ug.update(i),me){Ks.length=0,Xe&&Ks.push({x:R.pos.x,y:R.ground??R.pos.y,z:R.pos.z,yaw:R.yaw});for(let r of Ne.values())r.shown&&Ks.push({x:r.x,y:r.ground??r.car.group.position.y,z:r.z,yaw:r.yaw});let s=Nt.car&&Nt.car.group.visible?Nt.car.group.position:null;s&&Ks.push({x:s.x,y:s.y,z:s.z,yaw:Nt.car.group.rotation.y})}else oe&&(Ks.length=0,Ks.push({x:oe.group.position.x,y:oe.group.position.y,z:oe.group.position.z,yaw:oe.group.rotation.y}));if(Xb.update(Ks),Gb.update(i,me?Math.abs(R.fwd):0,R.boosting),me){let s=[],r=(a,c)=>Dd.has(a)?`${Dd.get(a)} ${c}`:c;for(let[a,c]of Ne)c.shown&&s.push({x:c.x,z:c.z,color:c.color,name:r(a,c.name)});let o=Nt.mapDot();o&&s.push(o),Xe&&s.push({x:R.pos.x,z:R.pos.z,color:ni,me:!0,yaw:R.yaw,name:r(Re,Yi)}),Ut.drawMap(s)}pi.render(de,ee);let n=Math.min(1,Math.max(0,(Math.abs(R.fwd)-34)/28));kd&&Ms&&me&&Wb.render(pi,i,Nt.cine?0:n*.6+(R.boosting?.4:0))}Vg();window.__nrReady=!0;})();
