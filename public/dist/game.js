(()=>{var bg=0,ip=1,Sg=2;var Rm=1,ju=2,Pi=3,hi=0,sn=1,Pe=2,li=0,wr=1,on=2,sp=3,rp=4,Tg=5,Rs=100,wg=101,Ag=102,Rg=103,Cg=104,Ig=200,Pg=201,Lg=202,Dg=203,Uh=204,Bh=205,Ng=206,Ug=207,Bg=208,Og=209,Fg=210,Hg=211,zg=212,kg=213,Gg=214,Oh=0,Fh=1,Hh=2,Ir=3,zh=4,kh=5,Gh=6,Vh=7,Cm=0,Vg=1,Wg=2,is=0,Qu=1,tf=2,ef=3,ea=4,Xg=5,nf=6,sf=7,op="attached",qg="detached",Im=300,Pr=301,Lr=302,Wh=303,Xh=304,Xc=306,an=1e3,An=1001,Fo=1002,rn=1003,rf=1004;var br=1005;var vn=1006,Po=1007;var ci=1008;var Ui=1009,Pm=1010,Lm=1011,Ho=1012,of=1013,Is=1014,jn=1015,In=1016,af=1017,cf=1018,Dr=1020,Dm=35902,Nm=1021,Um=1022,On=1023,Bm=1024,Om=1025,Ar=1026,Nr=1027,lf=1028,hf=1029,Fm=1030,uf=1031;var ff=1033,lc=33776,hc=33777,uc=33778,fc=33779,qh=35840,Yh=35841,Zh=35842,$h=35843,Kh=36196,Jh=37492,jh=37496,Qh=37808,tu=37809,eu=37810,nu=37811,iu=37812,su=37813,ru=37814,ou=37815,au=37816,cu=37817,lu=37818,hu=37819,uu=37820,fu=37821,dc=36492,du=36494,pu=36495,Hm=36283,mu=36284,gu=36285,xu=36286;var Ur=2300,Br=2301,Ql=2302,ap=2400,cp=2401,lp=2402,Yg=2500;var zm=0,qc=1,na=2,Zg=3200,$g=3201;var km=0,Kg=1,ai="",te="srgb",hn="srgb-linear",Yc="linear",pe="srgb";var sr=7680;var hp=519,Jg=512,jg=513,Qg=514,Gm=515,tx=516,ex=517,nx=518,ix=519,yu=35044,Os=35048;var up="300 es",Di=2e3,pc=2001,ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fp=1234567,Lo=Math.PI/180,Or=180/Math.PI;function Fn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function $e(i,t,e){return Math.max(t,Math.min(e,i))}function df(i,t){return(i%t+t)%t}function sx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function rx(i,t,e){return i!==t?(e-i)/(t-i):0}function Do(i,t,e){return(1-e)*i+e*t}function ox(i,t,e,n){return Do(i,t,1-Math.exp(-e*n))}function ax(i,t=1){return t-Math.abs(df(i,t*2)-t)}function cx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ux(i,t){return i+Math.random()*(t-i)}function fx(i){return i*(.5-Math.random())}function dx(i){i!==void 0&&(fp=i);let t=fp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function px(i){return i*Lo}function mx(i){return i*Or}function gx(i){return(i&i-1)===0&&i!==0}function xx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _x(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var un={DEG2RAD:Lo,RAD2DEG:Or,generateUUID:Fn,clamp:$e,euclideanModulo:df,mapLinear:sx,inverseLerp:rx,lerp:Do,damp:ox,pingpong:ax,smoothstep:cx,smootherstep:lx,randInt:hx,randFloat:ux,randFloatSpread:fx,seededRandom:dx,degToRad:px,radToDeg:mx,isPowerOfTwo:gx,ceilPowerOfTwo:xx,floorPowerOfTwo:yx,setQuaternionFromProperEuler:_x,normalize:xe,denormalize:Jn},nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],E=s[1],_=s[4],y=s[7],L=s[2],b=s[5],w=s[8];return r[0]=o*x+a*E+c*L,r[3]=o*m+a*_+c*b,r[6]=o*p+a*y+c*w,r[1]=l*x+h*E+u*L,r[4]=l*m+h*_+u*b,r[7]=l*p+h*y+u*w,r[2]=f*x+d*E+g*L,r[5]=f*m+d*_+g*b,r[8]=f*p+d*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(th.makeScale(t,e)),this}rotate(t){return this.premultiply(th.makeRotation(-t)),this}translate(t,e){return this.premultiply(th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},th=new Zt;function Vm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vx(){let i=zo("canvas");return i.style.display="block",i}var dp={};function Co(i){i in dp||(dp[i]=!0,console.warn(i))}function Mx(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ex(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bx(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?Yc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pp=[.64,.33,.3,.6,.15,.06],mp=[.2126,.7152,.0722],gp=[.3127,.329],xp=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yp=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[hn]:{primaries:pp,whitePoint:gp,transfer:Yc,toXYZ:xp,fromXYZ:yp,luminanceCoefficients:mp,workingColorSpaceConfig:{unpackColorSpace:te},outputColorSpaceConfig:{drawingBufferColorSpace:te}},[te]:{primaries:pp,whitePoint:gp,transfer:pe,toXYZ:xp,fromXYZ:yp,luminanceCoefficients:mp,outputColorSpaceConfig:{drawingBufferColorSpace:te}}});var rr,_u=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rr===void 0&&(rr=zo("canvas")),rr.width=t.width,rr.height=t.height;let n=rr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sx=0,mc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eh(s[o].image)):r.push(eh(s[o]))}else r=eh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_u.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tx=0,Ke=class i extends ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=An,s=An,r=vn,o=ci,a=On,c=Ui,l=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Fn(),this.name="",this.source=new mc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Im)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case an:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case an:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Im;Ke.DEFAULT_ANISOTROPY=1;var ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(d+1)/2,L=(p+1)/2,b=(h+f)/4,w=(u+x)/4,I=(g+m)/4;return _>y&&_>L?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=w/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=I/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=w/r,s=I/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-x)/E,this.z=(f-h)/E,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vu=class extends ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends vu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gc=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mu=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,E=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let L=Math.sqrt(_),b=Math.atan2(L,p*E);m=Math.sin(m*b)/L,a=Math.sin(a*b)/L}let y=a*E;if(c=c*m+f*y,l=l*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_p.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_p.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new A,_p=new We,cn=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),Pa.subVectors(this.max,yo),or.subVectors(t.a,yo),ar.subVectors(t.b,yo),cr.subVectors(t.c,yo),$i.subVectors(ar,or),Ki.subVectors(cr,ar),Ms.subVectors(or,cr);let e=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-Ms.z,Ms.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,Ms.z,0,-Ms.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-Ms.y,Ms.x,0];return!ih(e,or,ar,cr,Pa)||(e=[1,0,0,0,1,0,0,0,1],!ih(e,or,ar,cr,Pa))?!1:(La.crossVectors($i,Ki),e=[La.x,La.y,La.z],ih(e,or,ar,cr,Pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new A,new A,new A,new A,new A,new A,new A,new A],Zn=new A,Ia=new cn,or=new A,ar=new A,cr=new A,$i=new A,Ki=new A,Ms=new A,yo=new A,Pa=new A,La=new A,Es=new A;function ih(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Es.fromArray(i,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=t.dot(Es),l=e.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wx=new cn,_o=new A,sh=new A,Rn=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);let e=_o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_o,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(sh)),this.expandByPoint(_o.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new A,rh=new A,Da=new A,Ji=new A,oh=new A,Na=new A,ah=new A,Fr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rh.copy(t).add(e).multiplyScalar(.5),Da.copy(e).sub(t).normalize(),Ji.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Da),a=Ji.dot(this.direction),c=-Ji.dot(Da),l=Ji.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rh).addScaledVector(Da,f),d}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){oh.subVectors(e,t),Na.subVectors(n,t),ah.crossVectors(oh,Na);let o=this.direction.dot(ah),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,t);let c=a*this.direction.dot(Na.crossVectors(Ji,Na));if(c<0)return null;let l=a*this.direction.dot(oh.cross(Ji));if(l<0||c+l>o)return null;let h=-a*Ji.dot(ah);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ax,t,Rx)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),ji.crossVectors(n,Tn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),ji.crossVectors(n,Tn)),ji.normalize(),Ua.crossVectors(Tn,ji),s[0]=ji.x,s[4]=Ua.x,s[8]=Tn.x,s[1]=ji.y,s[5]=Ua.y,s[9]=Tn.y,s[2]=ji.z,s[6]=Ua.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],E=n[3],_=n[7],y=n[11],L=n[15],b=s[0],w=s[4],I=s[8],M=s[12],v=s[1],C=s[5],N=s[9],D=s[13],z=s[2],G=s[6],H=s[10],Z=s[14],O=s[3],j=s[7],ct=s[11],ht=s[15];return r[0]=o*b+a*v+c*z+l*O,r[4]=o*w+a*C+c*G+l*j,r[8]=o*I+a*N+c*H+l*ct,r[12]=o*M+a*D+c*Z+l*ht,r[1]=h*b+u*v+f*z+d*O,r[5]=h*w+u*C+f*G+d*j,r[9]=h*I+u*N+f*H+d*ct,r[13]=h*M+u*D+f*Z+d*ht,r[2]=g*b+x*v+m*z+p*O,r[6]=g*w+x*C+m*G+p*j,r[10]=g*I+x*N+m*H+p*ct,r[14]=g*M+x*D+m*Z+p*ht,r[3]=E*b+_*v+y*z+L*O,r[7]=E*w+_*C+y*G+L*j,r[11]=E*I+_*N+y*H+L*ct,r[15]=E*M+_*D+y*Z+L*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],E=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,y=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,L=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,b=e*E+n*_+s*y+r*L;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=E*w,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*w,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=_*w,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=y*w,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*w,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*w,t[12]=L*w,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*w,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,E=c*l,_=c*h,y=c*u,L=n.x,b=n.y,w=n.z;return s[0]=(1-(x+p))*L,s[1]=(d+y)*L,s[2]=(g-_)*L,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+p))*b,s[6]=(m+E)*b,s[7]=0,s[8]=(g+_)*w,s[9]=(m-E)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let l=1/r,h=1/o,u=1/a;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Di){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===Di)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===pc)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Di){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,g,x;if(a===Di)g=(o+r)*u,x=-2*u;else if(a===pc)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},lr=new A,$n=new Ut,Ax=new A(0,0,0),Rx=new A(1,1,1),ji=new A,Ua=new A,Tn=new A,vp=new Ut,Mp=new We,Hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var xc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cx=0,Ep=new A,hr=new We,Ai=new Ut,Ba=new A,vo=new A,Ix=new A,Px=new We,bp=new A(1,0,0),Sp=new A(0,1,0),Tp=new A(0,0,1),wp={type:"added"},Lx={type:"removed"},ur={type:"childadded",child:null},ch={type:"childremoved",child:null},we=class i extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new Hn,n=new We,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Zt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(bp,t)}rotateY(t){return this.rotateOnAxis(Sp,t)}rotateZ(t){return this.rotateOnAxis(Tp,t)}translateOnAxis(t,e){return Ep.copy(t).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bp,t)}translateY(t){return this.translateOnAxis(Sp,t)}translateZ(t){return this.translateOnAxis(Tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(vo,Ba,this.up):Ai.lookAt(Ba,vo,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ai),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wp),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lx),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wp),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,Ix),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Px,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};we.DEFAULT_UP=new A(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new A,Ri=new A,lh=new A,Ci=new A,fr=new A,dr=new A,Ap=new A,hh=new A,uh=new A,fh=new A,dh=new ue,ph=new ue,mh=new ue,es=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ri.subVectors(n,e),lh.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Ri),c=Kn.dot(lh),l=Ri.dot(Ri),h=Ri.dot(lh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,n),mh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dh,r.x),o.addScaledVector(ph,r.y),o.addScaledVector(mh,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ri.subVectors(t,e),Kn.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Kn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),dr.subVectors(r,n),hh.subVectors(t,n);let c=fr.dot(hh),l=dr.dot(hh);if(c<=0&&l<=0)return e.copy(n);uh.subVectors(t,s);let h=fr.dot(uh),u=dr.dot(uh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(fr,o);fh.subVectors(t,r);let d=fr.dot(fh),g=dr.dot(fh);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(dr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ap.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Ap,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function gh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=df(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=gh(o,r,t+1/3),this.g=gh(o,r,t),this.b=gh(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=te){let n=Wm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=te){return Qt.fromWorkingColorSpace(nn.copy(this),t),Math.round($e(nn.r*255,0,255))*65536+Math.round($e(nn.g*255,0,255))*256+Math.round($e(nn.b*255,0,255))}getHexString(t=te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=te){Qt.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Oa);let n=Do(Qi.h,Oa.h,e),s=Do(Qi.s,Oa.s,e),r=Do(Qi.l,Oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ut;ut.NAMES=Wm;var Dx=0,Mn=class extends ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Fn(),this.name="",this.blending=wr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uh,this.blendDst=Bh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uh&&(n.blendSrc=this.blendSrc),this.blendDst!==Bh&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ae=class extends Mn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Cm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new A,Fa=new nt,le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yu&&(t.usage=this.usage),t}};var yc=class extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _c=class extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nx=0,Bn=new Ut,xh=new we,pr=new A,wn=new cn,Mo=new cn,Ze=new A,he=class i extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vm(t)?_c:yc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(wn.min,Mo.min),wn.expandByPoint(Ze),Ze.addVectors(wn.max,Mo.max),wn.expandByPoint(Ze)):(wn.expandByPoint(Mo.min),wn.expandByPoint(Mo.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(t,l),Ze.add(pr)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new A,c[I]=new A;let l=new A,h=new A,u=new A,f=new nt,d=new nt,g=new nt,x=new A,m=new A;function p(I,M,v){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[I].add(x),a[M].add(x),a[v].add(x),c[I].add(m),c[M].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,M=E.length;I<M;++I){let v=E[I],C=v.start,N=v.count;for(let D=C,z=C+N;D<z;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new A,y=new A,L=new A,b=new A;function w(I){L.fromBufferAttribute(s,I),b.copy(L);let M=a[I];_.copy(M),_.sub(L.multiplyScalar(L.dot(M))).normalize(),y.crossVectors(b,M);let C=y.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,C)}for(let I=0,M=E.length;I<M;++I){let v=E[I],C=v.start,N=v.count;for(let D=C,z=C+N;D<z;D+=3)w(t.getX(D+0)),w(t.getX(D+1)),w(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new le(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rp=new Ut,bs=new Fr,Ha=new Rn,Cp=new A,za=new A,ka=new A,Ga=new A,yh=new A,Va=new A,Ip=new A,Wa=new A,Dt=class extends we{constructor(t=new he,e=new ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(yh.fromBufferAttribute(u,t),o?Va.addScaledVector(yh,h):Va.addScaledVector(yh.sub(e),h))}e.add(Va)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Ha.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Ha,Cp)===null||bs.origin.distanceToSquared(Cp)>(t.far-t.near)**2))&&(Rp.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,L=_;y<L;y+=3){let b=a.getX(y),w=a.getX(y+1),I=a.getX(y+2);s=Xa(this,p,t,n,l,h,u,b,w,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let E=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=Xa(this,o,t,n,l,h,u,E,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,L=_;y<L;y+=3){let b=y,w=y+1,I=y+2;s=Xa(this,p,t,n,l,h,u,b,w,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let E=m,_=m+1,y=m+2;s=Xa(this,o,t,n,l,h,u,E,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ux(i,t,e,n,s,r,o,a){let c;if(t.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===hi,a),c===null)return null;Wa.copy(a),Wa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Wa);return l<e.near||l>e.far?null:{distance:l,point:Wa.clone(),object:i}}function Xa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,za),i.getVertexPosition(c,ka),i.getVertexPosition(l,Ga);let h=Ux(i,t,e,n,za,ka,Ga,Ip);if(h){let u=new A;es.getBarycoord(Ip,za,ka,Ga,u),s&&(h.uv=es.getInterpolatedAttribute(s,a,c,l,u,new nt)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,c,l,u,new nt)),o&&(h.normal=es.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new A,materialIndex:0};es.getNormal(za,ka,Ga,f.normal),h.face=f,h.barycoord=u}return h}var st=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(x,m,p,E,_,y,L,b,w,I,M){let v=y/w,C=L/I,N=y/2,D=L/2,z=b/2,G=w+1,H=I+1,Z=0,O=0,j=new A;for(let ct=0;ct<H;ct++){let ht=ct*C-D;for(let Ct=0;Ct<G;Ct++){let zt=Ct*v-N;j[x]=zt*E,j[m]=ht*_,j[p]=z,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(Ct/w),u.push(1-ct/I),Z+=1}}for(let ct=0;ct<I;ct++)for(let ht=0;ht<w;ht++){let Ct=f+ht+G*ct,zt=f+ht+G*(ct+1),Y=f+(ht+1)+G*(ct+1),lt=f+(ht+1)+G*ct;c.push(Ct,zt,lt),c.push(zt,Y,lt),O+=6}a.addGroup(d,O,M),d+=O,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Hr(i[e]);for(let s in n)t[s]=n[s]}return t}function Bx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xm(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var fi={clone:Hr,merge:pn},Ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Mn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ox,this.fragmentShader=Fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=Bx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vc=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new A,Pp=new nt,Lp=new nt,Ve=class extends vc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Pp,Lp),e.subVectors(Lp,Pp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mr=-90,gr=1,Eu=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new Ve(mr,gr,t,e);r.layers=this.layers,this.add(r);let o=new Ve(mr,gr,t,e);o.layers=this.layers,this.add(o);let a=new Ve(mr,gr,t,e);a.layers=this.layers,this.add(a);let c=new Ve(mr,gr,t,e);c.layers=this.layers,this.add(c);let l=new Ve(mr,gr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===pc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mc=class extends Ke{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Pr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bu=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new st(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:li});r.uniforms.tEquirect.value=e;let o=new Dt(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=vn),new Eu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_h=new A,Hx=new A,zx=new Zt,Li=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_h.subVectors(n,e).cross(Hx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_h),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zx.getNormalMatrix(t),s=this.coplanarPoint(_h).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new Rn,qa=new A,ko=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],E=s[13],_=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,m-d,y-p).normalize(),n[1].setComponents(c+r,f+l,m+d,y+p).normalize(),n[2].setComponents(c+o,f+h,m+g,y+E).normalize(),n[3].setComponents(c-o,f-h,m-g,y-E).normalize(),n[4].setComponents(c-a,f-u,m-x,y-_).normalize(),e===Di)n[5].setComponents(c+a,f+u,m+x,y+_).normalize();else if(e===pc)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qa.x=s.normal.x>0?t.max.x:t.min.x,qa.y=s.normal.y>0?t.max.y:t.min.y,qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kx(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ae=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let E=p*f-o;for(let _=0;_<l;_++){let y=_*u-r;g.push(y,-E,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let _=E+l*p,y=E+l*(p+1),L=E+1+l*(p+1),b=E+1+l*p;d.push(_,y,b),d.push(y,L,b)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vx=`#ifdef USE_ALPHAHASH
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
#endif`,Wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zx=`#ifdef USE_AOMAP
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
#endif`,$x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kx=`#ifdef USE_BATCHING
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
#endif`,Jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ty=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ey=`#ifdef USE_IRIDESCENCE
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
#endif`,ny=`#ifdef USE_BUMPMAP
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ly=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uy=`#define PI 3.141592653589793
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
} // validated`,fy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dy=`vec3 transformedNormal = objectNormal;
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
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,my=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",_y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sy=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ry=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cy=`#ifdef USE_GRADIENTMAP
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
}`,Iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dy=`uniform bool receiveShadow;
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
#endif`,Ny=`#ifdef USE_ENVMAP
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
#endif`,Uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hy=`PhysicalMaterial material;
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
#endif`,zy=`struct PhysicalMaterial {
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
}`,ky=`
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
#endif`,Gy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jy=`#if defined( USE_POINTS_UV )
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
#endif`,jy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h_=`#ifdef USE_NORMALMAP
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
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,__=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,C_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,P_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`#include <common>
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
}`,Z_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define MATCAP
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
}`,ov=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,cv=`#define NORMAL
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
}`,lv=`#define PHONG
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
}`,hv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,yv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,vv=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Gx,alphahash_pars_fragment:Vx,alphamap_fragment:Wx,alphamap_pars_fragment:Xx,alphatest_fragment:qx,alphatest_pars_fragment:Yx,aomap_fragment:Zx,aomap_pars_fragment:$x,batching_pars_vertex:Kx,batching_vertex:Jx,begin_vertex:jx,beginnormal_vertex:Qx,bsdfs:ty,iridescence_fragment:ey,bumpmap_pars_fragment:ny,clipping_planes_fragment:iy,clipping_planes_pars_fragment:sy,clipping_planes_pars_vertex:ry,clipping_planes_vertex:oy,color_fragment:ay,color_pars_fragment:cy,color_pars_vertex:ly,color_vertex:hy,common:uy,cube_uv_reflection_fragment:fy,defaultnormal_vertex:dy,displacementmap_pars_vertex:py,displacementmap_vertex:my,emissivemap_fragment:gy,emissivemap_pars_fragment:xy,colorspace_fragment:yy,colorspace_pars_fragment:_y,envmap_fragment:vy,envmap_common_pars_fragment:My,envmap_pars_fragment:Ey,envmap_pars_vertex:by,envmap_physical_pars_fragment:Ny,envmap_vertex:Sy,fog_vertex:Ty,fog_pars_vertex:wy,fog_fragment:Ay,fog_pars_fragment:Ry,gradientmap_pars_fragment:Cy,lightmap_pars_fragment:Iy,lights_lambert_fragment:Py,lights_lambert_pars_fragment:Ly,lights_pars_begin:Dy,lights_toon_fragment:Uy,lights_toon_pars_fragment:By,lights_phong_fragment:Oy,lights_phong_pars_fragment:Fy,lights_physical_fragment:Hy,lights_physical_pars_fragment:zy,lights_fragment_begin:ky,lights_fragment_maps:Gy,lights_fragment_end:Vy,logdepthbuf_fragment:Wy,logdepthbuf_pars_fragment:Xy,logdepthbuf_pars_vertex:qy,logdepthbuf_vertex:Yy,map_fragment:Zy,map_pars_fragment:$y,map_particle_fragment:Ky,map_particle_pars_fragment:Jy,metalnessmap_fragment:jy,metalnessmap_pars_fragment:Qy,morphinstance_vertex:t_,morphcolor_vertex:e_,morphnormal_vertex:n_,morphtarget_pars_vertex:i_,morphtarget_vertex:s_,normal_fragment_begin:r_,normal_fragment_maps:o_,normal_pars_fragment:a_,normal_pars_vertex:c_,normal_vertex:l_,normalmap_pars_fragment:h_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:g_,premultiplied_alpha_fragment:x_,project_vertex:y_,dithering_fragment:__,dithering_pars_fragment:v_,roughnessmap_fragment:M_,roughnessmap_pars_fragment:E_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:S_,shadowmap_vertex:T_,shadowmask_pars_fragment:w_,skinbase_vertex:A_,skinning_pars_vertex:R_,skinning_vertex:C_,skinnormal_vertex:I_,specularmap_fragment:P_,specularmap_pars_fragment:L_,tonemapping_fragment:D_,tonemapping_pars_fragment:N_,transmission_fragment:U_,transmission_pars_fragment:B_,uv_pars_fragment:O_,uv_pars_vertex:F_,uv_vertex:H_,worldpos_vertex:z_,background_vert:k_,background_frag:G_,backgroundCube_vert:V_,backgroundCube_frag:W_,cube_vert:X_,cube_frag:q_,depth_vert:Y_,depth_frag:Z_,distanceRGBA_vert:$_,distanceRGBA_frag:K_,equirect_vert:J_,equirect_frag:j_,linedashed_vert:Q_,linedashed_frag:tv,meshbasic_vert:ev,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:ov,meshnormal_vert:av,meshnormal_frag:cv,meshphong_vert:lv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:fv,meshtoon_vert:dv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:xv,shadow_frag:yv,sprite_vert:_v,sprite_frag:vv},gt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},oi={basic:{uniforms:pn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:pn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ut(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:pn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:pn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:pn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new ut(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:pn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:pn([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:pn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:pn([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:pn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:pn([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:pn([gt.common,gt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:pn([gt.lights,gt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};oi.physical={uniforms:pn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Ya={r:0,b:0,g:0},Ts=new Hn,Mv=new Ut;function Ev(i,t,e,n,s,r,o){let a=new ut(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(E){let _=E.isScene===!0?E.background:null;return _&&_.isTexture&&(_=(E.backgroundBlurriness>0?e:t).get(_)),_}function x(E){let _=!1,y=g(E);y===null?p(a,c):y&&y.isColor&&(p(y,1),_=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===Xc)?(h===void 0&&(h=new Dt(new st(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Hr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(_.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(Ts)),h.material.toneMapped=Qt.getTransfer(y.colorSpace)!==pe,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Dt(new Ae(2,2),new Le({name:"BackgroundMaterial",uniforms:Hr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(y.colorSpace)!==pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,_){E.getRGB(Ya,Xm(i)),n.buffers.color.setClear(Ya.r,Ya.g,Ya.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:x,addToRenderList:m}}function bv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,C,N,D,z){let G=!1,H=u(D,N,C);r!==H&&(r=H,l(r.object)),G=d(v,D,N,z),G&&g(v,D,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(v,C,N,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,N){let D=N.wireframe===!0,z=n[v.id];z===void 0&&(z={},n[v.id]=z);let G=z[C.id];G===void 0&&(G={},z[C.id]=G);let H=G[D];return H===void 0&&(H=f(c()),G[D]=H),H}function f(v){let C=[],N=[],D=[];for(let z=0;z<e;z++)C[z]=0,N[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:D,object:v,attributes:{},index:null}}function d(v,C,N,D){let z=r.attributes,G=C.attributes,H=0,Z=N.getAttributes();for(let O in Z)if(Z[O].location>=0){let ct=z[O],ht=G[O];if(ht===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),ct===void 0||ct.attribute!==ht||ht&&ct.data!==ht.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(v,C,N,D){let z={},G=C.attributes,H=0,Z=N.getAttributes();for(let O in Z)if(Z[O].location>=0){let ct=G[O];ct===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor));let ht={};ht.attribute=ct,ct&&ct.data&&(ht.data=ct.data),z[O]=ht,H++}r.attributes=z,r.attributesNum=H,r.index=D}function x(){let v=r.newAttributes;for(let C=0,N=v.length;C<N;C++)v[C]=0}function m(v){p(v,0)}function p(v,C){let N=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;N[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),z[v]!==C&&(i.vertexAttribDivisor(v,C),z[v]=C)}function E(){let v=r.newAttributes,C=r.enabledAttributes;for(let N=0,D=C.length;N<D;N++)C[N]!==v[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function _(v,C,N,D,z,G,H){H===!0?i.vertexAttribIPointer(v,C,N,z,G):i.vertexAttribPointer(v,C,N,D,z,G)}function y(v,C,N,D){x();let z=D.attributes,G=N.getAttributes(),H=C.defaultAttributeValues;for(let Z in G){let O=G[Z];if(O.location>=0){let j=z[Z];if(j===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let ct=j.normalized,ht=j.itemSize,Ct=t.get(j);if(Ct===void 0)continue;let zt=Ct.buffer,Y=Ct.type,lt=Ct.bytesPerElement,Mt=Y===i.INT||Y===i.UNSIGNED_INT||j.gpuType===of;if(j.isInterleavedBufferAttribute){let q=j.data,K=q.stride,xt=j.offset;if(q.isInstancedInterleavedBuffer){for(let Et=0;Et<O.locationSize;Et++)p(O.location+Et,q.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Et=0;Et<O.locationSize;Et++)m(O.location+Et);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Et=0;Et<O.locationSize;Et++)_(O.location+Et,ht/O.locationSize,Y,ct,K*lt,(xt+ht/O.locationSize*Et)*lt,Mt)}else{if(j.isInstancedBufferAttribute){for(let q=0;q<O.locationSize;q++)p(O.location+q,j.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let q=0;q<O.locationSize;q++)m(O.location+q);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let q=0;q<O.locationSize;q++)_(O.location+q,ht/O.locationSize,Y,ct,ht*lt,ht/O.locationSize*q*lt,Mt)}}else if(H!==void 0){let ct=H[Z];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(O.location,ct);break;case 3:i.vertexAttrib3fv(O.location,ct);break;case 4:i.vertexAttrib4fv(O.location,ct);break;default:i.vertexAttrib1fv(O.location,ct)}}}}E()}function L(){I();for(let v in n){let C=n[v];for(let N in C){let D=C[N];for(let z in D)h(D[z].object),delete D[z];delete C[N]}delete n[v]}}function b(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let N in C){let D=C[N];for(let z in D)h(D[z].object),delete D[z];delete C[N]}delete n[v.id]}function w(v){for(let C in n){let N=n[C];if(N[v.id]===void 0)continue;let D=N[v.id];for(let z in D)h(D[z].object),delete D[z];delete N[v.id]}}function I(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function Sv(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Tv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==On&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let I=w===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ui&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==jn&&!I)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:L,maxSamples:b}}function wv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Li,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,_=E*4,y=p.clippingState||null;c.value=y,y=h(g,f,_,d);for(let L=0;L!==_;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Av(i){let t=new WeakMap;function e(o,a){return a===Wh?o.mapping=Pr:a===Xh&&(o.mapping=Lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wh||a===Xh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bu(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var rs=class extends vc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sr=4,Dp=[.125,.215,.35,.446,.526,.582],Cs=20,vh=new rs,Np=new ut,Mh=null,Eh=0,bh=0,Sh=!1,As=(1+Math.sqrt(5))/2,xr=1/As,Up=[new A(-As,xr,0),new A(As,xr,0),new A(-xr,0,As),new A(xr,0,As),new A(0,As,-xr),new A(0,As,xr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Mh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mh,Eh,bh),this._renderer.xr.enabled=Sh,t.scissorTest=!1,Za(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pr||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:In,format:On,colorSpace:hn,depthBuffer:!1},s=Bp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rv(r)),this._blurMaterial=Cv(r,t,e)}return s}_compileMaterial(t){let e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,vh)}_sceneToCubeUV(t,e,n,s){let a=new Ve(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Np),h.toneMapping=is,h.autoClear=!1;let d=new ae({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new Dt(new st,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Np),x=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Za(s,E*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Pr||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Za(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,vh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Up[(s-r-1)%Up.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Dt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Cs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Cs;m>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);let p=[],E=0;for(let w=0;w<Cs;++w){let I=w/x,M=Math.exp(-I*I/2);p.push(M),w===0?E+=M:w<m&&(E+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[s],L=3*y*(s>_-Sr?s-_+Sr:0),b=4*(this._cubeSize-y);Za(e,L,b,3*y,2*y),c.setRenderTarget(e),c.render(u,vh)}};function Rv(i){let t=[],e=[],n=[],s=i,r=i-Sr+1+Dp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Sr?c=Dp[o-i+Sr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,E=new Float32Array(x*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,I=b>2?0:-1,M=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];E.set(M,x*g*b),_.set(f,m*g*b);let v=[b,b,b,b,b,b];y.set(v,p*g*b)}let L=new he;L.setAttribute("position",new le(E,x)),L.setAttribute("uv",new le(_,m)),L.setAttribute("faceIndex",new le(y,p)),t.push(L),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bp(i,t,e){let n=new Je(i,t,e);return n.texture.mapping=Xc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Za(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cv(i,t,e){let n=new Float32Array(Cs),s=new A(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pf(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Op(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pf(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Fp(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function pf(){return`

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
	`}function Iv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wh||c===Xh,h=c===Pr||c===Lr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new zr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new zr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Pv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lv(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let E=d.array;x=d.version;for(let _=0,y=E.length;_<y;_+=3){let L=E[_+0],b=E[_+1],w=E[_+2];f.push(L,b,b,w,w,L)}}else if(g!==void 0){let E=g.array;x=g.version;for(let _=0,y=E.length/3-1;_<y;_+=3){let L=_+0,b=_+1,w=_+2;f.push(L,b,b,w,w,L)}}else return;let m=new(Vm(f)?_c:yc)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Dv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*x[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Nv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Uv(i,t,e){let n=new WeakMap,s=new ue;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*L*4*u),w=new gc(b,y,L,u);w.type=jn,w.needsUpdate=!0;let I=_*4;for(let v=0;v<u;v++){let C=m[v],N=p[v],D=E[v],z=y*L*4*v;for(let G=0;G<C.count;G++){let H=G*I;d===!0&&(s.fromBufferAttribute(C,G),b[z+H+0]=s.x,b[z+H+1]=s.y,b[z+H+2]=s.z,b[z+H+3]=0),g===!0&&(s.fromBufferAttribute(N,G),b[z+H+4]=s.x,b[z+H+5]=s.y,b[z+H+6]=s.z,b[z+H+7]=0),x===!0&&(s.fromBufferAttribute(D,G),b[z+H+8]=s.x,b[z+H+9]=s.y,b[z+H+10]=s.z,b[z+H+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new nt(y,L)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Bv(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ec=class extends Ke{constructor(t,e,n,s,r,o,a,c,l,h=Ar){if(h!==Ar&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ar&&(n=Is),n===void 0&&h===Nr&&(n=Dr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ym=new Ke,Hp=new Ec(1,1),Zm=new gc,$m=new Mu,Km=new Mc,zp=[],kp=[],Gp=new Float32Array(16),Vp=new Float32Array(9),Wp=new Float32Array(4);function $r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zp[s];if(r===void 0&&(r=new Float32Array(s),zp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=kp[t];e===void 0&&(e=new Int32Array(t),kp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ov(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function kv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Wp.set(n),i.uniformMatrix2fv(this.addr,!1,Wp),qe(e,n)}}function Gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Vp.set(n),i.uniformMatrix3fv(this.addr,!1,Vp),qe(e,n)}}function Vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Gp.set(n),i.uniformMatrix4fv(this.addr,!1,Gp),qe(e,n)}}function Wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function Zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hp.compareFunction=Gm,r=Hp):r=Ym,e.setTexture2D(t||r,s)}function Qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$m,s)}function tM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Km,s)}function eM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zm,s)}function nM(i){switch(i){case 5126:return Ov;case 35664:return Fv;case 35665:return Hv;case 35666:return zv;case 35674:return kv;case 35675:return Gv;case 35676:return Vv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return $v;case 36295:return Kv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return eM}}function iM(i,t){i.uniform1fv(this.addr,t)}function sM(i,t){let e=$r(t,this.size,2);i.uniform2fv(this.addr,e)}function rM(i,t){let e=$r(t,this.size,3);i.uniform3fv(this.addr,e)}function oM(i,t){let e=$r(t,this.size,4);i.uniform4fv(this.addr,e)}function aM(i,t){let e=$r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cM(i,t){let e=$r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lM(i,t){let e=$r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hM(i,t){i.uniform1iv(this.addr,t)}function uM(i,t){i.uniform2iv(this.addr,t)}function fM(i,t){i.uniform3iv(this.addr,t)}function dM(i,t){i.uniform4iv(this.addr,t)}function pM(i,t){i.uniform1uiv(this.addr,t)}function mM(i,t){i.uniform2uiv(this.addr,t)}function gM(i,t){i.uniform3uiv(this.addr,t)}function xM(i,t){i.uniform4uiv(this.addr,t)}function yM(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ym,r[o])}function _M(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$m,r[o])}function vM(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Km,r[o])}function MM(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zm,r[o])}function EM(i){switch(i){case 5126:return iM;case 35664:return sM;case 35665:return rM;case 35666:return oM;case 35674:return aM;case 35675:return cM;case 35676:return lM;case 5124:case 35670:return hM;case 35667:case 35671:return uM;case 35668:case 35672:return fM;case 35669:case 35673:return dM;case 5125:return pM;case 36294:return mM;case 36295:return gM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return _M;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return MM}}var Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nM(e.type)}},Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=EM(e.type)}},wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Xp(i,t){i.seq.push(t),i.map[t.id]=t}function bM(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xp(e,l===void 0?new Su(a,i,t):new Tu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new wu(a),Xp(e,u)),e=u}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);bM(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var SM=37297,TM=0;function wM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yp=new Zt;function AM(i){Qt._getMatrix(Yp,Qt.workingColorSpace,i);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Yc:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+wM(i.getShaderSource(t),o)}else return s}function RM(i,t){let e=AM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function CM(i,t){let e;switch(t){case Qu:e="Linear";break;case tf:e="Reinhard";break;case ef:e="Cineon";break;case ea:e="ACESFilmic";break;case nf:e="AgX";break;case sf:e="Neutral";break;case Xg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $a=new A;function IM(){Qt.getLuminanceCoefficients($a);let i=$a.x.toFixed(4),t=$a.y.toFixed(4),e=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function LM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function DM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Io(i){return i!==""}function $p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var NM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(NM,BM)}var UM=new Map;function BM(i,t){let e=Jt[t];if(e===void 0){let n=UM.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Au(e)}var OM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jp(i){return i.replace(OM,FM)}function FM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function HM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rm?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function zM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pr:case Lr:t="ENVMAP_TYPE_CUBE";break;case Xc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kM(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Lr&&(t="ENVMAP_MODE_REFRACTION"),t}function GM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cm:t="ENVMAP_BLENDING_MULTIPLY";break;case Vg:t="ENVMAP_BLENDING_MIX";break;case Wg:t="ENVMAP_BLENDING_ADD";break}return t}function VM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function WM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=HM(e),l=zM(e),h=kM(e),u=GM(e),f=VM(e),d=PM(e),g=LM(r),x=s.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Io).join(`
`),p.length>0&&(p+=`
`)):(m=[jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),p=[jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?Jt.tonemapping_pars_fragment:"",e.toneMapping!==is?CM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,RM("linearToOutputTexel",e.outputColorSpace),IM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),o=Au(o),o=$p(o,e),o=Kp(o,e),a=Au(a),a=$p(a,e),a=Kp(a,e),o=Jp(o),a=Jp(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===up?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===up?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=E+m+o,y=E+p+a,L=qp(s,s.VERTEX_SHADER,_),b=qp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,L),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(L).trim(),z=s.getShaderInfoLog(b).trim(),G=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,b);else{let Z=Zp(s,L,"vertex"),O=Zp(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+Z+`
`+O)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||z==="")&&(H=!1);H&&(C.diagnostics={runnable:G,programLog:N,vertexShader:{log:D,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(L),s.deleteShader(b),I=new Cr(s,x),M=DM(s,x)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,SM)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=TM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=b,this}var XM=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=XM++,this.code=t,this.usedTimes=0}};function qM(i,t,e,n,s,r,o){let a=new xc,c=new Ru,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,C,N,D){let z=N.fog,G=D.geometry,H=M.isMeshStandardMaterial?N.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),O=Z&&Z.mapping===Xc?Z.image.height:null,j=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ht=ct!==void 0?ct.length:0,Ct=0;G.morphAttributes.position!==void 0&&(Ct=1),G.morphAttributes.normal!==void 0&&(Ct=2),G.morphAttributes.color!==void 0&&(Ct=3);let zt,Y,lt,Mt;if(j){let ge=oi[j];zt=ge.vertexShader,Y=ge.fragmentShader}else zt=M.vertexShader,Y=M.fragmentShader,c.update(M),lt=c.getVertexShaderID(M),Mt=c.getFragmentShaderID(M);let q=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),xt=D.isInstancedMesh===!0,Et=D.isBatchedMesh===!0,Gt=!!M.map,J=!!M.matcap,at=!!Z,P=!!M.aoMap,It=!!M.lightMap,rt=!!M.bumpMap,_t=!!M.normalMap,dt=!!M.displacementMap,kt=!!M.emissiveMap,wt=!!M.metalnessMap,R=!!M.roughnessMap,S=M.anisotropy>0,k=M.clearcoat>0,Q=M.dispersion>0,ot=M.iridescence>0,tt=M.sheen>0,Nt=M.transmission>0,yt=S&&!!M.anisotropyMap,Rt=k&&!!M.clearcoatMap,re=k&&!!M.clearcoatNormalMap,ft=k&&!!M.clearcoatRoughnessMap,Pt=ot&&!!M.iridescenceMap,Vt=ot&&!!M.iridescenceThicknessMap,Wt=tt&&!!M.sheenColorMap,Lt=tt&&!!M.sheenRoughnessMap,oe=!!M.specularMap,Kt=!!M.specularColorMap,be=!!M.specularIntensityMap,U=Nt&&!!M.transmissionMap,vt=Nt&&!!M.thicknessMap,$=!!M.gradientMap,it=!!M.alphaMap,Tt=M.alphaTest>0,bt=!!M.alphaHash,qt=!!M.extensions,He=is;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(He=i.toneMapping);let tn={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:zt,fragmentShader:Y,defines:M.defines,customVertexShaderID:lt,customFragmentShaderID:Mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Et,batchingColor:Et&&D._colorsTexture!==null,instancing:xt,instancingColor:xt&&D.instanceColor!==null,instancingMorph:xt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:hn,alphaToCoverage:!!M.alphaToCoverage,map:Gt,matcap:J,envMap:at,envMapMode:at&&Z.mapping,envMapCubeUVHeight:O,aoMap:P,lightMap:It,bumpMap:rt,normalMap:_t,displacementMap:f&&dt,emissiveMap:kt,normalMapObjectSpace:_t&&M.normalMapType===Kg,normalMapTangentSpace:_t&&M.normalMapType===km,metalnessMap:wt,roughnessMap:R,anisotropy:S,anisotropyMap:yt,clearcoat:k,clearcoatMap:Rt,clearcoatNormalMap:re,clearcoatRoughnessMap:ft,dispersion:Q,iridescence:ot,iridescenceMap:Pt,iridescenceThicknessMap:Vt,sheen:tt,sheenColorMap:Wt,sheenRoughnessMap:Lt,specularMap:oe,specularColorMap:Kt,specularIntensityMap:be,transmission:Nt,transmissionMap:U,thicknessMap:vt,gradientMap:$,opaque:M.transparent===!1&&M.blending===wr&&M.alphaToCoverage===!1,alphaMap:it,alphaTest:Tt,alphaHash:bt,combine:M.combine,mapUv:Gt&&x(M.map.channel),aoMapUv:P&&x(M.aoMap.channel),lightMapUv:It&&x(M.lightMap.channel),bumpMapUv:rt&&x(M.bumpMap.channel),normalMapUv:_t&&x(M.normalMap.channel),displacementMapUv:dt&&x(M.displacementMap.channel),emissiveMapUv:kt&&x(M.emissiveMap.channel),metalnessMapUv:wt&&x(M.metalnessMap.channel),roughnessMapUv:R&&x(M.roughnessMap.channel),anisotropyMapUv:yt&&x(M.anisotropyMap.channel),clearcoatMapUv:Rt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(M.sheenRoughnessMap.channel),specularMapUv:oe&&x(M.specularMap.channel),specularColorMapUv:Kt&&x(M.specularColorMap.channel),specularIntensityMapUv:be&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:vt&&x(M.thicknessMap.channel),alphaMapUv:it&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(_t||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Gt||it),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:K,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Ct,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Gt&&M.map.isVideoTexture===!0&&Qt.getTransfer(M.map.colorSpace)===pe,decodeVideoTextureEmissive:kt&&M.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(M.emissiveMap.colorSpace)===pe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pe,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&M.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tn.vertexUv1s=l.has(1),tn.vertexUv2s=l.has(2),tn.vertexUv3s=l.has(3),l.clear(),tn}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(E(v,M),_(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function E(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function _(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let v=g[M.type],C;if(v){let N=oi[v];C=fi.clone(N.uniforms)}else C=M.uniforms;return C}function L(M,v){let C;for(let N=0,D=h.length;N<D;N++){let z=h[N];if(z.cacheKey===v){C=z,++C.usedTimes;break}}return C===void 0&&(C=new WM(i,v,M,r),h.push(C)),C}function b(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function w(M){c.remove(M)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:I}}function YM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ZM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||ZM),n.length>1&&n.sort(f||Qp),s.length>1&&s.sort(f||Qp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function $M(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tm,i.set(n,[o])):s>=r.length?(o=new tm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function KM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new ut};break;case"SpotLight":e={position:new A,direction:new A,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function JM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jM=0;function QM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tE(i){let t=new KM,e=JM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new Ut,o=new Ut;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,E=0,_=0,y=0,L=0,b=0,w=0;l.sort(QM);for(let M=0,v=l.length;M<v;M++){let C=l[M],N=C.color,D=C.intensity,z=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*D,u+=N.g*D,f+=N.b*D;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],D);w++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,O=e.get(C);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=C.shadow.matrix,E++}n.directional[d]=H,d++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(N).multiplyScalar(D),H.distance=z,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[x]=H;let Z=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,Z.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[x]=Z.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=G,y++}x++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(N).multiplyScalar(D),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let Z=C.shadow,O=e.get(C);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,O.shadowCameraNear=Z.camera.near,O.shadowCameraFar=Z.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=H,g++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(D),H.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==_||I.numSpotShadows!==y||I.numSpotMaps!==L||I.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+L-b,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=_,I.numSpotShadows=y,I.numSpotMaps=L,I.numLightProbes=w,n.version=jM++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function em(i){let t=new tE(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function eE(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new em(i),t.set(s,[a])):r>=o.length?(a=new em(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Iu=class extends Mn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pu=class extends Mn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},nE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iE=`uniform sampler2D shadow_pass;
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
}`;function sE(i,t,e){let n=new ko,s=new nt,r=new nt,o=new ue,a=new Iu({depthPacking:$g}),c=new Pu,l={},h=e.maxTextureSize,u={[hi]:sn,[sn]:hi,[Pe]:Pe},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:nE,fragmentShader:iE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rm;let p=this.type;this.render=function(b,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(li),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==Pi&&this.type===Pi,z=p===Pi&&this.type!==Pi;for(let G=0,H=b.length;G<H;G++){let Z=b[G],O=Z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();if(s.multiply(j),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,O.mapSize.y=r.y)),O.map===null||D===!0||z===!0){let ht=this.type!==Pi?{minFilter:rn,magFilter:rn}:{};O.map!==null&&O.map.dispose(),O.map=new Je(s.x,s.y,ht),O.map.texture.name=Z.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let ct=O.getViewportCount();for(let ht=0;ht<ct;ht++){let Ct=O.getViewport(ht);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),N.viewport(o),O.updateMatrices(Z,ht),n=O.getFrustum(),y(w,I,O.camera,Z,this.type)}O.isPointLightShadow!==!0&&this.type===Pi&&E(O,I),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,C)};function E(b,w){let I=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Je(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,I,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,I,d,x,null)}function _(b,w,I,M){let v=null,C=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)v=C;else if(v=I.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let N=v.uuid,D=w.uuid,z=l[N];z===void 0&&(z={},l[N]=z);let G=z[D];G===void 0&&(G=v.clone(),z[D]=G,w.addEventListener("dispose",L)),v=G}if(v.visible=w.visible,v.wireframe=w.wireframe,M===Pi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=i.properties.get(v);N.light=I}return v}function y(b,w,I,M,v){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===Pi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let D=t.update(b),z=b.material;if(Array.isArray(z)){let G=D.groups;for(let H=0,Z=G.length;H<Z;H++){let O=G[H],j=z[O.materialIndex];if(j&&j.visible){let ct=_(b,j,M,v);b.onBeforeShadow(i,b,w,I,D,ct,O),i.renderBufferDirect(I,null,D,ct,b,O),b.onAfterShadow(i,b,w,I,D,ct,O)}}}else if(z.visible){let G=_(b,z,M,v);b.onBeforeShadow(i,b,w,I,D,G,null),i.renderBufferDirect(I,null,D,G,b,null),b.onAfterShadow(i,b,w,I,D,G,null)}}let N=b.children;for(let D=0,z=N.length;D<z;D++)y(N[D],w,I,M,v)}function L(b){b.target.removeEventListener("dispose",L);for(let I in l){let M=l[I],v=b.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var rE={[Oh]:Fh,[Hh]:Gh,[zh]:Vh,[Ir]:kh,[Fh]:Oh,[Gh]:Hh,[Vh]:zh,[kh]:Ir};function oE(i,t){function e(){let U=!1,vt=new ue,$=null,it=new ue(0,0,0,0);return{setMask:function(Tt){$!==Tt&&!U&&(i.colorMask(Tt,Tt,Tt,Tt),$=Tt)},setLocked:function(Tt){U=Tt},setClear:function(Tt,bt,qt,He,tn){tn===!0&&(Tt*=He,bt*=He,qt*=He),vt.set(Tt,bt,qt,He),it.equals(vt)===!1&&(i.clearColor(Tt,bt,qt,He),it.copy(vt))},reset:function(){U=!1,$=null,it.set(-1,0,0,0)}}}function n(){let U=!1,vt=!1,$=null,it=null,Tt=null;return{setReversed:function(bt){if(vt!==bt){let qt=t.get("EXT_clip_control");vt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let He=Tt;Tt=null,this.setClear(He)}vt=bt},getReversed:function(){return vt},setTest:function(bt){bt?q(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(bt){$!==bt&&!U&&(i.depthMask(bt),$=bt)},setFunc:function(bt){if(vt&&(bt=rE[bt]),it!==bt){switch(bt){case Oh:i.depthFunc(i.NEVER);break;case Fh:i.depthFunc(i.ALWAYS);break;case Hh:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case zh:i.depthFunc(i.EQUAL);break;case kh:i.depthFunc(i.GEQUAL);break;case Gh:i.depthFunc(i.GREATER);break;case Vh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=bt}},setLocked:function(bt){U=bt},setClear:function(bt){Tt!==bt&&(vt&&(bt=1-bt),i.clearDepth(bt),Tt=bt)},reset:function(){U=!1,$=null,it=null,Tt=null,vt=!1}}}function s(){let U=!1,vt=null,$=null,it=null,Tt=null,bt=null,qt=null,He=null,tn=null;return{setTest:function(ge){U||(ge?q(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(ge){vt!==ge&&!U&&(i.stencilMask(ge),vt=ge)},setFunc:function(ge,qn,bi){($!==ge||it!==qn||Tt!==bi)&&(i.stencilFunc(ge,qn,bi),$=ge,it=qn,Tt=bi)},setOp:function(ge,qn,bi){(bt!==ge||qt!==qn||He!==bi)&&(i.stencilOp(ge,qn,bi),bt=ge,qt=qn,He=bi)},setLocked:function(ge){U=ge},setClear:function(ge){tn!==ge&&(i.clearStencil(ge),tn=ge)},reset:function(){U=!1,vt=null,$=null,it=null,Tt=null,bt=null,qt=null,He=null,tn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,E=null,_=null,y=null,L=null,b=null,w=new ut(0,0,0),I=0,M=!1,v=null,C=null,N=null,D=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=Z>=2);let j=null,ct={},ht=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),zt=new ue().fromArray(ht),Y=new ue().fromArray(Ct);function lt(U,vt,$,it){let Tt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(U,bt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<$;qt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(vt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return bt}let Mt={};Mt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Ir),rt(!1),_t(ip),q(i.CULL_FACE),P(li);function q(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function K(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function xt(U,vt){return u[U]!==vt?(i.bindFramebuffer(U,vt),u[U]=vt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Et(U,vt){let $=d,it=!1;if(U){$=f.get(vt),$===void 0&&($=[],f.set(vt,$));let Tt=U.textures;if($.length!==Tt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,qt=Tt.length;bt<qt;bt++)$[bt]=i.COLOR_ATTACHMENT0+bt;$.length=Tt.length,it=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,it=!0);it&&i.drawBuffers($)}function Gt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let J={[Rs]:i.FUNC_ADD,[wg]:i.FUNC_SUBTRACT,[Ag]:i.FUNC_REVERSE_SUBTRACT};J[Rg]=i.MIN,J[Cg]=i.MAX;let at={[Ig]:i.ZERO,[Pg]:i.ONE,[Lg]:i.SRC_COLOR,[Uh]:i.SRC_ALPHA,[Fg]:i.SRC_ALPHA_SATURATE,[Bg]:i.DST_COLOR,[Ng]:i.DST_ALPHA,[Dg]:i.ONE_MINUS_SRC_COLOR,[Bh]:i.ONE_MINUS_SRC_ALPHA,[Og]:i.ONE_MINUS_DST_COLOR,[Ug]:i.ONE_MINUS_DST_ALPHA,[Hg]:i.CONSTANT_COLOR,[zg]:i.ONE_MINUS_CONSTANT_COLOR,[kg]:i.CONSTANT_ALPHA,[Gg]:i.ONE_MINUS_CONSTANT_ALPHA};function P(U,vt,$,it,Tt,bt,qt,He,tn,ge){if(U===li){x===!0&&(K(i.BLEND),x=!1);return}if(x===!1&&(q(i.BLEND),x=!0),U!==Tg){if(U!==m||ge!==M){if((p!==Rs||y!==Rs)&&(i.blendEquation(i.FUNC_ADD),p=Rs,y=Rs),ge)switch(U){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.ONE,i.ONE);break;case sp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,_=null,L=null,b=null,w.set(0,0,0),I=0,m=U,M=ge}return}Tt=Tt||vt,bt=bt||$,qt=qt||it,(vt!==p||Tt!==y)&&(i.blendEquationSeparate(J[vt],J[Tt]),p=vt,y=Tt),($!==E||it!==_||bt!==L||qt!==b)&&(i.blendFuncSeparate(at[$],at[it],at[bt],at[qt]),E=$,_=it,L=bt,b=qt),(He.equals(w)===!1||tn!==I)&&(i.blendColor(He.r,He.g,He.b,tn),w.copy(He),I=tn),m=U,M=!1}function It(U,vt){U.side===Pe?K(i.CULL_FACE):q(i.CULL_FACE);let $=U.side===sn;vt&&($=!$),rt($),U.blending===wr&&U.transparent===!1?P(li):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let it=U.stencilWrite;a.setTest(it),it&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function _t(U){U!==bg?(q(i.CULL_FACE),U!==C&&(U===ip?i.cullFace(i.BACK):U===Sg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),C=U}function dt(U){U!==N&&(H&&i.lineWidth(U),N=U)}function kt(U,vt,$){U?(q(i.POLYGON_OFFSET_FILL),(D!==vt||z!==$)&&(i.polygonOffset(vt,$),D=vt,z=$)):K(i.POLYGON_OFFSET_FILL)}function wt(U){U?q(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function R(U){U===void 0&&(U=i.TEXTURE0+G-1),j!==U&&(i.activeTexture(U),j=U)}function S(U,vt,$){$===void 0&&(j===null?$=i.TEXTURE0+G-1:$=j);let it=ct[$];it===void 0&&(it={type:void 0,texture:void 0},ct[$]=it),(it.type!==U||it.texture!==vt)&&(j!==$&&(i.activeTexture($),j=$),i.bindTexture(U,vt||Mt[U]),it.type=U,it.texture=vt)}function k(){let U=ct[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(U){zt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),zt.copy(U))}function Lt(U){Y.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function oe(U,vt){let $=l.get(vt);$===void 0&&($=new WeakMap,l.set(vt,$));let it=$.get(U);it===void 0&&(it=i.getUniformBlockIndex(vt,U.name),$.set(U,it))}function Kt(U,vt){let it=l.get(vt).get(U);c.get(vt)!==it&&(i.uniformBlockBinding(vt,it,U.__bindingPointIndex),c.set(vt,it))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,ct={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,E=null,_=null,y=null,L=null,b=null,w=new ut(0,0,0),I=0,M=!1,v=null,C=null,N=null,D=null,z=null,zt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:K,bindFramebuffer:xt,drawBuffers:Et,useProgram:Gt,setBlending:P,setMaterial:It,setFlipSided:rt,setCullFace:_t,setLineWidth:dt,setPolygonOffset:kt,setScissorTest:wt,activeTexture:R,bindTexture:S,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:ot,texImage2D:Pt,texImage3D:Vt,updateUBOMapping:oe,uniformBlockBinding:Kt,texStorage2D:re,texStorage3D:ft,texSubImage2D:tt,texSubImage3D:Nt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Rt,scissor:Wt,viewport:Lt,reset:be}}function nm(i,t,e,n){let s=aE(n);switch(e){case Nm:return i*t;case Bm:return i*t;case Om:return i*t*2;case lf:return i*t/s.components*s.byteLength;case hf:return i*t/s.components*s.byteLength;case Fm:return i*t*2/s.components*s.byteLength;case uf:return i*t*2/s.components*s.byteLength;case Um:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case ff:return i*t*4/s.components*s.byteLength;case lc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yh:case $h:return Math.max(i,16)*Math.max(t,8)/4;case qh:case Zh:return Math.max(i,8)*Math.max(t,8)/2;case Kh:case Jh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case eu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case iu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case su:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ru:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ou:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case au:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dc:case du:case pu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hm:case mu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gu:case xu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function aE(i){switch(i){case Ui:case Pm:return{byteLength:1,components:1};case Ho:case Lm:case In:return{byteLength:2,components:1};case af:case cf:return{byteLength:2,components:4};case Is:case of:case jn:return{byteLength:4,components:1};case Dm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function cE(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):zo("canvas")}function x(R,S,k){let Q=1,ot=wt(R);if((ot.width>k||ot.height>k)&&(Q=k/Math.max(ot.width,ot.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let tt=Math.floor(Q*ot.width),Nt=Math.floor(Q*ot.height);u===void 0&&(u=g(tt,Nt));let yt=S?g(tt,Nt):u;return yt.width=tt,yt.height=Nt,yt.getContext("2d").drawImage(R,0,0,tt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+Nt+")."),yt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,S,k,Q,ot=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=S;if(S===i.RED&&(k===i.FLOAT&&(tt=i.R32F),k===i.HALF_FLOAT&&(tt=i.R16F),k===i.UNSIGNED_BYTE&&(tt=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.R8UI),k===i.UNSIGNED_SHORT&&(tt=i.R16UI),k===i.UNSIGNED_INT&&(tt=i.R32UI),k===i.BYTE&&(tt=i.R8I),k===i.SHORT&&(tt=i.R16I),k===i.INT&&(tt=i.R32I)),S===i.RG&&(k===i.FLOAT&&(tt=i.RG32F),k===i.HALF_FLOAT&&(tt=i.RG16F),k===i.UNSIGNED_BYTE&&(tt=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.RG8UI),k===i.UNSIGNED_SHORT&&(tt=i.RG16UI),k===i.UNSIGNED_INT&&(tt=i.RG32UI),k===i.BYTE&&(tt=i.RG8I),k===i.SHORT&&(tt=i.RG16I),k===i.INT&&(tt=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),k===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),k===i.UNSIGNED_INT&&(tt=i.RGB32UI),k===i.BYTE&&(tt=i.RGB8I),k===i.SHORT&&(tt=i.RGB16I),k===i.INT&&(tt=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),k===i.UNSIGNED_INT&&(tt=i.RGBA32UI),k===i.BYTE&&(tt=i.RGBA8I),k===i.SHORT&&(tt=i.RGBA16I),k===i.INT&&(tt=i.RGBA32I)),S===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),S===i.RGBA){let Nt=ot?Yc:Qt.getTransfer(Q);k===i.FLOAT&&(tt=i.RGBA32F),k===i.HALF_FLOAT&&(tt=i.RGBA16F),k===i.UNSIGNED_BYTE&&(tt=Nt===pe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(R,S){let k;return R?S===null||S===Is||S===Dr?k=i.DEPTH24_STENCIL8:S===jn?k=i.DEPTH32F_STENCIL8:S===Ho&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Is||S===Dr?k=i.DEPTH_COMPONENT24:S===jn?k=i.DEPTH_COMPONENT32F:S===Ho&&(k=i.DEPTH_COMPONENT16),k}function L(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==vn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function b(R){let S=R.target;S.removeEventListener("dispose",b),I(S),S.isVideoTexture&&h.delete(S)}function w(R){let S=R.target;S.removeEventListener("dispose",w),v(S)}function I(R){let S=n.get(R);if(S.__webglInit===void 0)return;let k=R.source,Q=f.get(k);if(Q){let ot=Q[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&M(R),Object.keys(Q).length===0&&f.delete(k)}n.remove(R)}function M(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let k=R.source,Q=f.get(k);delete Q[S.__cacheKey],o.memory.textures--}function v(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ot=0;ot<S.__webglFramebuffer[Q].length;ot++)i.deleteFramebuffer(S.__webglFramebuffer[Q][ot]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=R.textures;for(let Q=0,ot=k.length;Q<ot;Q++){let tt=n.get(k[Q]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(k[Q])}n.remove(R)}let C=0;function N(){C=0}function D(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function z(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function G(R,S){let k=n.get(R);if(R.isVideoTexture&&dt(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,R,S);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function H(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Y(k,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Z(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Y(k,R,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function O(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){lt(k,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let j={[an]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},ct={[rn]:i.NEAREST,[rf]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},ht={[Jg]:i.NEVER,[ix]:i.ALWAYS,[jg]:i.LESS,[Gm]:i.LEQUAL,[Qg]:i.EQUAL,[nx]:i.GEQUAL,[tx]:i.GREATER,[ex]:i.NOTEQUAL};function Ct(R,S){if(S.type===jn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===vn||S.magFilter===Po||S.magFilter===br||S.magFilter===ci||S.minFilter===vn||S.minFilter===Po||S.minFilter===br||S.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,j[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ct[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==br&&S.minFilter!==ci||S.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function zt(R,S){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",b));let Q=S.source,ot=f.get(Q);ot===void 0&&(ot={},f.set(Q,ot));let tt=z(S);if(tt!==R.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ot[tt].usedTimes++;let Nt=ot[R.__cacheKey];Nt!==void 0&&(ot[R.__cacheKey].usedTimes--,Nt.usedTimes===0&&M(S)),R.__cacheKey=tt,R.__webglTexture=ot[tt].texture}return k}function Y(R,S,k){let Q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=i.TEXTURE_3D);let ot=zt(R,S),tt=S.source;e.bindTexture(Q,R.__webglTexture,i.TEXTURE0+k);let Nt=n.get(tt);if(tt.version!==Nt.__version||ot===!0){e.activeTexture(i.TEXTURE0+k);let yt=Qt.getPrimaries(Qt.workingColorSpace),Rt=S.colorSpace===ai?null:Qt.getPrimaries(S.colorSpace),re=S.colorSpace===ai||yt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ft=x(S.image,!1,s.maxTextureSize);ft=kt(S,ft);let Pt=r.convert(S.format,S.colorSpace),Vt=r.convert(S.type),Wt=_(S.internalFormat,Pt,Vt,S.colorSpace,S.isVideoTexture);Ct(Q,S);let Lt,oe=S.mipmaps,Kt=S.isVideoTexture!==!0,be=Nt.__version===void 0||ot===!0,U=tt.dataReady,vt=L(S,ft);if(S.isDepthTexture)Wt=y(S.format===Nr,S.type),be&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Wt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Wt,ft.width,ft.height,0,Pt,Vt,null));else if(S.isDataTexture)if(oe.length>0){Kt&&be&&e.texStorage2D(i.TEXTURE_2D,vt,Wt,oe[0].width,oe[0].height);for(let $=0,it=oe.length;$<it;$++)Lt=oe[$],Kt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Lt.width,Lt.height,Pt,Vt,Lt.data):e.texImage2D(i.TEXTURE_2D,$,Wt,Lt.width,Lt.height,0,Pt,Vt,Lt.data);S.generateMipmaps=!1}else Kt?(be&&e.texStorage2D(i.TEXTURE_2D,vt,Wt,ft.width,ft.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Pt,Vt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,ft.width,ft.height,0,Pt,Vt,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Kt&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Wt,oe[0].width,oe[0].height,ft.depth);for(let $=0,it=oe.length;$<it;$++)if(Lt=oe[$],S.format!==On)if(Pt!==null)if(Kt){if(U)if(S.layerUpdates.size>0){let Tt=nm(Lt.width,Lt.height,S.format,S.type);for(let bt of S.layerUpdates){let qt=Lt.data.subarray(bt*Tt/Lt.data.BYTES_PER_ELEMENT,(bt+1)*Tt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,bt,Lt.width,Lt.height,1,Pt,qt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Lt.width,Lt.height,ft.depth,Pt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Wt,Lt.width,Lt.height,ft.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Lt.width,Lt.height,ft.depth,Pt,Vt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Wt,Lt.width,Lt.height,ft.depth,0,Pt,Vt,Lt.data)}else{Kt&&be&&e.texStorage2D(i.TEXTURE_2D,vt,Wt,oe[0].width,oe[0].height);for(let $=0,it=oe.length;$<it;$++)Lt=oe[$],S.format!==On?Pt!==null?Kt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Wt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Lt.width,Lt.height,Pt,Vt,Lt.data):e.texImage2D(i.TEXTURE_2D,$,Wt,Lt.width,Lt.height,0,Pt,Vt,Lt.data)}else if(S.isDataArrayTexture)if(Kt){if(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Wt,ft.width,ft.height,ft.depth),U)if(S.layerUpdates.size>0){let $=nm(ft.width,ft.height,S.format,S.type);for(let it of S.layerUpdates){let Tt=ft.data.subarray(it*$/ft.data.BYTES_PER_ELEMENT,(it+1)*$/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ft.width,ft.height,1,Pt,Vt,Tt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Pt,Vt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,ft.width,ft.height,ft.depth,0,Pt,Vt,ft.data);else if(S.isData3DTexture)Kt?(be&&e.texStorage3D(i.TEXTURE_3D,vt,Wt,ft.width,ft.height,ft.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Pt,Vt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,ft.width,ft.height,ft.depth,0,Pt,Vt,ft.data);else if(S.isFramebufferTexture){if(be)if(Kt)e.texStorage2D(i.TEXTURE_2D,vt,Wt,ft.width,ft.height);else{let $=ft.width,it=ft.height;for(let Tt=0;Tt<vt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Wt,$,it,0,Pt,Vt,null),$>>=1,it>>=1}}else if(oe.length>0){if(Kt&&be){let $=wt(oe[0]);e.texStorage2D(i.TEXTURE_2D,vt,Wt,$.width,$.height)}for(let $=0,it=oe.length;$<it;$++)Lt=oe[$],Kt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Pt,Vt,Lt):e.texImage2D(i.TEXTURE_2D,$,Wt,Pt,Vt,Lt);S.generateMipmaps=!1}else if(Kt){if(be){let $=wt(ft);e.texStorage2D(i.TEXTURE_2D,vt,Wt,$.width,$.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Vt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Pt,Vt,ft);m(S)&&p(Q),Nt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function lt(R,S,k){if(S.image.length!==6)return;let Q=zt(R,S),ot=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let tt=n.get(ot);if(ot.version!==tt.__version||Q===!0){e.activeTexture(i.TEXTURE0+k);let Nt=Qt.getPrimaries(Qt.workingColorSpace),yt=S.colorSpace===ai?null:Qt.getPrimaries(S.colorSpace),Rt=S.colorSpace===ai||Nt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let re=S.isCompressedTexture||S.image[0].isCompressedTexture,ft=S.image[0]&&S.image[0].isDataTexture,Pt=[];for(let it=0;it<6;it++)!re&&!ft?Pt[it]=x(S.image[it],!0,s.maxCubemapSize):Pt[it]=ft?S.image[it].image:S.image[it],Pt[it]=kt(S,Pt[it]);let Vt=Pt[0],Wt=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),oe=_(S.internalFormat,Wt,Lt,S.colorSpace),Kt=S.isVideoTexture!==!0,be=tt.__version===void 0||Q===!0,U=ot.dataReady,vt=L(S,Vt);Ct(i.TEXTURE_CUBE_MAP,S);let $;if(re){Kt&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,oe,Vt.width,Vt.height);for(let it=0;it<6;it++){$=Pt[it].mipmaps;for(let Tt=0;Tt<$.length;Tt++){let bt=$[Tt];S.format!==On?Wt!==null?Kt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,bt.width,bt.height,Wt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,oe,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,bt.width,bt.height,Wt,Lt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,oe,bt.width,bt.height,0,Wt,Lt,bt.data)}}}else{if($=S.mipmaps,Kt&&be){$.length>0&&vt++;let it=wt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,oe,it.width,it.height)}for(let it=0;it<6;it++)if(ft){Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Pt[it].width,Pt[it].height,Wt,Lt,Pt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,Pt[it].width,Pt[it].height,0,Wt,Lt,Pt[it].data);for(let Tt=0;Tt<$.length;Tt++){let qt=$[Tt].image[it].image;Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,qt.width,qt.height,Wt,Lt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,oe,qt.width,qt.height,0,Wt,Lt,qt.data)}}else{Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Wt,Lt,Pt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,Wt,Lt,Pt[it]);for(let Tt=0;Tt<$.length;Tt++){let bt=$[Tt];Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,Wt,Lt,bt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,oe,Wt,Lt,bt.image[it])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),tt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Mt(R,S,k,Q,ot,tt){let Nt=r.convert(k.format,k.colorSpace),yt=r.convert(k.type),Rt=_(k.internalFormat,Nt,yt,k.colorSpace),re=n.get(S),ft=n.get(k);if(ft.__renderTarget=S,!re.__hasExternalTextures){let Pt=Math.max(1,S.width>>tt),Vt=Math.max(1,S.height>>tt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,Rt,Pt,Vt,S.depth,0,Nt,yt,null):e.texImage2D(ot,tt,Rt,Pt,Vt,0,Nt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ot,ft.__webglTexture,0,rt(S)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ot,ft.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(R,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let Q=S.depthTexture,ot=Q&&Q.isDepthTexture?Q.type:null,tt=y(S.stencilBuffer,ot),Nt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=rt(S);_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,tt,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,tt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,tt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,R)}else{let Q=S.textures;for(let ot=0;ot<Q.length;ot++){let tt=Q[ot],Nt=r.convert(tt.format,tt.colorSpace),yt=r.convert(tt.type),Rt=_(tt.internalFormat,Nt,yt,tt.colorSpace),re=rt(S);k&&_t(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Rt,S.width,S.height):_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let ot=Q.__webglTexture,tt=rt(S);if(S.depthTexture.format===Ar)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(S.depthTexture.format===Nr)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function xt(R){let S=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let ot=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",ot)};Q.addEventListener("dispose",ot),S.__depthDisposeCallback=ot}S.__boundDepthTexture=Q}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");K(S.__webglFramebuffer,R)}else if(k){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=i.createRenderbuffer(),q(S.__webglDepthbuffer[Q],R,!1);else{let ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),q(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(R,S,k){let Q=n.get(R);S!==void 0&&Mt(Q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&xt(R)}function Gt(R){let S=R.texture,k=n.get(R),Q=n.get(S);R.addEventListener("dispose",w);let ot=R.textures,tt=R.isWebGLCubeRenderTarget===!0,Nt=ot.length>1;if(Nt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=S.version,o.memory.textures++),tt){k.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[yt]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)k.__webglFramebuffer[yt][Rt]=i.createFramebuffer()}else k.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let yt=0;yt<S.mipmaps.length;yt++)k.__webglFramebuffer[yt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let yt=0,Rt=ot.length;yt<Rt;yt++){let re=n.get(ot[yt]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&_t(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let yt=0;yt<ot.length;yt++){let Rt=ot[yt];k.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[yt]);let re=r.convert(Rt.format,Rt.colorSpace),ft=r.convert(Rt.type),Pt=_(Rt.internalFormat,re,ft,Rt.colorSpace,R.isXRRenderTarget===!0),Vt=rt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Pt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,k.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),q(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,S);for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)Mt(k.__webglFramebuffer[yt][Rt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Rt);else Mt(k.__webglFramebuffer[yt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let yt=0,Rt=ot.length;yt<Rt;yt++){let re=ot[yt],ft=n.get(re);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),Ct(i.TEXTURE_2D,re),Mt(k.__webglFramebuffer,R,re,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(re)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(yt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,Q.__webglTexture),Ct(yt,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)Mt(k.__webglFramebuffer[Rt],R,S,i.COLOR_ATTACHMENT0,yt,Rt);else Mt(k.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,yt,0);m(S)&&p(yt),e.unbindTexture()}R.depthBuffer&&xt(R)}function J(R){let S=R.textures;for(let k=0,Q=S.length;k<Q;k++){let ot=S[k];if(m(ot)){let tt=E(R),Nt=n.get(ot).__webglTexture;e.bindTexture(tt,Nt),p(tt),e.unbindTexture()}}}let at=[],P=[];function It(R){if(R.samples>0){if(_t(R)===!1){let S=R.textures,k=R.width,Q=R.height,ot=i.COLOR_BUFFER_BIT,tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(R),yt=S.length>1;if(yt)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Rt]);let re=n.get(S[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,k,Q,0,0,k,Q,ot,i.NEAREST),c===!0&&(at.length=0,P.length=0,at.push(i.COLOR_ATTACHMENT0+Rt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(at.push(tt),P.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Rt]);let re=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function rt(R){return Math.min(s.maxSamples,R.samples)}function _t(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function dt(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function kt(R,S){let k=R.colorSpace,Q=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==hn&&k!==ai&&(Qt.getTransfer(k)===pe?(Q!==On||ot!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=O,this.rebindTextures=Et,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=_t}function lE(i,t){function e(n,s=ai){let r,o=Qt.getTransfer(s);if(n===Ui)return i.UNSIGNED_BYTE;if(n===af)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pm)return i.BYTE;if(n===Lm)return i.SHORT;if(n===Ho)return i.UNSIGNED_SHORT;if(n===of)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Nm)return i.ALPHA;if(n===Um)return i.RGB;if(n===On)return i.RGBA;if(n===Bm)return i.LUMINANCE;if(n===Om)return i.LUMINANCE_ALPHA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Nr)return i.DEPTH_STENCIL;if(n===lf)return i.RED;if(n===hf)return i.RED_INTEGER;if(n===Fm)return i.RG;if(n===uf)return i.RG_INTEGER;if(n===ff)return i.RGBA_INTEGER;if(n===lc||n===hc||n===uc||n===fc)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qh||n===Yh||n===Zh||n===$h)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kh||n===Jh||n===jh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kh||n===Jh)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qh||n===tu||n===eu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===cu||n===lu||n===hu||n===uu||n===fu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===iu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===su)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ru)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ou)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===au)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===du||n===pu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hm||n===mu||n===gu||n===xu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Lu=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ee=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},hE={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hE)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fE=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:uE,fragmentShader:fE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends ss{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=new Du,m=e.getContextAttributes(),p=null,E=null,_=[],y=[],L=new nt,b=null,w=new Ve;w.viewport=new ue;let I=new Ve;I.viewport=new ue;let M=[w,I],v=new Lu,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let lt=_[Y];return lt===void 0&&(lt=new No,_[Y]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Y){let lt=_[Y];return lt===void 0&&(lt=new No,_[Y]=lt),lt.getGripSpace()},this.getHand=function(Y){let lt=_[Y];return lt===void 0&&(lt=new No,_[Y]=lt),lt.getHandSpace()};function D(Y){let lt=y.indexOf(Y.inputSource);if(lt===-1)return;let Mt=_[lt];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,l||o),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<_.length;Y++){let lt=y[Y];lt!==null&&(y[Y]=null,_[Y].disconnect(lt))}C=null,N=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,E=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Je(d.framebufferWidth,d.framebufferHeight,{format:On,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,Mt=null,q=null;m.depth&&(q=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?Nr:Ar,Mt=m.stencil?Dr:Is);let K={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(K),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new Je(f.textureWidth,f.textureHeight,{format:On,type:Ui,depthTexture:new Ec(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(Y){for(let lt=0;lt<Y.removed.length;lt++){let Mt=Y.removed[lt],q=y.indexOf(Mt);q>=0&&(y[q]=null,_[q].disconnect(Mt))}for(let lt=0;lt<Y.added.length;lt++){let Mt=Y.added[lt],q=y.indexOf(Mt);if(q===-1){for(let xt=0;xt<_.length;xt++)if(xt>=y.length){y.push(Mt),q=xt;break}else if(y[xt]===null){y[xt]=Mt,q=xt;break}if(q===-1)break}let K=_[q];K&&K.connect(Mt)}}let H=new A,Z=new A;function O(Y,lt,Mt){H.setFromMatrixPosition(lt.matrixWorld),Z.setFromMatrixPosition(Mt.matrixWorld);let q=H.distanceTo(Z),K=lt.projectionMatrix.elements,xt=Mt.projectionMatrix.elements,Et=K[14]/(K[10]-1),Gt=K[14]/(K[10]+1),J=(K[9]+1)/K[5],at=(K[9]-1)/K[5],P=(K[8]-1)/K[0],It=(xt[8]+1)/xt[0],rt=Et*P,_t=Et*It,dt=q/(-P+It),kt=dt*-P;if(lt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(kt),Y.translateZ(dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),K[10]===-1)Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let wt=Et+dt,R=Gt+dt,S=rt-kt,k=_t+(q-kt),Q=J*Gt/R*wt,ot=at*Gt/R*wt;Y.projectionMatrix.makePerspective(S,k,Q,ot,wt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function j(Y,lt){lt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(lt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let lt=Y.near,Mt=Y.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),v.near=I.near=w.near=lt,v.far=I.far=w.far=Mt,(C!==v.near||N!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,N=v.far),w.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,v.layers.mask=w.layers.mask|I.layers.mask;let q=Y.parent,K=v.cameras;j(v,q);for(let xt=0;xt<K.length;xt++)j(K[xt],q);K.length===2?O(v,w,I):v.projectionMatrix.copy(w.projectionMatrix),ct(Y,v,q)};function ct(Y,lt,Mt){Mt===null?Y.matrix.copy(lt.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(lt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Or*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ht=null;function Ct(Y,lt){if(h=lt.getViewerPose(l||o),g=lt,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let q=!1;Mt.length!==v.cameras.length&&(v.cameras.length=0,q=!0);for(let xt=0;xt<Mt.length;xt++){let Et=Mt[xt],Gt=null;if(d!==null)Gt=d.getViewport(Et);else{let at=u.getViewSubImage(f,Et);Gt=at.viewport,xt===0&&(t.setRenderTargetTextures(E,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(E))}let J=M[xt];J===void 0&&(J=new Ve,J.layers.enable(xt),J.viewport=new ue,M[xt]=J),J.matrix.fromArray(Et.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Et.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),xt===0&&(v.matrix.copy(J.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),q===!0&&v.cameras.push(J)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let xt=u.getDepthInformation(Mt[0]);xt&&xt.isValid&&xt.texture&&x.init(t,xt,s.renderState)}}for(let Mt=0;Mt<_.length;Mt++){let q=y[Mt],K=_[Mt];q!==null&&K!==void 0&&K.update(q,lt,l||o)}ht&&ht(Y,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let zt=new qm;zt.setAnimationLoop(Ct),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},ws=new Hn,dE=new Ut;function pE(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),_=E.envMap,y=E.envMapRotation;_&&(m.envMap.value=_,ws.copy(y),ws.x*=-1,ws.y*=-1,ws.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(dE.makeRotationFromEuler(ws)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mE(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,_){let y=_.program;n.uniformBlockBinding(E,y)}function l(E,_){let y=s[E.id];y===void 0&&(g(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",m));let L=_.program;n.updateUBOMapping(E,L);let b=t.render.frame;r[E.id]!==b&&(f(E),r[E.id]=b)}function h(E){let _=u();E.__bindingPointIndex=_;let y=i.createBuffer(),L=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let _=s[E.id],y=E.uniforms,L=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,w=y.length;b<w;b++){let I=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,v=I.length;M<v;M++){let C=I[M];if(d(C,b,M,L)===!0){let N=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],z=0;for(let G=0;G<D.length;G++){let H=D[G],Z=x(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,N+z,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,_,y,L){let b=E.value,w=_+"_"+y;if(L[w]===void 0)return typeof b=="number"||typeof b=="boolean"?L[w]=b:L[w]=b.clone(),!0;{let I=L[w];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return L[w]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function g(E){let _=E.uniforms,y=0,L=16;for(let w=0,I=_.length;w<I;w++){let M=Array.isArray(_[w])?_[w]:[_[w]];for(let v=0,C=M.length;v<C;v++){let N=M[v],D=Array.isArray(N.value)?N.value:[N.value];for(let z=0,G=D.length;z<G;z++){let H=D[z],Z=x(H),O=y%L,j=O%Z.boundary,ct=O+j;y+=j,ct!==0&&L-ct<Z.storage&&(y+=L-ct),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=Z.storage}}}let b=y%L;return b>0&&(y+=L-b),E.__size=y,E.__cache={},this}function x(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function m(E){let _=E.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var bc=class{constructor(t={}){let{canvas:e=vx(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,E=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=te,this.toneMapping=is,this.toneMappingExposure=1;let y=this,L=!1,b=0,w=0,I=null,M=-1,v=null,C=new ue,N=new ue,D=null,z=new ut(0),G=0,H=e.width,Z=e.height,O=1,j=null,ct=null,ht=new ue(0,0,H,Z),Ct=new ue(0,0,H,Z),zt=!1,Y=new ko,lt=!1,Mt=!1,q=new Ut,K=new Ut,xt=new A,Et=new ue,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function at(){return I===null?O:1}let P=n;function It(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),P===null){let B="webgl2";if(P=It(B,T),P===null)throw It(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,_t,dt,kt,wt,R,S,k,Q,ot,tt,Nt,yt,Rt,re,ft,Pt,Vt,Wt,Lt,oe,Kt,be,U;function vt(){rt=new Pv(P),rt.init(),Kt=new lE(P,rt),_t=new Tv(P,rt,t,Kt),dt=new oE(P,rt),_t.reverseDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),kt=new Nv(P),wt=new YM,R=new cE(P,rt,dt,wt,_t,Kt,kt),S=new Av(y),k=new Iv(y),Q=new kx(P),be=new bv(P,Q),ot=new Lv(P,Q,kt,be),tt=new Bv(P,ot,Q,kt),Wt=new Uv(P,_t,R),ft=new wv(wt),Nt=new qM(y,S,k,rt,_t,be,ft),yt=new pE(y,wt),Rt=new $M,re=new eE(rt),Vt=new Ev(y,S,k,dt,tt,d,c),Pt=new sE(y,tt,_t),U=new mE(P,kt,_t,dt),Lt=new Sv(P,rt,kt),oe=new Dv(P,rt,kt),kt.programs=Nt.programs,y.capabilities=_t,y.extensions=rt,y.properties=wt,y.renderLists=Rt,y.shadowMap=Pt,y.state=dt,y.info=kt}vt();let $=new Nu(y,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(H,Z,!1))},this.getSize=function(T){return T.set(H,Z)},this.setSize=function(T,B,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,Z=B,e.width=Math.floor(T*O),e.height=Math.floor(B*O),V===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(H*O,Z*O).floor()},this.setDrawingBufferSize=function(T,B,V){H=T,Z=B,O=V,e.width=Math.floor(T*V),e.height=Math.floor(B*V),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(ht)},this.setViewport=function(T,B,V,W){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,B,V,W),dt.viewport(C.copy(ht).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,B,V,W){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,B,V,W),dt.scissor(N.copy(Ct).multiplyScalar(O).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){dt.setScissorTest(zt=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(T=!0,B=!0,V=!0){let W=0;if(T){let F=!1;if(I!==null){let pt=I.texture.format;F=pt===ff||pt===uf||pt===hf}if(F){let pt=I.texture.type,St=pt===Ui||pt===Is||pt===Ho||pt===Dr||pt===af||pt===cf,Bt=Vt.getClearColor(),Ot=Vt.getClearAlpha(),Xt=Bt.r,Yt=Bt.g,Ft=Bt.b;St?(g[0]=Xt,g[1]=Yt,g[2]=Ft,g[3]=Ot,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Xt,x[1]=Yt,x[2]=Ft,x[3]=Ot,P.clearBufferiv(P.COLOR,0,x))}else W|=P.COLOR_BUFFER_BIT}B&&(W|=P.DEPTH_BUFFER_BIT),V&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Rt.dispose(),re.dispose(),wt.dispose(),S.dispose(),k.dispose(),tt.dispose(),be.dispose(),U.dispose(),Nt.dispose(),$.dispose(),$.removeEventListener("sessionstart",$d),$.removeEventListener("sessionend",Kd),vs.stop()};function it(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let T=kt.autoReset,B=Pt.enabled,V=Pt.autoUpdate,W=Pt.needsUpdate,F=Pt.type;vt(),kt.autoReset=T,Pt.enabled=B,Pt.autoUpdate=V,Pt.needsUpdate=W,Pt.type=F}function bt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){let B=T.target;B.removeEventListener("dispose",qt),He(B)}function He(T){tn(T),wt.remove(T)}function tn(T){let B=wt.get(T).programs;B!==void 0&&(B.forEach(function(V){Nt.releaseProgram(V)}),T.isShaderMaterial&&Nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,V,W,F,pt){B===null&&(B=Gt);let St=F.isMesh&&F.matrixWorld.determinant()<0,Bt=vg(T,B,V,W,F);dt.setMaterial(W,St);let Ot=V.index,Xt=1;if(W.wireframe===!0){if(Ot=ot.getWireframeAttribute(V),Ot===void 0)return;Xt=2}let Yt=V.drawRange,Ft=V.attributes.position,ce=Yt.start*Xt,Se=(Yt.start+Yt.count)*Xt;pt!==null&&(ce=Math.max(ce,pt.start*Xt),Se=Math.min(Se,(pt.start+pt.count)*Xt)),Ot!==null?(ce=Math.max(ce,0),Se=Math.min(Se,Ot.count)):Ft!=null&&(ce=Math.max(ce,0),Se=Math.min(Se,Ft.count));let Ce=Se-ce;if(Ce<0||Ce===1/0)return;be.setup(F,W,Bt,V,Ot);let _n,fe=Lt;if(Ot!==null&&(_n=Q.get(Ot),fe=oe,fe.setIndex(_n)),F.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*at()),fe.setMode(P.LINES)):fe.setMode(P.TRIANGLES);else if(F.isLine){let Ht=W.linewidth;Ht===void 0&&(Ht=1),dt.setLineWidth(Ht*at()),F.isLineSegments?fe.setMode(P.LINES):F.isLineLoop?fe.setMode(P.LINE_LOOP):fe.setMode(P.LINE_STRIP)}else F.isPoints?fe.setMode(P.POINTS):F.isSprite&&fe.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)fe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))fe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ht=F._multiDrawStarts,Si=F._multiDrawCounts,de=F._multiDrawCount,Yn=Ot?Q.get(Ot).bytesPerElement:1,ir=wt.get(W).currentProgram.getUniforms();for(let Sn=0;Sn<de;Sn++)ir.setValue(P,"_gl_DrawID",Sn),fe.render(Ht[Sn]/Yn,Si[Sn])}else if(F.isInstancedMesh)fe.renderInstances(ce,Ce,F.count);else if(V.isInstancedBufferGeometry){let Ht=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Si=Math.min(V.instanceCount,Ht);fe.renderInstances(ce,Ce,Si)}else fe.render(ce,Ce)};function ge(T,B,V){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,Ca(T,B,V),T.side=hi,T.needsUpdate=!0,Ca(T,B,V),T.side=Pe):Ca(T,B,V)}this.compile=function(T,B,V=null){V===null&&(V=T),p=re.get(V),p.init(B),_.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),T!==V&&T.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let pt=F.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let Bt=pt[St];ge(Bt,V,F),W.add(Bt)}else ge(pt,V,F),W.add(pt)}),_.pop(),p=null,W},this.compileAsync=function(T,B,V=null){let W=this.compile(T,B,V);return new Promise(F=>{function pt(){if(W.forEach(function(St){wt.get(St).currentProgram.isReady()&&W.delete(St)}),W.size===0){F(T);return}setTimeout(pt,10)}rt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let qn=null;function bi(T){qn&&qn(T)}function $d(){vs.stop()}function Kd(){vs.start()}let vs=new qm;vs.setAnimationLoop(bi),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(T){qn=T,$.setAnimationLoop(T),T===null?vs.stop():vs.start()},$.addEventListener("sessionstart",$d),$.addEventListener("sessionend",Kd),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,B,I),p=re.get(T,_.length),p.init(B),_.push(p),K.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(K),Mt=this.localClippingEnabled,lt=ft.init(this.clippingPlanes,Mt),m=Rt.get(T,E.length),m.init(),E.push(m),$.enabled===!0&&$.isPresenting===!0){let pt=y.xr.getDepthSensingMesh();pt!==null&&jl(pt,B,-1/0,y.sortObjects)}jl(T,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,ct),J=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,J&&Vt.addToRenderList(m,T),this.info.render.frame++,lt===!0&&ft.beginShadows();let V=p.state.shadowsArray;Pt.render(V,T,B),lt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(p.setupLights(),B.isArrayCamera){let pt=B.cameras;if(F.length>0)for(let St=0,Bt=pt.length;St<Bt;St++){let Ot=pt[St];jd(W,F,T,Ot)}J&&Vt.render(T);for(let St=0,Bt=pt.length;St<Bt;St++){let Ot=pt[St];Jd(m,T,Ot,Ot.viewport)}}else F.length>0&&jd(W,F,T,B),J&&Vt.render(T),Jd(m,T,B);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(y,T,B),be.resetDefaultState(),M=-1,v=null,_.pop(),_.length>0?(p=_[_.length-1],lt===!0&&ft.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function jl(T,B,V,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){W&&Et.setFromMatrixPosition(T.matrixWorld).applyMatrix4(K);let St=tt.update(T),Bt=T.material;Bt.visible&&m.push(T,St,Bt,V,Et.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let St=tt.update(T),Bt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Et.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Et.copy(St.boundingSphere.center)),Et.applyMatrix4(T.matrixWorld).applyMatrix4(K)),Array.isArray(Bt)){let Ot=St.groups;for(let Xt=0,Yt=Ot.length;Xt<Yt;Xt++){let Ft=Ot[Xt],ce=Bt[Ft.materialIndex];ce&&ce.visible&&m.push(T,St,ce,V,Et.z,Ft)}}else Bt.visible&&m.push(T,St,Bt,V,Et.z,null)}}let pt=T.children;for(let St=0,Bt=pt.length;St<Bt;St++)jl(pt[St],B,V,W)}function Jd(T,B,V,W){let F=T.opaque,pt=T.transmissive,St=T.transparent;p.setupLightsView(V),lt===!0&&ft.setGlobalState(y.clippingPlanes,V),W&&dt.viewport(C.copy(W)),F.length>0&&Ra(F,B,V),pt.length>0&&Ra(pt,B,V),St.length>0&&Ra(St,B,V),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function jd(T,B,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Je(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?In:Ui,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let pt=p.state.transmissionRenderTarget[W.id],St=W.viewport||C;pt.setSize(St.z,St.w);let Bt=y.getRenderTarget();y.setRenderTarget(pt),y.getClearColor(z),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),J&&Vt.render(V);let Ot=y.toneMapping;y.toneMapping=is;let Xt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),lt===!0&&ft.setGlobalState(y.clippingPlanes,W),Ra(T,V,W),R.updateMultisampleRenderTarget(pt),R.updateRenderTargetMipmap(pt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ft=0,ce=B.length;Ft<ce;Ft++){let Se=B[Ft],Ce=Se.object,_n=Se.geometry,fe=Se.material,Ht=Se.group;if(fe.side===Pe&&Ce.layers.test(W.layers)){let Si=fe.side;fe.side=sn,fe.needsUpdate=!0,Qd(Ce,V,W,_n,fe,Ht),fe.side=Si,fe.needsUpdate=!0,Yt=!0}}Yt===!0&&(R.updateMultisampleRenderTarget(pt),R.updateRenderTargetMipmap(pt))}y.setRenderTarget(Bt),y.setClearColor(z,G),Xt!==void 0&&(W.viewport=Xt),y.toneMapping=Ot}function Ra(T,B,V){let W=B.isScene===!0?B.overrideMaterial:null;for(let F=0,pt=T.length;F<pt;F++){let St=T[F],Bt=St.object,Ot=St.geometry,Xt=W===null?St.material:W,Yt=St.group;Bt.layers.test(V.layers)&&Qd(Bt,B,V,Ot,Xt,Yt)}}function Qd(T,B,V,W,F,pt){T.onBeforeRender(y,B,V,W,F,pt),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(y,B,V,W,T,pt),F.transparent===!0&&F.side===Pe&&F.forceSinglePass===!1?(F.side=sn,F.needsUpdate=!0,y.renderBufferDirect(V,B,W,F,T,pt),F.side=hi,F.needsUpdate=!0,y.renderBufferDirect(V,B,W,F,T,pt),F.side=Pe):y.renderBufferDirect(V,B,W,F,T,pt),T.onAfterRender(y,B,V,W,F,pt)}function Ca(T,B,V){B.isScene!==!0&&(B=Gt);let W=wt.get(T),F=p.state.lights,pt=p.state.shadowsArray,St=F.state.version,Bt=Nt.getParameters(T,F.state,pt,B,V),Ot=Nt.getProgramCacheKey(Bt),Xt=W.programs;W.environment=T.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(T.isMeshStandardMaterial?k:S).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",qt),Xt=new Map,W.programs=Xt);let Yt=Xt.get(Ot);if(Yt!==void 0){if(W.currentProgram===Yt&&W.lightsStateVersion===St)return ep(T,Bt),Yt}else Bt.uniforms=Nt.getUniforms(T),T.onBeforeCompile(Bt,y),Yt=Nt.acquireProgram(Bt,Ot),Xt.set(Ot,Yt),W.uniforms=Bt.uniforms;let Ft=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=ft.uniform),ep(T,Bt),W.needsLights=Eg(T),W.lightsStateVersion=St,W.needsLights&&(Ft.ambientLightColor.value=F.state.ambient,Ft.lightProbe.value=F.state.probe,Ft.directionalLights.value=F.state.directional,Ft.directionalLightShadows.value=F.state.directionalShadow,Ft.spotLights.value=F.state.spot,Ft.spotLightShadows.value=F.state.spotShadow,Ft.rectAreaLights.value=F.state.rectArea,Ft.ltc_1.value=F.state.rectAreaLTC1,Ft.ltc_2.value=F.state.rectAreaLTC2,Ft.pointLights.value=F.state.point,Ft.pointLightShadows.value=F.state.pointShadow,Ft.hemisphereLights.value=F.state.hemi,Ft.directionalShadowMap.value=F.state.directionalShadowMap,Ft.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ft.spotShadowMap.value=F.state.spotShadowMap,Ft.spotLightMatrix.value=F.state.spotLightMatrix,Ft.spotLightMap.value=F.state.spotLightMap,Ft.pointShadowMap.value=F.state.pointShadowMap,Ft.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Yt,W.uniformsList=null,Yt}function tp(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Cr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function ep(T,B){let V=wt.get(T);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function vg(T,B,V,W,F){B.isScene!==!0&&(B=Gt),R.resetTextureUnits();let pt=B.fog,St=W.isMeshStandardMaterial?B.environment:null,Bt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:hn,Ot=(W.isMeshStandardMaterial?k:S).get(W.envMap||St),Xt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Yt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ft=!!V.morphAttributes.position,ce=!!V.morphAttributes.normal,Se=!!V.morphAttributes.color,Ce=is;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ce=y.toneMapping);let _n=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,fe=_n!==void 0?_n.length:0,Ht=wt.get(W),Si=p.state.lights;if(lt===!0&&(Mt===!0||T!==v)){let Un=T===v&&W.id===M;ft.setState(W,T,Un)}let de=!1;W.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Si.state.version||Ht.outputColorSpace!==Bt||F.isBatchedMesh&&Ht.batching===!1||!F.isBatchedMesh&&Ht.batching===!0||F.isBatchedMesh&&Ht.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ht.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ht.instancing===!1||!F.isInstancedMesh&&Ht.instancing===!0||F.isSkinnedMesh&&Ht.skinning===!1||!F.isSkinnedMesh&&Ht.skinning===!0||F.isInstancedMesh&&Ht.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ht.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ht.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ht.instancingMorph===!1&&F.morphTexture!==null||Ht.envMap!==Ot||W.fog===!0&&Ht.fog!==pt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ft.numPlanes||Ht.numIntersection!==ft.numIntersection)||Ht.vertexAlphas!==Xt||Ht.vertexTangents!==Yt||Ht.morphTargets!==Ft||Ht.morphNormals!==ce||Ht.morphColors!==Se||Ht.toneMapping!==Ce||Ht.morphTargetsCount!==fe)&&(de=!0):(de=!0,Ht.__version=W.version);let Yn=Ht.currentProgram;de===!0&&(Yn=Ca(W,B,F));let ir=!1,Sn=!1,go=!1,Ie=Yn.getUniforms(),ri=Ht.uniforms;if(dt.useProgram(Yn.program)&&(ir=!0,Sn=!0,go=!0),W.id!==M&&(M=W.id,Sn=!0),ir||v!==T){dt.buffers.depth.getReversed()?(q.copy(T.projectionMatrix),Ex(q),bx(q),Ie.setValue(P,"projectionMatrix",q)):Ie.setValue(P,"projectionMatrix",T.projectionMatrix),Ie.setValue(P,"viewMatrix",T.matrixWorldInverse);let Yi=Ie.map.cameraPosition;Yi!==void 0&&Yi.setValue(P,xt.setFromMatrixPosition(T.matrixWorld)),_t.logarithmicDepthBuffer&&Ie.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ie.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,Sn=!0,go=!0)}if(F.isSkinnedMesh){Ie.setOptional(P,F,"bindMatrix"),Ie.setOptional(P,F,"bindMatrixInverse");let Un=F.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Ie.setValue(P,"boneTexture",Un.boneTexture,R))}F.isBatchedMesh&&(Ie.setOptional(P,F,"batchingTexture"),Ie.setValue(P,"batchingTexture",F._matricesTexture,R),Ie.setOptional(P,F,"batchingIdTexture"),Ie.setValue(P,"batchingIdTexture",F._indirectTexture,R),Ie.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&Ie.setValue(P,"batchingColorTexture",F._colorsTexture,R));let xo=V.morphAttributes;if((xo.position!==void 0||xo.normal!==void 0||xo.color!==void 0)&&Wt.update(F,V,Yn),(Sn||Ht.receiveShadow!==F.receiveShadow)&&(Ht.receiveShadow=F.receiveShadow,Ie.setValue(P,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ri.envMap.value=Ot,ri.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(ri.envMapIntensity.value=B.environmentIntensity),Sn&&(Ie.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ht.needsLights&&Mg(ri,go),pt&&W.fog===!0&&yt.refreshFogUniforms(ri,pt),yt.refreshMaterialUniforms(ri,W,O,Z,p.state.transmissionRenderTarget[T.id]),Cr.upload(P,tp(Ht),ri,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Cr.upload(P,tp(Ht),ri,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ie.setValue(P,"center",F.center),Ie.setValue(P,"modelViewMatrix",F.modelViewMatrix),Ie.setValue(P,"normalMatrix",F.normalMatrix),Ie.setValue(P,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Un=W.uniformsGroups;for(let Yi=0,Zi=Un.length;Yi<Zi;Yi++){let np=Un[Yi];U.update(np,Yn),U.bind(np,Yn)}}return Yn}function Mg(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Eg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,B,V){wt.get(T.texture).__webglTexture=B,wt.get(T.depthTexture).__webglTexture=V;let W=wt.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let V=wt.get(T);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,V=0){I=T,b=B,w=V;let W=!0,F=null,pt=!1,St=!1;if(T){let Ot=wt.get(T);if(Ot.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(Ot.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ot.__hasExternalTextures)R.rebindTextures(T,wt.get(T.texture).__webglTexture,wt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ft=T.depthTexture;if(Ot.__boundDepthTexture!==Ft){if(Ft!==null&&wt.has(Ft)&&(T.width!==Ft.image.width||T.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Xt=T.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(St=!0);let Yt=wt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?F=Yt[B][V]:F=Yt[B],pt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?F=wt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?F=Yt[V]:F=Yt,C.copy(T.viewport),N.copy(T.scissor),D=T.scissorTest}else C.copy(ht).multiplyScalar(O).floor(),N.copy(Ct).multiplyScalar(O).floor(),D=zt;if(dt.bindFramebuffer(P.FRAMEBUFFER,F)&&W&&dt.drawBuffers(T,F),dt.viewport(C),dt.scissor(N),dt.setScissorTest(D),pt){let Ot=wt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ot.__webglTexture,V)}else if(St){let Ot=wt.get(T.texture),Xt=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.__webglTexture,V||0,Xt)}M=-1},this.readRenderTargetPixels=function(T,B,V,W,F,pt,St){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Bt=Bt[St]),Bt){dt.bindFramebuffer(P.FRAMEBUFFER,Bt);try{let Ot=T.texture,Xt=Ot.format,Yt=Ot.type;if(!_t.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&V>=0&&V<=T.height-F&&P.readPixels(B,V,W,F,Kt.convert(Xt),Kt.convert(Yt),pt)}finally{let Ot=I!==null?wt.get(I).__webglFramebuffer:null;dt.bindFramebuffer(P.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,B,V,W,F,pt,St){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Bt=Bt[St]),Bt){let Ot=T.texture,Xt=Ot.format,Yt=Ot.type;if(!_t.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-W&&V>=0&&V<=T.height-F){dt.bindFramebuffer(P.FRAMEBUFFER,Bt);let Ft=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ft),P.bufferData(P.PIXEL_PACK_BUFFER,pt.byteLength,P.STREAM_READ),P.readPixels(B,V,W,F,Kt.convert(Xt),Kt.convert(Yt),0);let ce=I!==null?wt.get(I).__webglFramebuffer:null;dt.bindFramebuffer(P.FRAMEBUFFER,ce);let Se=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Mx(P,Se,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ft),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,pt),P.deleteBuffer(Ft),P.deleteSync(Se),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,V=0){T.isTexture!==!0&&(Co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let W=Math.pow(2,-V),F=Math.floor(T.image.width*W),pt=Math.floor(T.image.height*W),St=B!==null?B.x:0,Bt=B!==null?B.y:0;R.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,St,Bt,F,pt),dt.unbindTexture()},this.copyTextureToTexture=function(T,B,V=null,W=null,F=0){T.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],B=arguments[2],F=arguments[3]||0,V=null);let pt,St,Bt,Ot,Xt,Yt,Ft,ce,Se,Ce=T.isCompressedTexture?T.mipmaps[F]:T.image;V!==null?(pt=V.max.x-V.min.x,St=V.max.y-V.min.y,Bt=V.isBox3?V.max.z-V.min.z:1,Ot=V.min.x,Xt=V.min.y,Yt=V.isBox3?V.min.z:0):(pt=Ce.width,St=Ce.height,Bt=Ce.depth||1,Ot=0,Xt=0,Yt=0),W!==null?(Ft=W.x,ce=W.y,Se=W.z):(Ft=0,ce=0,Se=0);let _n=Kt.convert(B.format),fe=Kt.convert(B.type),Ht;B.isData3DTexture?(R.setTexture3D(B,0),Ht=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),Ht=P.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),Ht=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let Si=P.getParameter(P.UNPACK_ROW_LENGTH),de=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Yn=P.getParameter(P.UNPACK_SKIP_PIXELS),ir=P.getParameter(P.UNPACK_SKIP_ROWS),Sn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ce.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ce.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ot),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Yt);let go=T.isDataArrayTexture||T.isData3DTexture,Ie=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ri=wt.get(T),xo=wt.get(B),Un=wt.get(ri.__renderTarget),Yi=wt.get(xo.__renderTarget);dt.bindFramebuffer(P.READ_FRAMEBUFFER,Un.__webglFramebuffer),dt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let Zi=0;Zi<Bt;Zi++)go&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(T).__webglTexture,F,Yt+Zi),T.isDepthTexture?(Ie&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(B).__webglTexture,F,Se+Zi),P.blitFramebuffer(Ot,Xt,pt,St,Ft,ce,pt,St,P.DEPTH_BUFFER_BIT,P.NEAREST)):Ie?P.copyTexSubImage3D(Ht,F,Ft,ce,Se+Zi,Ot,Xt,pt,St):P.copyTexSubImage2D(Ht,F,Ft,ce,Se+Zi,Ot,Xt,pt,St);dt.bindFramebuffer(P.READ_FRAMEBUFFER,null),dt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ie?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ht,F,Ft,ce,Se,pt,St,Bt,_n,fe,Ce.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ht,F,Ft,ce,Se,pt,St,Bt,_n,Ce.data):P.texSubImage3D(Ht,F,Ft,ce,Se,pt,St,Bt,_n,fe,Ce):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,F,Ft,ce,pt,St,_n,fe,Ce.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,F,Ft,ce,Ce.width,Ce.height,_n,Ce.data):P.texSubImage2D(P.TEXTURE_2D,F,Ft,ce,pt,St,_n,fe,Ce);P.pixelStorei(P.UNPACK_ROW_LENGTH,Si),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,de),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Yn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ir),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Sn),F===0&&B.generateMipmaps&&P.generateMipmap(Ht),dt.unbindTexture()},this.copyTextureToTexture3D=function(T,B,V=null,W=null,F=0){return T.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,T=arguments[2],B=arguments[3],F=arguments[4]||0),Co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,V,W,F)},this.initRenderTarget=function(T){wt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){b=0,w=0,I=null,dt.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Sc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Go=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},kr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new A,Ps=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Cn=class extends Mn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yr,Eo=new A,_r=new A,vr=new A,Mr=new nt,bo=new nt,Jm=new Ut,Ka=new A,So=new A,Ja=new A,im=new nt,wh=new nt,sm=new nt,zn=class extends we{constructor(t=new Cn){if(super(),this.isSprite=!0,this.type="Sprite",yr===void 0){yr=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kr(e,5);yr.setIndex([0,1,2,0,2,3]),yr.setAttribute("position",new Ps(n,3,0,!1)),yr.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=yr,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),Jm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ja(Ka.set(-.5,-.5,0),vr,o,_r,s,r),ja(So.set(.5,-.5,0),vr,o,_r,s,r),ja(Ja.set(.5,.5,0),vr,o,_r,s,r),im.set(0,0),wh.set(1,0),sm.set(1,1);let a=t.ray.intersectTriangle(Ka,So,Ja,!1,Eo);if(a===null&&(ja(So.set(-.5,.5,0),vr,o,_r,s,r),wh.set(0,1),a=t.ray.intersectTriangle(Ka,Ja,So,!1,Eo),a===null))return;let c=t.ray.origin.distanceTo(Eo);c<t.near||c>t.far||e.push({distance:c,point:Eo.clone(),uv:es.getInterpolation(Eo,Ka,So,Ja,im,wh,sm,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ja(i,t,e,n,s,r){Mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(bo.x=r*Mr.x-s*Mr.y,bo.y=s*Mr.x+r*Mr.y):bo.copy(Mr),i.copy(t),i.x+=bo.x,i.y+=bo.y,i.applyMatrix4(Jm)}var rm=new A,om=new ue,am=new ue,gE=new A,cm=new Ut,Qa=new A,Ah=new Rn,lm=new Ut,Rh=new Fr,Tc=class extends Dt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=op,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ah.copy(this.boundingSphere),Ah.applyMatrix4(s),t.ray.intersectsSphere(Ah)!==!1&&(lm.copy(s).invert(),Rh.copy(t.ray).applyMatrix4(lm),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Rh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===op?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;om.fromBufferAttribute(s.attributes.skinIndex,t),am.fromBufferAttribute(s.attributes.skinWeight,t),rm.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=am.getComponent(r);if(o!==0){let a=om.getComponent(r);cm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(gE.copy(rm).applyMatrix4(cm),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Vo=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},wc=class extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=rn,h=rn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hm=new Ut,xE=new Ut,Ac=class i{constructor(t=[],e=[]){this.uuid=Fn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ut;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:xE;hm.multiplyMatrices(a,e[r]),hm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new wc(e,t,t,On,jn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vo),this.bones.push(o),this.boneInverses.push(new Ut().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ls=class extends le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new Ut,um=new Ut,tc=[],fm=new cn,yE=new Ut,To=new Dt,wo=new Rn,ln=class extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yE)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),fm.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(fm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),wo.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),t.ray.intersectsSphere(wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),um.multiplyMatrices(n,Er),To.matrixWorld=um,To.raycast(t,tc);for(let o=0,a=tc.length;o<a;o++){let c=tc[o];c.instanceId=r,c.object=this,e.push(c)}tc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wc(new Float32Array(s*this.count),s,this.count,lf,jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Wo=class extends Mn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Rc=new A,Cc=new A,dm=new Ut,Ao=new Fr,ec=new Rn,Ch=new A,pm=new A,Gr=class extends we{constructor(t=new he,e=new Wo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Rc.fromBufferAttribute(e,s-1),Cc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Rc.distanceTo(Cc);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,t.ray.intersectsSphere(ec)===!1)return;dm.copy(s).invert(),Ao.copy(t.ray).applyMatrix4(dm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),E=h.getX(x+1),_=nc(this,t,Ao,c,p,E);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=nc(this,t,Ao,c,x,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=nc(this,t,Ao,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=nc(this,t,Ao,c,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nc(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Rc.fromBufferAttribute(o,s),Cc.fromBufferAttribute(o,r),e.distanceSqToSegment(Rc,Cc,Ch,pm)>n)return;Ch.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ch);if(!(c<t.near||c>t.far))return{distance:c,point:pm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var mm=new A,gm=new A,Vr=class extends Gr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)mm.fromBufferAttribute(e,s),gm.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mm.distanceTo(gm);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ic=class extends Gr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ds=class extends Mn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xm=new Ut,Uu=new Fr,ic=new Rn,sc=new A,Ns=class extends we{constructor(t=new he,e=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(s),ic.radius+=r,t.ray.intersectsSphere(ic)===!1)return;xm.copy(s).invert(),Uu.copy(t.ray).applyMatrix4(xm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);sc.fromBufferAttribute(u,m),ym(sc,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)sc.fromBufferAttribute(u,g),ym(sc,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ym(i,t,e,n,s,r,o){let a=Uu.distanceSqToPoint(i);if(a<e){let c=new A;Uu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ne=class extends Ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new nt:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new A,s=[],r=[],o=[],a=new A,c=new Ut;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($e(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xo=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bu=class extends Xo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mf(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var rc=new A,Ih=new mf,Ph=new mf,Lh=new mf,Us=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(rc.subVectors(s[0],s[1]).add(s[0]),l=rc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(rc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ih.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Ph.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Lh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ph.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Lh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ih.calc(c),Ph.calc(c),Lh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _m(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function _E(i,t){let e=1-i;return e*e*t}function vE(i,t){return 2*(1-i)*i*t}function ME(i,t){return i*i*t}function Uo(i,t,e,n){return _E(i,t)+vE(i,e)+ME(i,n)}function EE(i,t){let e=1-i;return e*e*e*t}function bE(i,t){let e=1-i;return 3*e*e*i*t}function SE(i,t){return 3*(1-i)*i*i*t}function TE(i,t){return i*i*i*t}function Bo(i,t,e,n,s){return EE(i,t)+bE(i,e)+SE(i,n)+TE(i,s)}var Pc=class extends kn{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bo(t,s.x,r.x,o.x,a.x),Bo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ou=class extends kn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bo(t,s.x,r.x,o.x,a.x),Bo(t,s.y,r.y,o.y,a.y),Bo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lc=class extends kn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends kn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends kn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Uo(t,s.x,r.x,o.x),Uo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends kn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Uo(t,s.x,r.x,o.x),Uo(t,s.y,r.y,o.y),Uo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uc=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(_m(a,c.x,l.x,h.x,u.x),_m(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Bc=Object.freeze({__proto__:null,ArcCurve:Bu,CatmullRomCurve3:Us,CubicBezierCurve:Pc,CubicBezierCurve3:Ou,EllipseCurve:Xo,LineCurve:Lc,LineCurve3:qo,QuadraticBezierCurve:Dc,QuadraticBezierCurve3:Nc,SplineCurve:Uc}),Fu=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bc[s.type]().fromJSON(s))}return this}},Oc=class extends Fu{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lc(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Dc(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Pc(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Uc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Xo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Fc=class i extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new A,h=new nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Me=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;E(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function E(){let y=new A,L=new A,b=0,w=(e-t)/n;for(let I=0;I<=r;I++){let M=[],v=I/r,C=v*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,z=D*c+a,G=Math.sin(z),H=Math.cos(z);L.x=C*G,L.y=-v*n+m,L.z=C*H,u.push(L.x,L.y,L.z),y.set(G,w,H).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-v),M.push(g++)}x.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let v=x[M][I],C=x[M+1][I],N=x[M+1][I+1],D=x[M][I+1];(t>0||M!==0)&&(h.push(v,C,D),b+=3),(e>0||M!==r-1)&&(h.push(C,N,D),b+=3)}l.addGroup(p,b,0),p+=b}function _(y){let L=g,b=new nt,w=new A,I=0,M=y===!0?t:e,v=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let C=g;for(let N=0;N<=s;N++){let z=N/s*c+a,G=Math.cos(z),H=Math.sin(z);w.x=M*H,w.y=m*v,w.z=M*G,u.push(w.x,w.y,w.z),f.push(0,v,0),b.x=G*.5+.5,b.y=H*.5*v+.5,d.push(b.x,b.y),g++}for(let N=0;N<s;N++){let D=L+N,z=C+N;y===!0?h.push(z,z+1,D):h.push(z+1,z,D),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},os=class i extends Me{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yo=class extends Oc{constructor(t){super(t),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Oc().fromJSON(s))}return this}},wE={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=PE(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Zo(r,o,e,a,c,d,0),o}};function jm(i,t,e,n,s){let r,o;if(s===GE(i,t,e,n)>0)for(r=t;r<e;r+=n)o=vm(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=vm(r,i[r],i[r+1],o);return o&&$c(o,o.next)&&(Ko(o),o=o.next),o}function Bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($c(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&BE(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?RE(i,n,s,r):AE(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ko(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=CE(Bs(i),t,e),Zo(i,t,e,n,s,r,2)):o===2&&IE(i,t,e,n,s,r):Zo(Bs(i),t,e,n,s,r,1);break}}}function AE(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Tr(s,a,r,c,o,l,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function RE(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Hu(d,g,t,e,n),E=Hu(x,m,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=E;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Tr(a,h,c,u,l,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Tr(a,h,c,u,l,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Tr(a,h,c,u,l,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=E;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Tr(a,h,c,u,l,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function CE(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!$c(s,r)&&Qm(s,n,n.next,r)&&$o(s,r)&&$o(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ko(n),Ko(n.next),n=i=r),n=n.next}while(n!==i);return Bs(n)}function IE(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&HE(o,a)){let c=t0(o,a);o=Bs(o,o.next),c=Bs(c,c.next),Zo(o,t,e,n,s,r,0),Zo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function PE(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=jm(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(FE(l));for(s.sort(LE),r=0;r<s.length;r++)e=DE(s[r],e);return e}function LE(i,t){return i.x-t.x}function DE(i,t){let e=NE(i,t);if(!e)return t;let n=t0(e,i);return Bs(n,n.next),Bs(e,e.next)}function NE(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Tr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),$o(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&UE(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function UE(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function BE(i,t,e,n){let s=i;do s.z===0&&(s.z=Hu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,OE(s)}function OE(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Hu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function FE(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Tr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function HE(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zE(i,t)&&($o(i,t)&&$o(t,i)&&kE(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||$c(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $c(i,t){return i.x===t.x&&i.y===t.y}function Qm(i,t,e,n){let s=ac(Oe(i,t,e)),r=ac(Oe(i,t,n)),o=ac(Oe(e,n,i)),a=ac(Oe(e,n,t));return!!(s!==r&&o!==a||s===0&&oc(i,e,t)||r===0&&oc(i,n,t)||o===0&&oc(e,i,n)||a===0&&oc(e,t,n))}function oc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ac(i){return i>0?1:i<0?-1:0}function zE(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $o(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function kE(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function t0(i,t){let e=new zu(i.i,i.x,i.y),n=new zu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vm(i,t,e,n){let s=new zu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function GE(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Oo=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mm(t),Em(n,t);let o=t.length;e.forEach(Mm);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Em(n,e[c]);let a=wE.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Mm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Em(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hc=class i extends he{constructor(t=new Yo([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:VE,_,y=!1,L,b,w,I;p&&(_=p.getSpacedPoints(h),y=!0,f=!1,L=p.computeFrenetFrames(h,!1),b=new A,w=new A,I=new A),f||(m=0,d=0,g=0,x=0);let M=a.extractPoints(l),v=M.shape,C=M.holes;if(!Oo.isClockWise(v)){v=v.reverse();for(let J=0,at=C.length;J<at;J++){let P=C[J];Oo.isClockWise(P)&&(C[J]=P.reverse())}}let D=Oo.triangulateShape(v,C),z=v;for(let J=0,at=C.length;J<at;J++){let P=C[J];v=v.concat(P)}function G(J,at,P){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(at,P)}let H=v.length,Z=D.length;function O(J,at,P){let It,rt,_t,dt=J.x-at.x,kt=J.y-at.y,wt=P.x-J.x,R=P.y-J.y,S=dt*dt+kt*kt,k=dt*R-kt*wt;if(Math.abs(k)>Number.EPSILON){let Q=Math.sqrt(S),ot=Math.sqrt(wt*wt+R*R),tt=at.x-kt/Q,Nt=at.y+dt/Q,yt=P.x-R/ot,Rt=P.y+wt/ot,re=((yt-tt)*R-(Rt-Nt)*wt)/(dt*R-kt*wt);It=tt+dt*re-J.x,rt=Nt+kt*re-J.y;let ft=It*It+rt*rt;if(ft<=2)return new nt(It,rt);_t=Math.sqrt(ft/2)}else{let Q=!1;dt>Number.EPSILON?wt>Number.EPSILON&&(Q=!0):dt<-Number.EPSILON?wt<-Number.EPSILON&&(Q=!0):Math.sign(kt)===Math.sign(R)&&(Q=!0),Q?(It=-kt,rt=dt,_t=Math.sqrt(S)):(It=dt,rt=kt,_t=Math.sqrt(S/2))}return new nt(It/_t,rt/_t)}let j=[];for(let J=0,at=z.length,P=at-1,It=J+1;J<at;J++,P++,It++)P===at&&(P=0),It===at&&(It=0),j[J]=O(z[J],z[P],z[It]);let ct=[],ht,Ct=j.concat();for(let J=0,at=C.length;J<at;J++){let P=C[J];ht=[];for(let It=0,rt=P.length,_t=rt-1,dt=It+1;It<rt;It++,_t++,dt++)_t===rt&&(_t=0),dt===rt&&(dt=0),ht[It]=O(P[It],P[_t],P[dt]);ct.push(ht),Ct=Ct.concat(ht)}for(let J=0;J<m;J++){let at=J/m,P=d*Math.cos(at*Math.PI/2),It=g*Math.sin(at*Math.PI/2)+x;for(let rt=0,_t=z.length;rt<_t;rt++){let dt=G(z[rt],j[rt],It);q(dt.x,dt.y,-P)}for(let rt=0,_t=C.length;rt<_t;rt++){let dt=C[rt];ht=ct[rt];for(let kt=0,wt=dt.length;kt<wt;kt++){let R=G(dt[kt],ht[kt],It);q(R.x,R.y,-P)}}}let zt=g+x;for(let J=0;J<H;J++){let at=f?G(v[J],Ct[J],zt):v[J];y?(w.copy(L.normals[0]).multiplyScalar(at.x),b.copy(L.binormals[0]).multiplyScalar(at.y),I.copy(_[0]).add(w).add(b),q(I.x,I.y,I.z)):q(at.x,at.y,0)}for(let J=1;J<=h;J++)for(let at=0;at<H;at++){let P=f?G(v[at],Ct[at],zt):v[at];y?(w.copy(L.normals[J]).multiplyScalar(P.x),b.copy(L.binormals[J]).multiplyScalar(P.y),I.copy(_[J]).add(w).add(b),q(I.x,I.y,I.z)):q(P.x,P.y,u/h*J)}for(let J=m-1;J>=0;J--){let at=J/m,P=d*Math.cos(at*Math.PI/2),It=g*Math.sin(at*Math.PI/2)+x;for(let rt=0,_t=z.length;rt<_t;rt++){let dt=G(z[rt],j[rt],It);q(dt.x,dt.y,u+P)}for(let rt=0,_t=C.length;rt<_t;rt++){let dt=C[rt];ht=ct[rt];for(let kt=0,wt=dt.length;kt<wt;kt++){let R=G(dt[kt],ht[kt],It);y?q(R.x,R.y+_[h-1].y,_[h-1].x+P):q(R.x,R.y,u+P)}}}Y(),lt();function Y(){let J=s.length/3;if(f){let at=0,P=H*at;for(let It=0;It<Z;It++){let rt=D[It];K(rt[2]+P,rt[1]+P,rt[0]+P)}at=h+m*2,P=H*at;for(let It=0;It<Z;It++){let rt=D[It];K(rt[0]+P,rt[1]+P,rt[2]+P)}}else{for(let at=0;at<Z;at++){let P=D[at];K(P[2],P[1],P[0])}for(let at=0;at<Z;at++){let P=D[at];K(P[0]+H*h,P[1]+H*h,P[2]+H*h)}}n.addGroup(J,s.length/3-J,0)}function lt(){let J=s.length/3,at=0;Mt(z,at),at+=z.length;for(let P=0,It=C.length;P<It;P++){let rt=C[P];Mt(rt,at),at+=rt.length}n.addGroup(J,s.length/3-J,1)}function Mt(J,at){let P=J.length;for(;--P>=0;){let It=P,rt=P-1;rt<0&&(rt=J.length-1);for(let _t=0,dt=h+m*2;_t<dt;_t++){let kt=H*_t,wt=H*(_t+1),R=at+It+kt,S=at+rt+kt,k=at+rt+wt,Q=at+It+wt;xt(R,S,k,Q)}}}function q(J,at,P){c.push(J),c.push(at),c.push(P)}function K(J,at,P){Et(J),Et(at),Et(P);let It=s.length/3,rt=E.generateTopUV(n,s,It-3,It-2,It-1);Gt(rt[0]),Gt(rt[1]),Gt(rt[2])}function xt(J,at,P,It){Et(J),Et(at),Et(It),Et(at),Et(P),Et(It);let rt=s.length/3,_t=E.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Gt(_t[0]),Gt(_t[1]),Gt(_t[3]),Gt(_t[1]),Gt(_t[2]),Gt(_t[3])}function Et(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function Gt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return WE(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bc[s.type]().fromJSON(s)),new i(n,t.options)}},VE={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,c),new nt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new nt(o,1-c),new nt(l,1-u),new nt(f,1-g),new nt(x,1-p)]:[new nt(a,1-c),new nt(h,1-u),new nt(d,1-g),new nt(m,1-p)]}};function WE(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jo=class i extends he{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new A,g=new nt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let E=p+m,_=E,y=E+n+1,L=E+n+2,b=E+1;a.push(_,y,b),a.push(y,L,b)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Bi=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new A,f=new A,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let E=[],_=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let b=L/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(b+y,1-_),E.push(l++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let _=h[p][E+1],y=h[p][E],L=h[p+1][E],b=h[p+1][E+1];(p!==0||o>0)&&d.push(_,y,b),(p!==n-1||c<Math.PI)&&d.push(y,L,b)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oi=class i extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new A,u=new A,f=new A;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,E=(s+1)*d+g;o.push(x,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var jo=class i extends he{constructor(t=new Nc(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,c=new A,l=new nt,h=new A,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),E(),p()}function m(_){h=t.getPointAt(_/e,h);let y=o.normals[_],L=o.binormals[_];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,I=Math.sin(w),M=-Math.cos(w);c.x=M*y.x+I*L.x,c.y=M*y.y+I*L.y,c.z=M*y.z+I*L.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let L=(s+1)*(_-1)+(y-1),b=(s+1)*_+(y-1),w=(s+1)*_+y,I=(s+1)*(_-1)+y;g.push(L,b,I),g.push(b,w,I)}}function E(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Bc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var zc=class extends Le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},At=class extends Mn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=km,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},De=class extends At{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function cc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function XE(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qE(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function bm(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function e0(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ku=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ap,endingEnd:ap}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cp:r=t,a=2*e-n;break;case lp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cp:o=t,c=2*n-e;break;case lp:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,E=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+E*o[l+L]+_*o[c+L]+y*o[u+L];return r}},Gu=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Vu=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cc(e,this.TimeBufferType),this.values=cc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cc(t.times,Array),values:cc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ku(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Br:e=this.InterpolantFactoryMethodLinear;break;case Ql:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&XE(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ql,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Br;var cs=class extends Gn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Ur;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Gn{};kc.prototype.ValueTypeName="color";var Fi=class extends Gn{};Fi.prototype.ValueTypeName="number";var Wu=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)We.slerpFlat(r,0,o,l-a,o,l,c);return r}},Hi=class extends Gn{InterpolantFactoryMethodLinear(t){return new Wu(this.times,this.values,this.getValueSize(),t)}};Hi.prototype.ValueTypeName="quaternion";Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Gn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ur;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Gn{};zi.prototype.ValueTypeName="vector";var Gc=class{constructor(t="",e=-1,n=[],s=Yg){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Fn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(ZE(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=qE(c);c=bm(c,1,h),l=bm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Fi(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];e0(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let E=0;E!==f[g].morphTargets.length;++E){let _=f[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new Fi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(zi,d+".position",f,"pos",s),n(Hi,d+".quaternion",f,"rot",s),n(zi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function YE(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return kc;case"quaternion":return Hi;case"bool":case"boolean":return cs;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ZE(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=YE(i.type);if(i.times===void 0){let e=[],n=[];e0(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var ns={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Xu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},$E=new Xu,ki=class{constructor(t){this.manager=t!==void 0?t:$E,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},qu=class extends Error{constructor(t,e){super(t),this.response=e}},Qo=class extends ki{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ns.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ii[t]!==void 0){Ii[t].push({onLoad:e,onProgress:n,onError:s});return}Ii[t]=[],Ii[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ii[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){E();function E(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let b=0,w=h.length;b<w;b++){let I=h[b];I.onProgress&&I.onProgress(L)}p.enqueue(y),E()}},_=>{p.error(_)})}}});return new Response(m)}else throw new qu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{ns.add(t,l);let h=Ii[t];delete Ii[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ii[t];if(h===void 0)throw this.manager.itemError(t),l;delete Ii[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Yu=class extends ki{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ns.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=zo("img");function c(){h(),ns.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Wr=class extends ki{constructor(t){super(t)}load(t,e,n,s){let r=new Ke,o=new Yu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Xr=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Vc=class extends Xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Dh=new Ut,Sm=new A,Tm=new A,ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sm),Tm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tm),e.updateMatrixWorld(),Dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zu=class extends ta{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Or*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},qr=class extends Xr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},wm=new Ut,Ro=new A,Nh=new A,$u=class extends ta{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ro.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ro),Nh.copy(n.position),Nh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Nh),n.updateMatrixWorld(),s.makeTranslation(-Ro.x,-Ro.y,-Ro.z),wm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wm)}},ui=class extends Xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ku=class extends ta{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Ku}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var hs=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Wc=class extends ki{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ns.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ns.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),ns.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});ns.add(t,c),r.manager.itemStart(t)}};var Zr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Am(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Am();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Am(){return performance.now()}var gf="\\[\\]\\.:\\/",KE=new RegExp("["+gf+"]","g"),xf="[^"+gf+"]",JE="[^"+gf.replace("\\.","")+"]",jE=/((?:WC+[\/:])*)/.source.replace("WC",xf),QE=/(WCOD+)?/.source.replace("WCOD",JE),tb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),eb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),nb=new RegExp("^"+jE+QE+tb+eb+"$"),ib=["material","materials","bones","map"],Ju=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(KE,"")}static parseTrackName(t){let e=nb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ib.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Ju;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Kc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sb=new rs(-1,1,1,-1,0,1),yf=class extends he{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},rb=new yf,us=class{constructor(t){this._mesh=new Dt(rb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Kr=class extends Pn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fi.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new us(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ia=class extends Pn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Jc=class extends Pn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var jc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kr(Kc),this.copyPass.material.blending=li,this.clock=new Zr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ia!==void 0&&(o instanceof ia?n=!0:o instanceof Jc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Qc=class extends Pn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var n0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Jr=class i extends Pn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new ut(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(r,o,{type:In}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Je(r,o,{type:In});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Je(r,o,{type:In});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=n0;this.highPassUniforms=fi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Kc;this.copyUniforms=fi.clone(h.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:on,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ut,this.oldClearAlpha=1,this.basic=new ae,this.fsQuad=new us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Jr.BlurDirectionX=new nt(1,0);Jr.BlurDirectionY=new nt(0,1);var i0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var tl=class extends Pn{constructor(){super();let t=i0;this.uniforms=fi.clone(t.uniforms),this.material=new zc({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ef?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===nf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ob=new Wr,_f=new Map;function jr(i,t=1,e=1,n=!1){let s=i+"|"+t+"|"+e;if(_f.has(s))return _f.get(s);let r=ob.load(`/textures/${i}.jpg`);return r.wrapS=r.wrapT=an,r.repeat.set(t,e),r.anisotropy=8,r.colorSpace=n?te:ai,_f.set(s,r),r}function Fs(i,t,e){return{map:jr(i+"_diff",t,e,!0),normalMap:jr(i+"_nor_gl",t,e),roughnessMap:jr(i+"_rough",t,e)}}function s0(i,t,e,n=1){i.onBeforeCompile=s=>{s.uniforms.uDetail={value:t},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uDetail;`).replace("#include <map_fragment>",`#include <map_fragment>
        vec3 det = texture2D(uDetail, vNormalMapUv).rgb / ${e.toFixed(3)};
        diffuseColor.rgb *= mix(vec3(1.0), clamp(det, 0.0, 2.2), ${n.toFixed(2)});`)},i.customProgramCacheKey=()=>"detail-"+t.uuid}function pi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new he,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=r0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=r0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function r0(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new le(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function vf(i,t){if(t===zm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===na||t===qc){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===na)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var Ln=8,Hs=1.6,$t=15,ab=[[-200,0,-150],[0,2,-175],[200,6,-150],[285,10,-60],[265,13,60],[180,9,125],[100,4,95],[35,2,150],[60,6,240],[-40,11,285],[-185,8,235],[-265,4,120],[-235,1,10],[-285,0,-85]],Ef=[{kind:"dock",from:.1,to:.34},{kind:"industry",from:.46,to:.9}],Ue={cyan:58879,pink:16722902,yellow:16576010,orange:16742938,red:16722509};function sa(i,t,e){let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}var Re=(i,t)=>i+Math.random()*(t-i),Mf=i=>i[Math.floor(Math.random()*i.length)];function mi(i,t,e,n,s=!0){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let o=new Ne(r);return o.wrapS=o.wrapT=an,s&&(o.colorSpace=te),o.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),o}function el(i,t,e,n){let s=i.getImageData(0,0,t,e),r=s.data;for(let o=0;o<r.length;o+=4){let a=(Math.random()-.5)*n;r[o]+=a,r[o+1]+=a,r[o+2]+=a}i.putImageData(s,0,0)}function bf(i=128,t=0){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d"),s=n.createRadialGradient(i/2,i/2,t,i/2,i/2,i/2);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.35,"rgba(255,255,255,0.45)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,i,i),new Ne(e)}function nl(i,t,e,n,s,r,o){let a=new Dt(new st(i,t,e),n);return a.position.set(s,r,o),a}var il=class{constructor(){let t=ab.map(([l,h,u])=>new A(l,h,u));this.curve=new Us(t,!0,"centripetal"),this.length=this.curve.getLength();let e=this.N=Math.round(this.length/1.5);this.seg=this.length/e,this.pts=this.curve.getSpacedPoints(e).slice(0,e),this.tan=[],this.side=[];for(let l=0;l<e;l++){let h=this.pts[(l-1+e)%e],u=this.pts[(l+1)%e],f=new A(u.x-h.x,0,u.z-h.z).normalize();this.tan.push(f),this.side.push(new A(f.z,0,-f.x))}let n=l=>Math.atan2(l.x,l.z);this.curv=[];for(let l=0;l<e;l++){let h=n(this.tan[(l+3)%e])-n(this.tan[(l-3+e)%e]);this.curv.push(Math.atan2(Math.sin(h),Math.cos(h))/(6*this.seg))}this.corner=this.curv.map((l,h)=>{let u=0;for(let f=-14;f<=14;f++)u=Math.max(u,Math.abs(this.curv[(h+f+e)%e]));return sa(1/110,1/55,u)});let s=1/0,r=-1/0,o=1/0,a=-1/0,c=1/0;for(let l of this.pts)s=Math.min(s,l.x),r=Math.max(r,l.x),o=Math.min(o,l.z),a=Math.max(a,l.z),c=Math.min(c,l.y);this.bounds={minX:s,maxX:r,minZ:o,maxZ:a},this.cx=(s+r)/2,this.cz=(o+a)/2,this.groundY=c-.6}at(t,e,n=0){let s=this.pts[t],r=this.side[t];return new A(s.x+r.x*e,s.y+n,s.z+r.z*e)}zoneAt(t){let e=t/this.N,n=Ef.find(s=>e>=s.from&&e<=s.to);return n?n.kind:null}isCurb(t){return this.corner[t]>.3}project(t,e,n=-1){let s=this.N,r=0,o=1/0;if(n>=0)for(let p=-30;p<=30;p++){let E=(n+p+s)%s,_=this.pts[E],y=(_.x-t)**2+(_.z-e)**2;y<o&&(o=y,r=E)}(n<0||o>900)&&({best:r,bd:o}=this.nearestGlobal(t,e));let a=this.pts[r],c=this.tan[r],l=this.side[r],h=t-a.x,u=e-a.z,f=h*c.x+u*c.z,d=h*l.x+u*l.z,g=this.pts[(r+1)%s],x=this.pts[(r-1+s)%s],m=(g.y-x.y)/(2*this.seg);return{i:r,off:d,along:f,y:a.y+m*f,slope:m,t:c,s:l}}nearestGlobal(t,e){let n=this.N,s=0,r=1/0;for(let a=0;a<n;a+=4){let c=this.pts[a],l=(c.x-t)**2+(c.z-e)**2;l<r&&(r=l,s=a)}let o=s;for(let a=-4;a<=4;a++){let c=(o+a+n)%n,l=this.pts[c],h=(l.x-t)**2+(l.z-e)**2;h<r&&(r=h,s=c)}return{best:s,bd:r}}terrainInfo(t,e){let{best:n,bd:s}=this.nearestGlobal(t,e),r=Math.sqrt(s),o=this.pts[n],a=sa($t+2,$t+60,r),c=(o.y-.35)*(1-a)+this.groundY*a,l=Math.hypot(t-this.cx,e-this.cz);return{h:c,d:r,r:l}}gridPose(t){let e=Math.floor(t/2),n=t%2,s=8+e*9,r=(-Math.round(s/this.seg)%this.N+this.N)%this.N,o=this.tan[r];return{pos:this.at(r,n?3.4:-3.4,0),yaw:Math.atan2(o.x,o.z),i:r}}roadMatrix(t,e,n,s=.03){let r=this.N,o=this.pts[(t-1+r)%r],a=this.pts[(t+1)%r],c=new A().subVectors(a,o).normalize(),l=this.side[t],h=new A().crossVectors(c,l).normalize(),u=new Ut().makeBasis(l,h,c);return u.scale(new A(n,1,n)),u.setPosition(this.at(t,e,s)),u}stripGeo(t,e,n,s=0,r=this.N){let o=this.N,a=new Float32Array((r+1)*6),c=new Float32Array((r+1)*4),l=[];for(let u=0;u<=r;u++){let f=(s+u)%o,d=t(f),g=e(f);a.set([d.x,d.y,d.z,g.x,g.y,g.z],u*6);let x=(s+u)*this.seg/n;if(c.set([0,x,1,x],u*4),u<r){let m=u*2;l.push(m,m+2,m+1,m+1,m+2,m+3)}}let h=new he;return h.setAttribute("position",new le(a,3)),h.setAttribute("uv",new le(c,2)),h.setIndex(l),h.computeVertexNormals(),h}strip(t,e,n,s){return s.side=Pe,new Dt(this.stripGeo(t,e,n),s)}ranges(t){let e=this.N,n=[],s=-1;for(let r=0;r<=e;r++){let o=r<e&&t(r);o&&s<0&&(s=r),!o&&s>=0&&(n.push([s,r-s]),s=-1)}return n}build(t,e){this.renderer=e;let n=mi(512,512,(x,m,p)=>{x.fillStyle="#1a1b21",x.fillRect(0,0,m,p),el(x,m,p,20),x.fillStyle="rgba(0,0,0,0.28)",x.fillRect(128,0,44,p),x.fillRect(m-172,0,44,p),x.fillStyle="#dfe3ee",x.fillRect(12,0,9,p),x.fillRect(m-21,0,9,p),x.fillRect(m/2-4,0,8,p/2)},e),s=mi(256,256,(x,m,p)=>{x.fillStyle="#8a8a8a",x.fillRect(0,0,m,p);for(let E=0;E<34;E++){let _=Math.random()*m,y=Math.random()*p,L=10+Math.random()*42,b=x.createRadialGradient(_,y,0,_,y,L);b.addColorStop(0,"rgba(14,14,14,1)"),b.addColorStop(.6,"rgba(14,14,14,0.7)"),b.addColorStop(1,"rgba(14,14,14,0)"),x.fillStyle=b,x.fillRect(0,0,m,p)}el(x,m,p,26)},e,!1);s.repeat.set(1.3,.42);let r=new At({map:n,roughnessMap:s,roughness:1,metalness:0,envMapIntensity:1.5,normalMap:jr("asphalt_track_nor_gl",8,10),normalScale:new nt(.9,.9)});s0(r,jr("asphalt_track_diff",8,10),.121,.85);let o=this.strip(x=>this.at(x,-Ln,0),x=>this.at(x,Ln,0),20,r);o.receiveShadow=!0,t.add(o);let a=new At({color:5921891,...Fs("asphalt_track",1,5),roughness:.9,envMapIntensity:1.2});for(let x of[-1,1]){let m=this.strip(p=>this.at(p,x*Ln,.005),p=>this.at(p,x*(Ln+Hs),.005),10,a);m.receiveShadow=!0,t.add(m)}let c=mi(64,128,(x,m,p)=>{x.fillStyle="#fcee0a",x.fillRect(0,0,m,p/2),x.fillStyle="#101014",x.fillRect(0,p/2,m,p/2),el(x,m,p,12)},e),l=new At({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.35,roughness:.5,side:Pe}),h=[];for(let[x,m]of this.ranges(p=>this.isCurb(p)))for(let p of[-1,1])h.push(this.stripGeo(E=>this.at(E,p*Ln,.03),E=>this.at(E,p*(Ln+Hs),.09),4,x,m));if(h.length){let x=new Dt(pi(h),l);x.receiveShadow=!0,t.add(x)}let u=new At({color:7106164,...Fs("concrete_wall_003",1,4),roughness:1,metalness:0,envMapIntensity:.9});for(let x of[-1,1]){let m=this.strip(E=>this.at(E,x*$t,-.6),E=>this.at(E,x*$t,1.05),8,u.clone());m.castShadow=!0,m.receiveShadow=!0,t.add(m);let p=new ae({color:x<0?Ue.pink:Ue.cyan,side:Pe});p.color.multiplyScalar(3.2),t.add(new Dt(this.stripGeo(E=>this.at(E,x*($t-.02),1.05),E=>this.at(E,x*($t-.02),1.22),8),p))}let f=mi(64,128,(x,m,p)=>{x.fillStyle="#08080b",x.fillRect(0,0,m,p),x.fillStyle="#fcee0a",x.beginPath(),x.moveTo(8,p*.8),x.lineTo(m/2,p*.45),x.lineTo(m-8,p*.8),x.lineTo(m-8,p*.55),x.lineTo(m/2,p*.2),x.lineTo(8,p*.55),x.closePath(),x.fill()},e),d=new ae({map:f,side:Pe});d.color.setScalar(2.4);let g=[];for(let[x,m]of this.ranges(p=>Math.abs(this.curv[p])>1/48)){let p=(x+Math.floor(m/2))%this.N,E=this.curv[p]>0?1:-1,_=Math.max(0,x-12),y=m+24;g.push(this.stripGeo(L=>this.at(L,E*($t-.05),0),L=>this.at(L,E*($t-.05),.95),3.2,_,y))}g.length&&t.add(new Dt(pi(g),d)),this.buildGround(t,e),this.buildLamps(t),this.buildCity(t,e),this.buildStart(t,e)}buildGround(t,e){let{minX:n,maxX:s,minZ:r,maxZ:o}=this.bounds,a=s-n+3200,c=o-r+3200,l=300,h=new Ae(a,c,l,l);h.rotateX(-Math.PI/2);let u=h.attributes.position,f=new Float32Array(u.count*3),d=new ut,g=new ut(1184536),x=new ut(1776674),m=new ut(2236189);for(let _=0;_<u.count;_++){let y=u.getX(_)+this.cx,L=u.getZ(_)+this.cz,{h:b,d:w}=this.terrainInfo(y,L);u.setXYZ(_,y,b,L);let I=.5+.5*Math.sin(y*.03+Math.sin(L*.02)*2)*Math.cos(L*.035);d.copy(g).lerp(x,I),d.lerp(m,1-sa($t+2,$t+10,w)),f.set([d.r,d.g,d.b],_*3)}h.setAttribute("color",new le(f,3)),h.computeVertexNormals();let p=mi(128,128,(_,y,L)=>{_.fillStyle="#c8c8c8",_.fillRect(0,0,y,L),el(_,y,L,60)},e);p.repeat.set(a/8,c/8);let E=new Dt(h,new At({vertexColors:!0,map:p,roughness:.7,envMapIntensity:.6}));E.receiveShadow=!0,t.add(E)}buildLamps(t){let e=Math.floor(this.length/36),n=9,s=9,r=new Me(.12,.17,n,8);r.translate(0,n/2,0);let o=new st(.12,.12,s);o.translate(0,n,s/2);let a=new st(.5,.12,1.4);a.translate(0,n-.1,s);let c=new At({color:2303534,metalness:.8,roughness:.35}),l=new ln(pi([r,o]),c,e),h=new ae({color:16777215});h.color.setScalar(3.5);let u=new ln(a,h,e),f=new ae({map:bf(128),transparent:!0,blending:on,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});f.color.setScalar(.7);let d=new Ae(1,1);d.rotateX(-Math.PI/2);let g=new ln(d,f,e),x=[new ut(16766888),new ut(Ue.cyan),new ut(16766888),new ut(Ue.pink)],m=new Ut,p=new We,E=new A(0,1,0),_=new A(1,1,1);for(let y=0;y<e;y++){let L=Math.floor(y*this.N/e),b=y%2?1:-1,w=this.tan[L],I=Math.atan2(w.x,w.z)+(b>0?-Math.PI/2:Math.PI/2);m.compose(this.at(L,b*($t+1.3),-.6),p.setFromAxisAngle(E,I),_),l.setMatrixAt(y,m),u.setMatrixAt(y,m);let M=x[y%x.length];u.setColorAt(y,M),g.setMatrixAt(y,this.roadMatrix(L,b*($t+1.3-s-1.5),28)),g.setColorAt(y,M)}l.castShadow=!0,t.add(l,u,g)}buildCity(t,e){let n=mi(512,512,(b,w,I)=>{b.fillStyle="#040406",b.fillRect(0,0,w,I);let M=["#ffcf8a","#ffe3a8","#fff2d8","#ffb870"],v=["#9ff6ff","#cfe8ff","#b8c8ff"],C=["#ff9be8","#9ff6ff"],N=16,D=16,z=w/D,G=I/N;for(let H=0;H<N;H++){if(Math.random()<.07)continue;let Z=Math.random()<.35,O=Z?Math.random()<.5:0;for(let j=0;j<D;j++){let ct=Z?O&&Math.random()<.92:Math.random()<.3,ht=z*(Z?.86:.62),Ct=G*(Z?.62:.52),zt=j*z+(z-ht)/2,Y=H*G+G*.24;if(ct){let lt=Z?Mf(v):Math.random()<.06?Mf(C):Mf(M),Mt=b.createLinearGradient(0,Y,0,Y+Ct);Mt.addColorStop(0,lt),Mt.addColorStop(1,"#2a2018"),b.globalAlpha=.45+Math.random()*.55,b.fillStyle=Mt,b.fillRect(zt,Y,ht,Ct),!Z&&Math.random()<.4&&(b.globalAlpha=.75,b.fillStyle="#0c0a0a",b.fillRect(zt,Y,ht*Re(.3,.7),Ct))}else b.globalAlpha=1,b.fillStyle=Math.random()<.5?"#0b0c12":"#10121a",b.fillRect(zt,Y,ht,Ct)}b.globalAlpha=1,b.fillStyle="#000",b.fillRect(0,H*G,w,2)}b.globalAlpha=1},e),s=[],r=[],o=.003,a=(b,w,I,M,v,C)=>{let N=this.terrainInfo(b,w).h-1.5,D=new st(I,v,M),z=D.attributes.uv;for(let H=0;H<6;H++)for(let Z=H*4;Z<H*4+4;Z++){if(H===2||H===3){z.setXY(Z,o,1-o);continue}let O=H<2?M:I;z.setXY(Z,z.getX(Z)*Math.max(1,Math.round(O/3.2))/16,z.getY(Z)*Math.max(1,Math.round(v/3.4))/16)}let G=new Ut().makeRotationY(C);G.setPosition(b,N+v/2,w),D.applyMatrix4(G),s.push(D),r.push({x:b,z:w,r:Math.hypot(I,M)/2})},c=(b,w,I)=>r.every(M=>Math.hypot(M.x-b,M.z-w)>M.r+I*.85),l=(b,w,I,M,v,C)=>{let N=Math.cos(v),D=Math.sin(v);for(let[z,G]of[[0,0],[I/2,M/2],[-I/2,M/2],[I/2,-M/2],[-I/2,-M/2]]){let H=b+z*N+G*D,Z=w-z*D+G*N;if(Math.sqrt(this.nearestGlobal(H,Z).bd)<C)return!1}return!0},u=[["RAMEN",Ue.pink],["NEON",Ue.cyan],["VOLT",Ue.yellow],["HOTEL",Ue.pink],["ZERO",Ue.cyan],["BAR 24",Ue.orange],["\u591C\u57CE",Ue.pink,!0],["\u96FB\u8133",Ue.cyan,!0]].map(([b,w,I])=>{let M=I?128:512,v=I?384:192,C=mi(M,v,D=>{let z="#"+new ut(w).getHexString();D.fillStyle="#06060a",D.fillRect(0,0,M,v),D.strokeStyle=z,D.lineWidth=8,D.shadowColor=z,D.shadowBlur=18,D.strokeRect(10,10,M-20,v-20),D.fillStyle="#ffffff",D.textAlign="center",D.textBaseline="middle",I?(D.font='900 96px "Yu Gothic", "Meiryo", sans-serif',[...b].forEach((G,H)=>D.fillText(G,M/2,v*(.3+H*.4)))):(D.font='italic 900 120px "Bahnschrift", "Segoe UI", Arial, sans-serif',D.fillText(b,M/2,v/2+6)),D.globalCompositeOperation="multiply",D.fillStyle=z,D.fillRect(0,0,M,v)},e);C.wrapS=C.wrapT=An;let N=new ae({map:C});return N.color.setScalar(2.6),{mat:N,vert:I,list:[]}}),f=this.N;for(let b=0;b<f&&(b+=Math.round(Re(26,48)/this.seg),!(b>=f));)if(!(b<45||b>f-45)&&!this.zoneAt(b))for(let w of[-1,1]){if(Math.random()<.2)continue;let I=Re(16,34),M=Re(14,26),v=Re(16,52),C=w*($t+8+M/2+Re(0,6)),N=this.at(b,C),D=this.tan[b],z=Math.atan2(D.x,D.z);if(!(!c(N.x,N.z,Math.hypot(I,M)/2)||!l(N.x,N.z,M,I,z,$t+5))&&(a(N.x,N.z,M,I,v,z),Math.random()<.7)){let G=u[Math.floor(Math.random()*u.length)],H=G.vert?Re(2.4,3.2):Re(7,11),Z=G.vert?H*3:H*.375,j=this.terrainInfo(N.x,N.z).h-1.5+Math.min(v-Z/2-1,Re(7,20)),ct=new A(-w*(M/2+.15),0,Re(-I/4,I/4)).applyAxisAngle(new A(0,1,0),z),ht=new Ut().makeRotationY(z-w*Math.PI/2);ht.scale(new A(H,Z,1)),ht.setPosition(N.x+ct.x,j,N.z+ct.z),G.list.push(ht)}}let{minX:d,maxX:g,minZ:x,maxZ:m}=this.bounds;for(let b=0,w=0;w<230&&b<4e3;b++){let I=Re(d-380,g+380),M=Re(x-380,m+380),v=Re(18,45),C=Re(18,45),N=Re(0,Math.PI),D=Math.sqrt(this.nearestGlobal(I,M).bd);D<$t+30||!c(I,M,Math.hypot(v,C)/2)||!l(I,M,v,C,N,$t+22)||(a(I,M,v,C,Re(25,80)+(D>120?Re(0,90):0),N),w++)}for(let b=0;b<18;b++){let w=b/18*Math.PI*2+Re(-.1,.1),I=Re(900,1250);a(this.cx+Math.cos(w)*I,this.cz+Math.sin(w)*I,Re(60,110),Re(60,110),Re(220,430),Re(0,Math.PI))}let p=new At({color:1842470,emissiveMap:n,emissive:16777215,emissiveIntensity:1.3,roughness:.45,metalness:.5,envMapIntensity:.8}),E=new Dt(pi(s),p);E.castShadow=!0,E.receiveShadow=!0,t.add(E);let _=new Ae(1,1);for(let b of u){if(!b.list.length)continue;let w=new ln(_,b.mat,b.list.length);b.list.forEach((I,M)=>w.setMatrixAt(M,I)),t.add(w)}let y=mi(512,256,(b,w,I)=>{b.clearRect(0,0,w,I),b.font='italic 900 110px "Bahnschrift", "Segoe UI", Arial, sans-serif',b.textAlign="center",b.textBaseline="middle",b.fillStyle="#ffffff",b.fillText("NITRO",w/2,I*.36),b.fillText("RUSH",w/2,I*.78),b.globalCompositeOperation="destination-out",b.fillStyle="rgba(0,0,0,0.5)";for(let M=0;M<I;M+=6)b.fillRect(0,M,w,2)},e);y.wrapS=y.wrapT=An;let L=new ae({map:y,color:Ue.cyan,transparent:!0,opacity:.75,blending:on,depthWrite:!1,side:Pe});L.color.multiplyScalar(1.6);for(let[b,w]of[[.6,520],[2.6,560],[4.4,500]]){let I=new Dt(new Ae(120,60),L);I.position.set(this.cx+Math.cos(b)*w,150,this.cz+Math.sin(b)*w),I.lookAt(this.cx,120,this.cz),t.add(I)}}buildStart(t,e){let n=this.tan[0],s=this.pts[0],r=new ee;r.position.copy(s),r.rotation.y=Math.atan2(n.x,n.z);let o=mi(256,32,(M,v,C)=>{for(let N=0;N<v;N+=16)for(let D=0;D<C;D+=16)M.fillStyle=(N/16+D/16)%2?"#111":"#f5f5f5",M.fillRect(N,D,16,16)},e),a=new Dt(new Ae(Ln*2,2),new At({map:o,roughness:.4}));a.rotation.x=-Math.PI/2,a.position.y=.025,a.receiveShadow=!0,r.add(a);let c=new At({color:1776932,metalness:.85,roughness:.3}),l=$t+1.4;for(let M of[-1,1]){let v=new Dt(new st(1,9,1),c);v.position.set(M*l,4.5,0),v.castShadow=!0,r.add(v);let C=new Dt(new st(.12,8.6,.12),new ae({color:new ut(M<0?Ue.pink:Ue.cyan).multiplyScalar(3)}));C.position.set(M*(l-.56),4.5,.4),r.add(C)}let h=mi(1024,128,(M,v,C)=>{let N=M.createLinearGradient(0,0,v,0);N.addColorStop(0,"#ff2bd6"),N.addColorStop(.5,"#00e5ff"),N.addColorStop(1,"#ff2bd6"),M.fillStyle="#07070b",M.fillRect(0,0,v,C),M.fillStyle=N,M.fillRect(0,0,v,6),M.fillRect(0,C-6,v,6),M.font='italic 900 76px "Bahnschrift", "Segoe UI", Arial, sans-serif',M.textAlign="center",M.textBaseline="middle",M.fillStyle="#fcee0a",M.fillText("NITRO RUSH  //  START",v/2,C/2+4)},e);h.wrapS=h.wrapT=An;let u=new At({map:h,emissive:16777215,emissiveMap:h,emissiveIntensity:2.2,roughness:.5}),f=new Dt(new st(l*2+1,1.8,.6),[c,c,c,c,u,u]);f.position.y=9,f.castShadow=!0,r.add(f);let d=new At({color:2763829,roughness:.6,metalness:.3}),g=new At({color:1381916,metalness:.6,roughness:.35}),x=new ee;x.position.set(-($t+5),0,0);let m=7,p=60,E=new ln(new st(.45,.7,.45),new At({roughness:.8}),m*70),_=new Ut,y=new ut,L=0;x.add(nl(10,4,p,d,-5-.5,-2,0));for(let M=0;M<m;M++){x.add(nl(1.4,.5+M*.8,p,d,-M*1.4,(.5+M*.8)/2,0));for(let v=0;v<70;v++){if(Math.random()<.25)continue;_.makeTranslation(-M*1.4+(Math.random()-.5)*.4,.5+M*.8+.35,-p/2+.5+v*(p-1)/70),E.setMatrixAt(L,_);let C=Math.random()<.06;E.setColorAt(L++,C?y.setHSL(.55,.3,.75):y.setHSL(Re(.55,.75),Re(.05,.25),Re(.07,.2)))}}E.count=L,E.castShadow=!0,x.add(E);let b=m*.8+4.2;x.add(nl(m*1.4+2,.3,p+2,g,-(m*1.4)/2+.7,b,0));let w=new Dt(new st(.15,.15,p+2),new ae({color:new ut(Ue.pink).multiplyScalar(3)}));w.position.set(1.75,b-.1,0),x.add(w);for(let M of[-p/2,0,p/2])x.add(nl(.3,b,.3,c,-m*1.4+.5,b/2,M));x.traverse(M=>M.isMesh&&M.material!==w.material&&(M.castShadow=M.receiveShadow=!0)),r.add(x);let I=[Ue.pink,Ue.cyan,Ue.yellow,Ue.cyan];for(let M=0;M<8;M++){let v=new Dt(new st(.14,5,.14),new ae({color:new ut(I[M%4]).multiplyScalar(3)}));v.position.set($t+2.5,2.4,-40+M*11),r.add(v)}t.add(r),this.startGroup=r}};var ra=new A;function Vn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ra.copy(t),ra[n]=0,ra.normalize();let l=.5*o/(o+a),h=1-ra.angleTo(i)/c;return Math.sign(ra[e])===1?h*l:a/(o+a)+l+l*(1-h)}var zs=class extends st{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new A,c=new A,l=new A(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new A,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Vn(g,c,"z","y",r,n),f[p+1]=1-Vn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[p+0]=1-Vn(g,c,"z","y",r,n),f[p+1]=1-Vn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[p+0]=1-Vn(g,c,"x","z",r,t),f[p+1]=Vn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Vn(g,c,"x","z",r,t),f[p+1]=1-Vn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-Vn(g,c,"x","y",r,t),f[p+1]=1-Vn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[p+0]=Vn(g,c,"x","y",r,t),f[p+1]=1-Vn(g,c,"y","x",r,e);break}}};var sl=class extends ki{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new If(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new zf(e)}),this.register(function(e){return new kf(e)}),this.register(function(e){return new Gf(e)}),this.register(function(e){return new Df(e)}),this.register(function(e){return new Nf(e)}),this.register(function(e){return new Uf(e)}),this.register(function(e){return new Bf(e)}),this.register(function(e){return new Cf(e)}),this.register(function(e){return new Of(e)}),this.register(function(e){return new Lf(e)}),this.register(function(e){return new Hf(e)}),this.register(function(e){return new Ff(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new Vf(e)}),this.register(function(e){return new Wf(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=hs.extractUrlBase(t);o=hs.resolveURL(l,this.path)}else o=hs.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Qo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===h0){try{o[ie.KHR_BINARY_GLTF]=new Xf(t)}catch(u){s&&s(u);return}r=JSON.parse(o[ie.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new jf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ie.KHR_MATERIALS_UNLIT:o[u]=new Rf;break;case ie.KHR_DRACO_MESH_COMPRESSION:o[u]=new qf(r,this.dracoLoader);break;case ie.KHR_TEXTURE_TRANSFORM:o[u]=new Yf;break;case ie.KHR_MESH_QUANTIZATION:o[u]=new Zf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function cb(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}var ie={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Af=class{constructor(t){this.parser=t,this.name=ie.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new ut(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],hn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Yr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ui(h),l.distance=u;break;case"spot":l=new qr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Rf=class{constructor(){this.name=ie.KHR_MATERIALS_UNLIT}getMaterialType(){return ae}extendParams(t,e,n){let s=[];t.color=new ut(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],hn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,te))}return Promise.all(s)}},Cf=class{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},If=class{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:De}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new nt(a,a)}return Promise.all(r)}},Pf=class{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:De}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Lf=class{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:De}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Df=class{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:De}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new ut(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,te)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Nf=class{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:De}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Uf=class{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:De}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new ut().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},Bf=class{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:De}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Of=class{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:De}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new ut().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,te)),Promise.all(r)}},Ff=class{constructor(t){this.parser=t,this.name=ie.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:De}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Hf=class{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:De}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},zf=class{constructor(t){this.parser=t,this.name=ie.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},kf=class{constructor(t){this.parser=t,this.name=ie.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Gf=class{constructor(t){this.parser=t,this.name=ie.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Vf=class{constructor(t){this.name=ie.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Wf=class{constructor(t){this.name=ie.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Wn.TRIANGLES&&l.mode!==Wn.TRIANGLE_STRIP&&l.mode!==Wn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new Ut,m=new A,p=new We,E=new A(1,1,1),_=new ln(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&E.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,x.compose(m,p,E));for(let y in c)if(y==="_COLOR_0"){let L=c[y];_.instanceColor=new Ls(L.array,L.itemSize,L.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);we.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},h0="glTF",oa=12,o0={JSON:1313821514,BIN:5130562},Xf=class{constructor(t){this.name=ie.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,oa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==h0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-oa,r=new DataView(t,oa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===o0.JSON){let l=new Uint8Array(t,oa+o,a);this.content=n.decode(l)}else if(c===o0.BIN){let l=oa+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ie.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Kf[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Kf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=Qr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,hn,f)})})}},Yf=class{constructor(){this.name=ie.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Zf=class{constructor(){this.name=ie.KHR_MESH_QUANTIZATION}},rl=class extends as{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,g=t*l,x=g-l,m=-2*d+3*f,p=d-f,E=1-m,_=p-f+u;for(let y=0;y!==a;y++){let L=o[x+y+a],b=o[x+y+c]*h,w=o[g+y+a],I=o[g+y]*h;r[y]=E*L+_*b+m*w+p*I}return r}},lb=new We,$f=class extends rl{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return lb.fromArray(r).normalize().toArray(r),r}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},a0={9728:rn,9729:vn,9984:rf,9985:Po,9986:br,9987:ci},c0={33071:An,33648:Fo,10497:an},Sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hb={CUBICSPLINE:void 0,LINEAR:Br,STEP:Ur},Tf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ub(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hi})),i.DefaultMaterial}function ks(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Gi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function fb(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function db(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pb(i){let t,e=i.extensions&&i.extensions[ie.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+wf(e.attributes):t=i.indices+":"+wf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+wf(i.targets[n]);return t}function wf(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Jf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gb=new Ut,jf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new cb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Wr(this.options.manager):this.textureLoader=new Wc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ks(r,a,s),Gi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ie.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(hs.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Sf[s.type],a=Qr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new le(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Sf[s.type],l=Qr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=e.cache.get(E);_||(x=new l(a,p*d,s.count*d/h),_=new kr(x,d/h),e.cache.add(E,_)),m=new Ps(_,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new le(x,c,g);if(s.sparse!==void 0){let p=Sf.SCALAR,E=Qr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,L=new E(o[1],_,s.sparse.count*p),b=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new le(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,I=L.length;w<I;w++){let M=L[w];if(m.setX(M,b[w*c]),c>=2&&m.setY(M,b[w*c+1]),c>=3&&m.setZ(M,b[w*c+2]),c>=4&&m.setW(M,b[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=a0[f.magFilter]||vn,h.minFilter=a0[f.minFilter]||ci,h.wrapS=c0[f.wrapS]||an,h.wrapT=c0[f.wrapT]||an,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==vn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){let m=new Ke(x);m.needsUpdate=!0,f(m)}),e.load(hs.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Gi(u,o),u.userData.mimeType=o.mimeType||mb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ie.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ie.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ie.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ds,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Wo,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return At}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[ie.KHR_MATERIALS_UNLIT]){let u=s[ie.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ut(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],hn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,te)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Pe);let h=r.alphaMode||Tf.OPAQUE;if(h===Tf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Tf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ae&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new nt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ae&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ae){let u=r.emissiveFactor;a.emissive=new ut().setRGB(u[0],u[1],u[2],hn)}return r.emissiveTexture!==void 0&&o!==ae&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,te)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Gi(u,r),e.associations.set(u,{materials:t}),r.extensions&&ks(s,u,r),u})}createUniqueName(t){let e=Te.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ie.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return l0(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=pb(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ie.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=l0(new he,l,e),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?ub(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,E=l[d];if(m.mode===Wn.TRIANGLES||m.mode===Wn.TRIANGLE_STRIP||m.mode===Wn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Tc(x,E):new Dt(x,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Wn.TRIANGLE_STRIP?p.geometry=vf(p.geometry,qc):m.mode===Wn.TRIANGLE_FAN&&(p.geometry=vf(p.geometry,na));else if(m.mode===Wn.LINES)p=new Vr(x,E);else if(m.mode===Wn.LINE_STRIP)p=new Gr(x,E);else if(m.mode===Wn.LINE_LOOP)p=new Ic(x,E);else if(m.mode===Wn.POINTS)p=new Ns(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&db(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Gi(p,r),m.extensions&&ks(s,p,m),e.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&ks(s,u[0],r),u[0];let f=new ee;r.extensions&&ks(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ve(un.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Gi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ut;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ac(a,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,E=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",E)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let E=0,_=f.length;E<_;E++){let y=f[E],L=d[E],b=g[E],w=x[E],I=m[E];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,L,b,w,I);if(M)for(let v=0;v<M.length;v++)p.push(M[v])}return new Gc(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,gb)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Vo:l.length>1?h=new ee:l.length===1?h=l[0]:h=new we,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Gi(h,r),r.extensions&&ks(n,h,r),r.matrix!==void 0){let u=new Ut;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new ee;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&ks(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Mn||f instanceof Ke)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,c=[];fs[r.path]===fs.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(fs[r.path]){case fs.weights:l=Fi;break;case fs.rotation:l=Hi;break;case fs.position:case fs.scale:l=zi;break;default:n.itemSize===1?l=Fi:l=zi;break}let h=s.interpolation!==void 0?hb[s.interpolation]:Br,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+fs[r.path],e.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Jf(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Hi?$f:rl;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xb(i,t,e){let n=t.attributes,s=new cn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new A(c[0],c[1],c[2]),new A(l[0],l[1],l[2])),a.normalized){let h=Jf(Qr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new A,c=new A;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Jf(Qr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Rn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function l0(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Kf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return Qt.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qt.workingColorSpace}" not supported.`),Gi(i,t),xb(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?fb(i,t.targets,e):i})}var f0=.52,d0=.112,al=.5,u0=.25,cl=.5,hl=["01","02","03","04","05","06","07","08","09"],yb="#f8c300",ol='"Bahnschrift", "DIN Alternate", "Arial Narrow", Arial, sans-serif',_b=/[^A-Z]/g;function aa(i){if(i=i&&typeof i=="object"?i:{},i.style==="custom")return{style:"custom",text:String(i.text??"").toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").replace(/\s+/g," ").trim().slice(0,9)||"NITRO"};let t=String(i.num??"").replace(/\D/g,"").slice(0,4).padStart(4,"0"),e=String(i.ser??"").toUpperCase().replace(_b,"").slice(0,2).padEnd(2,"A"),n=hl.includes(i.reg)?i.reg:"01";return{style:"tj",num:t,ser:e,reg:n}}function ca(){let i="ABCEHKMOPTXY",t=e=>Math.floor(Math.random()*e);return{style:"tj",num:String(1e3+t(9e3)),ser:i[t(i.length)]+i[t(i.length)],reg:hl[t(5)]}}function ul(i){return["wave","emblem","none"].includes(i)?i:"wave"}function vb(i,t,e,n){i.beginPath();for(let s=0;s<10;s++){let r=-Math.PI/2+s*Math.PI/5,o=s%2?n*.42:n;i.lineTo(t+Math.cos(r)*o,e+Math.sin(r)*o)}i.closePath(),i.fill()}function p0(i,t,e,n,s){let r=s*2/7,o=s*3/7;i.fillStyle="#cc0000",i.fillRect(t,e,n,r),i.fillStyle="#ffffff",i.fillRect(t,e+r,n,o),i.fillStyle="#006600",i.fillRect(t,e+r+o,n,s-r-o);let a=t+n/2,c=o,l=c*.36,h=e+r+c*.78;i.fillStyle=yb,i.fillRect(a-l/2,h-c*.07,l,c*.07);for(let[d,g]of[[0,.11],[-.12,.075],[.12,.075]])i.beginPath(),i.arc(a+d*c,h-c*.08,g*c,Math.PI,0),i.fill(),i.beginPath(),i.arc(a+d*c,h-c*.08-g*c-c*.025,c*.022,0,Math.PI*2),i.fill();let u=h+c*.02,f=c*.5;for(let d=0;d<7;d++){let g=-Math.PI/2+(d-3)*.33;vb(i,a+Math.cos(g)*f,u+Math.sin(g)*f,c*.062)}}function fl(i,t){let e=aa(t),n=i.getContext("2d"),s=i.width,r=i.height;return n.clearRect(0,0,s,r),n.fillStyle="#f7f7f4",n.beginPath(),n.roundRect(3,3,s-6,r-6,12),n.fill(),n.lineWidth=5,n.strokeStyle="#111",n.stroke(),n.fillStyle="#111",n.textBaseline="middle",n.textAlign="center",e.style==="custom"?(n.font=`700 74px ${ol}`,n.fillText(e.text,s/2,r/2+3,s-40),e):(p0(n,14,14,70,40),n.strokeStyle="#333",n.lineWidth=1.5,n.strokeRect(14,14,70,40),n.fillStyle="#0a2a7a",n.font=`700 32px ${ol}`,n.fillText("TJ",49,80),n.fillStyle="#111",n.font=`700 80px ${ol}`,n.fillText(`${e.num} ${e.ser}`,252,r/2+4,300),n.fillRect(410,12,3,r-24),n.font=`700 64px ${ol}`,n.fillText(e.reg,462,r/2+4),e)}var m0=new Ae(f0,d0),g0=new st(f0+.02,d0+.02,.012),x0=new At({color:723723,roughness:.6,metalness:.4});function Mb(i){let t=document.createElement("canvas");t.width=512,t.height=112;let e=new Ne(t);e.colorSpace=te,e.anisotropy=4;let n=new At({map:e,roughness:.38,metalness:.15,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=()=>{let o=new ee,a=new Dt(g0,x0);a.position.z=-.008;let c=new Dt(m0,n);return o.add(a,c),o},r={front:s(),rear:s(),set(o){r.value=fl(t,o),e.needsUpdate=!0}};return r.set(i),r}var Gs=null;function y0(){if(Gs)return Gs;let i=document.createElement("canvas");return i.width=512,i.height=256,p0(i.getContext("2d"),0,0,512,256),Gs=new Ne(i),Gs.colorSpace=te,Gs.anisotropy=4,Gs.userData.shared=!0,Gs}var _0=new Ae(al,u0,20,6).translate(al/2,-u0/2,0),v0=new Me(.011,.013,cl,8).translate(0,cl/2,0),M0=new Bi(.022,10,8),E0=new Me(.035,.045,.04,12),ll=new At({color:13225686,metalness:1,roughness:.22}),b0=new At({color:16302848,metalness:1,roughness:.25}),S0=new Ae(.3,.15),T0=new st(.32,.17,.014),w0=[m0,g0,x0,_0,v0,M0,E0,ll,b0,S0,T0];function Eb(i){let t={uTime:{value:0},uAmp:{value:.02},uStretch:{value:0},uFreq:{value:4}},e=new At({map:y0(),side:Pe,roughness:.62,metalness:0});e.onBeforeCompile=l=>{Object.assign(l.uniforms,t),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uAmp, uStretch, uFreq;`).replace("#include <beginnormal_vertex>",`float fk = position.x / ${al.toFixed(3)};
         float ph = position.x * 13.0 - uTime * uFreq + position.y * 3.0;
         float dz = cos(ph) * 13.0 * uAmp * fk + sin(ph) * uAmp / ${al.toFixed(3)};
         vec3 objectNormal = normalize(vec3(-dz, 0.0, 1.0));
         #ifdef USE_TANGENT
           vec3 objectTangent = vec3(tangent.xyz);
         #endif`).replace("#include <begin_vertex>",`vec3 transformed = position;
         transformed.z += sin(ph) * uAmp * fk;
         // \u0431\u0435\u0437 \u0432\u0435\u0442\u0440\u0430 \u043F\u043E\u043B\u043E\u0442\u043D\u043E \u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442 \u0432\u043D\u0438\u0437, \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0437\u0430\u0434
         float hang = 1.0 - uStretch;
         transformed.y -= position.x * hang * 0.85;
         transformed.x *= mix(0.55, 1.0, uStretch);`)};let n=new ee,s=new Dt(v0,ll),r=new Dt(M0,b0);r.position.y=cl+.015;let o=new Dt(E0,ll),a=new Dt(_0,e);a.position.set(.012,cl-.01,0),a.rotation.y=Math.PI/2,a.castShadow=!i,s.castShadow=!0,n.add(o,s,r,a);let c=0;return{object:n,update(l,h){let u=Math.abs(h);c+=(Math.min(1,u/18)-c)*Math.min(1,l*2.5),t.uStretch.value=c,t.uAmp.value=.012+c*.045,t.uFreq.value=3+u*.32,t.uTime.value+=l},dispose(){e.dispose()}}}function bb(){let i=new ee,t=new Dt(T0,ll);t.position.z=-.004;let e=new Dt(S0,new De({map:y0(),roughness:.25,metalness:.1,clearcoat:1,clearcoatRoughness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return e.position.z=.0045,i.add(t,e),{object:i,update(){},dispose(){e.material.dispose()}}}function to(i,t,e){let n=Mb(t.plate),s=(a,c,l)=>{a.position.copy(c.pos),a.rotation.set(c.rotX||0,l?Math.PI:0,0),i.body.add(a)};e.plateF&&s(n.front,e.plateF,!1),e.plateR&&s(n.rear,e.plateR,!0),i.plates=n,i.setPlate=a=>n.set(a);let r=ul(t.flag),o=null;if(r==="wave"&&e.flagWave)o=Eb(t.lowQuality),o.object.position.copy(e.flagWave);else if(r==="emblem"&&e.emblem){o=bb();let{pos:a,normal:c}=e.emblem;o.object.position.copy(a),o.object.lookAt(a.clone().add(c))}return o&&i.body.add(o.object),i.flag=o,i}function Qf(i){let t=i.getCenter(new A),e=i.max.y-i.min.y;return{plateF:{pos:new A(t.x,i.min.y+e*.28,i.max.z+.02)},plateR:{pos:new A(t.x,i.min.y+e*.32,i.min.z-.02)},flagWave:new A(i.min.x+.3,i.max.y-.02,i.min.z+.45),emblem:{pos:new A(t.x,i.min.y+e*.55,i.min.z-.02),normal:new A(0,0,-1)}}}var Sb={step:.035,segs:56,nTop:4.2,nBot:7,tumble:.07,frontCorner:[.26,.36],rearCorner:[.17,.16],flareFront:.04,flareRear:.06,cabinWidth:.82,cabinTumble:.2,roofPhi:.95};function dl(i,t){if(t>=i[0][0])return i[0][1];for(let e=1;e<i.length;e++){let[n,s]=i[e];if(t>=n){let[r,o]=i[e-1],a=(r-t)/(r-n||1);return o+(s-o)*(.45*a+.55*a*a*(3-2*a))}}return i[i.length-1][1]}function Tb(i,t,e){let n=Math.cos(t),s=Math.sin(t),r=2/(s>=0?i.nT:i.nB),o=Math.sign(n)*Math.abs(n)**r,a=Math.sign(s)*Math.abs(s)**r,c=(i.yb+i.yt)/2,l=(i.yt-i.yb)/2,h=i.hw*o*(1-i.tum*Math.max(0,a)),u=c+l*a;i.yArch&&Math.abs(h)>i.xIn&&u<i.yArch&&(u=i.yArch),e[0]=h,e[1]=u}function la(i,t){let e=(i.yb+i.yt)/2,n=(i.yt-i.yb)/2,s=un.clamp((t-e)/n,-1,1),r=s>=0?i.nT:i.nB,o=Math.abs(s)**(r/2),a=Math.sqrt(Math.max(0,1-o*o));return i.hw*a**(2/r)*(1-i.tum*Math.max(0,s))}function td(i,t,{segs:e=48,phi0:n=-Math.PI/2,phi1:s=Math.PI*1.5,closed:r=!0}={}){let o=r?e:e+1,a=[],c=[],l=[0,0];for(let u of i){let f=t(u);for(let d=0;d<o;d++)Tb(f,n+(s-n)*d/e,l),a.push(l[0],l[1],u)}for(let u=0;u<i.length-1;u++)for(let f=0;f<e;f++){let d=u*o+f,g=u*o+(f+1)%o,x=d+o,m=g+o;c.push(d,x,g,g,x,m)}if(r)for(let[u,f]of[[0,!0],[i.length-1,!1]]){let d=a.length/3,g=0,x=0;for(let p=0;p<o;p++){let E=(u*o+p)*3;a.push(a[E],a[E+1],a[E+2]),g+=a[E],x+=a[E+1]}a.push(g/o,x/o,i[u]);let m=d+o;for(let p=0;p<o;p++){let E=d+p,_=d+(p+1)%o;f?c.push(m,E,_):c.push(m,_,E)}}let h=new he;return h.setAttribute("position",new ne(a,3)),h.setIndex(c),h.computeVertexNormals(),h}function pl(i,t,e){let n=Math.max(2,Math.ceil((i-t)/e)),s=[];for(let r=0;r<=n;r++)s.push(i+(t-i)*r/n);return s}var ed=new Map;function A0(i,t){if(ed.has(i))return ed.get(i);let e=Sb,{L:n,W:s,wb:r}=t,o=n/2,a=r/2+.02,c=-r/2,l=t.cab!=="sedan",h=[[o,.66],[o-.08,.76],[o-.26,.84],[o*.42,.95],[-o*.55,1],[-o*.8,1.03],[-o*.95,1],[-o,.88]],u=[[o,.31],[o-.28,.26],[-o+.32,.27],[-o,.33]],f=[{z:a,y:.36,r:.45,flare:e.flareFront},{z:c,y:.36,r:.45,flare:e.flareRear}],d=s/2-.06,[g,x]=e.frontCorner,[m,p]=e.rearCorner,E=O=>{let j=d,ct=O-(o-x),ht=-o+p-O;ct>0&&(j=d-g+g*Math.sqrt(Math.max(0,1-(ct/x)**2))),ht>0&&(j=d-m+m*Math.sqrt(Math.max(0,1-(ht/p)**2)));for(let Ct of f){let zt=(O-Ct.z)/(Ct.r+.3);Math.abs(zt)<1&&(j+=Ct.flare*(1-zt*zt)**2)}return j},_=s/2-.39,y=O=>{let j=0;for(let ct of f){let ht=O-ct.z;Math.abs(ht)<ct.r&&(j=Math.max(j,ct.y+Math.sqrt(ct.r*ct.r-ht*ht)))}return{hw:E(O),yb:dl(u,O),yt:dl(h,O),nT:e.nTop,nB:e.nBot,tum:e.tumble,xIn:_,yArch:j}},L={sedan:[[o*.42,.95],[-o*.02,1.4],[-o*.36,1.43],[-o*.8,1.03]],coupe:[[o*.4,.95],[-o*.06,1.34],[-o*.32,1.36],[-o*.84,1.02]],gran:[[o*.42,.95],[-o*.03,1.35],[-o*.34,1.37],[-o*.86,1.02]]}[t.cab],b=(O,j=0)=>{let ct=y(O);return{hw:E(O)*e.cabinWidth+j,yb:ct.yt-.14,yt:dl(L,O)+j,nT:2.8,nB:6,tum:e.cabinTumble,xIn:0,yArch:0}},[w,I,M,v]=L,C=td(pl(o,-o,e.step),y,{segs:e.segs}),N=td(pl(w[0],v[0],e.step),O=>b(O),{segs:40}),D=e.roofPhi,z=(O,j,ct,ht,Ct)=>td(pl(O,j,e.step),zt=>b(zt,.006),{segs:Ct,phi0:ct,phi1:ht,closed:!1}),G=z(I[0]+.1,M[0]-.12,D,Math.PI-D,24),H=[];for(let O of[1,-1]){let j=O>0?D:Math.PI-D;H.push(z(w[0]-.02,I[0]+.1,j-.07,j+.07,3)),H.push(z(M[0]-.08,v[0]+.05,j-(l?.16:.24)*O,j+.05*O,4))}let Z={h:o,zf:a,zr:c,arches:f,top:h,cabin:L,bodySec:y,cabSec:b,body:C,glassGeo:N,roofGeo:G,pillars:H,topY:O=>dl(h,O)};return ed.set(i,Z),Z}function Vs(i,t,e,n,s,r,o=.004){let a=pl(e,n,.05),c=[],l=[];for(let u of a){let f=i.bodySec(u);for(let d of[s,r])c.push(t*(la(f,d)+o),d,u)}for(let u=0;u<a.length-1;u++){let f=u*2;t<0?l.push(f,f+1,f+2,f+1,f+3,f+2):l.push(f,f+2,f+1,f+1,f+2,f+3)}let h=new he;return h.setAttribute("position",new ne(c,3)),h.setIndex(l),h.computeVertexNormals(),h}var eo={"bmw-m5":"BMW M5 Competition","bmw-m3":"BMW M3 Competition","bmw-m4":"BMW M4 Coupe","bmw-m8":"BMW M8 Gran Coupe","bmw-m2":"BMW M2","bmw-police":"BMW M5 \u041F\u043E\u043B\u0438\u0446\u0438\u044F","police-suv":"\u041F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0438\u0439 \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442\u0447\u0438\u043A"},ha=["police-suv","bmw-police","police"],ua={grey:{name:"Brooklyn Grey",hex:9277322,metal:.35,rough:.3,env:2},blue:{name:"Marina Bay Blue",hex:1916840,metal:.7,rough:.25,env:2.4},green:{name:"Isle of Man Green",hex:749134,metal:.7,rough:.25,env:2.4},red:{name:"Fire Red",hex:10686748,metal:.5,rough:.27,env:2.2},white:{name:"Alpine White",hex:14277598,metal:.05,rough:.33,env:1.4},black:{name:"Sapphire Black",hex:2237739,metal:.8,rough:.2,env:3.4},frozen:{name:"Frozen Deep Grey",hex:4145734,metal:.3,rough:.55,env:2.2},purple:{name:"Twilight Purple",hex:4928852,metal:.75,rough:.24,env:2.6}},I0={"bmw-m5":"727 \u043B.\u0441. \xB7 \u043F\u043E\u043B\u043D\u044B\u0439 \u043F\u0440\u0438\u0432\u043E\u0434 \xB7 \u0441\u0435\u0434\u0430\u043D","bmw-m3":"530 \u043B.\u0441. \xB7 \u0441\u0435\u0434\u0430\u043D","bmw-m4":"530 \u043B.\u0441. \xB7 \u043A\u0443\u043F\u0435","bmw-m8":"625 \u043B.\u0441. \xB7 Gran Coupe","bmw-m2":"480 \u043B.\u0441. \xB7 \u043A\u0443\u043F\u0435","bmw-police":"625 \u043B.\u0441. \xB7 \u043F\u0430\u0442\u0440\u0443\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0434\u0430\u043D","police-suv":"400 \u043B.\u0441. \xB7 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A \u0441 \u043A\u0435\u043D\u0433\u0443\u0440\u044F\u0442\u043D\u0438\u043A\u043E\u043C"},nd={"bmw-m5":{L:4.98,W:1.97,wb:2.98,cab:"sedan",paint:11119268,metal:.2,rough:.33,roof:460551,rim:2895411,caliper:13111342,kidney:"wide"},"bmw-m3":{L:4.8,W:1.92,wb:2.86,cab:"sedan",paint:809528,metal:.65,rough:.28,roof:460551,rim:3421755,caliper:13111342,kidney:"tall"},"bmw-m4":{L:4.8,W:1.92,wb:2.86,cab:"coupe",paint:14726144,metal:.45,rough:.3,roof:460551,rim:2763825,caliper:1925078,kidney:"tall"},"bmw-m8":{L:5.08,W:1.95,wb:3.02,cab:"gran",paint:1457551,metal:.75,rough:.24,roof:null,rim:10988979,caliper:13111342,kidney:"wide"},"bmw-m2":{L:4.58,W:1.9,wb:2.75,cab:"coupe",paint:14506524,metal:.5,rough:.3,roof:null,rim:9212054,caliper:1925078,kidney:"wide"},"bmw-police":{L:4.98,W:1.97,wb:2.98,cab:"sedan",paint:15856372,metal:.3,rough:.32,roof:null,rim:2763306,caliper:3355443,kidney:"wide",police:!0},"police-suv":{L:5.05,W:2,wb:3.03,suv:!0,paint:725538,metal:.5,rough:.3,rim:1710620,caliper:2829099,police:!0}},Ml=new Set,me=i=>(Ml.add(i),i),P0=me(new De({color:1317670,metalness:.4,roughness:.03,clearcoat:1,envMapIntensity:3})),Qn=me(new At({color:328965,metalness:.6,roughness:.22,envMapIntensity:1.3})),sd=me(new At({color:855311,metalness:.2,roughness:.7})),Ws=me(new At({color:14540253,metalness:1,roughness:.15})),wb=(()=>{let i=document.createElement("canvas");i.width=256,i.height=32;let t=i.getContext("2d");t.fillStyle="#1b1b1b",t.fillRect(0,0,256,32),t.fillStyle="#060606";for(let n of[7,16,25])t.fillRect(0,n-1,256,2);for(let n=0;n<256;n+=8)t.fillRect(n,0,2,6),t.fillRect(n+4,26,2,6);let e=new Ne(i);return e.colorSpace=te,e.wrapS=an,e.repeat.set(6,1),me(e)})(),Ab=me(new At({map:wb,roughness:.92})),Rb=me(new At({color:1315860,roughness:.8,metalness:.05})),R0=me(new At({color:9212054,metalness:1,roughness:.38})),L0=me(new At({color:328966,roughness:.95,side:Pe})),En=me(new At({color:1118740,metalness:.6,roughness:.55})),xl=me(new De({color:658448,metalness:.5,roughness:.05,clearcoat:1})),_l=me(new At({color:16777215,emissive:14084351,emissiveIntensity:9})),Cb=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d");t.fillStyle="#020202",t.fillRect(0,0,64,64),t.fillStyle="#3a3a3a";for(let n=2;n<64;n+=8)t.fillRect(n,0,3,64);let e=new Ne(i);return e.colorSpace=te,me(e)})(),yl=me(new At({map:Cb,metalness:.5,roughness:.35})),D0=me(new os(.09,.8,10).rotateX(-Math.PI/2).translate(0,0,-.4)),N0=me(new At({color:6737151,emissive:3842303,emissiveIntensity:8,transparent:!0,opacity:.85})),Xs=.36,Ib=me(new Me(Xs,Xs,.27,32,1,!0).rotateZ(Math.PI/2)),Pb=me(pi([new Jo(.285,Xs,32).rotateY(Math.PI/2).translate(.135,0,0),new Jo(.285,Xs,32).rotateY(-Math.PI/2).translate(-.135,0,0)])),Lb=me((()=>{let i=[];i.push(new Me(.29,.29,.2,24,1,!0).rotateZ(Math.PI/2)),i.push(new Me(.075,.075,.06,12).rotateZ(Math.PI/2).translate(.1,0,0));for(let t=0;t<10;t++){let e=t/10*Math.PI*2+(t%2?.12:-.12),n=new st(.03,.23,.04);n.translate(0,.165,0),n.rotateX(e),n.translate(.1,0,0),i.push(n)}return pi(i.map(t=>t.toNonIndexed()))})()),Db=me(new st(.06,.15,.24)),Nb=me(new Me(.22,.22,.026,28).rotateZ(Math.PI/2)),Ub=me(new Me(.1,.1,.05,16).rotateZ(Math.PI/2));function U0(i,t){return new Me(i,i,t,20,1,!0,0,Math.PI).rotateZ(Math.PI/2)}function B0(i,t,e,n,s,r,o,a,c,l){let h=s/Xs,u=new ee;u.position.set(i*n,s,e);let f=new ee,d=new ee;d.add(mt(Ib,Ab),mt(Pb,Rb),mt(Lb,r,0,0,0,!1)),d.add(mt(Nb,R0,-.05,0,0,!1),mt(Ub,R0,-.02,0,0,!1)),d.scale.setScalar(h),i<0&&(d.rotation.y=Math.PI),f.add(d),u.add(f),u.add(mt(Db,o,-i*.01*h,.12*h,t?-.08:.08,!1)),a.add(u),c.push(f),t&&l.push(u)}var O0=me(new Me(.05,.05,.16,14,1,!0).rotateX(Math.PI/2)),Bb=me(new Fc(.045,14).rotateY(Math.PI)),Ob=me(new Bi(.04,16,8,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2)),Fb=me(new Oi(.043,.007,6,18)),Hb=me(new De({color:16777215,emissive:15397631,emissiveIntensity:2.2,roughness:.05,clearcoat:1})),zb=me((()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d");for(let n=0;n<8;n++)for(let s=0;s<8;s++){let r=(s+n>>1)%2?34:18,o=t.createLinearGradient(s*8,n*8,s*8+8,n*8+8);o.addColorStop(0,"rgb("+r+","+r+","+(r+4)+")"),o.addColorStop(1,"rgb("+(r-8)+","+(r-8)+","+(r-5)+")"),t.fillStyle=o,t.fillRect(s*8,n*8,8,8)}let e=new Ne(i);return e.wrapS=e.wrapT=an,e.repeat.set(6,2),e.colorSpace=te,e})()),ml=me(new De({map:zb,metalness:.3,roughness:.35,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.4}));function mt(i,t,e=0,n=0,s=0,r=!0){let o=new Dt(i,t);return o.position.set(e,n,s),o.castShadow=r,o.receiveShadow=r,o}function C0(i,t,e,n){let s=new Yo;s.moveTo(i[0][0],i[0][1]);for(let a=1;a<i.length;a++)s.lineTo(i[a][0],i[a][1]);if(t){let a=i[i.length-1][1];for(let c of t)s.lineTo(c.z-c.r,a),s.absarc(c.z,c.y,c.r,Math.PI,0,!0),s.lineTo(c.z+c.r,a)}s.closePath();let r=Math.max(.05,e-n*2),o=new Hc(s,{depth:r,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:3,curveSegments:12});return o.rotateY(-Math.PI/2),o.translate(r/2,0,0),o.computeVertexNormals(),o}function id(i,t,e,n,s){let r=Math.hypot(i[0]-t[0],i[1]-t[1]),o=mt(new st(n,.07,r),s,e,(i[1]+t[1])/2,(i[0]+t[0])/2);return o.rotation.x=Math.atan2(i[1]-t[1],i[0]-t[0])*-1,o}function F0(i,t,e={}){let n=nd[t]||nd["bmw-m5"];if(n.suv)return kb(i,n,e);let{L:s,W:r}=n,o=s/2,a=n.wb,c=new ee,l=new ee;c.add(l);let h=z0(n,n.police?null:e.paint),u=n.roof!=null?Qn:h,f=new At({color:2752516,emissive:16715824,emissiveIntensity:1.2}),d=new At({color:1842206,emissive:16777215,emissiveIntensity:0}),g=new At({color:n.caliper,roughness:.4,metalness:.3}),x=new At({color:n.rim,metalness:.85,roughness:.28}),m=a/2+.02,p=-a/2,E=n.cab!=="sedan",_=A0(t in nd?t:"bmw-m5",n);for(let K of[_.body,_.glassGeo,_.roofGeo,..._.pillars])Ml.add(K);l.add(mt(_.body,h));for(let K of _.arches)l.add(mt(U0(K.r-.01,r-.2),L0,0,K.y,K.z,!1));let y=(K,xt)=>la(_.bodySec(K),xt);l.add(mt(_.glassGeo,P0)),l.add(mt(_.roofGeo,u));for(let K of _.pillars)l.add(mt(K,Qn,0,0,0,!1));let[L,b,w,I]=_.cabin;for(let K of[-1,1]){let xt=E?-o*.3:-o*.17,Et=_.cabSec(xt,.006),Gt=_.topY(xt)+.02,J=Et.yt-.09,at=la(Et,Gt),P=la(Et,J),It=mt(new st(.03,Math.hypot(J-Gt,P-at),.09),Qn,K*(at+P)/2,(Gt+J)/2,xt,!1);It.rotation.z=K*Math.atan2(at-P,J-Gt),l.add(It),l.add(mt(Vs(_,K,L[0]-.05,I[0]+.12,_.topY(0)-.035,_.topY(0)-.015,.002),Ws,0,0,0,!1));let rt=o*.33,_t=_.topY(rt)+.07,dt=y(rt,_.topY(rt)-.03),kt=new ee;kt.position.set(K*(dt+.08),_t,rt),kt.add(mt(new Bi(.1,16,10).scale(1,.55,.75),u,K*.05,.03,0)),kt.add(mt(new st(.12,.03,.05),Qn,-K*.03,-.03,0,!1)),l.add(kt);let wt=(m+p)/2;l.add(mt(Vs(_,K,m-.5,p+.5,.27,.36,.006),sd,0,0,wt*0,!1));let R=E?[-o*.1]:[o*.05,-o*.4];for(let k of R)l.add(mt(new st(.025,.028,.17),Ws,K*(y(k,.88)+.004),.88,k,!1));let S=m-.62;l.add(mt(new st(.02,.07,.2),Qn,K*y(S,.7),.7,S,!1))}let M=o+.005,v=n.kidney==="tall"?{w:.2,h:.32,y:.5}:{w:.27,h:.17,y:.56};for(let K of[-1,1]){let xt=mt(new st(v.w+.035,v.h+.035,.08),n.police?Ws:Qn,K*(v.w/2+.035),v.y,M-.03,!1);l.add(xt),l.add(mt(new st(v.w,v.h,.06),yl,K*(v.w/2+.035),v.y,M-.005,!1));let Et=new ee,Gt=o-.13;Et.position.set(K*.57,_.topY(Gt)-.085,Gt),Et.rotation.y=K*.34,Et.rotation.x=-.18,Et.add(mt(new st(.46,.1,.12),xl,0,0,0,!1));for(let J of[-.08,.08])Et.add(mt(Ob,Hb,K*J,-.005,.045,!1)),Et.add(mt(Fb,Ws,K*J,-.005,.04,!1));Et.add(mt(new st(.4,.018,.03),_l,0,.038,.05,!1)),Et.add(mt(new st(.018,.07,.03),_l,K*.19,.005,.05,!1)),l.add(Et),l.add(mt(new st(.2,.15,.06),yl,K*.58,.4,o-.012,!1)),l.add(mt(new st(.23,.18,.05),Qn,K*.58,.4,o-.025,!1))}l.add(mt(new st(.56,.09,.06),yl,0,.35,o-.005,!1)),l.add(mt(new st(r-.46,.025,.12),ml,0,.27,o-.05));let C=-o-.005;for(let K of[-1,1]){let xt=K*.48;l.add(mt(new st(.56,.13,.04),xl,xt+K*.02,.775,C+.012,!1)),l.add(mt(new st(.5,.035,.05),f,xt+K*.02,.81,C+.016,!1)),l.add(mt(new st(.035,.1,.05),f,xt+K*.255,.77,C+.016,!1)),l.add(mt(new st(.28,.03,.052),d,xt-K*.05,.75,C+.02,!1)),l.add(mt(Vs(_,K,-o+.26,-o+.03,.72,.83,.003),xl,0,0,0,!1)),l.add(mt(Vs(_,K,-o+.24,-o+.04,.795,.82,.005),f,0,0,0,!1));for(let Et of[.36,.52])l.add(mt(O0,Ws,K*Et,.35,C-.04,!1)),l.add(mt(Bb,sd,K*Et,.35,C-.06,!1))}l.add(mt(new st(r*.72,.14,.3),ml,0,.33,C+.1));for(let K of[-.2,0,.2])l.add(mt(new st(.02,.1,.28),ml,K,.27,C+.08,!1));let N=-o*.955;l.add(mt(new st(r*.62,.025,.12),ml,0,_.topY(N)+.012,N,!1));let D=new At({color:0,emissive:new ut(i),emissiveIntensity:1.4});l.add(mt(new st(r*.55,.02,s*.6),D,0,.24,0,!1));let z=[];for(let K of[-1,1]){let xt=new Dt(D0,N0);xt.position.set(K*.44,.35,C-.1),xt.visible=!1,l.add(xt),z.push(xt)}let G=[],H=[],Z=r/2-.2;for(let[K,xt]of[[m,!0],[p,!1]])for(let Et of[-1,1])B0(Et,xt,K,Z,Xs,x,g,c,G,H);let O={group:c,body:l,wheels:G,steer:H,flames:z,tailMat:f,revMat:d,front:o,wheelR:Xs,paint:h};O.setPaint=K=>H0(h,n.police?null:K,n);let j=-o*.975,ct=_.topY(j)-.012,ht=(_.topY(j+.03)-_.topY(j-.03))/.06,Ct=-o*.86,zt=_.bodySec(Ct),Y=r/2-.3,lt=(zt.yb+zt.yt)/2,Mt=(zt.yt-zt.yb)/2,q=lt+Mt*Math.pow(Math.max(0,1-Math.pow(Y/zt.hw,zt.nT)),1/zt.nT);if(to(O,e,{plateF:{pos:new A(0,.37,o+.048)},plateR:{pos:new A(0,.6,-o-.03)},flagWave:new A(-Y,q-.01,Ct),emblem:{pos:new A(0,ct,j-.022),normal:new A(0,1,-ht).normalize()}}),n.police){let K=new At({color:733119,metalness:.4,roughness:.35}),xt=new At({color:16765952,emissive:3353088,roughness:.4}),Et=Gb();for(let _t of[-1,1]){l.add(mt(Vs(_,_t,o-.3,-o+.25,.55,.7,.003),K,0,0,0,!1)),l.add(mt(Vs(_,_t,o-.3,-o+.25,.5,.54,.003),xt,0,0,0,!1));let dt=new Dt(new Ae(1.5,.3),Et);dt.position.set(_t*(y(-.2,.78)+.012),.78,-.2),dt.rotation.y=_t*Math.PI/2,l.add(dt)}let Gt=(b[1]+w[1])/2+.06,J=(b[0]+w[0])/2;l.add(mt(new st(1.2,.06,.3),Qn,0,Gt,J));let at=new At({color:2228224,emissive:16715824,emissiveIntensity:.4}),P=new At({color:34,emissive:1723903,emissiveIntensity:.4});l.add(mt(new st(.56,.1,.26),at,-.3,Gt+.08,J,!1)),l.add(mt(new st(.56,.1,.26),P,.3,Gt+.08,J,!1));let It=vl(16719936),rt=vl(2776063);It.position.set(-.4,Gt+.15,J),rt.position.set(.4,Gt+.15,J),l.add(It,rt),O.siren={red:at,blu:P,flashR:It,flashB:rt,on:!0}}return O}function H0(i,t,e){let n=t&&ua[t];i.color.set(n?n.hex:e.paint),i.metalness=n?n.metal:e.metal,i.roughness=n?n.rough:e.rough,i.envMapIntensity=n?n.env:2.2}function z0(i,t){let e=new De({clearcoat:1,clearcoatRoughness:.035});return H0(e,t,i),e}function gl(i,t,e,n,s,r=!0){let o=document.createElement("canvas");o.width=1024,o.height=Math.round(1024*n/e);let a=o.getContext("2d");a.font=`${r?"italic ":""}900 ${s}px "Bahnschrift", "Segoe UI", Arial, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillStyle=t,a.fillText(i,512,o.height/2+4,1e3);let c=new Ne(o);return c.colorSpace=te,c.anisotropy=4,new Dt(new Ae(e,n),new At({map:c,transparent:!0,roughness:.35,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}))}function kb(i,t,e){let{L:n,W:s,wb:r}=t,o=n/2,a=.4,c=new ee,l=new ee;c.add(l);let h=z0(t,null),u=new De({color:15330286,metalness:.05,roughness:.3,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.4}),f=new At({color:2752516,emissive:16715824,emissiveIntensity:1.2}),d=new At({color:t.caliper,roughness:.5,metalness:.4}),g=new At({color:t.rim,metalness:.7,roughness:.4}),x=r/2+.02,m=-r/2,p=[[o,.45],[o+.03,.75],[o-.02,1.02],[o-.25,1.1],[o*.36,1.18],[-o*.9,1.2],[-o*.98,1.18],[-o-.02,.9],[-o,.45]],E=[{z:m,y:a+.01,r:.52},{z:x,y:a+.01,r:.52}];l.add(mt(C0(p,E,s-.12,.06),h));for(let q of E)l.add(mt(U0(q.r-.01,s-.16),L0,0,q.y,q.z,!1));for(let q of E)for(let K of[-1,1]){let xt=mt(new Oi(q.r+.02,.045,6,20,Math.PI),sd,K*(s/2-.02),q.y,q.z,!1);xt.rotation.y=Math.PI/2,l.add(xt)}let _=[[o*.36,1.18],[o*.05,1.74],[-o*.86,1.76],[-o*.97,1.22]],y=s-.26;l.add(mt(C0(_,null,y,.05),P0));let[L,b,w,I]=_,M=b[0]-w[0]+.1,v=(b[1]+w[1])/2+.02,C=(b[0]+w[0])/2,N=mt(new st(y+.02,.06,M),h,0,v,C);N.rotation.x=Math.atan2(b[1]-w[1],b[0]-w[0])*-1,l.add(N);for(let q of[-1,1]){let K=q*(y/2+.03);l.add(id(L,b,K,.07,h),id(w,I,K,.07,h),id(b,w,K,.07,h));for(let P of[-o*.12,-o*.55])l.add(mt(new st(.05,.52,.1),Qn,K,1.47,P));l.add(mt(new st(.06,.05,M-.3),En,q*(y/2-.12),v+.06,C));let xt=(x-.56+m+.56)/2,Et=x-m-1.12;l.add(mt(new st(.012,.55,Et),u,q*(s/2-.056),.89,xt,!1));let Gt=gl("POLICE","#0b1a4a",1.5,.34,230);Gt.position.set(q*(s/2-.047),.97,xt),Gt.rotation.y=q*Math.PI/2;let J=gl("INTERCEPTOR","#0b1a4a",1.2,.12,120,!1);J.position.set(q*(s/2-.047),.74,xt),J.rotation.y=q*Math.PI/2;let at=gl("TJ-07","#ffffff",.5,.14,150,!1);at.position.set(q*(s/2-.058),1.05,m-.05),at.rotation.y=q*Math.PI/2,l.add(Gt,J,at),l.add(mt(new st(.24,.15,.15),Qn,q*(s/2+.08),1.3,o*.3)),l.add(mt(new st(.08,.08,.6),En,q*(s/2-.1),1.24,o*.36)),l.add(mt(new st(.16,.05,r-1.25),En,q*(s/2-.02),.5,(x+m)/2));for(let P of[o*.02,-o*.42])l.add(mt(new st(.03,.035,.18),Qn,q*(s/2-.05),1.1,P,!1))}for(let q of[-.35,.35])l.add(mt(new Me(.006,.01,.38,5),En,q,v+.2,w[0]+.25,!1));let D=mt(new Me(.07,.06,.12,12),Ws,-(y/2+.1),1.36,o*.28,!1);D.rotation.x=Math.PI/2,l.add(D);let z=new At({color:2228224,emissive:16715824,emissiveIntensity:.4}),G=new At({color:34,emissive:1723903,emissiveIntensity:.4});l.add(mt(new st(1,.32,.05),yl,0,.86,o+.01,!1)),l.add(mt(new st(1.06,.38,.04),En,0,.86,o-.01,!1));for(let q of[-1,1]){let K=q*(s/2-.28);l.add(mt(new st(.44,.14,.12),xl,K,.98,o-.04,!1)),l.add(mt(new st(.4,.03,.04),_l,K,1.03,o+.01,!1)),l.add(mt(new st(.12,.08,.04),_l,K-q*.08,.96,o+.01,!1)),l.add(mt(new st(.06,.04,.03),q<0?z:G,q*.3,.8,o+.04,!1)),l.add(mt(new st(.03,.05,.08),q<0?z:G,q*(s/2+.2),1.3,o*.3+.03,!1))}l.add(mt(new st(s-.25,.14,.12),En,0,.52,o+.01));let H=o+.17;for(let q of[-1,1])l.add(mt(new st(.065,.66,.065),En,q*.36,.73,H)),l.add(mt(new st(.05,.05,.2),En,q*.36,.62,o+.06)),l.add(mt(new st(.05,.05,.22),En,q*.36,.95,o+.05));l.add(mt(new st(.9,.065,.065),En,0,1.04,H)),l.add(mt(new st(.78,.05,.05),En,0,.77,H)),l.add(mt(new st(1.1,.17,.09),En,0,.46,H-.03)),l.add(mt(new st(.09,.05,.04),z,-.2,1.04,H+.04,!1)),l.add(mt(new st(.09,.05,.04),G,.2,1.04,H+.04,!1));let Z=-o-.02;for(let q of[-1,1])l.add(mt(new st(.11,.34,.05),f,q*(s/2-.1),1.05,Z+.01,!1)),l.add(mt(new st(.16,.05,.04),f,q*(s/2-.2),.56,Z,!1)),l.add(mt(O0,Ws,q*.55,.42,Z-.03,!1)),l.add(mt(new st(.06,.04,.04),q<0?z:G,q*.5,1.2,Z+.06,!1));l.add(mt(new st(s-.3,.18,.12),En,0,.5,Z+.04));let O=gl("POLICE","#ffffff",.72,.14,230);O.position.set(0,.86,Z-.012),O.rotation.y=Math.PI,l.add(O);let j=[];for(let q of[-1,1]){let K=new Dt(D0,N0);K.position.set(q*.55,.42,Z-.1),K.visible=!1,l.add(K),j.push(K)}let ct=v+.07;l.add(mt(new st(1.5,.06,.34),En,0,ct,C+.35));for(let q=0;q<6;q++){let K=-.625+q*.25;l.add(mt(new st(.23,.09,.28),K<0?z:G,K,ct+.07,C+.35,!1))}let ht=vl(16719936),Ct=vl(2776063);ht.position.set(-.55,ct+.2,C+.35),Ct.position.set(.55,ct+.2,C+.35),l.add(ht,Ct);let zt=new At({color:0,emissive:new ut(i),emissiveIntensity:2.2});l.add(mt(new st(s*.7,.03,n*.65),zt,0,.3,0,!1));let Y=[],lt=[];for(let[q,K]of[[x,!0],[m,!1]])for(let xt of[-1,1])B0(xt,K,q,s/2-.22,a,g,d,c,Y,lt);let Mt={group:c,body:l,wheels:Y,steer:lt,flames:j,tailMat:f,front:o,wheelR:a,paint:h,siren:{red:z,blu:G,flashR:ht,flashB:Ct,on:!0}};return Mt.setPaint=()=>{},to(Mt,e,{plateF:{pos:new A(0,.61,H+.04)},plateR:{pos:new A(0,.7,-o-.05)},flagWave:new A(-(y/2-.18),v+.03,-o*.76),emblem:{pos:new A(0,1.1,-o+.01),normal:new A(0,.0705,-.28).normalize()}}),Mt}function Gb(){let i=document.createElement("canvas");i.width=512,i.height=104;let t=i.getContext("2d");t.clearRect(0,0,512,104),t.font='italic 900 84px "Bahnschrift", "Segoe UI", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillStyle="#0b2fbf",t.fillText("\u041F\u041E\u041B\u0418\u0426\u0418\u042F",256,56);let e=new Ne(i);return e.colorSpace=te,new At({map:e,transparent:!0,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2})}var Vb=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),me(new Ne(i))})();function vl(i){let t=new zn(new Cn({map:Vb,color:new ut(i).multiplyScalar(3),blending:on,depthWrite:!1,transparent:!0}));return t.scale.setScalar(2.6),t}function k0(i,t){let e=i.siren;if(!e)return;let n=e.on,s=t*2.2%1,r=c=>n&&(s>c&&s<c+.1||s>c+.17&&s<c+.27)?1:0,o=r(0),a=r(.5);e.red.emissiveIntensity=.4+o*14,e.blu.emissiveIntensity=.4+a*14,e.flashR.visible=!!o,e.flashB.visible=!!a}var no=62,Wb=80,ad=new Me(.4,.4,.34,24);ad.rotateZ(Math.PI/2);var cd=new Me(.27,.27,.36,10);cd.rotateZ(Math.PI/2);var fa=new os(.13,.9,10);fa.rotateX(-Math.PI/2);fa.translate(0,0,-.45);var G0=new At({color:1118481,roughness:.92}),V0=new At({color:14211288,metalness:1,roughness:.22}),W0=new De({color:725016,metalness:.3,roughness:.04,clearcoat:1}),od=new At({color:1315860,roughness:.55,metalness:.4}),ld=new At({color:16777215,emissive:16773590,emissiveIntensity:5}),hd=new At({color:6737151,emissive:3842303,emissiveIntensity:8,transparent:!0,opacity:.85});function mn(i,t,e,n,s,r=!0){let o=new Dt(i,t);return o.position.set(e,n,s),o.castShadow=r,o}var da={...eo,race:"\u0411\u043E\u043B\u0438\u0434","race-future":"\u0411\u043E\u043B\u0438\u0434 \u0431\u0443\u0434\u0443\u0449\u0435\u0433\u043E","sedan-sports":"\u0421\u043F\u043E\u0440\u0442-\u0441\u0435\u0434\u0430\u043D","hatchback-sports":"\u0425\u043E\u0442-\u0445\u044D\u0442\u0447",police:"\u041F\u043E\u043B\u0438\u0446\u0438\u044F",taxi:"\u0422\u0430\u043A\u0441\u0438","suv-luxury":"\u0412\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A","kart-oobi":"\u041A\u0430\u0440\u0442"},ud={},qs=new Set([ad,cd,fa,G0,V0,W0,od,ld,hd,...Ml,...w0]);async function X0(){let i=new sl;await Promise.all(Object.keys(da).filter(t=>!eo[t]).map(t=>i.loadAsync(`/models/${t}.glb`).then(e=>{ud[t]=e.scene,e.scene.traverse(n=>{if(n.isMesh){qs.add(n.geometry);for(let s of[].concat(n.material))s.roughness=.3,s.metalness=.35,s.envMapIntensity=1.4,qs.add(s),s.map&&qs.add(s.map)}})}).catch(()=>{})))}function so(i,t){t&&t.flag&&t.flag.dispose(),i.traverse(e=>{e.geometry&&!qs.has(e.geometry)&&e.geometry.dispose();for(let n of[].concat(e.material||[]))qs.has(n)||(n.map&&!qs.has(n.map)&&!n.map.userData.shared&&n.map.dispose(),n.dispose())})}function Xb(i,t,e){let n=new ee,s=new ee;n.add(s);let r=ud[t].clone(!0),a=4.4/new cn().setFromObject(r).getSize(new A).z;r.scale.setScalar(a),r.traverse(E=>{E.isMesh&&(E.castShadow=!0,E.receiveShadow=!0)}),s.add(r);let c=[],l=[];for(let E of["wheel-front-left","wheel-front-right","wheel-back-left","wheel-back-right"]){let _=r.getObjectByName(E);_&&(_.rotation.order="YXZ",c.push(_),E.includes("front")&&l.push(_))}r.updateMatrixWorld(!0);let h=new cn().setFromObject(r),u=h.max.x-h.min.x,f=h.max.y-h.min.y,d=new At({color:2228224,emissive:16715824,emissiveIntensity:1.2}),g=new At({color:0,emissive:new ut(i),emissiveIntensity:2.5});s.add(mn(new st(u*.75,.04,4.4*.75),g,0,h.min.y+.12,0,!1));let x=h.min.y+f*.42;for(let E of[-1,1]){let _=mn(new st(u*.22,.1,.06),d,E*u*.3,x,h.min.z-.01,!1),y=mn(new st(u*.2,.1,.06),ld,E*u*.3,x,h.max.z+.01,!1);s.add(_,y)}let m=[];for(let E of[-1,1]){let _=new Dt(fa,hd);_.position.set(E*.4,h.min.y+f*.28,h.min.z-.05),_.visible=!1,s.add(_),m.push(_)}return fd(n,i,h.max.z),to({group:n,body:s,wheels:c,steer:l,flames:m,tailMat:d,wheelR:.33},e,Qf(h))}var El=new Ae(1,1);El.rotateX(-Math.PI/2);var q0=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Ne(i)})(),Y0=(()=>{let i=document.createElement("canvas");i.width=128,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,256,0,0);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.4,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(44,256),t.lineTo(84,256),t.lineTo(128,0),t.lineTo(0,0),t.closePath(),t.fill(),t.globalCompositeOperation="destination-in";let n=t.createLinearGradient(0,0,128,0);return n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(.3,"rgba(0,0,0,1)"),n.addColorStop(.7,"rgba(0,0,0,1)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,128,256),new Ne(i)})(),Z0=new ae({map:Y0,color:16773336,transparent:!0,opacity:.55,blending:on,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6});qs.add(El).add(q0).add(Y0).add(Z0);function fd(i,t,e){let n=new Dt(El,new ae({map:q0,color:new ut(t).multiplyScalar(.45),transparent:!0,blending:on,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));n.scale.set(3.4,1,6.2),n.position.y=.06,n.renderOrder=2;let s=new Dt(El,Z0);s.scale.set(11,1,24),s.position.set(0,.07,e+12),s.renderOrder=2,i.add(n,s)}function Ys(i,t,e={}){if(eo[t]){let n=F0(i,t,e);return fd(n.group,i,n.front),n}return t&&ud[t]?Xb(i,t,e):qb(i,e)}function qb(i,t){let e=new ee,n=new ee;e.add(n);let s=new De({color:i,metalness:.55,roughness:.28,clearcoat:1,clearcoatRoughness:.06}),r=new At({color:3342336,emissive:16715808,emissiveIntensity:1.5}),o=new At({color:0,emissive:new ut(i),emissiveIntensity:2.5});n.add(mn(new zs(2,.6,4.5,4,.22),s,0,.64,0)),n.add(mn(new zs(1.95,.3,1.5,3,.12),s,0,.92,1.35)),n.add(mn(new zs(1.7,.55,2.1,4,.24),W0,0,1.13,-.35)),n.add(mn(new zs(1.56,.12,1.5,2,.05),s,0,1.43,-.45)),n.add(mn(new st(1.95,.12,.35),od,0,.36,2.2)),n.add(mn(new st(1.95,.08,.5),s,0,1.3,-2.05));for(let h of[-1,1])n.add(mn(new st(.08,.4,.22),od,h*.62,1.08,-2.02)),n.add(mn(new st(.5,.14,.06),ld,h*.62,.74,2.25,!1)),n.add(mn(new st(.56,.12,.06),r,h*.6,.8,-2.25,!1));n.add(mn(new st(1.5,.04,3.4),o,0,.24,0,!1));let a=[];for(let h of[-1,1]){let u=new Dt(fa,hd);u.position.set(h*.45,.45,-2.3),u.visible=!1,n.add(u),a.push(u)}let c=[],l=[];for(let[h,u,f]of[[-.98,1.45,1],[.98,1.45,1],[-.98,-1.4,0],[.98,-1.4,0]]){let d=new ee;d.position.set(h,.4,u);let g=new ee;g.add(mn(ad,G0,0,0,0)),g.add(mn(cd,V0,0,0,0,!1)),d.add(g),e.add(d),c.push(g),f&&l.push(d)}return fd(e,i,2.25),to({group:e,body:n,wheels:c,steer:l,flames:a,tailMat:r,wheelR:.4},t,Qf(new cn(new A(-1,.25,-2.3),new A(1,1.5,2.3))))}function ro(i,t,e,n,s,r){let o=e/(i.wheelR||.4)*t;for(let c of i.wheels)c.rotation.x=(c.rotation.x+o)%(Math.PI*2);let a=Math.max(-.56,Math.min(.56,n));for(let c of i.steer)c.rotation.y+=(a-c.rotation.y)*Math.min(1,t*14);i.flag&&i.flag.update(t,e);for(let c of i.flames)c.visible=s,s&&c.scale.set(1,1,.7+Math.random()*.7);i.tailMat.emissiveIntensity=r?5:1.2,i.revMat&&(i.revMat.emissiveIntensity=e<-.4?3:0),Zb(i,t,e),i.siren&&k0(i,performance.now()/1e3)}var Yb={stiffness:95,damping:13,pitchPerAcc:.0042,rollPerAcc:.0065,maxPitch:.055,maxRoll:.075};function Zb(i,t,e){let n=Yb,s=i._susp??(i._susp={spd:e,yaw:i.group.rotation.y,acc:0,lat:0,p:0,pv:0,r:0,rv:0});if(t<=0)return;let r=i.group.rotation.y-s.yaw;r=Math.atan2(Math.sin(r),Math.cos(r));let o=(e-s.spd)/t,a=e*(r/t);s.spd=e,s.yaw=i.group.rotation.y;let c=Math.min(1,t*8);s.acc+=(un.clamp(o,-60,60)-s.acc)*c,s.lat+=(un.clamp(a,-40,40)-s.lat)*c;let l=un.clamp(-s.acc*n.pitchPerAcc,-n.maxPitch*.7,n.maxPitch),h=un.clamp(s.lat*n.rollPerAcc,-n.maxRoll,n.maxRoll),u=Math.min(t,.1);for(;u>0;){let f=Math.min(u,.008333333333333333);s.pv+=(n.stiffness*(l-s.p)-n.damping*s.pv)*f,s.rv+=(n.stiffness*(h-s.r)-n.damping*s.rv)*f,s.p+=s.pv*f,s.r+=s.rv*f,u-=f}i.body.rotation.x=s.p,i.body.rotation.z=s.r,i.body.position.y=-Math.abs(s.p)*.6}function bl(i,t){let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d");n.font='bold 56px "Segoe UI", Arial, sans-serif';let s=Math.min(500,n.measureText(i).width+70),r=(512-s)/2;n.fillStyle="rgba(8,10,16,0.72)",n.beginPath(),n.roundRect(r,20,s,88,22),n.fill(),n.fillStyle=t,n.fillRect(r+16,44,12,40),n.fillStyle="#fff",n.textBaseline="middle",n.fillText(i,r+42,66,s-56);let o=new Ne(e);o.colorSpace=te;let a=new zn(new Cn({map:o,transparent:!0,fog:!1,depthWrite:!1}));return a.scale.set(4.4,1.1,1),a.position.y=2.9,a}var rd={minSpeed:9,powerSpeed:18,grip:7,gripOff:3.5,gripHandbrake:.9,gripDrift:1.9,gripDriftLift:4.2,counterGrip:1.4,maxSlip:.95,exitSlip:.1,handbrakeYaw:1.5,angle:.36,angleSteer:.24,angleGas:.08,angleHold:3.2,keepYaw:.75,carry:.32,regain:3.2},io=class{constructor(){this.pos=new A,this.yaw=0,this.vx=0,this.vz=0,this.fwd=0,this.lat=0,this.steer=0,this.nitro=1,this.nitroLock=!1,this.hint=-1,this.pitch=0,this.onRoad=!0,this.boosting=!1,this.braking=!1,this.drifting=!1,this.wallHit=0,this.proj=null,this.driftMode=!1,this.driftT=0,this.grip=rd.grip}reset(t,e){this.pos.copy(t),this.yaw=e,this.vx=this.vz=this.fwd=this.lat=this.steer=0,this.hint=-1,this.driftMode=!1,this.grip=rd.grip}update(t,e,n){let s=Math.sin(this.yaw),r=Math.cos(this.yaw),o=Math.cos(this.yaw),a=-Math.sin(this.yaw),c=this.vx*s+this.vz*r,l=this.vx*o+this.vz*a,h=n.project(this.pos.x,this.pos.z,this.hint);this.hint=h.i,this.onRoad=Math.abs(h.off)<Ln+Hs,this.nitro<=.001?this.nitroLock=!0:this.nitro>=.15&&(this.nitroLock=!1),this.boosting=!!(e.nitro&&e.up&&!this.nitroLock&&c>2),this.boosting?this.nitro=Math.max(0,this.nitro-.33*t):this.nitro=Math.min(1,this.nitro+(this.drifting?.14:.05)*t);let u=Math.abs(h.off);this.onCurb=u>Ln&&u<Ln+Hs&&n.isCurb(h.i);let f=e.draft||0,d=((this.boosting?Wb:no)+f*7)*(this.onRoad?1:.6),g=0;e.up&&(g+=((this.boosting?38:24)+f*6)*Math.max(.08,1-Math.max(0,c)/d)),this.onCurb&&(c-=c*.12*t),e.down&&(g-=c>1?45:c>-14?15:0),this.braking=!!(e.down&&c>1),c+=g*t;let x=(this.onRoad?.015:.3)+(e.up||e.down?0:.3)+(e.handbrake?.8:0);c-=c*x*t,c>d&&(c-=(c-d)*1.5*t);let m=e.steer!==void 0?e.steer:(e.left?1:0)-(e.right?1:0);this.steer+=(m-this.steer)*Math.min(1,t*8);let p=Math.min(1,Math.abs(c)/8),E=1-.5*Math.min(1,Math.abs(c)/no),_=this.steer*2.3*p*E*(c<0?-1:1),y=rd,L=Math.abs(c),b=Math.atan2(Math.abs(l),Math.max(1,L));e.down&&Math.abs(this.steer)>.6&&L>y.powerSpeed?this.feint=.5:this.feint=Math.max(0,(this.feint||0)-t);let w=Math.atan2(-l,Math.max(1,L));!this.driftMode&&L>y.minSpeed&&(e.handbrake||this.feint>0&&e.up&&!e.down)&&(this.driftMode=!0,this.driftDir=Math.sign(w||this.steer)||1),this.driftMode&&e.handbrake&&Math.abs(w)>.05&&(this.driftDir=Math.sign(w)),this.driftMode&&(L<y.minSpeed-2||w*this.driftDir<y.exitSlip&&!e.handbrake&&this.driftT>.3)&&(this.driftMode=!1),this.driftT=this.driftMode?this.driftT+t:0;let I=Math.sign(l)||1,M=this.driftMode&&this.steer*I>.15;if(e.handbrake)_*=y.handbrakeYaw;else if(this.driftMode){let G=this.driftDir,H=Math.atan2(-l,Math.max(1,Math.abs(c))),Z=G*Math.max(0,y.angle+y.angleSteer*this.steer*G+(e.up?y.angleGas:-y.angleGas));_=_*y.keepYaw+(Z-H)*y.angleHold}let v=this.onRoad?y.grip:y.gripOff;e.handbrake?v=y.gripHandbrake:this.driftMode&&(v=e.up?y.gripDrift:y.gripDriftLift),M&&(v+=y.counterGrip),b>y.maxSlip&&(v+=(b-y.maxSlip)*14),this.grip+=(v-this.grip)*Math.min(1,t*(v>this.grip?y.regain:12));let C=Math.abs(l);l*=Math.exp(-this.grip*t),this.driftMode&&e.up&&c>0&&!e.handbrake&&(c+=(C-Math.abs(l))*y.carry),this.vx=s*c+o*l,this.vz=r*c+a*l,this.yaw+=_*t,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,this.fwd=c,this.lat=l,this.drifting=this.driftMode&&Math.abs(l)>3&&Math.abs(c)>9;let N=n.project(this.pos.x,this.pos.z,this.hint);this.hint=N.i;let D=$t-1.1;if(this.wallHit=0,this.scrape=null,Math.abs(N.off)>D){this.scrape={x:this.pos.x+N.s.x*Math.sign(N.off)*1,z:this.pos.z+N.s.z*Math.sign(N.off)*1,y:N.y};let G=Math.sign(N.off),H=Math.abs(N.off)-D,Z=N.s.x*G,O=N.s.z*G;this.pos.x-=Z*H,this.pos.z-=O*H;let j=this.vx*Z+this.vz*O;j>0&&(this.vx-=Z*j*1.3,this.vz-=O*j*1.3,this.vx*=.93,this.vz*=.93,this.wallHit=j)}for(let G of[1.6,-1.6]){let H=this.pos.x+Math.sin(this.yaw)*G,Z=this.pos.z+Math.cos(this.yaw)*G,O=n.project(H,Z,this.hint),j=$t-.55;if(Math.abs(O.off)<=j)continue;let ct=Math.sign(O.off),ht=O.s.x*ct,Ct=O.s.z*ct,zt=Math.abs(O.off)-j;this.pos.x-=ht*zt,this.pos.z-=Ct*zt;let Y=this.vx*ht+this.vz*Ct;Y>0&&(this.vx-=ht*Y*1.2,this.vz-=Ct*Y*1.2,this.wallHit=Math.max(this.wallHit,Y)),this.scrape||(this.scrape={x:H+ht*.4,z:Z+Ct*.4,y:O.y})}this.pos.y=N.y-.3*sa(Ln+Hs,Ln+Hs+1.5,Math.abs(N.off));let z=Math.sin(this.yaw)*N.t.x+Math.cos(this.yaw)*N.t.z;this.pitch=-Math.atan(N.slope*z),this.proj=N}};var Sl=class{constructor(){this.ws=null,this.open=!1,this.handlers={}}connect(){return new Promise((t,e)=>{let n=location.protocol==="https:"?"wss":"ws",s=this.ws=new WebSocket(`${n}://${location.host}`),r=setTimeout(()=>{if(!this.open){e(new Error("timeout"));try{s.close()}catch{}}},15e3);s.onopen=()=>{clearTimeout(r),this.open=!0,t()},s.onerror=o=>{this.open||e(o)},s.onclose=o=>{let a=this.open;this.open=!1,a?this.emit("close",{reason:o.reason}):e(new Error(o.reason||"closed"))},s.onmessage=o=>{let a;try{a=JSON.parse(o.data)}catch{return}a&&typeof a.type=="string"&&this.emit(a.type,a)}})}on(t,e){var n;((n=this.handlers)[t]??(n[t]=[])).push(e)}emit(t,e){for(let n of this.handlers[t]||[])n(e)}send(t){this.open&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}};var Fe=i=>document.getElementById(i);function Zs(i){if(!Number.isFinite(i)||i<0)return"\u2014";let t=Math.floor(i/6e4),e=Math.floor(i%6e4/1e3),n=Math.floor(i%1e3);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}var dd="#00e5ff",$b="#ff2bd6",Tl="#fcee0a",Kb="#ff2a4d",wl=class{constructor(){this.el={hud:Fe("hud"),posNum:Fe("posNum"),posOf:Fe("posOf"),lapNum:Fe("lapNum"),lapTotal:Fe("lapTotal"),timer:Fe("timer"),best:Fe("best"),board:Fe("board"),speed:Fe("speed"),gear:Fe("gear"),nitroFill:Fe("nitroFill"),nitroBar:Fe("nitroBar"),nlabel:Fe("nlabel"),center:Fe("center"),msg:Fe("msg"),raceInfo:Fe("raceInfo"),help:Fe("help"),nitroBtn:document.querySelector("#touch .n")},this.map=Fe("minimap"),this.mctx=this.map.getContext("2d"),this.gauge=Fe("gauge"),this.gctx=this.gauge.getContext("2d"),this.centerTimer=0,this.msgTimer=0,this.lastGauge=0,this.lastMap=0,this.last={}}show(t){this.el.hud.classList.toggle("hidden",!t),t&&this.resize()}resize(){let t=Math.min(devicePixelRatio||1,2),e=!1;for(let n of[this.gauge,this.map]){let s=n.getBoundingClientRect();if(!s.width)continue;let r=Math.round(s.width*t),o=Math.round(s.height*t);(n.width!==r||n.height!==o)&&(n.width=r,n.height=o,e=!0)}e&&this.track&&this.initMap(this.track),this.lastGauge=this.lastMap=0}initMap(t){this.track=t;let{minX:e,maxX:n,minZ:s,maxZ:r}=t.bounds,o=this.map.width,a=o*.09,c=(o-a*2)/Math.max(n-e,r-s),l=(o-(n-e)*c)/2,h=(o-(r-s)*c)/2;this.mscale=o/220,this.tx=_=>l+(_-e)*c,this.tz=_=>h+(_-s)*c;let u=document.createElement("canvas");u.width=u.height=o;let f=u.getContext("2d");f.lineJoin="round";let d=()=>{f.beginPath(),t.pts.forEach((_,y)=>y?f.lineTo(this.tx(_.x),this.tz(_.z)):f.moveTo(this.tx(_.x),this.tz(_.z))),f.closePath()},g=this.mscale;f.strokeStyle="rgba(0,229,255,0.16)",f.lineWidth=12*g,d(),f.stroke(),f.shadowColor=dd,f.shadowBlur=8*g,f.strokeStyle="rgba(150,245,255,0.95)",f.lineWidth=3*g,d(),f.stroke(),f.shadowBlur=0;let x=t.pts[0],m=this.tx(x.x),p=this.tz(x.z),E=3*g;for(let _=0;_<2;_++)for(let y=0;y<2;y++)f.fillStyle=(_+y)%2?"#111":"#fff",f.fillRect(m-E+_*E,p-E+y*E,E,E);this.mapBg=u,this.lastMap=0}drawMap(t){let e=performance.now();if(e-this.lastMap<33)return;this.lastMap=e;let n=this.mctx,s=this.mscale;n.clearRect(0,0,this.map.width,this.map.height),n.drawImage(this.mapBg,0,0);for(let r of t){let o=this.tx(r.x),a=this.tz(r.z);r.me?(n.save(),n.translate(o,a),n.rotate(Math.PI-r.yaw),n.beginPath(),n.moveTo(0,-9*s),n.lineTo(6*s,6*s),n.lineTo(0,3*s),n.lineTo(-6*s,6*s),n.closePath(),n.fillStyle=Tl,n.shadowColor=Tl,n.shadowBlur=8*s,n.fill(),n.shadowBlur=0,n.lineWidth=1.5*s,n.strokeStyle="#000",n.stroke(),n.restore()):(n.beginPath(),n.arc(o,a,4.5*s,0,Math.PI*2),n.fillStyle=r.color,n.fill(),n.lineWidth=1.5*s,n.strokeStyle="#fff",n.stroke())}n.font=`700 ${Math.round(10*s)}px system-ui, sans-serif`,n.textAlign="center",n.textBaseline="bottom",n.lineJoin="round";for(let r of t){if(!r.name)continue;let o=r.name.length>11?r.name.slice(0,10)+"\u2026":r.name,a=this.map.width,c=this.map.height,l=n.measureText(o).width/2+3*s,h=this.tz(r.z)-(r.me?10:6.5)*s;h=Math.max(18*s,Math.min(c-6*s,h));let u=Math.abs(h-c/2),f=Math.sqrt(Math.max(0,(c/2)**2-u*u))*.92,d=Math.max(a/2-f+l,Math.min(a/2+f-l,this.tx(r.x)));n.lineWidth=3*s,n.strokeStyle="rgba(0,0,0,.85)",n.strokeText(o,d,h),n.fillStyle=r.me?Tl:r.color,n.fillText(o,d,h)}}drawGauge(t,e,n){let s=performance.now();if(s-this.lastGauge<33)return;this.lastGauge=s;let r=this.gauge,o=this.gctx,a=r.width,c=a/300,l=a/2,h=a/2,u=122*c,f=Math.PI*.75,d=Math.PI*1.5;o.clearRect(0,0,a,a);let g=(p,E,_,y,L,b)=>{o.lineWidth=_;for(let w=0;w<p;w++){let I=f+d*w/p+b,M=f+d*(w+1)/p-b,v=w<y;o.strokeStyle=v?L(w/p):"rgba(255,255,255,0.08)",o.shadowBlur=v?10*c:0,o.shadowColor=o.strokeStyle,o.beginPath(),o.arc(l,h,E,I,M),o.stroke()}o.shadowBlur=0},x=Math.min(1,Math.max(0,t));g(40,u,14*c,Math.round(x*40),p=>n?p>.7?"#ffffff":dd:p>.82?$b:p>.55?Tl:dd,.012);let m=Math.min(1,Math.max(0,e));g(24,u-19*c,5*c,Math.round(m*24),p=>p>=.85?Kb:"rgba(255,255,255,0.85)",.02),o.lineWidth=2*c,o.strokeStyle="rgba(255,42,77,0.75)",o.beginPath(),o.arc(l,h,u-27*c,f+d*.85,f+d),o.stroke()}setStartLights(t,e){let n=this.lights??(this.lights=Fe("lights"));n.classList.toggle("hidden",t<0),n.classList.toggle("go",!!e),[...n.children].forEach((s,r)=>s.classList.toggle("on",!e&&r<t))}setDrift(t){(this.driftEl??(this.driftEl=Fe("drift"))).classList.toggle("hidden",t<1),t>=1&&((this.driftPts??(this.driftPts=Fe("driftPts"))).textContent=`+${Math.round(t)}`)}setDraft(t){(this.draftEl??(this.draftEl=Fe("draft"))).classList.toggle("hidden",!t)}setSpeed(t,e,n,s,r){let o=this.last,a=this.el,c=Math.round(t);o.sp!==c&&(a.speed.textContent=o.sp=c),o.gear!==e&&(a.gear.textContent=o.gear=e);let l=Math.round(n*100);o.n!==l&&(a.nitroFill.style.width=`${l}%`,a.nitroBtn&&a.nitroBtn.style.setProperty("--n",String(l/100)),o.n=l),o.boost!==s&&(a.nitroBar.classList.toggle("on",s),o.boost=s),o.lock!==!!r&&(a.nitroBar.classList.toggle("lock",!!r),a.nlabel.textContent=r?"N\u2082O \xB7 \u0417\u0410\u0420\u042F\u0414\u041A\u0410":"N\u2082O",a.nitroBtn&&a.nitroBtn.classList.toggle("lock",!!r),o.lock=!!r)}setRace(t,e,n,s,r,o,a){this.el.raceInfo.classList.toggle("hidden",!t),t&&(this.el.posNum.textContent=e,this.el.posOf.textContent=`/${n}`,this.el.lapNum.textContent=s,this.el.lapTotal.textContent=r,this.el.timer.textContent=Zs(o),this.el.best.textContent=`\u041B\u0423\u0427\u0428\u0418\u0419 ${Number.isFinite(a)?Zs(a):"\u2014"}`)}setBoard(t){let e=innerHeight<500?4:8,n=t.map((r,o)=>({...r,pos:o+1}));if(n.length>e){let r=n.find(o=>o.me);n=n.slice(0,e-1),r&&!n.includes(r)?n.push(r):n.length<e&&n.push(t.length>e?{...t[e-1],pos:e}:n[0])}let s=n.map(r=>`${r.pos}|${r.name}|${r.color}|${r.me?1:0}|${r.place||0}`).join(";");s!==this.boardKey&&(this.boardKey=s,this.el.board.classList.toggle("hidden",n.length===0),this.el.board.replaceChildren(...n.map((r,o)=>{let a=document.createElement("li");r.me&&(a.className="me");let c=document.createElement("span");c.className="n",c.textContent=r.pos;let l=document.createElement("span");l.className="dot",l.style.background=r.color;let h=document.createElement("span");if(h.className="name",h.textContent=r.name,a.append(c,l,h),r.place){let u=document.createElement("span");u.className="flag",u.textContent="FIN",a.append(u)}return a})))}center(t,e=0,n=""){let s=this.el.center,r=s.textContent;s.textContent=t,s.className=n,s.classList.toggle("hidden",!t),t&&t!==r&&(s.style.animation="none",s.offsetWidth,s.style.animation=""),clearTimeout(this.centerTimer),t&&e&&(this.centerTimer=setTimeout(()=>s.classList.add("hidden"),e))}message(t,e=3500){let n=this.el.msg;n.textContent=t,n.classList.add("show"),clearTimeout(this.msgTimer),this.msgTimer=setTimeout(()=>n.classList.remove("show"),e)}helpHint(){let t=this.el.help;t.classList.remove("fade"),clearTimeout(this.helpTimer),this.helpTimer=setTimeout(()=>t.classList.add("fade"),12e3)}};var Al=class{constructor(){this.ctx=null,this.muted=localStorage.getItem("nr_mute")==="1",this.lastGear=1,this.lastThrottle=0,this.popCd=0,this.lastT=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.55;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=4,n.attack.value=.005,n.release.value=.2,this.slowLp=e.createBiquadFilter(),this.slowLp.type="lowpass",this.slowLp.frequency.value=2e4,this.master.connect(this.slowLp).connect(n).connect(e.destination),this.bus=e.createGain(),this.bus.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.4,2.6),this.verbSend=e.createGain(),this.verbSend.gain.value=.18,this.verbSend.connect(this.verb).connect(this.master);let s=e.sampleRate*2,r=e.createBuffer(1,s,e.sampleRate),o=r.getChannelData(0);for(let D=0;D<s;D++)o[D]=Math.random()*2-1;this.noiseBuf=r;let a=e.createBuffer(1,s,e.sampleRate),c=a.getChannelData(0),l=0;for(let D=0;D<s;D++)l=(l+.02*(Math.random()*2-1))/1.02,c[D]=l*3.5;this.brownBuf=a;let h=this.eng={};h.out=e.createGain(),h.out.gain.value=0,h.out.connect(this.bus),h.out.connect(this.verbSend),h.lp=e.createBiquadFilter(),h.lp.type="lowpass",h.lp.Q.value=.9,h.lp.frequency.value=600,h.drive=e.createWaveShaper(),h.drive.curve=this.satCurve(2.2),h.drive.oversample="2x",h.am=e.createGain(),h.am.gain.value=.75,h.mix=e.createGain(),h.mix.gain.value=.5,h.mix.connect(h.drive).connect(h.am).connect(h.lp).connect(h.out),h.o1=e.createOscillator(),h.o1.type="sawtooth",h.o2=e.createOscillator(),h.o2.type="sawtooth",h.o2.detune.value=9,h.sub=e.createOscillator(),h.sub.type="triangle";let u=e.createGain(),f=e.createGain(),d=e.createGain();u.gain.value=.55,f.gain.value=.25,d.gain.value=.7,h.o1.connect(u).connect(h.mix),h.o2.connect(f).connect(h.mix),h.sub.connect(d).connect(h.mix),h.lfo=e.createOscillator(),h.lfo.type="sine",h.lfoDepth=e.createGain(),h.lfoDepth.gain.value=.25,h.lfo.connect(h.lfoDepth).connect(h.am.gain),h.exh=this.noise(this.brownBuf),h.exhBp=e.createBiquadFilter(),h.exhBp.type="bandpass",h.exhBp.Q.value=1.2,h.exhG=e.createGain(),h.exhG.gain.value=0,h.exh.connect(h.exhBp).connect(h.exhG).connect(h.lp);for(let D of[h.o1,h.o2,h.sub,h.lfo])D.start();this.turbo=e.createOscillator(),this.turbo.type="sine",this.turboG=e.createGain(),this.turboG.gain.value=0,this.turbo.connect(this.turboG).connect(this.bus),this.turbo.start(),this.sq=e.createGain(),this.sq.gain.value=0,this.sq.connect(this.bus),this.sq.connect(this.verbSend);let g=this.noise(this.noiseBuf),x=e.createBiquadFilter();x.type="bandpass",x.frequency.value=1150,x.Q.value=10;let m=e.createGain();m.gain.value=1.6,g.connect(x).connect(m).connect(this.sq),this.sqTone=e.createOscillator(),this.sqTone.type="triangle",this.sqTone.frequency.value=950;let p=e.createOscillator();p.frequency.value=9;let E=e.createGain();E.gain.value=35,p.connect(E).connect(this.sqTone.frequency);let _=e.createGain();_.gain.value=.06,this.sqTone.connect(_).connect(this.sq),this.sqTone.start(),p.start();let y=this.noise(this.noiseBuf);this.windLp=e.createBiquadFilter(),this.windLp.type="lowpass",this.windLp.frequency.value=300,this.windG=e.createGain(),this.windG.gain.value=0,y.connect(this.windLp).connect(this.windG).connect(this.bus);let L=this.noise(this.brownBuf);this.roadLp=e.createBiquadFilter(),this.roadLp.type="lowpass",this.roadLp.frequency.value=160,this.roadG=e.createGain(),this.roadG.gain.value=0,L.connect(this.roadLp).connect(this.roadG).connect(this.bus);let b=this.noise(this.noiseBuf),w=e.createBiquadFilter();w.type="bandpass",w.frequency.value=700,w.Q.value=.8,this.gravG=e.createGain(),this.gravG.gain.value=0,b.connect(w).connect(this.gravG).connect(this.bus);let I=this.noise(this.brownBuf),M=e.createBiquadFilter();M.type="lowpass",M.frequency.value=220,this.curbGate=e.createGain(),this.curbGate.gain.value=.5,this.curbLfo=e.createOscillator(),this.curbLfo.type="square",this.curbLfo.frequency.value=10;let v=e.createGain();v.gain.value=.5,this.curbLfo.connect(v).connect(this.curbGate.gain),this.curbG=e.createGain(),this.curbG.gain.value=0,I.connect(M).connect(this.curbGate).connect(this.curbG).connect(this.bus),this.curbLfo.start();let C=this.noise(this.noiseBuf),N=e.createBiquadFilter();N.type="highpass",N.frequency.value=2600,this.nitG=e.createGain(),this.nitG.gain.value=0,C.connect(N).connect(this.nitG).connect(this.bus)}siren(t){if(!this.ctx)return;let e=this.ctx,n=e.currentTime;if(!this.sir){if(t<=0)return;let s=e.createOscillator();s.type="sawtooth",s.frequency.value=900;let r=e.createOscillator();r.type="triangle",r.frequency.value=.32;let o=e.createGain();o.gain.value=330,r.connect(o).connect(s.frequency);let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1100,a.Q.value=.8;let c=e.createGain();c.gain.value=0,s.connect(a).connect(c),c.connect(this.bus),c.connect(this.verbSend),s.start(),r.start(),this.sir={o:s,lfo:r,g:c}}this.sir.g.gain.setTargetAtTime(Math.max(0,t)*.07,n,.2)}slowmo(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.slowLp.frequency.cancelScheduledValues(e),this.slowLp.frequency.setTargetAtTime(t?520:2e4,e,t?.12:.3),t&&this.burst(.8)}noise(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*1.5),e}satCurve(t){let n=new Float32Array(1024);for(let s=0;s<1024;s++){let r=s/1023*2-1;n[s]=Math.tanh(t*r)/Math.tanh(t)}return n}impulse(t,e){let n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(2,s,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let c=0;c<s;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/s,e)}return r}update(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=Math.min(.1,Math.max(0,e-this.lastT));this.lastT=e;let s=t.speed>.6,r=s?(t.rpm-.25)/.75:0,o=s?1200+r*6300:850+t.throttle*1800,a=o/30,c=t.throttle,l=.035,h=this.eng;h.o1.frequency.setTargetAtTime(a,e,l),h.o2.frequency.setTargetAtTime(a*2,e,l),h.sub.frequency.setTargetAtTime(a*.5,e,l),h.lfo.frequency.setTargetAtTime(a*.5,e,l),h.lfoDepth.gain.setTargetAtTime(.32-r*.18,e,.1),h.exhBp.frequency.setTargetAtTime(a*3,e,l),h.exhG.gain.setTargetAtTime(.25+c*.55,e,.06),h.lp.frequency.setTargetAtTime(180+o*.16+c*(600+r*1600),e,.06),h.mix.gain.setTargetAtTime(.35+c*.45,e,.05);let u=.13+c*.1+r*.05;t.gear>this.lastGear&&c>.5&&t.speed>8&&(h.out.gain.cancelScheduledValues(e),h.out.gain.setValueAtTime(h.out.gain.value,e),h.out.gain.linearRampToValueAtTime(u*.3,e+.05),h.out.gain.linearRampToValueAtTime(u,e+.16),this.hiss(.22,.35),this.shiftUntil=e+.16),this.lastGear=t.gear,this.shiftUntil>e||h.out.gain.setTargetAtTime(u,e,.05),this.popCd-=n,c<.5&&r>.45&&this.popCd<=0&&Math.random()<n*9&&(this.pop(.25+Math.random()*.35),this.popCd=.06+Math.random()*.12),this.lastThrottle>.5&&c<.5&&r>.6&&(this.popCd=.05),this.lastThrottle=c,this.turbo.frequency.setTargetAtTime(1800+r*2600,e,.15),this.turboG.gain.setTargetAtTime(c*r*r*.012,e,.25);let f=t.skid||0;this.sq.gain.setTargetAtTime(f*.22,e,f>.05?.04:.09),this.sqTone.frequency.setTargetAtTime(820+f*260+(t.speed||0)*2,e,.1);let d=Math.min(1,t.speed/80);this.windLp.frequency.setTargetAtTime(300+d*1300,e,.2),this.windG.gain.setTargetAtTime(d*d*.12,e,.2),this.roadLp.frequency.setTargetAtTime(110+d*220,e,.2),this.roadG.gain.setTargetAtTime(Math.min(1,t.speed/25)*(t.offroad?.45:.16),e,.12),this.gravG.gain.setTargetAtTime(t.offroad?Math.min(1,t.speed/20)*.1:0,e,.08),this.curbLfo.frequency.setTargetAtTime(Math.max(2,t.speed/2),e,.05),this.curbG.gain.setTargetAtTime(t.curb?.55:0,e,.03),this.nitG.gain.setTargetAtTime(t.boost?.05:0,e,t.boost?.05:.15)}pop(t){let e=this.ctx,n=e.currentTime,s=e.createBufferSource();s.buffer=this.noiseBuf;let r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=180+Math.random()*260,r.Q.value=1.5;let o=e.createGain();o.gain.setValueAtTime(t*1.4,n),o.gain.exponentialRampToValueAtTime(.001,n+.07),s.connect(r).connect(o),o.connect(this.bus),o.connect(this.verbSend),s.start(n,Math.random()*1.5),s.stop(n+.08)}hiss(t,e){let n=this.ctx,s=n.currentTime,r=n.createBufferSource();r.buffer=this.noiseBuf;let o=n.createBiquadFilter();o.type="bandpass",o.Q.value=2,o.frequency.setValueAtTime(4200,s),o.frequency.exponentialRampToValueAtTime(1600,s+e);let a=n.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(t*.25,s+.02),a.gain.exponentialRampToValueAtTime(.001,s+e),r.connect(o).connect(a).connect(this.bus),r.start(s,Math.random()*1.5),r.stop(s+e)}beep(t=440,e=.18){if(!this.ctx)return;let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.value=t,r.type="sine",r.frequency.value=t*2;let a=this.ctx.createGain();a.gain.value=.25,o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.22,n+.01),o.gain.setValueAtTime(.22,n+e*.7),o.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(o),r.connect(a).connect(o),o.connect(this.bus),o.connect(this.verbSend),s.start(n),r.start(n),s.stop(n+e),r.stop(n+e)}burst(t,e="crash"){if(!this.ctx)return;let n=this.ctx,s=n.currentTime,r=Math.min(1,Math.max(.05,t));if(e!=="crash"){this.hiss(.9,.5);return}let o=n.createOscillator();o.type="sine",o.frequency.setValueAtTime(110+r*40,s),o.frequency.exponentialRampToValueAtTime(38,s+.25);let a=n.createGain();a.gain.setValueAtTime(.9*r,s),a.gain.exponentialRampToValueAtTime(.001,s+.3),o.connect(a).connect(this.bus),o.start(s),o.stop(s+.32);let c=n.createBufferSource();c.buffer=this.noiseBuf;let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=900+r*1500;let h=n.createGain();h.gain.setValueAtTime(.7*r,s),h.gain.exponentialRampToValueAtTime(.001,s+.18),c.connect(l).connect(h).connect(this.bus),c.start(s,Math.random()*1.5),c.stop(s+.2);let u=n.createBufferSource();u.buffer=this.noiseBuf;let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=2200+Math.random()*1400,f.Q.value=14;let d=n.createGain();d.gain.setValueAtTime(1.4*r,s),d.gain.exponentialRampToValueAtTime(.001,s+.45),u.connect(f).connect(d),d.connect(this.bus),d.connect(this.verbSend),u.start(s,Math.random()*1.5),u.stop(s+.5)}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of[this.eng.out.gain,this.sq.gain,this.windG.gain,this.roadG.gain,this.gravG.gain,this.curbG.gain,this.nitG.gain,this.turboG.gain])e.setTargetAtTime(0,t,.1);this.siren(0)}toggleMute(){return this.muted=!this.muted,localStorage.setItem("nr_mute",this.muted?"1":"0"),this.master&&(this.master.gain.value=this.muted?0:.55),this.muted}};var Rl=class{constructor(t,e=2e3){let n=new Ae(.32,.7);n.rotateX(-Math.PI/2);let s=new ae({color:657930,transparent:!0,opacity:.45,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.mesh=new ln(n,s,e),this.mesh.instanceMatrix.setUsage(Os),this.mesh.frustumCulled=!1,this.count=e,this.next=0,this.m=new Ut,this.q=new We,this.p=new A,this.s=new A(1,1,1),this.up=new A(0,1,0);let r=new Ut().makeScale(0,0,0);for(let o=0;o<e;o++)this.mesh.setMatrixAt(o,r);t.add(this.mesh)}add(t,e,n,s){this.m.compose(this.p.set(t,e+.02,n),this.q.setFromAxisAngle(this.up,s),this.s),this.mesh.setMatrixAt(this.next,this.m),this.next=(this.next+1)%this.count,this.mesh.instanceMatrix.needsUpdate=!0}clear(){let t=new Ut().makeScale(0,0,0);for(let e=0;e<this.count;e++)this.mesh.setMatrixAt(e,t);this.mesh.instanceMatrix.needsUpdate=!0,this.next=0}},Cl=class{constructor(t,e=160){let n=new ae({color:16754784});n.color.multiplyScalar(6),this.mesh=new ln(new st(.05,.05,.35),n,e),this.mesh.instanceMatrix.setUsage(Os),this.mesh.frustumCulled=!1,this.parts=Array.from({length:e},()=>({p:new A,v:new A,life:1,max:1})),this.next=0,this.m=new Ut,this.q=new We,this.s=new A,this.fwd=new A(0,0,1),this.dir=new A,t.add(this.mesh)}emit(t,e,n,s,r,o=6){for(let a=0;a<o;a++){let c=this.parts[this.next++%this.parts.length];c.p.set(t,e+.5,n),c.v.set(s*.4+(Math.random()-.5)*8,2+Math.random()*5,r*.4+(Math.random()-.5)*8),c.life=0,c.max=.3+Math.random()*.4}}update(t){this.parts.forEach((e,n)=>{if(e.life+=t,e.life<e.max){e.v.y-=18*t,e.p.addScaledVector(e.v,t),this.q.setFromUnitVectors(this.fwd,this.dir.copy(e.v).normalize());let r=1-e.life/e.max;this.m.compose(e.p,this.q,this.s.set(r,r,r))}else this.m.makeScale(0,0,0);this.mesh.setMatrixAt(n,this.m)}),this.mesh.instanceMatrix.needsUpdate=!0}};function $0(i,t,e){let n=new Le({side:sn,depthWrite:!1,fog:!1,uniforms:{},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`varying vec3 vDir;
      void main(){
        float h = vDir.y;
        vec3 top = vec3(0.008, 0.006, 0.025);
        vec3 mid = vec3(0.045, 0.02, 0.09);
        vec3 glow = vec3(0.35, 0.08, 0.28);   // \u0437\u0430\u0441\u0432\u0435\u0442\u043A\u0430 \u0433\u043E\u0440\u043E\u0434\u0430 \u0443 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430
        vec3 c = mix(mid, top, smoothstep(0.0, 0.55, h));
        c = mix(c, glow, pow(1.0 - clamp(h, 0.0, 1.0), 10.0) * 0.8);
        c += vec3(0.0, 0.10, 0.14) * pow(1.0 - abs(h), 24.0) * 0.6;
        gl_FragColor = vec4(c, 1.0);
      }`}),s=new Dt(new Bi(4500,32,16),n);s.renderOrder=-10,s.frustumCulled=!1,i.add(s);let r=900,o=new Float32Array(r*3);for(let E=0;E<r;E++){let _=new A().setFromSphericalCoords(4200,Math.random()*Math.PI*.42,Math.random()*Math.PI*2);o.set([_.x,_.y,_.z],E*3)}let a=new he;a.setAttribute("position",new le(o,3));let c=new Ns(a,new Ds({color:13161727,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.7,depthWrite:!1}));c.frustumCulled=!1,s.add(c);let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),u=h.createRadialGradient(64,64,20,64,64,64);u.addColorStop(0,"rgba(235,240,255,1)"),u.addColorStop(.42,"rgba(220,230,255,1)"),u.addColorStop(.47,"rgba(160,170,255,0.25)"),u.addColorStop(1,"rgba(120,120,255,0)"),h.fillStyle=u,h.fillRect(0,0,128,128);let f=new Ne(l);f.colorSpace=te;let d=new zn(new Cn({map:f,fog:!1,depthWrite:!1}));d.material.color.setScalar(1.6),d.scale.setScalar(380),d.position.setFromSphericalCoords(4e3,un.degToRad(62),un.degToRad(35)),s.add(d),s.position.set(t,0,e);let g=document.createElement("canvas");g.width=g.height=128;let x=g.getContext("2d");for(let E=0;E<14;E++){let _=24+Math.random()*80,y=44+Math.random()*40,L=14+Math.random()*22,b=x.createRadialGradient(_,y,0,_,y,L);b.addColorStop(0,"rgba(255,255,255,0.5)"),b.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=b,x.fillRect(0,0,128,128)}let m=new Ne(g);m.colorSpace=te;let p=new Cn({map:m,transparent:!0,depthWrite:!1,fog:!1,color:3809109,opacity:.55});for(let E=0;E<26;E++){let _=new zn(p),y=Math.random()*Math.PI*2,L=600+Math.random()*1500;_.position.set(t+Math.cos(y)*L,300+Math.random()*250,e+Math.sin(y)*L);let b=450+Math.random()*500;_.scale.set(b,b*.4,1),i.add(_)}return s}var Il=class{constructor(t,e=5e3){let n=new Float32Array(e*6);for(let o=0;o<e;o++){let a=Math.random()*90-45,c=Math.random()*40,l=Math.random()*90-45;n.set([a,c,l,a,c,l],o*6)}let s=new Float32Array(e*2);for(let o=0;o<e;o++)s.set([0,1],o*2);let r=new he;r.setAttribute("position",new le(n,3)),r.setAttribute("aTail",new le(s,1)),this.mat=new Le({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCam:{value:new A},uWind:{value:new nt(3,1)}},vertexShader:`
        attribute float aTail; uniform float uTime; uniform vec3 uCam; uniform vec2 uWind; varying float vA;
        void main(){
          vec3 p = position;
          float y = mod(p.y - uTime * 26.0, 40.0);
          vec3 w = vec3(p.x + uWind.x * (40.0 - y) * 0.06, y - 12.0, p.z + uWind.y * (40.0 - y) * 0.06);
          // \u0448\u0442\u0440\u0438\u0445 \u0434\u0435\u0440\u0436\u0438\u0442\u0441\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u043A\u0430\u043C\u0435\u0440\u044B
          w.x = mod(w.x - uCam.x + 45.0, 90.0) - 45.0 + uCam.x;
          w.z = mod(w.z - uCam.z + 45.0, 90.0) - 45.0 + uCam.z;
          w.y += uCam.y;
          w += aTail * vec3(uWind.x * 0.03, 0.75, uWind.y * 0.03);
          vA = aTail;
          vec4 mv = viewMatrix * vec4(w, 1.0);
          vA *= smoothstep(60.0, 8.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(0.62, 0.7, 0.95, 0.32 * vA); }"}),this.mesh=new Vr(r,this.mat),this.mesh.frustumCulled=!1,t.add(this.mesh)}update(t,e){this.mat.uniforms.uTime.value+=t,this.mat.uniforms.uCam.value.copy(e.position)}},oo=class{constructor(t,e=320){this.count=e,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.col=new Float32Array(e*3),this.life=new Float32Array(e).fill(1),this.max=new Float32Array(e).fill(1),this.next=0;let n=new he;n.setAttribute("position",new le(this.pos,3).setUsage(Os)),n.setAttribute("aSize",new le(this.size,1).setUsage(Os)),n.setAttribute("aAlpha",new le(this.alpha,1).setUsage(Os)),n.setAttribute("aColor",new le(this.col,3).setUsage(Os)),this.geo=n;let s=new Le({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:600}},vertexShader:`
        attribute float aSize; attribute float aAlpha; attribute vec3 aColor; uniform float uScale;
        varying float vA; varying vec3 vC;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uScale / max(1.0, -mv.z);
          vA = aAlpha; vC = aColor;
        }`,fragmentShader:`
        varying float vA; varying vec3 vC;
        void main(){
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = smoothstep(1.0, 0.0, d);
          gl_FragColor = vec4(vC, a * a * vA);
        }`});this.mat=s,this.points=new Ns(n,s),this.points.frustumCulled=!1,t.add(this.points),this._c=new ut}setViewport(t){this.mat.uniforms.uScale.value=t*.9}emit(t,e,n,s,r,o=12170440){let a=this.next++%this.count;this.pos.set([t,e+.3,n],a*3),this.vel.set([s*.15+(Math.random()-.5)*2,.8+Math.random()*1.2,r*.15+(Math.random()-.5)*2],a*3),this._c.set(o),this.col.set([this._c.r,this._c.g,this._c.b],a*3),this.life[a]=0,this.max[a]=1.1+Math.random()*.7}clear(){this.life.fill(1),this.max.fill(1),this.alpha.fill(0),this.geo.attributes.aAlpha.needsUpdate=!0}update(t){for(let n=0;n<this.count;n++){if(this.life[n]>=this.max[n]){this.alpha[n]=0;continue}this.life[n]+=t;let s=Math.min(1,this.life[n]/this.max[n]),r=Math.pow(.97,t*60);for(let o=0;o<3;o++)this.pos[n*3+o]+=this.vel[n*3+o]*t,this.vel[n*3+o]*=r;this.size[n]=1.2+s*4.5,this.alpha[n]=.3*(1-s)}let e=this.geo.attributes;e.position.needsUpdate=e.aSize.needsUpdate=e.aAlpha.needsUpdate=e.aColor.needsUpdate=!0}};var pd=1/120,md=150,K0=180,$s=(i,t,e)=>Math.max(t,Math.min(e,i)),J0=i=>Math.atan2(Math.sin(i),Math.cos(i)),ao=i=>document.getElementById(i),Pl=class{constructor({scene:t,track:e,hud:n,engine:s,smoke:r,skids:o,onHit:a,onRestart:c}){Object.assign(this,{scene:t,track:e,hud:n,engine:s,smoke:r,skids:o,onHit:a,onRestart:c}),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el={box:ao("chaseHud"),role:ao("chRole"),time:ao("chTime"),dist:ao("chDist"),meter:ao("chMeter"),meterBox:ao("chMeterBox")}}start(t,e,n){this.stop();let{track:s}=this;Object.assign(this,{role:t,active:!0,state:"go",t:0,meter:0,result:null,stuck:0,rev:0,side:0,blockT:0,slowT:0,endT:0,timeScale:1,cine:null,lockPlayer:!1,acc:0,smokeAcc:0,skidAcc:0,weave:Math.random()*10,mistakeT:void 0,impact:0,hitCd:0,lastInp:{},lowT:0,shown:!1,hinted:!1});let r=s.N,o=e.proj?e.proj.i:s.project(e.pos.x,e.pos.z).i,a=t==="runner"?-Math.round(75/s.seg):Math.round(45/s.seg),c=((o+a)%r+r)%r,l=s.tan[c];this.phys=new io,this.phys.reset(s.at(c,t==="runner"?3.5:-3.5,0),Math.atan2(l.x,l.z)),this.phys.proj=s.project(this.phys.pos.x,this.phys.pos.z);let h=["black","white","red","blue","green","frozen"];this.car=Ys(t==="runner"?"#2a5bff":"#ff2a4d",n,{plate:ca(),flag:"wave",paint:h[Math.floor(Math.random()*h.length)]}),this.car.group.add(bl(t==="runner"?"\u041F\u041E\u041B\u0418\u0426\u0418\u042F":"\u0411\u0415\u0413\u041B\u0415\u0426",t==="runner"?"#2a5bff":"#ff2a4d")),this.scene.add(this.car.group),this.place();let u=this.el;u.box.classList.remove("hidden"),u.box.classList.toggle("cop",t==="cop"),u.role.textContent=t==="runner"?"\u0412\u042B \u0423\u0411\u0415\u0413\u0410\u0415\u0422\u0415":"\u0412\u042B \u041F\u041E\u041B\u0418\u0426\u0418\u042F",u.meterBox.classList.toggle("hidden",t!=="cop"),this.hud.center(t==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430 \u0445\u0432\u043E\u0441\u0442\u0435! \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C ${Math.round(md/60*10)/10} \u043C\u0438\u043D \u2014 \u043D\u0435 \u0434\u0430\u0439\u0442\u0435 \u0441\u0435\u0431\u044F \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C`:"\u0414\u043E\u0433\u043E\u043D\u0438\u0442\u0435 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C \u0440\u044F\u0434\u043E\u043C, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",5e3)}startOnline(t,e,n){this.stop(),Object.assign(this,{role:t,online:!0,active:!0,state:"go",t:0,meter:0,result:null,timeScale:1,cine:null,lockPlayer:!1,shown:!1,hinted:!1,endT:0,slowT:0,startAt:e,limit:n/1e3,oppPos:new A,caughtCd:0});let s=this.el;s.box.classList.remove("hidden"),s.box.classList.toggle("cop",t==="cop"),s.role.textContent=t==="runner"?"\u0412\u042B \u0423\u0411\u0415\u0413\u0410\u0415\u0422\u0415":"\u0412\u042B \u041F\u041E\u041B\u0418\u0426\u0418\u042F",s.meterBox.classList.remove("hidden"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0441\u0442\u0430\u0440\u0442\u0443\u0435\u0442 \u043F\u043E\u0437\u0430\u0434\u0438 \u0432\u0430\u0441. \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C ${Math.round(this.limit/60*10)/10} \u043C\u0438\u043D \u0438 \u043D\u0435 \u0434\u0430\u0439\u0442\u0435 \u043F\u0440\u0438\u0436\u0430\u0442\u044C \u0441\u0435\u0431\u044F!`:"\u0414\u043E\u0433\u043E\u043D\u0438\u0442\u0435 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",6e3)}updateOnline(t,e){let n=t*this.timeScale,s=this.now();this.state==="go"&&s>=this.startAt&&(this.state="run",this.hud.center(this.role==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small")),this.state!=="done"&&(this.t=Math.max(0,(s-this.startAt)/1e3));let r=this.getOpp?this.getOpp():null,o=1/0;if(r&&(this.oppPos.set(r.x,r.y,r.z),o=Math.hypot(e.pos.x-r.x,e.pos.z-r.z)),this.state==="run")if(this.role==="runner"){let a=Math.hypot(e.vx,e.vz);o<10?this.meter=Math.min(1,this.meter+n/(a<10?1.4:3)):this.meter=Math.max(0,this.meter-n/4),this.caughtCd-=n,this.meter>=1&&this.caughtCd<=0&&(this.caughtCd=1,this.onCaught())}else this.meter=r&&r.m||0;this.engine.siren(this.role==="cop"?.45:r&&this.state!=="done"?$s(1.1-o/260,.12,1):0),this.state==="done"&&this.finishLogic(t,n,e,o),this.updateHud(o)}endOnline(t){!this.online||this.state==="done"||(this.state="done",this.result=t,this.lockPlayer=!0,this.endT=0,this.shown=!1,t==="caught"||t==="arrested"?(this.slowT=0,this.cine={a:Math.random()*Math.PI*2,pos:new A},this.engine.slowmo(!0)):(this.slowT=99,this.hud.center(t==="escaped"?"\u0412\u042B \u0423\u0428\u041B\u0418 \u041E\u0422 \u041F\u041E\u0413\u041E\u041D\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small")))}stop(){this.online=!1,this.car&&(this.scene.remove(this.car.group),so(this.car.group,this.car),this.car=null),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el.box.classList.add("hidden"),this.engine.siren(0),this.engine.slowmo(!1)}gapAlong(t,e){let n=this.track.length,s=(t.proj.i-e.proj.i)*this.track.seg;return s-=Math.round(s/n)*n,s}aim(t,e,n){let s=this.phys,r=this.track,o=r.N,a=s.proj,c=Math.max(0,s.fwd),l=Math.round((7+c*.42)/r.seg),h=r.at((a.i+l)%o,$s(t,-6.2,6.2)),u=J0(Math.atan2(h.x-s.pos.x,h.z-s.pos.z)-s.yaw),f=0,d=Math.round((18+c*1.7)/r.seg);for(let m=0;m<d;m+=3)f=Math.max(f,Math.abs(r.curv[(a.i+m)%o]));let g=Math.min(85,2.3/(f+.0186)*.86*e),x={steer:$s(u*2.6,-1,1)};return Math.abs(u)>1.6&&c>8?x.down=!0:c<g?x.up=!0:c>g+2.5&&(x.down=!0),x.nitro=n&&x.up&&Math.abs(u)<.25,this.ang=u,x}update(t,e){if(!this.active)return;if(this.online)return this.updateOnline(t,e);let n=t*this.timeScale,s=this.phys;if(this.t+=n,this.hitCd-=n,!e.proj)return;let r=Math.hypot(e.pos.x-s.pos.x,e.pos.z-s.pos.z),o=Math.hypot(e.vx,e.vz),a;this.role==="runner"?a=this.copBrain(n,e,r,o):a=this.runnerBrain(n,e,r);let c=["pursue","overtake","flee"].includes(this.state);c&&Math.abs(s.fwd)<2&&a.up?this.stuck+=n:this.rev<=0&&(this.stuck=0),this.stuck>1.2&&this.rev<=0&&(this.rev=1.1),this.rev>0&&(this.rev-=n,a={down:!0,steer:-Math.sign(this.ang||1)},this.rev<=0&&(this.stuck=0)),this.lowT=c&&Math.abs(s.fwd)<3?this.lowT+n:0,this.lowT>6&&r>90&&!this.inView(e)&&(this.respawnBot(),this.lowT=0),this.acc+=n;let l=0;for(;this.acc>=pd&&l<30;)s.update(pd,a,this.track),this.acc-=pd,l++;l===30&&(this.acc=0),this.lastInp=a,this.collide(e),this.place(n,a),this.effects(n,a);let h=this.role==="runner"?this.state!=="done"||this.result==="caught":!0;this.engine.siren(this.role==="cop"?.45:h?$s(1.1-r/260,.12,1):0),this.finishLogic(t,n,e,r),this.updateHud(r)}copBrain(t,e,n,s){let r=this.phys,o=this.gapAlong(e,r);switch(this.state){case"go":return this.t>2.5&&(this.state="pursue",this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0435\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435!",2e3)),{handbrake:!0};case"pursue":{let a=this.aim(e.proj.off*.8,1.04,o>30);return o>30&&(r.nitro=1),o<22&&o>-6&&(this.state="overtake",this.side=e.proj.off>0?-1:1),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"overtake":{r.nitro=Math.max(r.nitro,.5);let a=this.aim(e.proj.off+this.side*4.6,1.12,!0);return o<-9&&r.fwd>12&&(this.state="block",this.blockT=0,this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0434\u043E\u0440\u043E\u0433\u0443!",1600)),o>50&&(this.state="pursue"),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"block":{this.blockT+=t;let a=r.proj.t,c=Math.abs(J0(r.yaw-Math.atan2(a.x,a.z))),l;return this.blockT<1.1&&c<1.25?l={handbrake:!0,steer:this.side,up:this.blockT<.2}:l={down:!0,handbrake:!0,steer:0},n<8&&s<9&&this.arrest(),this.blockT>2&&n<22&&s<2.5&&this.arrest(),(o>14&&this.blockT>1.2||this.blockT>8)&&(this.state="pursue",this.hud.message("\u0423\u0448\u043B\u0438 \u043E\u0442 \u043A\u043E\u0440\u0434\u043E\u043D\u0430! \u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0440\u0430\u0437\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F",1600)),l}default:return{down:!0,handbrake:!0}}}nearArrest(t,e,n){e<7&&n<6?this.meter+=t/1.2:this.meter=Math.max(0,this.meter-t),this.meter>=1&&this.arrest()}runnerBrain(t,e,n){let s=this.phys,r=this.gapAlong(s,e);if(this.state==="go"&&(this.state="flee"),this.state!=="flee")return{down:!0,handbrake:Math.abs(s.fwd)>3};let o=r>150?.68:r>90?.8:r>30?.9:.86;this.mistakeT=(this.mistakeT??12+Math.random()*10)-t,this.mistakeT<0&&(o*=.45,this.mistakeT<-1.3&&(this.mistakeT=12+Math.random()*12));let a=Math.sin(this.t*.33+this.weave)*4.2,c=this.aim(a,o,r<45);return n<11?this.meter+=t/2.6:this.meter=Math.max(0,this.meter-t/6),this.meter>=1&&this.arrest(),c}inView(t){let e=this.phys,n=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z,r=Math.hypot(n,s)||1;return(n*Math.sin(t.yaw)+s*Math.cos(t.yaw))/r>.34&&r<220}respawnBot(){let t=this.phys,e=this.track,n=t.proj.i,s=e.tan[n];t.reset(e.at(n,0,0),Math.atan2(s.x,s.z)),t.proj=e.project(t.pos.x,t.pos.z),this.stuck=0,this.rev=0}collide(t){let e=this.phys,n=1.05,s=n*2,r=[Math.sin(t.yaw),Math.cos(t.yaw)],o=[Math.sin(e.yaw),Math.cos(e.yaw)],a=0;for(let c of[1.3,-1.3])for(let l of[1.3,-1.3]){let h=t.pos.x+r[0]*c,u=t.pos.z+r[1]*c,f=e.pos.x+o[0]*l,d=e.pos.z+o[1]*l,g=h-f,x=u-d,m=g*g+x*x;if(m>=s*s||m<1e-6)continue;let p=Math.sqrt(m),E=g/p,_=x/p,y=(s-p)/2;t.pos.x+=E*y,t.pos.z+=_*y,e.pos.x-=E*y,e.pos.z-=_*y;let L=(t.vx-e.vx)*E+(t.vz-e.vz)*_;if(L<0){let b=-1.3*L/2;t.vx+=E*b,t.vz+=_*b,e.vx-=E*b,e.vz-=_*b,a=Math.max(a,-L)}}a>3&&this.hitCd<=0&&(this.hitCd=.35,this.onHit(a),this.state==="block"&&a>3&&this.arrest(),this.role==="cop"&&this.state==="flee"&&(this.meter+=Math.min(.35,a/25)))}place(t=0,e={}){let n=this.phys,s=this.car;s.group.position.copy(n.pos),s.group.rotation.set(n.pitch,n.yaw,0,"YXZ");let r=$s(n.lat*.012+n.steer*Math.abs(n.fwd)*.0018,-.09,.09);s.body.rotation.z+=(r-s.body.rotation.z)*Math.min(1,t*6),ro(s,t,n.fwd,n.steer*.45,n.boosting,n.braking||e.handbrake&&Math.abs(n.fwd)<2)}effects(t,e){let n=this.phys;if(!(n.drifting||e.handbrake&&Math.abs(n.fwd)>6)){this.smokeAcc=0,this.skidAcc=0;return}let r=Math.sin(n.yaw),o=Math.cos(n.yaw),a=Math.cos(n.yaw),c=-Math.sin(n.yaw);for(this.smokeAcc+=t*30;this.smokeAcc>=1;){this.smokeAcc-=1;for(let h of[-1,1])this.smoke.emit(n.pos.x-r*1.4+a*h*.9,n.pos.y,n.pos.z-o*1.4+c*h*.9,n.vx,n.vz)}this.skidAcc+=Math.hypot(n.vx,n.vz)*t;let l=Math.atan2(n.vx,n.vz);for(;this.skidAcc>=.5;){this.skidAcc-=.5;for(let h of[-1,1])this.skids.add(n.pos.x-r*1.45+a*h*.8,n.pos.y,n.pos.z-o*1.45+c*h*.8,l)}}arrest(){this.state!=="done"&&(this.state="done",this.result=this.role==="runner"?"caught":"arrested",this.slowT=0,this.endT=0,this.lockPlayer=!0,this.cine={a:Math.random()*Math.PI*2,pos:new A},this.engine.slowmo(!0))}finishLogic(t,e,n,s){if(this.state!=="done"){let r=this.role==="runner"?md:K0;this.t>=r&&(this.state="done",this.result=this.role==="runner"?"escaped":"lost",this.lockPlayer=!0,this.endT=0,this.slowT=99,this.hud.center(this.role==="runner"?"\u0412\u042B \u0423\u0428\u041B\u0418 \u041E\u0422 \u041F\u041E\u0413\u041E\u041D\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small"));return}if(this.cine){this.slowT+=t;let r=this.online?this.oppPos:this.phys.pos,o=this.cine.pos.copy(n.pos).add(r).multiplyScalar(.5);o.y=Math.max(n.pos.y,r.y),this.cine.a+=t*.55,this.cine.r=$s(Number.isFinite(s)?s*.6+7:18,8,18);let a=this.slowT<2.4?.18:1;this.timeScale+=(a-this.timeScale)*Math.min(1,t*6),this.slowT>=2.4&&!this.shown&&(this.shown=!0,this.engine.slowmo(!1),this.hud.center(this.result==="caught"?"\u0412\u0410\u0421 \u041F\u041E\u0419\u041C\u0410\u041B\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0417\u0410\u0414\u0415\u0420\u0416\u0410\u041D!",0,this.result==="caught"?"warn big":"small")),this.slowT>4.5&&(this.cine=null)}this.endT+=t,this.endT>2.5&&!this.hinted&&(this.hinted=!0,this.hud.message(this.online?"\u0421\u043A\u043E\u0440\u043E \u0441\u043D\u043E\u0432\u0430 \u043B\u043E\u0431\u0431\u0438 \u2014 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0413\u043E\u0442\u043E\u0432\xBB \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0439 \u043F\u043E\u0433\u043E\u043D\u0438":"Enter \u2014 \u0435\u0449\u0451 \u0440\u0430\u0437, Esc \u2014 \u0432 \u043C\u0435\u043D\u044E",6e3)),this.endT>8&&!this.online&&this.restart()}restart(){this.shown=!1,this.hinted=!1,this.hud.center(""),this.onRestart()}updateHud(t){let e=this.el,n=this.online?this.limit:this.role==="runner"?md:K0,s=Math.max(0,n-this.t),r=Math.floor(s/60),o=Math.floor(s%60);e.time.textContent=`${r}:${String(o).padStart(2,"0")}`;let a=this.role==="runner"?"\u041F\u041E\u041B\u0418\u0426\u0418\u042F":"\u0411\u0415\u0413\u041B\u0415\u0426";e.dist.textContent=Number.isFinite(t)?`${a}: ${Math.round(t)} \u043C`:`${a}: \u2014`,e.dist.classList.toggle("near",t<40),(this.role==="cop"||this.online)&&(e.meter.style.width=`${Math.round($s(this.meter,0,1)*100)}%`)}mapDot(){return!this.active||this.online?null:{x:this.phys.pos.x,z:this.phys.pos.z,color:this.role==="runner"?"#2a5bff":"#ff2a4d",name:this.role==="runner"?"\u041F\u041E\u041B\u0418\u0426\u0418\u042F":"\u0411\u0415\u0413\u041B\u0415\u0426"}}};var ds={pipeStep:12,supportEvery:3,propSpacing:64,gantrySpacing:190,gantryHeight:11.5,steamParticles:260,steamRange:230,signAhead:62},gi=(i,t)=>i+Math.random()*(t-i),tg=i=>i[Math.floor(Math.random()*i.length)],j0=new A(0,1,0);function pa(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ne(s);return r.colorSpace=te,r.anisotropy=8,n&&(r.wrapS=r.wrapT=an),r}function gd(i,t,e,n,s,r){for(let o=0;o<n;o++)i.fillStyle=tg(s),i.globalAlpha=Math.random()*.5,i.beginPath(),i.ellipse(Math.random()*t,Math.random()*e,Math.random()*r+1,Math.random()*r*.6+1,Math.random()*3,0,Math.PI*2),i.fill();i.globalAlpha=1}function Q0(i,t,e,n){return new Le({fog:!0,uniforms:{...fi.clone(gt.fog),uColor:{value:new ut(i)},uAxis:{value:e},uLen:{value:n},uTime:t},vertexShader:`
      uniform vec2 uAxis; varying float vU;
      #include <fog_pars_vertex>
      void main(){
        vU = dot(uv, uAxis);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uTime, uLen; varying float vU;
      #include <fog_pars_fragment>
      void main(){
        float p = fract(vU * uLen - uTime * 0.85);
        float pulse = smoothstep(0.0, 0.06, p) * smoothstep(0.3, 0.06, p);
        gl_FragColor = vec4(uColor * (0.28 + 2.4 * pulse), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})}var xd=class extends oo{puff(t,e,n,s,r,o=1){let a=this.next++%this.count;this.pos.set([t,e,n],a*3),this.vel.set([s*2.5+gi(-.4,.4),(2.4+Math.random()*1.6)*o,r*2.5+gi(-.4,.4)],a*3),this.col.set([.78,.8,.84],a*3),this.life[a]=0,this.max[a]=2.2+Math.random()*1.4}},Ll=class{constructor(t,e){this.track=t,this.scene=e,this.time={value:0},this.objects=[],this.disposables=[],this.pumps=[],this.beacons=[],this.vents=[],this.geos={},this.makeMaterials();for(let n of Ef)this.buildZone(n);this.buildWarningSigns(),this.flush(),this.steam=new xd(e,ds.steamParticles),this.steam.mat.uniforms.uScale.value=520}makeMaterials(){let t=pa(256,128,(o,a,c)=>{o.fillStyle="#4b4f52",o.fillRect(0,0,a,c),gd(o,a,c,260,["#6b3a22","#4a2a1a","#7a4a2a","#2c2e30","#5d6164"],14),o.fillStyle="rgba(0,0,0,.45)";for(let l=0;l<a;l+=64)o.fillRect(l,0,3,c);o.fillStyle="rgba(255,255,255,.06)",o.fillRect(0,c*.18,a,c*.12)}),e=pa(256,256,(o,a,c)=>{o.fillStyle="#5a5a58",o.fillRect(0,0,a,c),gd(o,a,c,500,["#4a4a48","#6a6a66","#3a3a38","#5e554c"],6),o.fillStyle="rgba(0,0,0,.35)",o.fillRect(0,c-10,a,10)}),n=pa(256,64,(o,a,c)=>{for(let l=0;l<a;l++){let h=150+Math.sin(l/a*Math.PI*2*24)*70;o.fillStyle=`rgb(${h},${h},${h})`,o.fillRect(l,0,1,c)}gd(o,a,c,80,["#3a2a20","#6b4a33","#222"],8)}),s=pa(128,32,(o,a,c)=>{o.fillStyle="#111",o.fillRect(0,0,a,c),o.fillStyle="#f2c200";for(let l=-c;l<a;l+=32)o.beginPath(),o.moveTo(l,c),o.lineTo(l+16,c),o.lineTo(l+16+c,0),o.lineTo(l+c,0),o.fill()}),r=o=>{let a=new At(o);return this.disposables.push(a),a};this.mats={pipe:r({...Fs("rusty_metal_02",1,2),roughness:1,metalness:.55,envMapIntensity:1.1}),steel:r({color:2764082,roughness:.45,metalness:.85,envMapIntensity:1.2}),concrete:r({color:10132120,...Fs("concrete_wall_003",1,1),roughness:1,metalness:0}),paint:r({color:14198062,roughness:.55,metalness:.25,emissive:2760198}),tank:r({color:12896460,...Fs("rusty_metal_02",2,1),roughness:1,metalness:.4,emissive:789776}),crane:r({color:2842526,roughness:.5,metalness:.6}),warn:r({map:s,roughness:.5,metalness:.2}),warnBeam:r({map:(()=>{let o=s.clone();return o.repeat.set(14,1),o.needsUpdate=!0,this.disposables.push(o),o})(),roughness:.5,metalness:.2}),lamp:new ae({color:new ut(16773590).multiplyScalar(3)}),container:r({map:n,roughness:.6,metalness:.5})},this.pulseCyan=Q0(58879,this.time,new nt(1,0),1),this.pulseOrange=Q0(16742938,this.time,new nt(0,1),3),this.disposables.push(t,e,n,s,this.mats.lamp,this.pulseCyan,this.pulseOrange),this.beaconTex=bf(64),this.disposables.push(this.beaconTex)}add(t,e){var n;((n=this.geos)[t]||(n[t]=[])).push(e.index?e.toNonIndexed():e)}box(t,e,n,s,r,o=0,a=0){let c=new st(e,n,s),l=new Ut().makeRotationFromEuler(new Hn(a,o,0,"YXZ"));l.setPosition(r),c.applyMatrix4(l),this.add(t,c)}beam(t,e,n,s){let r=e.distanceTo(n),o=new st(s,s,r),a=new we;a.position.copy(e).add(n).multiplyScalar(.5),a.lookAt(n),a.updateMatrix(),o.applyMatrix4(a.matrix),this.add(t,o)}cyl(t,e,n,s,r,o=16){let a=new Me(e,n,s,o);a.translate(r.x,r.y+s/2,r.z),this.add(t,a)}flush(){for(let[t,e]of Object.entries(this.geos)){if(!e.length)continue;let n=t==="pulseCyan"?this.pulseCyan:t==="pulseOrange"?this.pulseOrange:this.mats[t],s=pi(e);e.forEach(a=>a.dispose());let r=new Dt(s,n),o=n.isShaderMaterial||n.isMeshBasicMaterial;r.castShadow=!o,r.receiveShadow=!o,this.scene.add(r),this.objects.push(r),this.disposables.push(s)}this.geos={}}ground(t,e){return this.track.terrainInfo(t,e).h}pose(t,e){let n=this.track.at(t,e);n.y=this.ground(n.x,n.z);let s=this.track.tan[t];return{p:n,yaw:Math.atan2(s.x,s.z),t:s,s:this.track.side[t]}}range(t){let e=this.track.N;return[Math.floor(t.from*e),Math.floor(t.to*e)]}buildZone(t){let[e,n]=this.range(t);if(t.kind==="industry"){for(let s of[-1,1])this.pipeline(e,n,s);this.industryProps(e,n),this.gantries(e,n)}else t.kind==="dock"&&(this.pipeline(e,n,-1,!0),this.dock(e,n))}pipeline(t,e,n,s=!1){let r=this.track,o=Math.max(2,Math.round(ds.pipeStep/r.seg)),a=[];for(let l=t;l<=e;l+=o)a.push(l%r.N);if(a.length<4)return;let c=s?[{off:4,h:2.3,r:.55,mat:"pipe"},{off:3.2,h:3.4,r:.13,mat:"pulseCyan"}]:[{off:4.2,h:2.7,r:.78,mat:"pipe",flange:!0},{off:6.2,h:2.2,r:.45,mat:"pipe",flange:!0},{off:4.6,h:4.6,r:.28,mat:"tank"},{off:3.2,h:3.9,r:.14,mat:"pulseCyan"}];for(let l of c){let h=a.map(x=>{let m=this.pose(x,n*($t+l.off));return m.p.setY(m.p.y+l.h)}),u=new Us(h),f=u.getLength(),d=new jo(u,a.length*4,l.r,l.r>.3?14:8,!1),g=d.attributes.uv;for(let x=0;x<g.count;x++)g.setX(x,l.mat==="pulseCyan"?g.getX(x)*(f/22):g.getX(x)*(f/8));if(this.add(l.mat,d),l.flange)for(let x=1;x<a.length-1;x++){let m=this.pose(a[x],n*($t+l.off)),p=new Oi(l.r+.05,.07,6,18),E=new Ut().makeRotationY(m.yaw);E.setPosition(m.p.x,m.p.y+l.h,m.p.z),p.applyMatrix4(E),this.add("steel",p)}}for(let l=0;l<a.length;l++){let h=this.pose(a[l],n*($t+4.8));if(l%ds.supportEvery===0){for(let f of s?[3,5]:[2.8,7]){let d=this.pose(a[l],n*($t+f));this.box("steel",.28,5,.28,d.p.clone().setY(d.p.y+2.5),d.yaw),this.box("concrete",.7,.3,.7,d.p.clone().setY(d.p.y+.15),d.yaw)}let u=s?2.2:4.4;for(let f of s?[1.72,3.2]:[1.82,4.25])this.box("steel",u,.22,.25,h.p.clone().setY(h.p.y+f).addScaledVector(h.s,n*(s?-.8:0)),h.yaw)}if(!s&&l%5===2){let u=this.pose(a[l],n*($t+4.2)),f=u.p.clone().setY(u.p.y+2.7+.78);this.cyl("steel",.12,.12,.9,f);let d=new Oi(.32,.04,6,16).rotateX(Math.PI/2);d.translate(f.x,f.y+.95,f.z),this.add("paint",d),this.vents.push({pos:f.clone().setY(f.y+1),next:gi(0,4),dx:-n*u.s.x*.3,dz:-n*u.s.z*.3,burst:!0})}}}industryProps(t,e){let n=this.track,s=Math.round(ds.propSpacing/n.seg),r=["pump","derrick","tanks","power","pump","station"],o=0;for(let a=t+Math.round(s/2);a<e-s/3;a+=s){let c=o%2?1:-1,l=r[o%r.length];o++;let h=this.pose(a%n.N,c*($t+17)),u=n.pts[a%n.N].y-.35;if(u-h.p.y>.3){let f=u-h.p.y;this.box("concrete",16,f+.4,18,h.p.clone().setY(h.p.y+(f+.4)/2-.4),h.yaw),h.p.y=u}this.floodlight(this.pose(a%n.N,c*($t+9)),h.p,l==="power"?16752736:16769712),l==="pump"?this.pumpjack(h,c):l==="derrick"?this.derrick(h):l==="tanks"?this.tanks(h,c):l==="power"?this.powerUnit(h):this.pumpStation(h,c)}}pumpjack(t,e){let n=new ee;n.position.copy(t.p),n.rotation.y=t.yaw;let s=this.mats,r=(c,l,h,u,f)=>{let d=new Dt(c,l);return d.position.set(h,u,f),d.castShadow=!0,d};n.add(r(new st(2.2,.45,9),s.concrete,0,.22,0));for(let c of[-.7,.7]){let l=r(new st(.22,4.6,.3),s.paint,c*.75,2.6,.4);l.rotation.z=c>0?.12:-.12,n.add(l)}let o=new ee;o.position.set(0,4.85,.4),o.add(r(new st(.4,.5,7.4),s.paint,0,0,.6)),o.add(r(new Me(1.35,1.35,.45,14,1,!1,-.55,1.1).rotateZ(Math.PI/2),s.paint,0,-.45,3.7)),o.add(r(new Me(.03,.03,4.2).translate(0,-2.3,0),s.steel,0,-.4,4.55)),n.add(o);let a=new ee;a.position.set(0,1.7,-2.9);for(let c of[-.55,.55])a.add(r(new st(.18,2.4,.7),s.steel,c,0,0));n.add(a),n.add(r(new st(1.3,1.2,1.4),s.steel,0,.9,-4)),n.add(r(new Me(.5,.5,1,12),s.steel,0,.7,4.55)),this.scene.add(n),this.objects.push(n),this.pumps.push({beam:o,crank:a,phase:Math.random()*6,speed:gi(.7,1)}),this.vents.push({pos:new A(t.p.x,t.p.y+1.4,t.p.z).addScaledVector(t.t,-4),next:gi(0,3),dx:0,dz:0,burst:!1,small:!0})}derrick(t){let r=t.p,o=(c,l,h)=>{let u=h/27,f=3.2+(.8-3.2)*u;return new A(r.x+c*f,r.y+h,r.z+l*f)},a=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[c,l]of a)this.beam("steel",o(c,l,0),o(c,l,27),.26);for(let c=0;c<6;c++){let l=c*27/6,h=(c+1)*27/6;for(let u=0;u<4;u++){let[f,d]=a[u],[g,x]=a[(u+1)%4];this.beam("steel",o(f,d,h),o(g,x,h),.14),this.beam("steel",o(f,d,l),o(g,x,h),.1)}}this.box("concrete",9,.8,9,r.clone().setY(r.y+.4),t.yaw),this.box("steel",4,2.6,3,r.clone().setY(r.y+2.1).addScaledVector(t.t,5),t.yaw),this.box("paint",2.4,.3,2.4,r.clone().setY(r.y+27*.62),t.yaw),this.addBeacon(r.clone().setY(r.y+27+.6),16719920,1.6),this.vents.push({pos:r.clone().setY(r.y+1.2),next:gi(0,3),dx:0,dz:0,burst:!1})}tanks(t,e){for(let n of[-1,1]){let s=t.p.clone().addScaledVector(t.t,n*6.5).addScaledVector(t.s,e*2),r=gi(3.8,4.6),o=gi(8,11);this.cyl("tank",r,r,o,s,28);let a=new os(r,1.4,28);a.translate(s.x,s.y+o+.7,s.z),this.add("tank",a);let c=new Oi(r+.4,.06,4,28).rotateX(Math.PI/2);c.translate(s.x,s.y+o+.9,s.z),this.add("warn",c),this.cyl("concrete",r+.5,r+.5,.4,s,28),this.addBeacon(s.clone().setY(s.y+o+1.6),16719920,.9)}}powerUnit(t){let e=t.p;this.box("concrete",12,.6,7,e.clone().setY(e.y+.3),t.yaw),this.box("steel",5,3.2,3.4,e.clone().setY(e.y+2.2).addScaledVector(t.t,-2.6),t.yaw);for(let n=0;n<3;n++){let s=e.clone().addScaledVector(t.t,1+n*2.4),r=new Me(.55,.7,5.5,18,1,!0);r.translate(s.x,s.y+.6+2.75,s.z),this.add("pulseOrange",r),this.cyl("steel",.85,.85,.5,s.clone().setY(s.y+.6)),this.cyl("steel",.45,.2,.7,s.clone().setY(s.y+6.1))}this.addBeacon(e.clone().setY(e.y+7.4).addScaledVector(t.t,3.4),16742938,1.1)}pumpStation(t,e){let n=t.p;this.box("concrete",9,5,11,n.clone().setY(n.y+2.5),t.yaw),this.box("steel",9.4,.35,11.4,n.clone().setY(n.y+5.15),t.yaw),this.box("lamp",.05,.4,6,n.clone().setY(n.y+4.2).addScaledVector(t.s,-e*4.55),t.yaw);let s=n.clone().addScaledVector(t.t,-3.5);this.cyl("tank",.7,.9,16,s),this.box("warn",1.9,.6,1.9,s.clone().setY(s.y+14.5),t.yaw);for(let r of[-1,1]){let o=n.clone().addScaledVector(t.t,6.5).addScaledVector(t.s,r*2);this.cyl("pipe",.35,.35,3.2,o),this.box("pipe",.6,.6,2.2,o.clone().setY(o.y+3).addScaledVector(t.t,-1),t.yaw)}this.vents.push({pos:s.clone().setY(s.y+16.2),next:0,dx:.1,dz:0,burst:!1,stack:!0}),this.addBeacon(s.clone().setY(s.y+16.6),16719920,1.2)}gantries(t,e){let n=this.track,s=Math.round(ds.gantrySpacing/n.seg),r=ds.gantryHeight;for(let o=t+Math.round(s*.4);o<e-s*.3;o+=s){let a=o%n.N;if(n.corner[a]>.4)continue;let c=this.pose(a,-($t+2.4)),l=this.pose(a,$t+2.4);for(let g of[c,l])this.box("steel",.9,r+1,.9,g.p.clone().setY(g.p.y+(r+1)/2),g.yaw),this.box("concrete",1.8,.6,1.8,g.p.clone().setY(g.p.y+.3),g.yaw);let h=c.p.y+r,u=l.p.y+r,f=c.p.clone().setY(h),d=l.p.clone().setY(u);this.beam("warnBeam",f,d,.9);for(let[g,x,m,p]of[[1,0,.55,"pipe"],[.9,1.3,.32,"tank"],[.75,-1.1,.14,"pulseCyan"]]){let E=f.clone().addScaledVector(c.t,x).setY(h+g),_=d.clone().addScaledVector(c.t,x).setY(u+g),y=new jo(new qo(E,_),4,m,10,!1);if(p==="pulseCyan"){let L=y.attributes.uv;for(let b=0;b<L.count;b++)L.setX(b,L.getX(b)*1.5)}this.add(p,y)}this.addBeacon(f.clone().setY(h+1.8),16719920,.8),this.addBeacon(d.clone().setY(u+1.8),16719920,.8)}}dock(t,e){let n=this.track,s=[9055006,1920649,3042106,12870173,7040883,5906219,2059115,12104356],r=[],o=Math.round(14/n.seg),a=Math.floor((e-t)/3),c=[1,2].map(f=>(t+a*f)%n.N).filter(f=>n.corner[f]<=.5);for(let f=t+6;f<e-6;f+=o){let d=f%n.N;if(!c.some(g=>Math.abs(g-d)*n.seg<12))for(let g of[-1,1])for(let x=0;x<4;x++){if(g<0&&x===0||Math.random()<.18)continue;let m=this.pose(d,g*($t+6.2+x*3)),p=Math.random()<.6,E=1+Math.floor(Math.random()*(x===0?2:4));for(let _=0;_<E;_++)r.push({q:m,long:p,lvl:_,col:tg(s),jitter:gi(-.06,.06)})}}let l=new st(2.44,2.59,12.19),h=new st(2.44,2.59,6.06);for(let[f,d]of[[l,!0],[h,!1]]){let g=r.filter(y=>y.long===d);if(!g.length)continue;let x=new ln(f,this.mats.container,g.length),m=new Ut,p=new We,E=new A(1,1,1),_=new ut;g.forEach((y,L)=>{let b=y.q.p.clone().setY(y.q.p.y+1.3+y.lvl*2.6);m.compose(b,p.setFromAxisAngle(j0,y.q.yaw+y.jitter),E),x.setMatrixAt(L,m),x.setColorAt(L,_.set(y.col))}),x.castShadow=x.receiveShadow=!0,this.scene.add(x),this.objects.push(x),this.disposables.push(f)}for(let f of c){let d=this.pose(f,$t+15),g=36,x=[];for(let m of[-7,7])for(let p of[-7.5,7.5]){let E=d.p.clone().addScaledVector(d.t,m).addScaledVector(d.s,p);this.box("crane",1.4,g,1.4,E.clone().setY(E.y+g/2),d.yaw),x.push(E)}for(let m of[-7,7]){let p=d.p.clone().addScaledVector(d.t,m).addScaledVector(d.s,-7.5).setY(d.p.y+g),E=d.p.clone().addScaledVector(d.t,m).addScaledVector(d.s,7.5).setY(d.p.y+g);this.beam("crane",p,E,1.6),this.beam("crane",p.clone().setY(d.p.y+9),E.clone().setY(d.p.y+9),1)}for(let m of[-2.5,2.5]){let p=d.p.clone().addScaledVector(d.t,m).addScaledVector(d.s,22).setY(d.p.y+g+2),E=d.p.clone().addScaledVector(d.t,m).addScaledVector(d.s,-(2*$t+30)).setY(d.p.y+g+2);this.beam("crane",p,E,1.1)}this.box("steel",6,4,7,d.p.clone().addScaledVector(d.s,3).setY(d.p.y+g+4.5),d.yaw+Math.PI/2),this.addBeacon(d.p.clone().addScaledVector(d.s,-(2*$t+30)).setY(d.p.y+g+3.2),16719920,1.4),this.addBeacon(d.p.clone().setY(d.p.y+g+7),16719920,1.4)}let u=Math.round(90/n.seg);for(let f=t+u/2;f<e;f+=u){let d=this.pose(Math.floor(f)%n.N,$t+19.5);this.cyl("steel",.35,.55,26,d.p,10),this.box("steel",4.2,.3,.6,d.p.clone().setY(d.p.y+26),d.yaw),this.box("lamp",3.8,1.2,.15,d.p.clone().setY(d.p.y+26.8).addScaledVector(d.s,-.35),d.yaw+Math.PI/2,.5)}}buildWarningSigns(){let t=this.track,e=t.N,n=o=>pa(256,96,(a,c,l)=>{a.fillStyle="#0a0a0a",a.fillRect(0,0,c,l),a.fillStyle="#ffd400";for(let h=0;h<3;h++){let u=40+h*70;a.beginPath(),o<0?(a.moveTo(u+34,14),a.lineTo(u,l/2),a.lineTo(u+34,l-14),a.lineTo(u+52,l-14),a.lineTo(u+18,l/2),a.lineTo(u+52,14)):(a.moveTo(u+18,14),a.lineTo(u+52,l/2),a.lineTo(u+18,l-14),a.lineTo(u,l-14),a.lineTo(u+34,l/2),a.lineTo(u,14)),a.fill()}a.strokeStyle="#ffd400",a.lineWidth=6,a.strokeRect(3,3,c-6,l-6)},!1),s={[-1]:[],1:[]};for(let o=1;o<e;o++){if(!(t.corner[o]>.6&&t.corner[o-1]<=.6))continue;let a=0;for(let u=0;u<30;u++)a+=t.curv[(o+u)%e];let c=a>0,l=(o-Math.round(ds.signAhead/t.seg)+e)%e,h=this.pose(l,(c?-1:1)*($t+2.6));s[c?-1:1].push(h)}let r=new Ae(3.4,1.28);for(let o of[-1,1]){let a=s[o];if(!a.length)continue;let c=n(o),l=new ae({map:c,side:Pe,toneMapped:!0});l.color.setScalar(1.25);let h=new ln(r,l,a.length),u=new Ut,f=new We,d=new A(1,1,1);a.forEach((g,x)=>{u.compose(g.p.clone().setY(g.p.y+2.9),f.setFromAxisAngle(j0,g.yaw+Math.PI),d),h.setMatrixAt(x,u),this.box("steel",.14,2.3,.14,g.p.clone().setY(g.p.y+1.15),g.yaw)}),this.scene.add(h),this.objects.push(h),this.disposables.push(c,l)}this.disposables.push(r)}floodlight(t,e,n){let s=t.p.clone().setY(t.p.y+10);this.cyl("steel",.14,.2,10,t.p,8),this.box("lamp",1.4,.7,.2,s,Math.atan2(e.x-s.x,e.z-s.z),-.6),this.poolMat||(this.poolMat=new ae({map:this.beaconTex,transparent:!0,blending:on,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.poolGeo=new Ae(1,1).rotateX(-Math.PI/2),this.disposables.push(this.poolMat,this.poolGeo));let r=new Dt(this.poolGeo,this.poolMat.clone());r.material.color.set(n).multiplyScalar(.55),r.position.set(e.x,e.y+.06,e.z),r.scale.setScalar(26),this.scene.add(r),this.objects.push(r),this.disposables.push(r.material);let o=new zn(new Cn({map:this.beaconTex,color:new ut(n).multiplyScalar(1.6),blending:on,depthWrite:!1,transparent:!0}));o.position.copy(s),o.scale.setScalar(4),this.scene.add(o),this.objects.push(o),this.disposables.push(o.material)}addBeacon(t,e,n){let s=new Cn({map:this.beaconTex,color:new ut(e).multiplyScalar(2.5),blending:on,depthWrite:!1,transparent:!0}),r=new zn(s);r.position.copy(t),r.scale.setScalar(n*2.2),this.scene.add(r),this.objects.push(r),this.disposables.push(s),this.beacons.push({s:r,phase:Math.random()})}update(t,e){t=Math.min(t,.1),this.time.value+=t;let n=this.time.value;for(let o of this.pumps){let a=n*o.speed+o.phase;o.beam.rotation.x=Math.sin(a)*.22,o.crank.rotation.x=a}for(let o of this.beacons)o.s.visible=(n*.8+o.phase)%1<.45;let s=e.position,r=ds.steamRange**2;for(let o of this.vents)if(o.next-=t,!(o.next>0)){if((o.pos.x-s.x)**2+(o.pos.z-s.z)**2>r){o.next=1;continue}if(o.burst){for(let a=0;a<7;a++)this.steam.puff(o.pos.x,o.pos.y,o.pos.z,o.dx,o.dz,1.3);o.next=gi(2.5,6)}else this.steam.puff(o.pos.x,o.pos.y,o.pos.z,o.dx,o.dz,o.stack?1.4:.7),o.next=o.stack?.12:o.small?.9:.35}this.steam.update(t)}setViewport(t){this.steam.setViewport(t*.85)}dispose(){for(let t of this.objects)this.scene.remove(t);for(let t of this.disposables)t.dispose();this.scene.remove(this.steam.points),this.steam.geo.dispose(),this.steam.mat.dispose();for(let t of this.objects)t.isGroup&&t.traverse(e=>e.geometry&&e.geometry.dispose())}};var Hl=["#ff2bd6","#00e5ff","#fcee0a","#ff7a1a","#39ff88","#7a5cff","#ff2a4d","#f2f2f7"],et=i=>document.getElementById(i),nr=et("game"),xn=new bc({canvas:nr,antialias:!0,powerPreference:"high-performance"});xn.setPixelRatio(Math.min(devicePixelRatio,1.5));xn.setSize(innerWidth,innerHeight);xn.toneMapping=ea;xn.toneMappingExposure=1.05;xn.shadowMap.enabled=!0;xn.shadowMap.type=ju;var Ee=new Go;Ee.fog=new Sc(1510438,90,1300);Ee.background=new ut(328458);var ye=new Ve(70,innerWidth/innerHeight,.1,6e3),rg=new A().setFromSphericalCoords(1,un.degToRad(62),un.degToRad(35)),Jb=new zr(xn),Fd=new Go;Fd.background=new ut(459790);var xs=(i,t,e,n,s,r,o)=>{let a=new Dt(new Ae(r,o),new ae({color:new ut(i).multiplyScalar(t),side:Pe}));a.position.set(e,n,s),a.lookAt(0,0,0),Fd.add(a)};xs(Ue.pink,2.2,-30,6,10,14,5);xs(Ue.cyan,2.2,30,5,-12,16,5);xs(Ue.yellow,1.4,8,9,32,10,3);xs(16742938,1.2,-14,4,-30,12,4);xs(3811962,.8,0,40,0,80,80);xs(16774376,.9,0,3,36,40,6);xs(14674175,.7,0,3,-36,40,6);xs(1708080,.6,0,-20,0,80,80);Ee.environment=Jb.fromScene(Fd,.02).texture;Ee.environmentIntensity=1;Ee.add(new Vc(6970623,722450,.55));var Ei=new Yr(10335487,1.1);Ei.castShadow=!0;Ei.shadow.mapSize.set(2048,2048);Object.assign(Ei.shadow.camera,{left:-70,right:70,top:70,bottom:-70,near:1,far:500});Ei.shadow.bias=-4e-4;Ei.shadow.normalBias=.03;Ee.add(Ei,Ei.target);var Qs=new qr(16773340,320,110,.48,.5,1.2);Qs.position.set(0,.9,1.6);Qs.target.position.set(0,0,25);var Ad=new ui(16777215,4,4.5,1.8),Hd=new ui(16777215,55,16,1.3),og=new ui(11127039,70,13,1.5);og.position.set(0,3.4,5.5);var zl=new ui(16773602,0,16,1.3);Ee.add(zl);var kl=new ui(11127039,0,14,1.4);Ee.add(kl);Hd.position.set(0,4.5,-2.5);Ad.position.set(0,.35,0);var ys=new jc(xn,new Je(innerWidth,innerHeight,{type:In,samples:4}));ys.setPixelRatio(xn.getPixelRatio());ys.addPass(new Qc(Ee,ye));var jb=new Jr(new nt(innerWidth,innerHeight),.85,.5,.92);ys.addPass(jb);var co=new Kr({uniforms:{tDiffuse:{value:null},uSpeed:{value:0},uBoost:{value:0},uHit:{value:0},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uSpeed, uBoost, uHit, uTime; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5;
      float r = length(c);
      float edge = smoothstep(0.18, 0.75, r);
      // \u0440\u0430\u0434\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u0431\u043B\u044E\u0440 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438: \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u043A\u0440\u0430\u044F\u043C, \u0446\u0435\u043D\u0442\u0440 \u0434\u043E\u0440\u043E\u0433\u0438 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0447\u0451\u0442\u043A\u0438\u043C
      float blur = (uSpeed * uSpeed * 0.022 + uBoost * 0.025) * edge;
      vec3 col = vec3(0.0);
      for (int i = 0; i < 6; i++) col += texture2D(tDiffuse, vUv - c * blur * float(i) / 5.0).rgb;
      col /= 6.0;
      // \u0445\u0440\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0430\u0431\u0435\u0440\u0440\u0430\u0446\u0438\u044F: \u0441\u043B\u0430\u0431\u0430\u044F, \u0440\u0430\u0441\u0442\u0451\u0442 \u0441 \u043D\u0438\u0442\u0440\u043E \u0438 \u0443\u0434\u0430\u0440\u043E\u043C
      float ca = (0.0012 + uBoost * 0.004 + uHit * 0.008) * edge;
      col.r = mix(col.r, texture2D(tDiffuse, vUv + c * ca).r, 0.85);
      col.b = mix(col.b, texture2D(tDiffuse, vUv - c * ca).b, 0.85);
      // \u0446\u0432\u0435\u0442: \u0445\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u0442\u0435\u043D\u0438, \u0442\u0451\u043F\u043B\u044B\u0435 \u0441\u0432\u0435\u0442\u0430
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col * vec3(0.92, 0.95, 1.12), col * vec3(1.06, 1.0, 0.94), smoothstep(0.15, 0.8, l));
      // \u0432\u0438\u043D\u044C\u0435\u0442\u043A\u0430, \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u0438 \u0441 \u043D\u0438\u0442\u0440\u043E
      col *= 1.0 - smoothstep(0.45, 1.05, r) * (0.42 + uSpeed * 0.18 + uBoost * 0.2);
      // \u043C\u0435\u043B\u043A\u043E\u0435 \u0437\u0435\u0440\u043D\u043E
      col += (hash(vUv * 900.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = vec4(col, 1.0);
    }`});ys.addPass(co);ys.addPass(new tl);var tr=!0,ps=1;function zd(){Ei.castShadow=tr;let i=(tr?Math.min(devicePixelRatio,1.5):1)*ps;xn.setPixelRatio(i),ys.setPixelRatio(i),Id&&(Id.mesh.visible=tr),kd()}function kd(){xn.setSize(innerWidth,innerHeight),ys.setSize(innerWidth,innerHeight),ye.aspect=innerWidth/innerHeight,ye.updateProjectionMatrix(),Xi&&Xi.setViewport(innerHeight*xn.getPixelRatio()),typeof Rd<"u"&&Rd.setViewport(innerHeight*xn.getPixelRatio()),jt&&jt.resize()}addEventListener("resize",kd);var ve=new il;ve.build(Ee,xn);var Rd=new Ll(ve,Ee);$0(Ee,ve.cx,ve.cz);var jt=new wl;jt.initMap(ve);var Xi=new oo(Ee),wa=new Rl(Ee),Cd=new Cl(Ee),Id=new Il(Ee),ti=0,yd=0,ya=0,eg=!1,ho=0,ma=0,Dl=0,Nl=0,_a=[],ga=null,gn=null,_d=0;function Qb(){gn&&Ee.remove(gn.group),gn=Ys("#ffffff",Ta,{plate:Be.plate,flag:"none"}),gn.group.traverse(i=>{i.isMesh&&(i.castShadow=!1,i.material=i.material.clone(),i.material.transparent=!0,i.material.opacity=.3,i.material.depthWrite=!1)}),gn.group.visible=!1,Ee.add(gn.group)}function tS(i,t){let e=Nn&&!js&&bn>=1&&t>=xi;if(e&&(_d+=i,_d>=.05&&(_d=0,_a.push([t-Vl,X.pos.x,X.pos.y,X.pos.z,X.yaw,X.pitch]))),!gn||(gn.group.visible=!!(e&&ga),!gn.group.visible))return;let n=t-Vl,s=ga.findIndex(l=>l[0]>n);if(s<0){gn.group.visible=!1;return}let r=ga[s],o=ga[Math.max(0,s-1)],a=r[0]>o[0]?(n-o[0])/(r[0]-o[0]):0,c=r[4]-o[4];c=Math.atan2(Math.sin(c),Math.cos(c)),gn.group.position.set(o[1]+(r[1]-o[1])*a,o[2]+(r[2]-o[2])*a,o[3]+(r[3]-o[3])*a),gn.group.rotation.set(o[5]+(r[5]-o[5])*a,o[4]+c*a,0,"YXZ")}function eS(i){i>0&&i<=va&&_a.length>20&&(ga=_a,gn||Qb(),jt.message(`\u041B\u0443\u0447\u0448\u0438\u0439 \u043A\u0440\u0443\u0433 ${Zs(i)} \u2014 \u0442\u0435\u043F\u0435\u0440\u044C \u0441 \u0432\u0430\u043C\u0438 \u0435\u0434\u0435\u0442 \u043F\u0440\u0438\u0437\u0440\u0430\u043A`,2500)),_a=[]}var Dn=new Al,ze=new Sl,er="race",se=new Pl({scene:Ee,track:ve,hud:jt,engine:Dn,smoke:Xi,skids:wa,onHit:i=>{ei=Math.max(ei,Math.min(.9,i/20)),ho=Math.max(ho,Math.min(1,i/20)),Dn.burst(i/30)},onRestart:()=>ag()});se.onCaught=()=>ze.send({type:"caught"});se.now=()=>Vd();se.getOpp=()=>{let i=null,t=1/0;for(let[e,n]of Qe){let s=yi[e];if(!n.shown||!s||s===se.role||uo.has(e))continue;let r=Math.hypot(n.x-X.pos.x,n.z-X.pos.z);r<t&&(t=r,i={x:n.x,y:n.car.group.position.y,z:n.z,m:n.m||0})}return i};var vi="race",Ul="race",yi={},uo=new Set;function nS(){if(!yn||er==="race"||Nn||Xn!=="lobby")return;let i=ba.length<=1;i&&!se.active?ag():!i&&se.active&&!se.online&&(se.stop(),jt.center(""),jt.message("\u0414\u0440\u0443\u0433 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435! \u041E\u0431\u0430 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0413\u043E\u0442\u043E\u0432\xBB \u2014 \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F \u043F\u043E\u0433\u043E\u043D\u044F \u0434\u0440\u0443\u0433 \u0441 \u0434\u0440\u0443\u0433\u043E\u043C",6e3))}function ag(){let i=ve.gridPose(0);X.reset(i.pos,i.yaw),X.nitro=1,X.proj=ve.project(i.pos.x,i.pos.z),Ea=i.i,gs=i.yaw,wa.clear(),Xi.clear(),jt.center("");let t=["bmw-m3","bmw-m4","bmw-m8","bmw-m2"].filter(e=>e!==Ta);se.start(er,X,er==="runner"?"police-suv":t[Math.floor(Math.random()*t.length)])}var iS=i=>String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),ms=iS(new URLSearchParams(location.search).get("room"));ms.length<3&&(ms="MAIN");function cg(){let i=et("roomLine");if(ze.offline)return i.classList.add("hidden");i.replaceChildren(document.createTextNode(ms==="MAIN"?"\u041A\u043E\u043C\u043D\u0430\u0442\u0430: \u043E\u0431\u0449\u0430\u044F":`\u041A\u043E\u043C\u043D\u0430\u0442\u0430: ${ms}`));let t=document.createElement("button");t.type="button",t.className="ghost",t.textContent="\u0421\u0432\u043E\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430",t.title="\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0443\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438 \u0437\u0432\u0430\u0442\u044C \u0434\u0440\u0443\u0437\u0435\u0439 \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435",t.onclick=()=>{ms=Math.random().toString(36).slice(2,7).toUpperCase().replace(/[^A-Z0-9]/g,"X").padEnd(5,"7"),history.replaceState(null,"",`?room=${ms}`),cg()},i.append(t)}cg();var sS="https://online-car.onrender.com";async function rS(){let i=location.origin;if(/^(localhost|127\.0\.0\.1|\[::1\]|(\d+\.){3}\d+)$/.test(location.hostname))try{let t=await(await fetch("/api/lan")).json();t.public?i=t.public:/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)&&t.ips&&t.ips.length&&(i=`${location.protocol}//${t.ips[0]}:${location.port||t.port}`)}catch{}return`${i}/?room=${ms}`}zd();var yn=!1,fn=null,Gl=0,Js=3,Xn="lobby",lo="",si=localStorage.getItem("nr_color")||Hl[0];Hl.includes(si)||(si=Hl[0]);var Nn=!1,xi=0,bn=0,Ea=0,xa=!1,js=!1,Gd=0,Vl=0,va=1/0,ng=0,Pd=0,Fl=!1,ba=[],Wl=0,gs=0,ei=0,vd=0,Md=0,Ed=0,Vi="",Qe=new Map,X=new io,ii=null,Vd=()=>Date.now()+Gl,Ye={};addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(Ye[i.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!(i.repeat||!yn)&&(i.code==="Enter"&&se.active&&!se.online&&se.state==="done"&&se.restart(),i.code==="Escape"&&location.reload(),i.code==="KeyR"&&hg(),i.code==="KeyC"&&(Wl^=1),i.code==="KeyF"&&Kl(),i.code==="KeyM"&&jt.message(Dn.toggleMute()?"\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D":"\u0417\u0432\u0443\u043A \u0432\u043A\u043B\u044E\u0447\u0451\u043D",1500),i.code==="KeyQ"&&(tr=!tr,zd(),jt.message(tr?"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u0432\u044B\u0441\u043E\u043A\u0430\u044F":"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u043D\u0438\u0437\u043A\u0430\u044F (\u0431\u044B\u0441\u0442\u0440\u0435\u0435)",1500))))});addEventListener("keyup",i=>Ye[i.code]=!1);var Zl=()=>{for(let i in Ye)Ye[i]=!1;for(let i of Xl)i();for(let i of document.querySelectorAll("#touch b.on"))i.classList.remove("on")};addEventListener("blur",Zl);document.addEventListener("visibilitychange",()=>{Zl(),yg.getDelta()});var oS=()=>{let i={up:Ye.KeyW||Ye.ArrowUp,down:Ye.KeyS||Ye.ArrowDown,left:Ye.KeyA||Ye.ArrowLeft,right:Ye.KeyD||Ye.ArrowRight,handbrake:Ye.Space,nitro:Ye.KeyT||Ye.ShiftLeft||Ye.ShiftRight};return!i.left&&!i.right&&Dd!==0&&(i.steer=Dd),i},Xl=[],aS="ontouchstart"in window||navigator.maxTouchPoints>0,Sa=aS&&matchMedia("(pointer: coarse)").matches;{for(let t of document.querySelectorAll("#touch b")){let e=t.dataset.k,n=new Set,s=o=>{o.preventDefault(),n.add(o.pointerId),Ye[e]=!0,t.classList.add("on"),e==="KeyR"&&yn&&hg(),e==="KeyC"&&yn&&(Wl^=1)},r=o=>{o.preventDefault(),n.delete(o.pointerId),!n.size&&(Ye[e]=!1,t.classList.remove("on"))};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),Xl.push(()=>{n.clear(),Ye[e]=!1,t.classList.remove("on")})}let i=t=>{if(!t.touches||t.touches.length===0)for(let e of Xl)e()};document.addEventListener("touchend",i,{passive:!0}),document.addEventListener("touchcancel",i,{passive:!0}),et("touch").addEventListener("contextmenu",t=>t.preventDefault())}document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var Ge={ctl:localStorage.getItem("nr_ctl"),side:localStorage.getItem("nr_side")==="right"?"right":"left",sens:Number(localStorage.getItem("nr_sens"))||1};Sa?["buttons","wheel"].includes(Ge.ctl)||(Ge.ctl="buttons"):Ge.ctl="keys";Ge.sens=Math.min(2,Math.max(.5,Ge.sens));var Ld=2.4,Mi=et("wheel"),Dd=0,Ks=0,_i=null,lg=i=>{let t=Mi.getBoundingClientRect();return Math.atan2(i.clientY-(t.top+t.height/2),i.clientX-(t.left+t.width/2))};Mi.addEventListener("pointerdown",i=>{i.preventDefault();try{Mi.setPointerCapture(i.pointerId)}catch{}_i={id:i.pointerId,last:lg(i)},Mi.classList.add("on")});Mi.addEventListener("pointermove",i=>{if(!_i||i.pointerId!==_i.id)return;i.preventDefault();let t=lg(i),e=t-_i.last;e=Math.atan2(Math.sin(e),Math.cos(e)),_i.last=t,Ks=Math.max(-Ld,Math.min(Ld,Ks+e))});var cS=i=>{!_i||i.pointerId!==_i.id||(_i=null,Mi.classList.remove("on"))};for(let i of["pointerup","pointercancel","lostpointercapture"])Mi.addEventListener(i,cS);Xl.push(()=>{_i=null,Mi.classList.remove("on")});function lS(i){_i||(Ks*=Math.exp(-i*9)),Math.abs(Ks)<.002&&(Ks=0);let t=-Ks/Ld*Ge.sens;Dd=Ge.ctl==="wheel"&&Math.abs(t)>.03?Math.max(-1,Math.min(1,t)):0,Mi.firstElementChild.style.transform=`rotate(${Ks}rad)`}var Ma=document.documentElement,Wd=!!(Ma.requestFullscreen||Ma.webkitRequestFullscreen),$l=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone===!0,hS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)||$l;async function Kl(i){var t,e;try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):Wd?(Ma.requestFullscreen?await Ma.requestFullscreen({navigationUI:"hide"}):Ma.webkitRequestFullscreen(),Sa&&await((e=(t=screen.orientation)==null?void 0:t.lock)==null?void 0:e.call(t,"landscape").catch(()=>{}))):!i&&!$l&&Xd(!0)}catch{}}et("fsHint").textContent=$l?"\u0418\u0433\u0440\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D.":Wd?"\u041A\u043B\u0430\u0432\u0438\u0448\u0430 F \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u0430 \u0441\u043F\u0440\u0430\u0432\u0430 \u0432\u0432\u0435\u0440\u0445\u0443 \u2014 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E.":"\u041D\u0430 iPhone: \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB \u2192 \xAB\u041D\u0430 \u044D\u043A\u0440\u0430\u043D \u0414\u043E\u043C\u043E\u0439\xBB. \u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0439\u0442\u0435 \u0438\u0433\u0440\u0443 \u0441 \u044D\u0442\u043E\u0439 \u0438\u043A\u043E\u043D\u043A\u0438 \u2014 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D, \u043A\u0430\u043A \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435.";et("fsBtn2").classList.toggle("hidden",!Wd);et("fsBtn").classList.toggle("hidden",$l);function po(){let i=Ge.ctl!=="keys";document.body.classList.toggle("touch",i),document.body.classList.toggle("wheelmode",Ge.ctl==="wheel"),document.body.classList.toggle("swapped",i&&Ge.side==="right"),et("ctlRow").classList.toggle("hidden",!Sa),et("sideRow").classList.toggle("hidden",!Sa);for(let t of et("sideSeg").children)t.classList.toggle("on",t.dataset.v===Ge.side);et("touch").classList.toggle("hidden",!i),Mi.classList.toggle("hidden",Ge.ctl!=="wheel");for(let t of et("ctlSeg").children)t.classList.toggle("on",t.dataset.v===Ge.ctl);et("sensRow").classList.toggle("hidden",Ge.ctl!=="wheel"),et("sens").value=Ge.sens,et("sensVal").textContent="\xD7"+Ge.sens.toFixed(1);for(let t of et("sndSeg").children)t.classList.toggle("on",t.dataset.v==="off"==!!Dn.muted)}function Xd(i){et("settings").classList.toggle("hidden",!i),i&&po()}et("setBtn").onclick=i=>{i.currentTarget.blur(),Xd(et("settings").classList.contains("hidden"))};et("fsBtn").onclick=i=>{i.currentTarget.blur(),Kl()};et("fsBtn2").onclick=i=>{i.currentTarget.blur(),Kl()};et("setClose").onclick=i=>{i.currentTarget.blur(),Xd(!1)};et("ctlSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;!t||i.target.disabled||(i.target.blur(),Ge.ctl=t,localStorage.setItem("nr_ctl",t),Zl(),po(),kd())};et("sideSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),Ge.side=t,localStorage.setItem("nr_side",t),Zl(),po())};et("sens").oninput=i=>{Ge.sens=Number(i.target.value),localStorage.setItem("nr_sens",String(Ge.sens)),po()};et("sndSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),t==="off"!=!!Dn.muted&&Dn.toggleMute(),po())};po();function hg(){if(Nn&&Vd()<xi)return;let i=X.proj||ve.project(X.pos.x,X.pos.z),t=ve.N,e=i.i;for(let r=0;r<20;r++){let o=ve.pts[e],a=!1;for(let c of Qe.values())c.shown&&Math.hypot(c.x-o.x,c.z-o.z)<7&&(a=!0);if(!a)break;e=(e-4+t)%t}let n=ve.tan[e],s=X.nitro;X.reset(ve.at(e,0,0),Math.atan2(n.x,n.z)),X.nitro=s,gs=X.yaw,ti=0}var qi=et("nameInput");qi.value=localStorage.getItem("nr_name")||"";var Aa=i=>String(i??"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,16),Be=(()=>{try{return JSON.parse(localStorage.getItem("nr_look"))||{}}catch{return{}}})();Be={paint:ua[Be.paint]?Be.paint:"grey",plate:Be.plate?aa(Be.plate):ca(),flag:ul(Be.flag)};var Jl=()=>localStorage.setItem("nr_look",JSON.stringify(Be)),uS=0;function _s(i){i>0&&!Aa(qi.value)?(et("menuErr").textContent="\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0438\u043A \u2014 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D \u0441\u0438\u043C\u0432\u043E\u043B",i=0,qi.focus()):et("playBtn").dataset.busy||(et("menuErr").textContent=""),uS=i;for(let t of document.querySelectorAll("#menu .step"))t.hidden=Number(t.dataset.step)!==i;for(let t of document.querySelectorAll("#steps button"))t.classList.toggle("on",Number(t.dataset.go)===i);i===2&&mg()}et("steps").onclick=i=>{let t=i.target.closest("button");t&&_s(Number(t.dataset.go))};et("toGarage").onclick=()=>_s(1);et("backName").onclick=()=>_s(0);et("toMode").onclick=()=>_s(2);et("backGarage").onclick=()=>_s(1);qi.addEventListener("input",()=>{Aa(qi.value)&&(et("menuErr").textContent="")});qi.addEventListener("keydown",i=>{i.key==="Enter"&&_s(1)});var ig=et("colors");for(let i of Hl){let t=document.createElement("button");t.type="button",t.className="swatch"+(i===si?" sel":""),t.style.background=i,t.title=i,t.setAttribute("aria-label","\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 "+i),t.onclick=()=>{si=i;for(let e of ig.children)e.classList.toggle("sel",e===t);mo()},ig.append(t)}var Nd=et("paints");for(let[i,t]of Object.entries(ua)){let e=document.createElement("button");e.type="button",e.className="swatch"+(i===Be.paint?" sel":""),e.dataset.id=i,e.style.background=`linear-gradient(135deg, #${new ut(t.hex).offsetHSL(0,0,.18).getHexString()}, #${t.hex.toString(16).padStart(6,"0")} 55%, #000)`,e.title=t.name,e.setAttribute("aria-label",t.name),e.onclick=()=>{Be.paint=i,Jl();for(let n of Nd.children)n.classList.toggle("sel",n===e);_e&&_e.setPaint&&_e.setPaint(i),ug()},Nd.append(e)}function ug(){let i=ha.includes(fo()),t=!!eo[fo()];for(let e of Nd.children)e.disabled=i||!t;et("paintName").textContent=i?"\u2014 \u043F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0430\u044F \u043B\u0438\u0432\u0440\u0435\u044F":t?ua[Be.paint].name:"\u2014 \u0443 \u044D\u0442\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 \u0441\u0432\u043E\u0439 \u0446\u0432\u0435\u0442"}for(let i of hl)et("plReg").append(new Option(i,i));var fg=et("platePreview");function dg(){let i=Be.plate;for(let t of et("plateStyle").children)t.classList.toggle("on",t.dataset.v===i.style);et("plateTj").hidden=i.style!=="tj",et("plateCustom").hidden=i.style!=="custom",i.style==="tj"?(et("plNum").value=i.num,et("plSer").value=i.ser,et("plReg").value=i.reg):et("plText").value=i.text,fl(fg,i)}function qd(){var t;let i=((t=et("plateStyle").querySelector(".on"))==null?void 0:t.dataset.v)||"tj";et("plNum").value=et("plNum").value.replace(/\D/g,"").slice(0,4),et("plSer").value=et("plSer").value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,2),et("plText").value=et("plText").value.toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9),Be.plate=aa(i==="tj"?{style:i,num:et("plNum").value,ser:et("plSer").value,reg:et("plReg").value}:{style:i,text:et("plText").value}),Jl(),fl(fg,Be.plate),_e&&_e.setPlate&&_e.setPlate(Be.plate)}for(let i of["plNum","plSer","plText"])et(i).addEventListener("input",qd);et("plReg").onchange=qd;et("plateStyle").onclick=i=>{let t=i.target.closest("button");t&&t.dataset.v!==Be.plate.style&&(Be.plate=t.dataset.v==="tj"?ca():{style:"custom",text:Aa(qi.value).toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9)||"NITRO"},Be.plate=aa(Be.plate),dg(),qd())};dg();function pg(){for(let i of et("flagSel").children)i.classList.toggle("on",i.dataset.v===Be.flag)}et("flagSel").onclick=i=>{let t=i.target.closest("button");t&&(Be.flag=ul(t.dataset.v),Jl(),pg(),mo())};pg();var Wi=et("modelSelect");for(let[i,t]of Object.entries(da))Wi.append(new Option(t,i));Wi.value=da[localStorage.getItem("nr_model")]?localStorage.getItem("nr_model"):"bmw-m5";var Ta=Wi.value;["race","runner","cop"].includes(localStorage.getItem("nr_mode"))&&(et("modeSelect").value=localStorage.getItem("nr_mode"));function fo(){let i=Wi.value;return et("modeSelect").value==="cop"&&!ha.includes(i)?"police-suv":i}function mg(){let i=et("modeSelect").value,t=da[fo()];et("modeHint").textContent=i==="race"?"\u041E\u043D\u043B\u0430\u0439\u043D-\u0437\u0430\u0435\u0437\u0434 \u043D\u0430 3 \u043A\u0440\u0443\u0433\u0430. \u0414\u0440\u0443\u0437\u044C\u044F \u0437\u0430\u0445\u043E\u0434\u044F\u0442 \u043F\u043E \u0432\u0430\u0448\u0435\u0439 \u0441\u0441\u044B\u043B\u043A\u0435-\u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044E.":i==="runner"?`\u0412\u044B \u043D\u0430 ${t}. \u041E\u0434\u043D\u0438 \u2014 \u0443\u0431\u0435\u0433\u0430\u0435\u0442\u0435 \u043E\u0442 \u0431\u043E\u0442\u0430-\u043F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u043E\u0433\u043E, \u0441 \u0434\u0440\u0443\u0433\u043E\u043C \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435 \u2014 \u043E\u0442 \u0434\u0440\u0443\u0433\u0430. \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C 2,5 \u043C\u0438\u043D\u0443\u0442\u044B.`:`\u0412\u044B \u0437\u0430 \u0440\u0443\u043B\u0451\u043C: ${t}. \u041E\u0434\u043D\u0438 \u2014 \u043B\u043E\u0432\u0438\u0442\u0435 \u0431\u043E\u0442\u0430, \u0441 \u0434\u0440\u0443\u0433\u043E\u043C \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435 \u2014 \u0434\u0440\u0443\u0433\u0430. \u0414\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C \u0440\u044F\u0434\u043E\u043C, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F.`}var _e=null;function mo(){_e&&(Ee.remove(_e.group),so(_e.group,_e)),_e=Ys(si,fo(),Be);let i=ve.gridPose(0);_e.group.position.copy(i.pos),_e.group.rotation.y=i.yaw,Ee.add(_e.group),et("carSpec").textContent=I0[fo()]||"",ug(),mg()}function Yd(){et("modeSelect").value==="cop"&&!ha.includes(Wi.value)&&(Wi.value="police-suv")}Wi.onchange=()=>{et("modeSelect").value==="cop"&&!ha.includes(Wi.value)?(et("menuErr").textContent="\u0412 \u0440\u0435\u0436\u0438\u043C\u0435 \xAB\u043F\u043E\u043B\u0438\u0446\u0438\u044F\xBB \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0438\u0435 \u043C\u0430\u0448\u0438\u043D\u044B",Yd()):(et("menuErr").textContent="",localStorage.setItem("nr_model",Wi.value)),mo()};et("modeSelect").onchange=()=>{localStorage.setItem("nr_mode",et("modeSelect").value),Yd(),mo()};Yd();et("playBtn").disabled=!0;et("menuErr").textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u043E\u0434\u0435\u043B\u0435\u0439\u2026";X0().then(()=>{et("playBtn").disabled=!1,et("menuErr").textContent="",mo()});_s(Aa(qi.value)?1:0);var ni={yaw:.7,pitch:.16,dist:6.2,idle:99,drag:null};nr.addEventListener("pointerdown",i=>{yn||(ni.drag={x:i.clientX,y:i.clientY,id:i.pointerId},nr.setPointerCapture(i.pointerId))});nr.addEventListener("pointermove",i=>{let t=ni.drag;!t||t.id!==i.pointerId||(ni.yaw-=(i.clientX-t.x)*.008,ni.pitch=Math.max(.04,Math.min(1.1,ni.pitch+(i.clientY-t.y)*.005)),t.x=i.clientX,t.y=i.clientY,ni.idle=0)});var gg=()=>ni.drag=null;nr.addEventListener("pointerup",gg);nr.addEventListener("pointercancel",gg);nr.addEventListener("wheel",i=>{yn||(i.preventDefault(),ni.dist=Math.max(4.2,Math.min(13,ni.dist*(1+Math.sign(i.deltaY)*.1))),ni.idle=0)},{passive:!1});et("playBtn").onclick=async()=>{let i=Aa(qi.value);if(!i)return _s(0);er=et("modeSelect").value,Ta=fo(),lo=i,localStorage.setItem("nr_name",lo),localStorage.setItem("nr_color",si),localStorage.setItem("nr_mode",er),Jl();let t=et("playBtn");t.disabled=!0,t.dataset.busy="1",et("menuErr").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026",Dn.start(),Sa&&!hS()&&await Kl(!0);try{await ze.connect()}catch{et("menuErr").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u0435\u0440\u0432\u0435\u0440\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0418\u0433\u0440\u0430\u0442\u044C\xBB \u0435\u0449\u0451 \u0440\u0430\u0437 (\u043F\u0435\u0440\u0432\u044B\u0439 \u0437\u0430\u043F\u0443\u0441\u043A \u0441\u0430\u0439\u0442\u0430 \u043C\u043E\u0436\u0435\u0442 \u0437\u0430\u043D\u044F\u0442\u044C \u0434\u043E \u043C\u0438\u043D\u0443\u0442\u044B).",t.disabled=!1,delete t.dataset.busy;return}ze.send({type:"join",name:lo,color:si,model:Ta,look:Be,room:ms,role:er})};et("readyBtn").onclick=i=>{ze.send({type:"ready",value:!Fl}),i.currentTarget.blur()};ze.on("welcome",i=>{zl.intensity=0,kl.intensity=0,fn=i.id,Gl=i.serverTime-Date.now(),ze.send({type:"ping",c:Date.now()}),Js=i.laps,yn=!0,_e&&(Ee.remove(_e.group),so(_e.group,_e),_e=null),ii=Ys(si,Ta,Be),ii.group.add(Qs,Qs.target,Ad,Hd,og),Ad.color.set(si),Ee.add(ii.group);let t=ve.gridPose(Math.floor(Math.random()*8));X.reset(t.pos,t.yaw),Ea=t.i,gs=t.yaw,et("menu").classList.add("hidden"),document.body.classList.add("ingame"),jt.show(!0),jt.helpHint(),er==="race"&&jt.message("\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C! \u041A\u0430\u0442\u0430\u0439\u0442\u0435\u0441\u044C, \u043F\u043E\u043A\u0430 \u0436\u0434\u0451\u0442\u0435 \u0441\u0442\u0430\u0440\u0442\u0430",4e3)});var bd=1/0;setInterval(()=>yn&&ze.send({type:"ping",c:Date.now()}),5e3);ze.on("pong",i=>{let t=Date.now(),e=t-i.c;if(e<0||e>5e3)return;let n=i.s+e/2-t;e<=bd*1.5&&(Gl+=(n-Gl)*.3),bd=Math.min(bd*1.05,e)});ze.on("lobby",i=>{let t=Xn;Xn=i.phase,Js=i.laps,xi=i.startAt,i.game&&(vi=i.game),ba=i.players,fS(i.players),Xn==="lobby"&&(et("results").classList.add("hidden"),t!=="lobby"&&(Nn=!1,js=!1,se.online&&se.stop(),uo.clear(),jt.center(""))),nS(),xg()});ze.on("countdown",i=>{xi=i.startAt,Xn="countdown",vi=i.game||"race",yi=i.roles||{},uo.clear();let t=i.slots[fn];if(t===void 0)return;Nn=!0,Ul=yi[fn]||"race",js=!1,bn=0,xa=!1,va=1/0,Gd=0;let e=ve.gridPose(t);if(vi==="chase"){let n=Object.keys(yi).filter(r=>yi[r]===Ul).map(Number).sort((r,o)=>r-o),s=Math.max(0,n.indexOf(fn));if(e=ve.gridPose(s),Ul==="cop"){let r=ve.N,o=((e.i-Math.round(52/ve.seg))%r+r)%r,a=ve.tan[o];e={pos:ve.at(o,s%2?3.4:-3.4,0),yaw:Math.atan2(a.x,a.z),i:o}}se.startOnline(Ul,i.startAt,i.chaseMs||15e4)}else se.active&&se.stop();X.reset(e.pos,e.yaw),X.nitro=1,Ea=e.i,gs=e.yaw,Vi="",wa.clear(),Xi.clear(),ti=0,ei=0,xg()});ze.on("snap",i=>{for(let t of i.players){if(t.id===fn)continue;let e=Qe.get(t.id);if(!e)continue;t.t=i.t,e.seen=i.t,e.prog=t.prog,e.m=t.m||0;let n=e.buf[e.buf.length-1];if(!(n&&n.p[0]===t.p[0]&&n.p[2]===t.p[2]&&n.r===t.r&&i.t-n.t<1500)){if(n){let s=Math.min(700,i.t-n.t);e.late=e.late===void 0||s>e.late?s:e.late+(s-e.late)*.03}e.buf.push(t),e.buf.length>40&&e.buf.shift(),e.prog=t.prog,e.m=t.m||0}}});ze.on("caught",i=>{if(uo.add(i.id),i.id===fn)se.endOnline("caught");else{let t=Qe.get(i.id);jt.message(`${t?t.name:"\u0411\u0435\u0433\u043B\u0435\u0446"} \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D!`,3e3)}});ze.on("chaseEnd",i=>{let t=Object.keys(yi).map(Number),e=i.result==="caught"?t.filter(r=>yi[r]==="cop"):t.filter(r=>yi[r]==="runner"&&!uo.has(r)),n=e.map(ql).join(", "),s=i.result==="caught"?`\u{1F3C6} \u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442: ${n}`:`\u{1F3C6} ${n} ${e.length>1?"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u044E\u0442 \u2014 \u0443\u0448\u043B\u0438 \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!":"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u2014 \u0443\u0448\u0451\u043B \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!"}`;se.online&&(se.role==="cop"?se.endOnline(i.result==="caught"?"arrested":"lost"):se.endOnline(i.result==="escaped"?"escaped":"caught")),setTimeout(()=>{Xn==="results"&&(et("resTitle").textContent="\u0418\u0442\u043E\u0433\u0438 \u043F\u043E\u0433\u043E\u043D\u0438",et("resWinner").textContent=n?s:"",et("resTable").replaceChildren(...t.map(r=>{let o=document.createElement("tr");r===fn&&(o.className="me");let a=document.createElement("td");a.textContent=e.includes(r)?"\u{1F3C6}":"";let c=document.createElement("td");c.textContent=ql(r);let l=document.createElement("td");return l.textContent=yi[r]==="cop"?"\u043F\u043E\u043B\u0438\u0446\u0438\u044F":uo.has(r)?"\u043F\u043E\u0439\u043C\u0430\u043D":"\u0443\u0448\u0451\u043B",o.append(a,c,l),o})),et("results").classList.remove("hidden"))},4600)});function ql(i){if(i===fn)return lo;let t=Qe.get(i);if(t)return t.name;let e=ba.find(n=>n.id===i);return e?e.name:"\u0418\u0433\u0440\u043E\u043A"}ze.on("finished",i=>{if(i.id===fn)Gd=i.place,jt.center(i.place===1?"\u0412\u042B \u041F\u041E\u0411\u0415\u0414\u0418\u041B\u0418!":`\u0424\u0418\u041D\u0418\u0428! ${i.place} \u041C\u0415\u0421\u0422\u041E`,5e3,"small");else{let t=Qe.get(i.id);t&&(t.finished=!0,t.place=i.place),i.place===1&&jt.center(`${ql(i.id).toUpperCase()} \u041F\u041E\u0411\u0415\u0416\u0414\u0410\u0415\u0422!`,3500,"small"),jt.message(`${ql(i.id)} \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B ${i.place}-\u043C \u2014 ${Zs(i.time)}`)}});ze.on("results",i=>{et("resTable").replaceChildren(...i.list.map(n=>{let s=document.createElement("tr");n.id===fn&&(s.className="me");let r=document.createElement("td");r.textContent=n.place??"\u2014";let o=document.createElement("td"),a=document.createElement("span");a.className="dot",a.style.background=n.color,o.append(a,document.createTextNode(n.name));let c=document.createElement("td");return c.textContent=n.place?Zs(n.time):"\u043D\u0435 \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B",s.append(r,o,c),s}));let e=i.list.find(n=>n.place===1);et("resTitle").textContent="\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0433\u043E\u043D\u043A\u0438",et("resWinner").textContent=e?`\u{1F3C6} ${e.name} \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442!`:"\u041D\u0438\u043A\u0442\u043E \u043D\u0435 \u0434\u043E\u0435\u0445\u0430\u043B \u0434\u043E \u0444\u0438\u043D\u0438\u0448\u0430",et("results").classList.remove("hidden"),jt.center("")});ze.on("left",i=>Zd(i.id));ze.on("full",()=>{et("menuErr").textContent="\u0412 \u044D\u0442\u043E\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0443\u0436\u0435 12 \u0438\u0433\u0440\u043E\u043A\u043E\u0432",et("playBtn").disabled=!1});et("inviteBtn").onclick=async i=>{i.currentTarget.blur();let t=await rS(),e=!1;try{await navigator.clipboard.writeText(t),e=!0}catch{}let n=/^(\d+\.){3}\d+$/.test(new URL(t).hostname);jt.message((e?"\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430: ":"\u0421\u0441\u044B\u043B\u043A\u0430: ")+t+(n?" \u2014 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0442\u043E\u0439 \u0436\u0435 Wi-Fi \u0441\u0435\u0442\u0438. \u0414\u043B\u044F \u0438\u0433\u0440\u044B \u0447\u0435\u0440\u0435\u0437 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 "+sS:""),9e3)};ze.offline&&et("inviteBtn").classList.add("hidden");ze.on("close",()=>{yn=!1,document.body.classList.remove("ingame"),Dn.silence(),jt.show(!1),et("lobbyPanel").classList.add("hidden"),et("results").classList.add("hidden");for(let t of[...Qe.keys()])Zd(t);ii&&(Ee.remove(ii.group),ii=null),Nn=!1,se.stop(),gn&&(gn.group.visible=!1),jt.setStartLights(-1),jt.center(""),wa.clear(),Xi.clear(),mo(),et("menu").classList.remove("hidden"),et("menuErr").textContent="\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u043E.";let i=et("playBtn");i.textContent="\u041F\u0435\u0440\u0435\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F",i.disabled=!1,i.onclick=()=>location.reload()});function fS(i){let t=new Set;for(let e of i){if(e.id===fn)continue;t.add(e.id);let n=Qe.get(e.id);if(!n){let s=Ys(e.color,e.model,e.look||{});s.group.add(bl(e.name,e.color)),s.group.visible=!1,Ee.add(s.group),n={car:s,buf:[],hint:-1,name:e.name,color:e.color,prog:-1e9,x:0,z:0,yaw:0,shown:!1},Qe.set(e.id,n)}n.racing=e.racing,n.finished=e.finished,n.place=e.place}for(let e of[...Qe.keys()])t.has(e)||Zd(e)}function Zd(i){let t=Qe.get(i);t&&(Ee.remove(t.car.group),so(t.car.group,t.car),Qe.delete(i))}function xg(){et("lobbyList").replaceChildren(...ba.map(r=>{let o=document.createElement("li");r.id===fn&&(o.className="me");let a=document.createElement("span");a.className="dot",a.style.background=r.color;let c=document.createElement("span");c.className="lname",c.textContent=r.name+(r.id===fn?" (\u0432\u044B)":"");let l=document.createElement("span");l.className="st";let h={cop:"\u043F\u043E\u043B\u0438\u0446\u0438\u044F",runner:"\u0443\u0431\u0435\u0433\u0430\u0435\u0442"};return Xn==="lobby"?(l.textContent=(r.ready?"\u0433\u043E\u0442\u043E\u0432":"\u0436\u0434\u0451\u0442")+(vi==="chase"?` \xB7 ${h[r.role]||"\u043B\u044E\u0431\u0430\u044F \u0440\u043E\u043B\u044C"}`:""),r.ready&&l.classList.add("ok")):r.racing?l.textContent=vi==="chase"?h[yi[r.id]]||"\u0432 \u043F\u043E\u0433\u043E\u043D\u0435":"\u0432 \u0433\u043E\u043D\u043A\u0435":l.textContent="\u0437\u0440\u0438\u0442\u0435\u043B\u044C",o.append(a,c,l),o}));let t=ba.find(r=>r.id===fn);Fl=!!(t&&t.ready);let e=et("readyBtn");e.textContent=Fl?"\u0413\u043E\u0442\u043E\u0432 \u2713 (\u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C)":"\u0413\u043E\u0442\u043E\u0432",e.classList.toggle("on",Fl),e.disabled=Xn!=="lobby",et("lobbyHint").textContent=Xn!=="lobby"?"\u0418\u0434\u0451\u0442 \u0437\u0430\u0435\u0437\u0434 \u2014 \u0432\u044B \u043F\u043E\u043F\u0430\u0434\u0451\u0442\u0435 \u0432 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439. \u041F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F.":vi==="chase"?"\u041F\u043E\u0433\u043E\u043D\u044F: \u0431\u0435\u0433\u043B\u0435\u0446\u0443 \u043D\u0443\u0436\u043D\u043E \u043F\u0440\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F 2,5 \u043C\u0438\u043D, \u043F\u043E\u043B\u0438\u0446\u0438\u0438 \u2014 \u043F\u0440\u0438\u0436\u0430\u0442\u044C \u0435\u0433\u043E. \u0421\u0442\u0430\u0440\u0442, \u043A\u043E\u0433\u0434\u0430 \u0432\u0441\u0435 \u043D\u0430\u0436\u043C\u0443\u0442 \xAB\u0413\u043E\u0442\u043E\u0432\xBB.":`\u0413\u043E\u043D\u043A\u0430 \u043D\u0430 ${Js} \u043A\u0440\u0443\u0433\u0430. \u0421\u0442\u0430\u0440\u0442, \u043A\u043E\u0433\u0434\u0430 \u0432\u0441\u0435 \u043D\u0430\u0436\u043C\u0443\u0442 \xAB\u0413\u043E\u0442\u043E\u0432\xBB. \u041F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F \u043F\u043E \u0442\u0440\u0430\u0441\u0441\u0435.`;let n=se.active&&!se.online,s=yn&&!Nn&&Xn!=="results"&&!n;et("lobbyPanel").classList.toggle("hidden",!s),document.body.classList.toggle("lobbyOpen",s)}var dS={handbrake:!0},Sd=1/120,Bl=0,je=new A;function pS(i,t){let e=Nn&&t<xi||se.lockPlayer,n=e?dS:{...oS(),draft:mS()};Bl+=i;let s=0,r=0,o=null;for(;Bl>=Sd&&s<30;)X.update(Sd,n,ve),r=Math.max(r,X.wallHit),o=X.scrape||o,Bl-=Sd,s++;s===30&&(Bl=0),X.wallHit=r,X.scrape=o,X.proj||(X.proj=ve.project(X.pos.x,X.pos.z)),xS();let a=ii.group;a.position.copy(X.pos),a.rotation.set(X.pitch,X.yaw,0,"YXZ"),ro(ii,i,X.fwd,X.steer*.45,X.boosting,X.braking||e);let c=Math.sin(X.yaw),l=Math.cos(X.yaw),h=Math.cos(X.yaw),u=-Math.sin(X.yaw),f=X.drifting||n.handbrake&&Math.abs(X.fwd)>8,d=Math.hypot(X.vx,X.vz),g=!X.onRoad&&Math.abs(X.fwd)>8,x=(v,C=0)=>[X.pos.x-c*1.4+h*v*.95-X.vx/(d||1)*C,X.pos.z-l*1.4+u*v*.95-X.vz/(d||1)*C];if(f||g)for(Dl+=i*(f?30:14);Dl>=1;){Dl-=1;for(let v of[-1,1]){let[C,N]=x(v);Xi.emit(C,X.pos.y,N,X.vx,X.vz,X.onRoad?12170440:6971221)}}else Dl=0;if(f&&X.onRoad){ma+=d*i;let v=Math.atan2(X.vx,X.vz);for(;ma>=.5;){ma-=.5;for(let C of[-1,1]){let[N,D]=x(C,ma);wa.add(N,X.pos.y,D,v)}}}else ma=0;if(ya-=i,X.wallHit>6&&(ei=Math.max(ei,Math.min(.8,(X.wallHit-5)/22)),ya<=0&&(Dn.burst(X.wallHit/30),X.scrape&&Cd.emit(X.scrape.x,X.scrape.y,X.scrape.z,X.vx,X.vz,16),ho=Math.max(ho,Math.min(1,X.wallHit/20)),ya=.3)),X.boosting&&!eg&&Dn.burst(1,"nitro"),eg=X.boosting,tS(i,t),X.scrape&&Math.abs(X.fwd)>5){Nl+=i*50;let v=Math.floor(Nl);Nl-=v,v&&Cd.emit(X.scrape.x,X.scrape.y,X.scrape.z,X.vx,X.vz,v)}else Nl=0;ii.body.position.y=X.onCurb&&Math.abs(X.fwd)>5?(Math.random()-.5)*.06:0,X.drifting&&X.onRoad?(ti+=Math.abs(X.lat)*Math.abs(X.fwd)*i*.5,yd=0):ti>0&&(yd+=i,X.wallHit>3?(ti=0,jt.message("\u0414\u0440\u0438\u0444\u0442 \u0441\u043E\u0440\u0432\u0430\u043D \u0443\u0434\u0430\u0440\u043E\u043C",1200)):yd>.7&&(ti>50&&(X.nitro=Math.min(1,X.nitro+Math.min(.35,ti/3e3)),jt.message(`\u0414\u0440\u0438\u0444\u0442 +${Math.round(ti)} \u2014 \u043D\u0438\u0442\u0440\u043E \u043F\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u043E`,1500)),ti=0)),jt.setDrift(ti>30?ti:0),jt.setDraft(n.draft>.15);let m=ve.N,p=X.proj.i;if(Nn&&vi==="race"&&!js&&t>=xi){let v=p-Ea;if(v<-m/2){if(bn===0||xa){if(bn++,xa=!1,bn>=2){let C=t-Vl;C<va&&(va=C),eS(C)}else _a=[];Vl=t,bn>Js?(js=!0,ng=t-xi,ze.send({type:"finish"}),jt.center("\u0424\u0418\u041D\u0418\u0428!",2500,"small")):bn===Js?jt.center("\u041F\u041E\u0421\u041B\u0415\u0414\u041D\u0418\u0419 \u041A\u0420\u0423\u0413",2e3,"small"):bn>1&&jt.center(`\u041A\u0420\u0423\u0413 ${bn}`,1500,"small")}}else v>m/2&&bn>0&&(bn--,xa=!0);Math.abs(p-m/2)<m*.1&&(xa=!0)}Ea=p,Pd=bn*m+(bn===0&&p>m/2?p-m:p),vd=(c*X.proj.t.x+l*X.proj.t.z)*X.fwd<-5?vd+i:0;let _=Math.abs(X.fwd),y=[0,12,22,32,43,54,82],L=1;for(;L<6&&_>y[L];)L++;let b=.25+.75*un.clamp((_-y[L-1])/(y[L]-y[L-1]),0,1);Dn.update({rpm:b,gear:L,speed:_,throttle:n.up&&!e?1:0,boost:X.boosting,brake:X.braking,skid:f&&X.onRoad?Math.min(1,_/20):0,curb:X.onCurb&&_>5,offroad:g}),jt.setSpeed(_*3.6,X.fwd<-.5?"R":_<.5?"N":L,X.nitro,X.boosting,X.nitroLock);let w=Nn&&vi==="race",I=js?ng:Math.max(0,t-xi);if(Ed+=i,Ed>.25){Ed=0;let v=gS(),C=v.findIndex(N=>N.me)+1;jt.setRace(w,C||1,v.length||1,Math.min(Math.max(bn,1),Js),Js,I,va),jt.setBoard(w||Xn==="race"&&vi==="race"?v:[])}else w&&(et("timer").textContent=Zs(I));jt.drawGauge(_/80,b,X.boosting);let M=co.uniforms;if(M.uSpeed.value+=(Math.min(1,_/no)-M.uSpeed.value)*Math.min(1,i*4),M.uBoost.value+=((X.boosting?1:0)-M.uBoost.value)*Math.min(1,i*5),Nn&&t<xi+1e3){let v=xi-t,C=v>0?Math.min(5,Math.floor((4e3-v)/700)+1):5;jt.setStartLights(C,v<=0);let N=v>0?`L${C}`:"GO!";N!==Vi&&(Vi=N,Dn.beep(v>0?440:880,v>0?.18:.6),v<=0&&jt.center("GO!",900))}else Vi==="GO!"?(jt.setStartLights(-1),Vi=""):vd>1.2&&!js?(Vi!=="WRONG"&&jt.center("\u041D\u0415\u0412\u0415\u0420\u041D\u041E\u0415 \u041D\u0410\u041F\u0420\u0410\u0412\u041B\u0415\u041D\u0418\u0415",0,"warn"),Vi="WRONG"):Vi==="WRONG"&&(jt.center(""),Vi="");if(Md+=i,Md>=.05){Md=0;let v=C=>Math.round(C*100)/100;ze.send({type:"state",p:[v(X.pos.x),v(X.pos.y),v(X.pos.z)],r:Math.round(X.yaw*1e3)/1e3,s:v(X.fwd),prog:Pd,n:X.boosting?1:0,b:X.braking?1:0,m:se.online&&se.role==="runner"&&se.meter>0?Math.round(se.meter*100)/100:void 0})}}function mS(){let i=Math.sin(X.yaw),t=Math.cos(X.yaw),e=0;if(Math.abs(X.fwd)<20)return 0;for(let n of Qe.values()){if(!n.shown)continue;let s=n.x-X.pos.x,r=n.z-X.pos.z,o=Math.hypot(s,r);if(o<3||o>24)continue;let a=(s*i+r*t)/o,c=Math.cos(n.yaw-X.yaw);a>.96&&c>.9&&(e=Math.max(e,1-o/24))}return e}var Ud=new Map;function gS(){let i=[];Nn&&i.push({id:fn,name:lo,color:si,prog:Pd,place:Gd,me:!0});for(let[t,e]of Qe)e.racing&&i.push({id:t,name:e.name,color:e.color,prog:e.prog,place:e.place||0});return i.sort((t,e)=>t.place&&e.place?t.place-e.place:t.place?-1:e.place?1:e.prog-t.prog),Ud=vi==="race"&&(Nn||Xn==="race")?new Map(i.map((t,e)=>[t.id,e+1])):new Map,i}function xS(){let e=Math.sin(X.yaw),n=Math.cos(X.yaw);for(let s of Qe.values()){if(!s.shown)continue;let r=Math.sin(s.yaw),o=Math.cos(s.yaw);for(let a of[1.25,-1.25])for(let c of[1.25,-1.25]){let l=X.pos.x+e*a,h=X.pos.z+n*a,u=s.x+r*c,f=s.z+o*c,d=l-u,g=h-f,x=d*d+g*g;if(x>=2.1*2.1||x<1e-6)continue;let m=Math.sqrt(x),p=d/m,E=g/m,_=2.1-m;X.pos.x+=p*_*.6,X.pos.z+=E*_*.6;let y=X.vx*p+X.vz*E;y<0&&(X.vx-=p*y*1.2,X.vz-=E*y*1.2,-y>6&&(ei=Math.min(1,-y/25),ya<=0&&(Dn.burst(-y/30),ya=.3)))}}}function yS(i,t){let e=i.buf;if(!e.length)return null;for(;e.length>2&&e[1].t<=t;)e.shift();let n=e[0],s=e[1],r=c=>({x:c.p[0],y:c.p[1],z:c.p[2],r:c.r,s:c.s,n:c.n,b:c.b});if(!s||t<=n.t)return r(n);if(t>=s.t){let c=r(s),l=(s.t-n.t)/1e3,h=Math.min(.35,(t-s.t)/1e3);return l>.005&&(c.x+=(s.p[0]-n.p[0])/l*h,c.z+=(s.p[2]-n.p[2])/l*h),c}let o=(t-n.t)/(s.t-n.t),a=s.r-n.r;return a=Math.atan2(Math.sin(a),Math.cos(a)),{x:n.p[0]+(s.p[0]-n.p[0])*o,y:n.p[1]+(s.p[1]-n.p[1])*o,z:n.p[2]+(s.p[2]-n.p[2])*o,r:n.r+a*o,s:n.s+(s.s-n.s)*o,n:s.n,b:s.b}}function _S(i,t){for(let e of Qe.values()){let n=e.buf[e.buf.length-1],s=t-Math.max(120,Math.min(700,(e.late||0)+60)),r=n&&t-(e.seen||n.t)<3e3?yS(e,s):null,o=e.shown;if(e.shown=!!r,e.car.group.visible=e.shown,!r)continue;let a=Math.hypot(r.x-(e.x??r.x),r.z-(e.z??r.z));if(!o||e.x===void 0||a>30)e.x=r.x,e.z=r.z,e.yaw=r.r;else{let h=1-Math.exp(-i*14);e.x+=(r.x-e.x)*h,e.z+=(r.z-e.z)*h;let u=r.r-e.yaw;u=Math.atan2(Math.sin(u),Math.cos(u)),e.yaw+=u*h}r.x=e.x,r.z=e.z,r.r=e.yaw;let c=ve.project(r.x,r.z,e.hint);e.hint=c.i;let l=-Math.atan(c.slope*(Math.sin(r.r)*c.t.x+Math.cos(r.r)*c.t.z));if(e.car.group.position.set(r.x,r.y,r.z),e.car.group.rotation.set(l,r.r,0,"YXZ"),ro(e.car,i,r.s,0,!!r.n,!!r.b),e.prevYaw!==void 0&&i>0){let h=r.r-e.prevYaw;if(h=Math.atan2(Math.sin(h),Math.cos(h)),Math.abs(h/i)>.9&&Math.abs(r.s)>12)for(e.smokeAcc=(e.smokeAcc||0)+i*24;e.smokeAcc>=1;)e.smokeAcc-=1,Xi.emit(r.x-Math.sin(r.r)*1.4,r.y,r.z-Math.cos(r.r)*1.4,0,0)}e.prevYaw=r.r}}function vS(i){if(se.cine){let c=se.cine;je.set(c.pos.x+Math.sin(c.a)*c.r,c.pos.y+3.2,c.pos.z+Math.cos(c.a)*c.r);let l=ve.project(je.x,je.z,X.hint),h=$t+4;if(Math.abs(l.off)>h){let u=Math.sign(l.off)*(Math.abs(l.off)-h);je.x-=l.s.x*u,je.z-=l.s.z*u}ye.position.lerp(je,1-Math.exp(-i*4)),ye.lookAt(c.pos.x,c.pos.y+.8,c.pos.z),ye.fov+=(55-ye.fov)*Math.min(1,i*3),ye.updateProjectionMatrix(),Od(c.pos);return}let t=X.pos,e=X.yaw-gs;e=Math.atan2(Math.sin(e),Math.cos(e)),gs+=e*(1-Math.exp(-i*5));let n=Math.min(1.3,Math.abs(X.fwd)/no),s=Math.sin(X.yaw),r=Math.cos(X.yaw);if(Wl===0){let c=7.5+n*2.5,l=2.7+n*.6;je.set(t.x-Math.sin(gs)*c,t.y+l,t.z-Math.cos(gs)*c);let h=ve.project(je.x,je.z,X.hint),u=$t-.8;if(Math.abs(h.off)>u){let f=Math.sign(h.off)*(Math.abs(h.off)-u);je.x-=h.s.x*f,je.z-=h.s.z*f}je.y=Math.max(je.y,h.y+1.2),ye.position.lerp(je,1-Math.exp(-i*12)),ye.lookAt(t.x+s*5,t.y+1.1,t.z+r*5)}else ye.position.set(t.x+s*.4,t.y+1.45,t.z+r*.4),ye.lookAt(t.x+s*20,t.y+1,t.z+r*20);if(ei>.01){let c=performance.now()/1e3;ye.position.x+=Math.sin(c*47.3)*Math.sin(c*13.1)*ei*.35,ye.position.y+=Math.sin(c*39.7+1.3)*ei*.3,ei*=Math.exp(-i*7)}else ei=0;let o=co.uniforms.uBoost.value,a=Wl?Math.min(80,72+n*6+o*4):68+n*14+o*8;ye.fov+=(a-ye.fov)*Math.min(1,i*4),ye.updateProjectionMatrix(),Od(t)}var Yl=rg.clone().negate(),Bd=new A(0,1,0).cross(Yl).normalize(),sg=Yl.clone().cross(Bd),Td=new A;function Od(i){let t=.068359375,e=Math.round(i.dot(Bd)/t)*t,n=Math.round(i.dot(sg)/t)*t,s=i.dot(Yl);Td.copy(Bd).multiplyScalar(e).addScaledVector(sg,n).addScaledVector(Yl,s),Ei.target.position.copy(Td),Ei.position.copy(Td).addScaledVector(rg,200)}function MS(i){let t=ni;t.idle+=i,t.idle>4&&!t.drag&&(t.yaw+=i*.22);let e=innerWidth<innerHeight,n=_e?_e.group.position:ve.startGroup.position,s=_e?_e.group.rotation.y:0,r=innerWidth/innerHeight,o=t.dist*(e?1.35:Math.max(1,1.75/r)),a=s+t.yaw,c=Math.cos(t.pitch)*o;ye.position.set(n.x+Math.sin(a)*c,n.y+.55+Math.sin(t.pitch)*o,n.z+Math.cos(a)*c);let l=e?0:Math.min(1.6,o*.2);je.set(Math.cos(a),0,-Math.sin(a)).multiplyScalar(-l),ye.lookAt(n.x+je.x,n.y+.6-(e?o*.16:0),n.z+je.z),ye.fov!==45&&(ye.fov=45,ye.updateProjectionMatrix()),_e&&ro(_e,i,0,0,!1,!1),zl.intensity=yn?0:45,zl.position.set(ye.position.x,ye.position.y+2.5,ye.position.z),kl.intensity=yn?0:80,kl.position.set(n.x-Math.sin(a)*4.5,n.y+3.2,n.z-Math.cos(a)*4.5),_e&&Qs.parent!==_e.group&&_e.group.add(Qs,Qs.target,Hd),Od(n)}var Ol=0,wd=0;function ES(i){if(!yn||document.hidden||(Ol+=i,wd++,Ol<2))return;let t=Ol/wd*1e3;Ol=0,wd=0;let e=ps;t>24&&ps>.55?e=Math.max(.55,ps-.1):t<18&&ps<1&&(e=Math.min(1,ps+.05)),e!==ps&&(ps=e,zd())}var yg=new Zr;function _g(){requestAnimationFrame(_g);let i=Math.min(yg.getDelta(),1/15);ES(i),lS(i);let t=Vd(),e=se.active?se.timeScale:1;if(yn&&ii?(pS(i*e,t),se.update(i,X),vS(i)):MS(i),_S(i,t),Xi.update(i*e),Cd.update(i*e),Id.update(i,ye),Rd.update(i,ye),co.uniforms.uTime.value=(co.uniforms.uTime.value+i)%100,co.uniforms.uHit.value=ho,ho*=Math.exp(-i*5),yn){let n=[],s=(o,a)=>Ud.has(o)?`${Ud.get(o)} ${a}`:a;for(let[o,a]of Qe)a.shown&&n.push({x:a.x,z:a.z,color:a.color,name:s(o,a.name)});let r=se.mapDot();r&&n.push(r),ii&&n.push({x:X.pos.x,z:X.pos.z,color:si,me:!0,yaw:X.yaw,name:s(fn,lo)}),jt.drawMap(n)}tr?ys.render():xn.render(Ee,ye)}_g();window.__nrReady=!0;})();
